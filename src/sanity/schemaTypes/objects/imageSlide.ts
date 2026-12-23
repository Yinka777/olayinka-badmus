import { defineField, defineType } from "sanity";
import { hasImageAsset } from "../utils/hasImageAsset";

export const imageSlide = defineType({
  name: "imageSlide",
  title: "Image Slide",
  type: "object",

  fields: [
    defineField({
      name: "image",
      type: "projectImage",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "display",
      title: "Display Mode",
      type: "string",
      initialValue: "contain",

      options: {
        list: [
          { title: "Contain", value: "contain" },
          { title: "Cover", value: "cover" },
          { title: "Scrollable", value: "scroll" },
          { title: "Editorial", value: "editorial" },
          { title: "Diptych", value: "diptych" },
        ],

        layout: "radio",
      },
    }),

    defineField({
      name: "editorialAlign",
      title: "Image Alignment",
      type: "string",
      initialValue: "left",

      hidden: ({ parent }) =>
        parent?.display !== "editorial",

      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
      },
    }),

    defineField({
      name: "editorialText",
      title: "Editorial Text",
      type: "text",
      rows: 3,

      description:
        "Optional text displayed alongside the image.",

      hidden: ({ parent }) =>
        parent?.display !== "editorial",
    }),

    defineField({
      name: "secondImage",
      title: "Second Image",
      type: "projectImage",

      hidden: ({ parent }) =>
        parent?.display !== "diptych",

      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {
            display?: string;
          } | undefined;

          if (
            parent?.display === "diptych" &&
            !hasImageAsset(value)
          ) {
            return "A diptych requires a second image.";
          }

          return true;
        }),
    }),
  ],

  preview: {
    select: {
      title: "image.caption",
      alt: "image.alt",
      media: "image",
      subtitle: "display",
    },

    prepare({ title, alt, media, subtitle }) {
      return {
        title: title || alt || "Image Slide",
        media,
        subtitle,
      };
    },
  },
});