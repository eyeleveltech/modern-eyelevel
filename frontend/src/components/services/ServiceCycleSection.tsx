"use client";

import { useState, type CSSProperties } from "react";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

interface ServiceCycleSectionProps {
  id: string;
  heading: string;
  headingUnderline?: string;
  intro?: string;
  /** Line shown just above the steps. */
  stepsIntro?: string;
  steps: { title: string; description: string }[];
}

/** Ring radius in rem. The SVG below is drawn to the same size. */
const RADIUS = 17;

/**
 * Work that repeats. Desktop: a dial with one stop per step.
 * Phone: the same steps as a numbered list.
 */
export function ServiceCycleSection({
  id,
  heading,
  headingUnderline,
  intro,
  stepsIntro,
  steps,
}: ServiceCycleSectionProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      id={id}
      className="relative z-10 scroll-mt-20 bg-forest-deep px-4 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={heading}
          underline={headingUnderline}
          intro={intro}
        />
        {stepsIntro && (
          <p className="mt-10 font-bricolage text-lg font-semibold md:text-xl lg:text-center">
            {stepsIntro}
          </p>
        )}

        <div className="relative mt-4 lg:mt-16 lg:h-[38rem]">
          <svg
            aria-hidden="true"
            viewBox="0 0 340 340"
            className="absolute left-1/2 top-1/2 hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 -rotate-90 overflow-visible lg:block"
          >
            <circle cx="170" cy="170" r="138" className="fill-primary" />
            <circle
              cx="170"
              cy="170"
              r="170"
              fill="none"
              strokeWidth="2"
              className="stroke-white/20"
            />
            <circle
              cx="170"
              cy="170"
              r="170"
              fill="none"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - active / steps.length}
              className="stroke-primary motion-safe:transition-[stroke-dashoffset] motion-safe:duration-500 motion-safe:ease-out"
            />
          </svg>

          <ol>
            {steps.map((step, idx) => {
              const angle = (idx / steps.length) * 2 * Math.PI - Math.PI / 2;
              const x = Math.cos(angle) * RADIUS;
              const y = Math.sin(angle) * RADIUS;
              const isActive = active === idx;
              const labelSide =
                Math.abs(x) < 0.5
                  ? "lg:bottom-full lg:left-1/2 lg:mb-3 lg:-translate-x-1/2 lg:!max-w-none"
                  : x > 0
                    ? "lg:left-full lg:top-1/2 lg:ml-4 lg:-translate-y-1/2"
                    : "lg:right-full lg:top-1/2 lg:mr-4 lg:-translate-y-1/2";

              return (
                <li
                  key={step.title}
                  className="border-b border-white/15 py-5 lg:contents"
                >
                  <h3
                    style={
                      {
                        "--x": `${x.toFixed(2)}rem`,
                        "--y": `${y.toFixed(2)}rem`,
                      } as CSSProperties
                    }
                    className="lg:absolute lg:left-[calc(50%+var(--x))] lg:top-[calc(50%+var(--y))] lg:z-10 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    <button
                      type="button"
                      aria-controls={`${id}-${idx}`}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setActive(idx);
                      }}
                      onFocus={() => setActive(idx)}
                      onClick={() => setActive(idx)}
                      className="group relative flex items-center gap-4 rounded-full text-left outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary font-dela text-base transition-[background-color,color,transform] duration-300 lg:h-12 lg:w-12 ${
                          isActive
                            ? "bg-primary text-forest-deep lg:scale-125"
                            : "bg-primary text-forest-deep lg:bg-forest-deep lg:text-primary"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span
                        className={`font-dela text-lg uppercase leading-snug transition-colors duration-300 lg:absolute lg:w-max lg:max-w-[11rem] lg:text-balance lg:px-2 lg:py-3 lg:text-base xl:max-w-[15rem] xl:text-lg ${labelSide} ${
                          isActive
                            ? "lg:text-primary"
                            : "lg:text-foreground/70 lg:group-hover:text-foreground"
                        }`}
                      >
                        {step.title}
                      </span>
                    </button>
                  </h3>

                  <p
                    id={`${id}-${idx}`}
                    className={`mt-2 pl-[3.75rem] font-bricolage text-base leading-relaxed text-foreground/80 lg:pointer-events-none lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-[20rem] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:pl-0 lg:text-center lg:text-2xl lg:font-medium lg:leading-snug lg:text-forest-deep lg:transition-[opacity,visibility] lg:duration-300 ${
                      isActive
                        ? "lg:visible lg:opacity-100"
                        : "lg:invisible lg:opacity-0"
                    }`}
                  >
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
