import { describe, expect, it } from "vitest";
import { business, PRODUCTION_ORIGIN } from "@/content/business";
import { cities, publishedCities } from "@/content/cities";
import { serviceMap, services } from "@/content/services";
import { cityPublicationBlockers, findDuplicateCityProse } from "@/lib/city-publication";
import { businessGraph, canonicalUrl, cityServiceSchema, faqPageSchema, serviceSchema } from "@/lib/seo";
import sitemap from "@/app/sitemap";

function expectUnique(values: readonly string[]) {
  expect(new Set(values).size).toBe(values.length);
}

describe("typed content quality gates", () => {
  it("rejects duplicate city and service identities", () => {
    expectUnique(cities.map((city) => city.slug.toLowerCase()));
    expectUnique(cities.map((city) => city.name.toLowerCase()));
    expectUnique(services.map((service) => service.slug.toLowerCase()));
    expectUnique(services.map((service) => service.title.toLowerCase()));
    expectUnique(services.map((service) => service.summary.toLowerCase()));
  });

  it("requires substantive unique content before a city can be published", () => {
    expect(publishedCities).toHaveLength(7);
    expect(findDuplicateCityProse(publishedCities)).toEqual([]);
    for (const city of publishedCities) {
      expect(cityPublicationBlockers(city, cities, new Set(services.map((service) => service.slug)))).toEqual([]);
      expect(city.introduction?.length).toBeGreaterThanOrEqual(200);
      expect(city.serviceContext?.length).toBeGreaterThanOrEqual(200);
      expect(city.nearbyPublishedSlugs?.length).toBeGreaterThanOrEqual(2);
      expect(city.status).toBe("published");
      expect(city.indexable).toBe(true);
      for (const nearbySlug of city.nearbyPublishedSlugs ?? []) {
        expect(nearbySlug).not.toBe(city.slug);
        expect(publishedCities.some((candidate) => candidate.slug === nearbySlug)).toBe(true);
      }
    }
  });

  it("requires complete service relationships and visible FAQ content", () => {
    expect(services).toHaveLength(16);
    for (const service of services) {
      expect(service.intro.length).toBeGreaterThan(120);
      expect(service.features.length).toBeGreaterThanOrEqual(3);
      expect(service.preparation.length).toBeGreaterThanOrEqual(3);
      expect(service.faqs.length).toBeGreaterThanOrEqual(2);
      service.relatedSlugs.forEach((slug) => expect(serviceMap.has(slug)).toBe(true));
    }
  });

  it("keeps every sitemap URL canonical and unique", () => {
    const urls = sitemap().map((entry) => entry.url);
    expectUnique(urls);
    urls.forEach((url) => expect(url.startsWith(`${PRODUCTION_ORIGIN}/`) || url === PRODUCTION_ORIGIN).toBe(true));
    expect(urls).not.toContain(`${PRODUCTION_ORIGIN}/service-areas/snohomish`);
  });
});

describe("structured data", () => {
  it("serializes verified business facts without private or fabricated data", () => {
    const serialized = JSON.stringify(businessGraph());
    expect(() => JSON.parse(serialized)).not.toThrow();
    expect(serialized).toContain(business.phone.e164);
    expect(serialized).toContain(canonicalUrl("/images/keygo-social-card.webp"));
    expect(serialized).not.toContain("9009 W MALL DR APT 2411");
    expect(serialized).not.toContain("aggregateRating");
    expect(serialized).not.toContain("geo");
    expect(serialized).not.toContain("undefined");
  });

  it("uses exact visible service FAQ text in FAQPage schema", () => {
    for (const service of services) {
      const faqJson = JSON.stringify(faqPageSchema(service.faqs));
      service.faqs.forEach((faq) => {
        expect(faqJson).toContain(faq.question);
        expect(faqJson).toContain(faq.answer);
      });
      expect(JSON.stringify(serviceSchema(service))).toContain(`\"@type\":\"Service\"`);
    }
  });

  it("represents each published city only as an area served and never as a storefront", () => {
    for (const city of publishedCities) {
      const schema = JSON.stringify(cityServiceSchema(city));
      expect(schema).toContain(`\"name\":\"${city.name}, Washington\"`);
      expect(schema).not.toContain("PostalAddress");
      expect(schema).not.toContain("streetAddress");
      expect(schema).not.toContain("geo");
    }
  });
});
