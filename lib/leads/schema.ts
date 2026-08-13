import { z } from "zod";

export const leadServiceTypes = ["car", "home", "business", "other"] as const;

const attributionValue = z
  .string()
  .trim()
  .max(100)
  .regex(/^[\p{L}\p{N} ._~+\-]*$/u);

export const leadAttributionSchema = z
  .object({
    landingPagePath: z
      .string()
      .trim()
      .max(200)
      .regex(/^\/[\p{L}\p{N}\-._~!$&'()*+,;=:@%/]*$/u)
      .optional(),
    utmSource: attributionValue.optional(),
    utmMedium: attributionValue.optional(),
    utmCampaign: attributionValue.optional(),
    utmContent: attributionValue.optional(),
    utmTerm: attributionValue.optional(),
    referrerHost: z
      .string()
      .trim()
      .toLowerCase()
      .max(253)
      .regex(/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/)
      .optional(),
  })
  .strict();

export const leadPayloadSchema = z
  .object({
    service: z.enum(leadServiceTypes),
    name: z.string().trim().min(2).max(80),
    phone: z
      .string()
      .trim()
      .min(7)
      .max(30)
      .regex(/^[+()\-\.\s\d]+$/)
      .refine((value) => value.replace(/\D/g, "").length >= 7, "Phone number is too short"),
    message: z.string().trim().max(1000).default(""),
    company: z.string().max(120).default(""),
    submittedAt: z.number().int().positive(),
    submissionId: z.string().uuid(),
    turnstileToken: z.string().trim().min(1).max(2048),
    attribution: leadAttributionSchema.default({}),
  })
  .strict();

export type LeadPayload = z.infer<typeof leadPayloadSchema>;

export interface NormalizedLead {
  readonly service: (typeof leadServiceTypes)[number];
  readonly name: string;
  readonly phone: string;
  readonly message: string;
}

export type LeadAttribution = z.infer<typeof leadAttributionSchema>;

export interface ValidatedLead extends NormalizedLead {
  readonly submissionId: string;
  readonly leadId: string;
  readonly submittedAt: number;
  readonly attribution: LeadAttribution;
}

export type DeliveredLead = ValidatedLead;

function stableLeadId(submissionId: string): string {
  return `KG-${submissionId.replaceAll("-", "").slice(0, 12).toUpperCase()}`;
}

export function normalizeLead(payload: LeadPayload): ValidatedLead {
  return {
    service: payload.service,
    name: payload.name.replace(/\s+/g, " "),
    phone: payload.phone.replace(/\s+/g, " "),
    message: payload.message,
    submissionId: payload.submissionId,
    leadId: stableLeadId(payload.submissionId),
    submittedAt: payload.submittedAt,
    attribution: payload.attribution,
  };
}

export function looksHuman(payload: LeadPayload, now = Date.now()): boolean {
  const elapsed = now - payload.submittedAt;
  return payload.company.length === 0 && elapsed >= 2_000 && elapsed <= 86_400_000;
}
