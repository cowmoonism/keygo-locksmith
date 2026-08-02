import type { MetadataRoute } from "next";
import { PRODUCTION_ORIGIN } from "@/content/business";
import { publishedCities } from "@/content/cities";
import { services } from "@/content/services";

const lastModified = new Date("2026-08-02T00:00:00-07:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/services",
    "/service-areas",
    "/how-it-works",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
  ];
  return [
    ...staticPaths.map((path, index) => ({
      url: `${PRODUCTION_ORIGIN}${path}`,
      lastModified,
      changeFrequency: index === 0 ? ("weekly" as const) : ("monthly" as const),
      priority: index === 0 ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${PRODUCTION_ORIGIN}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...publishedCities.map((city) => ({
      url: `${PRODUCTION_ORIGIN}/service-areas/${city.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
