"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Loader2, RefreshCw, Send } from "lucide-react";
import { toast } from "sonner";
import {
  LeadStatusBadge,
  SOURCE_TYPE_LABELS,
  WebhookStatusBadge,
  formatAdminDateTime,
} from "@/components/admin/LeadBadges";
import {
  addAdminLeadNote,
  fetchAdminLead,
  retryAdminLeadWebhook,
  updateAdminLeadStatus,
  type AdminLeadDetailDTO,
  type LeadStatus,
} from "@/lib/leadsApi";

const LEAD_STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "WON",
  "LOST",
];

function renderDetails(details: unknown) {
  if (!details) return null;
  if (Array.isArray(details)) {
    const rows = details.filter(
      (item): item is { label: string; value: string } =>
        Boolean(item && typeof item === "object" && "label" in item && "value" in item),
    );
    if (rows.length === 0) return null;
    return (
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rows.map((row, idx) => (
          <div key={`${row.label}-${idx}`} className="bg-[#173229] rounded-lg p-3 border border-[#F8FFE8]/10">
            <dt className="text-xs text-[#F8FFE8]/55">{row.label}</dt>
            <dd className="text-sm text-[#F8FFE8] mt-1 break-words">{row.value || "—"}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (typeof details === "object") {
    const entries = Object.entries(details as Record<string, unknown>);
    if (entries.length === 0) return null;
    return (
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {entries.map(([key, val]) => (
          <div key={key} className="bg-[#173229] rounded-lg p-3 border border-[#F8FFE8]/10">
            <dt className="text-xs text-[#F8FFE8]/55">{key}</dt>
            <dd className="text-sm text-[#F8FFE8] mt-1 break-words whitespace-pre-wrap">
              {val === null || val === undefined || val === ""
                ? "—"
                : typeof val === "object"
                  ? JSON.stringify(val, null, 2)
                  : String(val)}
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

export default function AdminLeadDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [lead, setLead] = useState<AdminLeadDetailDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [noteBody, setNoteBody] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchAdminLead(id)
      .then(setLead)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load lead"),
      )
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(next: LeadStatus) {
    if (!lead) return;
    setUpdatingStatus(true);
    try {
      const updated = await updateAdminLeadStatus(lead.id, next);
      setLead((prev) => (prev ? { ...prev, status: updated.status } : prev));
      toast.success(`Status updated to ${next}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleRetryWebhook() {
    if (!lead) return;
    setRetrying(true);
    try {
      const updated = await retryAdminLeadWebhook(lead.id);
      setLead((prev) => (prev ? { ...prev, ...updated } : prev));
      toast.success(`Webhook status: ${updated.webhookStatus}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Webhook retry failed");
    } finally {
      setRetrying(false);
    }
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!lead || !noteBody.trim()) return;
    setAddingNote(true);
    try {
      const note = await addAdminLeadNote(lead.id, noteBody.trim());
      setLead((prev) =>
        prev ? { ...prev, notes: [note, ...prev.notes] } : prev,
      );
      setNoteBody("");
      toast.success("Note added");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add note");
    } finally {
      setAddingNote(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center gap-3 text-[#F8FFE8]/60">
        <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
        <p className="text-sm">Loading lead details...</p>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="space-y-4">
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-2 text-sm text-[#E2FEA5] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads
        </Link>
        <div className="rounded-xl border border-red-400/30 bg-red-500/15 p-5 text-sm text-red-200">
          {error || "Lead not found"}
        </div>
      </div>
    );
  }

  const attributionEntries = [
    ["UTM Source", lead.utmSource],
    ["UTM Medium", lead.utmMedium],
    ["UTM Campaign", lead.utmCampaign],
    ["UTM Content", lead.utmContent],
    ["UTM Term", lead.utmTerm],
    ["GCLID", lead.gclid],
    ["FBCLID", lead.fbclid],
    ["Landing Page", lead.landingPageUrl],
  ].filter(([, v]) => Boolean(v));

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-2 text-xs text-[#E2FEA5] hover:underline mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Leads
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-[#F8FFE8]">{lead.name}</h1>
            <LeadStatusBadge status={lead.status} />
            <WebhookStatusBadge
              status={lead.webhookStatus}
              attempts={lead.webhookAttempts}
            />
          </div>
          <p className="text-xs text-[#F8FFE8]/60 mt-1 font-mono">
            {lead.referenceCode} · {SOURCE_TYPE_LABELS[lead.sourceType]}
            {lead.leadSource ? ` · ${lead.leadSource}` : ""} · Submitted{" "}
            {formatAdminDateTime(lead.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="lead-status" className="text-xs text-[#F8FFE8]/60">
            Status
          </label>
          <select
            id="lead-status"
            value={lead.status}
            disabled={updatingStatus}
            onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
            className="px-3 py-2 rounded-lg bg-[#122720] border border-[#F8FFE8]/20 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5] disabled:opacity-50"
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contact Info */}
      <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
          Contact Information
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Email</dt>
            <dd className="text-[#F8FFE8] mt-0.5 break-all">
              {lead.email ? (
                <a href={`mailto:${lead.email}`} className="text-[#E2FEA5] hover:underline">
                  {lead.email}
                </a>
              ) : (
                "—"
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Phone</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {lead.phone ? (
                <a href={`tel:${lead.phone}`} className="text-[#E2FEA5] hover:underline">
                  {lead.phone}
                </a>
              ) : (
                "—"
              )}
              {lead.isWhatsApp && (
                <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200">
                  WhatsApp
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Company</dt>
            <dd className="text-[#F8FFE8] mt-0.5">{lead.company || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Service / Topic</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {lead.service || lead.serviceSlug || "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Budget Range</dt>
            <dd className="text-[#F8FFE8] mt-0.5">{lead.budgetRange || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Campaign Mode</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {lead.campaignMode ? "Yes" : "No"}
            </dd>
          </div>
        </dl>

        {lead.message && (
          <div className="pt-3 border-t border-[#F8FFE8]/10">
            <p className="text-xs text-[#F8FFE8]/55 mb-1">Message / Need</p>
            <p className="text-sm text-[#F8FFE8] whitespace-pre-wrap bg-[#173229] rounded-lg p-3 border border-[#F8FFE8]/10">
              {lead.message}
            </p>
          </div>
        )}
      </section>

      {/* Dynamic Details / Campaign Answers */}
      {Boolean(lead.details) && renderDetails(lead.details) && (
        <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
            Additional Details
          </h2>
          {renderDetails(lead.details)}
        </section>
      )}

      {/* Attribution */}
      {attributionEntries.length > 0 && (
        <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
            Attribution
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {attributionEntries.map(([label, value]) => (
              <div key={String(label)}>
                <dt className="text-xs text-[#F8FFE8]/55">{label}</dt>
                <dd className="text-[#F8FFE8] mt-0.5 break-all">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* n8n Delivery */}
      <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
            n8n Webhook Delivery
          </h2>
          <button
            type="button"
            onClick={handleRetryWebhook}
            disabled={retrying}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#253e35] border border-[#F8FFE8]/20 text-[#F8FFE8] hover:bg-[#E2FEA5] hover:text-[#173229] disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} />
            <span>Retry Webhook</span>
          </button>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Status</dt>
            <dd className="mt-1">
              <WebhookStatusBadge
                status={lead.webhookStatus}
                attempts={lead.webhookAttempts}
              />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Last Attempt</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {formatAdminDateTime(lead.webhookLastAttemptAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Sent At</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {formatAdminDateTime(lead.webhookSentAt)}
            </dd>
          </div>
        </dl>
        {lead.webhookLastError && (
          <div className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200 break-words">
            <strong>Last Error:</strong> {lead.webhookLastError}
          </div>
        )}
      </section>

      {/* Internal Notes */}
      <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
          Internal Notes ({lead.notes.length})
        </h2>

        <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-2">
          <textarea
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            rows={2}
            placeholder="Add follow-up notes (internal only)..."
            className="flex-1 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 px-3 py-2 text-sm text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 focus:outline-none focus:border-[#E2FEA5]"
          />
          <button
            type="submit"
            disabled={addingNote || !noteBody.trim()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f48e] disabled:opacity-50 sm:self-end"
          >
            <Send className="h-4 w-4" />
            <span>{addingNote ? "Saving..." : "Add Note"}</span>
          </button>
        </form>

        {lead.notes.length > 0 && (
          <div className="space-y-3 pt-2">
            {lead.notes.map((note) => (
              <div
                key={note.id}
                className="rounded-lg bg-[#173229] border border-[#F8FFE8]/10 p-3"
              >
                <div className="flex items-center justify-between text-xs text-[#F8FFE8]/55 mb-1">
                  <span className="font-medium text-[#E2FEA5]">
                    {note.authorName}
                  </span>
                  <span>{formatAdminDateTime(note.createdAt)}</span>
                </div>
                <p className="text-sm text-[#F8FFE8] whitespace-pre-wrap">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
