export type ServiceCategory = "automotive" | "residential" | "commercial";

export interface PriceItem {
  readonly label: string;
  readonly value: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface ServicePageContent {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly category: ServiceCategory;
  readonly summary: string;
  readonly intro: string;
  readonly features: readonly string[];
  readonly preparation: readonly string[];
  readonly pricing: readonly PriceItem[];
  readonly relatedSlugs: readonly string[];
  readonly faqs: readonly FaqItem[];
}

export type CityPublicationStatus = "published" | "draft";

export interface CityContentQuality {
  readonly uniqueIntroduction: boolean;
  readonly uniqueServiceContext: boolean;
  readonly uniqueFaqs: boolean;
  readonly verifiedLocalEvidence: boolean;
  readonly usefulNearbyLinks: boolean;
  readonly uniqueMetadata: boolean;
  readonly noInventedClaims: boolean;
  readonly ownerReviewComplete: boolean;
}

export interface CityContent {
  readonly slug: string;
  readonly name: string;
  readonly status: CityPublicationStatus;
  readonly indexable: boolean;
  readonly publicationReason: string;
  readonly seoTitle?: string;
  readonly seoDescription?: string;
  readonly h1?: string;
  readonly listingSummary?: string;
  readonly introduction?: string;
  readonly serviceContext?: string;
  readonly relevantServiceSlugs?: readonly string[];
  readonly faqs?: readonly FaqItem[];
  readonly nearbyPublishedSlugs?: readonly string[];
  readonly quality?: CityContentQuality;
}

export interface WorkCase {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly width: number;
  readonly height: number;
  readonly tags: readonly string[];
}
