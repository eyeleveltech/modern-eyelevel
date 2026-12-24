import type { ReactNode } from "react";
import type { ServiceFinalCtaContent } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceFinalCTAProps {
  finalCta: ServiceFinalCtaContent;
  leadSource: string;
  /** The enquiry form. */
  children: ReactNode;
}

export function ServiceFinalCTA({
  finalCta,
  leadSource,
  children,
}: ServiceFinalCTAProps) {
  return (
    <section
      id="service-final-cta"
      className="section-pad relative z-10 bg-secondary"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-32 lg:col-span-6 lg:self-start">
            <h2 className="type-section text-primary">
              {renderHeadingWithUnderline(
                finalCta.heading,
                finalCta.headingUnderline,
              )}
            </h2>
            {finalCta.description.map((paragraph) => (
              <p
                key={paragraph}
                className="type-body mt-5 max-w-xl text-foreground/85"
              >
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          <div
            id="service-lead-form-final"
            data-form-slot="final"
            data-lead-source={leadSource}
            className="w-full scroll-mt-28 lg:col-span-6"
          >
            <div className="rounded-3xl border border-primary/20 bg-forest-deep p-6 shadow-xl md:p-8">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
