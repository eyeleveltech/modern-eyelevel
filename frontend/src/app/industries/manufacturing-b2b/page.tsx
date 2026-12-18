import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  manufacturingB2BIndustrySchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/industries/MANUFACTURING B2B/HeroSection";
import { TheProblemSection } from "@/components/sections/industries/MANUFACTURING B2B/TheProblemSection";
import { WhatWeDoSection } from "@/components/sections/industries/MANUFACTURING B2B/WhatWeDoSection";
import { WhyEyeLevelSection } from "@/components/sections/industries/MANUFACTURING B2B/WhyEyeLevelSection";
import { CTABandSection } from "@/components/sections/industries/MANUFACTURING B2B/CTABandSection";

export const metadata: Metadata = buildMetadata({
  title:
    "Manufacturing Marketing Agency Chennai | B2B Marketing | Eyelevel Growth Studio",
  description:
    "LinkedIn, SEO, and content for Chennai and Coimbatore manufacturers. Your buyers moved online — we help them find you and choose you before the first call.",
  keywords: [
    "manufacturing marketing agency Chennai",
    "B2B marketing agency Chennai",
    "manufacturing digital marketing India",
    "industrial marketing agency",
    "Coimbatore B2B marketing",
    "manufacturing SEO India",
  ],
  image: "https://theeyelevelstudio.com/og/industries-1200x630.png",
  canonical: "https://theeyelevelstudio.com/industries/manufacturing-b2b",
  url: "https://theeyelevelstudio.com/industries/manufacturing-b2b",
});

export default function ManufacturingB2BPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background selection:bg-brand-lime selection:text-black">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/industries/manufacturing-b2b",
            name: "Manufacturing Marketing Agency Chennai | B2B Marketing | Eyelevel Growth Studio",
            description:
              "LinkedIn, SEO, and content for Chennai and Coimbatore manufacturers. Your buyers moved online — we help them find you and choose you before the first call.",
          }),
          manufacturingB2BIndustrySchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Industries", url: "https://theeyelevelstudio.com/industries" },
            {
              name: "Manufacturing and B2B",
              url: "https://theeyelevelstudio.com/industries/manufacturing-b2b",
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
