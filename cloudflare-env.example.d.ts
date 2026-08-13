interface CloudflareEnv {
  RATE_LIMIT?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
  LEAD_SUBMISSIONS?: {
    idFromName(name: string): unknown;
    get(id: unknown): {
      fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
    };
  };
  NEXTJS_ENV: string;
  NEXT_PUBLIC_SITE_ENV: "development" | "staging" | "production";
  NEXT_PUBLIC_SITE_URL: string;
  ALLOWED_ORIGINS?: string;
  LEAD_PROVIDER: "disabled" | "google_forms" | "webhook";
  GOOGLE_FORM_ID?: string;
  GOOGLE_FORM_SERVICE_ENTRY?: string;
  GOOGLE_FORM_NAME_ENTRY?: string;
  GOOGLE_FORM_PHONE_ENTRY?: string;
  GOOGLE_FORM_MESSAGE_ENTRY?: string;
  GOOGLE_FORM_SUBMISSION_ID_ENTRY?: string;
  LEAD_WEBHOOK_URL?: string;
  LEAD_WEBHOOK_TOKEN?: string;
  RATE_LIMIT_SALT?: string;
  NEXT_PUBLIC_TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_EXPECTED_HOSTNAMES?: string;
  TELEGRAM_NOTIFICATIONS_ENABLED?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  TELEGRAM_MESSAGE_THREAD_ID?: string;
  TELEGRAM_API_TIMEOUT_MS?: string;
}
