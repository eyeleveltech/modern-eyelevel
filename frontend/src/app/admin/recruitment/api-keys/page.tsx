"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  KeyRound,
  Loader2,
  Plus,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { getClientApiBaseUrl } from "@/lib/blogApi";
import {
  createRecruitmentApiKey,
  fetchAdminJobs,
  fetchRecruitmentApiKeys,
  revokeRecruitmentApiKey,
  type AdminJobSummaryDTO,
  type RecruitmentApiKeyDTO,
} from "@/lib/recruitmentApi";

export default function RecruitmentApiKeysPage() {
  const [keys, setKeys] = useState<RecruitmentApiKeyDTO[]>([]);
  const [jobs, setJobs] = useState<AdminJobSummaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showCreate, setShowCreate] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [selectedJobIds, setSelectedJobIds] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [revealedPlainKey, setRevealedPlainKey] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const apiBase = getClientApiBaseUrl();

  const loadKeys = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecruitmentApiKeys();
      setKeys(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load API keys");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadKeys();
    fetchAdminJobs({ page: 1, limit: 100 })
      .then((res) => setJobs(res.items))
      .catch(() => undefined);
  }, [loadKeys]);

  const closeCreateDialog = () => {
    setShowCreate(false);
    setRevealedPlainKey(null);
    setKeyName("");
    setExpiresAt("");
    setSelectedJobIds([]);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim() || creating) return;

    setCreating(true);
    try {
      const res = await createRecruitmentApiKey({
        name: keyName.trim(),
        allowedJobIds: selectedJobIds,
        expiresAt: expiresAt ? new Date(`${expiresAt}T23:59:59.000Z`).toISOString() : null,
      });
      setRevealedPlainKey(res.plainKey);
      toast.success("API key generated. Copy it now — it won't be shown again.");
      await loadKeys();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create API key");
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (key: RecruitmentApiKeyDTO) => {
    if (
      !window.confirm(
        `Revoke API key "${key.name}" (${key.keyPrefix}...)? Integrations using it will stop working immediately.`,
      )
    ) {
      return;
    }

    try {
      await revokeRecruitmentApiKey(key.id);
      toast.success("API key revoked");
      await loadKeys();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to revoke key");
    }
  };

  const copyText = async (value: string, label = "Copied") => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(label);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const statusOf = (key: RecruitmentApiKeyDTO) => {
    if (key.revokedAt) return "REVOKED";
    if (key.expiresAt && new Date(key.expiresAt) <= new Date()) return "EXPIRED";
    return "ACTIVE";
  };

  const curlList = `curl -H "X-API-Key: YOUR_API_KEY" "${apiBase}/v1/applications?limit=20&updatedSince=2026-01-01T00:00:00Z"`;
  const curlDetail = `curl -H "X-API-Key: YOUR_API_KEY" "${apiBase}/v1/applications/APPLICATION_ID"`;
  const curlBase64 = `curl -H "X-API-Key: YOUR_API_KEY" "${apiBase}/v1/applications/APPLICATION_ID?include=resumeBase64"`;
  const curlResume = `curl -L -H "X-API-Key: YOUR_API_KEY" -o resume.pdf "${apiBase}/v1/applications/APPLICATION_ID/resume"`;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">
            Recruitment API Keys
          </h1>
          <p className="text-sm text-[#F8FFE8]/65">
            Read-only server-to-server keys for external applicant retrieval.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRevealedPlainKey(null);
            setShowCreate(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#E2FEA5] px-4 py-2 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2]"
        >
          <Plus className="h-4 w-4" /> Generate API Key
        </button>
      </div>

      {showCreate && (
        <div className="rounded-2xl border border-[#E2FEA5]/35 bg-[#1b3a30] p-6 space-y-4">
          {revealedPlainKey ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100">
                <ShieldAlert className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
                <p>
                  Copy this API key now and store it securely. For security, it
                  will never be displayed again after you close this box.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 rounded-lg border border-[#F8FFE8]/20 bg-[#122720] px-3 py-2.5 text-sm font-mono text-[#E2FEA5] break-all">
                  {revealedPlainKey}
                </code>
                <button
                  type="button"
                  onClick={() => void copyText(revealedPlainKey, "API key copied")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E2FEA5] px-4 py-2.5 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2]"
                >
                  <Copy className="h-4 w-4" /> Copy Key
                </button>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeCreateDialog}
                  className="rounded-lg border border-[#F8FFE8]/20 px-4 py-2 text-sm text-[#F8FFE8] hover:bg-[#253e35]"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreate} className="space-y-4">
              <h2 className="text-lg font-semibold text-[#E2FEA5]">
                New Recruitment API Key
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm text-[#F8FFE8]/85">Key Name *</label>
                  <input
                    type="text"
                    required
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    placeholder="e.g., Internal ATS Sync"
                    className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm text-[#F8FFE8]/85">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                  />
                </div>
              </div>

              {jobs.length > 0 && (
                <div className="space-y-1.5">
                  <label className="text-sm text-[#F8FFE8]/85">
                    Restrict to specific jobs (optional — leave empty for all)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {jobs.map((job) => {
                      const checked = selectedJobIds.includes(job.id);
                      return (
                        <label
                          key={job.id}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs cursor-pointer ${
                            checked
                              ? "border-[#E2FEA5] bg-[#E2FEA5]/15 text-[#E2FEA5]"
                              : "border-[#F8FFE8]/15 bg-[#122720] text-[#F8FFE8]/80"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              setSelectedJobIds((prev) =>
                                e.target.checked
                                  ? [...prev, job.id]
                                  : prev.filter((id) => id !== job.id),
                              );
                            }}
                            className="accent-[#E2FEA5]"
                          />
                          {job.title}
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeCreateDialog}
                  className="rounded-lg border border-[#F8FFE8]/20 px-4 py-2 text-sm text-[#F8FFE8]/80 hover:bg-[#253e35]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-lg bg-[#E2FEA5] px-4 py-2 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2] disabled:opacity-50"
                >
                  {creating ? "Generating..." : "Create Key"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {error ? (
        <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
        </div>
      ) : keys.length === 0 ? (
        <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-8 text-center text-sm text-[#F8FFE8]/65">
          <KeyRound className="h-7 w-7 mx-auto mb-2 text-[#E2FEA5]/60" />
          No recruitment API keys created yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#F8FFE8]/15 bg-[#122720]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#F8FFE8]/15 text-xs uppercase text-[#F8FFE8]/55">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Prefix</th>
                <th className="px-4 py-3">Scope</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Last Used</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FFE8]/10">
              {keys.map((key) => {
                const status = statusOf(key);
                return (
                  <tr key={key.id}>
                    <td className="px-4 py-3 font-medium text-[#F8FFE8]">
                      {key.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#E2FEA5]">
                      {key.keyPrefix}...
                    </td>
                    <td className="px-4 py-3 text-xs text-[#F8FFE8]/75">
                      {key.allowedJobIds.length === 0
                        ? "All jobs"
                        : `${key.allowedJobIds.length} job(s)`}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          status === "ACTIVE"
                            ? "bg-[#E2FEA5]/20 text-[#E2FEA5]"
                            : "bg-red-500/20 text-red-200"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#F8FFE8]/65">
                      {new Date(key.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-[#F8FFE8]/65">
                      {key.lastUsedAt
                        ? new Date(key.lastUsedAt).toLocaleString()
                        : "Never"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {status === "ACTIVE" ? (
                        <button
                          type="button"
                          onClick={() => void handleRevoke(key)}
                          className="rounded border border-red-400/35 px-2.5 py-1 text-xs text-red-200 hover:bg-red-500/15"
                        >
                          Revoke
                        </button>
                      ) : (
                        <span className="text-xs text-[#F8FFE8]/40">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Collapsible Integration Guide */}
      <div className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-semibold text-[#E2FEA5]"
        >
          <span>External API Integration Guide (Server-to-Server)</span>
          {showGuide ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        {showGuide && (
          <div className="px-6 pb-6 space-y-4 text-sm text-[#F8FFE8]/85 border-t border-[#F8FFE8]/10 pt-4">
            <p>
              Authenticate every request with the header{" "}
              <code className="rounded bg-[#122720] px-1.5 py-0.5 text-[#E2FEA5]">
                X-API-Key: YOUR_API_KEY
              </code>
              . Never send API keys in query strings or browser code.
            </p>
            <p className="text-xs text-[#F8FFE8]/65">
              Base URL: <code className="text-[#F8FFE8]">{apiBase}</code>
            </p>

            {[
              { label: "List applications (cursor, limit<=100, jobId, status, updatedSince)", cmd: curlList },
              { label: "Get single application detail", cmd: curlDetail },
              { label: "Get single application with Base64 resume (rate-limited)", cmd: curlBase64 },
              { label: "Stream original resume file", cmd: curlResume },
            ].map((item) => (
              <div key={item.label} className="space-y-1.5">
                <p className="text-xs font-medium text-[#F8FFE8]/70">
                  {item.label}
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 rounded-lg bg-[#122720] border border-[#F8FFE8]/10 px-3 py-2 text-xs font-mono text-[#E2FEA5] overflow-x-auto">
                    {item.cmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => void copyText(item.cmd, "Command copied")}
                    className="rounded border border-[#F8FFE8]/20 p-2 text-[#F8FFE8]/75 hover:bg-[#253e35]"
                    aria-label={`Copy ${item.label}`}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
