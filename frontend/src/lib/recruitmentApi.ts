import { getClientApiBaseUrl, getServerApiBaseUrl } from "@/lib/blogApi";

export type JobStatus = "DRAFT" | "PUBLISHED" | "CLOSED";
export type ApplicationStatus =
  | "NEW"
  | "REVIEWING"
  | "SHORTLISTED"
  | "HIRED"
  | "REJECTED";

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

export interface StandardFieldConfig {
  key: StandardFormFieldKey;
  label: string;
  visible: boolean;
  required: boolean;
  order: number;
  placeholder?: string;
}

export interface CustomFieldConfig {
  id: string;
  label: string;
  type: CustomFieldType;
  placeholder?: string;
  options?: string[];
  visible: boolean;
  required: boolean;
  order: number;
}

export interface ApplicationFormConfig {
  version: number;
  fields: StandardFieldConfig[];
  customFields: CustomFieldConfig[];
}

export interface JobCustomSection {
  id: string;
  heading: string;
  items: string[];
}

export interface PublicJobSummaryDTO {
  id: string;
  title: string;
  slug: string;
  department: string | null;
  employmentType: string | null;
  workMode: string | null;
  location: string | null;
  experience: string | null;
  shortDescription: string | null;
  status: JobStatus;
  applicationDeadline: string | null;
  publishedAt: string | null;
  updatedAt: string;
}

export interface PublicJobDetailDTO extends PublicJobSummaryDTO {
  aboutCompany: string | null;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  qualities: string[];
  whatYouGet: string[];
  benefits: string[];
  customSections: JobCustomSection[] | null;
  createdAt: string;
  acceptingApplications: boolean;
  applicationFormConfig: ApplicationFormConfig;
}

export interface AdminJobSummaryDTO extends PublicJobSummaryDTO {
  needsReview: boolean;
  createdAt: string;
  applicationCount: number;
}

export interface AdminJobDetailDTO extends AdminJobSummaryDTO {
  aboutCompany: string | null;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  qualities: string[];
  whatYouGet: string[];
  benefits: string[];
  customSections: JobCustomSection[] | null;
  applicationFormConfig: ApplicationFormConfig | null;
  reviewNotes: string | null;
}

export interface JobMutationPayload {
  title: string;
  slug?: string;
  department?: string | null;
  employmentType?: string | null;
  workMode?: string | null;
  location?: string | null;
  experience?: string | null;
  shortDescription?: string | null;
  aboutCompany?: string | null;
  responsibilities?: string[];
  requirements?: string[];
  qualifications?: string[];
  qualities?: string[];
  whatYouGet?: string[];
  benefits?: string[];
  customSections?: JobCustomSection[] | null;
  applicationFormConfig?: ApplicationFormConfig | null;
  status?: JobStatus;
  applicationDeadline?: string | null;
  publishedAt?: string | null;
  needsReview?: boolean;
  reviewNotes?: string | null;
}

export interface AdminApplicationSummaryDTO {
  id: string;
  referenceCode: string;
  applicantName: string;
  jobTitle: string;
  email: string | null;
  phone: string | null;
  hasResume: boolean;
  status: ApplicationStatus;
  submittedAt: string;
}

export interface AdminApplicationDetailDTO {
  id: string;
  referenceCode: string;
  jobId: string | null;
  job: {
    id: string;
    slug: string | null;
    title: string;
    department: string | null;
    status: JobStatus;
  } | null;
  jobTitleSnapshot: string;
  isGeneralApplication: boolean;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  address: Record<string, string> | null;
  education: Array<{ degree?: string; institution?: string; year?: string }> | null;
  experience: Array<{ company?: string; title?: string; duration?: string }> | null;
  isFresher: boolean | null;
  currentSalary: string | null;
  expectedSalary: string | null;
  currentJobTitle: string | null;
  noticePeriod: string | null;
  socialLinks: Array<{ platform?: string; label?: string; url: string }> | null;
  linkedIn: string | null;
  referral: Record<string, string> | null;
  customAnswers: Record<string, string | number | boolean> | null;
  formConfigSnapshot: ApplicationFormConfig | null;
  hasResume: boolean;
  resumeOriginalName: string | null;
  resumeMimeType: string | null;
  resumeSizeBytes: number | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RecruitmentApiKeyDTO {
  id: string;
  name: string;
  keyPrefix: string;
  permissions: string[];
  allowedJobIds: string[];
  expiresAt: string | null;
  revokedAt: string | null;
  lastUsedAt: string | null;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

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

/**
 * Server-side feature flag controlling controlled cutover to dynamic recruitment.
 * Defaults to `false` so existing static careers + webhook remain untouched
 * until migrations and S3_RESUMES_BUCKET are provisioned.
 */
export function isRecruitmentEnabledServer(): boolean {
  return process.env.RECRUITMENT_ENABLED === "true";
}

export class ApiRequestError extends Error {
  status: number;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function parseError(res: Response, fallback: string): Promise<ApiRequestError> {
  const data = (await res.json().catch(() => null)) as {
    error?: string;
    fieldErrors?: Record<string, string>;
  } | null;
  return new ApiRequestError(
    data?.error || fallback,
    res.status,
    data?.fieldErrors,
  );
}

// ============================================================================
// PUBLIC SERVER FETCHERS (for RSC / ISR / sitemap)
// ============================================================================

export async function fetchPublicJobsServer(params?: {
  page?: number;
  limit?: number;
}): Promise<{ ok: true; data: PaginatedResponse<PublicJobSummaryDTO> } | { ok: false }> {
  const url = new URL(`${getServerApiBaseUrl()}/jobs`);
  if (params?.page) url.searchParams.set("page", String(params.page));
  url.searchParams.set("limit", String(params?.limit ?? 50));

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) return { ok: false };
    const data = (await res.json()) as PaginatedResponse<PublicJobSummaryDTO>;
    return { ok: true, data };
  } catch {
    return { ok: false };
  }
}

export async function fetchPublicJobBySlugServer(
  slug: string,
): Promise<
  | { ok: true; job: PublicJobDetailDTO }
  | { ok: false; notFound: boolean }
> {
  try {
    const res = await fetch(
      `${getServerApiBaseUrl()}/jobs/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } },
    );
    if (res.status === 404) return { ok: false, notFound: true };
    if (!res.ok) return { ok: false, notFound: false };
    const data = (await res.json()) as { job: PublicJobDetailDTO };
    return { ok: true, job: data.job };
  } catch {
    return { ok: false, notFound: false };
  }
}

// ============================================================================
// PUBLIC CLIENT SUBMISSION
// ============================================================================

export async function fetchPublicJobsClient(): Promise<PublicJobSummaryDTO[]> {
  const res = await fetch(`${getClientApiBaseUrl()}/jobs?limit=100`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to load open positions");
  }
  const data = (await res.json()) as PaginatedResponse<PublicJobSummaryDTO>;
  return data.items;
}

export async function fetchPublicJobBySlugClient(
  slug: string,
): Promise<PublicJobDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/jobs/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  );
  if (!res.ok) {
    throw await parseError(res, "Job not found");
  }
  const data = (await res.json()) as { job: PublicJobDetailDTO };
  return data.job;
}

export async function submitApplicationToApi(params: {
  formData: FormData;
  idempotencyKey: string;
}): Promise<{
  ok: true;
  duplicate?: boolean;
  applicationId: string;
  referenceCode: string;
  jobTitle: string;
}> {
  const res = await fetch(`${getClientApiBaseUrl()}/applications`, {
    method: "POST",
    headers: {
      "Idempotency-Key": params.idempotencyKey,
      // Do NOT manually set Content-Type; browser adds multipart boundary.
    },
    body: params.formData,
  });

  if (!res.ok) {
    throw await parseError(res, "Could not submit your application");
  }

  return res.json();
}

// ============================================================================
// ADMIN JOBS API
// ============================================================================

export async function fetchAdminJobs(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: JobStatus | "";
}): Promise<PaginatedResponse<AdminJobSummaryDTO>> {
  const url = new URL(`${getClientApiBaseUrl()}/admin/jobs`);
  url.searchParams.set("page", String(params.page ?? 1));
  url.searchParams.set("limit", String(params.limit ?? 20));
  if (params.search?.trim()) url.searchParams.set("search", params.search.trim());
  if (params.status) url.searchParams.set("status", params.status);

  const res = await fetch(url.toString(), {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) throw await parseError(res, "Failed to load jobs");
  return res.json();
}

export async function fetchAdminJobById(id: string): Promise<AdminJobDetailDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/jobs/${encodeURIComponent(id)}`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) throw await parseError(res, "Failed to load job");
  const data = (await res.json()) as { job: AdminJobDetailDTO };
  return data.job;
}

export async function createAdminJob(
  payload: JobMutationPayload,
): Promise<AdminJobDetailDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/jobs`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await parseError(res, "Failed to create job");
  const data = (await res.json()) as { job: AdminJobDetailDTO };
  return data.job;
}

export async function updateAdminJob(
  id: string,
  payload: JobMutationPayload,
): Promise<AdminJobDetailDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/jobs/${encodeURIComponent(id)}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await parseError(res, "Failed to update job");
  const data = (await res.json()) as { job: AdminJobDetailDTO };
  return data.job;
}

export async function updateAdminJobStatus(
  id: string,
  status: JobStatus,
): Promise<AdminJobDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/jobs/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) throw await parseError(res, "Failed to update job status");
  const data = (await res.json()) as { job: AdminJobDetailDTO };
  return data.job;
}

// ============================================================================
// ADMIN APPLICATIONS API (no persistent client cache)
// ============================================================================

export async function fetchAdminApplications(
  params: {
    page?: number;
    limit?: number;
    search?: string;
    jobId?: string;
    status?: ApplicationStatus | "";
  },
  signal?: AbortSignal,
): Promise<PaginatedResponse<AdminApplicationSummaryDTO>> {
  const url = new URL(`${getClientApiBaseUrl()}/admin/applications`);
  url.searchParams.set("page", String(params.page ?? 1));
  url.searchParams.set("limit", String(params.limit ?? 20));
  if (params.search?.trim()) url.searchParams.set("search", params.search.trim());
  if (params.jobId) url.searchParams.set("jobId", params.jobId);
  if (params.status) url.searchParams.set("status", params.status);

  const res = await fetch(url.toString(), {
    credentials: "include",
    cache: "no-store",
    signal,
  });
  if (!res.ok) throw await parseError(res, "Failed to load applications");
  return res.json();
}

export async function fetchAdminApplicationById(
  id: string,
): Promise<AdminApplicationDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/applications/${encodeURIComponent(id)}`,
    {
      credentials: "include",
      cache: "no-store",
    },
  );
  if (!res.ok) throw await parseError(res, "Failed to load application");
  const data = (await res.json()) as { application: AdminApplicationDetailDTO };
  return data.application;
}

export async function updateAdminApplicationStatus(
  id: string,
  status: ApplicationStatus,
): Promise<{ id: string; referenceCode: string; status: ApplicationStatus }> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/applications/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) throw await parseError(res, "Failed to update application status");
  const data = (await res.json()) as {
    application: { id: string; referenceCode: string; status: ApplicationStatus };
  };
  return data.application;
}

export function getAdminResumeDownloadUrl(id: string): string {
  return `${getClientApiBaseUrl()}/admin/applications/${encodeURIComponent(id)}/resume`;
}

// ============================================================================
// ADMIN RECRUITMENT API KEYS
// ============================================================================

export async function fetchRecruitmentApiKeys(): Promise<RecruitmentApiKeyDTO[]> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/recruitment/api-keys`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) throw await parseError(res, "Failed to load API keys");
  const data = (await res.json()) as { apiKeys: RecruitmentApiKeyDTO[] };
  return data.apiKeys;
}

export async function createRecruitmentApiKey(payload: {
  name: string;
  allowedJobIds?: string[];
  expiresAt?: string | null;
}): Promise<{
  apiKey: RecruitmentApiKeyDTO;
  plainKey: string;
  warning: string;
}> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/recruitment/api-keys`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await parseError(res, "Failed to create API key");
  return res.json();
}

export async function revokeRecruitmentApiKey(id: string): Promise<void> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/recruitment/api-keys/${encodeURIComponent(id)}/revoke`,
    {
      method: "POST",
      credentials: "include",
    },
  );
  if (!res.ok) throw await parseError(res, "Failed to revoke API key");
}
