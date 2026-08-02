import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/business";
import { cities, publishedCities } from "@/content/cities";
import { processSteps } from "@/content/navigation";
import { services } from "@/content/services";
import { vehicleBrands } from "@/content/vehicles";
import { workCases } from "@/content/work-cases";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { ServiceCard } from "@/components/ServiceCard";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Mobile Locksmith for Cars, Homes & Businesses",
  description:
    "KeyGo provides mobile automotive, residential, and commercial locksmith service across 19 confirmed Puget Sound cities. Call for coverage, an estimate, and an ETA.",
  path: "/",
});

const categoryCards = [
  {
    title: "Automotive",
    description:
      "Lockouts, replacement keys, duplication, smart-key programming, immobilizer work, and ignition repair.",
    icon: "car" as const,
    href: "/services#automotive",
    price: "Selected services from $79",
  },
  {
    title: "Residential",
    description: "Home lockouts, rekeying, deadbolts, and compatible smart-lock installation.",
    icon: "home" as const,
    href: "/services#residential",
    price: "Selected services from $79",
  },
  {
    title: "Commercial",
    description: "Commercial locks, master-key planning, door hardware, and supported access-control work.",
    icon: "building" as const,
    href: "/services#commercial",
    price: "Custom quote",
  },
] as const;

const trustPoints = [
  { title: "Licensed", description: `Washington locksmith license ${business.license}`, icon: "shield" as const },
  {
    title: "Clear authorization checks",
    description: "Identity, vehicle ownership, or property authority is confirmed before restricted work.",
    icon: "check" as const,
  },
  {
    title: "Non-destructive first",
    description: "The technician starts with the least invasive appropriate method and discusses scope changes.",
    icon: "key" as const,
  },
  {
    title: "Written warranty terms",
    description: `${business.warranty.workmanship}; ${business.warranty.remoteBattery}.`,
    icon: "clock" as const,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Mobile locksmith service</p>
            <h1 className="hero-title">
              Expert Locksmith Services
              <br />
              When You Need Them Most
            </h1>
            <p className="hero-description">
              Professional help for vehicle, home, and business lock-and-key problems across the confirmed Puget Sound
              service area.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={business.phone.href}>
                <Icon name="phone" className="icon-sm" />
                Call {business.phone.display}
              </a>
              <a className="btn btn-outline" href={business.whatsapp.href} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" className="icon-sm" />
                WhatsApp
              </a>
            </div>
            <div className="hero-badges" aria-label="Service details">
              <span>
                <Icon name="clock" />
                {business.hours.compactDisplay}
              </span>
              <span>
                <Icon name="map" />
                Mobile service
              </span>
              <span>
                <Icon name="shield" />
                {business.warranty.workmanship}
              </span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-ring">
              <Image src="/images/key.webp" width={240} height={260} priority alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="services-overview section-pad" aria-labelledby="services-heading">
        <div className="container">
          <p className="eyebrow">What we do</p>
          <h2 id="services-heading" className="section-heading">
            Our Services
          </h2>
          <p className="section-description">
            Start with the service category, then review the exact process, preparation, and owner-provided price floor.
          </p>
          <div className="services-grid category-grid">
            {categoryCards.map((card) => (
              <article className="service-card category-card" key={card.title}>
                <div className="service-icon">
                  <Icon name={card.icon} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <strong className="service-price">{card.price}</strong>
                <Link className="text-link" href={card.href}>
                  Explore {card.title.toLowerCase()} services <Icon name="arrow" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-pad" aria-labelledby="why-heading">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">Service standards</p>
            <h2 id="why-heading" className="section-heading text-left">
              Why Choose KeyGo
            </h2>
            <p className="section-description text-left">
              Practical safeguards matter when someone is opening a vehicle, home, or business. These standards come
              from the existing KeyGo service policy.
            </p>
            <Link className="text-link" href="/about">
              Read about the business <Icon name="arrow" />
            </Link>
          </div>
          <div className="features-grid">
            {trustPoints.map((point) => (
              <article className="feature-item" key={point.title}>
                <div className="check-icon">
                  <Icon name={point.icon} />
                </div>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coverage-section section-pad" aria-labelledby="coverage-heading">
        <div className="container coverage-grid">
          <div className="coverage-info">
            <p className="eyebrow">Confirmed coverage</p>
            <h2 id="coverage-heading" className="section-heading text-left">
              Service across 19 Puget Sound cities
            </h2>
            <p>
              KeyGo is a mobile service. No public storefront is represented. Call with the exact location so coverage
              and an arrival estimate can be confirmed before dispatch.
            </p>
            <div className="response-info">
              <div className="response-item">
                <strong>Metro estimate</strong>
                <span>{business.responseEstimate.metro}</span>
              </div>
              <div className="response-item">
                <strong>Suburban estimate</strong>
                <span>{business.responseEstimate.suburbs}</span>
              </div>
            </div>
            <p className="fine-print">{business.responseEstimate.disclaimer}</p>
            <Link className="btn btn-outline" href="/service-areas">
              View every service area
            </Link>
          </div>
          <div className="cities-list">
            <h3>Published local guides</h3>
            <div className="city-tags">
              {publishedCities.map((city) => (
                <Link className="city-tag" key={city.slug} href={`/service-areas/${city.slug}`}>
                  {city.name}
                </Link>
              ))}
            </div>
            <p className="coverage-count">
              Coverage also includes {cities.length - publishedCities.length} confirmed cities whose detail pages remain
              unpublished until more useful local information is available.
            </p>
          </div>
        </div>
      </section>

      <section className="process-section section-pad" aria-labelledby="process-heading">
        <div className="container">
          <p className="eyebrow">Straightforward from the start</p>
          <h2 id="process-heading" className="section-heading">
            How It Works
          </h2>
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <article className="process-step" key={step.title}>
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="section-link">
            <Link className="text-link" href="/how-it-works">
              See authorization and service details <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="detailed-services-section section-pad" aria-labelledby="detailed-heading">
        <div className="container">
          <p className="eyebrow">Detailed service pages</p>
          <h2 id="detailed-heading" className="section-heading">
            Choose the exact service
          </h2>
          <div className="services-grid compact-service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="brands-section section-pad" aria-labelledby="brands-heading">
        <div className="container">
          <p className="eyebrow">Vehicle coverage examples</p>
          <h2 id="brands-heading" className="section-heading">
            Popular Brands We Service
          </h2>
          <p className="section-description">
            These are examples from the existing service list, not an exhaustive compatibility guarantee. Most service
            is for 2005 and newer models; call with the exact year, make, and model.
          </p>
          <div className="brand-logos-row">
            {vehicleBrands.map((brand) => (
              <div className="brand-logo-wrapper" key={brand.name}>
                <Image className="brand-logo-img" src={brand.logo} width={80} height={50} alt="" />
                <span className="brand-name">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cases-section section-pad" aria-labelledby="cases-heading">
        <div className="container">
          <p className="eyebrow">Owner-provided project records</p>
          <h2 id="cases-heading" className="section-heading">
            Our Work
          </h2>
          <p className="section-description">
            Only examples with a local owner-provided photograph are shown. Broken placeholder cards from the legacy
            site were removed.
          </p>
          <div className="cases-grid">
            {workCases.map((workCase) => (
              <article className="case-card" key={workCase.title}>
                <div className="case-image">
                  <Image
                    src={workCase.image}
                    alt={workCase.imageAlt}
                    width={workCase.width}
                    height={workCase.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="case-content">
                  <h3>{workCase.title}</h3>
                  <p className="case-description">{workCase.description}</p>
                  <div className="case-details">
                    {workCase.tags.map((tag) => (
                      <span className="case-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-section section-pad" aria-labelledby="pricing-heading">
        <div className="container pricing-layout">
          <div>
            <p className="eyebrow">Owner-provided starting prices</p>
            <h2 id="pricing-heading" className="section-heading text-left">
              Transparent Pricing
            </h2>
            <p>
              Final price depends on the exact hardware, vehicle, parts, location, and work scope. The technician
              confirms the price before work begins.
            </p>
          </div>
          <div className="pricing-table">
            {services
              .filter((service) => service.pricing[0]?.value.startsWith("from"))
              .map((service) => (
                <div className="pricing-row" key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.pricing[0]?.label}</Link>
                  <strong>{service.pricing[0]?.value}</strong>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <div className="contact-form-wrapper">
            <p className="eyebrow">Secure request form</p>
            <h2 id="contact-heading" className="section-heading text-left">
              Get in Touch
            </h2>
            <p className="section-description text-left">
              The form sends information to KeyGo through the server. A success message appears only after the delivery
              provider confirms receipt.
            </p>
            <LeadForm />
          </div>
          <aside className="contact-info" aria-labelledby="contact-info-heading">
            <h2 id="contact-info-heading">Contact information</h2>
            <div className="contact-item">
              <Icon name="phone" />
              <div>
                <strong>Phone</strong>
                <p>
                  <a href={business.phone.href}>{business.phone.display}</a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="whatsapp" />
              <div>
                <strong>WhatsApp</strong>
                <p>
                  <a href={business.whatsapp.href} target="_blank" rel="noopener noreferrer">
                    {business.whatsapp.display}
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="mail" />
              <div>
                <strong>Email</strong>
                <p>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="clock" />
              <div>
                <strong>Hours</strong>
                <p>{business.hours.display}</p>
              </div>
            </div>
            <p className="fine-print">{business.responseEstimate.disclaimer}</p>
          </aside>
        </div>
      </section>
      <JsonLd data={webPageSchema("KeyGo Locksmith Service", metadata.description as string, "/")} />
    </>
  );
}
