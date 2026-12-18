import type { Metadata } from "next";
import PrivacyClient from "@/components/pages/PrivacyClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Eyelevel Growth Studio",
  description:
    "Privacy policy for Eyelevel Growth Studio. Learn how we collect, use, and protect your personal information when you use our website and services.",
  keywords: [
    "privacy policy",
    "data privacy",
    "personal data protection",
    "website privacy",
  ],
  canonical: "https://theeyelevelstudio.com/privacy-policy",
  url: "https://theeyelevelstudio.com/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        url="https://theeyelevelstudio.com/privacy-policy"
        title="Privacy Policy | Eyelevel Growth Studio"
        description="Privacy policy for Eyelevel Growth Studio. Learn how we collect, use, and protect your personal information when you use our website and services."
      />
      <PrivacyClient />
    </>
  );
}
