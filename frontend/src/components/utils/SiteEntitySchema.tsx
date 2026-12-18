import { JsonLd } from "@/components/utils/JsonLd";
import { organizationSchema, websiteSchema } from "@/hooks/schemas";

export function SiteEntitySchema() {
  return <JsonLd schema={[organizationSchema, websiteSchema]} />;
}
