import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { serviceMap, services } from "@/content/services";
import { breadcrumbSchema, createPageMetadata, faqPageSchema, serviceSchema, webPageSchema } from "@/lib/seo";

interface ServicePageProps {
  readonly params: Promise<{ slug: string }>;
}
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceMap.get(slug);
  if (!service) return {};
  return createPageMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = serviceMap.get(slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path },
  ] as const;
  const related = service.relatedSlugs
    .map((relatedSlug) => serviceMap.get(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <PageHero eyebrow={`${service.category} locksmith service`} title={service.title} description={service.intro} />
      <section className="section-pad">
        <div className="container content-grid">
          <article className="content-card">
            <h2>What the service includes</h2>
            <ul className="check-list">
              {service.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
          <article className="content-card">
            <h2>Before the technician arrives</h2>
            <ol className="number-list">
              {service.preparation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </article>
        </div>
      </section>
      <section className="section-pad bg-alt">
        <div className="container pricing-layout">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="section-heading text-left">Estimate before work begins</h2>
            <p>
              Starting prices are owner-provided. Parts, vehicle systems, hardware condition, location, and the final
              scope can change the total. Ask what is included in the estimate.
            </p>
          </div>
          <div className="pricing-table">
            {service.pricing.map((item) => (
              <div className="pricing-row" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <h2 className="section-heading">Common questions</h2>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-alt">
        <div className="container">
          <h2 className="section-heading">Related services</h2>
          <div className="services-grid compact-service-grid">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
          <p className="section-link">
            <Link className="text-link" href="/services">
              Browse every service <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>
      <CallToAction title={`Ask about ${service.shortTitle.toLowerCase()}`} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqPageSchema(service.faqs)} />
      <JsonLd data={webPageSchema(service.title, service.summary, path)} />
    </>
  );
}
