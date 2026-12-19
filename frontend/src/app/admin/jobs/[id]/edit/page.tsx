"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { JobEditorForm } from "@/components/admin/JobEditorForm";
import { fetchAdminJobById, type AdminJobDetailDTO } from "@/lib/recruitmentApi";

export default function EditJobPage() {
  const params = useParams<{ id: string }>();
  const [job, setJob] = useState<AdminJobDetailDTO | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchAdminJobById(params.id)
      .then((data) => {
        if (active) setJob(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load job");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200">
        {error || "Job not found"}
      </div>
    );
  }

  return <JobEditorForm mode="edit" initialJob={job} />;
}
