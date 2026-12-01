import { notFound } from "next/navigation";

import {
  ProjectHeroTemplateTwo,
} from "@/features/projects/components/ProjectHeroTemplateTwo";

import {
  ProjectBodyTemplateTwo,
} from "@/features/projects/components/ProjectBodyTemplateTwo";

import { client } from "@/sanity/lib/client";

import {
  TEMPLATE_TWO_PROJECT_QUERY,
} from "@/sanity/lib/queries";

import type {
  SanityTemplateTwoProject,
} from "@/sanity/types";

import { resolveGallery } from "@/sanity/lib/gallery";

export default async function PhotographyPage() {
  const project =
    await client.fetch<SanityTemplateTwoProject | null>(
      TEMPLATE_TWO_PROJECT_QUERY,
      {
        slug: "photography",
      },
      {
        next: {
          revalidate: 0,
        },
      },
    );

  if (!project) {
    notFound();
  }

  if (project.media.length === 0) {
    throw new Error(
      "Photography requires at least one carousel media item."
    );
  }

  return (
    <main>
      <ProjectHeroTemplateTwo
        title={project.title}
        year={project.year}
      />

      <ProjectBodyTemplateTwo
        title={project.title}
        year={project.year}
        description={project.description}
        disciplines={project.disciplines}
        collaborators={project.collaborators}
        role={project.role}
        media={project.media}
        gallery={resolveGallery(project.gallery)}
      />
    </main>
  );
}