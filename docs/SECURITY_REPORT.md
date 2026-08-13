# Security report

## Verdict

The application has a defense-in-depth baseline suitable for a controlled staging deployment. It is not production-ready: no real staging Worker, Turnstile verification, or controlled provider delivery has been completed. Production lead submission remains intentionally fail-closed until real Cloudflare KV, Turnstile, Durable Object, and provider configuration is supplied.

## Controls

- Enforced CSP with narrow self/Turnstile sources, `frame-ancestors 'none'`, no production `unsafe-eval`, and documented framework-required inline script/style allowance.
- HSTS, nosniff, strict-origin referrer policy, restrictive Permissions Policy, X-Frame-Options fallback, and same-origin opener policy.
- No production browser source maps, directory listing, technical-file publication, or root upload. Wrangler source-map upload is explicitly disabled; its local dry-run diagnostic map is not uploaded.
- Exact dependency versions, lockfile, zero high-or-greater npm audit findings in the verified run, Dependabot, CodeQL, and least-privilege CI permissions.
- Generic API errors, no stack traces/client debug details, no raw PII logs, and no lead values in cookies, local/session storage, URLs, analytics, or console output.

## Lead endpoint threat model

- Only JSON, maximum 16KB, strict Zod object, phone normalization, and bounded fields.
- Same-origin/allowed-origin and `Sec-Fetch-Site` checks.
- Honeypot and plausible elapsed-time gate.
- KV rate limit keyed by salted SHA-256 of the network identity; raw IP is not stored.
- Turnstile Siteverify server-side with 5s timeout, exact `keygo_lead` action, expected hostname, and UUID idempotency key. Missing/invalid/reused tokens fail.
- Browser pending state prevents repeated clicks. A SQLite-backed Durable Object serializes each submission UUID and stores only a SHA-256 payload fingerprint plus state. Failed primary delivery remains retryable with a fresh Turnstile token.
- Delivery provider interface is server-only, HTTPS-constrained, timed out at 8s, and must return success before the UI can show success. Webhooks receive a stable `Idempotency-Key`.
- Telegram is a separate plain-text notification channel with a 1-10 second bounded timeout. Failure leaves primary success authoritative and logs only non-PII categories.
- API responses are `no-store`; non-development environments require KV, salt, and the Durable Object binding.

## Audit defects corrected

- The former origin check trusted the URL's current Host in addition to configured origins. Staging and production now use an explicit allowlist only.
- KV `get` followed by `put` could not atomically prevent concurrent duplicate delivery. A per-submission Durable Object now serializes claims and holds notification retry state.
- A failed KV marker write after provider acceptance could return a false delivery error. Provider acceptance now remains customer success; coordinator-state failures are retried and logged safely.
- The webhook had no downstream idempotency key. The UUID is now sent in `Idempotency-Key` and the body.
- CI built production metadata but previewed the staging Wrangler environment. CI now builds staging metadata, asserts `EXPECT_NOINDEX=true`, and dry-runs the actual staging custom-worker bundle.
- Vulnerable `nanoid` and `undici` dependency paths were removed by updating the narrow PostCSS override and Wrangler version; the final audit result is recorded in `FINAL_VALIDATION.md`.

## Residual consistency limitation

There is an external-system crash window between a provider accepting a request and the Worker persisting `primary_delivered`. The Durable Object prevents concurrent calls, but hard exactly-once behavior also requires the webhook destination to enforce the supplied idempotency key. Google Forms does not document this guarantee. This is an owner/provider decision, not a claim of solved distributed exactly-once delivery.

The KV rate counter is also best-effort under concurrent requests because it uses a read followed by a write on an eventually consistent store. Turnstile and the per-submission Durable Object still prevent a burst from becoming duplicate delivery, but a strict request-rate ceiling would require an approved Cloudflare Rate Limiting binding or a separate Durable Object keyed by the salted identity digest.

## CSP note

Next App Router emits inline bootstrap/metadata scripts, so current production CSP retains `'unsafe-inline'` for script/style compatibility. It excludes wildcards and `unsafe-eval`; Turnstile is the only third-party script/frame/connect origin. Moving to nonce-based CSP would require request-scoped rendering and should be tested in report-only mode on staging before enforcement.

## Remaining owner/platform work

- Create separate staging/production KV, Turnstile, and Telegram resources; rotate and store secrets in Cloudflare only.
- Approve an idempotent delivery provider and retention/access policy.
- Enable Cloudflare account MFA, least-privilege API tokens, audit logs, secret scanning, branch protection, and environment approval.
- Review Turnstile analytics/rate-limit volume without logging customer data.
- Commission attorney review of legal text and an independent penetration review before high-volume production use.
