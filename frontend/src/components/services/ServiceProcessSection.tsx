import GreenButton from "@/components/shared/GreenButton";
import type { ServiceProcessContent } from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceProcessSectionProps {
  process: ServiceProcessContent;
}

export function ServiceProcessSection({ process }: ServiceProcessSectionProps) {
  if (!process.steps.length) return null;

  return (
    <section
      id="service-process"
      className="relative z-10 bg-secondary px-4 py-16 md:py-[100px]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <GreenButton>How We Work</GreenButton>
          <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
            {renderHeadingWithUnderline(
              process.heading,
              process.headingUnderline,
            )}
          </h2>
          {process.intro && (
            <p className="mx-auto mt-5 max-w-3xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
              {process.intro}
            </p>
          )}
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, idx) => {
            const label = String(step.stepNumber ?? idx + 1).padStart(2, "0");

            return (
              <li
                key={`${step.title}-${idx}`}
                className="relative flex flex-col rounded-3xl border border-white/10 bg-forest-deep/80 p-6 md:p-7"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/15 font-dela text-base text-primary">
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-white/10 lg:block"
                  />
                </div>
                <h3 className="mb-3 font-dela text-lg uppercase leading-snug text-foreground">
                  {step.title}
                </h3>
                <p className="font-bricolage text-sm leading-relaxed text-foreground/75 md:text-base">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
