import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/services/ServicePage";
import { gameDevelopmentContent } from "@/data/services/game-development";

export const metadata: Metadata = serviceMetadata(gameDevelopmentContent);

export default function GameDevelopmentPage() {
  return <ServicePage content={gameDevelopmentContent} />;
}
