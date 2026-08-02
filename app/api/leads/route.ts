import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { deliverLead, type LeadDeliveryEnvironment } from "@/lib/leads/delivery";
import { consumeRateLimit } from "@/lib/leads/rate-limit";
import { leadPayloadSchema, looksHuman, normalizeLead } from "@/lib/leads/schema";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;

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

function allowedOrigin(request: Request, env: CloudflareEnv): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const configured = [env.NEXT_PUBLIC_SITE_URL, ...(env.ALLOWED_ORIGINS?.split(",") ?? [])]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value));
  configured.push(new URL(request.url).origin);
  return configured.some((value) => {
    try {
      return new URL(value).origin === origin;
    } catch {
      return false;
    }
  });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";", 1)[0] !== "application/json") {
    return json({ ok: false, message: "Send the request as JSON." }, 415);
  }

  const declaredLength = Number.parseInt(request.headers.get("content-length") ?? "0", 10);
  if (declaredLength > MAX_BODY_BYTES) return json({ ok: false, message: "Request is too large." }, 413);

  const env = await getEnvironment();
  const fetchSite = request.headers.get("sec-fetch-site");
  if ((fetchSite === "cross-site" || !allowedOrigin(request, env))) {
    return json({ ok: false, message: "Request origin is not allowed." }, 403);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, message: "Unable to read the request." }, 400);
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) return json({ ok: false, message: "Request is too large." }, 413);

  let unknownPayload: unknown;
  try {
    unknownPayload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, message: "Request body is invalid." }, 400);
  }

  const parsed = leadPayloadSchema.safeParse(unknownPayload);
  if (!parsed.success) return json({ ok: false, message: "Check the highlighted information and try again." }, 422);

  if (!looksHuman(parsed.data)) {
    return json({ ok: true, message: "Request received." }, 202);
  }

  const environment = env.NEXT_PUBLIC_SITE_ENV ?? "development";
  if (!env.RATE_LIMIT && environment !== "development") {
    return json({ ok: false, message: "Online requests are temporarily unavailable. Please call us." }, 503);
  }

  if (env.RATE_LIMIT) {
    const identity = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const rateLimit = await consumeRateLimit({ store: env.RATE_LIMIT, identity, salt: env.RATE_LIMIT_SALT ?? "keygo-lead-rate-limit" });
    if (!rateLimit.allowed) {
      return json(
        { ok: false, message: "Too many requests. Please call us or try again later." },
        429,
        { "Retry-After": String(rateLimit.retryAfterSeconds), "X-RateLimit-Remaining": String(rateLimit.remaining) },
      );
    }
  }

  const result = await deliverLead(normalizeLead(parsed.data), env as LeadDeliveryEnvironment);
  if (!result.ok) {
    const status = result.reason === "upstream" ? 502 : 503;
    return json({ ok: false, message: "We could not confirm delivery. Please call us instead." }, status);
  }

  return json({ ok: true, message: "Your request was delivered. We will contact you during active hours." }, 201);
}
