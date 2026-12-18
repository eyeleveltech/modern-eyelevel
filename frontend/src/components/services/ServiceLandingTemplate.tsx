import type { ReactNode } from "react";
import FAQSection from "@/components/sections/shared/FAQSection";
import type {
  ServiceLandingContent,
  ServiceOptionalSectionPlacement,
} from "@/types/serviceLanding";
import { ServiceAuthorBar } from "./ServiceAuthorBar";
import { ServiceCampaignShell } from "./ServiceCampaignShell";
import { ServiceDeliverablesSection } from "./ServiceDeliverablesSection";
import { ServiceFinalCTA } from "./ServiceFinalCTA";
import { ServiceHeroSection } from "./ServiceHeroSection";
import { ServiceLeadForm } from "./ServiceLeadForm";
import { ServiceMobileConversionBar } from "./ServiceMobileConversionBar";
import { ServiceOptionalSections } from "./ServiceOptionalSections";
import { ServiceProcessSection } from "./ServiceProcessSection";
import { ServiceProofSection } from "./ServiceProofSection";
import { ServiceQuoteFactorsSection } from "./ServiceQuoteFactorsSection";

export interface ServiceLandingTemplateProps {
  content: ServiceLandingContent;
  heroFormSlot?: ReactNode;
  finalFormSlot?: ReactNode;
  finalCtaHeadingSlot?: ReactNode;
  finalCtaCopySlot?: ReactNode;
  customSections?: Partial<Record<ServiceOptionalSectionPlacement, ReactNode>>;
}

export function ServiceLandingTemplate({
  content,
  heroFormSlot,
  finalFormSlot,
  finalCtaHeadingSlot,
  finalCtaCopySlot,
  customSections,
}: ServiceLandingTemplateProps) {
  const sectionsByPlacement = (placement: ServiceOptionalSectionPlacement) =>
    content.optionalSections?.filter(
      (section) => section.placement === placement,
    ) ?? [];

  const renderPlacementSlot = (placement: ServiceOptionalSectionPlacement) => {
    const typedSections = sectionsByPlacement(placement);
    const customNode = customSections?.[placement];

    if (!typedSections.length && !customNode) return null;

    return (
      <>
        {typedSections.length > 0 && (
          <ServiceOptionalSections sections={typedSections} />
        )}
        {customNode}
      </>
    );
  };

  const resolvedHeroForm = heroFormSlot ?? (
    <ServiceLeadForm
      idPrefix="hero"
      serviceSlug={content.identity.slug}
      config={content.form}
    />
  );

  const resolvedFinalForm = finalFormSlot ?? (
    <ServiceLeadForm
      idPrefix="final"
      serviceSlug={content.identity.slug}
      config={content.form}
    />
  );

  return (
    <ServiceCampaignShell footerMascotBgClass="bg-background">
      <main>
        <ServiceHeroSection
          identity={content.identity}
          hero={content.hero}
          formConfig={content.form}
          heroFormSlot={resolvedHeroForm}
        />

        {renderPlacementSlot("after-hero")}

        <ServiceDeliverablesSection deliverables={content.deliverables} />

        {renderPlacementSlot("after-deliverables")}

        <ServiceProcessSection process={content.process} />

        {renderPlacementSlot("after-process")}

        <ServiceProofSection proof={content.proof} />

        {renderPlacementSlot("after-proof")}

        <ServiceQuoteFactorsSection quoteFactors={content.quoteFactors} />

        {renderPlacementSlot("after-quote-factors")}

        {content.faqs.length > 0 && (
          <div id="service-faqs">
            <FAQSection faqs={content.faqs} bgClass="bg-background" />
          </div>
        )}

        <ServiceFinalCTA
          identity={content.identity}
          finalCta={content.finalCta}
          formConfig={content.form}
          headingSlot={finalCtaHeadingSlot}
          copySlot={finalCtaCopySlot}
          finalFormSlot={resolvedFinalForm}
        />

        <ServiceAuthorBar author={content.author} />
      </main>

      <ServiceMobileConversionBar serviceName={content.identity.name} />
    </ServiceCampaignShell>
  );
}
