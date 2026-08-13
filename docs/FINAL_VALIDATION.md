# Final validation

Validation date: 2026-08-12 (America/Los_Angeles). Platform: Windows PowerShell, Node.js 24.18.0, npm 11.16.0, Chromium, Wrangler 4.122.0, local Cloudflare `workerd`.

## Independent baseline before this change

The baseline was rerun on `feat/nextjs-production-rebuild` before implementation. The first `npm ci` attempt used npm's inaccessible/global cache and left an incomplete generated `node_modules`; after removing only that generated directory and selecting the workspace cache, the clean install passed.

| Baseline gate                           | Exact result                                                                                   |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Git                                     | Branch local only, clean, tracking `origin/main`; remote was `cowmoonism/keygo-locksmith`      |
| Formatting, ESLint, TypeScript          | Passed                                                                                         |
| Vitest                                  | 7 files passed; 35 tests passed; 0 failed                                                      |
| Dependency audit                        | Failed: 4 vulnerabilities (2 moderate, 2 high), through old PostCSS/nanoid and Wrangler/undici |
| Next build                              | Passed after using workspace-local Wrangler config; 37 routes evaluated                        |
| OpenNext build                          | Passed; Next 16.2.12, OpenNext Cloudflare 1.20.2                                               |
| Local staging-mode E2E                  | 62 passed, 10 intentional viewport skips, 0 failed                                             |
| Delivery/idempotency review             | Found non-atomic KV deduplication and false-failure risk after provider acceptance             |
| Origin review                           | Found that the request URL Host was accepted in addition to explicit origins                   |
| Telegram/attribution                    | Not implemented                                                                                |
| Real staging, Turnstile, provider check | Not performed; credentials/resources were unavailable                                          |

## Final results after implementation

| Gate                                   | Exact result                                                                                                                  |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `npm ci`                               | Passed; 676 packages installed, 677 audited, 0 vulnerabilities                                                                |
| `npm run format:check`                 | Passed                                                                                                                        |
| `npm run lint`                         | Passed with 0 warnings                                                                                                        |
| `npm run typecheck`                    | Passed                                                                                                                        |
| `npm test`                             | 10 files passed; 61 tests passed; 0 failed                                                                                    |
| `npm run build`                        | Passed; 37 routes evaluated, including 16 service SSG and 7 city SSG routes; `/api/leads` dynamic                             |
| `npm run build:cloudflare`             | Passed; custom OpenNext Worker bundle generated                                                                               |
| Wrangler staging dry-run               | Passed; 5,642.83 KiB upload (1,169.46 KiB gzip) and `LEAD_SUBMISSIONS (LeadSubmissionCoordinator)` binding confirmed          |
| `npm run test:e2e` / JSON confirmation | 72 total: 62 expected/passed, 10 intentional viewport skips, 0 unexpected/failed, 0 flaky                                     |
| Accessibility                          | No axe-detected WCAG A/AA violations in the tested route/viewport matrix                                                      |
| Performance                            | All budgets passed; final sampled LCP ranged from 204 ms to 432 ms in the JSON-confirmed run                                  |
| Dependency audit                       | Passed: `found 0 vulnerabilities`                                                                                             |
| Git whitespace                         | Passed                                                                                                                        |
| Staging crawl protection               | Meta robots, `X-Robots-Tag: noindex, nofollow`, and `robots.txt` disallow verified in local staging `workerd`                 |
| Deployable-output content              | 0 deprecated phone, private legacy address, synthetic PII, synthetic Telegram secret, bot-token-shaped value, or local path   |
| Public internal files                  | 0 README/audit/env/lockfile matches in `.open-next/assets`                                                                    |
| Source maps                            | 0 browser maps in `.next/static`; 0 in `.open-next`; Wrangler upload explicitly disabled. `.next/server` has 84 internal maps |

The privacy disclosure was intentionally expanded for attribution and secondary operational notification processing. Its expected desktop visual snapshot was inspected and regenerated. The final full E2E run passed after that single authorized baseline change.

`npm ci` still reports two deprecated upstream transitive packages: `glob@9.3.5` through `@opennextjs/aws/@node-minify`, and `node-domexception@1.0.0` through the Cloudflare SDK/formdata package. Neither is reported as vulnerable by npm audit, and neither has a safe direct repository override. Track their upstream removal during routine OpenNext updates.

The OpenNext build/preview prints a Windows/local-adapter warning while its asset-population phase cannot resolve an internal Durable Object. The deployment artifact uses `custom-worker.ts`; the separate Wrangler dry-run successfully bundles that entry point and confirms the class/binding. Ubuntu CI repeats the dry-run before E2E.

## Commands executed

Baseline and implementation validation used these repository commands (with Node on `PATH`, npm cache at `C:\Keygo_locksmith\.npm-cache`, and Wrangler config at `C:\Keygo_locksmith\.wrangler-config` where required):

```powershell
git status --short --branch
git remote -v
git branch --show-current
git log --oneline --decorate -15
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm audit --audit-level=high
npm run build
npm run build:cloudflare
npx wrangler deploy --dry-run --env staging
npm run preview:worker
npm run test:e2e
npx playwright test --reporter=json
git diff --check
```

The staging builds used:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.workers.dev"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "1x00000000000000000000AA"
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
$env:EXPECT_NOINDEX = "true"
```

The official always-pass Turnstile site key was used only to render the test widget. Automated API tests mock Siteverify and Telegram; no real bot request or customer lead was sent.

Output checks used `rg`/PowerShell against `.next`, `.open-next`, `.open-next/assets`, and Wrangler's local dry-run bundle for:

- `(206) 410-4130` and the legacy private address;
- synthetic lead names/phones/messages;
- synthetic and token-shaped Telegram credentials;
- maintainer email and local `C:\...` paths;
- internal documentation and environment/lock files;
- browser, OpenNext, server-only, and local dry-run source maps.

## Deployment verdict

No Cloudflare account session, real KV binding, Turnstile credentials, approved primary-provider credentials, or Telegram credentials were available. No staging Worker was uploaded. The current state is a tested release candidate, not production-ready.

No production Worker was deployed, no DNS or custom-domain configuration changed, and the live `keygolocksmith.com` site was not modified.
