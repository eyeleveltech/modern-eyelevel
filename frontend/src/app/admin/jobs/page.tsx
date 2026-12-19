"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Loader2, Pencil, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import {
  fetchAdminJobs,
  updateAdminJobStatus,
  type AdminJobSummaryDTO,
  type JobStatus,
} from "@/lib/recruitmentApi";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<AdminJobSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<JobStatus | "">("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminJobs({
        page,
        limit: 20,
        search,
        status: statusFilter,
      });
      setJobs(res.items);
      setTotalPages(Math.max(1, res.totalPages));
      setTotal(res.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const handleStatusChange = async (job: AdminJobSummaryDTO, next: JobStatus) => {
    if (
      (next === "CLOSED" || next === "DRAFT") &&
      !window.confirm(`Change "${job.title}" to ${next}?`)
    ) {
      return;
    }

    setBusyId(job.id);
    try {
      await updateAdminJobStatus(job.id, next);
      toast.success(`Job status updated to ${next}`);
      await loadJobs();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">Job Openings</h1>
          <p className="text-sm text-[#F8FFE8]/65">{total} total job(s)</p>
        </div>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#E2FEA5] px-4 py-2 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2]"
        >
          <Plus className="h-4 w-4" /> Create Job
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="h-4 w-4 text-[#F8FFE8]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search by title, slug, department..."
            className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] pl-9 pr-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value as JobStatus | "");
          }}
          className="rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="DRAFT">DRAFT</option>
          <option value="PUBLISHED">PUBLISHED</option>
          <option value="CLOSED">CLOSED</option>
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
      ) : jobs.length === 0 ? (
        <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-8 text-center text-sm text-[#F8FFE8]/65">
          No jobs found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#F8FFE8]/15 bg-[#122720]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#F8FFE8]/15 text-xs uppercase text-[#F8FFE8]/55">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Applicants</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FFE8]/10">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-[#1b3a30]/50">
                  <td className="px-4 py-3 font-medium text-[#F8FFE8]">
                    <div className="flex items-center gap-2">
                      <span>{job.title}</span>
                      {job.needsReview && (
                        <span
                          title="Flagged for content review"
                          className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
                        >
                          <AlertTriangle className="h-3 w-3" /> Review
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#F8FFE8]/45 font-mono">
                      /{job.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/75">
                    {job.department || "—"}
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/75">
                    {job.location || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        job.status === "PUBLISHED"
                          ? "bg-[#E2FEA5]/20 text-[#E2FEA5]"
                          : job.status === "CLOSED"
                            ? "bg-red-500/20 text-red-200"
                            : "bg-[#F8FFE8]/15 text-[#F8FFE8]/75"
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/80">
                    {job.applicationCount}
                  </td>
                  <td className="px-4 py-3 text-[#F8FFE8]/65">
                    {job.publishedAt
                      ? new Date(job.publishedAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/jobs/${job.id}/edit`}
                        className="inline-flex items-center gap-1 rounded border border-[#F8FFE8]/20 px-2.5 py-1 text-xs text-[#F8FFE8] hover:bg-[#253e35]"
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </Link>
                      {job.status === "DRAFT" && (
                        <button
                          type="button"
                          disabled={busyId === job.id}
                          onClick={() => void handleStatusChange(job, "PUBLISHED")}
                          className="rounded bg-[#E2FEA5] px-2.5 py-1 text-xs font-semibold text-[#173229] hover:bg-[#FCFAC2] disabled:opacity-50"
                        >
                          Publish
                        </button>
                      )}
                      {job.status === "PUBLISHED" && (
                        <>
                          <button
                            type="button"
                            disabled={busyId === job.id}
                            onClick={() => void handleStatusChange(job, "DRAFT")}
                            className="rounded border border-[#F8FFE8]/20 px-2.5 py-1 text-xs text-[#F8FFE8]/80 hover:bg-[#253e35] disabled:opacity-50"
                          >
                            Unpublish
                          </button>
                          <button
                            type="button"
                            disabled={busyId === job.id}
                            onClick={() => void handleStatusChange(job, "CLOSED")}
                            className="rounded border border-red-400/30 px-2.5 py-1 text-xs text-red-200 hover:bg-red-500/15 disabled:opacity-50"
                          >
                            Close
                          </button>
                        </>
                      )}
                      {job.status === "CLOSED" && (
                        <button
                          type="button"
                          disabled={busyId === job.id}
                          onClick={() => void handleStatusChange(job, "PUBLISHED")}
                          className="rounded border border-[#E2FEA5]/40 px-2.5 py-1 text-xs text-[#E2FEA5] hover:bg-[#253e35] disabled:opacity-50"
                        >
                          Reopen
                        </button>
                      )}
                    </div>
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
