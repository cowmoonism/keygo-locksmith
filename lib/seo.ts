import type { Metadata } from "next";
import { business, businessEntityId, getSiteEnvironment, PRODUCTION_ORIGIN, websiteEntityId } from "@/content/business";
import { cities } from "@/content/cities";
import type { CityContent, FaqItem, ServicePageContent } from "@/content/types";

interface MetadataInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly indexable?: boolean;
}

export function canonicalUrl(path: string): string {
  return new URL(path, `${PRODUCTION_ORIGIN}/`).toString();
}

export function createPageMetadata({ title, description, path, indexable = true }: MetadataInput): Metadata {
  const canonical = canonicalUrl(path);
  const canIndex = indexable && getSiteEnvironment() === "production";

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: canIndex,
      follow: canIndex,
      googleBot: {
        index: canIndex,
        follow: canIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: business.name,
      title,
      description,
      images: [
        {
          url: canonicalUrl(business.socialImage),
          width: 1200,
          height: 630,
          alt: `${business.name} mobile locksmith service`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [canonicalUrl(business.socialImage)],
    },
  };
}

export function businessGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Locksmith"],
        "@id": businessEntityId,
        name: business.name,
        url: PRODUCTION_ORIGIN,
        logo: canonicalUrl("/images/logo.webp"),
        image: canonicalUrl(business.socialImage),
        description: business.description,
        telephone: business.phone.e164,
        email: business.email,
        identifier: {
          "@type": "PropertyValue",
          name: "Locksmith license",
          value: business.license,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: business.hours.days.map((day) => `https://schema.org/${day}`),
            opens: business.hours.opens,
            closes: business.hours.closes,
          },
        ],
        areaServed: cities.map((city) => ({ "@type": "City", name: `${city.name}, Washington` })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: business.phone.e164,
            contactType: "customer service",
            areaServed: "US-WA",
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteEntityId,
        url: PRODUCTION_ORIGIN,
        name: business.name,
        publisher: { "@id": businessEntityId },
        inLanguage: "en-US",
      },
    ],
  };
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function breadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function serviceSchema(service: ServicePageContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(`/services/${service.slug}`)}#service`,
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    provider: { "@id": businessEntityId },
    areaServed: cities.map((city) => ({ "@type": "City", name: `${city.name}, Washington` })),
    offers: service.pricing.map((price) => ({
      "@type": "Offer",
      name: price.label,
      description: `${price.value}. Final price is confirmed before work begins and depends on the job scope.`,
      url: canonicalUrl(`/services/${service.slug}`),
      priceCurrency: "USD",
    })),
  };
}

export function cityServiceSchema(city: CityContent) {
  const path = `/service-areas/${city.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(path)}#service`,
    name: city.h1 ?? `Mobile locksmith service in ${city.name}, WA`,
    description: city.seoDescription,
    provider: { "@id": businessEntityId },
    areaServed: { "@type": "City", name: `${city.name}, Washington` },
    url: canonicalUrl(path),
  };
}

export function webPageSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl(path)}#webpage`,
    url: canonicalUrl(path),
    name,
    description,
    isPartOf: { "@id": websiteEntityId },
    about: { "@id": businessEntityId },
    inLanguage: "en-US",
  };
}

export function faqPageSchema(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
