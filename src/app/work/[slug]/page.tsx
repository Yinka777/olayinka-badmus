import { notFound } from "next/navigation";

import {
  ProjectHeroTemplateOne,
} from "@/features/projects/components/ProjectHeroTemplateOne";

import {
  ProjectBodyTemplateOne,
} from "@/features/projects/components/ProjectBodyTemplateOne";

import {
  ProjectHeroTemplateTwo,
} from "@/features/projects/components/ProjectHeroTemplateTwo";

import {
  ProjectBodyTemplateTwo,
} from "@/features/projects/components/ProjectBodyTemplateTwo";

import { getProject } from "@/sanity/lib/getProject";
import { resolveGallery } from "@/sanity/lib/gallery";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  // -------------------------
  // TEMPLATE ONE
  // -------------------------

  if (project.template === "one") {
    const data = project.data;

    if (!data.heroImage?.src) {
      throw new Error(
        `Project "${slug}" is missing a hero image.`,
      );
    }

    if (data.items.length === 0) {
      throw new Error(
        `Project "${slug}" requires at least one project section.`,
      );
    }

    return (
      <main>
        <ProjectHeroTemplateOne
          title={data.title}
          year={data.year}
          description={data.description}
          disciplines={data.disciplines}
          collaborators={data.collaborators}
          role={data.role}
          callout={data.callout}
          heroImage={data.heroImage}
          slides={data.slides}
        />

        <ProjectBodyTemplateOne
          title={data.title}
          year={data.year}
          description={data.bodyDescription}
          disciplines={data.disciplines}
          collaborators={data.collaborators}
          bodyText={data.bodyText}
          items={data.items}
        />
      </main>
    );
  }

  // -------------------------
  // TEMPLATE TWO
  // -------------------------

  if (project.template === "two") {
    const data = project.data;

    if (data.media.length === 0) {
      throw new Error(
        `Project "${slug}" requires carousel media.`,
      );
    }

    return (
      <main>
        <ProjectHeroTemplateTwo
          title={data.title}
          year={data.year}
        />

        <ProjectBodyTemplateTwo
          title={data.title}
          year={data.year}
          description={data.description}
          disciplines={data.disciplines}
          collaborators={data.collaborators}
          role={data.role}
          media={data.media}
          gallery={resolveGallery(data.gallery)}
        />
      </main>
    );
  }

  notFound();
}