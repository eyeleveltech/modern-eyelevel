import type { Metadata } from "next";
import { Suspense } from "react";
import ApplyClient from "@/components/pages/ApplyClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { isRecruitmentEnabledServer } from "@/lib/recruitmentApi";

// Read RECRUITMENT_ENABLED on every visit. Saved at build time, this page kept
// saying "Position Closed" after hiring was switched on.
export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Apply for Careers | EyeLevel Growth Studio",
  description: "Send a general application to EyeLevel Growth Studio in Chennai, or apply for an open role.",
  keywords: [
    "apply for marketing job",
    "career application",
    "eyelevel studio application",
    "creative agency application",
    "job application form",
  ],
  canonical: "https://theeyelevelstudio.com/apply",
  url: "https://theeyelevelstudio.com/apply",
  // A form page with nothing to rank for; people reach it from Careers.
  noindex: true,
});

export default function ApplyPage() {
  const recruitmentEnabled = isRecruitmentEnabledServer();

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        url="https://theeyelevelstudio.com/apply"
        title="Apply for Careers | EyeLevel Growth Studio"
        description="Send a general application to EyeLevel Growth Studio in Chennai, or apply for an open role."
      />
      <Suspense fallback={<div className="min-h-screen bg-secondary" />}>
        <ApplyClient recruitmentEnabled={recruitmentEnabled} />
      </Suspense>
    </>
  );
}
