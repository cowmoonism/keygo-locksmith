# Security report

## Verdict

The application has a defense-in-depth baseline suitable for staging. Production lead submission remains intentionally fail-closed until real Cloudflare KV, Turnstile, and provider configuration is supplied.

## Controls

- Enforced CSP with narrow self/Turnstile sources, `frame-ancestors 'none'`, no production `unsafe-eval`, and documented framework-required inline script/style allowance.
- HSTS, nosniff, strict-origin referrer policy, restrictive Permissions Policy, X-Frame-Options fallback, and same-origin opener policy.
- No production browser source maps, directory listing, technical-file publication, or root upload.
- Exact dependency versions, lockfile, zero high-or-greater npm audit findings in the verified run, Dependabot, CodeQL, and least-privilege CI permissions.
- Generic API errors, no stack traces/client debug details, no raw PII logs, and no lead values in cookies, local/session storage, URLs, analytics, or console output.

## Lead endpoint threat model

- Only JSON, maximum 16KB, strict Zod object, phone normalization, and bounded fields.
- Same-origin/allowed-origin and `Sec-Fetch-Site` checks.
- Honeypot and plausible elapsed-time gate.
- KV rate limit keyed by salted SHA-256 of the network identity; raw IP is not stored.
- Turnstile Siteverify server-side with 5s timeout, exact `keygo_lead` action, expected hostname, and UUID idempotency key. Missing/invalid/reused tokens fail.
- Browser pending state prevents repeated clicks; successful submission UUIDs are stored hashed for 24 hours. Failed delivery remains safely retryable with a fresh Turnstile token.
- Delivery provider interface is server-only, HTTPS-constrained, timed out at 8s, and must return success before the UI can show success.
- API responses are `no-store`; non-development environments require KV and salt.

## CSP note

Next App Router emits inline bootstrap/metadata scripts, so current production CSP retains `'unsafe-inline'` for script/style compatibility. It excludes wildcards and `unsafe-eval`; Turnstile is the only third-party script/frame/connect origin. Moving to nonce-based CSP would require request-scoped rendering and should be tested in report-only mode on staging before enforcement.

## Remaining owner/platform work

- Create separate staging/production KV and Turnstile resources; rotate and store secrets in Cloudflare only.
- Approve the delivery provider and retention/access policy.
- Enable Cloudflare account MFA, least-privilege API tokens, audit logs, secret scanning, branch protection, and environment approval.
- Review Turnstile analytics/rate-limit volume without logging customer data.
- Commission attorney review of legal text and an independent penetration review before high-volume production use.
