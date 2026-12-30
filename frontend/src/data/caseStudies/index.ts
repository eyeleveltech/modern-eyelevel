import type { CaseStudy, TemplateCaseStudy } from "@/types/caseStudy";
import { brigadeRealEstateShoot } from "./brigade-real-estate-shoot";
import { daOneSports } from "./da-one-sports";
import { dinamalarAiFilm } from "./dinamalar-ai-film";
import { pickabuuu } from "./pickabuuu";
import { tnpaSocialMedia } from "./tnpa-social-media";
import { vilaasaEstates } from "./vilaasa-estates";
import { vosoSports } from "./voso-sports";

export const caseStudies: CaseStudy[] = [
  tnpaSocialMedia,
  vilaasaEstates,
  pickabuuu,
  daOneSports,
  dinamalarAiFilm,
  brigadeRealEstateShoot,
  vosoSports,
];

export const CASE_STUDIES_LAST_UPDATED = "2026-12-29";

/** Studies without a designed page of their own. They are not on the hub. */
export const templateCaseStudies: TemplateCaseStudy[] = [
  pickabuuu,
  brigadeRealEstateShoot,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
