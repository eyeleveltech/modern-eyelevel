import type { ReactNode } from "react";
import GreenButton from "@/components/shared/GreenButton";
import type {
  ServiceFinalCtaContent,
  ServiceFormConfig,
  ServiceIdentityContent,
} from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceFinalCTAProps {
  identity: ServiceIdentityContent;
  finalCta: ServiceFinalCtaContent;
  formConfig: ServiceFormConfig;
  headingSlot?: ReactNode;
  copySlot?: ReactNode;
  finalFormSlot?: ReactNode;
}

export function ServiceFinalCTA({
  identity,
  finalCta,
  formConfig,
  headingSlot,
  copySlot,
  finalFormSlot,
}: ServiceFinalCTAProps) {
  return (
    <section
      id="service-final-cta"
      className="relative z-10 bg-secondary px-4 py-16 md:py-[100px]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-6 lg:pt-4 lg:text-left">
            <div className="w-fit mx-auto lg:mx-0">
              <GreenButton align="start">
                {finalCta.eyebrow || "Get Started"}
              </GreenButton>
            </div>

            {headingSlot ?? (
              <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
                {renderHeadingWithUnderline(
                  finalCta.heading,
                  finalCta.headingUnderline,
                )}
              </h2>
            )}

            {copySlot ?? (
              <p className="mt-5 max-w-xl font-bricolage text-base leading-relaxed text-foreground/80 mx-auto lg:mx-0 md:text-lg">
                {finalCta.description}
              </p>
            )}
          </div>

          <div
            id="service-lead-form-final"
            data-form-slot="final"
            data-lead-source={formConfig.leadSource}
            className="w-full scroll-mt-28 lg:col-span-6"
          >
            <div className="rounded-3xl border border-primary/20 bg-forest-deep p-6 shadow-xl md:p-8">
              {finalFormSlot ?? (
                <div className="space-y-4 font-bricolage">
                  <p className="font-dela text-lg uppercase text-primary md:text-xl">
                    Start With a Scope Conversation
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/75">
                    Final CTA lead form slot reserved for {identity.name}.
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
