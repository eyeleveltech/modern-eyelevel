"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Handshake } from "lucide-react";
import type { ServiceRelayContent } from "@/types/serviceLanding";
import { agentIcons } from "./agentIcons";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

/**
 * One job passed along a chain. The line fills as you scroll, and the step a
 * person does stands out from the ones the agents do.
 */
export function ServiceRelaySection({
  relay,
  surface,
}: {
  relay: ServiceRelayContent;
  surface: Surface;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const count = relay.steps.length;

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setReached(value <= 0 ? 0 : Math.min(count, Math.floor(value * count) + 1));
  });

  return (
    <section
      id={relay.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <ServiceSectionHeading
              heading={relay.heading}
              underline={relay.headingUnderline}
              intro={relay.intro}
              arrangement="stack"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol ref={listRef} className="relative space-y-4">
            <li
              aria-hidden="true"
              role="presentation"
              className="absolute bottom-10 left-7 top-10 w-0.5 -translate-x-1/2 bg-white/15 md:left-8"
            >
              <motion.span
                className="block h-full w-full origin-top bg-primary"
                style={{ scaleY: scrollYProgress }}
              />
            </li>

            {relay.steps.map((step, idx) => {
              const isPerson = step.icon === "person";
              const Icon = step.icon === "person" ? Handshake : agentIcons[step.icon];
              const isReached = idx < reached;

              return (
                <li key={step.text} className="relative flex items-center gap-5 md:gap-7">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 md:h-16 md:w-16 ${
                      isPerson
                        ? "border-brand-yellow bg-brand-yellow text-forest-deep"
                        : isReached
                          ? "border-primary bg-primary text-forest-deep"
                          : `border-primary/50 text-primary ${surface}`
                    }`}
                  >
                    <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} />
                  </span>
                  <p
                    className={`type-body flex-1 rounded-3xl px-6 py-5 font-medium text-foreground md:px-8 md:py-6 ${panelOn(surface)} ${
                      isPerson
                        ? "border-2 border-brand-yellow"
                        : "border border-white/10"
                    }`}
                  >
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="type-body mt-8 max-w-[60ch] text-foreground/85">
            {relay.outro}
          </p>
        </div>
      </div>
    </section>
  );
}
