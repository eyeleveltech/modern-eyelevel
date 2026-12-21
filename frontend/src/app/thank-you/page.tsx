import type { Metadata } from "next";
import { Suspense } from "react";
import ThankYouClient from "@/components/pages/ThankYouClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Thanks, we've got your message | EyeLevel Studio",
  description: "Your submission has been received by EyeLevel Growth Studio.",
  keywords: [
    "thank you page",
    "submission received",
    "consultation submitted",
    "lead form submitted",
  ],
  canonical: "https://theeyelevelstudio.com/thank-you",
  url: "https://theeyelevelstudio.com/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <>
      <JsonLd
        url="https://theeyelevelstudio.com/thank-you"
        title="Thanks, we've got your message | EyeLevel Studio"
        description="Your submission has been received by EyeLevel Growth Studio."
      />
      <Suspense fallback={<div className="min-h-screen bg-secondary" />}>
        <ThankYouClient />
      </Suspense>
    </>
  );
}
