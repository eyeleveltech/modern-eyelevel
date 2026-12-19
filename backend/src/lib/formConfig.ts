import { z } from "zod";

export const STANDARD_FORM_FIELD_KEYS = [
  "resume",
  "firstName",
  "lastName",
  "email",
  "phone",
  "address",
  "education",
  "experience",
  "isFresher",
  "currentSalary",
  "expectedSalary",
  "currentJobTitle",
  "noticePeriod",
  "socialLinks",
  "referral",
] as const;

export type StandardFormFieldKey = (typeof STANDARD_FORM_FIELD_KEYS)[number];

export const CUSTOM_FIELD_TYPES = [
  "text",
  "textarea",
  "number",
  "email",
  "phone",
  "url",
  "select",
  "checkbox",
  "date",
] as const;

export type CustomFieldType = (typeof CUSTOM_FIELD_TYPES)[number];

const EMPLOYMENT_ONLY_KEYS = new Set<StandardFormFieldKey>([
  "experience",
  "currentSalary",
  "expectedSalary",
  "currentJobTitle",
  "noticePeriod",
]);

const UNSAFE_LABEL_REGEX = /<\s*\/?\s*(?:script|style|iframe|object|embed)\b|javascript:/i;

const safeText = (maxLen: number, minLen = 0) =>
  z
    .string()
    .trim()
    .min(minLen)
    .max(maxLen)
    .refine((val) => !UNSAFE_LABEL_REGEX.test(val), {
      message: "HTML scripts or unsafe protocols are not allowed",
    });

export const standardFieldConfigSchema = z.object({
  key: z.enum(STANDARD_FORM_FIELD_KEYS),
  label: safeText(120, 1),
  visible: z.boolean().default(true),
  required: z.boolean().default(false),
  order: z.number().int().min(0).max(500),
  placeholder: safeText(160).optional(),
});

export const customFieldConfigSchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(1)
      .max(64)
      .regex(/^[a-zA-Z0-9_-]+$/, "Custom field ID may only contain letters, numbers, _ and -"),
    label: safeText(160, 1),
    type: z.enum(CUSTOM_FIELD_TYPES),
    placeholder: safeText(160).optional(),
    options: z.array(safeText(120, 1)).max(50).optional(),
    visible: z.boolean().default(true),
    required: z.boolean().default(false),
    order: z.number().int().min(0).max(500),
  })
  .superRefine((field, ctx) => {
    if (field.type === "select" && (!field.options || field.options.length === 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["options"],
        message: "Select fields must include at least one option",
      });
    }
  });

export const applicationFormConfigSchema = z
  .object({
    version: z.number().int().positive().default(1),
    fields: z.array(standardFieldConfigSchema).max(STANDARD_FORM_FIELD_KEYS.length),
    customFields: z.array(customFieldConfigSchema).max(30).default([]),
  })
  .superRefine((config, ctx) => {
    const seenKeys = new Set<string>();
    for (const f of config.fields) {
      if (seenKeys.has(f.key)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate standard field key: ${f.key}`,
        });
      }
      seenKeys.add(f.key);
    }

    const seenIds = new Set<string>();
    for (const cf of config.customFields) {
      if (seenIds.has(cf.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate custom field ID: ${cf.id}`,
        });
      }
      seenIds.add(cf.id);
    }
  });

export type ApplicationFormConfig = z.infer<typeof applicationFormConfigSchema>;
export type StandardFieldConfig = z.infer<typeof standardFieldConfigSchema>;
export type CustomFieldConfig = z.infer<typeof customFieldConfigSchema>;

/**
 * Default form configuration matching ApplyClient.tsx fields.
 * Every field defaults to `required: false` per R1 policy.
 */
export function getDefaultApplicationFormConfig(): ApplicationFormConfig {
  return {
    version: 1,
    fields: [
      { key: "resume", label: "Resume", visible: true, required: false, order: 1 },
      { key: "firstName", label: "First Name", visible: true, required: false, order: 2, placeholder: "Enter your first name" },
      { key: "lastName", label: "Last Name", visible: true, required: false, order: 3, placeholder: "Enter your last name" },
      { key: "email", label: "Email", visible: true, required: false, order: 4, placeholder: "Enter your email" },
      { key: "phone", label: "Mobile (+91)", visible: true, required: false, order: 5, placeholder: "Enter 10-digit mobile number" },
      { key: "address", label: "Address", visible: true, required: false, order: 6 },
      { key: "isFresher", label: "I'm a fresher", visible: true, required: false, order: 7 },
      { key: "currentSalary", label: "Current Salary (LPA)", visible: true, required: false, order: 8, placeholder: "e.g., 8 LPA" },
      { key: "currentJobTitle", label: "Current Job Title", visible: true, required: false, order: 9, placeholder: "Enter your current job title" },
      { key: "expectedSalary", label: "Expected Salary (LPA)", visible: true, required: false, order: 10, placeholder: "e.g., 12 LPA" },
      { key: "noticePeriod", label: "Notice Period", visible: true, required: false, order: 11, placeholder: "e.g., Immediate, 15 days, 30 days" },
      { key: "education", label: "Educational Details", visible: true, required: false, order: 12 },
      { key: "experience", label: "Experience Details", visible: true, required: false, order: 13 },
      { key: "referral", label: "Employment Details (IJP/Referral)", visible: true, required: false, order: 14 },
      { key: "socialLinks", label: "Social & Portfolio Links", visible: true, required: false, order: 15 },
    ],
    customFields: [],
  };
}

export function resolveEffectiveFormConfig(raw: unknown): ApplicationFormConfig {
  const parsed = applicationFormConfigSchema.safeParse(raw);
  if (parsed.success) {
    return parsed.data;
  }
  return getDefaultApplicationFormConfig();
}

export function getPublicFormConfig(raw: unknown): ApplicationFormConfig {
  const config = resolveEffectiveFormConfig(raw);
  return {
    version: config.version,
    fields: [...config.fields]
      .filter((f) => f.visible)
      .sort((a, b) => a.order - b.order),
    customFields: [...config.customFields]
      .filter((cf) => cf.visible)
      .sort((a, b) => a.order - b.order),
  };
}

const addressSchema = z
  .object({
    street: z.string().trim().max(200).optional(),
    city: z.string().trim().max(100).optional(),
    state: z.string().trim().max(100).optional(),
    zipCode: z.string().trim().max(20).optional(),
    country: z.string().trim().max(100).optional(),
  })
  .strict();

const educationRowSchema = z
  .object({
    degree: z.string().trim().max(160).optional(),
    institution: z.string().trim().max(200).optional(),
    year: z.string().trim().max(32).optional(),
  })
  .strict();

const experienceRowSchema = z
  .object({
    company: z.string().trim().max(160).optional(),
    title: z.string().trim().max(160).optional(),
    duration: z.string().trim().max(100).optional(),
  })
  .strict();

const socialLinkRowSchema = z
  .object({
    platform: z.string().trim().max(64).optional(),
    label: z.string().trim().max(100).optional(),
    url: z.string().trim().max(500),
  })
  .strict();

const referralSchema = z
  .object({
    employeeName: z.string().trim().max(120).optional(),
    employeeCode: z.string().trim().max(64).optional(),
    employeeEmail: z.string().trim().max(160).optional(),
  })
  .strict();

export const applicationPayloadSchema = z
  .object({
    jobId: z.string().trim().min(1).max(64).optional(),
    isGeneralApplication: z.boolean().optional(),
    idempotencyKey: z.string().trim().min(8).max(128).optional(),
    honeypot: z.string().max(200).optional(),
    firstName: z.string().trim().max(120).optional(),
    lastName: z.string().trim().max(120).optional(),
    email: z.string().trim().max(200).optional(),
    phone: z.string().trim().max(32).optional(),
    address: addressSchema.optional(),
    // Also accept flat legacy ApplyClient address fields cleanly.
    street: z.string().trim().max(200).optional(),
    city: z.string().trim().max(100).optional(),
    state: z.string().trim().max(100).optional(),
    zipCode: z.string().trim().max(20).optional(),
    country: z.string().trim().max(100).optional(),
    isFresher: z.boolean().optional(),
    currentSalary: z.string().trim().max(64).optional(),
    expectedSalary: z.string().trim().max(64).optional(),
    currentJobTitle: z.string().trim().max(120).optional(),
    noticePeriod: z.string().trim().max(64).optional(),
    education: z.array(educationRowSchema).max(15).optional(),
    experience: z.array(experienceRowSchema).max(25).optional(),
    socialLinks: z.array(socialLinkRowSchema).max(20).optional(),
    linkedIn: z.string().trim().max(500).optional(),
    referral: referralSchema.optional(),
    employeeName: z.string().trim().max(120).optional(),
    employeeCode: z.string().trim().max(64).optional(),
    employeeEmail: z.string().trim().max(160).optional(),
    customAnswers: z
      .record(
        z.string().max(64),
        z.union([z.string().max(2000), z.number(), z.boolean(), z.null()]),
      )
      .optional(),
  })
  .strict();

export type RawApplicationPayload = z.infer<typeof applicationPayloadSchema>;

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidEmail(value: string): boolean {
  return z.string().email().safeParse(value).success;
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return /^\+?[0-9\s()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

function hasAnyValue(obj: Record<string, unknown> | undefined): boolean {
  if (!obj) return false;
  return Object.values(obj).some((v) =>
    typeof v === "string" ? v.trim().length > 0 : v !== undefined && v !== null,
  );
}

export interface NormalizedApplicationSubmission {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  address: Record<string, string> | null;
  isFresher: boolean | null;
  currentSalary: string | null;
  expectedSalary: string | null;
  currentJobTitle: string | null;
  noticePeriod: string | null;
  education: Array<{ degree?: string; institution?: string; year?: string }> | null;
  experience: Array<{ company?: string; title?: string; duration?: string }> | null;
  socialLinks: Array<{ platform?: string; label?: string; url: string }> | null;
  linkedIn: string | null;
  referral: Record<string, string> | null;
  customAnswers: Record<string, string | number | boolean> | null;
}

/**
 * Validates and normalizes an application payload against the authoritative
 * server-side form configuration. Hidden fields are never required.
 */
export function validateAndNormalizeApplication(params: {
  payload: RawApplicationPayload;
  config: ApplicationFormConfig;
  hasResumeFile: boolean;
}): { ok: true; data: NormalizedApplicationSubmission } | { ok: false; fieldErrors: Record<string, string> } {
  const { payload, config, hasResumeFile } = params;
  const fieldErrors: Record<string, string> = {};
  const fieldMap = new Map(config.fields.map((f) => [f.key, f]));

  const isVisible = (key: StandardFormFieldKey) =>
    fieldMap.get(key)?.visible ?? true;
  const isRequired = (key: StandardFormFieldKey) => {
    const def = fieldMap.get(key);
    if (!def || !def.visible || !def.required) return false;
    if (payload.isFresher === true && EMPLOYMENT_ONLY_KEYS.has(key)) {
      return false;
    }
    return true;
  };

  const mergedAddress: Record<string, string> = {};
  const street = payload.address?.street ?? payload.street;
  const city = payload.address?.city ?? payload.city;
  const state = payload.address?.state ?? payload.state;
  const zipCode = payload.address?.zipCode ?? payload.zipCode;
  const country = payload.address?.country ?? payload.country;
  if (street?.trim()) mergedAddress.street = street.trim();
  if (city?.trim()) mergedAddress.city = city.trim();
  if (state?.trim()) mergedAddress.state = state.trim();
  if (zipCode?.trim()) mergedAddress.zipCode = zipCode.trim();
  if (country?.trim()) mergedAddress.country = country.trim();

  const mergedReferral: Record<string, string> = {};
  const employeeName = payload.referral?.employeeName ?? payload.employeeName;
  const employeeCode = payload.referral?.employeeCode ?? payload.employeeCode;
  const employeeEmail = payload.referral?.employeeEmail ?? payload.employeeEmail;
  if (employeeName?.trim()) mergedReferral.employeeName = employeeName.trim();
  if (employeeCode?.trim()) mergedReferral.employeeCode = employeeCode.trim();
  if (employeeEmail?.trim()) mergedReferral.employeeEmail = employeeEmail.trim();

  // Format checks on provided values (even when optional).
  if (payload.email && !isValidEmail(payload.email)) {
    fieldErrors.email = "Invalid email address format";
  }
  if (payload.phone && !isValidPhone(payload.phone)) {
    fieldErrors.phone = "Invalid phone number format";
  }
  if (mergedReferral.employeeEmail && !isValidEmail(mergedReferral.employeeEmail)) {
    fieldErrors["referral.employeeEmail"] = "Invalid referral email address";
  }
  if (payload.linkedIn && !isValidHttpUrl(payload.linkedIn)) {
    fieldErrors.linkedIn = "LinkedIn URL must start with http:// or https://";
  }

  const cleanedSocialLinks = (payload.socialLinks ?? [])
    .filter((link) => link.url && link.url.trim().length > 0)
    .map((link) => ({
      ...(link.platform ? { platform: link.platform } : {}),
      ...(link.label ? { label: link.label } : {}),
      url: link.url.trim(),
    }));

  for (const link of cleanedSocialLinks) {
    if (!isValidHttpUrl(link.url)) {
      fieldErrors.socialLinks = "All social and portfolio URLs must start with http:// or https://";
      break;
    }
  }

  const cleanedEducation = (payload.education ?? []).filter(
    (row) => row.degree?.trim() || row.institution?.trim() || row.year?.trim(),
  );
  const cleanedExperience =
    payload.isFresher === true
      ? []
      : (payload.experience ?? []).filter(
          (row) => row.company?.trim() || row.title?.trim() || row.duration?.trim(),
        );

  // Enforce ONLY fields explicitly marked visible && required in job config.
  if (isRequired("resume") && !hasResumeFile) {
    fieldErrors.resume = "Resume is required";
  }
  if (isRequired("firstName") && !payload.firstName?.trim()) {
    fieldErrors.firstName = "First name is required";
  }
  if (isRequired("lastName") && !payload.lastName?.trim()) {
    fieldErrors.lastName = "Last name is required";
  }
  if (isRequired("email") && !payload.email?.trim()) {
    fieldErrors.email = "Email is required";
  }
  if (isRequired("phone") && !payload.phone?.trim()) {
    fieldErrors.phone = "Mobile number is required";
  }
  if (isRequired("address") && !hasAnyValue(mergedAddress)) {
    fieldErrors.address = "Address is required";
  }
  if (isRequired("education") && cleanedEducation.length === 0) {
    fieldErrors.education = "At least one education record is required";
  }
  if (isRequired("experience") && cleanedExperience.length === 0) {
    fieldErrors.experience = "At least one experience record is required";
  }
  if (isRequired("currentSalary") && !payload.currentSalary?.trim()) {
    fieldErrors.currentSalary = "Current salary is required";
  }
  if (isRequired("expectedSalary") && !payload.expectedSalary?.trim()) {
    fieldErrors.expectedSalary = "Expected salary is required";
  }
  if (isRequired("currentJobTitle") && !payload.currentJobTitle?.trim()) {
    fieldErrors.currentJobTitle = "Current job title is required";
  }
  if (isRequired("noticePeriod") && !payload.noticePeriod?.trim()) {
    fieldErrors.noticePeriod = "Notice period is required";
  }
  if (isRequired("socialLinks") && cleanedSocialLinks.length === 0 && !payload.linkedIn?.trim()) {
    fieldErrors.socialLinks = "At least one social or portfolio link is required";
  }
  if (isRequired("referral") && !hasAnyValue(mergedReferral)) {
    fieldErrors.referral = "Referral information is required";
  }

  // Validate custom fields against server-side config.
  const customFieldMap = new Map(config.customFields.map((cf) => [cf.id, cf]));
  const rawAnswers = payload.customAnswers ?? {};

  for (const answerKey of Object.keys(rawAnswers)) {
    if (!customFieldMap.has(answerKey)) {
      fieldErrors[`customAnswers.${answerKey}`] = "Unexpected custom field";
    }
  }

  const normalizedCustomAnswers: Record<string, string | number | boolean> = {};
  for (const cf of config.customFields) {
    if (!cf.visible) continue;
    const raw = rawAnswers[cf.id];
    const isEmpty =
      raw === undefined ||
      raw === null ||
      (typeof raw === "string" && raw.trim().length === 0);

    if (isEmpty) {
      if (cf.required) {
        fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} is required`;
      }
      continue;
    }

    switch (cf.type) {
      case "checkbox": {
        if (typeof raw !== "boolean") {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a boolean`;
        } else {
          if (cf.required && raw !== true) {
            fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be checked`;
          }
          normalizedCustomAnswers[cf.id] = raw;
        }
        break;
      }
      case "number": {
        const num = typeof raw === "number" ? raw : Number(String(raw).trim());
        if (!Number.isFinite(num)) {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a valid number`;
        } else {
          normalizedCustomAnswers[cf.id] = num;
        }
        break;
      }
      case "email": {
        const str = String(raw).trim();
        if (!isValidEmail(str)) {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a valid email`;
        } else {
          normalizedCustomAnswers[cf.id] = str;
        }
        break;
      }
      case "phone": {
        const str = String(raw).trim();
        if (!isValidPhone(str)) {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a valid phone number`;
        } else {
          normalizedCustomAnswers[cf.id] = str;
        }
        break;
      }
      case "url": {
        const str = String(raw).trim();
        if (!isValidHttpUrl(str)) {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a valid http(s) URL`;
        } else {
          normalizedCustomAnswers[cf.id] = str;
        }
        break;
      }
      case "select": {
        const str = String(raw).trim();
        if (cf.options && !cf.options.includes(str)) {
          fieldErrors[`customAnswers.${cf.id}`] = `Invalid option for ${cf.label}`;
        } else {
          normalizedCustomAnswers[cf.id] = str;
        }
        break;
      }
      case "date": {
        const str = String(raw).trim();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(str) || Number.isNaN(Date.parse(str))) {
          fieldErrors[`customAnswers.${cf.id}`] = `${cf.label} must be a valid YYYY-MM-DD date`;
        } else {
          normalizedCustomAnswers[cf.id] = str;
        }
        break;
      }
      default: {
        normalizedCustomAnswers[cf.id] = String(raw).trim();
      }
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const isFresher = isVisible("isFresher") ? (payload.isFresher ?? null) : null;
  const linkedIn =
    payload.linkedIn?.trim() ||
    cleanedSocialLinks.find((l) => l.platform === "linkedin")?.url ||
    null;

  return {
    ok: true,
    data: {
      firstName: isVisible("firstName") ? payload.firstName?.trim() || null : null,
      lastName: isVisible("lastName") ? payload.lastName?.trim() || null : null,
      email: isVisible("email") ? payload.email?.trim().toLowerCase() || null : null,
      phone: isVisible("phone") ? payload.phone?.trim() || null : null,
      address: isVisible("address") && hasAnyValue(mergedAddress) ? mergedAddress : null,
      isFresher,
      currentSalary:
        isVisible("currentSalary") && !isFresher ? payload.currentSalary?.trim() || null : null,
      expectedSalary:
        isVisible("expectedSalary") && !isFresher ? payload.expectedSalary?.trim() || null : null,
      currentJobTitle:
        isVisible("currentJobTitle") && !isFresher ? payload.currentJobTitle?.trim() || null : null,
      noticePeriod:
        isVisible("noticePeriod") && !isFresher ? payload.noticePeriod?.trim() || null : null,
      education: isVisible("education") && cleanedEducation.length > 0 ? cleanedEducation : null,
      experience:
        isVisible("experience") && !isFresher && cleanedExperience.length > 0
          ? cleanedExperience
          : null,
      socialLinks:
        isVisible("socialLinks") && cleanedSocialLinks.length > 0 ? cleanedSocialLinks : null,
      linkedIn: isVisible("socialLinks") ? linkedIn : null,
      referral: isVisible("referral") && hasAnyValue(mergedReferral) ? mergedReferral : null,
      customAnswers:
        Object.keys(normalizedCustomAnswers).length > 0 ? normalizedCustomAnswers : null,
    },
  };
}
