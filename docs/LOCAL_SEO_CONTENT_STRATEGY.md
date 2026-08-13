# Local SEO content strategy

## Guardrails

KeyGo keeps one service hierarchy and one city hierarchy. The site must not create the 19-city by 16-service Cartesian product. A city page exists to help a person decide what information and authorization to prepare for a mobile request; it is not evidence of a storefront, technician base, response time, completed job, or local reputation.

This approach follows Google's current guidance to create original, people-first content and avoid scaled pages that add little value. See [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) and [Spam policies for Google Web Search](https://developers.google.com/search/docs/essentials/spam-policies).

The canonical inventory remains 19 owner-confirmed cities. Seven have published pages; twelve remain non-indexable drafts. A city without enough truthful, distinct material stays a draft even when coverage is confirmed.

## Published-page model

`CityContent` stores independent SEO title, description, H1, listing summary, introduction, service context, relevant service links, FAQs, nearby published cities, and `CityContentQuality`. The quality flags record:

- introduction, service context, FAQs, and metadata uniqueness;
- whether useful nearby links exist;
- whether the review found invented claims;
- whether real local evidence exists;
- owner-review completion as an explicit state.

`verifiedLocalEvidence` is informative, not a publication requirement. A page without a legitimate case study omits that section. `ownerReviewComplete` remains `false` until the owner reviews the current wording; the publication gate requires the state to exist and reports it in readiness documentation without falsely claiming approval.

City structured data uses `Service.areaServed` and the canonical business provider. It never adds a city address, `geo`, rating, review count, or separate local business entity. Google documents `LocalBusiness` markup at [Local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).

## Deterministic publication gate

`lib/city-publication.ts` is exercised by Vitest. Merely changing `status` to `published` fails because the gate also requires:

- indexability, unique title and description, a meaningful H1, listing summary, introduction, and service context;
- at least two substantive FAQs;
- at least three valid links to existing services;
- two to four valid nearby links to published confirmed cities;
- complete machine-readable quality state and no prohibited placeholders;
- a production-apex canonical derived from the typed slug;
- no significant prose clone involving another published city.

Long prose is normalized with Unicode NFKC, lowercase conversion, punctuation/whitespace collapse, and replacement of all confirmed city names plus `WA`/`Washington`. Blocks shorter than 20 words are ignored so reusable UI labels are not treated as spam. Exact normalized clones are matched by a deterministic FNV-1a hash. Other blocks use Jaccard similarity over three-word shingles and fail at `0.78` or higher. The threshold and a city-token clone regression are asserted in tests.

## Moving one draft city to published

1. Start from that city's record in `content/city-editorial-briefs.ts`; do not copy another city's finished prose.
2. Ask the owner for the listed missing facts. Use only observed customer questions, supported service details, and permission-cleared evidence.
3. Write a distinct title, description, H1, introduction, service context, and useful FAQs. Do not add neighborhoods, landmarks, parking, drive times, prices, response promises, testimonials, or job counts without evidence.
4. Link only existing service pages that answer the page's intent and two to four reasonable confirmed nearby cities. Do not create city/service combination routes.
5. Add a real `LocalJob` only when the record and publication permission exist. Leave the optional section absent otherwise.
6. Record every `CityContentQuality` flag honestly and obtain owner review of the final wording.
7. Change both `status` and `indexable`, run `npm test`, build, and crawl the full sitemap. Confirm one H1, unique metadata/canonical, valid JSON-LD, sitemap membership, crawlable breadcrumbs, no orphan, and HTTP 200.
8. Update `docs/CITY_CONTENT_READINESS.md` with the evidence and decision. Publish one city per reviewed change.

## Future local job evidence

`content/local-jobs.ts` defines `LocalJob` with typed city and service relationships. The collection is intentionally empty. A city page may later render “Recent Locksmith Work in …” only when `publishedLocalJobsForCity` returns at least one real, permission-cleared record. No sample job is created for demos, staging, or validation.

## Measurement without PII analytics

Lead attribution records only landing pathname, five bounded/sanitized UTM values, and referrer hostname. Full referrer URLs and query strings are discarded, no permanent browser storage is used, and customer fields are not sent to analytics. This supports future city/service lead comparison without fabricated search volume or traffic forecasts.
