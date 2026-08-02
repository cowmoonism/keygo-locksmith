import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { processSteps } from "@/content/navigation";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

const description =
  "See how KeyGo confirms the request, estimate, authorization, service approach, payment, and warranty before and during a locksmith visit.";
export const metadata: Metadata = createPageMetadata({
  title: "How Locksmith Service Works",
  description,
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="What to expect" title="A clear process from request to receipt" description={description} />
      <section className="section-pad">
        <div className="container timeline">
          {processSteps.map((step, index) => (
            <article className="timeline-step" key={step.title}>
              <div className="step-number">{index + 1}</div>
              <div>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad bg-alt">
        <div className="container content-grid">
          <article className="content-card">
            <h2>Authorization protects everyone</h2>
            <ul className="check-list">
              <li>
                <Icon name="car" />
                Vehicle work requires photo ID and registration, title, or other ownership proof.
              </li>
              <li>
                <Icon name="home" />
                Residential work requires identity and proof of residence or owner authorization.
              </li>
              <li>
                <Icon name="building" />
                Commercial work requires an authorized business or property contact.
              </li>
            </ul>
          </article>
          <article className="content-card">
            <h2>Approval before expanded work</h2>
            <p>
              KeyGo prioritizes non-destructive methods. Drilling, replacement hardware, extra parts, or a material
              price change must be discussed and approved before that work proceeds.
            </p>
            <p>
              If you decline after a technician arrives, the existing terms allow a service-call fee of $59–$89, varying
              by time and distance. Confirm that fee before dispatch.
            </p>
          </article>
        </div>
      </section>
      <CallToAction />
      <JsonLd data={webPageSchema("How Locksmith Service Works", description, "/how-it-works")} />
    </>
  );
}
