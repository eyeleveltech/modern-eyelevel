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

export interface CaseStudy {
  slug: string;
  /** Client name as shown on the hub card. */
  name: string;
  cardText: string;
  /** Services shown on the hub card, which the hub also filters by. */
  tags: string[];
  seo: { title: string; description: string };
  /** The day the page last changed, YYYY-MM-DD, when it differs from the others. */
  updated?: string;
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
