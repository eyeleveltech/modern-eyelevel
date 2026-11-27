import type { Metadata } from "next";
import FreeWebsitesClient from "@/components/pages/FreeWebsitesClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "3 Free Websites for Startups | Eyelevel Growth Studio",
  description:
    "We're building 3 real websites for 3 real startups, for free. No funding round, no discount code. Apply publicly, get your network behind you, and we'll pick the final three.",
  keywords: [
    "free website for startups",
    "free startup website design",
    "startup website giveaway India",
    "free web design Chennai",
  ],
  canonical: "https://theeyelevelstudio.com/3-websites-free",
  url: "https://theeyelevelstudio.com/3-websites-free",
});

export default function FreeWebsitesPage() {
  return (
    <>
      <JsonLd
        url="https://theeyelevelstudio.com/3-websites-free"
        title="3 Free Websites for Startups | Eyelevel Growth Studio"
        description="We're building 3 real websites for 3 real startups, for free. No funding round, no discount code. Apply publicly, get your network behind you, and we'll pick the final three."
      />
      <FreeWebsitesClient />
    </>
  );
}
