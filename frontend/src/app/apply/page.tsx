import type { Metadata } from "next";
import { Suspense } from "react";
import ApplyClient from "@/components/pages/ApplyClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { isRecruitmentEnabledServer } from "@/lib/recruitmentApi";

export const metadata: Metadata = buildMetadata({
  title: "Apply for Careers | Eyelevel Growth Studio",
  description: "Submit your application to join Eyelevel Growth Studio team.",
  keywords: [
    "apply for marketing job",
    "career application",
    "eyelevel studio application",
    "creative agency application",
    "job application form",
  ],
  canonical: "https://theeyelevelstudio.com/apply",
  url: "https://theeyelevelstudio.com/apply",
});

export default function ApplyPage() {
  const recruitmentEnabled = isRecruitmentEnabledServer();

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        url="https://theeyelevelstudio.com/apply"
        title="Apply for Careers | Eyelevel Growth Studio"
        description="Submit your application to join Eyelevel Growth Studio team."
      />
      <Suspense fallback={<div className="min-h-screen bg-secondary" />}>
        <ApplyClient recruitmentEnabled={recruitmentEnabled} />
      </Suspense>
    </>
  );
}
