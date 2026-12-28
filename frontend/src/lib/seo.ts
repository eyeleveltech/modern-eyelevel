import type { Metadata } from "next";

export type SeoInput = {
  title?: string;
  /** Title for social shares (Open Graph / X). Defaults to title. */
  socialTitle?: string;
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

const DEFAULT_TITLE = "EyeLevel Growth Studio - Digital Marketing & Creative Studio";
const DEFAULT_DESCRIPTION =
  "Chennai-based growth studio for digital marketing, branding, events, photography and video production. Helping startups, luxury & tech brands scale globally.";
const DEFAULT_IMAGE = "https://theeyelevelstudio.com/og/eyelevel-1200x630.png";

export function buildMetadata({
  title = DEFAULT_TITLE,
  socialTitle,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonical,
  image,
  imageAlt,
  url,
  type = "website",
  siteName = "EyeLevel Growth Studio",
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
      title: socialTitle || title,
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
          // Other images come in different sizes, so only state the known one.
          ...(resolvedImage === DEFAULT_IMAGE
            ? { width: 1200, height: 630 }
            : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle || title,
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
