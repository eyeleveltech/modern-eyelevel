import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { seoAeoGeoContent } from "@/data/services/seo-aeo-geo";

export const metadata: Metadata = serviceMetadata(seoAeoGeoContent);

export default function SeoAeoGeoPage() {
  return <ServicePage content={seoAeoGeoContent} />;
}
