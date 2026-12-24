import type {
  BookingStatus,
  LeadSourceType,
  LeadStatus,
  WebhookStatus,
} from "@/lib/leadsApi";

export const SOURCE_TYPE_LABELS: Record<LeadSourceType, string> = {
  CONTACT: "Contact",
  SERVICE: "Service",
  CASE_STUDY: "Case Study",
  CHAT: "Growth Monster",
  CAMPAIGN_FREE_WEBSITES: "3 Websites Free",
  CAMPAIGN_FREE_WEDDING_FILM: "Free Wedding Film",
};

const LEAD_STATUS_STYLES: Record<LeadStatus, string> = {
  NEW: "bg-sky-500/20 text-sky-200 border-sky-400/30",
  CONTACTED: "bg-amber-500/20 text-amber-200 border-amber-400/30",
  QUALIFIED: "bg-[#E2FEA5]/20 text-[#E2FEA5] border-[#E2FEA5]/40",
  WON: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
  LOST: "bg-red-500/20 text-red-200 border-red-400/30",
};

const BOOKING_STATUS_STYLES: Record<BookingStatus, string> = {
  PENDING_CONFIRMATION: "bg-amber-500/20 text-amber-200 border-amber-400/30",
  CONFIRMED: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
  COMPLETED: "bg-[#E2FEA5]/20 text-[#E2FEA5] border-[#E2FEA5]/40",
  CANCELLED: "bg-red-500/20 text-red-200 border-red-400/30",
  NO_SHOW: "bg-zinc-500/20 text-zinc-200 border-zinc-400/30",
};

const WEBHOOK_STATUS_STYLES: Record<WebhookStatus, string> = {
  PENDING: "bg-sky-500/15 text-sky-200 border-sky-400/30",
  SENT: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
  FAILED: "bg-red-500/20 text-red-200 border-red-400/35",
  SKIPPED: "bg-white/10 text-[#F8FFE8]/60 border-white/15",
};

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${LEAD_STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${BOOKING_STATUS_STYLES[status]}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

export function WebhookStatusBadge({
  status,
  attempts,
}: {
  status: WebhookStatus;
  attempts?: number;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${WEBHOOK_STATUS_STYLES[status]}`}
    >
      <span>n8n: {status}</span>
      {typeof attempts === "number" && attempts > 0 && (
        <span className="opacity-70">({attempts})</span>
      )}
    </span>
  );
}

export function formatAdminDateTime(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatSlotRange(startIso: string, endIso: string): string {
  const start = new Date(startIso);
  const end = new Date(endIso);
  if (Number.isNaN(start.getTime())) return startIso;
  const datePart = start.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const startTime = start.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const endTime = Number.isNaN(end.getTime())
    ? ""
    : end.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  return endTime ? `${datePart}, ${startTime} – ${endTime}` : `${datePart}, ${startTime}`;
}
