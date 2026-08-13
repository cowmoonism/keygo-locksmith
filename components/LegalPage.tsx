import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";

interface LegalPageProps {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly lastUpdated?: string;
  readonly children: ReactNode;
}

export function LegalPage({ title, description, path, lastUpdated = "August 2, 2026", children }: LegalPageProps) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ] as const;
  return (
    <>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <section className="legal-hero">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className="last-updated">Last updated: {lastUpdated}</p>
        </div>
      </section>
      <section className="legal-content">
        <div className="container">
          <article className="legal-prose">{children}</article>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={webPageSchema(title, description, path)} />
    </>
  );
}
