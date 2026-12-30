import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  CaseStudyList,
  type ListedCaseStudy,
} from "@/components/caseStudies/CaseStudyList";
import { WHATSAPP_URL } from "@/components/caseStudies/parts";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import Header from "@/components/layout/Header";
import { Mascot } from "@/components/shared/Mascot";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { daOneSports } from "@/data/caseStudies/da-one-sports";
import { dinamalarAiFilm } from "@/data/caseStudies/dinamalar-ai-film";
import { tnpaSocialMedia } from "@/data/caseStudies/tnpa-social-media";
import { vilaasaEstates } from "@/data/caseStudies/vilaasa-estates";
import { vosoSports } from "@/data/caseStudies/voso-sports";
import { breadcrumbSchema, webPageSchema } from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";
import type { CaseStudy } from "@/types/caseStudy";
import "@/styles/case-studies.css";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}/case-studies`;
const TITLE = "Case studies and client videos | EyeLevel Studio";
const DESCRIPTION =
  "See the work behind our clients’ ads, films, websites and social media. Watch the videos and read what EyeLevel did for each brand, step by step.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  canonical: PAGE_URL,
  url: PAGE_URL,
  image: `${ORIGIN}${tnpaSocialMedia.fullVideo?.poster}`,
});

const card = (
  { slug, name, cardText, tags }: CaseStudy,
  tone: string,
  file: string,
  width: number,
  height: number,
): ListedCaseStudy => ({
  slug,
  name,
  cardText,
  tags,
  tone,
  image: { src: `/case-studies/img/${file}`, width, height },
});

/** In the order the cards appear. */
const listed: ListedCaseStudy[] = [
  { ...card(daOneSports, "h-da", "daone-ground.webp", 933, 700), wide: true },
  card(tnpaSocialMedia, "h-tn", "tnpa-hero-crowd.webp", 1700, 956),
  card(dinamalarAiFilm, "h-di", "din-press.webp", 640, 360),
  card(vosoSports, "h-vo", "voso-home.webp", 1428, 760),
  card(vilaasaEstates, "h-vi", "vil-first.webp", 1340, 730),
];

const STEPS = [
  "A free 30-minute call to understand what you sell and who buys it.",
  "We put together a plan with the channels, content and pages you need.",
  "We make the content: shoots, AI videos and landing pages.",
  "We run the ads and social media, and show you what’s working.",
];

export default function CaseStudiesPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: TITLE,
            description: DESCRIPTION,
            type: "CollectionPage",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: listed.map((study, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: study.name,
                url: `${PAGE_URL}/${study.slug}`,
              })),
            },
          }),
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Case studies", url: PAGE_URL },
          ]),
        ]}
      />
      <Header wide />
      <div className="el-cs" style={{ "--ac": "#e2fea5" } as CSSProperties}>
        <div className="chero hu">
          <div className="wrap hg">
            <div>
              <h1>Case studies from India and the UAE</h1>
              <p className="intro">
                Real projects from our Chennai agency. Each one has a plain
                account of what we did.
              </p>
            </div>
            <Mascot
              name="home/search"
              poster="/home/mascots/search.webp"
              priority
              className="mon"
            />
          </div>
        </div>
        <main id="main">
          <CaseStudyList studies={listed} />
          <section className="sheet limebg round">
            <div className="wrap">
              <h2>How does EyeLevel work with a new client?</h2>
              <ol className="four stp">
                {STEPS.map((step, index) => (
                  <li key={step}>
                    <b className="n" aria-hidden="true">
                      {index + 1}
                    </b>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="sheet round call" id="call">
            <div className="wrap g">
              <div className="txt">
                <h2>Want your brand on this page next?</h2>
                <p>
                  Tell us what you need. After a quick call, we’ll share a plan,
                  a quote and a schedule.
                </p>
                <div className="acts">
                  <Link className="btn" href="/booking">
                    Book a free 30-minute call
                  </Link>
                  <a
                    className="txtlink"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp us
                  </a>
                </div>
              </div>
              <Mascot
                name="home/wave"
                poster="/home/mascots/wave.webp"
                className="mon"
              />
            </div>
          </section>
        </main>
      </div>
      <EnhancedFooter showCTA={false} showMascots={false} />
    </>
  );
}
