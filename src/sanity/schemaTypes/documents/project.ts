import {
  defineType,
  defineField,
  defineArrayMember,
} from "sanity";

import { hasImageAsset } from "../utils/hasImageAsset";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",

  groups: [
    {
      name: "general",
      title: "General",
      default: true,
    },
    {
      name: "hero",
      title: "Hero",
    },
    {
      name: "body",
      title: "Body",
    },
    { 
      name: "gallery", 
      title: "Gallery" 
    },
    {
      name: "navigation",
      title: "Homepage & Index",
    },
  ],

  fields: [
    // -------------------------
    // GENERAL
    // -------------------------

    defineField({
      name: "title",
      type: "string",
      group: "general",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "slug",
      type: "slug",
      group: "general",

      options: {
        source: "title",
      },

      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "template",
      type: "string",
      group: "general",
      initialValue: "one",

      options: {
        list: [
          {
            title: "Template One",
            value: "one",
          },
          {
            title: "Template Two",
            value: "two",
          },
        ],

        layout: "radio",
      },

      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "year",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "description",
      type: "text",
      group: "general",
    }),

    defineField({
      name: "disciplines",
      type: "array",
      group: "general",

      of: [
        defineArrayMember({ type: "string" }),
      ],
    }),

    defineField({
      name: "collaborators",
      type: "array",
      group: "general",

      of: [
        defineArrayMember({ type: "string" }),
      ],
    }),

    defineField({
      name: "role",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "thumbnail",
      type: "projectImage",
      group: "general",

      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.listed && !hasImageAsset(value)
            ? "Upload a project thumbnail."
            : true
        ),
    }),

    // -------------------------
    // TEMPLATE ONE — HERO
    // -------------------------

    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "projectImage",
      group: "hero",

      hidden: ({ document }) =>
        document?.template !== "one",

      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.template !== "one") {
            return true;
          }

          return hasImageAsset(value)
            ? true
            : "Template One requires a hero image.";
        }),
    }),

    defineField({
      name: "heroSlides",
      title: "Hero Slides",
      type: "array",
      group: "hero",

      of: [
        defineArrayMember({
          type: "projectImage",
        }),
      ],

      hidden: ({ document }) =>
        document?.template !== "one",
    }),

    defineField({
      name: "callout",
      type: "text",
      group: "hero",

      hidden: ({ document }) =>
        document?.template !== "one",
    }),

    // -------------------------
    // TEMPLATE ONE — BODY
    // -------------------------

    defineField({
      name: "bodyDescription",
      title: "Body Description",
      type: "text",
      group: "body",

      description:
        "Optional alternative to the general project description.",

      hidden: ({ document }) =>
        document?.template !== "one",
    }),

    defineField({
      name: "bodyText",
      title: "Main Body Text",
      type: "text",
      group: "body",

      hidden: ({ document }) =>
        document?.template !== "one",
    }),

    defineField({
      name: "sections",
      title: "Project Sections",
      type: "array",
      group: "body",

      of: [
        defineArrayMember({
          type: "projectSection",
        }),
      ],

      hidden: ({ document }) =>
        document?.template !== "one",

      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.template !== "one") {
            return true;
          }

          return value && value.length > 0
            ? true
            : "Template One requires at least one project section.";
        }),
    }),
    // -------------------------
    // TEMPLATE TWO — CAROUSEL
    // -------------------------

    defineField({
      name: "carouselMedia",
      title: "Carousel Media",
      type: "array",
      group: "body",

      description:
        "Curated images and videos for the 3D carousel.",

      of: [
        defineArrayMember({
          type: "projectImage",
          title: "Image",
        }),

        defineArrayMember({
          type: "carouselVideo",
          title: "Video",
        }),
      ],

      hidden: ({ document }) =>
        document?.template !== "two",

      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.template !== "two") {
            return true;
          }

          return value && value.length > 0
            ? true
            : "Add at least one carousel media item.";
        }),
    }),

    // -------------------------
    // TEMPLATE TWO — GALLERY
    // -------------------------

    defineField({
      name: "gallery",
      title: "Museum Gallery",
      type: "array",
      group: "gallery",

      description:
        "Optional collection of individually framed images.",

      of: [
        defineArrayMember({
          type: "galleryImage",
        }),
      ],

      hidden: ({ document }) =>
        document?.template !== "two",
    }),
    defineField({
      name: "listed",
      title: "Show in Homepage & Index",
      type: "boolean",
      group: "navigation",
      initialValue: false,

      description:
        "Include this project in the public project directory.",
    }),

    defineField({
      name: "category",
      title: "Project Category",
      type: "string",
      group: "navigation",

      options: {
        list: [
          {
            title: "Editorial Systems",
            value: "editorial-systems",
          },
          {
            title: "Motion & Play",
            value: "motion-and-play",
          },
          {
            title: "Brand & Identity",
            value: "brand-and-identity",
          },
          {
            title: "Spatial Experiences",
            value: "spatial-experiences",
          },
        ],
      },

      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.listed && !value
            ? "Select a project category."
            : true
        ),
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "navigation",
      initialValue: 0,

      validation: (rule) => rule.integer().min(0),

      description:
        "Lower numbers appear first within a category.",
    }),

    defineField({
      name: "homePosition",
      title: "Homepage Position",
      type: "object",
      group: "navigation",

      fields: [
        defineField({
          name: "x",
          title: "Horizontal Offset",
          type: "number",
          validation: (rule) =>
            rule.required().min(-50).max(50),
        }),

        defineField({
          name: "y",
          title: "Vertical Offset",
          type: "number",
          validation: (rule) =>
            rule.required().min(-50).max(50),
        }),

        defineField({
          name: "rotation",
          title: "Rotation",
          type: "number",
          initialValue: 0,

          validation: (rule) =>
            rule.min(-180).max(180),

          description: "Rotation in degrees.",
        }),
      ],

      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.listed &&
          (
            typeof value?.x !== "number" ||
            typeof value?.y !== "number"
          )
            ? "Assign a homepage position."
            : true
        ),
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "year",
      media: "thumbnail",
    },
  },
});