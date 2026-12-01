import { defineField, defineType } from "sanity";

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
        ],

        layout: "radio",
      },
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