import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import { Button } from "@/components/ui/button";
import type {
  ServiceHeroContent,
  ServiceIdentityContent,
} from "@/types/serviceLanding";
import { PeekingMascot } from "./PeekingMascot";
import { buildHeroHeadingWords } from "./headingUtils";

interface ServiceHeroSectionProps {
  identity: ServiceIdentityContent;
  hero: ServiceHeroContent;
  leadSource: string;
  /** The short enquiry form. */
  children: ReactNode;
}

export function ServiceHeroSection({
  identity,
  hero,
  leadSource,
  children,
}: ServiceHeroSectionProps) {
  const headingWords = buildHeroHeadingWords(hero.heading, hero.headingUnderline);

  return (
    <section className="relative overflow-x-clip overflow-y-hidden bg-secondary px-4 pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-28 lg:pb-20">
      {/* Decorative rotating 18-point star motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] text-forest-dark/60 motion-safe:animate-[spin_120s_linear_infinite] md:h-[560px] md:w-[560px] lg:h-[700px] lg:w-[700px]"
      >
        <Star18 className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left column: primary value proposition */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-7 lg:pt-2">
            <div className="w-fit">
              <GreenButton align="start">{identity.eyebrow}</GreenButton>
            </div>

            <AnimatedHeroHeading
              as="h1"
              words={headingWords}
              className="mt-1 pt-4 [word-spacing:0.12em] md:mt-1 justify-start gap-x-3 text-[min(2.25rem,9.2vw)] leading-[1.1] sm:text-5xl lg:gap-y-1 lg:text-[2.75rem] xl:text-[3.2rem]"
            />

            <p className="type-lead mt-6 max-w-[34rem] text-pretty text-foreground/85">
              {hero.line}
            </p>

            <Button
              asChild
              size="lg"
              className="group mt-8 h-auto min-h-14 w-full max-w-full whitespace-normal py-3 sm:w-auto"
            >
              <a href={hero.ctaHref ?? "#service-lead-form-hero"}>
                {hero.ctaLabel}
                <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          {/* Right column on desktop / immediately after hero on mobile: lead form slot */}
          <div
            id="service-lead-form-hero"
            data-form-slot="hero"
            data-lead-source={leadSource}
            className="relative mt-16 w-full scroll-mt-44 lg:col-span-5 lg:mt-[4.5rem]"
          >
            <PeekingMascot className="absolute bottom-[calc(100%-6px)] right-8 w-28" />
            <div className="relative rounded-3xl bg-forest-deep p-6 shadow-brand-hover md:p-7">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
