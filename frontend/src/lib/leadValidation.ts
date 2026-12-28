import { z } from "zod";

export const ATTRIBUTION_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "landingPageUrl",
] as const;

export const attributionSchema = z.object({
  utm_source: z.string().max(255).optional().default(""),
  utm_medium: z.string().max(255).optional().default(""),
  utm_campaign: z.string().max(255).optional().default(""),
  utm_content: z.string().max(255).optional().default(""),
  utm_term: z.string().max(255).optional().default(""),
  gclid: z.string().max(255).optional().default(""),
  fbclid: z.string().max(255).optional().default(""),
  landingPageUrl: z.string().max(2000).optional().default(""),
});

export type LeadAttributionData = z.infer<typeof attributionSchema>;

/** Answers to a page's own questions, such as "Budget range". */
const leadDetailsSchema = z
  .array(
    z.object({
      label: z.string().trim().min(1).max(80),
      value: z
        .string()
        .trim()
        .max(300, "Please keep this to 300 characters or fewer"),
    }),
  )
  .max(8)
  .default([]);

/**
 * Forms ask for different things, so each one says what it requires. The
 * server accepts any of them.
 */
export function createServiceLeadSchema({
  requireCompany = false,
  requireMessage = false,
} = {}) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name must be 100 characters or fewer"),
      phone: z
        .string()
        .trim()
        .min(6, "Enter a valid phone number")
        .max(25, "Phone number must be 25 characters or fewer"),
      email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Enter a valid email address")
        .max(255, "Email must be 255 characters or fewer"),
      company: z
        .string()
        .trim()
        .min(requireCompany ? 1 : 0, "Company name is required")
        .max(120, "Company name must be 120 characters or fewer"),
      details: leadDetailsSchema,
      message: z
        .string()
        .trim()
        .min(requireMessage ? 10 : 0, "Please share at least 10 characters about your project")
        .max(1500, "Message must be 1500 characters or fewer"),
      serviceSlug: z.string().trim().min(1).max(120),
      leadSource: z.string().trim().min(1).max(120),
      campaignMode: z.boolean().default(false),
      eventId: z.string().trim().max(100).optional().default(""),
      honeypot: z.string().max(255).optional().default(""),
      formLoadedAt: z.number().optional(),
    })
    .merge(attributionSchema);
}

export const serverServiceLeadSchema = createServiceLeadSchema();

/** The Contact page form. Keep the limits the same as contactLeadSchema in backend/src/lib/leadSchemas.ts. */
export const serverContactLeadSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(100),
    company: z.string().trim().min(1, "Company is required").max(100),
    phone: z.string().trim().min(6, "Enter a valid phone number").max(25),
    isWhatsApp: z.boolean().optional().default(false),
    email: z.string().trim().email("Enter a valid email address").max(254),
    service: z.string().trim().min(1, "Choose what you need").max(120),
    budgetRange: z.string().trim().max(100).optional().default(""),
    message: z.string().trim().min(20, "Message must be at least 20 characters").max(1000),
    eventId: z.string().trim().max(100).optional().default(""),
    honeypot: z.string().max(255).optional().default(""),
    formLoadedAt: z.number().optional(),
  })
  .merge(attributionSchema);

export type ServiceLeadPayload = z.infer<typeof serverServiceLeadSchema>;
