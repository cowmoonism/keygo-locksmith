# Legacy homepage port map

Prepared before the corrective React changes. The visual authority is the live homepage at `https://keygolocksmith.com/`; the retained legacy files are the mechanical implementation reference.

## Sources

- Legacy implementation: `index.html`, `css/styles.css`, and `js/script.js` at commit `535c53b` (`Initial commit: KeyGo Locksmith Service website`).
- Retained working copies: the same files with the approved phone/WhatsApp updates and later static-form safety changes.
- Live production: inspected at desktop and mobile widths on 2026-08-13.
- Next.js destination: `app/page.tsx`, `components/Header.tsx`, `components/Footer.tsx`, and `components/LeadForm.tsx`.

The section order is: Header → Hero → Our Services → About / Why Choose KeyGo → Coverage → Process → Detailed Services → Cases → Pricing → Contact → Footer → floating Call/WhatsApp actions.

## Global visual system

| Legacy selector | Production values to preserve                                                                    | React destination                                                               |
| --------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `body`          | Inter/system stack; `line-height: 1.6`; `#1e293b` text on `#fafbfc`; horizontal overflow clipped | `app/globals.css`; local Inter remains the preferred face                       |
| `.container`    | `max-width: 1200px`; centered; `0 24px` inline padding                                           | Same class on every mapped section                                              |
| section rhythm  | Most sections use `80px 0`; alternating `#fff` and `#f5f7fa`                                     | Same legacy section classes; no generic migration section shell on the homepage |
| cards           | White or `#fafbfc`, `1px`/`2px solid #e2e8f0`, `8px`/`12px`/`16px` radius, legacy shadows        | Same class-specific CSS declarations                                            |
| responsive      | Primary breakpoint `768px`; coverage/contact/automotive also collapse at `1024px`                | Same breakpoints, with documented accessibility-only menu/touch adjustments     |

## DOM and CSS mapping

### Header

```text
legacy header.header
└─ div.header-container
   ├─ div.logo > img.logo-img
   ├─ nav.nav > ul.nav-list > 8 anchor items
   ├─ a.header-cta > call icon + “Call Now”
   └─ button.mobile-menu-toggle > 3 spans

React Header
└─ header.header
   └─ div.header-container
      ├─ Link.brand > Image.logo-img
      ├─ nav#primary-navigation.nav > ul.nav-list > the same 8 homepage anchors
      ├─ a.header-cta > local icon + “Call Now”
      ├─ accessible button.mobile-menu-toggle > 3 spans
      └─ conditional button.menu-backdrop (ACCESSIBILITY_EXCEPTION)
```

- Order/text: `Services`, `About`, `Coverage`, `Process`, `What We Do`, `Cases`, `Pricing`, `Contact`.
- Geometry: 1200px container, `16px 24px` padding, 32px outer gap and nav gap, 50px-high logo, sticky translucent white header, green 8px-radius CTA.
- Behavior: legacy visual open/closed states; React retains `aria-expanded`, `aria-controls`, Escape close, focus return, body lock, and backdrop.

### Hero

```text
legacy section.hero
└─ div.hero-container
   └─ div.hero-content
      ├─ h1.hero-title
      ├─ p.hero-description
      ├─ div.hero-actions > Call button + WhatsApp button
      └─ div.hero-badges > 3 div.badge

React homepage hero: identical hierarchy and class names
```

- Copy: `Expert Locksmith Services` + explicit line break + `When You Need Them Most`; production paragraph verbatim.
- Geometry: `60px 0 80px`, 1200px container, 700px content width, 56px/1.1/800 H1, 20px paragraph, 40px paragraph margin, 48px action margin, 24px badge gap.
- Assets/icons: local call and WhatsApp icons; emoji badges ⚡, 🚗, 🛡️.
- Forbidden migration DOM: `.hero-grid`, `.hero-art`, `.hero-art-ring`, eyebrow copy, right-side key/logo artwork.

### Our Services

```text
legacy section#services.quick-services
└─ div.container
   ├─ h2.section-heading
   └─ div.services-grid
      └─ 3 × div.service-box
         ├─ div.service-box-icon
         ├─ h3
         ├─ p
         └─ div.service-price

React: same section/grid and three Link.service-box cards
```

- Text/icons: Automotive 🚗, Residential 🏠, Commercial 🏢; production descriptions and price labels.
- Geometry: `80px 0`, white background, auto-fit three-column grid with 300px minimum and 32px gap; cards use 40px padding, 16px radius, 2px border; 48px icon, 24px heading, 20px price with top divider.
- The whole-card links are an SEO/accessibility adaptation; they must remain visually indistinguishable from legacy cards.

### About / Why Choose KeyGo

```text
legacy section#about.about-section
└─ div.container > div.about-grid > div.about-content
   ├─ h2.section-heading
   ├─ p.about-intro
   └─ div.features-list
      └─ 4 × div.feature > div.feature-check + div > h4 + p

React: same hierarchy; semantic article elements are permitted in the same slots
```

- Geometry: alternate background, 900px centered content, 48px intro margin; one-column feature list with 24px gaps; each row has 24px padding, 12px radius, 32px green circular check.
- Production copy is retained except claims that are not currently verified; these substitutions are `CONTENT_VERIFICATION_EXCEPTION` and cannot alter the visual structure.

### Coverage

```text
legacy section#coverage.coverage-section
└─ div.container
   ├─ h2.section-heading
   ├─ p.section-description
   └─ div.coverage-grid
      ├─ div.coverage-card
      │  ├─ div.coverage-badge
      │  ├─ p
      │  └─ div.response-info > 2 × div.response-item
      └─ div.coverage-cities
         ├─ h3
         └─ div.cities-tags > city tags

React: identical hierarchy; 7 published city tags are Links and 12 drafts are spans
```

- Geometry: white section, equal two-column grid, 48px gap/margin; response card uses 32px padding, 16px radius, 2px border; tags use `10px 18px`, 8px radius, 12px gaps.
- No publication-state, guide, draft, or SEO-directory labels may appear.

### Process

```text
legacy section#process.process-section
└─ div.container
   ├─ h2.section-heading
   ├─ p.section-description
   └─ div.process-steps
      └─ 5 × div.step
         ├─ div.step-number
         └─ div.step-content > h3 + p

React: same hierarchy with semantic article steps
```

- Geometry: alternate background, 800px max list, 24px gaps; rows use 32px padding, 16px radius, 2px border; number block is 48px square with 12px radius.
- Current authorization/scope wording is a content-verification exception only; no migration eyebrow/link is rendered.

### Detailed Services / What We Do

```text
legacy section#automotive.detailed-services
└─ div.container
   ├─ h2.section-heading
   ├─ div.automotive-card-full
   │  ├─ h3
   │  └─ div.automotive-content-grid
   │     ├─ div.automotive-column (What We Do list)
   │     ├─ div.automotive-column (Pricing rows)
   │     └─ div.automotive-column (notice, brands grid, note)
   └─ div.service-details
      ├─ div.service-detail-card (Residential)
      └─ div.service-detail-card (Commercial)

React: same three-category hierarchy; canonical service links are placed inside the legacy list/price/card slots
```

- Geometry: 80px section padding; automotive card has 40px padding, 16px radius, 2px border and 48px vertical margins; three equal columns with 40px gap; lower two-column cards with 32px gap.
- Images: only local vehicle-brand assets from `public/images/car-logos`; no separate migration brand section and no 16-card homepage directory.
- Production notice and verified service wording are restored where they do not introduce unsupported claims.

### Cases

```text
legacy section#cases.cases-section
└─ div.container
   ├─ h2.section-heading
   ├─ p.section-description
   └─ div.cases-grid
      └─ article.case-card
         ├─ div.case-image > local Image
         └─ div.case-content > h3 + p.case-description + div.case-details
```

- Geometry: alternate background, auto-fit 350px grid, 32px gap, 48px top margin; 250px image area; 24px content; 16px radius and 2px border.
- Only three owner-verified local records are rendered. The missing second row is `CONTENT_VERIFICATION_EXCEPTION`; broken remote placeholders are never restored.

### Pricing

```text
legacy section#pricing.pricing-section
└─ div.container
   ├─ h2.section-heading
   ├─ p.section-description
   ├─ div.pricing-table > 6 × div.pricing-row
   └─ p.pricing-note

React: identical hierarchy; route links occupy the legacy label slots
```

- Geometry: alternate background, centered 700px table, 32px padding, 16px radius, 2px border, legacy shadow; 20px row padding.
- Only typed, currently approved price floors and the pre-work confirmation qualifier are shown.

### Contact

```text
legacy section#contact.contact-section
└─ div.container > div.contact-grid
   ├─ div.contact-form-wrapper
   │  ├─ h2.section-heading
   │  ├─ p.section-description
   │  └─ form.contact-form > legacy field groups/button/notes shell
   └─ div.contact-info-wrapper
      └─ div.contact-info-card
         ├─ h3
         ├─ 3 × div.info-item
         └─ a.btn.btn-primary.contact-cta

React: the outer hierarchy is identical; LeadForm supplies the secure form internals
```

- Geometry: white section, equal columns, 48px gap/top margin; form groups use 20px gaps and legacy 2px/8px inputs; info card uses 32px padding, 16px radius, 2px border.
- `SECURITY_EXCEPTION`: POST remains `/api/leads` with validation, Turnstile, rate limiting, Durable Object/idempotency, primary provider, and Telegram. Pending/error state, `aria-live`, no PII logs/storage, and duplicate protection remain even where form height differs.

### Footer and floating actions

```text
legacy footer.footer
└─ div.container
   ├─ div.footer-content
   │  ├─ business div.footer-section
   │  ├─ quick-links div.footer-section
   │  └─ contact div.footer-section
   └─ div.footer-bottom

React Footer: same three-column hierarchy, semantic section/nav elements

legacy div.floating-buttons
└─ Call + WhatsApp circular anchors

React MobileActions: same classes/order with safe external-link attributes
```

- Footer geometry: alternate background, top border, `60px 0 32px`, three columns, 48px gaps/margins, centered legal row.
- `PRIVACY_EXCEPTION`: the legacy apartment address is omitted; the public mobile-service label and license remain.
- Legal links use extensionless Next.js routes. Floating actions retain 56px desktop/48px mobile circles, local icons, and safe WhatsApp attributes.

## Explicitly excluded migration UI

The React homepage must not contain `.hero-grid`, `.hero-art`, `.hero-art-ring`, `Mobile locksmith service`, homepage eyebrow labels, `What we do` above the primary category cards, `Explore … services`, `Published local guides`, visitor-facing draft/SEO labels, the 16-card route directory, a separate brands section, the two-column migration pricing composition, or the four-column directory footer.

## Accepted deviations

- `ACCESSIBILITY_EXCEPTION`: skip link, visible focus, semantic landmarks/headings, minimum touch targets, accessible mobile-menu state/focus/Escape/body lock/backdrop, `aria-live`, reduced motion.
- `SECURITY_EXCEPTION`: the legacy Google Forms browser submission and insecure external links are not restored.
- `PRIVACY_EXCEPTION`: no private apartment address or storefront implication.
- `CONTENT_VERIFICATION_EXCEPTION`: three verified cases only; unsupported response, review, specialist, warranty, and business claims are not fabricated.
