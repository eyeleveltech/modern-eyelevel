import { ArrowRight } from "lucide-react";
import GreenButton from "@/components/shared/GreenButton";
import { Button } from "@/components/ui/button";
import type { ServiceQuoteFactorsContent } from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

const DEFAULT_QUOTE_CLOSING_COPY =
  "Tell us what you need and we\u2019ll share the quote and schedule after a quick call.";

interface ServiceQuoteFactorsSectionProps {
  quoteFactors: ServiceQuoteFactorsContent;
}

export function ServiceQuoteFactorsSection({
  quoteFactors,
}: ServiceQuoteFactorsSectionProps) {
  const closingCopy = quoteFactors.closingCopy || DEFAULT_QUOTE_CLOSING_COPY;
  const ctaHref = quoteFactors.ctaHref || "#service-lead-form-final";

  return (
    <section
      id="service-quote-factors"
      className="relative z-10 bg-forest-deep px-4 py-16 md:py-[100px]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-14">
          <GreenButton>{quoteFactors.eyebrow || "Scope & Investment"}</GreenButton>
          <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
            {renderHeadingWithUnderline(
              quoteFactors.heading,
              quoteFactors.headingUnderline,
            )}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            {quoteFactors.intro}
          </p>
        </div>

        {quoteFactors.factors.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {quoteFactors.factors.map((factor, idx) => (
              <div
                key={`${factor.title}-${idx}`}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7"
              >
                <span className="mb-3 inline-block font-dela text-sm text-primary">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2.5 font-dela text-lg uppercase leading-snug text-foreground">
                  {factor.title}
                </h3>
                <p className="font-bricolage text-sm leading-relaxed text-foreground/75 md:text-base">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 rounded-3xl border border-primary/20 bg-secondary/40 p-6 text-center md:p-10">
          <p className="mx-auto max-w-2xl font-bricolage text-lg font-medium leading-relaxed text-foreground md:text-xl">
            {closingCopy}
          </p>
          <div className="mt-6">
            <Button asChild size="lg" className="group">
              <a href={ctaHref}>
                {quoteFactors.ctaText}
                <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
