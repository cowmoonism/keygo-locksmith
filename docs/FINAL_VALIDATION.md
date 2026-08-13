# Final validation

Validation date: 2026-08-12 (America/Los_Angeles). Platform: Windows PowerShell, Node.js 24.18.0, npm 11.16.0, Chromium, Wrangler 4.122.0, and local Cloudflare `workerd`.

## Baseline at the start of this phase

The repository was clean on `feat/nextjs-production-rebuild` at `859a1b1`, tracking the same `origin/feat/nextjs-production-rebuild` commit. `origin` was `https://github.com/cowmoonism/keygo-locksmith.git`.

| Baseline gate                     | Exact result                                                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`                          | Passed; 676 packages installed, 677 audited, 0 vulnerabilities                                                                                                     |
| Formatting / ESLint / TypeScript  | Passed                                                                                                                                                             |
| Vitest                            | 10 files passed; 61 tests passed; 0 failed                                                                                                                         |
| Next production build             | Passed; 37 routes evaluated                                                                                                                                        |
| OpenNext Cloudflare build         | Passed; Worker bundle generated                                                                                                                                    |
| Initial local-workerd E2E attempt | Invalid infrastructure run: workerd exited under four-worker Windows load after initial successful requests; 13 passed, 10 skipped, 49 connection-refused failures |
| npm audit                         | Passed; 0 vulnerabilities                                                                                                                                          |
| Git whitespace                    | Passed                                                                                                                                                             |
| `npx wrangler whoami`             | Exit 0, but reported `You are not authenticated`                                                                                                                   |

The failed browser attempt was not treated as an application baseline. Final browser validation uses production builds and a separate one-worker OpenNext/workerd crawl.

## Final local results

| Gate                           | Exact result                                                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`         | Passed                                                                                                                                  |
| `npm run lint`                 | Passed with 0 warnings                                                                                                                  |
| `npm run typecheck`            | Passed                                                                                                                                  |
| `npm test`                     | 11 files passed; 69 tests passed; 0 failed                                                                                              |
| `npm run build`                | Passed; 37 routes, including 16 service SSG and 7 city SSG routes; `/api/leads` dynamic                                                 |
| `npm run build:cloudflare`     | Passed; Next 16.2.12 and OpenNext Cloudflare 1.20.2; `.open-next/worker.js` generated                                                   |
| Wrangler staging dry-run       | Passed; 5,667.65 KiB upload, 1,175.21 KiB gzip; staging DO, draft KV, self-service, assets, Images, provider, and Telegram flag present |
| Production-mode Playwright     | 72 total: 62 passed, 10 intentional viewport skips, 0 failed, 0 flaky                                                                   |
| Staging-mode Playwright        | 72 total: 62 passed, 10 intentional viewport skips, 0 failed, 0 flaky; meta robots noindex verified                                     |
| OpenNext/workerd staging crawl | 5 total: 4 passed, 1 intentional desktop/mobile skip, 0 failed                                                                          |
| Accessibility                  | No axe-detected WCAG A/AA violations in the tested route/viewport matrix                                                                |
| Performance                    | All budgets passed; sampled LCP 192–304 ms, CLS 0, JavaScript transfer 163,203 bytes                                                    |
| Dependency audit               | Passed: `found 0 vulnerabilities`                                                                                                       |
| Git whitespace                 | Passed                                                                                                                                  |

The OpenNext builder still prints its documented Windows warning and the local adapter warns that an internal Durable Object is not exported from the generated Next worker. The actual deployment entry is `custom-worker.ts`; Wrangler dry-run bundles it and confirms `LEAD_SUBMISSIONS (LeadSubmissionCoordinator)` plus `RATE_LIMIT`. The local workerd crawl passed sequentially. Ubuntu CI remains the preferred release environment.

## Security and delivery findings

- The original Google Forms ID and four mappings were recovered and moved behind the server delivery adapter. The archived browser script no longer submits, logs, reports success for, or stores lead data in `localStorage`.
- Staging is prepared with `LEAD_PROVIDER=google_forms`; production remains `disabled`.
- Telegram is called only after accepted primary delivery. A failed notification leaves the primary success intact and retry state cannot call the provider twice; mocked route/integration tests cover these outcomes.
- The owner-supplied staging Telegram destination is not present in tracked source, docs, tests, generated client files, artifacts, or current Git history. No bot token was requested, printed, or committed.
- Turnstile Siteverify rejects missing, invalid, expired/reused, incorrect-hostname, and incorrect-action tokens and fails closed on missing configuration/outage. The build used only Cloudflare's public test site key; no real secret was available.
- Lead attribution retains only pathname, five bounded UTM values, and referrer hostname. It does not retain query strings, browser storage, or analytics PII.
- Tracked files, `.next`, `.open-next`, Wrangler logs, Playwright reports/artifacts, docs, and Git history were scanned by filename-only secret-shape checks. No Telegram token, private destination, real Turnstile key, webhook token, rate-limit salt, or staging synthetic lead marker was found. `.env.example` is the only tracked environment-pattern file and contains placeholders only. No server secret name or Google Form mapping appears in `.next/static` or `.open-next/assets`.

## Local SEO result

- Inventory: exactly 19 unique confirmed cities, 7 published, 12 draft/non-indexable.
- Each published city now has distinct metadata, H1, introduction, service context, relevant service links, FAQs, nearby links, and a machine-readable quality review. No parking, landmark, response-time, local office, technician-location, customer-count, rating, testimonial, or fabricated job claim was added.
- The publication gate rejects status-only publication, thin/missing fields, invalid service/nearby links, placeholders, duplicate metadata, and cloned long prose.
- Clone detection normalizes city/state tokens, hashes exact matches, and uses three-word-shingle Jaccard similarity at a documented threshold of 0.78 for blocks of at least 20 words.
- Twelve complete machine-readable editorial briefs remain recommendations to keep draft. The optional `LocalJob` registry is empty.
- Production and staging crawls verify unique titles/descriptions/canonicals, one H1, direct 200 canonical routes, sitemap membership, no draft URLs, no orphans, crawlable breadcrumbs/links, valid JSON-LD, correct city `areaServed`, no fake address, no placeholders, and no concealed long keyword copy.

## Real staging status

No real Cloudflare deployment was possible because Wrangler was not authenticated. Therefore no real KV namespace ID, deployed Durable Object namespace, real staging Turnstile widget/secret, Worker secret list, public staging URL, Google Forms record, Telegram notification, retry experiment, or outage experiment was observed. No synthetic lead was sent.

The single manual authentication step is:

```powershell
npx wrangler login
```

After authentication, follow `docs/CLOUDFLARE_DEPLOYMENT.md`: verify/create the staging KV, create the named staging-only Turnstile widget, store secrets interactively, deploy only `--env staging`, then run the minimum controlled synthetic delivery/retry/outage checks. Do not use a temporary preview account and do not touch production.

This is a locally verified release candidate, not production-ready. No production Worker, DNS, route, `main` branch, or live-domain configuration was changed.
