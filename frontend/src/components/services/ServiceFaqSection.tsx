"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { FaqEntry } from "@/hooks/schemas";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

interface ServiceFaqSectionProps {
  faqs: FaqEntry[];
  heading?: string;
}

/** Answers stay in the HTML so search engines and AI tools can read them. */
export function ServiceFaqSection({
  faqs,
  heading = "Here\u2019s what people want to know",
}: ServiceFaqSectionProps) {
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  if (!faqs.length) return null;

  const toggle = (idx: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(idx)) next.add(idx);
      return next;
    });

  return (
    <section
      id="service-faqs"
      className="relative z-10 scroll-mt-20 bg-background px-4 py-16 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-balance font-dela text-[1.7rem] uppercase leading-[1.12] text-primary sm:text-3xl md:text-4xl">
              {heading}
            </h2>
            <Link
              href="/contact"
              className="group mt-6 inline-flex flex-wrap items-center gap-x-2 font-bricolage text-base text-foreground/80"
            >
              Still have questions?
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 group-hover:underline">
                Let&apos;s talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        <div className="border-t border-white/15 lg:col-span-8">
          {faqs.map((faq, idx) => {
            const isOpen = open.has(idx);

            return (
              <div key={faq.question} className="border-b border-white/15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`service-faq-${idx}`}
                    onClick={() => toggle(idx)}
                    className={`group flex w-full items-start justify-between gap-6 rounded-sm py-6 text-left font-bricolage text-lg font-semibold leading-snug outline-none transition-colors duration-300 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary md:text-xl ${
                      isOpen ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      className={`mt-0.5 h-6 w-6 shrink-0 text-primary transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-45" : "group-hover:rotate-90"
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`service-faq-${idx}`}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
                    isOpen
                      ? "visible grid-rows-[1fr]"
                      : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[65ch] pb-7 font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
                      <RichText text={faq.answer} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
