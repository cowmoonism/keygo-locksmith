# Performance and image report

## Architecture and budgets

The site statically generates public content, uses Server Components by default, limits client code to navigation/form/Turnstile, self-hosts the Inter font through Next, and has no analytics or marketing pixels. Playwright lab budgets on the homepage, car-lockout page, and Everett page enforce:

- LCP <= 2.5s
- CLS <= 0.1
- DOMContentLoaded <= 2.5s
- total resource transfer <= 2MB
- JavaScript transfer <= 450KB
- <= 50 resource requests
- no unapproved third-party origins (Turnstile is the only allowed origin and loads where the form is present)

The verified production/Cloudflare preview run passes these budgets on desktop and mobile. These are local lab safeguards, not field 75th-percentile data; monitor Search Console/CrUX after an approved production launch. Field goals remain LCP <=2.5s, INP <=200ms, CLS <=0.1.

## Verified production-build measurements

Measured on 2026-08-02 with Chromium against the OpenNext bundle running in local Cloudflare `workerd`. Transfer values are browser-reported and can be zero/cached in other runs; these values came from the recorded clean test run.

| Viewport | Route                    |   LCP |     CLS | DOMContentLoaded | Transfer | JavaScript | Requests |
| -------- | ------------------------ | ----: | ------: | ---------------: | -------: | ---------: | -------: |
| 1440px   | `/`                      | 344ms |  0.0270 |            169ms | 239,665B |   162,571B |       27 |
| 1440px   | `/services/car-lockout`  | 488ms | 0.00013 |            274ms | 258,113B |   162,571B |       36 |
| 1440px   | `/service-areas/everett` | 312ms |       0 |            144ms | 233,705B |   158,562B |       27 |
| 390px    | `/`                      | 512ms |       0 |            352ms | 241,740B |   162,571B |       27 |
| 390px    | `/services/car-lockout`  | 492ms |       0 |            289ms | 243,350B |   158,562B |       27 |
| 390px    | `/service-areas/everett` | 308ms |       0 |            124ms | 238,876B |   158,562B |       23 |

The homepage loads the Cloudflare Turnstile origin because the lead form is present; the tested service and city detail pages made no third-party requests. These are unthrottled local lab observations, not Lighthouse scores or real-user Core Web Vitals, and they must not be used to promise field performance.

## Image inventory and changes

| Asset group            | Handling                                                                                      |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| Header logo            | Local optimized WebP, intrinsic 134x80 display size, eager because it is above the fold       |
| Key artwork            | Local WebP with intrinsic dimensions; no remote dependency                                    |
| Three real work photos | Local WebP, intrinsic dimensions, responsive sizes, lazy below the fold                       |
| 12 vehicle logos       | Existing local SVGs; oversized Ford PNG converted to WebP                                     |
| Favicons/apple icon    | Existing optimized local variants reused                                                      |
| Social preview         | Purpose-built 1200x630 WebP, 49KB; full-resolution generated source retained outside `public` |
| Legacy placeholders    | Three broken `via.placeholder.com` images removed, not replaced with fabricated jobs          |

All deployed raster images are local. Next Image supplies responsive optimization; the Cloudflare `IMAGES` binding is declared in every environment. Fingerprinted assets receive a one-year immutable policy; public media receives 30-day caching with stale revalidation.

## Remaining operational validation

Run Lighthouse against the real staging hostname from a stable network and archive mobile/desktop reports. Aim for Performance >=90 and Accessibility/Best Practices/SEO >=95, but document real constraints rather than weakening throttling or tests. Re-check after adding analytics, maps, new fonts, or media.
