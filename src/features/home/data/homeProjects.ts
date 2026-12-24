import type { ProjectCategory } from "@/sanity/types";

export type HomeSubproject = {
  title: string;
  href: string;

  image: {
    src: string;
    alt: string;
  };

  position: {
    x: number;
    y: number;
  };

  rotation?: number;
};

export type HomeProject = {
  categoryKey: ProjectCategory;
  title: string;

  media: {
    type: "image" | "video";
    src: string;
    alt?: string;
    poster?: string;
  };

  shape: string;

  labelPosition: {
    left: string;
    top: string;
  };

  connectionOrigin: {
    x: number;
    y: number;
  };

  holdDuration?: number;

  subprojects: HomeSubproject[];
};

export type HomeCategory = Omit<
  HomeProject,
  "media" | "subprojects"
>;

const SHAPES = {
  dart:
    "polygon(50% 60%, 94% 10%, 70% 84%, 8% 82%)",

  concave:
    "polygon(49% 3%, 88% 99%, 49% 53%, 18% 95%)",

  convex:
    "polygon(12% 16%, 82% 18%, 46% 82%, 15% 78%)",

  wedge:
    "polygon(6% 45%, 94% 10%, 70% 84%, 6% 82%)",
};

export const homeCategories: HomeCategory[] = [
  {
    categoryKey: "editorial-systems",
    title: "Editorial Systems",

    shape: SHAPES.dart,

    labelPosition: {
      left: "43%",
      top: "45%",
    },

    connectionOrigin: {
      x: 65,
      y: 66,
    },

    holdDuration: 2500,
  },

  {
    categoryKey: "motion-and-play",
    title: "Motion & Play",

    shape: SHAPES.wedge,

    labelPosition: {
      left: "12%",
      top: "35%",
    },

    connectionOrigin: {
      x: 40,
      y: 45,
    },

    holdDuration: 2000,
  },

  {
    categoryKey: "brand-and-identity",
    title: "Brand & Identity",

    shape: SHAPES.concave,

    labelPosition: {
      left: "50%",
      top: "79%",
    },

    connectionOrigin: {
      x: 45,
      y: 40,
    },

    holdDuration: 2200,
  },

  {
    categoryKey: "spatial-experiences",
    title: "Spatial Experiences",

    shape: SHAPES.convex,

    labelPosition: {
      left: "70%",
      top: "75%",
    },

    connectionOrigin: {
      x: 40,
      y: 45,
    },

    holdDuration: 2800,
  },
];