import { JsonLd } from "./JsonLd";

import {
  personStructuredData,
  WEBSITE_ID,
} from "@/lib/structuredData";

import { SITE_CONFIG } from "@/lib/siteConfig";

type ProjectStructuredDataProps = {
  title: string;
  slug: string;
  description?: string | null;
  image?: string | null;
};

export function ProjectStructuredData({
  title,
  slug,
  description,
  image,
}: ProjectStructuredDataProps) {
  const url = `${SITE_CONFIG.url}/work/${slug}`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",

        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,

            url,
            name: title,

            isPartOf: {
              "@id": WEBSITE_ID,
            },

            mainEntity: {
              "@id": `${url}#project`,
            },
          },

          {
            "@type": "CreativeWork",
            "@id": `${url}#project`,

            name: title,
            url,

            ...(description && {
              description,
            }),

            ...(image && {
              image,
            }),

            contributor: personStructuredData,
          },
        ],
      }}
    />
  );
}