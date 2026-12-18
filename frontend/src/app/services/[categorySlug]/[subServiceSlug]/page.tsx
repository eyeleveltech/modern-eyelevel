import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubServiceClient from "@/components/pages/SubServiceClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { subServicesData } from "@/data/subServices";
import { breadcrumbSchema, webPageSchema } from "@/hooks/schemas";

type PageProps = {
  params: Promise<{ categorySlug: string; subServiceSlug: string }>;
};

export async function generateStaticParams() {
  return Object.values(subServicesData).map((item) => ({
    categorySlug: item.categorySlug,
    subServiceSlug: item.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subServiceSlug } = await params;
  const data = subServicesData[subServiceSlug];

  if (!data) {
    return buildMetadata({
      title: "Service Not Found | Eyelevel Growth Studio",
      noindex: true,
    });
  }

  const pageUrl = `https://theeyelevelstudio.com/services/${data.categorySlug}/${data.id}`;

  return buildMetadata({
    title: `${data.title} | ${data.category} | Eyelevel Growth Studio`,
    description: data.heroDescription,
    canonical: pageUrl,
    url: pageUrl,
  });
}

export default async function SubServicePage({ params }: PageProps) {
  const { subServiceSlug } = await params;
  const data = subServicesData[subServiceSlug];

  if (!data) {
    notFound();
  }

  const pageUrl = `https://theeyelevelstudio.com/services/${data.categorySlug}/${data.id}`;

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: pageUrl,
            name: `${data.title} | ${data.category} | Eyelevel Growth Studio`,
            description: data.heroDescription,
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: data.category,
              url: `https://theeyelevelstudio.com/services/${data.categorySlug}`,
            },
            { name: data.title, url: pageUrl },
          ]),
        ]}
      />
      <SubServiceClient data={data} />
    </>
  );
}
