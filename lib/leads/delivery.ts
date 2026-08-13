import { legacyGoogleForm } from "./legacy-google-form";
import type { ValidatedLead } from "./schema";

export interface LeadDeliveryEnvironment {
  readonly LEAD_PROVIDER?: "disabled" | "google_forms" | "webhook";
  readonly GOOGLE_FORM_ID?: string;
  readonly GOOGLE_FORM_SERVICE_ENTRY?: string;
  readonly GOOGLE_FORM_NAME_ENTRY?: string;
  readonly GOOGLE_FORM_PHONE_ENTRY?: string;
  readonly GOOGLE_FORM_MESSAGE_ENTRY?: string;
  readonly GOOGLE_FORM_SUBMISSION_ID_ENTRY?: string;
  readonly LEAD_WEBHOOK_URL?: string;
  readonly LEAD_WEBHOOK_TOKEN?: string;
}

export type DeliveryResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: "disabled" | "misconfigured" | "upstream" };

export interface LeadDeliveryProvider {
  deliver(lead: ValidatedLead): Promise<DeliveryResult>;
}

export async function deliverLead(
  lead: ValidatedLead,
  env: LeadDeliveryEnvironment,
  fetcher: typeof fetch = fetch,
): Promise<DeliveryResult> {
  if (!env.LEAD_PROVIDER || env.LEAD_PROVIDER === "disabled") return { ok: false, reason: "disabled" };

  if (env.LEAD_PROVIDER === "google_forms") {
    const formId = env.GOOGLE_FORM_ID || legacyGoogleForm.formId;
    const serviceEntry = env.GOOGLE_FORM_SERVICE_ENTRY || legacyGoogleForm.serviceEntry;
    const nameEntry = env.GOOGLE_FORM_NAME_ENTRY || legacyGoogleForm.nameEntry;
    const phoneEntry = env.GOOGLE_FORM_PHONE_ENTRY || legacyGoogleForm.phoneEntry;
    const messageEntry = env.GOOGLE_FORM_MESSAGE_ENTRY || legacyGoogleForm.messageEntry;
    if (!formId || !serviceEntry || !nameEntry || !phoneEntry || !messageEntry)
      return { ok: false, reason: "misconfigured" };
    const body = new URLSearchParams({
      [serviceEntry]: lead.service,
      [nameEntry]: lead.name,
      [phoneEntry]: lead.phone,
      [messageEntry]: lead.message,
      ...(env.GOOGLE_FORM_SUBMISSION_ID_ENTRY ? { [env.GOOGLE_FORM_SUBMISSION_ID_ENTRY]: lead.submissionId } : {}),
    });

    try {
      const response = await fetcher(`https://docs.google.com/forms/d/e/${encodeURIComponent(formId)}/formResponse`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body,
        redirect: "follow",
        signal: AbortSignal.timeout(8_000),
      });
      return response.ok ? { ok: true } : { ok: false, reason: "upstream" };
    } catch {
      return { ok: false, reason: "upstream" };
    }
  }

  if (!env.LEAD_WEBHOOK_URL) return { ok: false, reason: "misconfigured" };

  let webhookUrl: URL;
  try {
    webhookUrl = new URL(env.LEAD_WEBHOOK_URL);
  } catch {
    return { ok: false, reason: "misconfigured" };
  }
  if (webhookUrl.protocol !== "https:" && webhookUrl.hostname !== "localhost")
    return { ok: false, reason: "misconfigured" };

  try {
    const response = await fetcher(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": lead.submissionId,
        ...(env.LEAD_WEBHOOK_TOKEN ? { Authorization: `Bearer ${env.LEAD_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify({ ...lead, source: "keygolocksmith.com", receivedAt: new Date().toISOString() }),
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });
    return response.ok ? { ok: true } : { ok: false, reason: "upstream" };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}
