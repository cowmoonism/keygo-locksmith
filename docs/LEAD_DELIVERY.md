# Lead delivery semantics

## Authoritative flow

`POST /api/leads` uses this order:

1. Require same-origin JSON and enforce the 16 KB body limit.
2. Strictly validate the expected fields, honeypot, elapsed time, attribution, and UUID.
3. Verify the single-use Turnstile token server-side, including action and hostname.
4. Consume a salted, hashed KV rate-limit counter.
5. Claim the submission UUID through `LEAD_SUBMISSIONS`.
6. Deliver to the configured primary provider and require an accepted HTTP response.
7. Persist `primary_delivered` before treating Telegram as retryable secondary work.
8. Attempt Telegram with a bounded timeout.
9. Return a non-cacheable result.

The client shows success only after step 6. If the primary provider fails, the Durable Object claim is released, the form values remain in the page, and a safe call/retry message is returned. Provider names and internal errors never reach the customer.

## Provider behavior

- `disabled` and missing configuration fail closed; there is no mock production provider.
- The Google Forms adapter posts only server-to-server and accepts only a successful upstream HTTP response. The form ID and four mappings recovered from the original website are server-only defaults; environment values can override them if the form changes. The archived browser form can neither submit nor retain lead PII. The legacy form has no verified submission-ID field; one must not be invented. Google Forms does not promise idempotency.
- The webhook adapter requires HTTPS, uses an eight-second timeout, rejects redirects, sends `Idempotency-Key: <submission UUID>`, and accepts only a 2xx response. The approved webhook must deduplicate this header to close the external crash window.

## Duplicate and retry states

`LEAD_SUBMISSIONS` is a per-environment SQLite-backed Durable Object. Its state contains only a SHA-256 fingerprint and status; name, phone, message, IP, attribution values, and tokens are not stored there.

- `processing`: a concurrent request receives a recoverable 409 and cannot call the provider.
- `primary_delivered`: a retry may attempt Telegram but cannot call the primary provider.
- `complete`: later identical requests return an already-delivered success.
- Reusing a UUID with changed lead data returns a safe conflict.

The processing lease permits recovery after a crashed Worker. Exactly-once delivery across an external HTTP boundary is not mathematically guaranteed unless the primary destination honors the supplied idempotency key. For that reason, an idempotent webhook is recommended over Google Forms for the production release gate.

## PII boundaries

The endpoint does not put lead values in URLs, cookies, analytics, browser storage, Turnstile metadata, Durable Object state, or logs. The IP is used transiently for Turnstile `remoteip` and a salted KV digest. Safe operational notification logs contain only lead ID, channel, failure category, latency, and HTTP status category.

KV rate limiting is a best-effort abuse signal, not an atomic counter. Concurrent KV reads can observe the same value. Turnstile and the submission coordinator remain the duplicate-delivery controls; use a Cloudflare-native rate limiter or a separate salted-identity Durable Object if the owner later requires an exact request ceiling.

All API responses use `Cache-Control: no-store`. Customer input is preserved in the browser after failure and reset only after confirmed primary delivery.
