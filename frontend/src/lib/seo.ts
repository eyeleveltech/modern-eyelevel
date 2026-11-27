import type { Metadata } from "next";

export type SeoInput = {
  title?: string;
  description?: string;
  keywords?: string[] | string;
  canonical?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: "website" | "article";
  siteName?: string;
  twitterSite?: string;
  twitterCreator?: string;
  noindex?: boolean;
};

const DEFAULT_TITLE = "Eyelevel Growth Studio - Digital Marketing & Creative Studio";
const DEFAULT_DESCRIPTION =
  "Chennai-based growth studio for digital marketing, branding, events, photography and video production. Helping startups, luxury & tech brands scale globally.";
const DEFAULT_IMAGE = "https://theeyelevelstudio.com/eyelevel_favicon_512_512.png";

export function buildMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonical,
  image,
  imageAlt,
  url,
  type = "website",
  siteName = "Eyelevel Growth Studio",
  twitterSite = "@Eyelevelstudio",
  twitterCreator,
  noindex = false,
}: SeoInput): Metadata {
  const resolvedUrl = url || canonical;
  const canonicalHref = canonical || resolvedUrl;
  const resolvedImage = image || DEFAULT_IMAGE;
  const resolvedImageAlt = imageAlt || title;

  return {
    title,
    description,
    keywords,
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: canonicalHref ? { canonical: canonicalHref } : undefined,
    openGraph: {
      title,
      description,
      type,
      siteName,
      locale: "en_US",
      ...(url ? { url } : {}),
      images: [
        {
          url: resolvedImage,
          secureUrl: resolvedImage,
          alt: resolvedImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: twitterSite,
      ...(twitterCreator ? { creator: twitterCreator } : {}),
      images: [
        {
          url: resolvedImage,
          alt: resolvedImageAlt,
        },
      ],
    },
  };
}
