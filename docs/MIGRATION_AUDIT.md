# Pre-migration audit

Audit date: 2026-08-02  
Baseline commit: `535c53b` plus the uncommitted static-site working tree supplied by the owner  
Migration branch: `feat/nextjs-production-rebuild`

This report records the legacy site before the Next.js implementation begins. No production DNS, Cloudflare route, or live deployment was changed while collecting it.

## Runtime and repository baseline

- The repository is a plain static site. There is no `package.json`, package manager lockfile, framework, build command, test runner, or CI workflow.
- Runtime files are `index.html`, `privacy-policy.html`, `terms-of-use.html`, `css/styles.css`, and `js/script.js`.
- Baseline supporting material included `README.md`, a legacy `GOOGLE_FORMS_SETUP.md`, shell scripts, `robots.txt`, `sitemap.xml`, images, car-brand logos, three job photographs, and a local deployment archive (`keygo.zip`). Obsolete setup notes were removed after the baseline was committed because they instructed browser-side lead storage and conflicted with the server endpoint.
- Git has one historical commit and a GitHub remote, but the owner reported that GitHub access is unavailable. Existing working-tree changes have therefore been treated as owner-owned source and preserved.
- The legacy site was served locally from `http://127.0.0.1:8765` for baseline inspection.

## Route inventory

| Legacy route           | Purpose                                                                           | Indexing/metadata state                                            | Migration target                                 |
| ---------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| `/` (`index.html`)     | One-page marketing site, services, coverage, work examples, pricing, contact form | Canonical, description, OG/Twitter tags, one inline JSON-LD graph  | `/`                                              |
| `/privacy-policy.html` | Privacy policy                                                                    | Title only; no canonical, description, social metadata, or JSON-LD | `/privacy-policy` plus permanent legacy redirect |
| `/terms-of-use.html`   | Terms                                                                             | Title only; no canonical, description, social metadata, or JSON-LD | `/terms-of-use` plus permanent legacy redirect   |

The homepage navigation is hash-based (`#services`, `#about`, `#coverage`, `#process`, `#automotive`, `#cases`, `#pricing`, `#contact`). There are no real service-detail or city-detail routes in the legacy site.

## Business data found in source

| Field            | Legacy value                                  | Migration handling                                                                                                          |
| ---------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Business name    | KeyGo Locksmith Service                       | Central typed source of truth                                                                                               |
| Primary phone    | `(206) 746-8980`, `tel:+12067468980`          | Confirmed current primary number                                                                                            |
| WhatsApp         | `(206) 746-8990`, `https://wa.me/12067468990` | Confirmed WhatsApp-only number                                                                                              |
| Deprecated phone | `(206) 410-4130`                              | Not present in the current working tree; automated negative test required                                                   |
| Email            | `info@keygolocksmith.com`                     | Central typed source of truth                                                                                               |
| Hours            | `8 AM - 12 AM Daily`                          | Must be represented consistently in copy and schema                                                                         |
| License          | `605978466-001-0001`                          | Central typed source; owner verification still required                                                                     |
| Street address   | `9009 W MALL DR APT 2411, EVERETT, WA, 98208` | Appears to be an apartment/private address; suppress from public UI and schema until the owner confirms a public storefront |
| Geo coordinates  | `47.9789, -122.2021`                          | Treat as unverified and omit unless the owner confirms accuracy and publication permission                                  |

## Content and information architecture

The legacy homepage has one H1 and sections for broad services, trust points, coverage, a five-step process, detailed automotive/residential/commercial offerings, work examples, pricing, and contact. It contains useful real business information but no dedicated pages for search intent.

Legacy city labels are Seattle, Everett, Bellingham, Anacortes, Mt Vernon, Arlington, Marysville, Lake Stevens, Burlington, Ferndale, Oak Harbor, Bellevue, Kent, Federal Way, Renton, and Kirkland. Several conflict with the owner-confirmed 19-city list; see `CITY_INVENTORY.md`.

The work gallery has three local photographs (`bmw_key.jpeg`, `rekey.jpeg`, `ignition.jpeg`) and three broken third-party placeholder URLs. There are no review records, named technicians, verifiable job dates, or page-specific local proof, so none will be invented.

## SEO baseline

- Homepage title: `KeyGo Locksmith Service - Professional Mobile Locksmith`.
- Homepage canonical: `https://keygolocksmith.com/`.
- Homepage description repeatedly targets Seattle, Everett, and Bellingham, even though Bellingham is not in the owner-confirmed service-area list.
- OG/Twitter images point at the rectangular logo rather than a purpose-built social card.
- Legal pages have no canonical, description, OG/Twitter tags, or structured data.
- The sitemap lists only the three `.html` routes and uses static `lastmod` values.
- `robots.txt` exposes no private path directly, but the static hosting model would publish any root documentation/archive uploaded with the site.
- One homepage JSON-LD block includes a precise private address and unverified coordinates. It mixes business, services, offers, and service areas but lacks a deliberate entity graph with stable IDs.
- There are no breadcrumbs, service/city detail pages, dynamic sitemap generation, or metadata tests.

## Accessibility and UX baseline

- The homepage has a single H1 and generally logical section headings.
- The mobile menu has an accessible name (`Toggle menu`) but lacks a robust dialog/disclosure model, focus management, Escape handling, and scroll locking.
- Several icon images repeat visible text in their alt text, creating noisy accessible names such as `Call Call Now`.
- Floating buttons rely on `title` and icon alt text instead of explicit accessible labels.
- Form success is announced visually but the asynchronous submission result is not truthfully represented.
- Focus styling and contrast require automated and manual re-validation after migration.
- Images omit intrinsic width and height; most below-the-fold images are not lazy-loaded.

## Form, privacy, and security baseline

- Client JavaScript posts directly to a Google Forms endpoint with a fixed form ID and entry IDs.
- It reports success immediately without waiting for or validating an upstream response.
- It writes contact-form values to `console.log`, exposing personal information to the browser console.
- It stores form values in `localStorage`, creating avoidable persistent PII on shared devices.
- There is no server-side validation, normalization, rate limiting, honeypot, time-to-submit defense, origin validation, request-size cap, or structured error contract.
- The legal pages load `script.js` from the wrong root path instead of `js/script.js`.
- Third-party links opened with `target="_blank"` do not consistently include `rel="noopener noreferrer"`.
- If the repository root is uploaded wholesale, internal documentation, source, tests, and `keygo.zip` can become publicly accessible. OpenNext/Wrangler publishes only the worker bundle and runtime assets.
- Required security headers are not configured at the application or hosting layer.

## Asset baseline

- Logo: `images/logo.jpg`, 536×321, 22 KB.
- Main key artwork: `images/key.png`, 240×260, 84 KB.
- Ford logo: 2000×776, 164 KB; oversized for its rendered use.
- Work photographs: two 960×1280 portraits (150 KB and 250 KB) and one 1280×960 landscape (123 KB).
- SVG icon/logo assets are small and reusable.
- Three remote placeholder images are broken/unreliable and must be removed rather than replaced with fabricated job photography.

## Visual baseline artifacts

Screenshots were captured before implementation at 390×844, 768×1024, and 1440×1000 for the homepage, privacy page, and terms page. An additional 390 px screenshot records the open mobile menu. They are stored in `tests/visual-baseline/legacy/` as JPEG files.

## Migration priorities

1. Preserve the green/white visual system, typography scale, card language, section rhythm, and conversion hierarchy while converting navigation into real internal routes.
2. Centralize all business facts and fail tests on the deprecated phone, conflicting hours, private-address exposure, or canonical drift.
3. Build useful service pages from existing factual content and publish only city pages that can be made meaningfully distinct without invented claims.
4. Replace the false-success browser form with a secure server-side Cloudflare-compatible endpoint.
5. Implement a consistent metadata/JSON-LD graph, clean URLs, redirects, dynamic sitemap, robots rules, and staging `noindex` controls.
6. Add automated unit, integration, browser, accessibility, visual, build, and header checks before any staging handoff.
