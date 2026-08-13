import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/content/cities";
import { createPageMetadata, webPageSchema } from "@/lib/seo";

const description =
  "KeyGo confirms mobile locksmith coverage across 19 Puget Sound cities. Published local guides are limited to cities with enough useful owner-provided context.";
export const metadata: Metadata = createPageMetadata({
  title: "Locksmith Service Areas",
  description,
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero eyebrow="Mobile coverage" title="Confirmed Puget Sound service areas" description={description} />
      <section className="section-pad">
        <div className="container">
          <div className="area-directory">
            {cities.map((city) => (
              <article className="area-card" key={city.slug}>
                <Icon name="map" />
                <div>
                  <h2>{city.name}, WA</h2>
                  <p>
                    {city.status === "published"
                      ? city.listingSummary
                      : "Coverage is confirmed. A city detail page will remain unpublished until KeyGo can add useful, verifiable local information."}
                  </p>
                  {city.status === "published" ? (
                    <Link className="text-link" href={`/service-areas/${city.slug}`}>
                      View {city.name} guide <Icon name="arrow" />
                    </Link>
                  ) : (
                    <span className="draft-label">Coverage confirmed</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CallToAction description="Call with the exact service address or a safe meeting point. Coverage and the arrival estimate are confirmed before dispatch." />
      <JsonLd data={webPageSchema("Locksmith Service Areas", description, "/service-areas")} />
    </>
  );
}
