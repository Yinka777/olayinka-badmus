import { client } from "@/sanity/lib/client";

import {
  PROJECT_DIRECTORY_QUERY,
} from "@/sanity/lib/queries";

import type {
  SanityDirectoryProject,
} from "@/sanity/types";

import {
  homeProjects,
  type HomeProject,
} from "./homeProjects";

export async function getHomeProjects(): Promise<
  HomeProject[]
> {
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

  const migratedHrefs = new Set(
    projects.map((project) => project.href),
  );

  return homeProjects.map((category) => {
    const sanitySubprojects = projects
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

    const legacySubprojects = (
      category.subprojects ?? []
    ).filter(
      (project) =>
        !migratedHrefs.has(project.href),
    );

    return {
      ...category,

      subprojects: [
        ...sanitySubprojects,
        ...legacySubprojects,
      ],
    };
  });
}