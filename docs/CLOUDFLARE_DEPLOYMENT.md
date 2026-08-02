# Cloudflare Workers deployment

No production deployment or domain attachment is authorized by this repository. Validate a staging Worker first and connect `keygolocksmith.com` only after explicit owner approval.

## What can and cannot be uploaded as files

This is a hybrid Next.js Worker, not a plain static Pages site. Cloudflare Pages drag-and-drop of `index.html` would omit `/api/leads`, OpenNext routing, image optimization, security logic, and SSG cache. Without GitHub, use the files in this folder plus Wrangler as described below. No GitHub account is required.

Do not upload the repository root to public static hosting. The Worker deployment publishes only `.open-next/worker.js` and `.open-next/assets`, so README files, audits, source, tests, `.env.example`, Git data, and lockfiles stay private.

## Prerequisites

- Node.js 20.9+ (Node 24 recommended) and npm.
- A Cloudflare account with Workers, KV, and Turnstile access.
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

Use a long random value for `RATE_LIMIT_SALT`. Turnstile tokens expire and are single-use; the endpoint also uses an idempotency UUID and a hashed delivered-submission marker.

## 3. Configure lead delivery

The staging `LEAD_PROVIDER` is intentionally `disabled` until a destination is approved. Choose exactly one provider and change only `env.staging.vars.LEAD_PROVIDER` in `wrangler.jsonc`.

Google Forms:

```powershell
npx wrangler secret put GOOGLE_FORM_ID --env staging
npx wrangler secret put GOOGLE_FORM_SERVICE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_NAME_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_PHONE_ENTRY --env staging
npx wrangler secret put GOOGLE_FORM_MESSAGE_ENTRY --env staging
```

Set `LEAD_PROVIDER` to `google_forms`. The adapter posts from the Worker and treats only a confirmed successful upstream response as success.

Private HTTPS webhook:

```powershell
npx wrangler secret put LEAD_WEBHOOK_URL --env staging
npx wrangler secret put LEAD_WEBHOOK_TOKEN --env staging
```

Set `LEAD_PROVIDER` to `webhook`. The URL must be HTTPS. Never expose the token as `NEXT_PUBLIC_*`.

## 4. Build and test the Cloudflare runtime locally

PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.workers.dev"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "<real-staging-site-key>"
npm run validate
npm run build:cloudflare
npm run preview:worker
```

Open `http://127.0.0.1:8787`. In a second terminal:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
$env:EXPECT_NOINDEX = "true"
npm run test:e2e
```

Expected: published routes return 200, draft cities return 404, `robots.txt` disallows all staging crawling, and responses include `X-Robots-Tag: noindex, nofollow`.

OpenNext prints a Windows warning. The build and workerd preview have been verified on this Windows workspace; use WSL or the Ubuntu CI job as the release gate if Windows preview behaves unpredictably.

## 5. Deploy staging from local files (no GitHub)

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
- invalid/reused Turnstile, provider failure, and missing configuration show an accessible error, never success.

## GitHub/Cloudflare Builds option

If repository access is restored, use `.github/workflows/ci.yml` for review gates and the manual `deploy-staging.yml` workflow. For Cloudflare Git integration use Node 24, root directory `/`, install `npm ci`, build `npm run build:cloudflare`, and deploy `npx opennextjs-cloudflare deploy --env staging`. Add the public Turnstile site key as a build environment variable and server secrets as Worker secrets. Do not auto-deploy production from pull requests.

## Production cutover (only after written approval)

1. Create separate production KV and Turnstile resources and configure provider secrets under `--env production`.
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
- SSG cache: read-only Workers Static Assets; no R2/D1/queue because there is no ISR.

## Rollback

Before cutover, record the current Worker version and DNS/route state. For staging or production:

```powershell
npx wrangler deployments list --env staging
npx wrangler rollback <VERSION_ID> --env staging
```

If a custom-domain cutover is faulty, restore the prior Cloudflare route/origin configuration and purge only affected HTML after rollback. Never delete the previous Worker/version until the rollback is verified.
