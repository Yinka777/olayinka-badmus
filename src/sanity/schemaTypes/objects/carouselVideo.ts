import { defineField, defineType } from "sanity";

export const carouselVideo = defineType({
  name: "carouselVideo",
  title: "Carousel Video",
  type: "object",

  fields: [
    defineField({
      name: "video",
      title: "Video File",
      type: "file",

      options: {
        accept: "video/mp4,video/webm",
      },

      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "poster",
      title: "Poster Image",
      type: "projectImage",
    }),

    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],

  preview: {
    select: {
      title: "caption",
      media: "poster",
    },

    prepare({ title, media }) {
      return {
        title: title || "Carousel Video",
        subtitle: "Video",
        media,
      };
    },
  },
});