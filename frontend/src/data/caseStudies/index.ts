import type { CaseStudy } from "@/types/caseStudy";
import { daOneSports } from "./da-one-sports";
import { dinamalarAiFilm } from "./dinamalar-ai-film";
import { tnpaSocialMedia } from "./tnpa-social-media";
import { vilaasaEstates } from "./vilaasa-estates";
import { vosoSports } from "./voso-sports";

export const caseStudies: CaseStudy[] = [
  tnpaSocialMedia,
  vilaasaEstates,
  daOneSports,
  dinamalarAiFilm,
  vosoSports,
];

/** For studies without an `updated` date of their own. */
export const CASE_STUDIES_LAST_UPDATED = "2026-12-29";

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
