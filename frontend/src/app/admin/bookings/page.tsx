"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  Download,
  Eye,
  Loader2,
  RefreshCw,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import {
  BookingStatusBadge,
  WebhookStatusBadge,
  formatAdminDateTime,
  formatSlotRange,
} from "@/components/admin/LeadBadges";
import {
  fetchAdminBookings,
  getAdminBookingsExportUrl,
  retryAllFailedBookingWebhooks,
  type AdminBookingSummaryDTO,
  type BookingStatus,
  type WebhookStatus,
} from "@/lib/leadsApi";

const BOOKING_STATUSES: BookingStatus[] = [
  "PENDING_CONFIRMATION",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
];

const WEBHOOK_STATUSES: WebhookStatus[] = [
  "PENDING",
  "SENT",
  "FAILED",
  "SKIPPED",
];

export default function AdminBookingsPage() {
  const [items, setItems] = useState<AdminBookingSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<BookingStatus | "">("");
  const [webhookStatus, setWebhookStatus] = useState<WebhookStatus | "">("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<"createdAt" | "startTime">("startTime");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [failedWebhookCount, setFailedWebhookCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [retryingAll, setRetryingAll] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const loadBookings = useCallback(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    fetchAdminBookings(
      {
        page,
        limit: 20,
        search: debouncedSearch,
        status,
        webhookStatus,
        from,
        to,
        sort,
      },
      controller.signal,
    )
      .then((res) => {
        setItems(res.items);
        setTotal(res.total);
        setFailedWebhookCount(res.failedWebhookCount);
        setTotalPages(Math.max(1, res.totalPages));
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "Failed to load bookings",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, debouncedSearch, status, webhookStatus, from, to, sort]);

  useEffect(() => {
    return loadBookings();
  }, [loadBookings]);

  async function handleRetryAllFailed() {
    setRetryingAll(true);
    try {
      const res = await retryAllFailedBookingWebhooks();
      toast.success(
        `Retried ${res.attempted}: ${res.sent} sent, ${res.failed} failed, ${res.skipped} skipped.`,
      );
      loadBookings();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to retry webhooks",
      );
    } finally {
      setRetryingAll(false);
    }
  }

  const exportUrl = getAdminBookingsExportUrl({
    search: debouncedSearch,
    status,
    webhookStatus,
    from,
    to,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">Bookings</h1>
          <p className="text-sm text-[#F8FFE8]/65">
            {total} booked call request(s) from /booking
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRetryAllFailed}
            disabled={retryingAll || failedWebhookCount === 0}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-[#F8FFE8]/20 bg-[#253e35] text-[#F8FFE8] hover:bg-[#2f4d42] disabled:opacity-45 transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${retryingAll ? "animate-spin" : ""}`} />
            <span>Retry Failed ({failedWebhookCount})</span>
          </button>

          <a
            href={exportUrl}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f48e] transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#122720] border border-[#F8FFE8]/15 rounded-xl p-4">
        <div className="md:col-span-4 relative">
          <Search className="h-4 w-4 text-[#F8FFE8]/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, phone, company, ref..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 focus:outline-none focus:border-[#E2FEA5]"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value as BookingStatus | "");
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
        >
          <option value="">All Statuses</option>
          {BOOKING_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, " ")}
            </option>
          ))}
        </select>

        <select
          value={webhookStatus}
          onChange={(e) => {
            setPage(1);
            setWebhookStatus(e.target.value as WebhookStatus | "");
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
        >
          <option value="">All n8n States</option>
          {WEBHOOK_STATUSES.map((s) => (
            <option key={s} value={s}>
              n8n: {s}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setPage(1);
            setSort(e.target.value as "createdAt" | "startTime");
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
        >
          <option value="startTime">Sort: Upcoming Slot</option>
          <option value="createdAt">Sort: Newest Submitted</option>
        </select>

        <div className="md:col-span-2 flex gap-2">
          <input
            type="date"
            value={from}
            onChange={(e) => {
              setPage(1);
              setFrom(e.target.value);
            }}
            className="w-1/2 px-2 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-xs text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
            aria-label="Slot from date"
          />
          <input
            type="date"
            value={to}
            onChange={(e) => {
              setPage(1);
              setTo(e.target.value);
            }}
            className="w-1/2 px-2 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-xs text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
            aria-label="Slot to date"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
        {loading ? (
          <div className="py-16 flex flex-col items-center gap-3 text-[#F8FFE8]/60">
            <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
            <p className="text-sm">Loading bookings...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3 text-[#F8FFE8]/55">
            <CalendarClock className="h-8 w-8" />
            <p className="text-sm">No bookings match your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#173229] text-xs uppercase tracking-wider text-[#F8FFE8]/55 border-b border-[#F8FFE8]/10">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Slot</th>
                  <th className="px-4 py-3">Invitee</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">n8n</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FFE8]/10">
                {items.map((booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-[#253e35]/50 transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-[#E2FEA5] whitespace-nowrap">
                      {booking.referenceCode}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#F8FFE8] whitespace-nowrap font-medium">
                      {formatSlotRange(booking.startTime, booking.endTime)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#F8FFE8]">{booking.name}</p>
                      <p className="text-xs text-[#F8FFE8]/60">
                        {[booking.email, booking.phone, booking.company]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <BookingStatusBadge status={booking.status} />
                    </td>
                    <td className="px-4 py-3">
                      <WebhookStatusBadge
                        status={booking.webhookStatus}
                        attempts={booking.webhookAttempts}
                      />
                    </td>
                    <td className="px-4 py-3 text-xs text-[#F8FFE8]/65 whitespace-nowrap">
                      {formatAdminDateTime(booking.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/bookings/${booking.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#253e35] text-[#F8FFE8] hover:bg-[#E2FEA5] hover:text-[#173229] transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-[#F8FFE8]/70">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-[#F8FFE8]/15 bg-[#122720] disabled:opacity-40 hover:bg-[#253e35]"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-[#F8FFE8]/15 bg-[#122720] disabled:opacity-40 hover:bg-[#253e35]"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
