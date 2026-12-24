import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { customSoftwareDevelopmentContent } from "@/data/services/custom-software-development";

export const metadata: Metadata = serviceMetadata(customSoftwareDevelopmentContent);

export default function CustomSoftwareDevelopmentPage() {
  return <ServicePage content={customSoftwareDevelopmentContent} />;
}
