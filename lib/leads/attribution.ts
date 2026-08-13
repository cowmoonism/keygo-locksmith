import type { LeadAttribution } from "./schema";

const UTM_FIELDS = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
  utm_content: "utmContent",
  utm_term: "utmTerm",
} as const;

function sanitizeUtm(value: string | null): string | undefined {
  const sanitized = value
    ?.normalize("NFKC")
    .replace(/[^\p{L}\p{N} ._~+\-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
  return sanitized || undefined;
}

export function captureLeadAttribution(pageUrl: string, referrer = ""): LeadAttribution {
  let page: URL;
  try {
    page = new URL(pageUrl);
  } catch {
    return {};
  }

  const attribution: Record<string, string> = {};
  const landingPagePath = page.pathname.slice(0, 200);
  if (landingPagePath.startsWith("/")) attribution.landingPagePath = landingPagePath;

  for (const [parameter, field] of Object.entries(UTM_FIELDS)) {
    const value = sanitizeUtm(page.searchParams.get(parameter));
    if (value) attribution[field] = value;
  }

  try {
    const source = new URL(referrer);
    if (["http:", "https:"].includes(source.protocol) && source.hostname !== page.hostname) {
      attribution.referrerHost = source.hostname.toLowerCase().slice(0, 253);
    }
  } catch {
    // Missing and invalid referrers are intentionally omitted.
  }

  return attribution;
}
