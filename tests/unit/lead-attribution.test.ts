import { describe, expect, it } from "vitest";
import { captureLeadAttribution } from "@/lib/leads/attribution";

describe("lead attribution", () => {
  it("captures pathname, allowlisted UTM characters, and only a cross-site referrer host", () => {
    expect(
      captureLeadAttribution(
        "https://keygolocksmith.com/services/car-lockout?utm_source=Google%3Cads%3E&utm_medium=cpc&utm_campaign=Summer+2026&utm_content=a%2Fb&utm_term=car%20keys",
        "https://search.example/results?q=private-query",
      ),
    ).toEqual({
      landingPagePath: "/services/car-lockout",
      utmSource: "Googleads",
      utmMedium: "cpc",
      utmCampaign: "Summer 2026",
      utmContent: "ab",
      utmTerm: "car keys",
      referrerHost: "search.example",
    });
  });

  it("does not retain query strings, same-site referrers, or invalid URLs", () => {
    expect(
      captureLeadAttribution("https://keygolocksmith.com/contact?customer=Jane", "https://keygolocksmith.com/"),
    ).toEqual({ landingPagePath: "/contact" });
    expect(captureLeadAttribution("not-a-url", "https://example.com/private")).toEqual({});
  });
});
