import { defineField, defineType } from "sanity";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery Image",
  type: "object",

  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "projectImage",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "frame",
      title: "Frame Style",
      type: "string",
      initialValue: "auto",

      options: {
        list: [
          { title: "Automatic", value: "auto" },
          { title: "Thin", value: "thin" },
          { title: "Mat", value: "mat" },
          { title: "Double", value: "double" },
          { title: "Ornate", value: "ornate" },
          { title: "Baroque", value: "baroque" },
        ],
      },
    }),

    defineField({
      name: "size",
      title: "Display Size",
      type: "string",
      initialValue: "auto",

      options: {
        list: [
          { title: "Automatic", value: "auto" },
          { title: "Small", value: "small" },
          { title: "Medium", value: "medium" },
          { title: "Large", value: "large" },
        ],

        layout: "radio",
      },
    }),

    defineField({
      name: "aspectRatio",
      title: "Aspect Ratio",
      type: "string",
      initialValue: "auto",

      options: {
        list: [
          { title: "Automatic", value: "auto" },
          { title: "Square — 1:1", value: "1 / 1" },
          { title: "Portrait — 4:5", value: "4 / 5" },
          { title: "Portrait — 2:3", value: "2 / 3" },
          { title: "Landscape — 3:2", value: "3 / 2" },
          { title: "Landscape — 4:3", value: "4 / 3" },
          { title: "Widescreen — 16:9", value: "16 / 9" },
        ],
      },
    }),
  ],

  preview: {
    select: {
      title: "image.caption",
      alt: "image.alt",
      media: "image",
      frame: "frame",
      size: "size",
    },

    prepare({ title, alt, media, frame, size }) {
      return {
        title: title || alt || "Gallery Image",
        subtitle: `${frame ?? "auto"} · ${size ?? "auto"}`,
        media,
      };
    },
  },
});