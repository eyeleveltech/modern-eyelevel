import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  healthcareIndustrySchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/industries/HEALTHCARE/HeroSection";
import { TheProblemSection } from "@/components/sections/industries/HEALTHCARE/TheProblemSection";
import { WhatWeDoSection } from "@/components/sections/industries/HEALTHCARE/WhatWeDoSection";
import { WhyEyeLevelSection } from "@/components/sections/industries/HEALTHCARE/WhyEyeLevelSection";
import { CTABandSection } from "@/components/sections/industries/HEALTHCARE/CTABandSection";

export const metadata: Metadata = buildMetadata({
  title:
    "Healthcare Marketing Agency Chennai | Hospital Marketing | Eyelevel Growth Studio",
  description:
    "Patient acquisition built on trust. SEO, social media, and performance marketing for specialty clinics and hospitals. Not product marketing — trust architecture.",
  keywords: [
    "healthcare marketing agency Chennai",
    "hospital marketing agency Chennai",
    "clinic marketing India",
    "patient acquisition agency",
    "healthcare digital marketing Chennai",
    "medical marketing agency India",
  ],
  image: "https://theeyelevelstudio.com/og/industries-1200x630.png",
  canonical: "https://theeyelevelstudio.com/industries/healthcare",
  url: "https://theeyelevelstudio.com/industries/healthcare",
});

export default function HealthcarePage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background selection:bg-brand-lime selection:text-black">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/industries/healthcare",
            name: "Healthcare Marketing Agency Chennai | Hospital Marketing | Eyelevel Growth Studio",
            description:
              "Patient acquisition built on trust. SEO, social media, and performance marketing for specialty clinics and hospitals. Not product marketing — trust architecture.",
          }),
          healthcareIndustrySchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Industries", url: "https://theeyelevelstudio.com/industries" },
            {
              name: "Healthcare",
              url: "https://theeyelevelstudio.com/industries/healthcare",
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
