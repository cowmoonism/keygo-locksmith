# Cloudflare Workers deployment

No production deployment or domain attachment is authorized by this repository. Validate a staging Worker first and connect `keygolocksmith.com` only after explicit owner approval.

## What can and cannot be uploaded as files

This is a hybrid Next.js Worker, not a plain static Pages site. Cloudflare Pages drag-and-drop of `index.html` would omit `/api/leads`, OpenNext routing, image optimization, security logic, and SSG cache. Without GitHub, use the files in this folder plus Wrangler as described below. No GitHub account is required.

Do not upload the repository root to public static hosting. Wrangler bundles `custom-worker.ts` with the generated OpenNext handler and uploads only `.open-next/assets` as public static files, so README files, audits, source, tests, `.env.example`, Git data, and lockfiles stay private. `upload_source_maps` is explicitly `false`; the `.map` emitted only in a local `--dry-run --outdir` diagnostic is not uploaded.

## Prerequisites

- Node.js 20.9+ (Node 24 recommended) and npm.
- A Cloudflare account with Workers, KV, SQLite-backed Durable Objects, and Turnstile access.
- A staging Turnstile widget named `KeyGo Locksmith Staging Leads`, restricted to `keygo-locksmith-staging.withered-cell-4235.workers.dev`.
- A verified Google Forms destination or HTTPS webhook for lead delivery.

From the extracted project folder:

```powershell
npm ci
npx wrangler login
npx wrangler whoami
```

`wrangler login` opens Cloudflare authorization in the browser. Do not paste API tokens into chat, files, or source control.

On 2026-08-12, `npx wrangler whoami` reported `You are not authenticated`. The one manual prerequisite for this workstation is therefore:

```powershell
npx wrangler login
```

Until that succeeds, the account, secret names, KV namespace, deployed Durable Object namespace, Turnstile widget, and public staging URL cannot be inspected or changed. No temporary preview account is an acceptable substitute for the business staging environment.

## 1. Create the staging abuse-prevention KV binding

The staging config declares a draft `RATE_LIMIT` binding with no ID. Wrangler 4.122 can automatically provision this staging resource on the first authenticated deploy and write the real ID back to the config. Review that diff before committing. To create it explicitly instead, run once:

```powershell
npx wrangler kv namespace create keygo-lead-guard-staging --binding RATE_LIMIT --env staging --update-config
```

Review the resulting `env.staging.kv_namespaces` entry in `wrangler.jsonc`. It must bind the generated namespace ID as `RATE_LIMIT`. KV IDs are account identifiers, not secrets, but they must be the real IDs returned by Cloudflare; never invent them.

Cloudflare documents both per-environment KV isolation and draft-binding provisioning in [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/) and [KV environments](https://developers.cloudflare.com/kv/reference/environments/).

Create a separate namespace for production only when production is approved:

```powershell
npx wrangler kv namespace create keygo-lead-guard-production --binding RATE_LIMIT --env production --update-config
```

## 2. Configure Turnstile

Cloudflare dashboard: Turnstile > Add widget.

- Use a separate widget for staging and production.
- Exact staging widget name: `KeyGo Locksmith Staging Leads`.
- Staging hostname: `keygo-locksmith-staging.withered-cell-4235.workers.dev`.
- Production hostname later: `keygolocksmith.com`.
- The site key is public and must be supplied to the staging build as `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
- The widget secret is server-only and must be stored as `TURNSTILE_SECRET_KEY` for `--env staging`.
- The code requires action `keygo_lead` and verifies the returned hostname.

Cloudflare requires server-side Siteverify and documents that tokens expire after five minutes and are single-use. The test suite covers accepted, invalid, expired/reused, wrong-hostname, wrong-action, missing-token, missing-configuration, and Siteverify-outage behavior. Official references: [server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [hostname management](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/), and [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).

Set server-only staging secrets interactively:

```powershell
npx wrangler secret put TURNSTILE_SECRET_KEY --env staging
npx wrangler secret put RATE_LIMIT_SALT --env staging
```

Use a long random value for `RATE_LIMIT_SALT`. Turnstile tokens expire and are single-use. The submission UUID is coordinated by the environment-specific `LEAD_SUBMISSIONS` Durable Object already declared in `wrangler.jsonc`; no Durable Object ID needs to be pasted into the file.

## 3. Configure lead delivery

The repository contains the original Google Forms endpoint and four field mappings previously used by the business. They now live only in the server delivery adapter; the archived browser script can neither submit nor retain a lead. Staging is prepared with exactly one primary provider: `LEAD_PROVIDER=google_forms`. The active Next.js application posts only to `/api/leads`; the provider call occurs server-side after validation, Turnstile, rate limiting, and Durable Object coordination.

The recovered identifiers are public form configuration, not authentication secrets, so staging can use them without duplicating values in Wrangler. If the owner replaces the form, override the server defaults interactively:

```powershell
npx wrangler secret put GOOGLE_FORM_ID --env staging
npx wrangler secret put GOOGLE_FORM_SERVICE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_NAME_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_PHONE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_MESSAGE_ENTRY --env staging
```

The verified legacy form has no submission-ID field mapping. `GOOGLE_FORM_SUBMISSION_ID_ENTRY` remains optional and must not be invented. The adapter treats only a confirmed successful upstream HTTP response as success. Google Forms does not document idempotent insertion, so this is a pragmatic initial record destination rather than proof of hard exactly-once delivery across the external HTTP boundary. A synthetic staging test must still confirm that the live form accepts the mapping before release.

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

The topic secret is optional. Enter values only at Wrangler's interactive prompt. Staging is prepared with `TELEGRAM_NOTIFICATIONS_ENABLED=true`; it will fail safely without sending if the bot and destination secrets are absent. Production remains `false`. See `docs/TELEGRAM_NOTIFICATIONS.md`.

## 5. Build and test the Cloudflare runtime locally

PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.withered-cell-4235.workers.dev"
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
- canonical URLs remain the production-apex content identifiers while staging is excluded by meta robots, `X-Robots-Tag`, and a disallow-all `robots.txt`; no staging URL is presented as indexable production content;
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
