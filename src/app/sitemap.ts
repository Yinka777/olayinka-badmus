import type { MetadataRoute } from "next";

import { client } from "@/sanity/lib/client";

import { SITEMAP_PROJECTS_QUERY } from
  "@/sanity/lib/queries";

import { SITE_CONFIG } from "@/lib/siteConfig";

type SitemapProject = {
  slug: string;
  _updatedAt: string;
};

export default async function sitemap():
  Promise<MetadataRoute.Sitemap> {
  const projects =
    await client.fetch<SitemapProject[]>(
      SITEMAP_PROJECTS_QUERY
    );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
    },
    {
      url: `${SITE_CONFIG.url}/archive`,
    },
  ];

  const projectPages: MetadataRoute.Sitemap =
    projects.map((project) => ({
      url:
        `${SITE_CONFIG.url}/work/${project.slug}`,

      lastModified: new Date(project._updatedAt),
    }));

  return [
    ...staticPages,
    ...projectPages,
  ];
}