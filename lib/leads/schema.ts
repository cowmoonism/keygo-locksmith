import { z } from "zod";

export const leadServiceTypes = ["car", "home", "business", "other"] as const;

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
  })
  .strict();

export type LeadPayload = z.infer<typeof leadPayloadSchema>;

export interface NormalizedLead {
  readonly service: (typeof leadServiceTypes)[number];
  readonly name: string;
  readonly phone: string;
  readonly message: string;
}

export function normalizeLead(payload: LeadPayload): NormalizedLead {
  return {
    service: payload.service,
    name: payload.name.replace(/\s+/g, " "),
    phone: payload.phone.replace(/\s+/g, " "),
    message: payload.message,
  };
}

export function looksHuman(payload: LeadPayload, now = Date.now()): boolean {
  const elapsed = now - payload.submittedAt;
  return payload.company.length === 0 && elapsed >= 2_000 && elapsed <= 86_400_000;
}
