import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyTemplate } from "@/components/caseStudies/CaseStudyTemplate";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import {
  CASE_STUDIES_LAST_UPDATED,
  caseStudies,
  getCaseStudy,
} from "@/data/caseStudies";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";
import type { CaseStudyVideo } from "@/types/caseStudy";

const ORIGIN = "https://theeyelevelstudio.com";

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
    image: `${ORIGIN}${study.fullVideo.poster}`,
    imageAlt: study.fullVideo.title,
  });
}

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
            image: `${ORIGIN}${study.fullVideo.poster}`,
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
          videoSchema(study.fullVideo),
          videoSchema(study.shortVideo),
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Case studies", url: `${ORIGIN}/case-studies` },
            { name: study.breadcrumb, url },
          ]),
          faqPageSchema(study.faqs, { url }),
        ]}
      />
      <CaseStudyTemplate study={study} />
    </>
  );
}
