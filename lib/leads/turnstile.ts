export interface TurnstileEnvironment {
  readonly TURNSTILE_SECRET_KEY?: string;
  readonly TURNSTILE_EXPECTED_HOSTNAMES?: string;
  readonly NEXT_PUBLIC_SITE_URL?: string;
  readonly ALLOWED_ORIGINS?: string;
}

interface TurnstileResponse {
  readonly success?: boolean;
  readonly hostname?: string;
  readonly action?: string;
  readonly "error-codes"?: readonly string[];
}

export type TurnstileResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: "misconfigured" | "rejected" | "upstream" };

function expectedHostnames(env: TurnstileEnvironment): Set<string> {
  const configured = [env.TURNSTILE_EXPECTED_HOSTNAMES, env.NEXT_PUBLIC_SITE_URL, env.ALLOWED_ORIGINS]
    .flatMap((value) => value?.split(",") ?? [])
    .map((value) => value.trim())
    .filter(Boolean)
    .flatMap((value) => {
      try {
        return [new URL(value.includes("://") ? value : `https://${value}`).hostname.toLowerCase()];
      } catch {
        return [];
      }
    });
  return new Set(configured);
}

export async function verifyTurnstile(
  options: {
    readonly token: string;
    readonly remoteIp?: string;
    readonly idempotencyKey: string;
    readonly env: TurnstileEnvironment;
  },
  fetcher: typeof fetch = fetch,
): Promise<TurnstileResult> {
  const secret = options.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: false, reason: "misconfigured" };
  if (!options.token.trim()) return { ok: false, reason: "rejected" };

  const hosts = expectedHostnames(options.env);
  if (hosts.size === 0) return { ok: false, reason: "misconfigured" };

  const body = new URLSearchParams({
    secret,
    response: options.token,
    idempotency_key: options.idempotencyKey,
    ...(options.remoteIp && options.remoteIp !== "unknown" ? { remoteip: options.remoteIp } : {}),
  });

  try {
    const response = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body,
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return { ok: false, reason: "upstream" };

    const result = (await response.json()) as TurnstileResponse;
    if (!result.success) return { ok: false, reason: "rejected" };
    if (result.action !== "keygo_lead") return { ok: false, reason: "rejected" };
    if (!result.hostname || !hosts.has(result.hostname.toLowerCase())) return { ok: false, reason: "rejected" };
    return { ok: true };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}
