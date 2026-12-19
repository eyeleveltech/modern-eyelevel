import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  performanceMarketingSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import FAQSection from "@/components/sections/shared/FAQSection";
import { HeroSection } from "@/components/sections/services/PERFORMANCE MARKETING/HeroSection";
import { IncludesSection } from "@/components/sections/services/PERFORMANCE MARKETING/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/PERFORMANCE MARKETING/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/PERFORMANCE MARKETING/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/PERFORMANCE MARKETING/IndustriesSection";
import { CTASection } from "@/components/sections/services/PERFORMANCE MARKETING/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Performance Marketing Agency in Chennai | EyeLevel",
  description:
    "EyeLevel runs Google, Meta and LinkedIn ads for brands in India, the UAE and the US. Flat monthly fee, tracking set up first, leads traced to sales.",
  keywords: [
    "performance marketing agency Chennai",
    "Meta Ads agency Chennai",
    "Google Ads agency Chennai",
    "digital advertising Chennai",
    "performance marketing India",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/performance-marketing",
  url: "https://theeyelevelstudio.com/services/performance-marketing",
});

export default function PerformanceMarketingPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/performance-marketing",
            name: "Performance Marketing Agency in Chennai | EyeLevel",
            description:
              "EyeLevel runs Google, Meta and LinkedIn ads for brands in India, the UAE and the US. Flat monthly fee, tracking set up first, leads traced to sales.",
          }),
          performanceMarketingSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Performance Marketing",
              url: "https://theeyelevelstudio.com/services/performance-marketing",
            },
          ]),
          faqPageSchema(faqs["Performance Marketing"], {
            url: "https://theeyelevelstudio.com/services/performance-marketing",
          }),
        ]}
      />
      <Header />
      <HeroSection />
      <IncludesSection />
      <WhoIsItForSection />
      <QuoteSection />
      <IndustriesSection />
      <FAQSection faqs={faqs["Performance Marketing"]} bgClass="bg-background" />
      <CTASection />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
