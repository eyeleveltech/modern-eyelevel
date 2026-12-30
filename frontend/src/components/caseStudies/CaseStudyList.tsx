"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/types/caseStudy";

export type ListedCaseStudy = Pick<
  CaseStudy,
  "slug" | "name" | "cardText" | "tags"
> & {
  image: { src: string; width: number; height: number };
  /** Background class of the card. */
  tone: string;
  wide?: boolean;
};

const FILTERS = [
  "Performance marketing",
  "Social media management",
  "AI video production",
  "Web development",
  "AI product photography",
  "SEO",
];

export function CaseStudyList({ studies }: { studies: ListedCaseStudy[] }) {
  const [filter, setFilter] = useState("");
  const shown = filter
    ? studies.filter((study) => study.tags.includes(filter))
    : studies;

  return (
    <section className="sheet cream round">
      <div className="wrap">
        <div
          className="filt"
          role="group"
          aria-label="Show case studies by service"
        >
          {["", ...FILTERS].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name || "All"}
            </button>
          ))}
        </div>
        <p className="vh" aria-live="polite">
          {filter &&
            `${shown.length} case ${shown.length === 1 ? "study" : "studies"} shown`}
        </p>
        <ul className={filter ? "cases few" : "cases"}>
          {shown.map((study, index) => (
            <li
              key={study.slug}
              className={`${study.tone}${study.wide ? " wide" : ""}`}
            >
              <Link href={`/case-studies/${study.slug}`}>
                <span className="im">
                  <img
                    {...study.image}
                    alt=""
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                </span>
                <span className="tx">
                  <b>{study.name}</b>
                  <span>{study.cardText}</span>
                </span>
              </Link>
              <ul className="tg">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
