import { DurableObject } from "cloudflare:workers";
import type { SubmissionClaim } from "./submission-coordinator";

const STATE_KEY = "submission-state";
const PROCESSING_LEASE_MS = 2 * 60 * 1_000;

interface StoredSubmissionState {
  readonly fingerprint: string;
  readonly status: "processing" | "primary_delivered" | "complete";
  readonly leaseUntil?: number;
}

function json(body: object, status = 200): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function validFingerprint(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

export class LeadSubmissionCoordinator extends DurableObject<CloudflareEnv> {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") return json({ ok: false }, 405);

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false }, 400);
    }
    const fingerprint = body && typeof body === "object" && "fingerprint" in body ? body.fingerprint : undefined;
    if (!validFingerprint(fingerprint)) return json({ ok: false }, 400);

    const operation = new URL(request.url).pathname.slice(1);
    const state = await this.ctx.storage.get<StoredSubmissionState>(STATE_KEY);

    if (operation === "claim") return this.claim(state, fingerprint);
    if (!state || state.fingerprint !== fingerprint) return json({ ok: false }, 409);

    if (operation === "primary-delivered") {
      await this.ctx.storage.put<StoredSubmissionState>(STATE_KEY, {
        fingerprint,
        status: "primary_delivered",
      });
      return json({ ok: true });
    }

    if (operation === "notification-complete" && state.status !== "processing") {
      await this.ctx.storage.put<StoredSubmissionState>(STATE_KEY, { fingerprint, status: "complete" });
      return json({ ok: true });
    }

    if (operation === "release" && state.status === "processing") {
      await this.ctx.storage.delete(STATE_KEY);
      return json({ ok: true });
    }

    return json({ ok: false }, 409);
  }

  private async claim(state: StoredSubmissionState | undefined, fingerprint: string): Promise<Response> {
    if (state && state.fingerprint !== fingerprint) return json({ action: "conflict" } satisfies SubmissionClaim);
    if (state?.status === "complete") return json({ action: "complete" } satisfies SubmissionClaim);
    if (state?.status === "primary_delivered") return json({ action: "notify_only" } satisfies SubmissionClaim);
    if (state?.status === "processing" && (state.leaseUntil ?? 0) > Date.now())
      return json({ action: "busy" } satisfies SubmissionClaim);

    await this.ctx.storage.put<StoredSubmissionState>(STATE_KEY, {
      fingerprint,
      status: "processing",
      leaseUntil: Date.now() + PROCESSING_LEASE_MS,
    });
    return json({ action: "deliver_primary" } satisfies SubmissionClaim);
  }
}
