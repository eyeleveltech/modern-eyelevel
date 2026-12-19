"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  fetchAdminApplicationById,
  getAdminResumeDownloadUrl,
  updateAdminApplicationStatus,
  type AdminApplicationDetailDTO,
  type ApplicationStatus,
} from "@/lib/recruitmentApi";

const APPLICATION_STATUSES: ApplicationStatus[] = [
  "NEW",
  "REVIEWING",
  "SHORTLISTED",
  "HIRED",
  "REJECTED",
];

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function AdminApplicationDetailPage() {
  const params = useParams<{ id: string }>();
  const [app, setApp] = useState<AdminApplicationDetailDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAdminApplicationById(params.id)
      .then((data) => {
        if (active) setApp(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load application",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params.id]);

  const handleStatusChange = async (next: ApplicationStatus) => {
    if (!app || updatingStatus) return;
    setUpdatingStatus(true);
    try {
      await updateAdminApplicationStatus(app.id, next);
      setApp({ ...app, status: next });
      toast.success(`Application marked ${next}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
      </div>
    );
  }

  if (error || !app) {
    return (
      <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200">
        {error || "Application not found"}
      </div>
    );
  }

  const fullName =
    [app.firstName, app.lastName].filter(Boolean).join(" ").trim() ||
    "Unnamed Applicant";
  const customFieldLabelMap = new Map(
    (app.formConfigSnapshot?.customFields ?? []).map((cf) => [cf.id, cf.label]),
  );

  const hasAddress =
    app.address && Object.values(app.address).some((v) => Boolean(v?.trim()));
  const hasReferral =
    app.referral && Object.values(app.referral).some((v) => Boolean(v?.trim()));
  const hasEmploymentInfo =
    app.isFresher !== null ||
    app.currentJobTitle ||
    app.currentSalary ||
    app.expectedSalary ||
    app.noticePeriod ||
    (app.experience && app.experience.length > 0);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link
          href="/admin/applications"
          className="inline-flex items-center gap-2 text-sm text-[#F8FFE8]/70 hover:text-[#E2FEA5] mb-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Applications
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FFE8]">{fullName}</h1>
            <p className="text-sm text-[#F8FFE8]/70">
              {app.jobTitleSnapshot} ·{" "}
              <span className="font-mono text-[#E2FEA5]">
                {app.referenceCode}
              </span>{" "}
              · {new Date(app.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={app.status}
              disabled={updatingStatus}
              onChange={(e) =>
                void handleStatusChange(e.target.value as ApplicationStatus)
              }
              className="rounded-lg border border-[#E2FEA5]/40 bg-[#122720] px-3 py-2 text-sm font-medium text-[#E2FEA5] focus:outline-none disabled:opacity-50"
            >
              {APPLICATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {app.hasResume && (
              <a
                href={getAdminResumeDownloadUrl(app.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E2FEA5] px-4 py-2 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Contact & Resume */}
      <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs uppercase text-[#F8FFE8]/50">Email</p>
          <p className="text-[#F8FFE8]">{app.email || "—"}</p>
        </div>
        <div>
          <p className="text-xs uppercase text-[#F8FFE8]/50">Mobile</p>
          <p className="text-[#F8FFE8]">{app.phone || "—"}</p>
        </div>
        {app.hasResume && (
          <div className="md:col-span-2">
            <p className="text-xs uppercase text-[#F8FFE8]/50">Resume File</p>
            <p className="text-[#F8FFE8]">
              {app.resumeOriginalName || "Attached resume"}
              {app.resumeSizeBytes
                ? ` (${Math.max(1, Math.round(app.resumeSizeBytes / 1024))} KB)`
                : ""}
            </p>
          </div>
        )}
      </section>

      {hasAddress && app.address && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-2 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Address
          </h2>
          <p className="text-[#F8FFE8]/85">
            {[
              app.address.street,
              app.address.city,
              app.address.state,
              app.address.zipCode,
              app.address.country,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </section>
      )}

      {app.education && app.education.length > 0 && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-3 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Education
          </h2>
          <div className="space-y-2">
            {app.education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#F8FFE8]/10 bg-[#122720] p-3"
              >
                <p className="font-medium text-[#F8FFE8]">
                  {edu.degree || "Qualification"}
                </p>
                <p className="text-[#F8FFE8]/70">
                  {[edu.institution, edu.year].filter(Boolean).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {hasEmploymentInfo && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-4 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Employment Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {app.isFresher !== null && (
              <div>
                <p className="text-xs text-[#F8FFE8]/50">Experience Level</p>
                <p className="text-[#F8FFE8]">
                  {app.isFresher ? "Fresher" : "Experienced"}
                </p>
              </div>
            )}
            {app.currentJobTitle && (
              <div>
                <p className="text-xs text-[#F8FFE8]/50">Current Job Title</p>
                <p className="text-[#F8FFE8]">{app.currentJobTitle}</p>
              </div>
            )}
            {app.currentSalary && (
              <div>
                <p className="text-xs text-[#F8FFE8]/50">Current Salary</p>
                <p className="text-[#F8FFE8]">{app.currentSalary}</p>
              </div>
            )}
            {app.expectedSalary && (
              <div>
                <p className="text-xs text-[#F8FFE8]/50">Expected Salary</p>
                <p className="text-[#F8FFE8]">{app.expectedSalary}</p>
              </div>
            )}
            {app.noticePeriod && (
              <div>
                <p className="text-xs text-[#F8FFE8]/50">Notice Period</p>
                <p className="text-[#F8FFE8]">{app.noticePeriod}</p>
              </div>
            )}
          </div>
          {app.experience && app.experience.length > 0 && (
            <div className="space-y-2 pt-2">
              {app.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#F8FFE8]/10 bg-[#122720] p-3"
                >
                  <p className="font-medium text-[#F8FFE8]">
                    {exp.title || "Role"}
                  </p>
                  <p className="text-[#F8FFE8]/70">
                    {[exp.company, exp.duration].filter(Boolean).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {app.socialLinks && app.socialLinks.length > 0 && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-3 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Social & Portfolio Links
          </h2>
          <ul className="space-y-2">
            {app.socialLinks.map((link, idx) => (
              <li key={idx}>
                {isSafeHttpUrl(link.url) ? (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E2FEA5] hover:underline break-all"
                  >
                    <span>{link.label || link.platform || "Link"}:</span>
                    <span>{link.url}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="text-[#F8FFE8]/70">{link.url}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasReferral && app.referral && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-2 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Referral Details
          </h2>
          <p className="text-[#F8FFE8]/85">
            {[
              app.referral.employeeName,
              app.referral.employeeCode,
              app.referral.employeeEmail,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </section>
      )}

      {app.customAnswers && Object.keys(app.customAnswers).length > 0 && (
        <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-3 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#E2FEA5]">
            Custom Questions
          </h2>
          <div className="space-y-3">
            {Object.entries(app.customAnswers).map(([key, value]) => (
              <div
                key={key}
                className="rounded-lg border border-[#F8FFE8]/10 bg-[#122720] p-3"
              >
                <p className="text-xs text-[#F8FFE8]/55">
                  {customFieldLabelMap.get(key) ?? key}
                </p>
                <p className="text-[#F8FFE8] mt-1 whitespace-pre-wrap">
                  {String(value)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
