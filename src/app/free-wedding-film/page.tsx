import type { Metadata } from "next";
import FreeWeddingFilmClient from "@/components/pages/FreeWeddingFilmClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Apply — Free AI Wedding Film | Eyelevel Growth Studio",
  description:
    "Eyelevel is picking a few couples for our first AI-generated wedding films. Free, real story, real photos, one cinematic film.",
  canonical: "https://theeyelevelstudio.com/free-wedding-film",
  url: "https://theeyelevelstudio.com/free-wedding-film",
  noindex: true,
});

export default function FreeWeddingFilmPage() {
  return (
    <>
      <JsonLd
        url="https://theeyelevelstudio.com/free-wedding-film"
        title="Apply — Free AI Wedding Film | Eyelevel Growth Studio"
        description="Eyelevel is picking a few couples for our first AI-generated wedding films. Free, real story, real photos, one cinematic film."
      />
      <FreeWeddingFilmClient />
    </>
  );
}
