import type { MetadataRoute } from "next";
import { getSiteEnvironment, PRODUCTION_ORIGIN } from "@/content/business";

export default function robots(): MetadataRoute.Robots {
  if (getSiteEnvironment() !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${PRODUCTION_ORIGIN}/sitemap.xml`,
    host: PRODUCTION_ORIGIN,
  };
}
