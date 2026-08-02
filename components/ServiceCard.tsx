import Link from "next/link";
import type { ServicePageContent } from "@/content/types";
import { Icon, type IconName } from "./Icon";

const categoryIcons: Record<ServicePageContent["category"], IconName> = {
  automotive: "car",
  residential: "home",
  commercial: "building",
};

export function ServiceCard({ service }: { readonly service: ServicePageContent }) {
  return (
    <article className="service-card">
      <div className="service-icon">
        <Icon name={categoryIcons[service.category]} />
      </div>
      <h2>{service.shortTitle}</h2>
      <p>{service.summary}</p>
      <p className="service-price">{service.pricing[0]?.value}</p>
      <Link className="text-link" href={`/services/${service.slug}`}>
        View service details <Icon name="arrow" />
      </Link>
    </article>
  );
}
