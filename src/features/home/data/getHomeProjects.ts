import { client } from "@/sanity/lib/client";

import {
  PROJECT_DIRECTORY_QUERY,
} from "@/sanity/lib/queries";

import type {
  SanityDirectoryProject,
  SiteSettings,
} from "@/sanity/types";

import {
  homeCategories,
  type HomeProject,
  type HomeSubproject,
} from "./homeProjects";

export async function getHomeProjects(
  settings: SiteSettings | null = null,
): Promise<HomeProject[]> {
  const projects =
    await client.fetch<SanityDirectoryProject[]>(
      PROJECT_DIRECTORY_QUERY,
      {},
      {
        next: {
          revalidate: 0,
        },
      },
    );

  return homeCategories.flatMap(
    (category): HomeProject[] => {
      const subprojects: HomeSubproject[] = projects
        .filter(
          (project) =>
            project.category === category.categoryKey,
        )
        .map((project) => ({
          title: project.title,
          href: project.href,
          image: project.image,
          position: project.position,
          rotation: project.rotation,
        }));

      if (subprojects.length === 0) {
        return [];
      }

      const featuredMedia =
        settings?.featuredMedia?.find(
          (entry) =>
            entry.categoryKey === category.categoryKey,
        )?.media;

      const media: HomeProject["media"] =
        featuredMedia?.src
          ? featuredMedia
          : {
              type: "image",
              src: subprojects[0].image.src,
              alt: subprojects[0].image.alt,
            };

      return [
        {
          ...category,
          media,
          subprojects,
        },
      ];
    },
  );
}