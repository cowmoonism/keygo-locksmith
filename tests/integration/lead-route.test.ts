import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { allowedOrigin, POST } from "@/app/api/leads/route";

const originalEnvironment = { ...process.env };

function request(body: object, origin = "http://localhost:3000", extraHeaders: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, ...extraHeaders },
    body: JSON.stringify(body),
  });
}

function payload(overrides: Record<string, unknown> = {}) {
  return {
    service: "home",
    name: "Jane Smith",
    phone: "+1 206 555 0123",
    message: "Locked out",
    company: "",
    submittedAt: Date.now() - 3_000,
    submissionId: "11111111-1111-4111-8111-111111111111",
    turnstileToken: "verified-token",
    ...overrides,
  };
}

function turnstileAccepted() {
  return Response.json({ success: true, action: "keygo_lead", hostname: "localhost" });
}

describe("POST /api/leads", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SITE_ENV = "development";
    process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
    process.env.ALLOWED_ORIGINS = "http://localhost:3000";
    process.env.LEAD_PROVIDER = "disabled";
    process.env.TURNSTILE_SECRET_KEY = "test-secret";
    process.env.TURNSTILE_EXPECTED_HOSTNAMES = "localhost";
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(turnstileAccepted()));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnvironment };
  });

  it("rejects cross-origin requests", async () => {
    const response = await POST(request(payload(), "https://attacker.example", { "Sec-Fetch-Site": "cross-site" }));
    expect(response.status).toBe(403);
  });

  it("uses only explicit staging origins and never trusts the request URL host", () => {
    const env = {
      NEXT_PUBLIC_SITE_ENV: "staging" as const,
      NEXT_PUBLIC_SITE_URL: "https://keygo-locksmith-staging.workers.dev",
      ALLOWED_ORIGINS: "https://staging.example.com",
    };
    expect(
      allowedOrigin(
        new Request("https://attacker.example/api/leads", {
          headers: { Origin: "https://attacker.example" },
        }),
        env,
      ),
    ).toBe(false);
    expect(
      allowedOrigin(
        new Request("https://internal-host/api/leads", {
          headers: { Origin: "https://staging.example.com" },
        }),
        env,
      ),
    ).toBe(true);
  });

  it("rejects invalid fields and oversized requests", async () => {
    expect((await POST(request(payload({ phone: "bad" })))).status).toBe(422);
    expect((await POST(request(payload(), undefined, { "Content-Length": "20000" }))).status).toBe(413);
  });

  it("rejects honeypot submissions without delivering", async () => {
    const response = await POST(request(payload({ company: "spam.example" })));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ ok: false });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects a missing, invalid, or reused Turnstile token", async () => {
    expect((await POST(request(payload({ turnstileToken: "" })))).status).toBe(422);
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ success: false, "error-codes": ["timeout-or-duplicate"] }));
    const response = await POST(request(payload()));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ ok: false });
  });

  it("does not claim success when no delivery provider is configured", async () => {
    const response = await POST(request(payload()));
    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    await expect(response.json()).resolves.toMatchObject({ ok: false });
  });

  it("returns success only after the webhook confirms delivery", async () => {
    process.env.LEAD_PROVIDER = "webhook";
    process.env.LEAD_WEBHOOK_URL = "https://example.com/leads";
    vi.mocked(fetch)
      .mockResolvedValueOnce(turnstileAccepted())
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    const response = await POST(request(payload()));
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toMatchObject({ ok: true });
  });
});
