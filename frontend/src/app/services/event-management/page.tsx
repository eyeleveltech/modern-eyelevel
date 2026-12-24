import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { eventManagementContent } from "@/data/services/event-management";

export const metadata: Metadata = serviceMetadata(eventManagementContent);

export default function EventManagementPage() {
  return <ServicePage content={eventManagementContent} />;
}
