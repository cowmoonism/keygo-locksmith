import { describe, expect, it } from "vitest";
import { cityEditorialBriefs } from "@/content/city-editorial-briefs";
import { cities, draftCities, publishedCities } from "@/content/cities";
import { localJobs, publishedLocalJobsForCity } from "@/content/local-jobs";
import { services } from "@/content/services";
import type { CityContent } from "@/content/types";
import {
  CITY_PROSE_MIN_WORDS,
  CITY_PROSE_SIMILARITY_THRESHOLD,
  cityCanonical,
  cityPublicationBlockers,
  findDuplicateCityProse,
} from "@/lib/city-publication";

const serviceSlugs = new Set(services.map((service) => service.slug));

describe("city publication gate", () => {
  it("passes all seven independently reviewed published pages", () => {
    expect(publishedCities).toHaveLength(7);
    for (const city of publishedCities) {
      expect(cityPublicationBlockers(city, cities, serviceSlugs), city.slug).toEqual([]);
      expect(cityCanonical(city)).toBe(`https://keygolocksmith.com/service-areas/${city.slug}`);
      expect(typeof city.quality?.ownerReviewComplete).toBe("boolean");
    }
  });

  it("prevents a status-only draft publication", () => {
    const draft = draftCities[0] as CityContent;
    const statusOnly: CityContent = { ...draft, status: "published", indexable: true };
    const blockers = cityPublicationBlockers(statusOnly, [...cities, statusOnly], serviceSlugs);
    expect(blockers).toEqual(
      expect.arrayContaining([
        "seo_title_missing_or_thin",
        "seo_description_missing_or_thin",
        "h1_missing_or_thin",
        "introduction_missing_or_thin",
        "service_context_missing_or_thin",
        "service_links_missing",
        "quality_review_missing",
      ]),
    );
  });

  it("detects long city-name template clones deterministically", () => {
    const cloned =
      "Locksmith service in CITY starts by reviewing the requested work, authorization, equipment requirements, scheduling constraints, and final scope before a mobile visit can be confirmed for the customer.";
    const candidates: CityContent[] = [
      {
        slug: "everett",
        name: "Everett",
        status: "published",
        indexable: true,
        publicationReason: "test",
        introduction: cloned.replace("CITY", "Everett"),
      },
      {
        slug: "seattle",
        name: "Seattle",
        status: "published",
        indexable: true,
        publicationReason: "test",
        introduction: cloned.replace("CITY", "Seattle"),
      },
    ];
    const firstRun = findDuplicateCityProse(candidates);
    expect(firstRun).toHaveLength(1);
    expect(firstRun[0]).toMatchObject({ firstSlug: "everett", secondSlug: "seattle", similarity: 1 });
    expect(firstRun[0]?.normalizedHash).toMatch(/^[a-f0-9]{8}$/);
    expect(findDuplicateCityProse(candidates)).toEqual(firstRun);
    expect(CITY_PROSE_MIN_WORDS).toBe(20);
    expect(CITY_PROSE_SIMILARITY_THRESHOLD).toBe(0.78);
  });
});

describe("draft editorial and local-job architecture", () => {
  it("keeps one complete non-publishing brief for every draft city", () => {
    expect(cityEditorialBriefs).toHaveLength(12);
    expect(new Set(cityEditorialBriefs.map((brief) => brief.slug))).toEqual(
      new Set(draftCities.map((city) => city.slug)),
    );
    for (const brief of cityEditorialBriefs) {
      expect(brief.publicationRecommendation).toBe("keep-draft");
      expect(brief.ownerReviewStatus).toBe("not-started");
      expect(brief.primaryCustomerQuestions.length).toBeGreaterThanOrEqual(2);
      expect(brief.relevantExistingServices.length).toBeGreaterThanOrEqual(3);
      expect(brief.relevantExistingServices.every((slug) => serviceSlugs.has(slug))).toBe(true);
      expect(brief.factsStillNeededFromOwner.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("publishes no fabricated local-job records", () => {
    expect(localJobs).toEqual([]);
    for (const city of cities) expect(publishedLocalJobsForCity(city.slug)).toEqual([]);
  });
});
