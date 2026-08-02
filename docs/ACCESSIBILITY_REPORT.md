# Accessibility report

Target: WCAG 2.2 AA where reasonably applicable.

## Implemented

- Semantic header/nav/main/footer landmarks and a visible-on-focus skip link.
- One page-level H1, logical headings, breadcrumbs, labeled controls, native validation, help text, and an `aria-live`/alert form status.
- Mobile disclosure button with accessible name, `aria-expanded`, `aria-controls`, Escape close, backdrop close, and focus return.
- Visible `:focus-visible`, 44px+ controls/touch targets, responsive grids, no mobile horizontal overflow, and reduced-motion overrides.
- Decorative SVG icons use `aria-hidden`; meaningful images have explicit alt text and dimensions.
- Darkened green/red/muted text values meet the tested contrast rules while preserving the brand.
- New-tab WhatsApp links include `noopener noreferrer`.

## Results

Playwright + axe checks the homepage, service hub/detail, city detail, contact, and privacy pages at 1440px and 390px with WCAG A/AA/2.1/2.2 tags. Current result: zero automatically detected violations in the verified run.

Keyboard regression covers menu open/close, Escape, route links, and focus return. Mobile regression covers overflow and reduced motion. Form tests cover native invalid state, announced upstream failure, pending/disabled state, and no false success.

## Manual staging checklist

- Tab from the skip link through header, main CTAs, form, footer, and floating actions.
- Confirm focus is never hidden by the sticky header/floating buttons.
- Use a screen reader to confirm phone/WhatsApp labels and Turnstile behavior.
- Zoom to 200% and test Windows High Contrast/forced colors.
- Test actual iOS VoiceOver and Android TalkBack; automated checks cannot certify conformance.

No accessibility statement makes a legal guarantee; retest after every material content/widget change.
