import {
  defineType,
  defineArrayMember,
} from "sanity";

export const categoryMedia = defineType({
  name: "categoryMedia",
  title: "Category Media",
  type: "array",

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

  validation: (rule) => rule.max(1),
});