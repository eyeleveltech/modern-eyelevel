import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CaseStudyTemplate } from "@/components/caseStudies/CaseStudyTemplate";
import { DaOneSports } from "@/components/caseStudies/pages/DaOneSports";
import { DinamalarFilm } from "@/components/caseStudies/pages/DinamalarFilm";
import { TnpaSocialMedia } from "@/components/caseStudies/pages/TnpaSocialMedia";
import { VilaasaEstates } from "@/components/caseStudies/pages/VilaasaEstates";
import { VosoSports } from "@/components/caseStudies/pages/VosoSports";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import Header from "@/components/layout/Header";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import {
  CASE_STUDIES_LAST_UPDATED,
  caseStudies,
  getCaseStudy,
  templateCaseStudies,
} from "@/data/caseStudies";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";
import type { CaseStudy, CaseStudyVideo } from "@/types/caseStudy";
import "@/styles/case-studies.css";

const ORIGIN = "https://theeyelevelstudio.com";

/** Case studies with a designed page of their own. The rest use the template. */
const DESIGNED_PAGES: Record<string, ComponentType<{ study: CaseStudy }>> = {
  "da-one-sports": DaOneSports,
  "dinamalar-ai-film": DinamalarFilm,
  "tnpa-social-media": TnpaSocialMedia,
  "vilaasa-estates": VilaasaEstates,
  "voso-sports": VosoSports,
};

export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const url = `${ORIGIN}/case-studies/${study.slug}`;
  return buildMetadata({
    title: study.seo.title,
    description: study.seo.description,
    canonical: url,
    url,
    type: "article",
    image: shareImage(study),
    imageAlt: study.fullVideo?.title ?? study.heading,
  });
}

/** The picture used in link previews and in the Article schema. */
const shareImage = (study: CaseStudy) =>
  `${ORIGIN}${study.shareImage ?? study.fullVideo?.poster}`;

function videoSchema(video: CaseStudyVideo) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.caption,
    thumbnailUrl: `${ORIGIN}${video.poster}`,
    contentUrl: `${ORIGIN}${video.src}`,
    uploadDate: CASE_STUDIES_LAST_UPDATED,
    duration: video.duration,
    publisher: { "@id": ORG_ID },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const url = `${ORIGIN}/case-studies/${study.slug}`;
  const DesignedPage = DESIGNED_PAGES[slug];
  const templateStudy = templateCaseStudies.find((item) => item.slug === slug);

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url,
            name: study.seo.title,
            description: study.seo.description,
          }),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.heading,
            description: study.seo.description,
            image: shareImage(study),
            author: {
              "@type": "Person",
              name: "Akmal Rahman",
              jobTitle: "Co-Founder",
              url: "https://akmalrahman.com",
            },
            publisher: { "@id": ORG_ID },
            datePublished: CASE_STUDIES_LAST_UPDATED,
            dateModified: CASE_STUDIES_LAST_UPDATED,
            mainEntityOfPage: url,
          },
          ...[study.fullVideo, study.shortVideo].flatMap((video) =>
            video ? [videoSchema(video)] : [],
          ),
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Case studies", url: `${ORIGIN}/case-studies` },
            { name: study.breadcrumb, url },
          ]),
          faqPageSchema(study.faqs, { url }),
        ]}
      />
      {DesignedPage ? (
        <>
          <Header wide />
          <DesignedPage study={study} />
          <EnhancedFooter showCTA={false} showMascots={false} />
        </>
      ) : (
        templateStudy && <CaseStudyTemplate study={templateStudy} />
      )}
    </>
  );
}
