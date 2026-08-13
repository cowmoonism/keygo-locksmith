import { readFile } from "node:fs/promises";
import { describe, expect, it, vi } from "vitest";
import { processLeadRequest, type LeadRouteDependencies } from "@/app/api/leads/route";
import { createMemorySubmissionCoordinator } from "@/lib/leads/submission-coordinator";

const submittedAt = Date.now() - 3_000;

function request(overrides: Record<string, unknown> = {}) {
  return new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "http://localhost:3000" },
    body: JSON.stringify({
      service: "home",
      name: "Jane Smith",
      phone: "+1 206 555 0123",
      message: "Locked out",
      company: "",
      submittedAt,
      submissionId: "11111111-1111-4111-8111-111111111111",
      turnstileToken: "verified-token",
      attribution: { landingPagePath: "/contact", utmSource: "google" },
      ...overrides,
    }),
  });
}

const environment: CloudflareEnv = {
  NEXT_PUBLIC_SITE_ENV: "development",
  NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
  ALLOWED_ORIGINS: "http://localhost:3000",
};

function dependencies(
  overrides: Partial<LeadRouteDependencies> = {},
): Pick<LeadRouteDependencies, "turnstile" | "delivery" | "notifications" | "coordinator" | "log"> {
  return {
    turnstile: vi.fn().mockResolvedValue({ ok: true }),
    delivery: vi.fn().mockResolvedValue({ ok: true }),
    notifications: { notify: vi.fn().mockResolvedValue({ ok: true, status: "sent", latencyMs: 1 }) },
    coordinator: createMemorySubmissionCoordinator(),
    log: vi.fn(),
    ...overrides,
  };
}

describe("lead processing delivery semantics", () => {
  it("does not notify or claim success when primary delivery fails", async () => {
    const deps = dependencies({ delivery: vi.fn().mockResolvedValue({ ok: false, reason: "upstream" }) });
    const response = await processLeadRequest(request(), environment, deps);
    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toMatchObject({ ok: false });
    expect(deps.notifications.notify).not.toHaveBeenCalled();
  });

  it("notifies only after confirmed primary delivery", async () => {
    const order: string[] = [];
    const deps = dependencies({
      delivery: vi.fn(async () => {
        order.push("primary");
        return { ok: true } as const;
      }),
      notifications: {
        notify: vi.fn(async () => {
          order.push("telegram");
          return { ok: true, status: "sent", latencyMs: 1 } as const;
        }),
      },
    });
    const response = await processLeadRequest(request(), environment, deps);
    expect(response.status).toBe(201);
    expect(order).toEqual(["primary", "telegram"]);
  });

  it("returns success and logs no PII when Telegram fails after primary delivery", async () => {
    const log = vi.fn();
    const deps = dependencies({
      notifications: { notify: vi.fn().mockResolvedValue({ ok: false, reason: "network", latencyMs: 17 }) },
      log,
    });
    const response = await processLeadRequest(request(), environment, deps);
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toMatchObject({ ok: true });
    const serialized = JSON.stringify(log.mock.calls);
    expect(serialized).toContain("notification");
    expect(serialized).toContain("KG-111111111111");
    expect(serialized).not.toContain("Jane Smith");
    expect(serialized).not.toContain("206 555 0123");
    expect(serialized).not.toContain("Locked out");
  });

  it("retries Telegram without redelivering the primary lead", async () => {
    const delivery = vi.fn().mockResolvedValue({ ok: true });
    const notify = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, reason: "timeout", latencyMs: 5 })
      .mockResolvedValueOnce({ ok: true, status: "sent", latencyMs: 2 });
    const deps = dependencies({ delivery, notifications: { notify } });

    expect((await processLeadRequest(request(), environment, deps)).status).toBe(201);
    expect((await processLeadRequest(request(), environment, deps)).status).toBe(200);
    expect((await processLeadRequest(request(), environment, deps)).status).toBe(200);
    expect(delivery).toHaveBeenCalledOnce();
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it("serializes concurrent requests for the same submission", async () => {
    let releaseDelivery!: () => void;
    const deliveryGate = new Promise<void>((resolve) => {
      releaseDelivery = resolve;
    });
    const delivery = vi.fn(async () => {
      await deliveryGate;
      return { ok: true } as const;
    });
    const deps = dependencies({ delivery });

    const first = processLeadRequest(request(), environment, deps);
    await vi.waitFor(() => expect(delivery).toHaveBeenCalledOnce());
    const second = await processLeadRequest(request(), environment, deps);
    expect(second.status).toBe(409);
    releaseDelivery();
    expect((await first).status).toBe(201);
    expect(delivery).toHaveBeenCalledOnce();
  });

  it("keeps staging and production Worker configuration separate without committed Telegram secrets", async () => {
    const config = await readFile("wrangler.jsonc", "utf8");
    expect(config).toContain('"name": "keygo-locksmith-staging"');
    expect(config).toContain('"name": "keygo-locksmith-production"');
    expect(config).toContain(
      '"NEXT_PUBLIC_SITE_URL": "https://keygo-locksmith-staging.withered-cell-4235.workers.dev"',
    );
    expect(config).toContain('"ALLOWED_ORIGINS": "https://keygo-locksmith-staging.withered-cell-4235.workers.dev"');
    expect(config).toContain(
      '"TURNSTILE_EXPECTED_HOSTNAMES": "keygo-locksmith-staging.withered-cell-4235.workers.dev"',
    );
    expect(config).toContain('"NEXT_PUBLIC_SITE_URL": "https://keygolocksmith.com"');
    expect(config.match(/"name": "LEAD_SUBMISSIONS"/g)).toHaveLength(2);
    expect(config).not.toContain("TELEGRAM_BOT_TOKEN");
    expect(config).not.toContain("TELEGRAM_CHAT_ID");
  });
});
