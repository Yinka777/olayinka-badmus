import type {
  ProjectItem,
} from "@/features/projects/components/ProjectBodyTemplateOne";

import type { ComponentProps } from "react";

import type {
  ProjectBodyTemplateTwo,
} from "@/features/projects/components/ProjectBodyTemplateTwo";

import type {
  MuseumFrame,
  MuseumGalleryItem,
  MuseumSize,
} from "@/features/projects/components/ProjectMuseumGallery";

type ProjectImage = ProjectItem["thumbnail"];

export type SanityTemplateOneProject = {
  _id: string;

  title: string;
  slug: string;
  year: string;

  description: string;
  disciplines: string[];
  collaborators: string[];
  role: string;

  callout: string;

  heroImage: ProjectImage | null;
  slides: ProjectImage[];

  bodyDescription: string;
  bodyText: string;

  items: ProjectItem[];
};

type CarouselMedia = ComponentProps<
  typeof ProjectBodyTemplateTwo
>["media"];

export type SanityTemplateTwoProject = {
  _id: string;

  title: string;
  slug: string;
  year: string;

  description: string;
  disciplines: string[];
  collaborators: string[];
  role: string;

  media: CarouselMedia;
  gallery: SanityGalleryImage[];
};

export type SanityGalleryImage = {
  _key: string;

  src: string;
  alt: string;

  frame?: MuseumFrame | "auto";
  size?: MuseumSize | "auto";
  aspectRatio?: string;
};

export type ProjectCategory =
  | "editorial-systems"
  | "motion-and-play"
  | "brand-and-identity"
  | "spatial-experiences";

export type SanityDirectoryProject = {
  _id: string;

  title: string;
  slug: string;
  href: string;

  category: ProjectCategory;
  template: "one" | "two";

  order: number;

  image: {
    src: string;
    alt: string;
  };

  position: {
    x: number;
    y: number;
  };

  rotation: number;
};