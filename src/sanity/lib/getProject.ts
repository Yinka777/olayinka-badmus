import { client } from "./client";

import {
  PROJECT_TEMPLATE_QUERY,
  TEMPLATE_ONE_PROJECT_QUERY,
  TEMPLATE_TWO_PROJECT_QUERY,
} from "./queries";

import type {
  SanityTemplateOneProject,
  SanityTemplateTwoProject,
} from "@/sanity/types";

type ProjectTemplate = {
  _id: string;
  template: "one" | "two";
};

export type PortfolioProject =
  | {
      template: "one";
      data: SanityTemplateOneProject;
    }
  | {
      template: "two";
      data: SanityTemplateTwoProject;
    };

const fetchOptions = {
  next: {
    revalidate: 0,
  },
};

export async function getProject(
  slug: string,
): Promise<PortfolioProject | null> {
  const projectTemplate =
    await client.fetch<ProjectTemplate | null>(
      PROJECT_TEMPLATE_QUERY,
      { slug },
      fetchOptions,
    );

  if (!projectTemplate) {
    return null;
  }

  switch (projectTemplate.template) {
    case "one": {
      const data =
        await client.fetch<SanityTemplateOneProject | null>(
          TEMPLATE_ONE_PROJECT_QUERY,
          { slug },
          fetchOptions,
        );

      return data
        ? {
            template: "one",
            data,
          }
        : null;
    }

    case "two": {
      const data =
        await client.fetch<SanityTemplateTwoProject | null>(
          TEMPLATE_TWO_PROJECT_QUERY,
          { slug },
          fetchOptions,
        );

      return data
        ? {
            template: "two",
            data,
          }
        : null;
    }

    default:
      return null;
  }
}