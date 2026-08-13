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

## Homepage production-parity restoration

The subsequent homepage parity pass uses the live production homepage as the visual source of truth and removes migration-only homepage redesign elements. It restores the eight-link header, single-column hero, three compact service cards, centered trust list, two-column coverage, five process rows, three-category detailed-service composition, centered pricing, boxed contact information, and three-column footer.

The exceptions above remain authoritative: inaccessible interactions, broken/unverified case cards, unsupported claims, the private apartment address, and insecure client-side form delivery were not restored. The final measured comparison and responsive evidence are documented in `docs/HOMEPAGE_VISUAL_PARITY.md`.
