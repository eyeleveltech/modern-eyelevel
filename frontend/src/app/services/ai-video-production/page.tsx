import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { aiVideoProductionContent } from "@/data/services/ai-video-production";

export const metadata: Metadata = serviceMetadata(aiVideoProductionContent);

export default function AiVideoProductionPage() {
  return <ServicePage content={aiVideoProductionContent} />;
}
