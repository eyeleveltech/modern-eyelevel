import crypto from "node:crypto";
import { z } from "zod";
import { LeadSourceType } from "@prisma/client";

export const attributionInputSchema = z.object({
  utm_source: z.string().trim().max(255).optional().default(""),
  utm_medium: z.string().trim().max(255).optional().default(""),
  utm_campaign: z.string().trim().max(255).optional().default(""),
  utm_content: z.string().trim().max(255).optional().default(""),
  utm_term: z.string().trim().max(255).optional().default(""),
  gclid: z.string().trim().max(255).optional().default(""),
  fbclid: z.string().trim().max(255).optional().default(""),
  landingPageUrl: z.string().trim().max(2000).optional().default(""),
});

export type AttributionInput = z.infer<typeof attributionInputSchema>;

const antiBotFields = {
  honeypot: z.string().max(255).optional().default(""),
  formLoadedAt: z.number().optional(),
  eventId: z.string().trim().max(100).optional().default(""),
};

export const contactLeadSchema = z
  .object({
    sourceType: z.literal(LeadSourceType.CONTACT),
    name: z.string().trim().min(1, "Name is required").max(100),
    company: z.string().trim().min(1, "Company is required").max(100),
    phone: z.string().trim().min(6, "Enter a valid phone number").max(25),
    isWhatsApp: z.boolean().optional().default(false),
    email: z.string().trim().email("Enter a valid email address").max(254),
    service: z.string().trim().min(1, "Choose what you need").max(120),
    budgetRange: z.string().trim().max(100).optional().default(""),
    message: z
      .string()
      .trim()
      .min(20, "Message must be at least 20 characters")
      .max(1000),
    ...antiBotFields,
  })
  .merge(attributionInputSchema);

const serviceDetailItemSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().max(300),
});

export const serviceOrCaseStudyLeadSchema = z
  .object({
    sourceType: z.enum([LeadSourceType.SERVICE, LeadSourceType.CASE_STUDY]),
    name: z.string().trim().min(1, "Name is required").max(100),
    phone: z.string().trim().min(6, "Enter a valid phone number").max(25),
    email: z.string().trim().email("Enter a valid email address").max(255),
    company: z.string().trim().max(120).optional().default(""),
    details: z.array(serviceDetailItemSchema).max(8).optional().default([]),
    message: z.string().trim().max(1500).optional().default(""),
    serviceSlug: z.string().trim().min(1).max(120),
    leadSource: z.string().trim().min(1).max(120),
    campaignMode: z.boolean().optional().default(false),
    ...antiBotFields,
  })
  .merge(attributionInputSchema);

export const chatLeadSchema = z
  .object({
    sourceType: z.literal(LeadSourceType.CHAT),
    name: z.string().trim().min(1, "Name is required").max(120),
    phone: z.string().trim().max(40).optional().default(""),
    email: z.string().trim().max(200).optional().default(""),
    company: z.string().trim().max(200).optional().default(""),
    service: z.string().trim().max(200).optional().default(""),
    need: z.string().trim().min(1, "Need is required").max(1000),
    ...antiBotFields,
  })
  .merge(attributionInputSchema);

export const freeWebsitesLeadSchema = z
  .object({
    sourceType: z.literal(LeadSourceType.CAMPAIGN_FREE_WEBSITES),
    name: z.string().trim().min(1, "Name is required").max(100),
    startup: z.string().trim().min(1, "Startup name is required").max(100),
    postLink: z
      .string()
      .trim()
      .min(1, "Post link is required")
      .url("Paste the full link to your post")
      .max(1000),
    need: z.string().trim().min(1, "Tell us in one line").max(280),
    ...antiBotFields,
  })
  .merge(attributionInputSchema);

export const freeWeddingFilmLeadSchema = z
  .object({
    sourceType: z.literal(LeadSourceType.CAMPAIGN_FREE_WEDDING_FILM),
    details: z.record(z.string().max(100), z.string().max(4000)),
    ...antiBotFields,
  })
  .merge(attributionInputSchema);

export const publicLeadRequestSchema = z
  .discriminatedUnion("sourceType", [
    contactLeadSchema,
    serviceOrCaseStudyLeadSchema,
    chatLeadSchema,
    freeWebsitesLeadSchema,
    freeWeddingFilmLeadSchema,
  ])
  .superRefine((data, ctx) => {
    if (data.sourceType === LeadSourceType.CHAT) {
      const hasPhone = data.phone.replace(/\D/g, "").length >= 7;
      const hasEmail = /^\S+@\S+\.\S+$/.test(data.email);
      if (!hasPhone && !hasEmail) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "A valid phone number or email address is required.",
        });
      }
    }
  });

export type PublicLeadRequest = z.infer<typeof publicLeadRequestSchema>;

export const publicBookingRequestSchema = z
  .object({
    title: z.string().trim().min(1).max(160).default("Project Discussion"),
    description: z.string().trim().max(2000).optional().default(""),
    startTime: z
      .string()
      .trim()
      .refine((v) => !Number.isNaN(Date.parse(v)), "Invalid start time"),
    endTime: z
      .string()
      .trim()
      .refine((v) => !Number.isNaN(Date.parse(v)), "Invalid end time"),
    name: z.string().trim().min(1, "Name is required").max(120),
    email: z.string().trim().email("Enter a valid email address").max(254),
    phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
    company: z.string().trim().max(120).optional().default(""),
    goal: z.string().trim().max(1500).optional().default(""),
    ...antiBotFields,
  })
  .merge(attributionInputSchema)
  .refine(
    (b) => new Date(b.endTime).getTime() > new Date(b.startTime).getTime(),
    { message: "End time must be after start time." },
  );

export type PublicBookingRequest = z.infer<typeof publicBookingRequestSchema>;

export function generateReferenceCode(prefix: "LEAD" | "BOOK"): string {
  const year = new Date().getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${suffix}`;
}

export function cleanOptional(value: string | undefined | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function pickAttributionColumns(input: AttributionInput) {
  return {
    utmSource: cleanOptional(input.utm_source),
    utmMedium: cleanOptional(input.utm_medium),
    utmCampaign: cleanOptional(input.utm_campaign),
    utmContent: cleanOptional(input.utm_content),
    utmTerm: cleanOptional(input.utm_term),
    gclid: cleanOptional(input.gclid),
    fbclid: cleanOptional(input.fbclid),
    landingPageUrl: cleanOptional(input.landingPageUrl),
  };
}

/**
 * Neutralize CSV formula injection (=, +, -, @, tab, CR) and quote per RFC 4180.
 */
export function csvCell(value: unknown): string {
  let str = "";
  if (value === null || value === undefined) {
    str = "";
  } else if (value instanceof Date) {
    str = value.toISOString();
  } else if (typeof value === "object") {
    str = JSON.stringify(value);
  } else {
    str = String(value);
  }

  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }

  return `"${str.replace(/"/g, '""')}"`;
}

export function buildLegacyLeadPayload(
  input: PublicLeadRequest,
  meta: { leadId: string; referenceCode: string; submittedAt: string },
): Record<string, unknown> {
  switch (input.sourceType) {
    case LeadSourceType.CONTACT:
      return {
        leadId: meta.leadId,
        referenceCode: meta.referenceCode,
        name: input.name,
        company: input.company,
        phone: input.phone,
        isWhatsApp: input.isWhatsApp,
        email: input.email,
        service: input.service,
        budgetRange: input.budgetRange || undefined,
        message: input.message,
      };

    case LeadSourceType.SERVICE:
    case LeadSourceType.CASE_STUDY:
      return {
        leadId: meta.leadId,
        referenceCode: meta.referenceCode,
        submittedAt: meta.submittedAt,
        name: input.name,
        phone: input.phone,
        email: input.email,
        company: input.company || null,
        details: input.details.filter((d) => d.value.trim().length > 0),
        message: input.message || null,
        serviceSlug: input.serviceSlug,
        leadSource: input.leadSource,
        campaignMode: input.campaignMode,
        attribution: {
          utm_source: input.utm_source,
          utm_medium: input.utm_medium,
          utm_campaign: input.utm_campaign,
          utm_content: input.utm_content,
          utm_term: input.utm_term,
          gclid: input.gclid,
          fbclid: input.fbclid,
          landingPageUrl: input.landingPageUrl,
        },
      };

    case LeadSourceType.CHAT:
      return {
        leadId: meta.leadId,
        referenceCode: meta.referenceCode,
        name: input.name,
        phone: input.phone || undefined,
        email: input.email || undefined,
        company: input.company || undefined,
        service: input.service || undefined,
        need: input.need,
      };

    case LeadSourceType.CAMPAIGN_FREE_WEBSITES:
      return {
        leadId: meta.leadId,
        referenceCode: meta.referenceCode,
        name: input.name,
        startup: input.startup,
        postLink: input.postLink,
        need: input.need,
        campaign: "3-websites-free",
      };

    case LeadSourceType.CAMPAIGN_FREE_WEDDING_FILM:
      return {
        ...input.details,
        leadId: meta.leadId,
        referenceCode: meta.referenceCode,
        terms_agreed: "on",
        campaign: "ai-wedding-film",
      };
  }
}
