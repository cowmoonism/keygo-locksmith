import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { deliverLead, type DeliveryResult, type LeadDeliveryEnvironment } from "@/lib/leads/delivery";
import {
  createTelegramNotificationChannel,
  type LeadNotificationChannel,
  type NotificationResult,
} from "@/lib/leads/notifications";
import { consumeRateLimit } from "@/lib/leads/rate-limit";
import { leadPayloadSchema, looksHuman, normalizeLead, type ValidatedLead } from "@/lib/leads/schema";
import {
  createDurableSubmissionCoordinator,
  createMemorySubmissionCoordinator,
  fingerprintLead,
  type SubmissionCoordinator,
} from "@/lib/leads/submission-coordinator";
import { verifyTurnstile, type TurnstileResult } from "@/lib/leads/turnstile";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const developmentCoordinator = createMemorySubmissionCoordinator();

interface SafeOperationalEvent {
  readonly event: "notification" | "submission_state";
  readonly leadId: string;
  readonly channel?: "telegram";
  readonly outcome: "failed";
  readonly reason: string;
  readonly latencyMs?: number;
  readonly httpStatusCategory?: "4xx" | "5xx";
}

export interface LeadRouteDependencies {
  readonly turnstile: (options: {
    readonly token: string;
    readonly remoteIp?: string;
    readonly idempotencyKey: string;
    readonly env: CloudflareEnv;
  }) => Promise<TurnstileResult>;
  readonly delivery: (lead: ValidatedLead, env: LeadDeliveryEnvironment) => Promise<DeliveryResult>;
  readonly notifications: LeadNotificationChannel;
  readonly coordinator: SubmissionCoordinator;
  readonly log: (event: SafeOperationalEvent) => void;
}

function json(body: object, status: number, extraHeaders?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

function processEnvironment(): CloudflareEnv {
  return process.env as unknown as CloudflareEnv;
}

async function getEnvironment(): Promise<CloudflareEnv> {
  try {
    return (await getCloudflareContext({ async: true })).env;
  } catch {
    return processEnvironment();
  }
}

function canonicalOrigin(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.origin === value ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function allowedOrigin(request: Request, env: CloudflareEnv): boolean {
  const origin = request.headers.get("origin");
  if (!origin || !canonicalOrigin(origin)) return false;
  const environment = env.NEXT_PUBLIC_SITE_ENV ?? "development";
  if (environment === "development") {
    const hostname = new URL(origin).hostname;
    if (["127.0.0.1", "localhost", "::1"].includes(hostname)) return true;
  }
  const configured = [env.NEXT_PUBLIC_SITE_URL, ...(env.ALLOWED_ORIGINS?.split(",") ?? [])]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value))
    .map(canonicalOrigin)
    .filter((value): value is string => Boolean(value));
  return configured.includes(origin);
}

function defaultLog(event: SafeOperationalEvent): void {
  console.warn(JSON.stringify(event));
}

function coordinatorFor(env: CloudflareEnv): SubmissionCoordinator | undefined {
  if ((env.NEXT_PUBLIC_SITE_ENV ?? "development") === "development") return developmentCoordinator;
  if (env.LEAD_SUBMISSIONS) return createDurableSubmissionCoordinator(env.LEAD_SUBMISSIONS);
  return undefined;
}

async function updateState(
  operation: () => Promise<void>,
  lead: ValidatedLead,
  log: LeadRouteDependencies["log"],
  reason: string,
): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await operation();
      return true;
    } catch {
      // Retry once so a transient coordinator error cannot turn accepted primary delivery into a false customer error.
    }
  }
  log({ event: "submission_state", leadId: lead.leadId, outcome: "failed", reason });
  return false;
}

async function attemptNotification(
  lead: ValidatedLead,
  fingerprint: string,
  dependencies: LeadRouteDependencies,
): Promise<void> {
  let result: NotificationResult;
  try {
    result = await dependencies.notifications.notify(lead);
  } catch {
    result = { ok: false, reason: "network", latencyMs: 0 };
  }

  if (!result.ok) {
    dependencies.log({
      event: "notification",
      leadId: lead.leadId,
      channel: "telegram",
      outcome: "failed",
      reason: result.reason,
      latencyMs: result.latencyMs,
      ...(result.httpStatusCategory ? { httpStatusCategory: result.httpStatusCategory } : {}),
    });
    return;
  }

  await updateState(
    () => dependencies.coordinator.markNotificationComplete(lead.submissionId, fingerprint),
    lead,
    dependencies.log,
    "notification_state_update",
  );
}

export async function processLeadRequest(
  request: Request,
  env: CloudflareEnv,
  overrides: Partial<LeadRouteDependencies> = {},
) {
  if (request.headers.get("content-type")?.split(";", 1)[0] !== "application/json") {
    return json({ ok: false, message: "Send the request as JSON." }, 415);
  }

  const declaredLength = Number.parseInt(request.headers.get("content-length") ?? "0", 10);
  if (declaredLength > MAX_BODY_BYTES) return json({ ok: false, message: "Request is too large." }, 413);

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" || !allowedOrigin(request, env)) {
    return json({ ok: false, message: "Request origin is not allowed." }, 403);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, message: "Unable to read the request." }, 400);
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES)
    return json({ ok: false, message: "Request is too large." }, 413);

  let unknownPayload: unknown;
  try {
    unknownPayload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, message: "Request body is invalid." }, 400);
  }

  const parsed = leadPayloadSchema.safeParse(unknownPayload);
  if (!parsed.success) return json({ ok: false, message: "Check the highlighted information and try again." }, 422);
  if (!looksHuman(parsed.data)) {
    return json({ ok: false, message: "Unable to accept this request. Please try again." }, 400);
  }

  const environment = env.NEXT_PUBLIC_SITE_ENV ?? "development";
  const coordinator = overrides.coordinator ?? coordinatorFor(env);
  if ((!env.RATE_LIMIT || !env.RATE_LIMIT_SALT || !coordinator) && environment !== "development") {
    return json({ ok: false, message: "Online requests are temporarily unavailable. Please call us." }, 503);
  }
  if (!coordinator)
    return json({ ok: false, message: "Online requests are temporarily unavailable. Please call us." }, 503);

  const identity =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const dependencies: LeadRouteDependencies = {
    turnstile: overrides.turnstile ?? ((options) => verifyTurnstile(options)),
    delivery: overrides.delivery ?? ((lead, deliveryEnvironment) => deliverLead(lead, deliveryEnvironment)),
    notifications: overrides.notifications ?? createTelegramNotificationChannel(env),
    coordinator,
    log: overrides.log ?? defaultLog,
  };

  const turnstile = await dependencies.turnstile({
    token: parsed.data.turnstileToken,
    remoteIp: identity,
    idempotencyKey: parsed.data.submissionId,
    env,
  });
  if (!turnstile.ok) {
    const status = turnstile.reason === "misconfigured" || turnstile.reason === "upstream" ? 503 : 400;
    const message =
      status === 503
        ? "The security check is temporarily unavailable. Please call us or try again."
        : "The security check expired or was not accepted. Please try again.";
    return json({ ok: false, message }, status);
  }

  const rateLimitSalt = env.RATE_LIMIT_SALT ?? "local-development-only";
  if (env.RATE_LIMIT) {
    try {
      const rateLimit = await consumeRateLimit({ store: env.RATE_LIMIT, identity, salt: rateLimitSalt });
      if (!rateLimit.allowed) {
        return json({ ok: false, message: "Too many requests. Please call us or try again later." }, 429, {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Remaining": String(rateLimit.remaining),
        });
      }
    } catch {
      return json({ ok: false, message: "Online requests are temporarily unavailable. Please call us." }, 503);
    }
  }

  const lead = normalizeLead(parsed.data);
  const fingerprint = await fingerprintLead(lead);
  let claim;
  try {
    claim = await dependencies.coordinator.claim(lead.submissionId, fingerprint);
  } catch {
    return json({ ok: false, message: "Online requests are temporarily unavailable. Please call us." }, 503);
  }

  if (claim.action === "complete") return json({ ok: true, message: "This request was already delivered." }, 200);
  if (claim.action === "busy")
    return json({ ok: false, message: "This request is still being processed. Please wait and try again." }, 409);
  if (claim.action === "conflict")
    return json({ ok: false, message: "This request changed. Please refresh the page and try again." }, 409);

  if (claim.action === "deliver_primary") {
    const result = await dependencies.delivery(lead, env as LeadDeliveryEnvironment);
    if (!result.ok) {
      try {
        await dependencies.coordinator.release(lead.submissionId, fingerprint);
      } catch {
        // The safe customer response remains a failure; the lease prevents an immediate duplicate delivery attempt.
      }
      const status = result.reason === "upstream" ? 502 : 503;
      return json({ ok: false, message: "We could not confirm delivery. Please call us instead." }, status);
    }

    await updateState(
      () => dependencies.coordinator.markPrimaryDelivered(lead.submissionId, fingerprint),
      lead,
      dependencies.log,
      "primary_state_update",
    );
  }

  await attemptNotification(lead, fingerprint, dependencies);
  return json(
    { ok: true, message: "Your request was delivered. We will contact you during active hours." },
    claim.action === "deliver_primary" ? 201 : 200,
  );
}

export async function POST(request: Request) {
  return processLeadRequest(request, await getEnvironment());
}
