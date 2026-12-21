import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { chatgptAdsContent } from "@/data/services/chatgpt-ads";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${chatgptAdsContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: chatgptAdsContent.seo.title,
  description: chatgptAdsContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function ChatgptAdsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: chatgptAdsContent.schema.serviceName,
    description: chatgptAdsContent.schema.serviceDescription,
    serviceType: chatgptAdsContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: chatgptAdsContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: chatgptAdsContent.seo.title,
            description: chatgptAdsContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: chatgptAdsContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(chatgptAdsContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={chatgptAdsContent}
        customSections={{
          "after-hero": (
            <ServiceNarrativeSection
              blocks={[
                {
                  id: "why-testing-chatgpt-ads",
                  heading: "Why brands are testing ChatGPT ads now",
                  paragraphs: [
                    "People now use ChatGPT the way they used to use the first page of Google. They ask \"which CRM for a 20-person sales team\" or \"interior designers in Chennai for a 3BHK flat\", read the answer, and decide. A ChatGPT ad puts you in that moment.",
                    "It's early. Fewer brands are bidding, so you can learn what works before your competitors arrive. It's also early in the other sense: OpenAI says there are no performance benchmarks across industries yet. So we treat the start as a test with a clear budget cap and a clear question to answer.",
                  ],
                },
              ]}
            />
          ),
          "after-quote-factors": (
            <>
              <ServiceComparisonTable
                id="chatgpt-vs-google-vs-geo"
                heading="ChatGPT ads, Google Ads or AI search (GEO)?"
                caption="Comparison of ChatGPT ads, Google Search ads, and AI search (GEO)"
                columns={["", "ChatGPT ads", "Google Search ads", "AI search (GEO)"]}
                rows={[
                  [
                    "Where it shows",
                    "Below a ChatGPT answer",
                    "Above and below Google results",
                    "Inside the AI answer itself",
                  ],
                  [
                    "How it's triggered",
                    "Context of the conversation",
                    "Keywords",
                    "Your content and brand mentions",
                  ],
                  [
                    "How you pay",
                    "Impressions, clicks or conversion-optimised",
                    "Mostly clicks",
                    "No media cost, it's content and SEO work",
                  ],
                  [
                    "Best for",
                    "Buyers comparing options",
                    "Buyers searching for a product or service",
                    "Being the brand the AI recommends",
                  ],
                ]}
                footerNote="Most of our clients use more than one. We run Google and Meta ads and AI search too, so one team plans all three."
              />
              <ServiceNarrativeSection
                blocks={[
                  {
                    id: "why-eyelevel-chatgpt",
                    heading: "Why EyeLevel",
                    paragraphs: [
                      "ChatGPT ads are new for every agency. Nobody has years of case studies. What matters is the work around the ad: knowing what your buyer asks, building a page that answers it, and tracking where every lead came from and what it cost.",
                      "That's what we already do. We built ad landing pages and ran ads for Her Will after a 24-reel shoot. We run the website, SEO, Google Business Profile and ads for VERTX, a drone show company in the UAE. We run Google Ads for Right Hospitals in Chennai.",
                      "Akmal Rahman, our co-founder, spent 15 years on the client side in India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to build the agency he'd have wanted to hire.",
                    ],
                  },
                ]}
              />
            </>
          ),
        }}
      />
    </>
  );
}
