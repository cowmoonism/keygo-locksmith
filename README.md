# KeyGo Locksmith website

Maintainer: `cowmoonism <cowmoonism@gmail.com>`

Repository: `https://github.com/cowmoonism/keygo-locksmith`

Release-candidate migration of the KeyGo static website to Next.js App Router, strict TypeScript, and Cloudflare Workers through OpenNext. The approved green/white layout and conversion hierarchy are preserved; public business facts are centralized in `content/business.ts`. It is not classified as production-ready until real staging, Turnstile, and controlled lead-delivery checks pass.

The live domain is `https://keygolocksmith.com`, but this repository does not attach or deploy that production domain automatically.

## Stack and runtime

- Next.js 16 App Router with React Server Components by default.
- Static generation for marketing, legal, 16 service, and 7 published city-detail pages.
- One Node.js route handler for `POST /api/leads`.
- OpenNext Cloudflare Workers bundle with Workers Static Assets SSG cache and a custom Worker entry point.
- A SQLite-backed Durable Object coordinates each submission ID; KV is used only for salted rate limiting.
- Vitest, Playwright, axe, visual regression, and lab performance budgets.
- Exact package versions and `package-lock.json`.

The legacy HTML/CSS/JS files remain in the repository as migration evidence but are not part of the Next.js deployment.

## Local setup

Requirements: Node.js 20.9 or newer (Node 24 is used in CI) and npm.

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. The online form fails safely until Turnstile and a real delivery provider are configured. Never put a production Turnstile secret in a `NEXT_PUBLIC_*` variable.

## Validation

```powershell
npm run validate
npm run build
npm run build:cloudflare
npm run test:e2e
```

For E2E against the Cloudflare-compatible runtime:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.withered-cell-4235.workers.dev"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "<staging-site-key>"
npm run build:cloudflare
npm run preview:worker
```

Then, in another terminal:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
$env:EXPECT_NOINDEX = "true"
npm run test:e2e
```

OpenNext warns that Windows is less predictable than Linux; the verified local Worker build and preview pass here, while CI uses Ubuntu for the release gate.

## Content model

- `content/business.ts`: legal/brand name, canonical origin, phone, WhatsApp, email, hours, license, storefront status, defaults.
- `content/services.ts`: 16 complete service intents, related services, preparation, pricing qualifiers, and visible FAQ content.
- `content/cities.ts`: all 19 confirmed cities with explicit `published` or `draft` state; only 7 strong pages are indexable.
- `lib/seo.ts`: metadata helpers and JSON-LD derived from verified typed data.

Do not add a city page, review, staff identity, response guarantee, address, coordinates, or local job claim without owner-provided evidence.

## Lead form

The browser sends JSON only to `/api/leads`. The server applies strict Zod validation, explicit origin and size checks, honeypot/timing checks, hashed KV rate limits, Turnstile Siteverify with action/hostname validation, Durable Object coordination, provider timeouts, and confirmed delivery semantics. A stable idempotency key is sent to webhook providers.

Telegram is an optional server-only notification after the primary destination accepts the lead. Telegram failure never reverses confirmed primary delivery, and its retry state does not redeliver the primary lead. Lead PII is not written to browser storage or application logs. See `docs/LEAD_DELIVERY.md` and `docs/TELEGRAM_NOTIFICATIONS.md`.

Required deployment configuration is listed in `.env.example` and `docs/CLOUDFLARE_DEPLOYMENT.md`. Production remains fail-closed when KV, Turnstile, or provider configuration is absent.

## Documentation

Start with:

- `docs/ARCHITECTURE.md`
- `docs/CLOUDFLARE_DEPLOYMENT.md` (includes a no-GitHub, files-only workflow)
- `docs/LEAD_DELIVERY.md`
- `docs/TELEGRAM_NOTIFICATIONS.md`
- `docs/MIGRATION_AUDIT.md`
- `docs/FINAL_VALIDATION.md`
- `docs/OWNER_DECISIONS_REQUIRED.md`

These documents, source files, tests, environment templates, Git metadata, and lockfiles are not served as public assets because Wrangler bundles `custom-worker.ts` and uploads only `.open-next/assets` as static files.
