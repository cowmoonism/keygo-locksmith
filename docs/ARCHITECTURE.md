# Architecture

## Decision

The site uses a static-first hybrid Next.js App Router application. Public pages are prerendered for resilient, crawlable HTML; only lead delivery runs server-side. OpenNext packages the result for Cloudflare Workers, and a read-only Workers Static Assets incremental cache supplies prerendered dynamic service/city routes.

This keeps essential content independent of client JavaScript while preserving room for a secure form and future genuinely dynamic features.

## Request model

1. Cloudflare Static Assets serves fingerprinted JS/CSS, public images, and prerender cache entries.
2. `custom-worker.ts` reuses the OpenNext fetch handler and exports the submission coordinator Durable Object.
3. Server Components render all marketing, service, city, legal, link, and JSON-LD content.
4. `Header`, `LeadForm`, and `TurnstileWidget` are the only interaction-focused client components.
5. `POST /api/leads` validates and delivers requests server-to-server; it never exposes provider credentials.
6. A primary provider is authoritative. Telegram is attempted only after primary acceptance and has independent retry-safe state.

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
- `lib/leads/` owns validation, attribution, Turnstile, abuse prevention, atomic submission coordination, primary delivery, and secondary notifications.
- `app/` composes routes; it should not become a second business-data store.
- `tests/` enforces data integrity, API behavior, crawlability, security, accessibility, visual state, and performance.

## Cloudflare resources

- `ASSETS`: OpenNext static assets and prerender cache.
- `IMAGES`: Next image optimization binding.
- `WORKER_SELF_REFERENCE`: OpenNext service binding.
- `RATE_LIMIT`: owner-created KV namespace used only for salted, hashed rate-limit counters.
- `LEAD_SUBMISSIONS`: per-environment SQLite-backed Durable Object namespace. It stores only a lead fingerprint and delivery/notification state, never lead PII.
- Secrets: Turnstile, rate-limit salt, selected delivery provider, and optional Telegram bot/destination.

The Worker does not require R2, D1, a queue, or ISR because public content changes only on a reviewed build. A queue is intentionally omitted for the bounded synchronous Telegram attempt.

## Failure behavior

Missing non-development KV, Durable Object, Turnstile, salt, or provider configuration returns a generic non-cacheable error and a call fallback. Provider timeout/non-2xx never becomes UI success. After primary success, Telegram timeout/non-2xx is logged only as a safe category and the customer still receives success. No stack trace or PII is returned or logged.

## Delivery consistency boundary

The Durable Object serializes concurrent requests for a submission ID and retains `processing`, `primary_delivered`, and `complete` states. A webhook receives the stable submission UUID in `Idempotency-Key`. There is still an unavoidable crash window between an external provider accepting a request and the Worker persisting that fact; hard exactly-once delivery therefore also requires the selected webhook to enforce the idempotency key. Google Forms does not document such enforcement and is a weaker operational choice for a strict release gate.

## Future CMS migration

Typed arrays already separate content from page components. `CityContentQuality`, the deterministic publication gate, 12 draft editorial briefs, and the empty `LocalJob` registry prevent status-only publication and fabricated local evidence. A future CMS adapter can validate records into the same shapes, but it must preserve these duplicate/content-quality checks.
