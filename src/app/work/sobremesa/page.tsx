import { notFound } from "next/navigation";

import {
  ProjectHeroTemplateOne,
} from "@/features/projects/components/ProjectHeroTemplateOne";

import {
  ProjectBodyTemplateOne,
} from "@/features/projects/components/ProjectBodyTemplateOne";

import { client } from "@/sanity/lib/client";

import {
  TEMPLATE_ONE_PROJECT_QUERY,
} from "@/sanity/lib/queries";

import type {
  SanityTemplateOneProject,
} from "@/sanity/types";

export default async function SobremesaPage() {
  const project =
    await client.fetch<SanityTemplateOneProject | null>(
      TEMPLATE_ONE_PROJECT_QUERY,
      {
        slug: "sobremesa",
      },
      {
        next: {
          revalidate: 0,
        },
      }
    );

  if (!project) {
    notFound();
  }

  if (!project.heroImage?.src) {
    throw new Error(
      "Sobremesa is missing a hero image in Sanity."
    );
  }

  if (project.items.length === 0) {
    throw new Error(
      "Sobremesa requires at least one project section."
    );
  }

  return (
    <main>
      <ProjectHeroTemplateOne
        title={project.title}
        year={project.year}
        description={project.description}
        disciplines={project.disciplines}
        role={project.role}
        collaborators={project.collaborators}
        callout={project.callout}
        heroImage={project.heroImage}
        slides={project.slides}
      />

      <ProjectBodyTemplateOne
        title={project.title}
        year={project.year}
        description={project.bodyDescription}
        disciplines={project.disciplines}
        collaborators={project.collaborators}
        bodyText={project.bodyText}
        items={project.items}
      />
    </main>
  );
}