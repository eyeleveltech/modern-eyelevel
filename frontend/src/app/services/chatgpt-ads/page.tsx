import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { chatgptAdsContent } from "@/data/services/chatgpt-ads";

export const metadata: Metadata = serviceMetadata(chatgptAdsContent);

export default function ChatgptAdsPage() {
  return <ServicePage content={chatgptAdsContent} />;
}
