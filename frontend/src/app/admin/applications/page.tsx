"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Eye, FileCheck2, Loader2, Search } from "lucide-react";
import {
  fetchAdminApplications,
  fetchAdminJobs,
  type AdminApplicationSummaryDTO,
  type AdminJobSummaryDTO,
  type ApplicationStatus,
} from "@/lib/recruitmentApi";

const APPLICATION_STATUSES: ApplicationStatus[] = [
  "NEW",
  "REVIEWING",
  "SHORTLISTED",
  "HIRED",
  "REJECTED",
];

export default function AdminApplicationsPage() {
  const [items, setItems] = useState<AdminApplicationSummaryDTO[]>([]);
  const [jobs, setJobs] = useState<AdminJobSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [jobId, setJobId] = useState("");
  const [status, setStatus] = useState<ApplicationStatus | "">("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    fetchAdminJobs({ page: 1, limit: 100 })
      .then((res) => {
        if (active) setJobs(res.items);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    fetchAdminApplications(
      {
        page,
        limit: 20,
        search: debouncedSearch,
        jobId,
        status,
      },
      controller.signal,
    )
      .then((res) => {
        setItems(res.items);
        setTotal(res.total);
        setTotalPages(Math.max(1, res.totalPages));
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "Failed to load applications",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, debouncedSearch, jobId, status]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FFE8]">Applications</h1>
        <p className="text-sm text-[#F8FFE8]/65">
          {total} application(s) — summary view only
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="h-4 w-4 text-[#F8FFE8]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by name, email, phone, or ref code..."
            className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] pl-9 pr-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
          />
        </div>

        <select
          value={jobId}
          onChange={(e) => {
            setPage(1);
            setJobId(e.target.value);
          }}
          className="rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none max-w-[240px]"
        >
          <option value="">All Positions</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value as ApplicationStatus | "");
          }}
          className="rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
        >
          <option value="">All Statuses</option>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-8 text-center text-sm text-[#F8FFE8]/65">
          No applications match your filters.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#F8FFE8]/15 bg-[#122720]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#F8FFE8]/15 text-xs uppercase text-[#F8FFE8]/55">
              <tr>
                <th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Position</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Mobile</th>
                <th className="px-4 py-3">Resume</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FFE8]/10">
              {items.map((app) => (
                <tr key={app.id} className="hover:bg-[#1b3a30]/50">
                  <td className="px-4 py-3 font-medium text-[#F8FFE8]">
                    {app.applicantName}
                    <p className="text-xs font-mono text-[#F8FFE8]/45">
                      {app.referenceCode}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/80">{app.jobTitle}</td>
                  <td className="px-4 py-3 text-[#F8FFE8]/75">
                    {app.email || "—"}
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/75">
                    {app.phone || "—"}
                  </td>
                  <td className="px-4 py-3">
                    {app.hasResume ? (
                      <span className="inline-flex items-center gap-1 text-xs text-[#E2FEA5]">
                        <FileCheck2 className="h-3.5 w-3.5" /> Attached
                      </span>
                    ) : (
                      <span className="text-xs text-[#F8FFE8]/45">None</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-[#F8FFE8]/10 px-2.5 py-0.5 text-xs font-semibold text-[#F8FFE8]/90">
                      {app.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/65">
                    {new Date(app.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/applications/${app.id}`}
                      className="inline-flex items-center gap-1.5 rounded border border-[#E2FEA5]/35 px-2.5 py-1 text-xs font-medium text-[#E2FEA5] hover:bg-[#253e35]"
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-[#F8FFE8]/70">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded border border-[#F8FFE8]/20 px-3 py-1 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border border-[#F8FFE8]/20 px-3 py-1 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
