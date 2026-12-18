import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import { Button } from "@/components/ui/button";
import type {
  ServiceFormConfig,
  ServiceHeroContent,
  ServiceIdentityContent,
} from "@/types/serviceLanding";
import { buildHeroHeadingWords } from "./headingUtils";

interface ServiceHeroSectionProps {
  identity: ServiceIdentityContent;
  hero: ServiceHeroContent;
  formConfig: ServiceFormConfig;
  heroFormSlot?: ReactNode;
}

export function ServiceHeroSection({
  identity,
  hero,
  formConfig,
  heroFormSlot,
}: ServiceHeroSectionProps) {
  const headingWords = buildHeroHeadingWords(hero.heading, hero.headingUnderline);
  const ctaHref = hero.ctaHref || "#service-lead-form-hero";

  return (
    <section className="relative overflow-x-clip overflow-y-hidden bg-secondary px-4 pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-28 lg:pb-20">
      {/* Decorative rotating 18-point star motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] text-forest-dark/60 motion-safe:animate-[spin_120s_linear_infinite] md:h-[560px] md:w-[560px] lg:h-[700px] lg:w-[700px]"
      >
        <Star18 className="h-full w-full" />
      </div>

      {/* Subtle brand glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/4 h-[480px] w-[480px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[380px] w-[380px] rounded-full bg-primary/5 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: primary value proposition */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:pt-2 lg:text-left">
            <div className="w-fit">
              <GreenButton align="start">{identity.eyebrow}</GreenButton>
            </div>

            <AnimatedHeroHeading
              as="h1"
              words={headingWords}
              className="mt-0 pt-1 text-3xl leading-[1.12] sm:text-4xl lg:justify-start lg:text-[2.75rem] xl:text-5xl"
            />

            <div className="my-5 h-1 w-20 rounded-full bg-primary opacity-50" />

            <p className="max-w-2xl font-bricolage text-base leading-relaxed text-foreground/85 md:text-lg">
              {hero.directAnswer}
            </p>

            {hero.highlights && hero.highlights.length > 0 && (
              <ul className="mt-6 grid max-w-2xl grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
                {hero.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 font-bricolage text-sm text-foreground/80 md:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row lg:items-start">
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <a href={ctaHref}>
                  {hero.ctaLabel}
                  <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right column on desktop / immediately after hero on mobile: lead form slot */}
          <div
            id="service-lead-form-hero"
            data-form-slot="hero"
            data-lead-source={formConfig.leadSource}
            className="w-full scroll-mt-28 lg:col-span-5"
          >
            <div className="rounded-3xl border border-primary/20 bg-forest-deep/90 p-6 shadow-xl backdrop-blur-sm md:p-7">
              {heroFormSlot ?? (
                <div className="space-y-4 font-bricolage">
                  <p className="font-dela text-lg uppercase text-primary md:text-xl">
                    Request a Scope &amp; Call
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/75">
                    Lead form slot reserved for {identity.name} (
                    {formConfig.budgetOptional
                      ? "budget optional"
                      : "budget range enabled"}
                    ).
                  </p>
                  <div
                    aria-hidden="true"
                    className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-foreground/50"
                  >
                    <div className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                      Name · Phone · Email · Company
                    </div>
                    <div className="h-16 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                      {formConfig.messagePlaceholder}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
