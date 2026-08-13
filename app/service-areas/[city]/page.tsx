import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { business } from "@/content/business";
import { cityMap, publishedCities } from "@/content/cities";
import { serviceMap } from "@/content/services";
import { breadcrumbSchema, cityServiceSchema, createPageMetadata, faqPageSchema, webPageSchema } from "@/lib/seo";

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
  return createPageMetadata({
    title: city.seoTitle ?? `${city.name} Mobile Locksmith Service`,
    description:
      city.seoDescription ??
      `Request supported mobile automotive, residential, or commercial locksmith service in ${city.name}, Washington.`,
    path: `/service-areas/${city.slug}`,
  });
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = cityMap.get(slug);
  if (
    !city ||
    city.status !== "published" ||
    !city.h1 ||
    !city.introduction ||
    !city.serviceContext ||
    !city.relevantServiceSlugs ||
    !city.faqs
  )
    notFound();
  const path = `/service-areas/${city.slug}`;
  const description = city.seoDescription ?? city.introduction;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/service-areas" },
    { name: city.name, path },
  ] as const;
  const nearby =
    city.nearbyPublishedSlugs
      ?.map((nearbySlug) => cityMap.get(nearbySlug))
      .filter((item): item is NonNullable<typeof item> => item?.status === "published") ?? [];
  const featuredServices = city.relevantServiceSlugs
    .map((serviceSlug) => serviceMap.get(serviceSlug))
    .filter((service) => service !== undefined);
  const faqs = city.faqs;

  return (
    <>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <PageHero eyebrow={`${city.name}, Washington`} title={city.h1} description={city.introduction} />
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
            <h2>How the {city.name} request is confirmed</h2>
            <p>{city.serviceContext}</p>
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
              <p>Service address and the affected door or vehicle location.</p>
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
      <JsonLd data={cityServiceSchema(city)} />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd data={webPageSchema(`${city.name} Mobile Locksmith Service`, description, path)} />
    </>
  );
}
