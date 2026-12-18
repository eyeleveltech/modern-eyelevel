import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  organicMarketingSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/services/ORGANIC MARKETING/HeroSection";
import { IncludesSection } from "@/components/sections/services/ORGANIC MARKETING/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/ORGANIC MARKETING/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/ORGANIC MARKETING/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/ORGANIC MARKETING/IndustriesSection";
import { CTASection } from "@/components/sections/services/ORGANIC MARKETING/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Organic Marketing Agency | SEO, AEO & GEO | Eyelevel Growth Studio",
  description:
    "We optimize your digital presence so customers discover you naturally — on search engines, AI platforms, and maps. No ads needed.",
  keywords: [
    "SEO agency Chennai",
    "AI SEO agency India",
    "AEO agency",
    "GEO optimization India",
    "Google AI Overview optimization",
    "local SEO Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/organic-marketing",
  url: "https://theeyelevelstudio.com/services/organic-marketing",
});

export default function OrganicMarketingPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/organic-marketing",
            name: "Organic Marketing Agency | SEO, AEO & GEO | Eyelevel Growth Studio",
            description:
              "We optimize your digital presence so customers discover you naturally — on search engines, AI platforms, and maps. No ads needed.",
          }),
          organicMarketingSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Organic Marketing",
              url: "https://theeyelevelstudio.com/services/organic-marketing",
            },
          ]),
        ]}
      />
      <Header />
      <HeroSection />
      <IncludesSection />
      <WhoIsItForSection />
      <QuoteSection />
      <IndustriesSection />
      <CTASection />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
