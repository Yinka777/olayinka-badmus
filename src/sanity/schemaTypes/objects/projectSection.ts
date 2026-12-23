import {
  defineField,
  defineType,
  defineArrayMember,
} from "sanity";

export const projectSection = defineType({
  name: "projectSection",
  title: "Project Section",
  type: "object",

  fields: [
    defineField({
      name: "thumbnail",
      type: "projectImage",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "caption",
      title: "Section Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "bodyText",
      title: "Section Description",
      type: "text",
    }),

    defineField({
      name: "secondarySlides",
      title: "Secondary Slides",
      type: "array",

      of: [
        defineArrayMember({ type: "imageSlide" }),
        defineArrayMember({ type: "textSlide" }),
      ],
    }),
  ],

  preview: {
    select: {
      title: "caption",
      media: "thumbnail",
    },
  },
});