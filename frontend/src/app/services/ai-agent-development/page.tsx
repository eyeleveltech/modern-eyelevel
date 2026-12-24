import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { aiAgentDevelopmentContent } from "@/data/services/ai-agent-development";

export const metadata: Metadata = serviceMetadata(aiAgentDevelopmentContent);

export default function AiAgentDevelopmentPage() {
  return <ServicePage content={aiAgentDevelopmentContent} />;
}
