# Telegram lead notifications

Telegram is an optional secondary notification channel. It is never the durable primary copy of a lead, and the customer UI never mentions Telegram.

## Configuration

Server-only variables:

| Variable                         | Purpose                                                  |
| -------------------------------- | -------------------------------------------------------- |
| `TELEGRAM_NOTIFICATIONS_ENABLED` | Exact `true` enables; missing or `false` disables safely |
| `TELEGRAM_BOT_TOKEN`             | BotFather token; required only when enabled              |
| `TELEGRAM_CHAT_ID`               | Numeric private chat, group, or supergroup ID            |
| `TELEGRAM_MESSAGE_THREAD_ID`     | Optional positive forum-topic message thread ID          |
| `TELEGRAM_API_TIMEOUT_MS`        | Request timeout from 1000 through 10000; default 5000    |

No variable is prefixed with `NEXT_PUBLIC_`. Real values must never be committed. Staging and production are separate Workers and must receive separate secret entries; production must not copy unreviewed development destinations.

The private staging destination has been supplied and manually tested by the owner, but its numeric value is intentionally absent from source, docs, fixtures, reports, and build configuration. It must be entered only at the interactive Wrangler secret prompt after Cloudflare authentication. The bot token is not requested or printed.

## Create and prepare a bot

1. In Telegram, open the verified `@BotFather`, run `/newbot`, and store the returned token in a password manager.
2. Create or choose a private operations group. Add the bot and grant only permission needed to post messages.
3. Send a test message in the destination. Use Telegram Bot API `getUpdates` temporarily to inspect the numeric `chat.id`, then stop exposing the response and remove any temporary local output containing chat data. For a supergroup the ID normally begins with `-100`.
4. For a forum group, post in the intended topic and read `message_thread_id` from the update. Omit the variable for a normal chat.
5. If the token was ever pasted into source, a terminal transcript, or chat, revoke it through BotFather and issue a new one.

Official references: [Telegram Bot API](https://core.telegram.org/bots/api) and [BotFather introduction](https://core.telegram.org/bots/features#botfather).

## Cloudflare staging secrets

Run each command interactively; do not append the value to the command:

```powershell
npx wrangler secret put TELEGRAM_BOT_TOKEN --env staging
npx wrangler secret put TELEGRAM_CHAT_ID --env staging
npx wrangler secret put TELEGRAM_MESSAGE_THREAD_ID --env staging
```

The topic command is optional. `env.staging.vars.TELEGRAM_NOTIFICATIONS_ENABLED` is prepared as `true`; verify both required secret names with `npx wrangler secret list --env staging` before deploying. Keep production set to `false` until a separate, approved setup is performed with `--env production`.

To disable safely, set `TELEGRAM_NOTIFICATIONS_ENABLED` to `false` and redeploy that environment. The primary destination continues to receive leads.

## Message and failure safety

Messages use plain text with no Telegram parse mode, so customer `<HTML>` and Markdown characters are inert. Fields are length-bounded; the final text is capped at 3900 characters. It contains the stable lead ID, business-timezone timestamp, existing contact/service/message fields, pathname, sanitized UTMs, and sanitized referrer host when present. It excludes IP, user agent, Turnstile data, cookies, Cloudflare IDs, hidden fields, and any new PII.

Timeout, network, 429, other non-2xx, invalid configuration, and malformed responses are categorized without logging the Telegram URL, token, response body, or lead contents. Primary acceptance remains success. The Durable Object leaves the state at `primary_delivered`, allowing a later notification retry without re-calling the primary provider.

## Controlled staging test

Use a dedicated staging bot or staging-only private topic and an approved test lead containing synthetic contact details. Keep production staff destinations disabled. Confirm one primary record and one Telegram message with the same lead ID, then repeat the notification path and verify the primary destination count does not increase. Do not use real customer data for this test.

No real Telegram request runs in CI; all endpoint calls are mocked.

## Future backup email

`LeadNotificationChannel` is provider-neutral and can support a future email implementation. Add it only after the owner approves a provider, sender/domain authentication, retention, access, and credentials. No paid dependency or invented credential is required for this release candidate.
