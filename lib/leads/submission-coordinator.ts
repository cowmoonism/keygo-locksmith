import type { ValidatedLead } from "./schema";

export type SubmissionClaim =
  | { readonly action: "deliver_primary" }
  | { readonly action: "notify_only" }
  | { readonly action: "complete" }
  | { readonly action: "busy" }
  | { readonly action: "conflict" };

export interface SubmissionCoordinator {
  claim(submissionId: string, fingerprint: string): Promise<SubmissionClaim>;
  markPrimaryDelivered(submissionId: string, fingerprint: string): Promise<void>;
  markNotificationComplete(submissionId: string, fingerprint: string): Promise<void>;
  release(submissionId: string, fingerprint: string): Promise<void>;
}

interface CoordinatorBinding {
  idFromName(name: string): unknown;
  get(id: unknown): {
    fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
  };
}

async function digest(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function fingerprintLead(lead: ValidatedLead): Promise<string> {
  return digest(
    JSON.stringify({
      submissionId: lead.submissionId,
      service: lead.service,
      name: lead.name,
      phone: lead.phone,
      message: lead.message,
      submittedAt: lead.submittedAt,
      attribution: lead.attribution,
    }),
  );
}

async function callCoordinator<T>(
  binding: CoordinatorBinding,
  submissionId: string,
  operation: string,
  fingerprint: string,
): Promise<T> {
  const id = binding.idFromName(submissionId);
  const response = await binding.get(id).fetch(`https://lead-submission/${operation}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fingerprint }),
  });
  if (!response.ok) throw new Error("Lead submission coordination failed");
  return (await response.json()) as T;
}

export function createDurableSubmissionCoordinator(binding: CoordinatorBinding): SubmissionCoordinator {
  return {
    claim: (submissionId, fingerprint) => callCoordinator<SubmissionClaim>(binding, submissionId, "claim", fingerprint),
    markPrimaryDelivered: (submissionId, fingerprint) =>
      callCoordinator<void>(binding, submissionId, "primary-delivered", fingerprint),
    markNotificationComplete: (submissionId, fingerprint) =>
      callCoordinator<void>(binding, submissionId, "notification-complete", fingerprint),
    release: (submissionId, fingerprint) => callCoordinator<void>(binding, submissionId, "release", fingerprint),
  };
}

type MemoryState = "processing" | "primary_delivered" | "complete";

export function createMemorySubmissionCoordinator(): SubmissionCoordinator {
  const states = new Map<string, { fingerprint: string; state: MemoryState }>();
  return {
    async claim(submissionId, fingerprint) {
      const current = states.get(submissionId);
      if (!current) {
        states.set(submissionId, { fingerprint, state: "processing" });
        return { action: "deliver_primary" };
      }
      if (current.fingerprint !== fingerprint) return { action: "conflict" };
      if (current.state === "processing") return { action: "busy" };
      if (current.state === "primary_delivered") return { action: "notify_only" };
      return { action: "complete" };
    },
    async markPrimaryDelivered(submissionId, fingerprint) {
      const current = states.get(submissionId);
      if (!current || current.fingerprint !== fingerprint) throw new Error("Invalid submission state");
      states.set(submissionId, { fingerprint, state: "primary_delivered" });
    },
    async markNotificationComplete(submissionId, fingerprint) {
      const current = states.get(submissionId);
      if (!current || current.fingerprint !== fingerprint || current.state === "processing")
        throw new Error("Invalid submission state");
      states.set(submissionId, { fingerprint, state: "complete" });
    },
    async release(submissionId, fingerprint) {
      const current = states.get(submissionId);
      if (current?.fingerprint === fingerprint && current.state === "processing") states.delete(submissionId);
    },
  };
}
