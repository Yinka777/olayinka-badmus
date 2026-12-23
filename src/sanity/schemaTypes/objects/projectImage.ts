import { defineField, defineType } from "sanity";

export const projectImage = defineType({
  name: "projectImage",
  title: "Project Image",
  type: "image",

  options: {
    hotspot: true,
  },

  fields: [
    defineField({
      name: "alt",
      title: "Alternative Text",
      type: "string",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),

    defineField({
      name: "objectPosition",
      title: "Object Position",
      type: "string",
      description: "Optional CSS value, e.g. center top or 50% 30%",
    }),
  ],
});