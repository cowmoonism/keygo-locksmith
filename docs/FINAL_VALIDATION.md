# Final validation

Validation date: 2026-08-02 (America/Los_Angeles). Platform: Windows PowerShell, Node.js 24.18.0, npm 11.16.0, Chromium, Wrangler 4.118.0, local Cloudflare `workerd`.

## Results

| Gate                                           | Result                                                                                                         |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Formatting, ESLint, strict TypeScript          | Passed                                                                                                         |
| Vitest unit/integration                        | 7 files passed; 35 tests passed                                                                                |
| Dependency audit                               | 0 vulnerabilities reported by `npm audit --audit-level=high`                                                   |
| Next/OpenNext production build                 | Passed; 34 routes generated/evaluated, Cloudflare worker bundle created                                        |
| Production-build Cloudflare runtime E2E        | 62 passed, 10 intentionally skipped by viewport, 0 failed                                                      |
| Staging-build Cloudflare runtime E2E           | 62 passed, 10 intentionally skipped by viewport, 0 failed                                                      |
| Accessibility automation                       | Zero axe-detected A/AA violations on the tested route/viewport matrix                                          |
| Visual regression                              | 7 applicable screenshots passed; 5 viewport-inapplicable cases skipped                                         |
| Redirect/security/SEO/link/image/schema checks | Passed inside the E2E suite                                                                                    |
| Production deployable-output scan              | 0 deprecated-phone, private-address, or broken-placeholder matches                                             |
| Staging indexing protection                    | `X-Robots-Tag: noindex, nofollow`, `meta robots` noindex, and `robots.txt` `Disallow: /` verified in `workerd` |
| Git whitespace check                           | Passed                                                                                                         |
| Cloudflare authentication                      | Not available: `wrangler whoami` reported “You are not authenticated.”                                         |

The ten E2E skips are intentional duplicate-work avoidance: desktop-only full crawls/redirect checks/desktop snapshots and mobile-only menu/overflow snapshots are not rerun in an inapplicable viewport. They are not unresolved failures.

Exact performance measurements and limitations are recorded in `docs/PERFORMANCE_REPORT.md`.

## Reproduction commands

Install and validate:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm ci
npm run validate
```

Production-mode OpenNext build and runtime tests:

```powershell
$env:XDG_CONFIG_HOME = "$PWD\.wrangler-config"
$env:NEXT_PUBLIC_SITE_ENV = "production"
$env:NEXT_PUBLIC_SITE_URL = "https://keygolocksmith.com"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "1x00000000000000000000AA"
npm run build:cloudflare
npm run preview:worker
```

In a second PowerShell terminal:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
Remove-Item Env:EXPECT_NOINDEX -ErrorAction SilentlyContinue
npm run test:e2e
```

Staging-mode build and runtime tests:

```powershell
$env:NEXT_PUBLIC_SITE_ENV = "staging"
$env:NEXT_PUBLIC_SITE_URL = "https://keygo-locksmith-staging.workers.dev"
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY = "<real-staging-site-key>"
npm run build:cloudflare
npm run preview:worker
```

In a second terminal:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:8787"
$env:EXPECT_NOINDEX = "true"
npm run test:e2e
```

The official always-pass Turnstile test site key was used only for the recorded local UI/runtime validation. A real staging widget and server secret are required for an actual staging lead.

Output safety scan:

```powershell
rg -n --fixed-strings "(206) 410-4130" app components content lib public .next .open-next
rg -n --fixed-strings "9009 W MALL" app components content lib public .next .open-next
rg -n --fixed-strings "via.placeholder.com" app components content lib public .next .open-next
git diff --check
```

Each `rg` command is expected to return no matches and exit code 1. The deprecated value remains only in internal migration/owner documentation, where it is required as audit evidence; internal documentation is not part of `.open-next/assets`.

## External blockers and deployment status

No Cloudflare account session, real KV binding, Turnstile credentials, delivery-provider credentials, or production-cutover approval was available. Therefore no staging Worker was uploaded, no production Worker was deployed, no DNS or custom-domain configuration was changed, and the existing production website was not modified.
