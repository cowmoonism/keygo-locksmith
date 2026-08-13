"use client";

import Script from "next/script";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

interface TurnstileApi {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "light";
      size: "compact" | "flexible";
      callback(token: string): void;
      "expired-callback"(): void;
      "error-callback"(): void;
    },
  ): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileWidgetHandle {
  reset(): void;
}

interface TurnstileWidgetProps {
  readonly siteKey: string;
  readonly onToken: (token: string) => void;
}

export const TurnstileWidget = forwardRef<TurnstileWidgetHandle, TurnstileWidgetProps>(function TurnstileWidget(
  { siteKey, onToken },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);
  const [loadFailed, setLoadFailed] = useState(false);

  const renderWidget = useCallback(() => {
    if (!siteKey || widgetIdRef.current || !containerRef.current || !window.turnstile) return;
    const size = containerRef.current.clientWidth < 300 ? "compact" : "flexible";
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action: "keygo_lead",
      theme: "light",
      size,
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => {
        onToken("");
        setLoadFailed(true);
      },
    });
  }, [onToken, siteKey]);

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        onToken("");
        if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
      },
    }),
    [onToken],
  );

  useEffect(() => {
    renderWidget();
    return () => {
      if (widgetIdRef.current) window.turnstile?.remove(widgetIdRef.current);
      widgetIdRef.current = undefined;
    };
  }, [renderWidget]);

  if (!siteKey) {
    return (
      <p className="field-error" id="turnstile-help">
        Online requests are not configured yet. Please call instead.
      </p>
    );
  }

  return (
    <div className="turnstile-field" aria-describedby="turnstile-help">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
        onError={() => setLoadFailed(true)}
      />
      <div ref={containerRef} />
      <p className={loadFailed ? "field-error" : "field-help"} id="turnstile-help">
        {loadFailed
          ? "The security check could not load. Please call or try again."
          : "Security check required before sending."}
      </p>
    </div>
  );
});
