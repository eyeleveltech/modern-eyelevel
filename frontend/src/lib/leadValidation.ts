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

export const SERVICE_NEED_OPTIONS: Record<string, readonly string[]> = {
  "web-development": [
    "Shopify store",
    "Next.js or React website",
    "WordPress website",
    "Redesign of my current site",
    "Not sure yet",
  ],
  "app-development": [
    "Android app",
    "iOS app",
    "Both",
    "App for my website or Shopify store",
    "Not sure yet",
  ],
  "game-development": [
    "Mobile game",
    "Browser (HTML5) game",
    "Branded game for a campaign",
    "Game art or porting",
    "Not sure yet",
  ],
};

export function createServiceLeadSchema(options: {
  requireBudget?: boolean;
}) {
  const requireBudget = Boolean(options.requireBudget);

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
        .min(1, "Company name is required")
        .max(120, "Company name must be 120 characters or fewer"),
      budgetRange: z
        .string()
        .trim()
        .max(120, "Budget selection is too long")
        .optional()
        .default(""),
      needSelection: z
        .string()
        .trim()
        .max(120, "Selection is too long")
        .optional()
        .default(""),
      message: z
        .string()
        .trim()
        .min(10, "Please share at least 10 characters about your project")
        .max(1500, "Message must be 1500 characters or fewer"),
      serviceSlug: z.string().trim().min(1).max(120),
      leadSource: z.string().trim().min(1).max(120),
      budgetOptional: z.boolean().default(true),
      campaignMode: z.boolean().default(false),
      eventId: z.string().trim().max(100).optional().default(""),
      honeypot: z.string().max(255).optional().default(""),
      formLoadedAt: z.number().optional(),
    })
    .merge(attributionSchema)
    .superRefine((data, ctx) => {
      if (requireBudget && !data.budgetOptional && !data.budgetRange.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["budgetRange"],
          message: "Please select a budget range",
        });
      }

      if (data.needSelection.trim()) {
        const allowedOptions = SERVICE_NEED_OPTIONS[data.serviceSlug];
        if (allowedOptions && !allowedOptions.includes(data.needSelection.trim())) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["needSelection"],
            message: "Please select a valid option",
          });
        }
      }
    });
}

export const serverServiceLeadSchema = createServiceLeadSchema({
  requireBudget: false,
});

export type ServiceLeadPayload = z.infer<typeof serverServiceLeadSchema>;
