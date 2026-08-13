# Intentional visual changes

The migration preserves the approved green/white identity, logo, typography character, card system, section order, spacing rhythm, calls to action, and desktop/mobile hierarchy. It ports the legacy CSS first and adds narrowly scoped overrides.

Intentional differences:

1. Green/red/muted text values are slightly darker to meet tested contrast.
2. Focus-visible outlines, skip navigation, larger touch targets, and accessible form/status spacing are visible for keyboard/mobile users.
3. The mobile menu is positioned below the real 65px header, includes a backdrop, locks background scroll, and exposes open/close state.
4. Broken remote work placeholders are removed; only the three owner-provided work photos remain.
5. Images now reserve intrinsic space and use optimized local formats, reducing layout shift.
6. Hash navigation became real service, service-area, about, process, contact, and legal routes with breadcrumbs.
7. Service/city pages extend the established cards/hero/CTA language and add visible FAQ details.
8. The form includes a Cloudflare Turnstile region and truthful accessible failure/success status.
9. A 1200x630 social card was added; it does not alter the visible page layout.
10. Mobile coverage tags were corrected to wrap within the viewport.
11. The seven published city guides now show independently written introductions, request-confirmation context, and useful FAQs; component structure, cards, hero, CTA, colors, typography, navigation, and responsive composition are unchanged.

Playwright protects homepage desktop/mobile, open menu, form idle/validation, service, city, privacy, terms, and 404 states. Legacy screenshots at 390/768/1440 remain in `tests/visual-baseline/legacy`; migrated snapshots live next to `tests/e2e/visual.spec.ts` after review.

## Canonical Playwright baselines

Visual-regression snapshots are generated and verified only on Linux with the Chromium revision pinned by `package-lock.json`. Their filenames end in `-linux.png`, and the comparison remains strict at `maxDiffPixelRatio: 0.02`. The suite waits for network idle, decoded images, `document.fonts.ready`, two animation frames, and stable document dimensions before capture. Turnstile is replaced with a deterministic test fixture that preserves its responsive dimensions; provider-controlled iframe pixels are not treated as application UI.

Windows runs still execute functional, responsive, accessibility, SEO, and security E2E coverage, but intentionally skip `tests/e2e/visual.spec.ts`. This prevents a local `--update-snapshots` command from overwriting Linux release-gate baselines. Update visual snapshots only in Ubuntu/WSL after reviewing the rendered pages:

```bash
npm ci
npx playwright install --with-deps chromium
npm run test:e2e:update -- tests/e2e/visual.spec.ts
npm run test:e2e -- tests/e2e/visual.spec.ts
```

Never accept new baselines solely because CI failed. Review actual/diff artifacts, classify the change as intentional product UI or platform noise, and commit updated Linux images only with the code or documented baseline-policy change that explains them.

### 2026-08-12 baseline migration evidence

All ten previously tracked, unsuffixed Playwright snapshots were regenerated on Windows at commit `3dde586`; GitHub Actions runs the release gate on `ubuntu-latest`. The Linux reproduction used Ubuntu 24.04.3 LTS, Playwright 1.62.1, and its pinned Chrome for Testing 151.0.7922.34 (Playwright Chromium revision 1234). The old cross-OS comparison produced these results:

| Assertion            | Linux versus Windows result                          | Classification                                                                     |
| -------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Desktop homepage     | 575,583 pixels / 0.05; height 9,225 → 9,315 px       | `FONT_RENDERING_DIFFERENCE`, `OS_RASTERIZATION_NOISE`                              |
| Lead form idle       | Passed at 0.02                                       | No failure                                                                         |
| Lead form validation | 9,277 pixels / 0.03                                  | `FONT_RENDERING_DIFFERENCE`, `OS_RASTERIZATION_NOISE` in text/native validation UI |
| Privacy              | 137,862 pixels / 0.03; height 3,225 → 3,251 px       | `FONT_RENDERING_DIFFERENCE`, `OS_RASTERIZATION_NOISE`                              |
| Terms                | 150,060 pixels / 0.03                                | `FONT_RENDERING_DIFFERENCE`, `OS_RASTERIZATION_NOISE`                              |
| 404                  | Not reached because the terms assertion failed first | No independent failure observed                                                    |
| Mobile homepage      | 468,311 pixels / 0.09; height 14,761 → 14,838 px     | `FONT_RENDERING_DIFFERENCE`, `OS_RASTERIZATION_NOISE` with accumulated text reflow |
| Open mobile menu     | 481,357 pixels / 0.09; height 14,761 → 14,838 px     | Same homepage text reflow plus menu text rasterization                             |

The service and city snapshots passed the old cross-OS comparison. Diff review found no content or product-layout change and no image-rendering defect. The primary `Inter` variable face is emitted by `next/font` as a same-origin WOFF2 asset and was confirmed loaded before capture; no Google Fonts request or fallback-font substitution occurred. Playwright's Ubuntu dependencies also provide Liberation, Noto Color Emoji, Unifont, FreeFont, IPA, WenQuanYi, Ubuntu, and DejaVu families, but they are not used for the site's Latin body text while Inter is loaded.

## Homepage production-parity restoration

The subsequent homepage parity pass uses the live production homepage as the visual source of truth and removes migration-only homepage redesign elements. It restores the eight-link header, single-column hero, three compact service cards, centered trust list, two-column coverage, five process rows, three-category detailed-service composition, centered pricing, boxed contact information, and three-column footer.

The exceptions above remain authoritative: inaccessible interactions, broken/unverified case cards, unsupported claims, the private apartment address, and insecure client-side form delivery were not restored. The final measured comparison and responsive evidence are documented in `docs/HOMEPAGE_VISUAL_PARITY.md`.
