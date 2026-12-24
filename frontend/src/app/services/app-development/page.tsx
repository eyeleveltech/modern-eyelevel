import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { appDevelopmentContent } from "@/data/services/app-development";

export const metadata: Metadata = serviceMetadata(appDevelopmentContent);

export default function AppDevelopmentPage() {
  return <ServicePage content={appDevelopmentContent} />;
}
