import { ORG_ID, WEBSITE_ID } from "@/hooks/schemas";

type JsonLdData = Record<string, unknown>;

interface JsonLdProps {
  schema?: JsonLdData | JsonLdData[];
  url?: string;
  title?: string;
  description?: string;
}

export function JsonLd({ schema, url, title, description }: JsonLdProps) {
  const fallbackWebPageSchema =
    url && !schema
      ? {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: title,
          description,
          isPartOf: {
            "@id": WEBSITE_ID,
          },
          publisher: {
            "@id": ORG_ID,
          },
          inLanguage: "en",
        }
      : null;

  const schemas = schema
    ? Array.isArray(schema)
      ? schema
      : [schema]
    : fallbackWebPageSchema
      ? [fallbackWebPageSchema]
      : [];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
