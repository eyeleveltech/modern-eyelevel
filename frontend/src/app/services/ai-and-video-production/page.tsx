import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  aiAndVideoProductionSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/HeroSection";
import { IncludesSection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/IndustriesSection";
import { CTASection } from "@/components/sections/services/AI AND VIDEO PRODUCTION/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "AI & Video Production | TVCs, Reels & Motion Graphics | Eyelevel",
  description:
    "From cinematic TVCs to AI-assisted motion graphics, we produce video content that commands attention and drives action for screens big and small.",
  keywords: [
    "content marketing agency Chennai",
    "creative agency Chennai",
    "video production Chennai",
    "copywriting agency India",
    "brand content agency Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/ai-and-video-production",
  url: "https://theeyelevelstudio.com/services/ai-and-video-production",
});

export default function AiAndVideoProductionPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/ai-and-video-production",
            name: "AI & Video Production | TVCs, Reels & Motion Graphics | Eyelevel",
            description:
              "From cinematic TVCs to AI-assisted motion graphics, we produce video content that commands attention and drives action for screens big and small.",
          }),
          aiAndVideoProductionSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "AI & Video Production",
              url: "https://theeyelevelstudio.com/services/ai-and-video-production",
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
