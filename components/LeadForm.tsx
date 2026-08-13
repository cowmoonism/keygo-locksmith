"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { business } from "@/content/business";
import { TurnstileWidget, type TurnstileWidgetHandle } from "@/components/TurnstileWidget";
import { captureLeadAttribution } from "@/lib/leads/attribution";

type SubmissionState =
  | { readonly kind: "idle" }
  | { readonly kind: "pending" }
  | { readonly kind: "success"; readonly message: string }
  | { readonly kind: "error"; readonly message: string };

export function LeadForm() {
  const [state, setState] = useState<SubmissionState>({ kind: "idle" });
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [submissionId, setSubmissionId] = useState(() => crypto.randomUUID());
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!turnstileSiteKey) {
      setState({ kind: "error", message: "Online requests are not configured yet. Please call us instead." });
      return;
    }
    if (!turnstileToken) {
      setState({ kind: "error", message: "Complete the security check before sending." });
      return;
    }

    const data = new FormData(form);
    const attribution = captureLeadAttribution(window.location.href, document.referrer);
    setState({ kind: "pending" });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        credentials: "same-origin",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          service: data.get("service"),
          name: data.get("name"),
          phone: data.get("phone"),
          message: data.get("message"),
          company: data.get("company"),
          submittedAt: startedAt,
          submissionId,
          turnstileToken,
          attribution,
        }),
      });
      let result: { ok?: boolean; message?: string } = {};
      try {
        result = (await response.json()) as { ok?: boolean; message?: string };
      } catch {
        // The customer-facing fallback below is safe even when an upstream response is not JSON.
      }
      if (!response.ok || !result.ok)
        throw new Error(result.message ?? "We could not confirm delivery. Please call us instead.");

      setState({ kind: "success", message: result.message ?? "Your request was delivered." });
      form.reset();
      setStartedAt(Date.now());
      setSubmissionId(crypto.randomUUID());
    } catch (error) {
      setState({
        kind: "error",
        message: error instanceof Error ? error.message : "We could not confirm delivery. Please call us instead.",
      });
    } finally {
      turnstileRef.current?.reset();
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-group">
        <label htmlFor="lead-service">Service Type *</label>
        <select id="lead-service" name="service" required defaultValue="">
          <option value="" disabled>
            Select service type
          </option>
          <option value="car">Vehicle</option>
          <option value="home">Home</option>
          <option value="business">Business</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="lead-name">Name *</label>
        <input
          id="lead-name"
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          placeholder="John Doe"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="lead-phone">Phone *</label>
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          minLength={7}
          maxLength={30}
          pattern="[+()\-\. 0-9]{7,30}"
          placeholder="(123) 456-7890"
          aria-describedby="lead-phone-help"
          required
        />
        <p id="lead-phone-help" className="field-help">
          A number where the technician can reach you.
        </p>
      </div>
      <div className="form-group">
        <label htmlFor="lead-message">Message</label>
        <textarea id="lead-message" name="message" rows={5} maxLength={1000} placeholder="Tell us what happened..." />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="lead-company">Company website</label>
        <input id="lead-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <TurnstileWidget ref={turnstileRef} siteKey={turnstileSiteKey} onToken={setTurnstileToken} />
      <button className="btn btn-primary btn-submit" type="submit" disabled={state.kind === "pending"}>
        {state.kind === "pending" ? "Sending…" : "Request service"}
      </button>
      <p className="form-note">
        By submitting, you agree to the <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
        <Link href="/terms-of-use">Terms of Use</Link>. For immediate help, call{" "}
        <a href={business.phone.href}>{business.phone.display}</a>.
      </p>
      <div
        className={`form-status ${state.kind}`}
        aria-live="polite"
        role={state.kind === "error" ? "alert" : "status"}
      >
        {state.kind === "success" || state.kind === "error" ? state.message : null}
      </div>
    </form>
  );
}
