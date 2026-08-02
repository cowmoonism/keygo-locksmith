import type { ReactNode } from "react";
import { business } from "@/content/business";
import { Icon } from "./Icon";

interface PageHeroProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description: string;
  readonly children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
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
        {children}
      </div>
    </section>
  );
}
