import { describe, expect, it, vi } from "vitest";
import { deliverLead } from "@/lib/leads/delivery";

const lead = {
  service: "car" as const,
  name: "Jane Smith",
  phone: "+1 206 555 0123",
  message: "Car lockout",
  submissionId: "11111111-1111-4111-8111-111111111111",
  leadId: "KG-111111111111",
  submittedAt: 1_000_000,
  attribution: {},
};

describe("lead delivery", () => {
  it("never reports success when delivery is disabled", async () => {
    await expect(deliverLead(lead, { LEAD_PROVIDER: "disabled" })).resolves.toEqual({ ok: false, reason: "disabled" });
  });

  it("posts mapped fields to Google Forms from the server", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response("ok", { status: 200 }));
    const result = await deliverLead(
      lead,
      {
        LEAD_PROVIDER: "google_forms",
        GOOGLE_FORM_ID: "form-id",
        GOOGLE_FORM_SERVICE_ENTRY: "entry.service",
        GOOGLE_FORM_NAME_ENTRY: "entry.name",
        GOOGLE_FORM_PHONE_ENTRY: "entry.phone",
        GOOGLE_FORM_MESSAGE_ENTRY: "entry.message",
      },
      fetcher,
    );
    expect(result).toEqual({ ok: true });
    expect(fetcher).toHaveBeenCalledOnce();
    const [url, init] = fetcher.mock.calls[0] ?? [];
    expect(String(url)).toContain("docs.google.com/forms/d/e/form-id/formResponse");
    expect(String(init?.body)).toContain("entry.phone=%2B1+206+555+0123");
  });

  it("uses the verified legacy Google Forms mapping only in the server adapter", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response("ok", { status: 200 }));
    await expect(deliverLead(lead, { LEAD_PROVIDER: "google_forms" }, fetcher)).resolves.toEqual({ ok: true });
    const [url, init] = fetcher.mock.calls[0] ?? [];
    expect(String(url)).toMatch(/^https:\/\/docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/formResponse$/);
    expect(String(init?.body)).toContain(encodeURIComponent(lead.name).replaceAll("%20", "+"));
  });

  it("passes the stable submission ID as the webhook idempotency key", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 202 }));
    await expect(
      deliverLead(lead, { LEAD_PROVIDER: "webhook", LEAD_WEBHOOK_URL: "https://example.com/leads" }, fetcher),
    ).resolves.toEqual({ ok: true });
    const [, init] = fetcher.mock.calls[0] ?? [];
    expect(new Headers(init?.headers).get("Idempotency-Key")).toBe(lead.submissionId);
    expect(String(init?.body)).toContain(lead.leadId);
  });

  it("requires an HTTPS webhook and treats upstream failure as failure", async () => {
    await expect(
      deliverLead(lead, { LEAD_PROVIDER: "webhook", LEAD_WEBHOOK_URL: "http://example.com/leads" }),
    ).resolves.toEqual({ ok: false, reason: "misconfigured" });
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response("no", { status: 500 }));
    await expect(
      deliverLead(lead, { LEAD_PROVIDER: "webhook", LEAD_WEBHOOK_URL: "https://example.com/leads" }, fetcher),
    ).resolves.toEqual({ ok: false, reason: "upstream" });
  });

  it("treats provider timeouts as delivery failure", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new DOMException("Timed out", "AbortError"));
    await expect(
      deliverLead(lead, { LEAD_PROVIDER: "webhook", LEAD_WEBHOOK_URL: "https://example.com/leads" }, fetcher),
    ).resolves.toEqual({ ok: false, reason: "upstream" });
  });
});
