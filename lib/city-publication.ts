import { PRODUCTION_ORIGIN } from "@/content/business";
import type { CityContent } from "@/content/types";

export const CITY_PROSE_SIMILARITY_THRESHOLD = 0.78;
export const CITY_PROSE_MIN_WORDS = 20;

const placeholderPattern = /\b(?:todo|tbd|placeholder|lorem ipsum)\b|\{\{?\s*city\s*\}?\}|\[\s*city\s*\]/i;

interface CityProseBlock {
  readonly slug: string;
  readonly field: string;
  readonly normalized: string;
  readonly hash: string;
  readonly words: readonly string[];
}

export interface DuplicateCityProse {
  readonly firstSlug: string;
  readonly secondSlug: string;
  readonly firstField: string;
  readonly secondField: string;
  readonly similarity: number;
  readonly normalizedHash?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalizeCityProse(value: string, cityNames: readonly string[]): string {
  let normalized = value.normalize("NFKC").toLowerCase();
  for (const name of [...cityNames].sort((left, right) => right.length - left.length)) {
    normalized = normalized.replace(new RegExp(`\\b${escapeRegExp(name.toLowerCase())}\\b`, "gu"), " city ");
  }
  return normalized
    .replace(/\bwashington\b|\bwa\b/gu, " state ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizedHash(value: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function shingles(words: readonly string[]): Set<string> {
  const result = new Set<string>();
  for (let index = 0; index <= words.length - 3; index += 1) result.add(words.slice(index, index + 3).join(" "));
  return result;
}

function jaccard(left: readonly string[], right: readonly string[]): number {
  const leftSet = shingles(left);
  const rightSet = shingles(right);
  const intersection = [...leftSet].filter((value) => rightSet.has(value)).length;
  const union = new Set([...leftSet, ...rightSet]).size;
  return union === 0 ? 0 : intersection / union;
}

function proseBlocks(cities: readonly CityContent[]): CityProseBlock[] {
  const cityNames = cities.map((city) => city.name);
  return cities.flatMap((city) => {
    const values = [
      ["introduction", city.introduction],
      ["serviceContext", city.serviceContext],
      ...(city.faqs?.flatMap((faq, index) => [
        [`faq.${index}.question`, faq.question] as const,
        [`faq.${index}.answer`, faq.answer] as const,
      ]) ?? []),
    ] as const;
    return values.flatMap(([field, value]) => {
      if (!value) return [];
      const normalized = normalizeCityProse(value, cityNames);
      const words = normalized.split(" ").filter(Boolean);
      if (words.length < CITY_PROSE_MIN_WORDS) return [];
      return [{ slug: city.slug, field, normalized, hash: normalizedHash(normalized), words }];
    });
  });
}

export function findDuplicateCityProse(cities: readonly CityContent[]): DuplicateCityProse[] {
  const blocks = proseBlocks(cities);
  const duplicates: DuplicateCityProse[] = [];
  for (let leftIndex = 0; leftIndex < blocks.length; leftIndex += 1) {
    const left = blocks[leftIndex];
    if (!left) continue;
    for (let rightIndex = leftIndex + 1; rightIndex < blocks.length; rightIndex += 1) {
      const right = blocks[rightIndex];
      if (!right || left.slug === right.slug) continue;
      if (left.hash === right.hash) {
        duplicates.push({
          firstSlug: left.slug,
          secondSlug: right.slug,
          firstField: left.field,
          secondField: right.field,
          similarity: 1,
          normalizedHash: left.hash,
        });
        continue;
      }
      const similarity = jaccard(left.words, right.words);
      if (similarity >= CITY_PROSE_SIMILARITY_THRESHOLD) {
        duplicates.push({
          firstSlug: left.slug,
          secondSlug: right.slug,
          firstField: left.field,
          secondField: right.field,
          similarity,
        });
      }
    }
  }
  return duplicates;
}

function wordCount(value?: string): number {
  return value?.trim().split(/\s+/).filter(Boolean).length ?? 0;
}

function hasPlaceholder(value?: string): boolean {
  return Boolean(value && placeholderPattern.test(value));
}

export function cityCanonical(city: CityContent): string {
  return `${PRODUCTION_ORIGIN}/service-areas/${city.slug}`;
}

export function cityPublicationBlockers(
  city: CityContent,
  allCities: readonly CityContent[],
  existingServiceSlugs: ReadonlySet<string>,
): readonly string[] {
  const blockers = new Set<string>();
  const publishedPeers = allCities.filter(
    (candidate) => candidate.status === "published" && candidate.slug !== city.slug,
  );

  if (city.status !== "published") blockers.add("status_not_published");
  if (!city.indexable) blockers.add("indexable_false");
  if (!city.seoTitle || city.seoTitle.length < 20) blockers.add("seo_title_missing_or_thin");
  if (!city.seoDescription || city.seoDescription.length < 110) blockers.add("seo_description_missing_or_thin");
  if (!city.h1 || city.h1.length < 20) blockers.add("h1_missing_or_thin");
  if (!city.listingSummary || wordCount(city.listingSummary) < 14) blockers.add("listing_summary_missing_or_thin");
  if (!city.introduction || wordCount(city.introduction) < 45) blockers.add("introduction_missing_or_thin");
  if (!city.serviceContext || wordCount(city.serviceContext) < 40) blockers.add("service_context_missing_or_thin");
  if (!city.faqs || city.faqs.length < 2) blockers.add("faqs_missing_or_thin");
  if (city.faqs?.some((faq) => wordCount(faq.question) < 6 || wordCount(faq.answer) < 24))
    blockers.add("faq_item_missing_or_thin");
  if (!city.relevantServiceSlugs || city.relevantServiceSlugs.length < 3) blockers.add("service_links_missing");
  if (city.relevantServiceSlugs?.some((slug) => !existingServiceSlugs.has(slug))) blockers.add("service_link_invalid");
  if (!city.nearbyPublishedSlugs || city.nearbyPublishedSlugs.length < 2 || city.nearbyPublishedSlugs.length > 4)
    blockers.add("nearby_links_missing_or_excessive");
  if (
    city.nearbyPublishedSlugs?.some(
      (slug) =>
        slug === city.slug ||
        !allCities.some((candidate) => candidate.slug === slug && candidate.status === "published"),
    )
  )
    blockers.add("nearby_link_invalid");

  if (!city.quality) blockers.add("quality_review_missing");
  if (
    city.quality &&
    (!city.quality.uniqueIntroduction ||
      !city.quality.uniqueServiceContext ||
      !city.quality.uniqueFaqs ||
      !city.quality.usefulNearbyLinks ||
      !city.quality.uniqueMetadata ||
      !city.quality.noInventedClaims)
  )
    blockers.add("quality_review_failed");
  if (city.quality && typeof city.quality.ownerReviewComplete !== "boolean") blockers.add("owner_review_state_missing");

  const values = [
    city.seoTitle,
    city.seoDescription,
    city.h1,
    city.listingSummary,
    city.introduction,
    city.serviceContext,
    ...(city.faqs?.flatMap((faq) => [faq.question, faq.answer]) ?? []),
  ];
  if (values.some(hasPlaceholder)) blockers.add("prohibited_placeholder");
  if (publishedPeers.some((peer) => peer.seoTitle?.toLowerCase() === city.seoTitle?.toLowerCase()))
    blockers.add("seo_title_duplicate");
  if (publishedPeers.some((peer) => peer.seoDescription?.toLowerCase() === city.seoDescription?.toLowerCase()))
    blockers.add("seo_description_duplicate");
  if (!cityCanonical(city).startsWith(`${PRODUCTION_ORIGIN}/service-areas/`)) blockers.add("canonical_invalid");
  if (
    findDuplicateCityProse(allCities.filter((candidate) => candidate.status === "published")).some((duplicate) =>
      [duplicate.firstSlug, duplicate.secondSlug].includes(city.slug),
    )
  )
    blockers.add("duplicate_city_prose");

  return [...blockers].sort();
}
