import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { business } from "@/content/business";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Call, WhatsApp, email, or send a secure service request to KeyGo Locksmith. Coverage, estimates, and arrival windows are confirmed before dispatch.";
export const metadata: Metadata = createPageMetadata({
  title: "Contact KeyGo Locksmith",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you need help with" description={description} />
      <section className="contact-section section-pad">
        <div className="container contact-grid">
          <div className="contact-form-wrapper">
            <h2>Request service online</h2>
            <p>
              The server validates and delivers the request. If delivery cannot be confirmed, the form tells you to call
              instead of showing a false success.
            </p>
            <LeadForm />
          </div>
          <aside className="contact-info" aria-labelledby="direct-contact">
            <h2 id="direct-contact">Direct contact</h2>
            <div className="contact-item">
              <Icon name="phone" />
              <div>
                <strong>Call</strong>
                <p>
                  <a href={business.phone.href}>{business.phone.display}</a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="whatsapp" />
              <div>
                <strong>WhatsApp only</strong>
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
                <strong>Active hours</strong>
                <p>{business.hours.display}</p>
              </div>
            </div>
            <div className="contact-notice">
              <Icon name="shield" />
              <p>
                Have photo ID and ownership or authorization documents ready. Do not send card details, passwords, or
                identity-document images through the message field.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <JsonLd data={webPageSchema("Contact KeyGo Locksmith", description, "/contact")} />
    </>
  );
}
