"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarClock, Loader2, RefreshCw, Send } from "lucide-react";
import { toast } from "sonner";
import {
  BookingStatusBadge,
  WebhookStatusBadge,
  formatAdminDateTime,
  formatSlotRange,
} from "@/components/admin/LeadBadges";
import {
  addAdminBookingNote,
  fetchAdminBooking,
  retryAdminBookingWebhook,
  updateAdminBookingStatus,
  type AdminBookingDetailDTO,
  type BookingStatus,
} from "@/lib/leadsApi";

const BOOKING_STATUSES: BookingStatus[] = [
  "PENDING_CONFIRMATION",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
];

export default function AdminBookingDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [booking, setBooking] = useState<AdminBookingDetailDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [noteBody, setNoteBody] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchAdminBooking(id)
      .then(setBooking)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load booking"),
      )
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(next: BookingStatus) {
    if (!booking) return;
    setUpdatingStatus(true);
    try {
      const updated = await updateAdminBookingStatus(booking.id, next);
      setBooking((prev) =>
        prev ? { ...prev, status: updated.status } : prev,
      );
      toast.success(`Status updated to ${next.replace(/_/g, " ")}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleRetryWebhook() {
    if (!booking) return;
    setRetrying(true);
    try {
      const updated = await retryAdminBookingWebhook(booking.id);
      setBooking((prev) => (prev ? { ...prev, ...updated } : prev));
      toast.success(
        `Webhook: ${updated.webhookStatus} (Booking: ${updated.status.replace(/_/g, " ")})`,
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Webhook retry failed");
    } finally {
      setRetrying(false);
    }
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!booking || !noteBody.trim()) return;
    setAddingNote(true);
    try {
      const note = await addAdminBookingNote(booking.id, noteBody.trim());
      setBooking((prev) =>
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
        <p className="text-sm">Loading booking details...</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="space-y-4">
        <Link
          href="/admin/bookings"
          className="inline-flex items-center gap-2 text-sm text-[#E2FEA5] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bookings
        </Link>
        <div className="rounded-xl border border-red-400/30 bg-red-500/15 p-5 text-sm text-red-200">
          {error || "Booking not found"}
        </div>
      </div>
    );
  }

  const attributionEntries = [
    ["UTM Source", booking.utmSource],
    ["UTM Medium", booking.utmMedium],
    ["UTM Campaign", booking.utmCampaign],
    ["UTM Content", booking.utmContent],
    ["UTM Term", booking.utmTerm],
    ["GCLID", booking.gclid],
    ["FBCLID", booking.fbclid],
    ["Landing Page", booking.landingPageUrl],
  ].filter(([, v]) => Boolean(v));

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/admin/bookings"
            className="inline-flex items-center gap-2 text-xs text-[#E2FEA5] hover:underline mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Bookings
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-[#F8FFE8]">{booking.name}</h1>
            <BookingStatusBadge status={booking.status} />
            <WebhookStatusBadge
              status={booking.webhookStatus}
              attempts={booking.webhookAttempts}
            />
          </div>
          <p className="text-xs text-[#F8FFE8]/60 mt-1 font-mono">
            {booking.referenceCode} · Submitted{" "}
            {formatAdminDateTime(booking.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="booking-status" className="text-xs text-[#F8FFE8]/60">
            Status
          </label>
          <select
            id="booking-status"
            value={booking.status}
            disabled={updatingStatus}
            onChange={(e) =>
              handleStatusChange(e.target.value as BookingStatus)
            }
            className="px-3 py-2 rounded-lg bg-[#122720] border border-[#F8FFE8]/20 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5] disabled:opacity-50"
          >
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Slot Highlight */}
      <section className="rounded-xl border border-[#E2FEA5]/30 bg-[#122720] p-5 flex items-start gap-4">
        <div className="p-3 rounded-lg bg-[#E2FEA5]/15 text-[#E2FEA5]">
          <CalendarClock className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#E2FEA5]">
            {booking.title}
          </p>
          <p className="text-lg font-semibold text-[#F8FFE8] mt-1">
            {formatSlotRange(booking.startTime, booking.endTime)}
          </p>
          {booking.description && (
            <p className="text-sm text-[#F8FFE8]/70 mt-1 whitespace-pre-wrap">
              {booking.description}
            </p>
          )}
        </div>
      </section>

      {/* Invitee Details */}
      <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
          Invitee Details
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Email</dt>
            <dd className="text-[#F8FFE8] mt-0.5 break-all">
              <a
                href={`mailto:${booking.email}`}
                className="text-[#E2FEA5] hover:underline"
              >
                {booking.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Phone</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              <a
                href={`tel:${booking.phone}`}
                className="text-[#E2FEA5] hover:underline"
              >
                {booking.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Company</dt>
            <dd className="text-[#F8FFE8] mt-0.5">{booking.company || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Updated</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {formatAdminDateTime(booking.updatedAt)}
            </dd>
          </div>
        </dl>

        {booking.goal && (
          <div className="pt-3 border-t border-[#F8FFE8]/10">
            <p className="text-xs text-[#F8FFE8]/55 mb-1">Growth Objective</p>
            <p className="text-sm text-[#F8FFE8] whitespace-pre-wrap bg-[#173229] rounded-lg p-3 border border-[#F8FFE8]/10">
              {booking.goal}
            </p>
          </div>
        )}
      </section>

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
            n8n Calendar Webhook Delivery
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
                status={booking.webhookStatus}
                attempts={booking.webhookAttempts}
              />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Last Attempt</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {formatAdminDateTime(booking.webhookLastAttemptAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#F8FFE8]/55">Sent At</dt>
            <dd className="text-[#F8FFE8] mt-0.5">
              {formatAdminDateTime(booking.webhookSentAt)}
            </dd>
          </div>
        </dl>
        {booking.webhookLastError && (
          <div className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200 break-words">
            <strong>Last Error:</strong> {booking.webhookLastError}
          </div>
        )}
      </section>

      {/* Internal Notes */}
      <section className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#E2FEA5]">
          Internal Notes ({booking.notes.length})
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

        {booking.notes.length > 0 && (
          <div className="space-y-3 pt-2">
            {booking.notes.map((note) => (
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
