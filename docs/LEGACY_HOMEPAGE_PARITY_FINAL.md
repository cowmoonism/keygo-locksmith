# KeyGo legacy homepage parity — final evidence

Audit date: 2026-08-13. Status: the visual restoration is verified; one external staging configuration blocker remains for the live form, documented in items 26, 27, 28, and 34.

1. **Starting HEAD.** `975d63d6e11b36b830787929c3cf2cce5adbcd81` on `feat/nextjs-production-rebuild`.

2. **Final HEAD.** Final implementation/evidence HEAD before this report-only commit: `ab17e10501101aac49dbd705a5d0737960946e91`. The final report commit is the repository `HEAD` referenced in the handoff.

3. **Legacy commit/files used as design source.** Commit `535c53b` plus the retained `index.html`, `css/styles.css`, and `js/script.js`; the literal mapping is in `docs/LEGACY_HOMEPAGE_PORT_MAP.md`.

4. **Production reference URL.** `https://keygolocksmith.com/`, inspected live and captured at 320, 390, 768, 1024, 1440, and 1920 CSS px. Raw source-of-truth captures in `tests/visual-reference/production/` are immutable.

5. **Actual current staging URL.** `https://keygo-locksmith-staging.withered-cell-4235.workers.dev/`. The hostname is used consistently by `NEXT_PUBLIC_SITE_URL`, `ALLOWED_ORIGINS`, and `TURNSTILE_EXPECTED_HOSTNAMES`.

6. **Migration-created elements removed.** `hero-grid`, right-side hero artwork/ring, eyebrow labels, giant category illustrations, “Explore … services” links, published/draft SEO-directory UI, and the reduced migration navigation were removed from homepage markup.

7. **Original DOM/CSS restored/reused.** Legacy section hierarchy, class vocabulary, section order, container widths, grid/flex rules, padding, borders, radii, shadows, typography scale, buttons, badges, card geometry, icons, and responsive breakpoints were ported mechanically to JSX/CSS. Classification: `MATCH`.

8. **Header comparison.** Production and staging use the same 8 labels, ordering, logo geometry, Call Now placement, and 90.59 px header height. The accessible React mobile-menu mechanics remain. Classification: `MATCH` with an `ACCESSIBILITY_EXCEPTION` for keyboard/focus behavior.

9. **Hero comparison.** The one-column legacy hero, copy, CTA order, badge count, background, 700 px desktop content width, and responsive line wrapping match; migration artwork is absent. Classification: `MATCH`.

10. **Services comparison.** Exactly three compact Automotive, Residential, and Commercial category cards remain in the legacy three-column/stacked layout; canonical route links are retained without exposing the 16-route directory. Classification: `MATCH`.

11. **About comparison.** Legacy Why Choose KeyGo heading, copy, four benefit rows, icons, colors, and card treatment are restored. Classification: `MATCH`; minor line-wrap variation comes from the local Inter font renderer.

12. **Coverage comparison.** Legacy coverage card, hours table, and city-tag presentation are restored. All 19 confirmed cities are visible; seven are crawlable links and twelve are visually identical plain text. Classification: `MATCH` with a content-driven height difference on mobile.

13. **Process comparison.** Legacy five-step How It Works stack, numbering, spacing, copy, and background are restored. Classification: `MATCH`.

14. **Detailed-services comparison.** Original full automotive card, three columns, price rows, notice, 12 vehicle-brand logos, residential card, and commercial card are restored. Classification: `MATCH`.

15. **Cases comparison.** Legacy cards, local images, tags, and typography are restored, but only the three verified cases are rendered instead of six historic entries. Classification: `CONTENT_VERIFICATION_EXCEPTION`.

16. **Pricing comparison.** Legacy centered pricing table geometry, six verified rows, green prices, and disclaimer are restored. Classification: `MATCH`.

17. **Contact comparison.** Legacy two-column/stacked contact shell and contact-information card are restored around the secure React form. Turnstile space, consent note, form states, and longer mobile form create intentional height differences. Classification: `SECURITY_EXCEPTION` and `ACCESSIBILITY_EXCEPTION`.

18. **Footer comparison.** Legacy columns, colors, spacing, legal links, phone/email, and copyright geometry are restored. The private residential address is not restored. Classification: `MATCH` with a `PRIVACY_EXCEPTION`.

19. **Mobile comparison.** Required 320/390/768 captures show the legacy single-column order, full-width CTAs, stacked cards, accessible menu placement, compact 320 px Turnstile slot, and zero horizontal overflow. Classification: `MATCH` with documented form/content exceptions.

20. **Production vs staging geometry measurements.** At 390 px, header `390×90.59`, logo `83.48×50`, hero `390×853.14`, H1 `342×158.38`, CTA row `342×127.19`, badges `342×200.39`, services heading `342×51.19`, and each service card `342×364.38` match. Production/staging coverage is `342×803.88` / `342×942.25`; pricing is `342×594.50` / `342×594.50`; contact width is `342` / `342`; footer height is `917.42` / `917.42`. At 1440 px, header `1440×90.59`, logo `83.48×50`, hero `1440×702.77`, H1 `700×246.38`, CTA row `700×57.59`, badges `700×50.80`, services heading `1152×67.19`, and three `362.66/362.67×364.38` cards match. Coverage is `1152×339.95` on both; pricing is `700×524.13` on both; contact width is `1152` on both; footer is `1440×561.13` on both. Vertical offsets after Cases differ because staging intentionally renders three verified cases rather than production’s six.

21. **Production vs staging computed-style measurements.** Both use Inter at 16/25.6 body text; H1 is 36/39.6/800 at 390 and 56/61.6/800 at 1440; hero padding is 60 px top and 80 px bottom; badges are white with `1px solid #e2e8f0` and 8 px radius; service cards are `#fafbfc`, `2px solid #e2e8f0`, 16 px radius, and 40 px vertical padding; pricing is white, 700 px max-width, 16 px radius; footer is `#f5f7fa` with 60/32 px padding. Intentional contrast differences are muted text `#526176` versus legacy `#64748b` and primary green `#15803d` versus legacy `#16a34a`; staging’s local font declaration also includes `"Inter Fallback"`.

22. **Intentional accessibility differences.** `ACCESSIBILITY_EXCEPTION`: corrected contrast, visible focus states, larger touch targets where needed, keyboard-operable mobile menu with `aria-expanded`/`aria-controls`, Escape close with focus return, `aria-live` form status, native validation, reduced-motion support, and no horizontal overflow were retained.

23. **Intentional security/privacy differences.** `SECURITY_EXCEPTION`: server-side `/api/leads`, validation, Turnstile verification, rate limiting, Durable Object/idempotency, provider abstraction, safe `noopener noreferrer`, security headers, and no client PII persistence/logging replace legacy behavior. `PRIVACY_EXCEPTION`: the private residential address remains removed.

24. **Unresolved differences.** Visual `UNRESOLVED`: none. The remaining height/flow differences are fully explained by three verified cases, 19 confirmed cities, the secure form, and privacy/accessibility changes. Separate operational blocker: public staging was built without `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, so it shows the safe call-us fallback.

25. **SEO regression verdict.** PASS. Metadata, canonical URLs, JSON-LD, sitemap, robots, extensionless legal redirects, internal service/city links, seven published cities, twelve excluded drafts, and staging `noindex, nofollow` remain intact. The public SEO/security route sweep passed before the Turnstile-dependent cases.

26. **Lead-system regression verdict.** PASS in code, unit/integration tests, and CI: validation, duplicate prevention, recoverable failure preservation, provider dispatch, rate limiting, idempotency, and no false success remain. Public staging submission is intentionally unavailable until its missing public Turnstile build variable is configured.

27. **Turnstile regression verdict.** PASS locally and in CI with Cloudflare’s test site key, including compact 320 px behavior. Public staging configuration verdict: BLOCKED because the connected Cloudflare build omitted `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; no insecure bypass was introduced.

28. **Telegram regression verdict.** PASS at integration level; Telegram notification routing, timeout handling, and provider-success gating were not changed. No live message containing test PII was sent. Public E2E delivery remains blocked upstream by the staging Turnstile build variable.

29. **Service/city-route regression verdict.** PASS. The Next build generated 37 routes; all 16 service pages remain available; all seven published city pages remain available; all twelve draft cities remain unpublished and absent from the sitemap.

30. **Performance before/after.** Old staging → restored public staging lab sample: desktop LCP `412→440 ms`, CLS `0.0270→0`, JS `168,288→167,191 B`, total page weight `291,118→255,315 B`; mobile LCP `344→568 ms`, CLS `0→0`, JS `168,136→167,246 B`, total `285,867→267,721 B`. A second public run measured 344 ms desktop and 320 ms mobile LCP, showing normal network variance. All performance budgets passed; payload and CLS improved with no material regression.

31. **Vitest result.** PASS: 11 files, 69 tests, zero failures. `npm audit --audit-level=high` reported zero vulnerabilities.

32. **Playwright result.** PASS in the CI-equivalent Linux Chromium/Worker runtime: 69 passed, 13 intentionally skipped, zero failures. The focused parity/visual suite passed 45 with 9 skips. Canonical visual `maxDiffPixelRatio` remains `0.02`.

33. **GitHub Actions result.** PASS: CI run 14 for `ab17e10`, `https://github.com/cowmoonism/keygo-locksmith/actions/runs/31737125301`, completed successfully.

34. **Cloudflare deployment result.** The connected feature-branch deployment automatically published the restored homepage at the verified public staging URL. A manual `Deploy staging` run (`https://github.com/cowmoonism/keygo-locksmith/actions/runs/31737703349`) passed checkout, clean install, validation, OpenNext build, and binding preflight, then failed at the final Cloudflare upload. The automatic build also omitted the public Turnstile key. Owner action is required in Cloudflare/GitHub environment settings; production was not used as a fallback.

35. **Commits created.** `ab17e10 Restore legacy homepage visual parity`, followed by the final evidence/report commit containing this document and the public A/B captures.

36. **Push status.** `ab17e10` was pushed successfully to `origin/feat/nextjs-production-rebuild`; the final evidence/report commit is pushed in the same handoff. No merge was performed.

37. **Protected surfaces confirmation.** `main` was not checked out, modified, merged, or pushed; production DNS was not changed; and live `https://keygolocksmith.com` was only read and captured, never deployed or modified.
