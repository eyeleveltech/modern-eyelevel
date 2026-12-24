import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { performanceMarketingContent } from "@/data/services/performance-marketing";

export const metadata: Metadata = serviceMetadata(performanceMarketingContent);

export default function PerformanceMarketingPage() {
  return <ServicePage content={performanceMarketingContent} />;
}
