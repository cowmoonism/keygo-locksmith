import type { CityContent } from "./types";

export const cities = [
  {
    slug: "everett",
    name: "Everett",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area with owner-provided Everett job context.",
    localGuidance:
      "For apartments, multi-unit properties, or large parking areas, share the building entrance and the vehicle or door location so the technician can find you without delay.",
    nearbyPublishedSlugs: ["marysville", "lake-stevens", "seattle"],
  },
  {
    slug: "marysville",
    name: "Marysville",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area already present in legacy coverage.",
    localGuidance:
      "Send the precise property or parking location and mention any gate, apartment call box, or access instructions when requesting service.",
    nearbyPublishedSlugs: ["everett", "arlington", "lake-stevens"],
  },
  {
    slug: "arlington",
    name: "Arlington",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area already present in legacy coverage.",
    localGuidance:
      "If the service location has a long driveway, gate, rural address marker, or limited mobile reception, include clear arrival directions in the request.",
    nearbyPublishedSlugs: ["marysville", "lake-stevens", "everett"],
  },
  {
    slug: "lake-stevens",
    name: "Lake Stevens",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area already present in legacy coverage.",
    localGuidance:
      "For roadside or parking-area service, share a map pin or the nearest safe landmark along with the vehicle details.",
    nearbyPublishedSlugs: ["everett", "marysville", "arlington"],
  },
  {
    slug: "snohomish",
    name: "Snohomish",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "monroe",
    name: "Monroe",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "mukilteo",
    name: "Mukilteo",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "mill-creek",
    name: "Mill Creek",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "lynnwood",
    name: "Lynnwood",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "edmonds",
    name: "Edmonds",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "bothell",
    name: "Bothell",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "mountlake-terrace",
    name: "Mountlake Terrace",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "shoreline",
    name: "Shoreline",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "kenmore",
    name: "Kenmore",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "kirkland",
    name: "Kirkland",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area already present in legacy coverage.",
    localGuidance:
      "For garages, managed buildings, or restricted parking, confirm how the technician should enter and where the affected vehicle or door is located.",
    nearbyPublishedSlugs: ["bellevue", "seattle", "everett"],
  },
  {
    slug: "redmond",
    name: "Redmond",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "bellevue",
    name: "Bellevue",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area already present in legacy coverage.",
    localGuidance:
      "If service is in a managed building or parking garage, arrange building authorization and share floor, stall, elevator, or loading-access details before dispatch.",
    nearbyPublishedSlugs: ["kirkland", "seattle", "everett"],
  },
  {
    slug: "mercer-island",
    name: "Mercer Island",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no distinct owner-provided local content yet.",
  },
  {
    slug: "seattle",
    name: "Seattle",
    status: "published",
    indexable: true,
    publicationReason: "Primary legacy market with existing service language.",
    localGuidance:
      "Share parking, building access, unit or garage details, and a safe meeting point. Arrival estimates can change with traffic and technician availability.",
    nearbyPublishedSlugs: ["bellevue", "kirkland", "everett"],
  },
] as const satisfies readonly CityContent[];

export type CitySlug = (typeof cities)[number]["slug"];
export const cityMap: ReadonlyMap<string, CityContent> = new Map(cities.map((city) => [city.slug, city]));
export const publishedCities = cities.filter((city) => city.status === "published" && city.indexable);
export const draftCities = cities.filter((city) => city.status === "draft" || !city.indexable);
