import { getClientApiBaseUrl } from "@/lib/blogApi";

export type LeadSourceType =
  | "CONTACT"
  | "SERVICE"
  | "CASE_STUDY"
  | "CHAT"
  | "CAMPAIGN_FREE_WEBSITES"
  | "CAMPAIGN_FREE_WEDDING_FILM";

export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "WON" | "LOST";

export type BookingStatus =
  | "PENDING_CONFIRMATION"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export type WebhookStatus = "PENDING" | "SENT" | "FAILED" | "SKIPPED";

export interface LeadNoteDTO {
  id: string;
  leadId: string;
  authorId: string | null;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface BookingNoteDTO {
  id: string;
  bookingId: string;
  authorId: string | null;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface AdminLeadSummaryDTO {
  id: string;
  referenceCode: string;
  sourceType: LeadSourceType;
  leadSource: string | null;
  serviceSlug: string | null;
  campaignMode: boolean;
  name: string;
  email: string | null;
  phone: string | null;
  isWhatsApp: boolean;
  company: string | null;
  service: string | null;
  budgetRange: string | null;
  status: LeadStatus;
  webhookStatus: WebhookStatus;
  webhookAttempts: number;
  webhookLastError: string | null;
  webhookSentAt: string | null;
  createdAt: string;
}

export interface AdminLeadDetailDTO extends AdminLeadSummaryDTO {
  message: string | null;
  details: unknown;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  gclid: string | null;
  fbclid: string | null;
  landingPageUrl: string | null;
  webhookLastAttemptAt: string | null;
  updatedAt: string;
  notes: LeadNoteDTO[];
}

export interface AdminBookingSummaryDTO {
  id: string;
  referenceCode: string;
  title: string;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  status: BookingStatus;
  webhookStatus: WebhookStatus;
  webhookAttempts: number;
  webhookLastError: string | null;
  webhookSentAt: string | null;
  createdAt: string;
}

export interface AdminBookingDetailDTO extends AdminBookingSummaryDTO {
  description: string;
  goal: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  gclid: string | null;
  fbclid: string | null;
  landingPageUrl: string | null;
  webhookLastAttemptAt: string | null;
  updatedAt: string;
  notes: BookingNoteDTO[];
}

export interface PaginatedLeadsResponse<T> {
  items: T[];
  total: number;
  failedWebhookCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PublicLeadResponse {
  ok: boolean;
  leadId?: string;
  referenceCode?: string;
  duplicate?: boolean;
  error?: string;
}

export interface PublicBookingResponse {
  success: boolean;
  bookingId?: string;
  referenceCode?: string;
  status?: BookingStatus;
  message: string;
}

async function parseApiError(res: Response, fallback: string): Promise<string> {
  const data = (await res.json().catch(() => null)) as {
    error?: string;
    message?: string;
  } | null;
  return data?.error || data?.message || fallback;
}

export async function submitPublicLead(
  payload: Record<string, unknown>,
): Promise<PublicLeadResponse> {
  const res = await fetch(`${getClientApiBaseUrl()}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => null)) as PublicLeadResponse | null;
  if (!res.ok || !data?.ok) {
    throw new Error(
      data?.error || "Unable to submit your inquiry right now. Please try again.",
    );
  }
  return data;
}

export async function submitPublicBooking(
  payload: Record<string, unknown>,
): Promise<PublicBookingResponse> {
  const res = await fetch(`${getClientApiBaseUrl()}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => null)) as PublicBookingResponse | null;
  if (!res.ok || !data?.success) {
    return {
      success: false,
      message:
        data?.message || "Selected slot unavailable. Please try another time.",
    };
  }

  return data;
}

// ============================================================================
// ADMIN — LEADS
// ============================================================================

export interface AdminLeadsQuery {
  page?: number;
  limit?: number;
  search?: string;
  sourceType?: string;
  status?: string;
  webhookStatus?: string;
  from?: string;
  to?: string;
}

function buildQueryParams(params: Record<string, string | number | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      sp.set(k, String(v).trim());
    }
  }
  return sp.toString();
}

export async function fetchAdminLeads(
  query: AdminLeadsQuery,
  signal?: AbortSignal,
): Promise<PaginatedLeadsResponse<AdminLeadSummaryDTO>> {
  const qs = buildQueryParams({ ...query });
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads${qs ? `?${qs}` : ""}`,
    {
      credentials: "include",
      cache: "no-store",
      signal,
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load leads"));
  }
  return res.json();
}

export function getAdminLeadsExportUrl(query: AdminLeadsQuery): string {
  const qs = buildQueryParams({
    search: query.search,
    sourceType: query.sourceType,
    status: query.status,
    webhookStatus: query.webhookStatus,
    from: query.from,
    to: query.to,
  });
  return `${getClientApiBaseUrl()}/admin/leads/export${qs ? `?${qs}` : ""}`;
}

export async function fetchAdminLead(id: string): Promise<AdminLeadDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads/${encodeURIComponent(id)}`,
    { credentials: "include", cache: "no-store" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load lead"));
  }
  return res.json();
}

export async function updateAdminLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<{ id: string; status: LeadStatus; updatedAt: string }> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to update lead status"));
  }
  return res.json();
}

export async function addAdminLeadNote(
  id: string,
  body: string,
): Promise<LeadNoteDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads/${encodeURIComponent(id)}/notes`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to add note"));
  }
  return res.json();
}

export async function retryAdminLeadWebhook(id: string): Promise<{
  id: string;
  webhookStatus: WebhookStatus;
  webhookAttempts: number;
  webhookLastError: string | null;
  webhookLastAttemptAt: string | null;
  webhookSentAt: string | null;
}> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads/${encodeURIComponent(id)}/retry-webhook`,
    { method: "POST", credentials: "include" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to retry webhook"));
  }
  return res.json();
}

export async function retryAllFailedLeadWebhooks(): Promise<{
  ok: boolean;
  attempted: number;
  sent: number;
  failed: number;
  skipped: number;
}> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/leads/retry-failed-webhooks`,
    { method: "POST", credentials: "include" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to retry webhooks"));
  }
  return res.json();
}

// ============================================================================
// ADMIN — BOOKINGS
// ============================================================================

export interface AdminBookingsQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  webhookStatus?: string;
  from?: string;
  to?: string;
  sort?: "createdAt" | "startTime";
}

export async function fetchAdminBookings(
  query: AdminBookingsQuery,
  signal?: AbortSignal,
): Promise<PaginatedLeadsResponse<AdminBookingSummaryDTO>> {
  const qs = buildQueryParams({ ...query });
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings${qs ? `?${qs}` : ""}`,
    {
      credentials: "include",
      cache: "no-store",
      signal,
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load bookings"));
  }
  return res.json();
}

export function getAdminBookingsExportUrl(query: AdminBookingsQuery): string {
  const qs = buildQueryParams({
    search: query.search,
    status: query.status,
    webhookStatus: query.webhookStatus,
    from: query.from,
    to: query.to,
  });
  return `${getClientApiBaseUrl()}/admin/bookings/export${qs ? `?${qs}` : ""}`;
}

export async function fetchAdminBooking(
  id: string,
): Promise<AdminBookingDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings/${encodeURIComponent(id)}`,
    { credentials: "include", cache: "no-store" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load booking"));
  }
  return res.json();
}

export async function updateAdminBookingStatus(
  id: string,
  status: BookingStatus,
): Promise<{ id: string; status: BookingStatus; updatedAt: string }> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to update booking status"));
  }
  return res.json();
}

export async function addAdminBookingNote(
  id: string,
  body: string,
): Promise<BookingNoteDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings/${encodeURIComponent(id)}/notes`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to add note"));
  }
  return res.json();
}

export async function retryAdminBookingWebhook(id: string): Promise<{
  id: string;
  status: BookingStatus;
  webhookStatus: WebhookStatus;
  webhookAttempts: number;
  webhookLastError: string | null;
  webhookLastAttemptAt: string | null;
  webhookSentAt: string | null;
}> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings/${encodeURIComponent(id)}/retry-webhook`,
    { method: "POST", credentials: "include" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to retry webhook"));
  }
  return res.json();
}

export async function retryAllFailedBookingWebhooks(): Promise<{
  ok: boolean;
  attempted: number;
  sent: number;
  failed: number;
  skipped: number;
}> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/bookings/retry-failed-webhooks`,
    { method: "POST", credentials: "include" },
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to retry webhooks"));
  }
  return res.json();
}
