import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  realEstateIndustrySchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/industries/REAL ESTATE/HeroSection";
import { TheProblemSection } from "@/components/sections/industries/REAL ESTATE/TheProblemSection";
import { WhatWeDoSection } from "@/components/sections/industries/REAL ESTATE/WhatWeDoSection";
import { WhyEyeLevelSection } from "@/components/sections/industries/REAL ESTATE/WhyEyeLevelSection";
import { CTABandSection } from "@/components/sections/industries/REAL ESTATE/CTABandSection";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Marketing Agency Chennai | Eyelevel Growth Studio",
  description:
    "Performance marketing, SEO, and content for real estate developers. Qualified site visits and bookings — not cheap form fills. Chennai's real estate marketing specialists.",
  keywords: [
    "real estate marketing agency Chennai",
    "property marketing agency Chennai",
    "real estate digital marketing India",
    "real estate lead generation Chennai",
    "real estate SEO India",
  ],
  image: "https://theeyelevelstudio.com/og/industries-1200x630.png",
  canonical: "https://theeyelevelstudio.com/industries/real-estate",
  url: "https://theeyelevelstudio.com/industries/real-estate",
});

export default function RealEstatePage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background selection:bg-brand-lime selection:text-black">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/industries/real-estate",
            name: "Real Estate Marketing Agency Chennai | Eyelevel Growth Studio",
            description:
              "Performance marketing, SEO, and content for real estate developers. Qualified site visits and bookings — not cheap form fills. Chennai's real estate marketing specialists.",
          }),
          realEstateIndustrySchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Industries", url: "https://theeyelevelstudio.com/industries" },
            {
              name: "Real Estate",
              url: "https://theeyelevelstudio.com/industries/real-estate",
            },
          ]),
        ]}
      />
      <Header />
      <main>
        <HeroSection />
        <TheProblemSection />
        <WhatWeDoSection />
        <WhyEyeLevelSection />
        <CTABandSection />
      </main>
      <EnhancedFooter showCTA={false} mascotBgClass="bg-secondary" />
    </div>
  );
}
