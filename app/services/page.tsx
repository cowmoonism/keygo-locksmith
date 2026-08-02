import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { serviceCategories } from "@/content/services";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Explore KeyGo automotive, residential, and commercial locksmith services with preparation guidance, price floors, and clear authorization requirements.";
export const metadata: Metadata = createPageMetadata({
  title: "Mobile Locksmith Services",
  description,
  path: "/services",
});

const sections = [
  {
    id: "automotive",
    title: "Automotive locksmith services",
    icon: "car" as const,
    services: serviceCategories.automotive,
  },
  {
    id: "residential",
    title: "Residential locksmith services",
    icon: "home" as const,
    services: serviceCategories.residential,
  },
  {
    id: "commercial",
    title: "Commercial locksmith services",
    icon: "building" as const,
    services: serviceCategories.commercial,
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Mobile locksmith help for cars, homes, and businesses"
        description={description}
      />
      {sections.map((section) => (
        <section className="section-pad service-category-section" id={section.id} key={section.id}>
          <div className="container">
            <div className="section-title-row">
              <div className="service-icon">
                <Icon name={section.icon} />
              </div>
              <h2>{section.title}</h2>
            </div>
            <div className="services-grid compact-service-grid">
              {section.services.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CallToAction />
      <JsonLd data={webPageSchema("Mobile Locksmith Services", description, "/services")} />
    </>
  );
}
