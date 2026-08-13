# Technical SEO implementation

## Implemented foundation

- One canonical entity host: `https://keygolocksmith.com`.
- Self-referencing canonicals, unique titles/descriptions, Open Graph/Twitter metadata, and one intended H1 on every indexable page.
- Purpose-built 1200x630 WebP social card.
- Native `sitemap.xml`, `robots.txt`, manifest, icons, clean legal URLs, permanent `.html` redirects, and non-trailing-slash policy.
- Permanent host redirects for `www`, the production workers.dev hostname, and pages.dev previews in Next redirect rules; Cloudflare Always Use HTTPS remains the edge-level HTTP redirect.
- Build-time staging/preview `noindex, nofollow` in metadata, robots, and `X-Robots-Tag`.
- Crawlable HTML links between hubs, service pages, published city guides, related services, nearby published cities, and breadcrumbs.
- 16 differentiated service routes and only 7 publishable city routes; 12 confirmed cities remain draft and absent from route generation/sitemap.
- JSON-LD derived from centralized verified data; no ratings, reviews, coordinates, private address, or invented locations.

## Automated checks

Tests fail on duplicate typed slugs/titles/summaries, conflicting phone/hours/domain, private-address exposure, deprecated phone, status-only city publication, thin or cloned city prose, invalid service/nearby relationships, placeholders, sitemap duplicates/drafts, broken or redirected indexable routes, missing H1/canonical/metadata/breadcrumbs, duplicate metadata, invalid or fake-address JSON-LD, concealed long keyword copy, or orphan/broken internal links.

The crawler checks every sitemap route and same-origin link against the production build. Technical files and draft routes are not public.

## Content mapping notes

The required concepts are covered without creating duplicate intent pages:

- Automotive Locksmith is the automotive category on `/services` with strong child intents.
- All Keys Lost is handled on `/services/car-key-replacement`.
- House Lockout maps to `/services/home-lockout`.
- Rekey Service maps to `/services/lock-rekeying`.
- Residential and Commercial Locksmith are represented by the category hub and `/services/commercial-locksmith`; no near-duplicate doorway pages were added.

## External work

Technical correctness does not guarantee rankings. Search Console validation, Google Business Profile work, citations, real reviews/photos, and city-specific evidence remain operational tasks in `LOCAL_SEO_OPERATIONS.md`.
