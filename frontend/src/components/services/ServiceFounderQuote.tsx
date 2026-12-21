import { FounderPortrait } from "@/components/shared/FounderPortrait";

interface ServiceFounderQuoteProps {
  label: string;
  quote: string;
  attribution: string;
}

/** The founder standing on the section's bottom edge, in front of the brand star. */
export function ServiceFounderQuote({
  label,
  quote,
  attribution,
}: ServiceFounderQuoteProps) {
  return (
    <section className="relative z-10 overflow-hidden bg-background px-4 pt-16 md:pt-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:order-2 lg:col-span-7 lg:self-center lg:pb-24">
          <p className="font-dela text-lg uppercase text-primary md:text-xl">
            {label}
          </p>
          <blockquote className="mt-5 font-bricolage text-xl leading-relaxed text-foreground md:text-[1.7rem] md:leading-[1.5]">
            {quote}
          </blockquote>
          <figcaption className="mt-6 font-bricolage text-base font-semibold text-primary md:text-lg">
            {attribution}
          </figcaption>
        </figure>

        <FounderPortrait className="lg:order-1 lg:col-span-5" />
      </div>
    </section>
  );
}
