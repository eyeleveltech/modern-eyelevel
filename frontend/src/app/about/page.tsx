import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import faqs from "@/data/faqs";
import {
  aboutPageSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/hooks/schemas";
import AboutHero from "@/components/sections/about/AboutHero";
import WhyEyeLevelExists from "@/components/sections/about/aboutWhyEyeLevelExists";
import Leadership from "@/components/sections/about/aboutLeadership";
import Beliefs from "@/components/sections/about/aboutBeliefs";
import Numbers from "@/components/sections/about/aboutNumbers";
import Location from "@/components/sections/about/aboutLocation";
import JoinUs from "@/components/sections/about/aboutJoinUs";

export const metadata: Metadata = buildMetadata({
  title: "About EyeLevel Growth Studio | Chennai Marketing Agency",
  description:
    "EyeLevel Growth Studio is a Chennai marketing and tech agency started by a marketing head who spent 15 years as the client. Meet the founders and team.",
  keywords: [
    "extended marketing team",
    "digital marketing agency Chennai",
    "client-side marketing leadership",
    "AI-powered growth studio Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/about-1200x630.png",
  canonical: "https://theeyelevelstudio.com/about",
  url: "https://theeyelevelstudio.com/about",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-secondary">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          aboutPageSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "About", url: "https://theeyelevelstudio.com/about" },
          ]),
          faqPageSchema(faqs["About Us"], {
            url: "https://theeyelevelstudio.com/about",
          }),
        ]}
      />
      <Header />
      <AboutHero />
      <WhyEyeLevelExists />
      <Leadership />
      <Beliefs />
      <Numbers />
      <Location />
      <JoinUs />
      <ServiceFaqSection faqs={faqs["About Us"]} />
      <EnhancedFooter showCTA={false} mascotBgClass="bg-background" />
    </div>
  );
}
