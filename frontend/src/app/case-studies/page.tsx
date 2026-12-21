import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CaseStudyGrid } from "@/components/caseStudies/CaseStudyGrid";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import Header from "@/components/layout/Header";
import { ServiceProcessSection } from "@/components/services/ServiceProcessSection";
import { buildHeroHeadingWords } from "@/components/services/headingUtils";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import {
  caseStudies,
} from "@/data/caseStudies";
import { breadcrumbSchema, webPageSchema } from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}/case-studies`;
const TITLE = "Case studies and client videos | EyeLevel Studio";
const DESCRIPTION =
  "See the work behind our clients’ ads, films, websites and social media. Watch the videos and read what EyeLevel did for each brand, step by step.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  canonical: PAGE_URL,
  url: PAGE_URL,
  image: `${ORIGIN}${caseStudies[0].fullVideo.poster}`,
});

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-secondary">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: TITLE,
            description: DESCRIPTION,
            type: "CollectionPage",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: caseStudies.map((study, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: study.heading,
                url: `${PAGE_URL}/${study.slug}`,
              })),
            },
          }),
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Case studies", url: PAGE_URL },
          ]),
        ]}
      />
      <Header />
      <main>
        <section className="relative overflow-hidden bg-secondary px-4 pt-28 pb-14 md:pt-36 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] text-forest-dark/60 motion-safe:animate-[spin_120s_linear_infinite] md:h-[560px] md:w-[560px]"
          >
            <Star18 className="h-full w-full" />
          </div>
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <GreenButton>Our work</GreenButton>
            <AnimatedHeroHeading
              as="h1"
              words={buildHeroHeadingWords(
                "Case studies: work we’ve done for brands in India and the UAE",
                "India and the UAE",
              )}
              className="mt-0 gap-x-3 pt-1 text-2xl sm:text-3xl md:mt-0 md:text-5xl lg:text-6xl"
            />
            <div className="mx-auto my-6 h-1 w-20 rounded-full bg-primary opacity-50" />
            <p className="mx-auto max-w-3xl font-bricolage text-base leading-relaxed text-foreground/85 md:text-xl">
              These are real projects from EyeLevel Growth Studio, our Chennai
              agency. Each case study has the video we made, a short version for
              social media and a plain account of what we did. You’ll find a
              sports body’s Instagram, a luxury property website, a brand
              identity, Meta lead ads for a cricket academy and an AI documentary
              for a newspaper’s 75th year.
            </p>
          </div>
        </section>

        <CaseStudyGrid />

        <ServiceProcessSection
          process={{
            heading: "How does EyeLevel work with a new client?",
            headingUnderline: "new client?",
            steps: [
              {
                description:
                  "A free 30-minute call to understand what you sell and who buys it.",
              },
              {
                description:
                  "We put together a plan with the channels, content and pages you need.",
              },
              {
                description:
                  "We make the content: shoots, AI videos and landing pages.",
              },
              {
                description:
                  "We run the ads and social media, and show you what’s working.",
              },
            ],
          }}
        />

        <section className="relative overflow-hidden bg-[#1a2f28] px-4 py-[100px]">
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <h2 className="mb-6 font-dela text-xl uppercase text-primary sm:text-2xl md:text-4xl lg:text-5xl">
              Want your brand on <WavyUnderline>this page</WavyUnderline> next?
            </h2>
            <p className="mx-auto mb-10 max-w-3xl font-bricolage text-base text-foreground/70 md:text-lg">
              Tell us what you need. After a quick call, we’ll share a plan, a
              quote and a schedule.
            </p>
            <Button
              asChild
              className="group h-12 w-full px-5 text-sm font-semibold sm:w-auto md:h-14 md:px-8 md:text-base"
            >
              <Link href="/booking">
                Book a free 30-minute call
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <EnhancedFooter showCTA={false} mascotBgClass="bg-[#1a2f28]" />
    </div>
  );
}
