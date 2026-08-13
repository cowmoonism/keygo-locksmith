# Cloudflare Workers deployment

No production deployment or domain attachment is authorized by this repository. Validate a staging Worker first and connect `keygolocksmith.com` only after explicit owner approval.

## What can and cannot be uploaded as files

This is a hybrid Next.js Worker, not a plain static Pages site. Cloudflare Pages drag-and-drop of `index.html` would omit `/api/leads`, OpenNext routing, image optimization, security logic, and SSG cache. Without GitHub, use the files in this folder plus Wrangler as described below. No GitHub account is required.

Do not upload the repository root to public static hosting. Wrangler bundles `custom-worker.ts` with the generated OpenNext handler and uploads only `.open-next/assets` as public static files, so README files, audits, source, tests, `.env.example`, Git data, and lockfiles stay private. `upload_source_maps` is explicitly `false`; the `.map` emitted only in a local `--dry-run --outdir` diagnostic is not uploaded.

## Prerequisites

- Node.js 20.9+ (Node 24 recommended) and npm.
- A Cloudflare account with Workers, KV, SQLite-backed Durable Objects, and Turnstile access.
- A staging Turnstile widget restricted to `keygo-locksmith-staging.workers.dev`.
- A verified Google Forms destination or HTTPS webhook for lead delivery.

From the extracted project folder:

```powershell
npm ci
npx wrangler login
npx wrangler whoami
```

`wrangler login` opens Cloudflare authorization in the browser. Do not paste API tokens into chat, files, or source control.

## 1. Create the staging abuse-prevention KV binding

Run this once:

```powershell
npx wrangler kv namespace create keygo-lead-guard-staging --binding RATE_LIMIT --env staging --update-config
```

Review the resulting `env.staging.kv_namespaces` entry in `wrangler.jsonc`. It must bind the generated namespace ID as `RATE_LIMIT`. KV IDs are account identifiers, not secrets, but they must be the real IDs returned by Cloudflare; never invent them.

Create a separate namespace for production only when production is approved:

```powershell
npx wrangler kv namespace create keygo-lead-guard-production --binding RATE_LIMIT --env production --update-config
```

## 2. Configure Turnstile

Cloudflare dashboard: Turnstile > Add widget.

- Use a separate widget for staging and production.
- Staging hostname: `keygo-locksmith-staging.workers.dev`.
- Production hostname later: `keygolocksmith.com`.
- Copy the site key for the build; keep the secret server-only.
- The code requires action `keygo_lead` and verifies the returned hostname.

Set server-only staging secrets interactively:

```powershell
npx wrangler secret put TURNSTILE_SECRET_KEY --env staging
npx wrangler secret put RATE_LIMIT_SALT --env staging
```

Use a long random value for `RATE_LIMIT_SALT`. Turnstile tokens expire and are single-use. The submission UUID is coordinated by the environment-specific `LEAD_SUBMISSIONS` Durable Object already declared in `wrangler.jsonc`; no Durable Object ID needs to be pasted into the file.

## 3. Configure lead delivery

The staging `LEAD_PROVIDER` is intentionally `disabled` until a destination is approved. Choose exactly one provider and change only `env.staging.vars.LEAD_PROVIDER` in `wrangler.jsonc`.

Google Forms:

```powershell
npx wrangler secret put GOOGLE_FORM_ID --env staging
npx wrangler secret put GOOGLE_FORM_SERVICE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_NAME_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_PHONE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_MESSAGE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_SUBMISSION_ID_ENTRY --env staging
```

The submission-ID field is optional but recommended for investigation. Set `LEAD_PROVIDER` to `google_forms`. The adapter posts from the Worker and treats only a confirmed successful upstream response as success. Google Forms does not document idempotent insertion, so it is not the recommended provider when hard duplicate control is required.

Private HTTPS webhook:

```powershell
npx wrangler secret put LEAD_WEBHOOK_URL --env staging
npx wrangler secret put LEAD_WEBHOOK_TOKEN --env staging
```

Set `LEAD_PROVIDER` to `webhook`. The URL must be HTTPS and the destination should enforce the `Idempotency-Key` header. Never expose the token as `NEXT_PUBLIC_*`.

## 4. Configure optional Telegram notifications

Telegram remains secondary to the provider above. Use a staging-only bot or private topic first:

```powershell
npx wrangler secret put TELEGRAM_BOT_TOKEN --env staging
npx wrangler secret put TELEGRAM_CHAT_ID --env staging
npx wrangler secret put TELEGRAM_MESSAGE_THREAD_ID --env staging
```

The topic secret is optional. Enter values only at Wrangler's interactive prompt. After verification, change only `env.staging.vars.TELEGRAM_NOTIFICATIONS_ENABLED` to `true`. Keep production `false` until separate production credentials and destination are approved. See `docs/TELEGRAM_NOTIFICATIONS.md`.

## 5. Build and test the Cloudflare runtime locally

PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.workers.dev"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "<real-staging-site-key>"
npm run validate
npm run build:cloudflare
npx wrangler deploy --dry-run --env staging
npm run preview:worker
```

Open `http://127.0.0.1:8787`. In a second terminal:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
$env:EXPECT_NOINDEX = "true"
npm run test:e2e
```

Expected: published routes return 200, draft cities return 404, `robots.txt` disallows all staging crawling, and responses include `X-Robots-Tag: noindex, nofollow`.

Next's local adapter warns that an internal Durable Object is unavailable during `next build`; the actual OpenNext custom-worker bundle is the deployment artifact. The required `wrangler deploy --dry-run --env staging` gate must list `LEAD_SUBMISSIONS (LeadSubmissionCoordinator)`. OpenNext also prints a general Windows warning; use WSL or Ubuntu CI as the release gate if Windows preview behaves unpredictably.

## 6. Deploy staging from local files (no GitHub)

With the same public build variables still set:

```powershell
npm run deploy:staging
```

This creates/updates only `keygo-locksmith-staging`; it does not attach the production domain. Test:

- homepage, representative service, city, contact, both legal pages, 404;
- mobile menu, keyboard Escape/focus return, reduced motion, and no horizontal overflow;
- correct phone `(206) 746-8980` and WhatsApp `(206) 746-8990`;
- canonical URLs still point to the production apex while staging stays `noindex`;
- a valid test lead reaches the approved staging destination exactly once;
- an enabled staging Telegram channel receives the same stable lead ID, and a notification retry does not create a second primary record;
- invalid/reused Turnstile, provider failure, and missing configuration show an accessible error, never success.

## GitHub/Cloudflare Builds option

If repository access is restored, use `.github/workflows/ci.yml` for review gates and the manual `deploy-staging.yml` workflow. For Cloudflare Git integration use Node 24, root directory `/`, install `npm ci`, build `npm run build:cloudflare`, and deploy `npx opennextjs-cloudflare deploy --env staging`. Add the public Turnstile site key as a build environment variable and server secrets as Worker secrets. Do not auto-deploy production from pull requests.

Protect `main` in GitHub: require pull requests and at least one approval, require conversation resolution, require the CI validation and CodeQL checks, require the branch to be current before merge, block force pushes/deletion, and restrict bypass rights. Configure GitHub `staging` and `production` environments separately; production should require an owner reviewer and must not be available to pull-request jobs.

## Production cutover (only after written approval)

1. Create separate production KV and Turnstile resources and configure provider and, if approved, separate Telegram secrets under `--env production`.
2. Build with `NEXT_PUBLIC_SITE_ENV=production`, `NEXT_PUBLIC_SITE_URL=https://keygolocksmith.com`, and the production Turnstile site key.
3. Deploy the production Worker without a domain first and run smoke tests.
4. Cloudflare dashboard > Worker > Settings > Domains & Routes > Add > Custom Domain > `keygolocksmith.com`.
5. Enable SSL/TLS > Edge Certificates > Always Use HTTPS.
6. Add a proxied `www` DNS record, then a Single Redirect Rule preserving path/query: `https://www.keygolocksmith.com/*` to `https://keygolocksmith.com/${1}`, status 308.
7. Confirm the Worker/app redirect for `keygo-locksmith-production.workers.dev` and any `*.pages.dev` preview hostname, with no redirect chain.
8. Verify Search Console, sitemap, robots, canonicals, headers, form, and logs before announcing cutover.

Do not add production routes to `wrangler.jsonc` during staging review.

## Cache policy

- Fingerprinted `/_next/static/*`: one year immutable via `public/_headers`.
- `/images/*` and `/works/*`: 30 days plus stale-while-revalidate.
- HTML/RSC: controlled by Next/OpenNext; no handcrafted long browser TTL.
- `/api/leads`: always `Cache-Control: no-store`.
- Durable Object state: only a SHA-256 fingerprint and processing/delivery/notification state; no lead PII.
- SSG cache: read-only Workers Static Assets; no R2/D1/queue because there is no ISR.

## Rollback

Before cutover, record the current Worker version and DNS/route state. For staging or production:

```powershell
npx wrangler deployments list --env staging
npx wrangler rollback <VERSION_ID> --env staging
```

If a custom-domain cutover is faulty, restore the prior Cloudflare route/origin configuration and purge only affected HTML after rollback. Never delete the previous Worker/version until the rollback is verified.
