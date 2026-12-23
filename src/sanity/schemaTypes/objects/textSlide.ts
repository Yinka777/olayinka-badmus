import { defineField, defineType } from "sanity";

export const textSlide = defineType({
  name: "textSlide",
  title: "Text Slide",
  type: "object",

  fields: [
    defineField({
      name: "content",
      title: "Content",
      type: "richText",
      validation: (rule) => rule.required().min(1),
    }),

    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),

    defineField({
      name: "variant",
      title: "Text Treatment",
      type: "string",
      initialValue: "excerpt",

      options: {
        list: [
          { title: "Excerpt", value: "excerpt" },
          { title: "Poem", value: "poem" },
          { title: "Article", value: "article" },
        ],

        layout: "radio",
      },
    }),
  ],

  preview: {
    select: {
      title: "caption",
      subtitle: "variant",
    },

    prepare({ title, subtitle }) {
      return {
        title: title || "Text Slide",
        subtitle,
      };
    },
  },
});