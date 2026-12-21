"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceProcessContent } from "@/types/serviceLanding";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

interface ServiceProcessSectionProps {
  process: ServiceProcessContent;
}

const COLUMNS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** A timeline that fills in as you scroll. All steps are readable without it. */
export function ServiceProcessSection({ process }: ServiceProcessSectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });
  const count = process.steps.length;

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setReached(value <= 0 ? 0 : Math.min(count, Math.floor(value * count) + 1));
  });

  if (!count) return null;

  return (
    <section
      id="service-process"
      className="relative z-10 scroll-mt-20 bg-card px-4 py-16 text-forest-deep md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={process.heading}
          underline={process.headingUnderline}
          intro={process.intro}
          tone="light"
        />

        <ol
          ref={listRef}
          className={`relative mt-10 grid gap-y-10 md:mt-16 lg:gap-x-8 ${COLUMNS[count] ?? "lg:grid-cols-4"}`}
        >
          <li
            aria-hidden="true"
            role="presentation"
            className="absolute bottom-0 left-[1.4rem] top-0 w-0.5 bg-forest-deep/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.4rem] lg:h-0.5 lg:w-auto"
          >
            <motion.span
              className="block h-full w-full origin-top bg-forest-deep lg:hidden"
              style={{ scaleY: scrollYProgress }}
            />
            <motion.span
              className="hidden h-full w-full origin-left bg-forest-deep lg:block"
              style={{ scaleX: scrollYProgress }}
            />
          </li>

          {process.steps.map((step, idx) => {
            const isReached = idx < reached;

            return (
              <li key={idx} className="relative flex gap-5 lg:block">
                <span
                  className={`flex h-[2.8rem] w-[2.8rem] shrink-0 items-center justify-center rounded-full border-2 border-forest-deep font-dela text-base transition-colors duration-500 ${
                    isReached
                      ? "bg-forest-deep text-primary"
                      : "bg-card text-forest-deep"
                  }`}
                >
                  {step.stepNumber ?? idx + 1}
                </span>
                <div className="pt-1.5 lg:pt-7">
                  {step.title && (
                    <h3 className="mb-2.5 text-balance font-dela text-lg uppercase leading-snug lg:text-base xl:text-lg">
                      {step.title}
                    </h3>
                  )}
                  <p className="max-w-[55ch] font-bricolage text-base leading-relaxed text-forest-deep/80">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {(process.closingCopy || process.ctaText) && (
          <div className="mt-14 flex flex-col items-start gap-6 border-t-2 border-forest-deep/15 pt-8 md:flex-row md:items-center md:justify-between">
            {process.closingCopy && (
              <p className="max-w-[60ch] font-bricolage text-lg leading-relaxed">
                {process.closingCopy}
              </p>
            )}
            {process.ctaText && (
              <Button asChild size="lg" className="group h-auto min-h-14 max-w-full whitespace-normal py-3 shrink-0">
                <a href={process.ctaHref || "/booking"}>
                  {process.ctaText}
                  <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
