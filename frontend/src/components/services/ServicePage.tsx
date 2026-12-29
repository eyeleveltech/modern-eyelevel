import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";
import { servicePhotos } from "@/data/servicePhotos";
import type { ServicePageContent, ServiceSection } from "@/types/serviceLanding";
import { ServiceAgentIndex } from "./ServiceAgentIndex";
import { ServiceAgentsSection } from "./ServiceAgentsSection";
import { ServiceCampaignShell } from "./ServiceCampaignShell";
import { ServiceChecklistSection } from "./ServiceChecklistSection";
import { ServiceClientStrip } from "./ServiceClientStrip";
import { ServiceComparisonTable } from "./ServiceComparisonTable";
import { ServiceCostSection } from "./ServiceCostSection";
import { ServiceExplorerSection } from "./ServiceExplorerSection";
import { ServiceFaqSection } from "./ServiceFaqSection";
import { ServiceFeatureStack } from "./ServiceFeatureStack";
import { ServiceFinalCTA } from "./ServiceFinalCTA";
import { ServiceFounderQuote } from "./ServiceFounderQuote";
import { ServiceFreeTools } from "./ServiceFreeTools";
import { ServiceHeroSection } from "./ServiceHeroSection";
import { ServiceIntroSection } from "./ServiceIntroSection";
import { ServiceLeadForm } from "./ServiceLeadForm";
import { ServiceMobileConversionBar } from "./ServiceMobileConversionBar";
import { ServiceProcessSection } from "./ServiceProcessSection";
import { ServiceRelaySection } from "./ServiceRelaySection";
import { ServiceRelatedLinks } from "./ServiceRelatedLinks";
import { ServiceShowcaseSection } from "./ServiceShowcaseSection";
import { ServiceStoryPair, ServiceStorySection } from "./ServiceStorySection";
import { ServiceCaseSection, ServiceWorkSection } from "./ServiceWorkSection";
import { ServiceVideoHero } from "./ServiceVideoHero";
import { panelOn, surfacesFor, type Surface } from "./surfaces";

const ORIGIN = "https://theeyelevelstudio.com";

const pageUrl = (content: ServicePageContent) =>
  `${ORIGIN}${content.seo.canonicalPath}`;

export function serviceMetadata(content: ServicePageContent): Metadata {
  const url = pageUrl(content);
  return buildMetadata({
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
    canonical: url,
    url,
  });
}

function pageSchemas(content: ServicePageContent) {
  const { identity, seo, faqs } = content;
  const url = pageUrl(content);

  return [
    webPageSchema({ url, name: seo.title, description: seo.description }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: identity.name,
      description: seo.description,
      serviceType: seo.serviceTypes,
      provider: { "@id": ORG_ID },
      areaServed: seo.areaServed,
      url,
      ...(seo.offers && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: identity.name,
          itemListElement: seo.offers.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      }),
    },
    breadcrumbSchema([
      { name: "Home", url: `${ORIGIN}/` },
      { name: "Services", url: `${ORIGIN}/services` },
      { name: identity.name, url },
    ]),
    faqPageSchema(faqs, { url }),
  ];
}

function Section({
  section,
  surface,
}: {
  section: ServiceSection;
  surface: Surface;
}) {
  switch (section.kind) {
    case "story":
      return <ServiceStorySection story={section} surface={surface} />;
    case "pair":
      return <ServiceStoryPair stories={section.stories} surface={surface} />;
    case "explorer":
      return <ServiceExplorerSection explorer={section} surface={surface} />;
    case "checklist":
      return <ServiceChecklistSection checklist={section} surface={surface} />;
    case "features":
      return (
        <ServiceFeatureStack features={section.features} surface={surface} />
      );
    case "process":
      return <ServiceProcessSection process={section} surface={surface} />;
    case "table":
      return <ServiceComparisonTable table={section} surface={surface} />;
    case "work":
      return <ServiceWorkSection work={section} surface={surface} />;
    case "case":
      return <ServiceCaseSection project={section} surface={surface} />;
    case "showcase":
      return <ServiceShowcaseSection showcase={section} surface={surface} />;
    case "cost":
      return <ServiceCostSection cost={section} surface={surface} />;
    case "agentIndex":
      return <ServiceAgentIndex index={section} surface={surface} />;
    case "agents":
      return <ServiceAgentsSection agents={section} surface={surface} />;
    case "relay":
      return <ServiceRelaySection relay={section} surface={surface} />;
    case "founder":
      return <ServiceFounderQuote note={section} surface={surface} />;
  }
}

/** A full service page. Everything on it comes from its file in data/services. */
export function ServicePage({ content }: { content: ServicePageContent }) {
  const { identity, hero, sections, form } = content;
  const surfaces = surfacesFor(sections.length);
  const photo = servicePhotos[identity.slug];

  return (
    <>
      <SiteEntitySchema />
      <JsonLd schema={pageSchemas(content)} />
      <ServiceCampaignShell footerMascotBgClass="bg-forest-deep">
        <main>
          {hero.video ? (
            <ServiceVideoHero
              identity={identity}
              hero={hero}
              video={hero.video}
            />
          ) : (
            <ServiceHeroSection
              identity={identity}
              hero={hero}
              leadSource={form.leadSource}
            >
              <ServiceLeadForm
                idPrefix="hero"
                serviceSlug={identity.slug}
                config={form}
                isShort
              />
            </ServiceHeroSection>
          )}
          {hero.intro ? <ServiceIntroSection intro={hero.intro} /> : null}

          <ServiceClientStrip clients={content.clients} />
          {photo && (
            <div className="bg-forest-deep px-4 py-10 md:py-14">
              <Image
                {...photo}
                width={1200}
                height={800}
                sizes="(min-width: 1152px) 1024px, 100vw"
                className="mx-auto aspect-[3/2] w-full max-w-5xl rounded-3xl object-cover md:aspect-video"
              />
            </div>
          )}

          {sections.map((section, idx) => (
            <Section key={idx} section={section} surface={surfaces[idx]} />
          ))}

          <ServiceFreeTools
            tools={content.tools}
            surface={panelOn(surfaces[surfaces.length - 1])}
          />

          <ServiceFaqSection
            faqs={content.faqs}
            heading={content.faqHeading}
          />

          <ServiceFinalCTA
            finalCta={content.finalCta}
            leadSource={form.leadSource}
          >
            <ServiceLeadForm
              idPrefix="final"
              serviceSlug={identity.slug}
              config={form}
            />
          </ServiceFinalCTA>

          <ServiceRelatedLinks groups={content.related} />
        </main>

        <ServiceMobileConversionBar
          content={content.mobileBar}
          formHref={`#service-lead-form-${hero.video ? "final" : "hero"}`}
        />
      </ServiceCampaignShell>
    </>
  );
}
