import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import { Button } from "@/components/ui/button";
import type {
  ServiceHeroContent,
  ServiceIdentityContent,
} from "@/types/serviceLanding";
import { AgentOrbit } from "./AgentOrbit";
import { PeekingMascot } from "./PeekingMascot";
import { RichText } from "./RichText";
import { buildHeroHeadingWords } from "./headingUtils";

interface ServiceHeroSectionProps {
  identity: ServiceIdentityContent;
  hero: ServiceHeroContent;
  leadSource: string;
  /** The enquiry form. Not shown when the hero has a visual of its own. */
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
          className={`grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 ${
            hero.visual ? "lg:items-center" : "items-start"
          }`}
        >
          {/* Left column: primary value proposition */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-7 lg:pt-2">
            <div className="w-fit">
              <GreenButton align="start">{identity.eyebrow}</GreenButton>
            </div>

            <AnimatedHeroHeading
              as="h1"
              words={headingWords}
              className="mt-1 pt-4 [word-spacing:0.12em] md:mt-1 justify-start gap-x-3 text-[2rem] leading-[1.1] sm:text-5xl lg:gap-y-1 lg:text-[2.75rem] xl:text-[3.2rem]"
            />

            <p className="type-body mt-6 max-w-[62ch] text-foreground/85">
              {hero.directAnswer}
            </p>

            {hero.highlights.length > 0 && (
              <ul className="mt-6 grid max-w-2xl grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
                {hero.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="type-body-sm flex items-start gap-2.5 text-foreground/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="group h-auto min-h-14 max-w-full whitespace-normal py-3 w-full sm:w-auto">
                <a href={hero.ctaHref ?? "#service-lead-form-hero"}>
                  {hero.ctaLabel}
                  <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              {hero.secondaryLink && (
                <a
                  href={hero.secondaryLink.href}
                  className="flex items-center gap-2 font-bricolage font-medium text-primary transition-colors hover:text-primary/80"
                >
                  {hero.secondaryLink.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {hero.ctaNote && (
                <p className="type-body-sm text-foreground/85">
                  <RichText text={hero.ctaNote} />
                </p>
              )}
            </div>
          </div>

          {/* Right column on desktop / immediately after hero on mobile: lead form slot */}
          {hero.visual === "agents" ? (
            <AgentOrbit className="mx-auto w-full max-w-[22rem] md:max-w-[28rem] lg:col-span-5 lg:max-w-none" />
          ) : (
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
          )}
        </div>
      </div>
    </section>
  );
}
