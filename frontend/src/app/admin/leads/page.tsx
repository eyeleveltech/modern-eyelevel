"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Download,
  Eye,
  Inbox,
  Loader2,
  RefreshCw,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import {
  LeadStatusBadge,
  SOURCE_TYPE_LABELS,
  WebhookStatusBadge,
  formatAdminDateTime,
} from "@/components/admin/LeadBadges";
import {
  fetchAdminLeads,
  getAdminLeadsExportUrl,
  retryAllFailedLeadWebhooks,
  type AdminLeadSummaryDTO,
  type LeadStatus,
  type WebhookStatus,
} from "@/lib/leadsApi";

const SOURCE_TABS = [
  { key: "", label: "All" },
  { key: "CONTACT", label: "Contact" },
  { key: "SERVICE", label: "Services" },
  { key: "CASE_STUDY", label: "Case Studies" },
  { key: "CHAT", label: "Chat" },
];

const LEAD_STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "WON",
  "LOST",
];

const WEBHOOK_STATUSES: WebhookStatus[] = [
  "PENDING",
  "SENT",
  "FAILED",
  "SKIPPED",
];

export default function AdminLeadsPage() {
  const [items, setItems] = useState<AdminLeadSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sourceType, setSourceType] = useState("");
  const [status, setStatus] = useState<LeadStatus | "">("");
  const [webhookStatus, setWebhookStatus] = useState<WebhookStatus | "">("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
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

  const loadLeads = useCallback(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    fetchAdminLeads(
      {
        page,
        limit: 20,
        search: debouncedSearch,
        sourceType,
        status,
        webhookStatus,
        from,
        to,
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
        setError(err instanceof Error ? err.message : "Failed to load leads");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, debouncedSearch, sourceType, status, webhookStatus, from, to]);

  useEffect(() => {
    return loadLeads();
  }, [loadLeads]);

  async function handleRetryAllFailed() {
    setRetryingAll(true);
    try {
      const res = await retryAllFailedLeadWebhooks();
      toast.success(
        `Retried ${res.attempted}: ${res.sent} sent, ${res.failed} failed, ${res.skipped} skipped.`,
      );
      loadLeads();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to retry webhooks",
      );
    } finally {
      setRetryingAll(false);
    }
  }

  const exportUrl = getAdminLeadsExportUrl({
    search: debouncedSearch,
    sourceType,
    status,
    webhookStatus,
    from,
    to,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">Leads</h1>
          <p className="text-sm text-[#F8FFE8]/65">
            {total} lead(s) across Contact, Services, Case Studies, and Chat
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

      {/* Source Tabs */}
      <div className="flex flex-wrap gap-2">
        {SOURCE_TABS.map((tab) => {
          const active = sourceType === tab.key;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => {
                setPage(1);
                setSourceType(tab.key);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? "bg-[#E2FEA5] text-[#173229] border-[#E2FEA5]"
                  : "bg-[#122720] text-[#F8FFE8]/75 border-[#F8FFE8]/15 hover:bg-[#253e35]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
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
            setStatus(e.target.value as LeadStatus | "");
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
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

        <input
          type="date"
          value={from}
          onChange={(e) => {
            setPage(1);
            setFrom(e.target.value);
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
          aria-label="From date"
        />

        <input
          type="date"
          value={to}
          onChange={(e) => {
            setPage(1);
            setTo(e.target.value);
          }}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-[#173229] border border-[#F8FFE8]/15 text-sm text-[#F8FFE8] focus:outline-none focus:border-[#E2FEA5]"
          aria-label="To date"
        />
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
            <p className="text-sm">Loading leads...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3 text-[#F8FFE8]/55">
            <Inbox className="h-8 w-8" />
            <p className="text-sm">No leads match your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#173229] text-xs uppercase tracking-wider text-[#F8FFE8]/55 border-b border-[#F8FFE8]/10">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Lead</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">n8n</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FFE8]/10">
                {items.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#253e35]/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-[#E2FEA5] whitespace-nowrap">
                      {lead.referenceCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#F8FFE8]">{lead.name}</p>
                      <p className="text-xs text-[#F8FFE8]/60">
                        {[lead.email, lead.phone, lead.company]
                          .filter(Boolean)
                          .join(" · ") || "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block text-xs px-2 py-0.5 rounded bg-[#173229] border border-[#F8FFE8]/15 text-[#F8FFE8]/85 whitespace-nowrap">
                        {SOURCE_TYPE_LABELS[lead.sourceType]}
                      </span>
                      {(lead.serviceSlug || lead.service) && (
                        <p className="text-xs text-[#F8FFE8]/50 mt-1 truncate max-w-[180px]">
                          {lead.serviceSlug || lead.service}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <LeadStatusBadge status={lead.status} />
                    </td>
                    <td className="px-4 py-3">
                      <WebhookStatusBadge
                        status={lead.webhookStatus}
                        attempts={lead.webhookAttempts}
                      />
                    </td>
                    <td className="px-4 py-3 text-xs text-[#F8FFE8]/65 whitespace-nowrap">
                      {formatAdminDateTime(lead.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/leads/${lead.id}`}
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
