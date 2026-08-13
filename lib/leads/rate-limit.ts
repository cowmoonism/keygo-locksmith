export interface RateLimitStore {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface RateLimitOptions {
  readonly store: RateLimitStore;
  readonly identity: string;
  readonly salt: string;
  readonly now?: number;
  readonly limit?: number;
  readonly windowSeconds?: number;
}

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

async function digest(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function consumeRateLimit({
  store,
  identity,
  salt,
  now = Date.now(),
  limit = 5,
  windowSeconds = 15 * 60,
}: RateLimitOptions): Promise<RateLimitResult> {
  const epochSeconds = Math.floor(now / 1000);
  const bucket = Math.floor(epochSeconds / windowSeconds);
  const key = `lead:${await digest(`${salt}:${identity}:${bucket}`)}`;
  const current = Number.parseInt((await store.get(key)) ?? "0", 10) || 0;
  const next = current + 1;
  const retryAfterSeconds = windowSeconds - (epochSeconds % windowSeconds);

  if (next <= limit) {
    await store.put(key, String(next), { expirationTtl: windowSeconds + 60 });
  }

  return {
    allowed: next <= limit,
    remaining: Math.max(0, limit - next),
    retryAfterSeconds,
  };
}
