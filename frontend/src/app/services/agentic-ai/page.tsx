import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { agenticAiContent } from "@/data/services/agentic-ai";

export const metadata: Metadata = serviceMetadata(agenticAiContent);

export default function AgenticAiPage() {
  return <ServicePage content={agenticAiContent} />;
}
