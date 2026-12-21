import type { ServiceFormConfig } from "@/types/serviceLanding";
import { ServiceLeadForm } from "./ServiceLeadForm";

interface ServiceLeadFormCardProps {
  serviceSlug: string;
  config: ServiceFormConfig;
}

/** The enquiry form in its card, for the closing section of a service page. */
export function ServiceLeadFormCard({
  serviceSlug,
  config,
}: ServiceLeadFormCardProps) {
  return (
    <div
      id="service-lead-form-final"
      data-form-slot="final"
      data-lead-source={config.leadSource}
      className="mt-14 w-full max-w-2xl scroll-mt-28 rounded-3xl border border-primary/20 bg-forest-deep p-6 text-left shadow-xl md:p-8"
    >
      <ServiceLeadForm
        idPrefix="final"
        serviceSlug={serviceSlug}
        config={config}
      />
    </div>
  );
}
