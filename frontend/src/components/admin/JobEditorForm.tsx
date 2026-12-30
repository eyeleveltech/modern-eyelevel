"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Eye,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { jobListings } from "@/data/careers";
import {
  CUSTOM_FIELD_TYPES,
  createAdminJob,
  getDefaultApplicationFormConfig,
  updateAdminJob,
  type AdminJobDetailDTO,
  type ApplicationFormConfig,
  type CustomFieldConfig,
  type CustomFieldType,
  type JobCustomSection,
  type JobMutationPayload,
  type JobStatus,
} from "@/lib/recruitmentApi";

// New jobs start with the location, company text and reasons to join that are
// the same for every role.
const STARTER_JOB = Object.values(jobListings)[0];

const toSlug = (input: string) =>
  input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const createLocalId = (prefix: string) =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}`;

function StringListEditor({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-[#F8FFE8]/90">{label}</label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#E2FEA5] hover:underline"
        >
          <Plus className="h-3.5 w-3.5" /> Add item
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-[#F8FFE8]/45">No items added yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = e.target.value;
                  onChange(next);
                }}
                placeholder={placeholder}
                className="flex-1 rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] placeholder:text-[#F8FFE8]/35 focus:border-[#E2FEA5] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="rounded-lg border border-red-400/30 p-2 text-red-300 hover:bg-red-500/15"
                aria-label={`Remove ${label} item`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function JobEditorForm({
  mode,
  initialJob,
}: {
  mode: "create" | "edit";
  initialJob?: AdminJobDetailDTO;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");

  const [title, setTitle] = useState(initialJob?.title ?? "");
  const [slug, setSlug] = useState(initialJob?.slug ?? "");
  const [department, setDepartment] = useState(initialJob?.department ?? "");
  const [employmentType, setEmploymentType] = useState(
    initialJob?.employmentType ?? "",
  );
  const [workMode, setWorkMode] = useState(initialJob?.workMode ?? "");
  const [location, setLocation] = useState(
    initialJob ? (initialJob.location ?? "") : (STARTER_JOB?.location ?? ""),
  );
  const [experience, setExperience] = useState(initialJob?.experience ?? "");
  const [deadline, setDeadline] = useState(
    initialJob?.applicationDeadline
      ? initialJob.applicationDeadline.slice(0, 10)
      : "",
  );
  const status: JobStatus = initialJob?.status ?? "DRAFT";

  const [shortDescription, setShortDescription] = useState(
    initialJob?.shortDescription ?? "",
  );
  const [aboutCompany, setAboutCompany] = useState(
    initialJob ? (initialJob.aboutCompany ?? "") : (STARTER_JOB?.aboutCompany ?? ""),
  );
  const [responsibilities, setResponsibilities] = useState<string[]>(
    initialJob?.responsibilities ?? [],
  );
  const [requirements, setRequirements] = useState<string[]>(
    initialJob?.requirements ?? [],
  );
  const [qualifications, setQualifications] = useState<string[]>(
    initialJob?.qualifications ?? [],
  );
  const [qualities, setQualities] = useState<string[]>(
    initialJob?.qualities ?? [],
  );
  const [whatYouGet, setWhatYouGet] = useState<string[]>(
    initialJob?.whatYouGet ?? [],
  );
  const [benefits, setBenefits] = useState<string[]>(
    initialJob?.benefits ?? STARTER_JOB?.benefits ?? [],
  );
  const [customSections, setCustomSections] = useState<JobCustomSection[]>(
    initialJob?.customSections ?? [],
  );

  const [formConfig, setFormConfig] = useState<ApplicationFormConfig>(
    initialJob?.applicationFormConfig ?? getDefaultApplicationFormConfig(),
  );

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) {
      setSlug(toSlug(value));
    }
  };

  const updateStandardField = (
    index: number,
    patch: Partial<ApplicationFormConfig["fields"][number]>,
  ) => {
    setFormConfig((prev) => {
      const next = [...prev.fields];
      const updated = { ...next[index], ...patch };
      if (!updated.visible) {
        updated.required = false;
      }
      next[index] = updated;
      return { ...prev, fields: next };
    });
  };

  const moveStandardField = (index: number, dir: -1 | 1) => {
    setFormConfig((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.fields.length) return prev;
      const next = [...prev.fields];
      const tmp = next[index];
      next[index] = next[target];
      next[target] = tmp;
      return {
        ...prev,
        fields: next.map((f, idx) => ({ ...f, order: idx + 1 })),
      };
    });
  };

  const addCustomField = () => {
    setFormConfig((prev) => ({
      ...prev,
      customFields: [
        ...prev.customFields,
        {
          id: createLocalId("q"),
          label: "New Question",
          type: "text",
          placeholder: "",
          visible: true,
          required: false,
          order: prev.customFields.length + 1,
        },
      ],
    }));
  };

  const updateCustomField = (
    index: number,
    patch: Partial<CustomFieldConfig>,
  ) => {
    setFormConfig((prev) => {
      const next = [...prev.customFields];
      const updated = { ...next[index], ...patch };
      if (!updated.visible) {
        updated.required = false;
      }
      if (updated.type === "select" && (!updated.options || updated.options.length === 0)) {
        updated.options = ["Option 1"];
      }
      next[index] = updated;
      return { ...prev, customFields: next };
    });
  };

  const moveCustomField = (index: number, dir: -1 | 1) => {
    setFormConfig((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.customFields.length) return prev;
      const next = [...prev.customFields];
      const tmp = next[index];
      next[index] = next[target];
      next[target] = tmp;
      return {
        ...prev,
        customFields: next.map((f, idx) => ({ ...f, order: idx + 1 })),
      };
    });
  };

  const removeCustomField = (index: number) => {
    setFormConfig((prev) => ({
      ...prev,
      customFields: prev.customFields
        .filter((_, idx) => idx !== index)
        .map((f, idx) => ({ ...f, order: idx + 1 })),
    }));
  };

  const submitJob = async (overrideStatus?: JobStatus) => {
    if (saving) return;
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      toast.error("Job title is required");
      return;
    }

    const nextStatus = overrideStatus ?? status;
    const cleanList = (arr: string[]) => arr.map((s) => s.trim()).filter(Boolean);

    const payload: JobMutationPayload = {
      title: trimmedTitle,
      slug: (slug.trim() || toSlug(trimmedTitle)) || undefined,
      department: department.trim() || null,
      employmentType: employmentType.trim() || null,
      workMode: workMode.trim() || null,
      location: location.trim() || null,
      experience: experience.trim() || null,
      shortDescription: shortDescription.trim() || null,
      aboutCompany: aboutCompany.trim() || null,
      responsibilities: cleanList(responsibilities),
      requirements: cleanList(requirements),
      qualifications: cleanList(qualifications),
      qualities: cleanList(qualities),
      whatYouGet: cleanList(whatYouGet),
      benefits: cleanList(benefits),
      customSections:
        customSections
          .map((s) => ({
            ...s,
            heading: s.heading.trim(),
            items: cleanList(s.items),
          }))
          .filter((s) => s.heading.length > 0) || null,
      applicationFormConfig: {
        version: formConfig.version || 1,
        fields: formConfig.fields.map((f, idx) => ({
          ...f,
          order: idx + 1,
          required: f.visible ? f.required : false,
        })),
        customFields: formConfig.customFields.map((cf, idx) => ({
          ...cf,
          label: cf.label.trim() || "Untitled Question",
          order: idx + 1,
          required: cf.visible ? cf.required : false,
          options:
            cf.type === "select"
              ? (cf.options ?? []).map((o) => o.trim()).filter(Boolean)
              : undefined,
        })),
      },
      status: nextStatus,
      applicationDeadline: deadline ? new Date(`${deadline}T23:59:59.000+05:30`).toISOString() : null,
      needsReview: nextStatus === "PUBLISHED" ? false : initialJob?.needsReview,
    };

    setSaving(true);
    try {
      if (mode === "create") {
        await createAdminJob(payload);
        toast.success(
          nextStatus === "PUBLISHED" ? "Job published" : "Draft saved",
        );
      } else if (initialJob) {
        await updateAdminJob(initialJob.id, payload);
        toast.success(
          nextStatus === "PUBLISHED" ? "Job updated & published" : "Job saved",
        );
      }
      router.push("/admin/jobs");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save job");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => router.push("/admin/jobs")}
            className="inline-flex items-center gap-2 text-sm text-[#F8FFE8]/70 hover:text-[#E2FEA5] mb-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Jobs
          </button>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">
            {mode === "create" ? "Create Job Opening" : `Edit: ${initialJob?.title}`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => router.push("/admin/jobs")}
            disabled={saving}
            className="rounded-lg border border-[#F8FFE8]/20 px-4 py-2 text-sm text-[#F8FFE8]/80 hover:bg-[#253e35]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void submitJob(status)}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E2FEA5]/40 px-4 py-2 text-sm font-medium text-[#E2FEA5] hover:bg-[#253e35] disabled:opacity-50"
          >
            <Save className="h-4 w-4" /> {saving ? "Saving..." : status === "DRAFT" ? "Save Draft" : "Save Changes"}
          </button>
          {status !== "PUBLISHED" && (
            <button
              type="button"
              onClick={() => void submitJob("PUBLISHED")}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E2FEA5] px-4 py-2 text-sm font-semibold text-[#173229] hover:bg-[#FCFAC2] disabled:opacity-50"
            >
              Publish Job
            </button>
          )}
        </div>
      </div>

      {initialJob?.needsReview && (
        <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-100 space-y-1">
            <p className="font-semibold">Flagged for Review</p>
            <p className="text-amber-100/80">
              {initialJob.reviewNotes ||
                "Please review this job's title, department, and description before publishing."}
            </p>
          </div>
        </div>
      )}

      {/* SECTION A: Job Information */}
      <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-5">
        <h2 className="text-lg font-semibold text-[#E2FEA5]">
          A. Job Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Job Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g., Senior Performance Marketer"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(toSlug(e.target.value));
              }}
              placeholder="auto-generated-from-title"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="e.g., Creative Design"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Employment Type</label>
            <input
              type="text"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              placeholder="e.g., Full-time · Internship"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Work Mode</label>
            <input
              type="text"
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              placeholder="e.g., On-site / Hybrid / Remote"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Chennai, India"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">Experience</label>
            <input
              type="text"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g., 0–2 years"
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-[#F8FFE8]/85">
              Application Deadline (Optional)
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* SECTION B: Job Description */}
      <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-5">
        <h2 className="text-lg font-semibold text-[#E2FEA5]">
          B. Job Description
        </h2>
        <p className="text-xs text-[#F8FFE8]/60">
          Same headings and order as the job page. Empty sections are left out,
          and the &quot;How to apply&quot; box is added for you.
        </p>

        <div className="space-y-1.5">
          <label className="text-sm text-[#F8FFE8]/85">
            About the role: short summary (also shown on the Careers list)
          </label>
          <textarea
            rows={2}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="One line about the job"
            className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-[#F8FFE8]/85">About the role: about EyeLevel</label>
          <textarea
            rows={4}
            value={aboutCompany}
            onChange={(e) => setAboutCompany(e.target.value)}
            placeholder="Optional company introduction"
            className="w-full rounded-lg border border-[#F8FFE8]/15 bg-[#122720] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
          />
        </div>

        <StringListEditor
          label="What you'll do"
          items={responsibilities}
          onChange={setResponsibilities}
          placeholder="Add a responsibility"
        />
        <StringListEditor
          label="What you get"
          items={whatYouGet}
          onChange={setWhatYouGet}
          placeholder="Add something they get"
        />
        <StringListEditor
          label="What we look for"
          items={requirements}
          onChange={setRequirements}
          placeholder="Add a requirement"
        />
        <StringListEditor
          label="Qualifications (optional)"
          items={qualifications}
          onChange={setQualifications}
          placeholder="Add a qualification"
        />
        <StringListEditor
          label="How you work"
          items={qualities}
          onChange={setQualities}
          placeholder="Add a quality"
        />

        <div className="space-y-3 pt-2 border-t border-[#F8FFE8]/10">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-[#F8FFE8]/90">
              Extra sections (optional)
            </label>
            <button
              type="button"
              onClick={() =>
                setCustomSections([
                  ...customSections,
                  { id: createLocalId("sec"), heading: "", items: [""] },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-[#E2FEA5] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" /> Add section
            </button>
          </div>
          {customSections.map((sec, sIdx) => (
            <div
              key={sec.id}
              className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-4 space-y-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) => {
                    const next = [...customSections];
                    next[sIdx] = { ...sec, heading: e.target.value };
                    setCustomSections(next);
                  }}
                  placeholder="Section heading"
                  className="flex-1 rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setCustomSections(customSections.filter((_, i) => i !== sIdx))
                  }
                  className="rounded-lg border border-red-400/30 p-2 text-red-300 hover:bg-red-500/15"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <StringListEditor
                label="Items"
                items={sec.items}
                onChange={(nextItems) => {
                  const next = [...customSections];
                  next[sIdx] = { ...sec, items: nextItems };
                  setCustomSections(next);
                }}
                placeholder="Add bullet item..."
              />
            </div>
          ))}
        </div>

        <StringListEditor
          label="Why work with us?"
          items={benefits}
          onChange={setBenefits}
          placeholder="Add a reason"
        />
      </section>

      {/* SECTION C: Application Form Settings */}
      <section className="rounded-2xl border border-[#F8FFE8]/15 bg-[#1b3a30] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[#E2FEA5]">
              C. Application Form Settings
            </h2>
            <p className="text-xs text-[#F8FFE8]/60">
              Starts with the same required fields as the current Apply form. Change them per job if you need to.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F8FFE8]/20 px-3 py-1.5 text-xs text-[#F8FFE8]/85 hover:bg-[#253e35]"
          >
            <Eye className="h-3.5 w-3.5" />
            {showPreview ? "Hide Preview" : "Preview Form"}
          </button>
        </div>

        <div className="space-y-2">
          {formConfig.fields.map((field, idx) => (
            <div
              key={field.key}
              className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_auto_auto] gap-3 items-center rounded-xl border border-[#F8FFE8]/10 bg-[#122720] p-3"
            >
              <input
                type="text"
                value={field.label}
                onChange={(e) =>
                  updateStandardField(idx, { label: e.target.value })
                }
                className="rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-2.5 py-1.5 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                aria-label={`${field.key} label`}
              />
              <input
                type="text"
                value={field.placeholder ?? ""}
                onChange={(e) =>
                  updateStandardField(idx, { placeholder: e.target.value })
                }
                placeholder="Optional placeholder"
                className="rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-2.5 py-1.5 text-sm text-[#F8FFE8] placeholder:text-[#F8FFE8]/35 focus:border-[#E2FEA5] focus:outline-none"
              />
              <label className="inline-flex items-center gap-1.5 text-xs text-[#F8FFE8]/80">
                <input
                  type="checkbox"
                  checked={field.visible}
                  onChange={(e) =>
                    updateStandardField(idx, { visible: e.target.checked })
                  }
                  className="accent-[#E2FEA5]"
                />
                Visible
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs text-[#F8FFE8]/80">
                <input
                  type="checkbox"
                  checked={field.visible && field.required}
                  disabled={!field.visible}
                  onChange={(e) =>
                    updateStandardField(idx, { required: e.target.checked })
                  }
                  className="accent-[#E2FEA5] disabled:opacity-40"
                />
                Required
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveStandardField(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 text-[#F8FFE8]/60 hover:text-[#E2FEA5] disabled:opacity-30"
                  aria-label="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStandardField(idx, 1)}
                  disabled={idx === formConfig.fields.length - 1}
                  className="p-1 text-[#F8FFE8]/60 hover:text-[#E2FEA5] disabled:opacity-30"
                  aria-label="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Questions */}
        <div className="pt-4 border-t border-[#F8FFE8]/10 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#F8FFE8]">
              Custom Questions
            </h3>
            <button
              type="button"
              onClick={addCustomField}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#253e35] border border-[#E2FEA5]/30 px-3 py-1.5 text-xs font-medium text-[#E2FEA5] hover:bg-[#2f4e43]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Field
            </button>
          </div>

          {formConfig.customFields.length === 0 ? (
            <p className="text-xs text-[#F8FFE8]/45">
              No custom questions configured.
            </p>
          ) : (
            <div className="space-y-3">
              {formConfig.customFields.map((cf, idx) => (
                <div
                  key={cf.id}
                  className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_150px_1fr_auto] gap-3 items-center">
                    <input
                      type="text"
                      value={cf.label}
                      onChange={(e) =>
                        updateCustomField(idx, { label: e.target.value })
                      }
                      placeholder="Question label"
                      className="rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                    />
                    <select
                      value={cf.type}
                      onChange={(e) =>
                        updateCustomField(idx, {
                          type: e.target.value as CustomFieldType,
                        })
                      }
                      className="rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                    >
                      {CUSTOM_FIELD_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={cf.placeholder ?? ""}
                      onChange={(e) =>
                        updateCustomField(idx, { placeholder: e.target.value })
                      }
                      placeholder="Optional placeholder"
                      className="rounded-lg border border-[#F8FFE8]/15 bg-[#173229] px-3 py-2 text-sm text-[#F8FFE8] focus:border-[#E2FEA5] focus:outline-none"
                    />
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveCustomField(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 text-[#F8FFE8]/60 hover:text-[#E2FEA5] disabled:opacity-30"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCustomField(idx, 1)}
                        disabled={idx === formConfig.customFields.length - 1}
                        className="p-1.5 text-[#F8FFE8]/60 hover:text-[#E2FEA5] disabled:opacity-30"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCustomField(idx)}
                        className="p-1.5 text-red-300 hover:bg-red-500/15 rounded"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {cf.type === "select" && (
                    <StringListEditor
                      label="Dropdown Options"
                      items={cf.options ?? []}
                      onChange={(opts) => updateCustomField(idx, { options: opts })}
                      placeholder="Option label"
                    />
                  )}

                  <div className="flex items-center gap-5 text-xs text-[#F8FFE8]/80">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={cf.visible}
                        onChange={(e) =>
                          updateCustomField(idx, { visible: e.target.checked })
                        }
                        className="accent-[#E2FEA5]"
                      />
                      Visible
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={cf.visible && cf.required}
                        disabled={!cf.visible}
                        onChange={(e) =>
                          updateCustomField(idx, { required: e.target.checked })
                        }
                        className="accent-[#E2FEA5] disabled:opacity-40"
                      />
                      Required
                    </label>
                    <span className="text-[#F8FFE8]/40 font-mono">
                      id: {cf.id}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {showPreview && (
          <div className="rounded-xl border border-[#E2FEA5]/30 bg-[#122720] p-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#E2FEA5]">
              Visible Applicant Form Preview
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#F8FFE8]/80">
              {formConfig.fields
                .filter((f) => f.visible)
                .map((f) => (
                  <div
                    key={f.key}
                    className="rounded-lg border border-[#F8FFE8]/10 bg-[#173229] px-3 py-2"
                  >
                    {f.label}
                    {f.required && <span className="text-[#E2FEA5] ml-1">*</span>}
                  </div>
                ))}
              {formConfig.customFields
                .filter((cf) => cf.visible)
                .map((cf) => (
                  <div
                    key={cf.id}
                    className="rounded-lg border border-[#E2FEA5]/20 bg-[#173229] px-3 py-2"
                  >
                    {cf.label}
                    {cf.required && <span className="text-[#E2FEA5] ml-1">*</span>}
                    <span className="ml-2 text-xs text-[#F8FFE8]/40">
                      ({cf.type})
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
