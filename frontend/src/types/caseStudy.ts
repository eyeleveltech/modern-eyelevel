import type { FaqEntry } from "@/hooks/schemas";

export interface CaseStudyVideo {
  /** Path under /public. */
  src: string;
  poster: string;
  title: string;
  caption: string;
  /** ISO 8601 duration, used in the VideoObject schema. */
  duration: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudyText {
  heading: string;
  paragraphs: string[];
  linksLabel?: string;
  links?: { label: string; href: string }[];
}

export interface CaseStudyStep {
  title?: string;
  description: string;
  image?: CaseStudyImage;
}

export interface CaseStudyTable {
  title?: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface CaseStudy {
  slug: string;
  /** Client name as shown on the hub card. */
  name: string;
  cardText: string;
  /** Services shown on the hub card, which the hub also filters by. */
  tags: string[];
  seo: { title: string; description: string };
  breadcrumb: string;
  heading: string;
  summary: string;
  /** Picture for link previews, needed when there is no video. */
  shareImage?: string;
  fullVideo?: CaseStudyVideo;
  shortVideo?: CaseStudyVideo;
  glance?: { label: string; value: string; href?: string }[];
  takeaways?: string[];
  faqs: FaqEntry[];
  /** No href means there is no service page for it yet, so it shows as a tag. */
  servicesUsed: { label: string; href?: string }[];
  cta: { heading: string; line: string; button: string; source: string };
  transcript?: { note?: string; columns: string[]; rows: string[][] };
}

/** A case study whose whole page comes from data, shown with CaseStudyTemplate. */
export interface TemplateCaseStudy extends CaseStudy {
  eyebrow: string;
  headingUnderline?: string;
  fullVideo: CaseStudyVideo;
  shortVideo: CaseStudyVideo;
  glance: { label: string; value: string; href?: string }[];
  need: CaseStudyText;
  challenge?: CaseStudyText;
  work: { heading: string; steps: CaseStudyStep[]; image?: CaseStudyImage };
  results?: { intro: string; tables: CaseStudyTable[]; notes: string[] };
  outcome?: CaseStudyText;
  takeaways: string[];
  transcript: { note?: string; columns: string[]; rows: string[][] };
}
