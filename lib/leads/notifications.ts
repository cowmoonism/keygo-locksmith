import { business } from "@/content/business";
import type { DeliveredLead } from "./schema";

const DEFAULT_TIMEOUT_MS = 5_000;
const MIN_TIMEOUT_MS = 1_000;
const MAX_TIMEOUT_MS = 10_000;
const MAX_MESSAGE_LENGTH = 3_900;

export interface TelegramNotificationEnvironment {
  readonly TELEGRAM_NOTIFICATIONS_ENABLED?: string;
  readonly TELEGRAM_BOT_TOKEN?: string;
  readonly TELEGRAM_CHAT_ID?: string;
  readonly TELEGRAM_MESSAGE_THREAD_ID?: string;
  readonly TELEGRAM_API_TIMEOUT_MS?: string;
}

export type NotificationFailureReason =
  "misconfigured" | "timeout" | "network" | "rate_limited" | "rejected" | "malformed_response";

export type NotificationResult =
  | { readonly ok: true; readonly status: "sent" | "disabled"; readonly latencyMs: number }
  | {
      readonly ok: false;
      readonly reason: NotificationFailureReason;
      readonly latencyMs: number;
      readonly httpStatusCategory?: "4xx" | "5xx";
    };

export interface LeadNotificationChannel {
  notify(lead: DeliveredLead): Promise<NotificationResult>;
}

interface TelegramConfiguration {
  readonly enabled: boolean;
  readonly token?: string;
  readonly chatId?: string;
  readonly messageThreadId?: number;
  readonly timeoutMs: number;
}

function elapsedSince(started: number): number {
  return Math.max(0, Date.now() - started);
}

function parseConfiguration(env: TelegramNotificationEnvironment): TelegramConfiguration | undefined {
  const enabled = env.TELEGRAM_NOTIFICATIONS_ENABLED?.trim().toLowerCase();
  if (!enabled || enabled === "false") return { enabled: false, timeoutMs: DEFAULT_TIMEOUT_MS };
  if (enabled !== "true") return undefined;

  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId || !/^-?\d{1,20}$/.test(chatId)) return undefined;

  const rawThreadId = env.TELEGRAM_MESSAGE_THREAD_ID?.trim();
  const messageThreadId = rawThreadId ? Number.parseInt(rawThreadId, 10) : undefined;
  if (rawThreadId && (!/^\d+$/.test(rawThreadId) || !Number.isSafeInteger(messageThreadId) || messageThreadId! <= 0))
    return undefined;

  const rawTimeout = env.TELEGRAM_API_TIMEOUT_MS?.trim();
  const timeoutMs = rawTimeout ? Number.parseInt(rawTimeout, 10) : DEFAULT_TIMEOUT_MS;
  if (
    (rawTimeout && !/^\d+$/.test(rawTimeout)) ||
    !Number.isSafeInteger(timeoutMs) ||
    timeoutMs < MIN_TIMEOUT_MS ||
    timeoutMs > MAX_TIMEOUT_MS
  )
    return undefined;

  return {
    enabled: true,
    token,
    chatId,
    timeoutMs,
    ...(messageThreadId ? { messageThreadId } : {}),
  };
}

function plain(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .trim();
}

function submittedInBusinessTimeZone(timestamp: number): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "long",
    timeZone: business.timeZone,
  }).format(new Date(timestamp));
}

function add(lines: string[], label: string, value?: string): void {
  if (value) lines.push(`${label}: ${plain(value)}`);
}

export function formatTelegramMessage(lead: DeliveredLead): string {
  const lines = [
    "NEW KEYGO LEAD",
    "",
    `Lead ID: ${lead.leadId}`,
    `Submitted: ${submittedInBusinessTimeZone(lead.submittedAt)}`,
    `Customer: ${plain(lead.name)}`,
    `Phone: ${plain(lead.phone)}`,
    `Service: ${lead.service}`,
  ];
  add(lines, "Message", lead.message);
  lines.push("");
  add(lines, "Landing page", lead.attribution.landingPagePath);
  add(lines, "Source", lead.attribution.utmSource);
  add(lines, "Medium", lead.attribution.utmMedium);
  add(lines, "Campaign", lead.attribution.utmCampaign);
  add(lines, "Content", lead.attribution.utmContent);
  add(lines, "Term", lead.attribution.utmTerm);
  add(lines, "Referrer", lead.attribution.referrerHost);

  const message = lines.join("\n").trim();
  return message.length <= MAX_MESSAGE_LENGTH ? message : `${message.slice(0, MAX_MESSAGE_LENGTH - 1)}…`;
}

export function createTelegramNotificationChannel(
  env: TelegramNotificationEnvironment,
  fetcher: typeof fetch = fetch,
): LeadNotificationChannel {
  return {
    async notify(lead) {
      const started = Date.now();
      const config = parseConfiguration(env);
      if (!config) return { ok: false, reason: "misconfigured", latencyMs: elapsedSince(started) };
      if (!config.enabled) return { ok: true, status: "disabled", latencyMs: elapsedSince(started) };

      try {
        const response = await fetcher(`https://api.telegram.org/bot${config.token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: config.chatId,
            text: formatTelegramMessage(lead),
            ...(config.messageThreadId ? { message_thread_id: config.messageThreadId } : {}),
          }),
          redirect: "error",
          signal: AbortSignal.timeout(config.timeoutMs),
        });

        if (!response.ok) {
          const httpStatusCategory = response.status >= 500 ? "5xx" : "4xx";
          return {
            ok: false,
            reason: response.status === 429 ? "rate_limited" : "rejected",
            latencyMs: elapsedSince(started),
            httpStatusCategory,
          };
        }

        let payload: unknown;
        try {
          payload = await response.json();
        } catch {
          return { ok: false, reason: "malformed_response", latencyMs: elapsedSince(started) };
        }
        if (!payload || typeof payload !== "object" || !("ok" in payload) || payload.ok !== true) {
          return { ok: false, reason: "malformed_response", latencyMs: elapsedSince(started) };
        }
        return { ok: true, status: "sent", latencyMs: elapsedSince(started) };
      } catch (error) {
        const reason =
          error instanceof Error && ["AbortError", "TimeoutError"].includes(error.name) ? "timeout" : "network";
        return { ok: false, reason, latencyMs: elapsedSince(started) };
      }
    },
  };
}
