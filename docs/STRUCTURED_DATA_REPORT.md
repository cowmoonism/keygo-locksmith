# Structured data report

## Graphs in use

- Global layout: `LocalBusiness` + `Locksmith` entity and `WebSite`, with stable `#business` and `#website` IDs.
- Service routes: `Service`, `BreadcrumbList`, visible-content `FAQPage`, and `WebPage`.
- Published city routes: city-scoped `Service`, `BreadcrumbList`, visible-content `FAQPage`, and `WebPage`.
- Hub/legal/contact/about routes: `WebPage`; legal routes also render visible breadcrumbs.

## Verified consistency

All graph values use `content/business.ts`: name, apex URL, primary phone, email, hours, license, image, and service-area city inventory. `areaServed` includes the 19 confirmed cities without claiming offices there. Visible city content explicitly says the business is mobile.

No schema contains a private street/apartment address, coordinates, `aggregateRating`, fabricated reviews, employees, awards, 24/7 claim, social profile, or response guarantee. `sameAs` is omitted because no profile URL is verified. FAQPage text exactly matches visible `<details>` content.

Unit tests parse every generated object and verify phone, image, forbidden fields, FAQ parity, and serialization without `undefined`.

## Owner verification still required

- Current public license status.
- Public storefront status and whether any address/geo may be published.
- Verified Google Business Profile/review/social URLs for possible `sameAs`.
- Final service/pricing/warranty wording.

Run Google Rich Results/schema validation on staging after it is reachable, understanding that valid markup does not guarantee a rich result.
