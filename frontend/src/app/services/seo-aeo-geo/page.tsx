import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { seoAeoGeoContent } from "@/data/services/seo-aeo-geo";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${seoAeoGeoContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: seoAeoGeoContent.seo.title,
  description: seoAeoGeoContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function SeoAeoGeoPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: seoAeoGeoContent.schema.serviceName,
    description: seoAeoGeoContent.schema.serviceDescription,
    serviceType: seoAeoGeoContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: seoAeoGeoContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: seoAeoGeoContent.seo.title,
            description: seoAeoGeoContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: seoAeoGeoContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(seoAeoGeoContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={seoAeoGeoContent}
        customSections={{
          "after-hero": (
            <ServiceComparisonTable
              id="seo-vs-aeo-vs-geo"
              heading="What is the difference between SEO, AEO and GEO?"
              intro="SEO helps your pages rank on Google and Bing. AEO helps your answers get picked for featured snippets, AI Overviews and voice results. GEO helps your brand get named and linked in AI chat answers from ChatGPT, Gemini, Claude and Perplexity. Most of the work behind the three is the same. You need a fast website that search bots can read, pages that answer real questions in the first two lines, and mentions on websites people trust. All three matter now, because a lot of buyers read the AI answer and never scroll down to the blue links."
              caption="Comparison of SEO, AEO, and GEO"
              columns={["", "SEO", "AEO", "GEO"]}
              rows={[
                [
                  "Where you show up",
                  "Google and Bing results",
                  "Featured snippets, AI Overviews, voice assistants",
                  "ChatGPT, Gemini, Claude, Perplexity, Copilot answers",
                ],
                [
                  "What wins",
                  "Relevance, links, site health",
                  "A clear, direct answer near the top of the page",
                  "Facts, sources and brand mentions across the web",
                ],
                [
                  "How we measure it",
                  "Rankings, clicks, leads",
                  "Snippet and AI Overview wins",
                  "Citations and mentions in AI answers",
                ],
              ]}
            />
          ),
          "after-proof": (
            <ServiceNarrativeSection
              blocks={[
                {
                  id: "vertx-found-online",
                  heading: "How we got VERTX found online",
                  paragraphs: [
                    "VERTX runs drone light shows in the UAE. We built their website, set up SEO and their Google Business Profile, and ran their ads, so people searching for drone shows in the UAE find VERTX on Google and on Maps.",
                  ],
                },
              ]}
            />
          ),
          "after-process": (
            <ServiceNarrativeSection
              blocks={[
                {
                  id: "measure-ai-mentions",
                  heading: "How do you know if ChatGPT and Google AI mention you?",
                  paragraphs: [
                    "The same way you track rankings: a fixed list of questions, checked every month. We take the real questions your buyers ask, run them through ChatGPT, Gemini, Perplexity and Google AI Overviews, and record which businesses get named and linked.",
                    "We add the platforms' own data where it exists. Bing Webmaster Tools now shows how often Copilot and Bing AI answers cite your pages ([Bing's announcement](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)). GA4 shows the visits that come from chatgpt.com, perplexity.ai and gemini.google.com, and your form tells us which of those visits turned into leads.",
                  ],
                },
              ]}
            />
          ),
        }}
      />
    </>
  );
}
