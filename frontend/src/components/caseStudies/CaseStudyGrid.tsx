"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { CASE_STUDY_FILTERS, type CaseStudyFilter } from "@/types/caseStudy";

const ALL = "All";
type ActiveFilter = CaseStudyFilter | typeof ALL;
const FILTERS: ActiveFilter[] = [ALL, ...CASE_STUDY_FILTERS];

export function CaseStudyGrid() {
  const [active, setActive] = useState<ActiveFilter>(ALL);
  const visible =
    active === ALL
      ? caseStudies
      : caseStudies.filter((study) => study.filters.includes(active));

  return (
    <section className="relative z-10 bg-background px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div
          role="group"
          aria-label="Filter by service"
          className="mb-10 flex flex-wrap justify-center gap-2.5 md:mb-14"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={filter === active}
              onClick={() => setActive(filter)}
              className={`min-h-[44px] rounded-full border px-4 py-2 font-bricolage text-sm font-medium transition-colors md:px-5 md:text-base ${
                filter === active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/25 bg-white/5 text-foreground hover:border-primary/60 hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Seven cards: two rows of two, then a row of three */}
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visible.map((study, index) => (
            <li
              key={study.slug}
              className={
                active === ALL && index >= 4 ? "lg:col-span-2" : "lg:col-span-3"
              }
            >
              <Link
                href={`/case-studies/${study.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-secondary transition-colors hover:border-primary/60"
              >
                <img
                  loading={index < 2 ? "eager" : "lazy"}
                  src={study.fullVideo.poster}
                  alt=""
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <ul className="mb-4 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-bricolage text-xs font-medium text-primary"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <h2 className="font-dela text-lg uppercase leading-snug text-foreground md:text-xl">
                    {study.name}
                  </h2>
                  <p className="mb-5 mt-3 font-bricolage text-base leading-relaxed text-foreground/75">
                    {study.cardText}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 font-bricolage text-sm font-semibold text-primary md:text-base">
                    Read the case study
                    <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
