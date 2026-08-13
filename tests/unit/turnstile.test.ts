import { describe, expect, it, vi } from "vitest";
import { verifyTurnstile } from "@/lib/leads/turnstile";

const options = {
  token: "token",
  remoteIp: "203.0.113.8",
  idempotencyKey: "11111111-1111-4111-8111-111111111111",
  env: {
    TURNSTILE_SECRET_KEY: "secret",
    TURNSTILE_EXPECTED_HOSTNAMES: "keygolocksmith.com",
  },
};

describe("Turnstile verification", () => {
  it("accepts only the expected action and hostname", async () => {
    const accepted = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ success: true, action: "keygo_lead", hostname: "keygolocksmith.com" }));
    await expect(verifyTurnstile(options, accepted)).resolves.toEqual({ ok: true });

    const wrongAction = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ success: true, action: "other", hostname: "keygolocksmith.com" }));
    await expect(verifyTurnstile(options, wrongAction)).resolves.toEqual({ ok: false, reason: "rejected" });

    const wrongHost = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ success: true, action: "keygo_lead", hostname: "attacker.example" }));
    await expect(verifyTurnstile(options, wrongHost)).resolves.toEqual({ ok: false, reason: "rejected" });
  });

  it("rejects missing configuration, missing tokens, expired or reused tokens, and provider outages", async () => {
    await expect(verifyTurnstile({ ...options, env: {} })).resolves.toEqual({ ok: false, reason: "misconfigured" });
    await expect(verifyTurnstile({ ...options, token: "" }, vi.fn<typeof fetch>())).resolves.toEqual({
      ok: false,
      reason: "rejected",
    });
    for (const errorCode of ["invalid-input-response", "timeout-or-duplicate"]) {
      const rejected = vi
        .fn<typeof fetch>()
        .mockResolvedValue(Response.json({ success: false, "error-codes": [errorCode] }));
      await expect(verifyTurnstile(options, rejected)).resolves.toEqual({ ok: false, reason: "rejected" });
    }
    const outage = vi.fn<typeof fetch>().mockRejectedValue(new DOMException("Timed out", "AbortError"));
    await expect(verifyTurnstile(options, outage)).resolves.toEqual({ ok: false, reason: "upstream" });
  });
});
