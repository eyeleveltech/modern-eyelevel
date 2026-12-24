import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { webDevelopmentContent } from "@/data/services/web-development";

export const metadata: Metadata = serviceMetadata(webDevelopmentContent);

export default function WebDevelopmentPage() {
  return <ServicePage content={webDevelopmentContent} />;
}
