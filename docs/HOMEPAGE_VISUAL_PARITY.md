# Homepage visual parity report

> Superseded on 2026-08-13. This earlier report was not accepted as proof of production parity. The corrective task independently re-audits production and records its final public-staging evidence in `docs/LEGACY_HOMEPAGE_PARITY_FINAL.md`.

Completion date: 2026-08-12

Branch: `feat/nextjs-production-rebuild`

Visual source of truth: `https://keygolocksmith.com/`

The homepage has been restored to the production visual system without replacing the Next.js application or reverting its SEO, security, accessibility, and lead-delivery architecture. Reference, implementation, and side-by-side artifacts are stored under `tests/visual-parity`.

## Result by section

| Section           | Result                                    | Notes                                                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header            | Match                                     | Production height, 84x50 logo, eight links in the same order, 32 px nav gap, and `Call Now` treatment restored. Focus-visible, ARIA, Escape, focus return, backdrop, body lock, and 44 px interaction targets remain.                          |
| Hero              | Match                                     | Single 700 px column, exact heading/copy, Call then WhatsApp, three badges, gradient, padding, and wrapping restored. Migration eyebrow/artwork/rings removed.                                                                                 |
| Primary services  | Match                                     | Three legacy cards, copy, icons, dividers, prices, spacing, and desktop geometry restored. Whole cards are crawlable links to canonical category pages.                                                                                        |
| Why Choose KeyGo  | Visual match with verified-copy exception | Centered one-column production composition restored. Unverified years, reviews, and specialist claims remain replaced by license, warranty, authorization, and non-destructive-method facts.                                                   |
| Coverage          | Visual match with inventory exception     | Production two-column card/tag composition and exact section height restored. The current confirmed inventory is 19 cities: seven linked published guides and 12 plain-text draft cities. No SEO/publication-state language is visible.        |
| Process           | Visual match with verified-copy exception | Five full-width numbered rows and production rhythm restored. Safer authorization and scope wording remains.                                                                                                                                   |
| Detailed services | Structural match with content exception   | One wide automotive card plus side-by-side residential/commercial cards restored. All 16 canonical service routes are naturally linked; optimized local brand assets remain. Height differs because unsupported legacy prose was not restored. |
| Cases             | Visual match with evidence exception      | Legacy three-column cards, image geometry, background, spacing, and hierarchy restored. Only three owner-provided records/assets remain; three broken or unverified legacy cards stay removed.                                                 |
| Pricing           | Match                                     | Centered 700 px six-row table restored from typed pricing data, with final-price qualification retained.                                                                                                                                       |
| Contact           | Visual match with security exception      | Two-column form and bordered information card restored. Extra secure form height remains for Turnstile, validation, legal notice, truthful status, and `/api/leads` delivery.                                                                  |
| Footer            | Match with privacy exception              | Three production-style columns and centered legal row restored. The private apartment address remains removed and safe Next.js legal routes remain.                                                                                            |
| Mobile            | Match with accessibility exception        | Visible `Call Now`, eight-link overlay menu, stacked hero/actions/sections, and production placement restored. Larger targets, focus management, Escape, backdrop, and body lock remain intentionally.                                         |

## Measured desktop comparison

Measurements use a 1440x1000 CSS-pixel viewport. Minor subpixel differences come from the local Next.js Inter fallback metrics.

| Measurement              |  Production | Restored Next.js |      Delta |
| ------------------------ | ----------: | ---------------: | ---------: |
| Header                   |    90.59 px |         90.58 px |   -0.02 px |
| Hero                     |   702.77 px |        702.77 px |    0.00 px |
| Hero content width       |   700.00 px |        700.00 px |    0.00 px |
| Primary service card     |   364.38 px |        364.38 px |    0.00 px |
| Primary services section |   607.56 px |        607.56 px |    0.00 px |
| About                    |   855.16 px |        855.16 px |    0.00 px |
| Coverage                 |   688.73 px |        688.73 px |    0.00 px |
| Process                  | 1,091.92 px |      1,091.92 px |    0.00 px |
| Detailed services        | 1,871.81 px |      1,734.56 px | -137.25 px |
| Cases                    | 1,451.03 px |        827.92 px | -623.11 px |
| Pricing                  |   890.50 px |        890.50 px |    0.00 px |
| Contact                  | 1,030.33 px |      1,086.98 px |  +56.66 px |
| Footer                   |   561.13 px |        565.13 px |   +4.00 px |
| Document                 | 9,841.53 px |      9,141.81 px | -699.72 px |

The document-height delta is expected: it is dominated by the intentionally removed broken/unverified case row, shorter verified detailed-service copy, and the added secure lead-form controls.

## Responsive and regression coverage

- Full-page implementation captures: `tests/visual-parity/after/implementation/home-{390,768,1440}.png`.
- Open mobile menu: `tests/visual-parity/after/implementation/menu-open-390.png`.
- Targeted desktop captures cover hero, services, about, coverage, process, detailed services, cases, pricing, contact, and footer.
- Side-by-side artifacts compare production and restored implementations for the 1440 px hero, services, coverage, and 390 px open menu.
- `tests/e2e/homepage-parity.spec.ts` protects section order, navigation order, CTA order and destinations, measured desktop geometry/typography, 19-city/7-link behavior, all 16 service destinations, mobile menu behavior, and horizontal overflow at 320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 px.
- The existing Playwright screenshot suite continues to protect the full homepage, mobile menu, form states, service/city pages, legal pages, and 404 page.

## Preserved architecture

- Next.js App Router, typed content, canonical metadata, JSON-LD, sitemap, robots, 16 service pages, seven indexable city pages, and 12 non-indexable draft cities remain.
- `/api/leads`, server-side Turnstile, rate limiting, Durable Object coordination, provider/Telegram delivery ordering, no-store responses, and safe errors remain unchanged.
- No browser Google Forms delivery, fake success state, PII persistence/logging, private storefront claim, or fabricated local content was introduced.
- No production, DNS, Cloudflare production environment, or `main` branch setting was changed during this work.

## Artifact index

- Pre-change audit: `docs/HOMEPAGE_VISUAL_PARITY_AUDIT.md`
- Production reference: `tests/visual-parity/before/production`
- Starting staging reference: `tests/visual-parity/before/staging`
- Restored implementation: `tests/visual-parity/after/implementation`
- Side-by-side comparisons: `tests/visual-parity/comparison`
- Reproducible comparison generator: `scripts/create-homepage-parity-comparisons.mjs`
