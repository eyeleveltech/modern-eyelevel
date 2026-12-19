import type { Metadata } from "next";
import TermsClient from "@/components/pages/TermsClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms and Conditions | EyeLevel Growth Studio",
  description:
    "Learn how Eyelevel Growth Studio collects, uses, and protects your personal data across our website and services.",
  keywords: [
    "terms and conditions",
    "website terms",
    "service terms",
    "eyelevel studio terms",
    "legal terms",
  ],
  canonical: "https://theeyelevelstudio.com/terms-and-condition",
  url: "https://theeyelevelstudio.com/terms-and-condition",
});

export default function TermsPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        url="https://theeyelevelstudio.com/terms-and-condition"
        title="Terms and Conditions | EyeLevel Growth Studio"
        description="Learn how Eyelevel Growth Studio collects, uses, and protects your personal data across our website and services."
      />
      <TermsClient />
    </>
  );
}
