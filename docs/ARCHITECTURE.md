# Architecture

## Decision

The site uses a static-first hybrid Next.js App Router application. Public pages are prerendered for resilient, crawlable HTML; only lead delivery runs server-side. OpenNext packages the result for Cloudflare Workers, and a read-only Workers Static Assets incremental cache supplies prerendered dynamic service/city routes.

This keeps essential content independent of client JavaScript while preserving room for a secure form and future genuinely dynamic features.

## Request model

1. Cloudflare Static Assets serves fingerprinted JS/CSS, public images, and prerender cache entries.
2. The OpenNext Worker resolves App Router pages and metadata.
3. Server Components render all marketing, service, city, legal, link, and JSON-LD content.
4. `Header`, `LeadForm`, and `TurnstileWidget` are the only interaction-focused client components.
5. `POST /api/leads` validates and delivers requests server-to-server; it never exposes provider credentials.

## Route inventory

- Static hubs: `/`, `/services`, `/service-areas`, `/how-it-works`, `/about`, `/contact`.
- Legal: `/privacy-policy`, `/terms-of-use`; old `.html` URLs permanently redirect.
- Service SSG: `/services/[slug]` for all 16 entries in `content/services.ts`.
- City SSG: `/service-areas/[city]` for the 7 `published` entries only.
- Generated: `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, 404.
- Dynamic: `POST /api/leads` only.

## Boundaries

- `content/` owns verified, typed editorial/business data.
- `components/` owns reusable presentation and interaction.
- `lib/seo.ts` owns canonical/metadata/schema construction.
- `lib/leads/` owns validation, Turnstile, abuse prevention, deduplication, and provider delivery.
- `app/` composes routes; it should not become a second business-data store.
- `tests/` enforces data integrity, API behavior, crawlability, security, accessibility, visual state, and performance.

## Cloudflare resources

- `ASSETS`: OpenNext static assets and prerender cache.
- `IMAGES`: Next image optimization binding.
- `WORKER_SELF_REFERENCE`: OpenNext service binding.
- `RATE_LIMIT`: owner-created KV namespace used only for hashed rate-limit and delivered-submission keys.
- Secrets: Turnstile, rate-limit salt, and the selected delivery provider.

The Worker does not require R2, D1, a queue, or ISR because public content changes only on a reviewed build.

## Failure behavior

Missing non-development KV, Turnstile, salt, or provider configuration returns a generic non-cacheable error and a call fallback. Provider timeout/non-2xx never becomes UI success. No stack trace or PII is returned or logged.

## Future CMS migration

Typed arrays already separate content from page components. A future CMS adapter can validate records into the same `ServicePageContent` and `CityContent` shapes. Keep build-time duplicate/content-quality checks when changing the source.
