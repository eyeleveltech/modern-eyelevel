import type { Metadata } from "next";
import FreeWebsitesClient from "@/components/pages/FreeWebsitesClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { FAQS } from "@/data/freeWebsites";
import {
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";

export const metadata: Metadata = buildMetadata({
  title: "3 Free Websites for Startups | EyeLevel Growth Studio",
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
  const pageUrl = "https://theeyelevelstudio.com/3-websites-free";

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: pageUrl,
            name: "3 Free Websites for Startups | EyeLevel Growth Studio",
            description:
              "We're building 3 real websites for 3 real startups, for free. No funding round, no discount code. Apply publicly, get your network behind you, and we'll pick the final three.",
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "3 Free Websites for Startups", url: pageUrl },
          ]),
          faqPageSchema(
            FAQS.map((item) => ({ question: item.q, answer: item.a })),
            { url: pageUrl },
          ),
        ]}
      />
      <FreeWebsitesClient />
    </>
  );
}
