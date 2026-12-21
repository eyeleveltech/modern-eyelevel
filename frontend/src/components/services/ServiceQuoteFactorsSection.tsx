import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceQuoteFactorsContent } from "@/types/serviceLanding";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

const DEFAULT_QUOTE_CLOSING_COPY =
  "Tell us what you need and we\u2019ll share the quote and schedule after a quick call.";

interface ServiceQuoteFactorsSectionProps {
  quoteFactors: ServiceQuoteFactorsContent;
}

/** What the quote depends on, leading straight into asking for one. */
export function ServiceQuoteFactorsSection({
  quoteFactors,
}: ServiceQuoteFactorsSectionProps) {
  const { factors, factorsInIntro } = quoteFactors;

  return (
    <section
      id="service-quote-factors"
      className="relative z-10 scroll-mt-20 bg-primary px-4 py-16 text-forest-deep md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-6">
          <ServiceSectionHeading
            heading={quoteFactors.heading}
            underline={quoteFactors.headingUnderline}
            intro={factorsInIntro ? undefined : quoteFactors.intro}
            arrangement="stack"
            tone="light"
          />
          <p className="mt-8 max-w-[50ch] font-bricolage text-lg font-semibold leading-relaxed md:text-xl">
            {quoteFactors.closingCopy || DEFAULT_QUOTE_CLOSING_COPY}
          </p>
          <Button asChild size="lg" className="group mt-7 h-auto min-h-14 max-w-full whitespace-normal py-3 bg-white">
            <a href={quoteFactors.ctaHref || "#service-lead-form-final"}>
              {quoteFactors.ctaText}
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        <div className="min-w-0 lg:col-span-6">
          {factorsInIntro ? (
            <p className="font-bricolage text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed">
              {quoteFactors.intro}
            </p>
          ) : (
            <ul className="border-t-2 border-forest-deep">
              {factors.map((factor) => (
                <li
                  key={factor.title}
                  className="border-b-2 border-forest-deep/20 py-5 font-bricolage text-xl font-medium leading-snug last:border-b-0 md:text-2xl md:leading-snug"
                >
                  {factor.description}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
