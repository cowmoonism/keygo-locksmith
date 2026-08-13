import { describe, expect, it, vi } from "vitest";
import {
  createTelegramNotificationChannel,
  formatTelegramMessage,
  type TelegramNotificationEnvironment,
} from "@/lib/leads/notifications";
import type { DeliveredLead } from "@/lib/leads/schema";

const lead: DeliveredLead = {
  service: "car",
  name: "Jane Smith",
  phone: "+1 206 555 0123",
  message: "Keys are in the car",
  submissionId: "11111111-1111-4111-8111-111111111111",
  leadId: "KG-111111111111",
  submittedAt: Date.UTC(2026, 7, 12, 20, 30),
  attribution: {
    landingPagePath: "/services/car-lockout",
    utmSource: "google",
    utmMedium: "cpc",
    utmCampaign: "summer-2026",
    referrerHost: "search.example",
  },
};

const enabled: TelegramNotificationEnvironment = {
  TELEGRAM_NOTIFICATIONS_ENABLED: "true",
  TELEGRAM_BOT_TOKEN: "123456:test-token",
  TELEGRAM_CHAT_ID: "-1001234567890",
  TELEGRAM_API_TIMEOUT_MS: "5000",
};

function okResponse() {
  return Response.json({ ok: true, result: { message_id: 1 } });
}

describe("Telegram lead notifications", () => {
  it("skips the HTTP request when notifications are disabled", async () => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(
      createTelegramNotificationChannel({ TELEGRAM_NOTIFICATIONS_ENABLED: "false" }, fetcher).notify(lead),
    ).resolves.toMatchObject({ ok: true, status: "disabled" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("fails safely when the token is missing", async () => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(
      createTelegramNotificationChannel({ ...enabled, TELEGRAM_BOT_TOKEN: "" }, fetcher).notify(lead),
    ).resolves.toMatchObject({ ok: false, reason: "misconfigured" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("fails safely when the chat ID is missing or invalid", async () => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(
      createTelegramNotificationChannel({ ...enabled, TELEGRAM_CHAT_ID: "" }, fetcher).notify(lead),
    ).resolves.toMatchObject({ ok: false, reason: "misconfigured" });
    await expect(
      createTelegramNotificationChannel({ ...enabled, TELEGRAM_CHAT_ID: "group-name" }, fetcher).notify(lead),
    ).resolves.toMatchObject({ ok: false, reason: "misconfigured" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("accepts a successful Telegram API response", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(okResponse());
    await expect(createTelegramNotificationChannel(enabled, fetcher).notify(lead)).resolves.toMatchObject({
      ok: true,
      status: "sent",
    });
    expect(fetcher).toHaveBeenCalledOnce();
  });

  it("categorizes non-2xx and rate-limit responses without reading their body", async () => {
    const unauthorized = vi.fn<typeof fetch>().mockResolvedValue(new Response("secret error", { status: 401 }));
    await expect(createTelegramNotificationChannel(enabled, unauthorized).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "rejected",
      httpStatusCategory: "4xx",
    });
    const limited = vi.fn<typeof fetch>().mockResolvedValue(new Response("retry", { status: 429 }));
    await expect(createTelegramNotificationChannel(enabled, limited).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "rate_limited",
      httpStatusCategory: "4xx",
    });
  });

  it("categorizes Telegram timeouts", async () => {
    const error = new DOMException("timed out", "TimeoutError");
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(error);
    await expect(createTelegramNotificationChannel(enabled, fetcher).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "timeout",
    });
  });

  it("categorizes network failures", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new TypeError("network unavailable"));
    await expect(createTelegramNotificationChannel(enabled, fetcher).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "network",
    });
  });

  it("rejects malformed and negative Telegram response bodies", async () => {
    const malformed = vi.fn<typeof fetch>().mockResolvedValue(new Response("not-json", { status: 200 }));
    await expect(createTelegramNotificationChannel(enabled, malformed).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "malformed_response",
    });
    const negative = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ ok: false }));
    await expect(createTelegramNotificationChannel(enabled, negative).notify(lead)).resolves.toMatchObject({
      ok: false,
      reason: "malformed_response",
    });
  });

  it("includes an optional forum message thread ID", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(okResponse());
    await createTelegramNotificationChannel({ ...enabled, TELEGRAM_MESSAGE_THREAD_ID: "42" }, fetcher).notify(lead);
    const [, init] = fetcher.mock.calls[0] ?? [];
    expect(JSON.parse(String(init?.body))).toMatchObject({ message_thread_id: 42 });
  });

  it("sends HTML characters as plain text without parse mode", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(okResponse());
    await createTelegramNotificationChannel(enabled, fetcher).notify({
      ...lead,
      name: "<b>Jane & Sam</b>",
      message: "<script>alert(1)</script>",
    });
    const [, init] = fetcher.mock.calls[0] ?? [];
    const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
    expect(body).not.toHaveProperty("parse_mode");
    expect(body.text).toContain("<b>Jane & Sam</b>");
    expect(body.text).toContain("<script>alert(1)</script>");
  });

  it("sends Markdown characters as inert plain text", () => {
    expect(formatTelegramMessage({ ...lead, message: "_*[link](https://example.com)_* `code`" })).toContain(
      "_*[link](https://example.com)_* `code`",
    );
  });

  it("bounds oversized output below Telegram's message limit", () => {
    const message = formatTelegramMessage({ ...lead, message: "x".repeat(10_000) });
    expect(message.length).toBeLessThanOrEqual(3_900);
    expect(message.endsWith("…")).toBe(true);
  });

  it("omits empty optional fields", () => {
    const message = formatTelegramMessage({ ...lead, message: "", attribution: {} });
    expect(message).not.toContain("Message:");
    expect(message).not.toContain("Landing page:");
    expect(message).not.toContain("Campaign:");
  });

  it("never returns the token or upstream details in errors", async () => {
    const token = "123456:super-secret-token";
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new Error(`failed ${token} for Jane Smith`));
    const result = await createTelegramNotificationChannel({ ...enabled, TELEGRAM_BOT_TOKEN: token }, fetcher).notify(
      lead,
    );
    expect(JSON.stringify(result)).not.toContain(token);
    expect(JSON.stringify(result)).not.toContain(lead.name);
    expect(JSON.stringify(result)).not.toContain(lead.phone);
  });

  it("requires a bounded timeout and valid forum topic", async () => {
    const fetcher = vi.fn<typeof fetch>();
    for (const environment of [
      { ...enabled, TELEGRAM_API_TIMEOUT_MS: "999" },
      { ...enabled, TELEGRAM_API_TIMEOUT_MS: "10001" },
      { ...enabled, TELEGRAM_MESSAGE_THREAD_ID: "-1" },
    ]) {
      await expect(createTelegramNotificationChannel(environment, fetcher).notify(lead)).resolves.toMatchObject({
        ok: false,
        reason: "misconfigured",
      });
    }
    expect(fetcher).not.toHaveBeenCalled();
  });
});
