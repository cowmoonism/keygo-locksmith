import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { business } from "@/content/business";
import { cities } from "@/content/cities";
import { processSteps } from "@/content/navigation";
import { serviceMap, type ServiceSlug } from "@/content/services";
import { vehicleBrands } from "@/content/vehicles";
import { workCases } from "@/content/work-cases";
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
    description: "Car lockouts, key replacement, programming, and ignition repair",
    icon: "🚗",
    href: "/services/automotive-locksmith",
    price: "From $79",
  },
  {
    title: "Residential",
    description: "Home lockouts, rekeying, deadbolt installation, smart locks",
    icon: "🏠",
    href: "/services/residential-locksmith",
    price: "From $79",
  },
  {
    title: "Commercial",
    description: "Business locks, master key systems, access control",
    icon: "🏢",
    href: "/services/commercial-locksmith",
    price: "Custom Quote",
  },
] as const;

const trustPoints = [
  {
    title: "Licensed & Verified",
    description: `Washington locksmith license ${business.license}`,
  },
  {
    title: "1-Year Warranty",
    description: `${business.warranty.workmanship}; ${business.warranty.remoteBattery}.`,
  },
  {
    title: "Security First",
    description: "Identity, vehicle ownership, or property authority is confirmed before restricted work.",
  },
  {
    title: "Non-Destructive First",
    description: "The technician starts with the least invasive appropriate method and discusses scope changes.",
  },
] as const;

const homepagePricing = [
  { slug: "car-lockout", label: "Lockout (car or home)" },
  { slug: "lock-rekeying", label: "Rekey" },
  { slug: "car-key-duplication", label: "Car key duplicate" },
  { slug: "smart-key-programming", label: "Smart / proximity key" },
  { slug: "all-keys-lost", label: "All car keys lost" },
  { slug: "ignition-repair", label: "Ignition repair" },
] as const satisfies readonly { readonly slug: ServiceSlug; readonly label: string }[];

const residentialPricing = [
  { slug: "home-lockout", label: "House lockout" },
  { slug: "lock-rekeying", label: "Rekey per visit" },
] as const satisfies readonly { readonly slug: ServiceSlug; readonly label: string }[];

const automotivePricing = [
  { slug: "car-lockout", label: "Car lockout" },
  { slug: "car-key-duplication", label: "Key duplicate" },
  { slug: "all-keys-lost", label: "All keys lost" },
  { slug: "smart-key-programming", label: "Smart key" },
  { slug: "ignition-repair", label: "Ignition repair" },
] as const satisfies readonly { readonly slug: ServiceSlug; readonly label: string }[];

const automotiveServiceItems = [
  { slug: "car-lockout", label: "Vehicle lockouts - non-damaging techniques" },
  { slug: "all-keys-lost", label: "Complete key replacement when all keys are lost" },
  { slug: "car-key-duplication", label: "Key duplication for supported vehicles" },
  { slug: "smart-key-programming", label: "Smart key programming for proximity keys" },
  { slug: "ignition-repair", label: "Lock & ignition repair and replacement" },
  { slug: "immobilizer-programming", label: "Immobilizer programming" },
  { slug: "car-key-replacement", label: "Car key replacement for supported models" },
] as const satisfies readonly { readonly slug: ServiceSlug; readonly label: string }[];

const residentialServiceItems = [
  { slug: "home-lockout", label: "Residential lockouts - safe entry methods" },
  { slug: "lock-rekeying", label: "Lock rekeying after moves or lost keys" },
  { slug: "deadbolt-installation", label: "Deadbolt installation and security upgrades" },
  { slug: "smart-lock-installation", label: "Smart lock installation (Wi-Fi & Z-Wave)" },
  { label: "Specialty locks - mailbox, garage, padlocks" },
] as const satisfies readonly { readonly slug?: ServiceSlug; readonly label: string }[];

const commercialServiceItems = [
  { label: "Commercial lock services for offices and retail" },
  { slug: "master-key-systems", label: "Master key systems with high-security cylinders" },
  { slug: "access-control", label: "Electronic access control installation" },
  { label: "Door hardware repair and maintenance" },
  { label: "Professional invoices and COI available" },
] as const satisfies readonly { readonly slug?: ServiceSlug; readonly label: string }[];

function ServiceLinkList({
  items,
}: {
  readonly items: readonly { readonly slug?: ServiceSlug; readonly label: string }[];
}) {
  return (
    <ul className="service-list">
      {items.map((item) => (
        <li key={item.label}>{item.slug ? <Link href={`/services/${item.slug}`}>{item.label}</Link> : item.label}</li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Expert Locksmith Services
              <br />
              When You Need Them Most
            </h1>
            <p className="hero-description">
              Professional mobile locksmith solutions for vehicles, homes, and businesses throughout Seattle and
              surrounding areas. Fast, reliable, and professional.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={business.phone.href}>
                <Image className="btn-icon" src="/images/call-icon.svg" width={18} height={18} alt="" />
                Call {business.phone.display}
              </a>
              <a className="btn btn-outline" href={business.whatsapp.href} target="_blank" rel="noopener noreferrer">
                <Image className="btn-icon" src="/images/whatsapp-icon.svg" width={18} height={18} alt="" />
                WhatsApp
              </a>
            </div>
            <div className="hero-badges" aria-label="Service details">
              <div className="badge">
                <span className="badge-icon" aria-hidden="true">
                  ⚡
                </span>
                <span>8 AM - 12 AM Daily</span>
              </div>
              <div className="badge">
                <span className="badge-icon" aria-hidden="true">
                  🚗
                </span>
                <span>30-45 Min Response</span>
              </div>
              <div className="badge">
                <span className="badge-icon" aria-hidden="true">
                  🛡️
                </span>
                <span>1-Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="quick-services" aria-labelledby="services-heading">
        <div className="container">
          <h2 id="services-heading" className="section-heading">
            <Link href="/services">Our Services</Link>
          </h2>
          <div className="services-grid">
            {categoryCards.map((card) => (
              <Link className="service-box" href={card.href} key={card.title}>
                <span className="service-box-icon" aria-hidden="true">
                  {card.icon}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <strong className="service-price">{card.price}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="why-heading">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2 id="why-heading" className="section-heading">
                <Link href="/about">Why Choose KeyGo</Link>
              </h2>
              <p className="about-intro">
                KeyGo combines clear authorization checks, verified business licensing, and careful service methods for
                vehicle, home, and business lock-and-key work.
              </p>
              <div className="features-list">
                {trustPoints.map((point) => (
                  <article className="feature" key={point.title}>
                    <div className="feature-check" aria-hidden="true">
                      ✓
                    </div>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="coverage" className="coverage-section" aria-labelledby="coverage-heading">
        <div className="container">
          <h2 id="coverage-heading" className="section-heading">
            <Link href="/service-areas">Service Coverage</Link>
          </h2>
          <p className="section-description">We serve Seattle and surrounding areas with mobile locksmith service.</p>
          <div className="coverage-grid">
            <div className="coverage-card">
              <div className="coverage-badge">8 AM - 12 AM Daily</div>
              <p>Our mobile units travel throughout the metro area. We come directly to your location.</p>
              <div className="response-info">
                <div className="response-item">
                  <strong>Metro Area</strong>
                  <span>{business.responseEstimate.metro} average</span>
                </div>
                <div className="response-item">
                  <strong>Suburbs</strong>
                  <span>{business.responseEstimate.suburbs} average</span>
                </div>
              </div>
            </div>
            <div className="coverage-cities">
              <h3>Areas We Serve</h3>
              <div className="cities-tags">
                {cities.map((city) =>
                  city.status === "published" ? (
                    <Link className="city-tag" href={`/service-areas/${city.slug}`} key={city.slug}>
                      {city.name}
                    </Link>
                  ) : (
                    <span className="city-tag" key={city.slug}>
                      {city.name}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="process-section" aria-labelledby="process-heading">
        <div className="container">
          <h2 id="process-heading" className="section-heading">
            <Link href="/how-it-works">How It Works</Link>
          </h2>
          <p className="section-description">Simple, transparent process from your call to completion.</p>
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <article className="step" key={step.title}>
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="automotive" className="detailed-services" aria-labelledby="detailed-heading">
        <div className="container">
          <h2 id="detailed-heading" className="section-heading">
            Detailed Services
          </h2>

          <article className="automotive-card-full">
            <h3>
              <Link href="/services/automotive-locksmith">Automotive Services</Link>
            </h3>
            <div className="automotive-content-grid">
              <div className="automotive-column">
                <h4>What We Do</h4>
                <ServiceLinkList items={automotiveServiceItems} />
              </div>
              <div className="automotive-column">
                <h4>Pricing</h4>
                <div className="service-pricing">
                  {automotivePricing.map((item) => (
                    <div className="price-row" key={item.slug}>
                      <Link href={`/services/${item.slug}`}>{item.label}</Link>
                      <strong>{serviceMap.get(item.slug)?.pricing[0]?.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="automotive-column">
                <h4>Popular Brands We Service</h4>
                <div className="brands-notice">
                  <div className="brands-notice-icon" aria-hidden="true">
                    ℹ️
                  </div>
                  <div className="brands-notice-text">
                    <strong>We service most major car brands!</strong>
                    <p>
                      These are just the most popular ones. Don&apos;t see your brand? Call us — we likely service it
                      too!
                    </p>
                  </div>
                </div>
                <div className="brands-grid">
                  {[vehicleBrands.slice(0, 6), vehicleBrands.slice(6)].map((brands, index) => (
                    <div className="brand-category" key={index === 0 ? "european" : "american-asian"}>
                      <h5>{index === 0 ? "European" : "American & Asian"}</h5>
                      <div className="brand-logos-row">
                        {brands.map((brand) => (
                          <div className="brand-logo-wrapper" key={brand.name}>
                            <Image
                              className="brand-logo-img"
                              src={brand.logo}
                              width={brand.width}
                              height={brand.height}
                              alt=""
                            />
                            <span className="brand-name">{brand.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="brands-note">
                  Most service is for 2005 and newer models. Call with the exact year, make, and model to confirm
                  coverage.
                </p>
              </div>
            </div>
          </article>

          <div className="service-details">
            <article className="service-detail-card">
              <h3>
                <Link href="/services/residential-locksmith">Residential Services</Link>
              </h3>
              <ServiceLinkList items={residentialServiceItems} />
              <div className="service-pricing">
                {residentialPricing.map((item) => (
                  <div className="price-row" key={item.slug}>
                    <Link href={`/services/${item.slug}`}>{item.label}</Link>
                    <strong>{serviceMap.get(item.slug)?.pricing[0]?.value}</strong>
                  </div>
                ))}
              </div>
              <p className="service-note">Photo ID and property authorization are required for restricted work.</p>
            </article>
            <article className="service-detail-card">
              <h3>
                <Link href="/services/commercial-locksmith">Commercial Services</Link>
              </h3>
              <ServiceLinkList items={commercialServiceItems} />
              <div className="service-pricing">
                <div className="price-row">
                  <span>Commercial services</span>
                  <strong>Custom quote</strong>
                </div>
              </div>
              <p className="service-note">The authorized work scope is confirmed before service begins.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="cases" className="cases-section" aria-labelledby="cases-heading">
        <div className="container">
          <h2 id="cases-heading" className="section-heading">
            Our Work
          </h2>
          <p className="section-description">Recent locksmith work documented with original project photos.</p>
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

      <section id="pricing" className="pricing-section" aria-labelledby="pricing-heading">
        <div className="container">
          <h2 id="pricing-heading" className="section-heading">
            Transparent Pricing
          </h2>
          <p className="section-description">No hidden fees. Get an upfront estimate before any work begins.</p>
          <div className="pricing-table">
            {homepagePricing.map((item) => (
              <div className="pricing-row" key={item.slug}>
                <Link href={`/services/${item.slug}`}>{item.label}</Link>
                <strong>{serviceMap.get(item.slug)?.pricing[0]?.value}</strong>
              </div>
            ))}
          </div>
          <p className="pricing-note">*Final price is confirmed before work begins.</p>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrapper">
              <h2 id="contact-heading" className="section-heading">
                <Link href="/contact">Get in Touch</Link>
              </h2>
              <p className="section-description">Fill out the form below and we&apos;ll get back to you quickly.</p>
              <LeadForm />
            </div>
            <aside className="contact-info-wrapper" aria-labelledby="contact-info-heading">
              <div className="contact-info-card">
                <h3 id="contact-info-heading">Contact Information</h3>
                <div className="info-item">
                  <span className="info-icon" aria-hidden="true">
                    📞
                  </span>
                  <div>
                    <strong>Phone</strong>
                    <p>
                      <a href={business.phone.href}>{business.phone.display}</a>
                    </p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon" aria-hidden="true">
                    ✉️
                  </span>
                  <div>
                    <strong>Email</strong>
                    <p>
                      <a href={`mailto:${business.email}`}>{business.email}</a>
                    </p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon" aria-hidden="true">
                    🕐
                  </span>
                  <div>
                    <strong>Hours</strong>
                    <p>{business.hours.display}</p>
                  </div>
                </div>
                <a className="btn btn-primary contact-cta" href={business.phone.href}>
                  <Image className="btn-icon" src="/images/call-icon.svg" width={18} height={18} alt="" />
                  Call Now: {business.phone.display}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <JsonLd data={webPageSchema("KeyGo Locksmith Service", metadata.description as string, "/")} />
    </div>
  );
}
