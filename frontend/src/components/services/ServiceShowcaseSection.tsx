"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

export interface ServiceShowcaseItem {
  title: string;
  /** Small line under the title. */
  subtitle?: string;
  description: string;
  /** Closing line, set apart from the description. */
  note?: string;
  image: string;
}

interface ServiceShowcaseSectionProps {
  id: string;
  heading: string;
  headingUnderline?: string;
  intro?: string;
  items: ServiceShowcaseItem[];
  link?: { label: string; href: string };
}

/**
 * Desktop: a row of photos where the one you point at opens up.
 * Phone: swipe through the same photos as cards.
 */
export function ServiceShowcaseSection({
  id,
  heading,
  headingUnderline,
  intro,
  items,
  link,
}: ServiceShowcaseSectionProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      id={id}
      className="relative z-10 scroll-mt-20 overflow-hidden bg-secondary px-4 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={heading}
          underline={headingUnderline}
          intro={intro}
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
                className={`relative flex w-[84%] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] bg-card text-forest-deep sm:w-[26rem] lg:block lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "lg:grow-[6]" : "lg:grow"
                }`}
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
                    className={`rotate-180 whitespace-nowrap font-dela text-lg uppercase text-foreground transition-opacity duration-300 [writing-mode:vertical-rl] ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>

                <div
                  id={`${id}-${idx}`}
                  className={`flex-1 p-6 lg:absolute lg:bottom-5 lg:left-5 lg:z-20 lg:w-[26rem] lg:rounded-3xl lg:bg-card lg:p-8 lg:transition-[opacity,transform,visibility] lg:ease-out xl:w-[30rem] ${
                    isActive
                      ? "lg:visible lg:translate-y-0 lg:opacity-100 lg:delay-150 lg:duration-500"
                      : "lg:invisible lg:translate-y-4 lg:opacity-0 lg:duration-150"
                  }`}
                >
                  <h3 className="text-balance font-dela text-xl uppercase leading-snug md:text-2xl">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1 font-bricolage text-base font-semibold">
                      {item.subtitle}
                    </p>
                  )}
                  <p className="mt-3 font-bricolage text-base leading-relaxed text-forest-deep/80">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-4 border-t border-forest-deep/20 pt-4 font-bricolage text-base font-semibold leading-snug">
                      {item.note}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {link && (
          <Link
            href={link.href}
            className="group mt-8 inline-flex items-center gap-2 font-bricolage text-base font-semibold text-primary underline-offset-4 hover:underline md:text-lg"
          >
            {link.label}
            <ArrowRight
              className="h-5 w-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </section>
  );
}
