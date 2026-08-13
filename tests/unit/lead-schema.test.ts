import { describe, expect, it } from "vitest";
import { leadPayloadSchema, looksHuman, normalizeLead } from "@/lib/leads/schema";

const validPayload = {
  service: "car" as const,
  name: "  Jane   Smith ",
  phone: "+1 (206) 555-0123",
  message: "Keys are in the car",
  company: "",
  submittedAt: 1_000_000,
  submissionId: "11111111-1111-4111-8111-111111111111",
  turnstileToken: "verified-token",
  attribution: {
    landingPagePath: "/services/car-lockout",
    utmSource: "google",
    referrerHost: "example.com",
  },
};

describe("lead validation", () => {
  it("normalizes an accepted lead", () => {
    const parsed = leadPayloadSchema.parse(validPayload);
    expect(normalizeLead(parsed)).toEqual({
      service: "car",
      name: "Jane Smith",
      phone: "+1 (206) 555-0123",
      message: "Keys are in the car",
      submissionId: "11111111-1111-4111-8111-111111111111",
      leadId: "KG-111111111111",
      submittedAt: 1_000_000,
      attribution: {
        landingPagePath: "/services/car-lockout",
        utmSource: "google",
        referrerHost: "example.com",
      },
    });
  });

  it.each([
    { ...validPayload, service: "unknown" },
    { ...validPayload, name: "A" },
    { ...validPayload, phone: "abc" },
    { ...validPayload, turnstileToken: "" },
    { ...validPayload, unexpected: "field" },
    { ...validPayload, message: "x".repeat(1001) },
    { ...validPayload, attribution: { utmSource: "unsafe<script>" } },
    { ...validPayload, attribution: { landingPagePath: "https://example.com/private" } },
  ])("rejects invalid or oversized fields", (payload) => {
    expect(leadPayloadSchema.safeParse(payload).success).toBe(false);
  });

  it("rejects honeypot and implausible timing as non-human", () => {
    const parsed = leadPayloadSchema.parse(validPayload);
    expect(looksHuman(parsed, 1_001_999)).toBe(false);
    expect(looksHuman({ ...parsed, company: "spam.example" }, 1_003_000)).toBe(false);
    expect(looksHuman(parsed, 1_003_000)).toBe(true);
  });
});
