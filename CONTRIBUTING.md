# Contributing

Work on a feature branch and keep changes focused. Never rewrite shared history or combine a production-domain change with an application change.

## Before editing

1. Read `docs/OWNER_DECISIONS_REQUIRED.md` and the relevant content source.
2. Keep business facts in `content/business.ts`; do not duplicate phone, hours, domain, or address data in components.
3. Treat city/service claims as factual content requiring evidence. Draft cities must remain non-public until the content quality gate is met.
4. Do not place secrets or customer PII in source, fixtures, logs, screenshots, issue reports, URLs, browser storage, or analytics.

## Required checks

```bash
npm ci
npm run validate
npm run build:cloudflare
npm run test:e2e
```

When a visible change is intentional, update Playwright snapshots only after reviewing the diff and document it in `docs/VISUAL_CHANGES.md`.

## Pull requests

- Explain the user/business outcome and list affected routes.
- Include evidence for new business or local claims.
- Confirm title, description, canonical, H1, structured data, internal links, sitemap, and robots behavior.
- Confirm keyboard, mobile, contrast, reduced-motion, and error-state behavior.
- Do not attach the production domain or deploy production from a pull request.

Recommended branch protection for `main`: require CI and CodeQL, one approving review, resolved conversations, and a linear history; restrict force pushes and direct production deployments.
