import {
  defineType,
  defineField,
  defineArrayMember,
} from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",

  groups: [
    {
      name: "identity",
      title: "Identity",
      default: true,
    },
    {
      name: "homepage",
      title: "Homepage",
    },
    {
      name: "about",
      title: "About",
    },
    {
      name: "contact",
      title: "Contact",
    },
    {
      name: "seo",
      title: "SEO",
    },
  ],

  fields: [
    // -------------------------
    // IDENTITY
    // -------------------------

    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      group: "identity",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "role",
      title: "Professional Title",
      type: "string",
      group: "identity",
    }),

    defineField({
      name: "location",
      type: "string",
      group: "identity",
    }),

    defineField({
      name: "nameMeaning",
      title: "Meaning of Name",
      type: "text",
      rows: 2,
      group: "identity",
    }),

    // -------------------------
    // HOMEPAGE
    // -------------------------

    defineField({
      name: "editorialMedia",
      title: "Editorial Systems",
      type: "categoryMedia",
      group: "homepage",
    }),

    defineField({
      name: "motionMedia",
      title: "Motion & Play",
      type: "categoryMedia",
      group: "homepage",
    }),

    defineField({
      name: "brandMedia",
      title: "Brand & Identity",
      type: "categoryMedia",
      group: "homepage",
    }),

    defineField({
      name: "spatialMedia",
      title: "Spatial Experiences",
      type: "categoryMedia",
      group: "homepage",
    }),

    // -------------------------
    // ABOUT
    // -------------------------

    defineField({
      name: "biography",
      title: "Biography",
      type: "richText",
      group: "about",
    }),

    defineField({
      name: "enquiries",
      title: "Enquiries",
      type: "richText",
      group: "about",
    }),

    // -------------------------
    // CONTACT
    // -------------------------

    defineField({
      name: "email",
      title: "Contact Email",
      type: "email",
      group: "contact",
    }),

    defineField({
      name: "socialLinks",
      title: "External Links",
      type: "array",
      group: "contact",

      of: [
        defineArrayMember({
          type: "object",

          fields: [
            defineField({
              name: "label",
              title: "Link Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),

            defineField({
              name: "url",
              type: "url",
              validation: (rule) =>
                rule.required().uri({
                  scheme: ["http", "https"],
                }),
            }),
          ],

          preview: {
            select: {
              title: "label",
              subtitle: "url",
            },
          },
        }),
      ],
    }),

    // -------------------------
    // SEO
    // -------------------------

    defineField({
      name: "siteTitle",
      title: "Website Title",
      type: "string",
      group: "seo",
    }),

    defineField({
      name: "siteDescription",
      title: "Website Description",
      type: "text",
      rows: 3,
      group: "seo",

      validation: (rule) =>
        rule.max(160).warning(
          "Consider keeping this under 160 characters.",
        ),
    }),

    defineField({
      name: "socialImage",
      title: "Social Sharing Image",
      type: "projectImage",
      group: "seo",

      description:
        "Recommended image dimensions: 1200 × 630 px.",
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Site Settings",
        subtitle: "Global portfolio content",
      };
    },
  },
});