import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { business } from "@/content/business";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

const description =
  "KeyGo Locksmith Service is a licensed mobile locksmith serving confirmed Puget Sound cities with automotive, residential, and commercial work.";
export const metadata: Metadata = createPageMetadata({ title: "About KeyGo Locksmith", description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KeyGo"
        title="Mobile service with clear authorization and scope"
        description={description}
      />
      <section className="section-pad">
        <div className="container about-story">
          <div>
            <p className="eyebrow">Business facts</p>
            <h2>What this website can verify</h2>
            <p>
              KeyGo operates as a mobile locksmith service. The website does not claim a public storefront, named local
              offices, review totals, awards, or technician biographies that have not been supplied and verified.
            </p>
            <p>
              Published business details are centralized so the phone, WhatsApp number, hours, license, and service
              areas stay consistent across pages and structured data.
            </p>
          </div>
          <dl className="fact-list">
            <div>
              <dt>Legal business</dt>
              <dd>{business.legalName}</dd>
            </div>
            <div>
              <dt>Locksmith license</dt>
              <dd>{business.license}</dd>
            </div>
            <div>
              <dt>Primary phone</dt>
              <dd>
                <a href={business.phone.href}>{business.phone.display}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={business.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  {business.whatsapp.display}
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{business.hours.display}</dd>
            </div>
            <div>
              <dt>Service model</dt>
              <dd>Mobile; no public storefront represented</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="section-pad bg-alt">
        <div className="container">
          <h2 className="section-heading">Service principles</h2>
          <div className="mini-card-grid">
            <article className="mini-card">
              <Icon name="shield" />
              <h3>Verify authority</h3>
              <p>Restricted entry or programming begins only after the requester’s authority is checked.</p>
            </article>
            <article className="mini-card">
              <Icon name="key" />
              <h3>Use the least invasive method</h3>
              <p>Non-destructive methods come first when the lock and situation allow.</p>
            </article>
            <article className="mini-card">
              <Icon name="check" />
              <h3>Confirm the scope</h3>
              <p>Estimates, additional parts, and changed methods are discussed before expanded work.</p>
            </article>
          </div>
        </div>
      </section>
      <CallToAction />
      <JsonLd data={webPageSchema("About KeyGo Locksmith", description, "/about")} />
    </>
  );
}
