import type { CaseStudy } from "@/types/caseStudy";
import { brigadeRealEstateShoot } from "./brigade-real-estate-shoot";
import { daOneSports } from "./da-one-sports";
import { dinamalarAiFilm } from "./dinamalar-ai-film";
import { pickabuuu } from "./pickabuuu";
import { tnpaSocialMedia } from "./tnpa-social-media";
import { vilaasaEstates } from "./vilaasa-estates";
import { vosoSports } from "./voso-sports";

/** In the order the cards appear on /case-studies. */
export const caseStudies: CaseStudy[] = [
  tnpaSocialMedia,
  vilaasaEstates,
  pickabuuu,
  daOneSports,
  dinamalarAiFilm,
  brigadeRealEstateShoot,
  vosoSports,
];

export const CASE_STUDIES_LAST_UPDATED = "2026-12-21";

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
