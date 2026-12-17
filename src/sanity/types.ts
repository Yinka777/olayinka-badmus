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

import type { PortableTextBlock } from "@portabletext/types";

import type {
  HomeProject,
} from "@/features/home/data/homeProjects";

type ProjectImage = ProjectItem["thumbnail"];

export type SiteSettings = {
  name: string;
  role: string | null;
  location: string | null;
  nameMeaning: string | null;

  biography: PortableTextBlock[] | null;
  enquiries: PortableTextBlock[] | null;

  email: string | null;

  socialLinks: {
    _key: string;
    label: string;
    url: string;
  }[];

  siteTitle: string | null;
  siteDescription: string | null;

  socialImage: {
    src: string | null;
    alt: string;
  } | null;

  featuredMedia: {
    categoryKey: ProjectCategory;
    media: HomeProject["media"] | null;
  }[];
};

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