import { describe, expect, it } from "vitest";
import { consumeRateLimit, rememberDeliveredSubmission, wasSubmissionDelivered } from "@/lib/leads/rate-limit";

class MemoryStore {
  readonly values = new Map<string, string>();
  async get(key: string) {
    return this.values.get(key) ?? null;
  }
  async put(key: string, value: string) {
    this.values.set(key, value);
  }
}

describe("lead rate limiting", () => {
  it("allows five requests, rejects the sixth, and hashes the identity", async () => {
    const store = new MemoryStore();
    for (let count = 1; count <= 5; count += 1) {
      const result = await consumeRateLimit({
        store,
        identity: "203.0.113.8",
        salt: "test-salt",
        now: 10_000,
        limit: 5,
        windowSeconds: 900,
      });
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(5 - count);
    }
    const denied = await consumeRateLimit({
      store,
      identity: "203.0.113.8",
      salt: "test-salt",
      now: 10_000,
      limit: 5,
      windowSeconds: 900,
    });
    expect(denied.allowed).toBe(false);
    expect([...store.values.keys()].join(" ")).not.toContain("203.0.113.8");
  });

  it("remembers successful submission IDs without storing them in plaintext", async () => {
    const store = new MemoryStore();
    const submissionId = "11111111-1111-4111-8111-111111111111";
    expect(await wasSubmissionDelivered(store, submissionId, "test-salt")).toBe(false);
    await rememberDeliveredSubmission(store, submissionId, "test-salt");
    expect(await wasSubmissionDelivered(store, submissionId, "test-salt")).toBe(true);
    expect([...store.values.keys()].join(" ")).not.toContain(submissionId);
  });
});
