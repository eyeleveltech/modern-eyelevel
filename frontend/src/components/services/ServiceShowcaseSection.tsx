"use client";

import { useState } from "react";
import type { ServiceShowcaseContent } from "@/types/serviceLanding";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";


/**
 * Desktop: a row of photos where the one you point at opens up.
 * Phone: swipe through the same photos as cards.
 */
export function ServiceShowcaseSection({
  showcase,
  surface,
}: {
  showcase: ServiceShowcaseContent;
  surface: Surface;
}) {
  const { id, items } = showcase;
  const [active, setActive] = useState(0);

  return (
    <section
      id={id}
      className={`section-pad relative z-10 scroll-mt-20 overflow-hidden ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={showcase.heading}
          underline={showcase.headingUnderline}
        />

        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] md:mt-14 lg:mx-0 lg:h-[36rem] lg:overflow-visible lg:px-0 lg:pb-0">
          {items.map((item, idx) => {
            const isActive = active === idx;

            return (
              <li
                key={item.title}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(idx);
                }}
                className={`relative flex w-[84%] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] text-foreground sm:w-[26rem] lg:block lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "lg:grow-[6]" : "lg:grow"
                } ${panelOn(surface)}`}
              >
                <img
                  loading="lazy"
                  src={item.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                />

                <button
                  type="button"
                  aria-label={item.title}
                  aria-expanded={isActive}
                  aria-controls={`${id}-${idx}`}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className={`absolute inset-0 z-10 hidden items-end justify-center rounded-[2rem] pb-8 outline-none ring-inset transition-colors duration-500 focus-visible:ring-4 focus-visible:ring-primary lg:flex ${
                    isActive ? "bg-transparent" : "bg-forest-deep/75"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`max-h-[30rem] rotate-180 text-balance font-dela text-base uppercase leading-snug text-foreground transition-opacity duration-300 [writing-mode:vertical-rl] ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>

                <div
                  id={`${id}-${idx}`}
                  className={`flex-1 p-6 lg:absolute lg:bottom-5 lg:left-5 lg:z-20 lg:w-[26rem] lg:rounded-3xl lg:bg-forest-deep lg:p-8 lg:transition-[opacity,transform,visibility] lg:ease-out xl:w-[30rem] ${
                    isActive
                      ? "lg:visible lg:translate-y-0 lg:opacity-100 lg:delay-150 lg:duration-500"
                      : "lg:invisible lg:translate-y-4 lg:opacity-0 lg:duration-150"
                  }`}
                >
                  <h3 className="type-item text-primary">
                    {item.title}
                  </h3>
                  <p className="type-body-sm mt-3 text-foreground/85">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
