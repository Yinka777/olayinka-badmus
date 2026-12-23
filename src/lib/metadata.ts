import type { Metadata } from "next";

import { SITE_CONFIG } from "./siteConfig";

import { getSiteSettings } from
  "@/sanity/lib/getSiteSettings";

type MetadataOptions = {
  title?: string;
  description?: string;
  path?: string;

  image?: {
    src: string | null;
    alt?: string | null;
  } | null;
};

export async function getPageMetadata({
  title,
  description,
  path,
  image,
}: MetadataOptions = {}): Promise<Metadata> {
  const settings = await getSiteSettings();

  const isIndexable =
    process.env.SITE_INDEXABLE === "true";

  const siteTitle =
    settings?.siteTitle?.trim() ||
    SITE_CONFIG.name;

  const pageDescription =
    description?.trim() ||
    settings?.siteDescription?.trim() ||
    SITE_CONFIG.description;

  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : siteTitle;

  const socialImage = image?.src
    ? image
    : settings?.socialImage;

  const images = socialImage?.src
    ? [
        {
          url: socialImage.src,
          alt: socialImage.alt || fullTitle,
        },
      ]
    : [];

  return {
    robots: {
      index: isIndexable,
      follow: isIndexable,
    },
    metadataBase: new URL(SITE_CONFIG.url),
    

    title:
      path === undefined
        ? {
            default: siteTitle,
            template: `%s | ${SITE_CONFIG.name}`,
          }
        : title
          ? title
          : { absolute: siteTitle },

    description: pageDescription,

    authors: [
      {
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    ],

    ...(path !== undefined && {
      alternates: {
        canonical: path,
      },
    }),

    openGraph: {
      title: fullTitle,
      description: pageDescription,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",

      ...(path !== undefined && {
        url: path,
      }),

      ...(images.length > 0 && {
        images,
      }),
    },

    twitter: {
      card:
        images.length > 0
          ? "summary_large_image"
          : "summary",

      title: fullTitle,
      description: pageDescription,

      ...(images.length > 0 && {
        images: images.map((image) => image.url),
      }),
    },
  };
}