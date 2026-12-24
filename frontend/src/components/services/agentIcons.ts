import {
  Database,
  ReceiptText,
  Search,
  Share2,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { AgentIconName } from "@/data/serviceCatalog";

export const agentIcons: Record<AgentIconName, LucideIcon> = {
  users: Users,
  database: Database,
  target: Target,
  receipt: ReceiptText,
  share: Share2,
  search: Search,
};
