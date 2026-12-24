import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { socialMediaManagementContent } from "@/data/services/social-media-management";

export const metadata: Metadata = serviceMetadata(socialMediaManagementContent);

export default function SocialMediaManagementPage() {
  return <ServicePage content={socialMediaManagementContent} />;
}
