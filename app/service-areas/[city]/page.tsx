import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { business, businessEntityId } from "@/content/business";
import { cityMap, publishedCities } from "@/content/cities";
import { serviceMap } from "@/content/services";
import { breadcrumbSchema, canonicalUrl, createPageMetadata, faqPageSchema, webPageSchema } from "@/lib/seo";

interface CityPageProps {
  readonly params: Promise<{ city: string }>;
}
export const dynamicParams = false;
export function generateStaticParams() {
  return publishedCities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = cityMap.get(slug);
  if (!city || city.status !== "published") return { robots: { index: false, follow: false } };
  const description = `Mobile automotive, residential, and commercial locksmith service in ${city.name}, Washington. Review preparation, price floors, and how to request service.`;
  return createPageMetadata({
    title: `${city.name} Mobile Locksmith Service`,
    description,
    path: `/service-areas/${city.slug}`,
  });
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = cityMap.get(slug);
  if (!city || city.status !== "published" || !city.localGuidance) notFound();
  const path = `/service-areas/${city.slug}`;
  const description = `KeyGo provides mobile locksmith service for authorized vehicle, home, and business requests in ${city.name}.`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/service-areas" },
    { name: city.name, path },
  ] as const;
  const nearby =
    city.nearbyPublishedSlugs
      ?.map((nearbySlug) => cityMap.get(nearbySlug))
      .filter((item): item is NonNullable<typeof item> => item?.status === "published") ?? [];
  const featuredServices = ["car-lockout", "home-lockout", "commercial-locksmith"]
    .map((serviceSlug) => serviceMap.get(serviceSlug))
    .filter((service) => service !== undefined);
  const faqs = [
    { question: `What location details should I share for service in ${city.name}?`, answer: city.localGuidance },
    {
      question: `Does KeyGo have a walk-in storefront in ${city.name}?`,
      answer: `No. KeyGo is represented as a mobile service-area business and does not claim a public storefront or local office in ${city.name}.`,
    },
  ] as const;
  const localServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(path)}#service`,
    name: `Mobile locksmith service in ${city.name}, WA`,
    description,
    provider: { "@id": businessEntityId },
    areaServed: { "@type": "City", name: `${city.name}, Washington` },
    url: canonicalUrl(path),
  };

  return (
    <>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <PageHero
        eyebrow={`${city.name}, Washington`}
        title={`Mobile locksmith service in ${city.name}`}
        description={`${description} Call with the exact location and job details so coverage, the estimate, and an arrival window can be confirmed.`}
      />
      <section className="section-pad">
        <div className="container content-grid">
          <article className="content-card">
            <h2>Services available by request</h2>
            <ul className="check-list">
              <li>
                <Icon name="car" />
                Automotive lockouts, keys, programming, and supported ignition work
              </li>
              <li>
                <Icon name="home" />
                Home lockouts, rekeying, deadbolts, and compatible smart locks
              </li>
              <li>
                <Icon name="building" />
                Commercial locks, master-key planning, and supported access control
              </li>
            </ul>
            <div className="related-link-list">
              {featuredServices.map((service) => (
                <Link className="text-link" href={`/services/${service.slug}`} key={service.slug}>
                  {service.title} <Icon name="arrow" />
                </Link>
              ))}
            </div>
          </article>
          <article className="content-card">
            <h2>Helpful {city.name} arrival details</h2>
            <p>{city.localGuidance}</p>
            <p>
              Have identity and ownership or property authorization ready. KeyGo does not represent a storefront or
              office in {city.name}.
            </p>
          </article>
        </div>
      </section>
      <section className="section-pad bg-alt">
        <div className="container">
          <p className="eyebrow">Before dispatch</p>
          <h2 className="section-heading">What to share when you call</h2>
          <div className="mini-card-grid">
            <article className="mini-card">
              <Icon name="map" />
              <h3>Exact location</h3>
              <p>Address, safe meeting point, parking, gate, unit, or vehicle location.</p>
            </article>
            <article className="mini-card">
              <Icon name="key" />
              <h3>Lock or vehicle details</h3>
              <p>Year, make, model, key type, door hardware, and the current symptom.</p>
            </article>
            <article className="mini-card">
              <Icon name="shield" />
              <h3>Authorization</h3>
              <p>Photo ID plus vehicle ownership or permission to access the property.</p>
            </article>
          </div>
          <p className="fine-print center">
            Hours: {business.hours.display}. {business.responseEstimate.disclaimer}
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <h2 className="section-heading">Questions about service in {city.name}</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {nearby.length ? (
        <section className="section-pad bg-alt">
          <div className="container">
            <h2 className="section-heading">Other published service-area guides</h2>
            <div className="city-tags center-tags">
              {nearby.map((item) => (
                <Link className="city-tag" href={`/service-areas/${item.slug}`} key={item.slug}>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <CallToAction title={`Request locksmith service in ${city.name}`} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={localServiceSchema} />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd data={webPageSchema(`${city.name} Mobile Locksmith Service`, description, path)} />
    </>
  );
}
