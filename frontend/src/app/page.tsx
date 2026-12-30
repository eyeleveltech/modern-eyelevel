import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/home/Hero";
import ClientLogos from "@/components/sections/home/ClientLogos";
import ServicesSection from "@/components/sections/home/ServicesSection";
import ClientWork from "@/components/sections/home/ClientWork";
import FounderSection from "@/components/sections/home/FounderSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import AISearchSection from "@/components/sections/home/AISearchSection";
import CTABand from "@/components/sections/home/CTABand";
import HomeFaq from "@/components/sections/home/HomeFaq";
import home from "@/components/sections/home/Home.module.css";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  faqPageSchema,
  homePageSchema,
  homeServicesSchema,
  breadcrumbSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Digital Marketing Agency in Chennai | EyeLevel Studio",
  socialTitle: "Fire your ad agency | EyeLevel Growth Studio",
  description:
    "EyeLevel Growth Studio in Chennai runs your ads, social media, AI videos and SEO, and builds your websites and AI agents. One team. Book a free call.",
  keywords: [
    "digital marketing agency Chennai",
    "performance marketing agency Chennai",
    "AI video production Chennai",
    "SEO AEO GEO agency",
    "web and app development Chennai",
  ],
  canonical: "https://theeyelevelstudio.com/",
  url: "https://theeyelevelstudio.com/",
});

// Follows the approved Home page design (EyeLevel_Homepage_Final.html).
export default function HomePage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          homePageSchema,
          homeServicesSchema,
          faqPageSchema(faqs["Home"], {
            url: "https://theeyelevelstudio.com/",
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
          ]),
        ]}
      />
      <div className="min-h-screen bg-background overflow-x-clip">
        <Header wide />
        <main className={home.home}>
          <Hero />
          <ClientLogos />
          <ClientWork />
          <ServicesSection />
          <FounderSection />
          <ProcessSection />
          <AISearchSection />
          <HomeFaq faqs={faqs["Home"]} />
          <CTABand />
        </main>
        <EnhancedFooter showCTA={false} showMascots={false} />
      </div>
    </>
  );
}
