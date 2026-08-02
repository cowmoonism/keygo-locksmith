export const PRODUCTION_ORIGIN = "https://keygolocksmith.com";
export const DEPRECATED_PHONE = "(206) 410-4130";

export const business = {
  name: "KeyGo Locksmith Service",
  legalName: "GOKEY LLC",
  shortName: "KeyGo Locksmith",
  description:
    "Professional mobile locksmith service for vehicles, homes, and businesses across the confirmed Puget Sound service area.",
  email: "info@keygolocksmith.com",
  phone: {
    display: "(206) 746-8980",
    e164: "+12067468980",
    href: "tel:+12067468980",
  },
  whatsapp: {
    display: "(206) 746-8990",
    e164: "+12067468990",
    href: "https://wa.me/12067468990",
  },
  license: "605978466-001-0001",
  isPublicStorefront: false,
  publicLocationLabel: "Mobile service across the Puget Sound area",
  hours: {
    display: "8:00 AM–midnight daily",
    compactDisplay: "8 AM–12 AM daily",
    opens: "08:00",
    closes: "23:59",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  warranty: {
    workmanship: "1-year workmanship warranty",
    remoteBattery: "1-month remote-battery warranty",
  },
  responseEstimate: {
    metro: "30–45 minutes",
    suburbs: "45–60 minutes",
    disclaimer: "Arrival times are estimates and depend on technician availability, traffic, and location.",
  },
  socialImage: "/og-keygo.jpg",
} as const;

export type SiteEnvironment = "development" | "staging" | "production";

export function getSiteEnvironment(): SiteEnvironment {
  const value = process.env.NEXT_PUBLIC_SITE_ENV;
  if (value === "staging" || value === "production") return value;
  return "development";
}

export function getSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return PRODUCTION_ORIGIN;
  return configured.replace(/\/$/, "");
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${getSiteOrigin()}/`).toString();
}

export const businessEntityId = `${PRODUCTION_ORIGIN}/#business`;
export const websiteEntityId = `${PRODUCTION_ORIGIN}/#website`;
