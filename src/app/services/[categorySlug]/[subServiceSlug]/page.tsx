import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubServiceClient from "@/components/pages/SubServiceClient";
import { buildMetadata } from "@/lib/seo";
import { subServicesData } from "@/data/subServices";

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

  return buildMetadata({
    title: `${data.title} | ${data.category} | Eyelevel Growth Studio`,
    description: data.heroDescription,
  });
}

export default async function SubServicePage({ params }: PageProps) {
  const { subServiceSlug } = await params;
  const data = subServicesData[subServiceSlug];

  if (!data) {
    notFound();
  }

  return <SubServiceClient data={data} />;
}
