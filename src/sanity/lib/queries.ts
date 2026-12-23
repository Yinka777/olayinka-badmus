import { defineQuery } from "next-sanity";

export const PROJECT_METADATA_QUERY = defineQuery(`
  *[
    _type == "project" &&
    slug.current == $slug
  ][0] {
    title,
    description,

    "image": select(
      defined(thumbnail.asset->url) =>
        thumbnail {
          "src": asset->url,
          "alt": coalesce(alt, "")
        },

      defined(heroImage.asset->url) =>
        heroImage {
          "src": asset->url,
          "alt": coalesce(alt, "")
        },

      null
    )
  }
`);

export const SITEMAP_PROJECTS_QUERY = defineQuery(`
  *[
    _type == "project" &&
    listed == true &&
    defined(slug.current)
  ] {
    "slug": slug.current,
    _updatedAt
  }
`);

export const TEMPLATE_ONE_PROJECT_QUERY = defineQuery(`
  *[
    _type == "project" &&
    slug.current == $slug &&
    template == "one"
  ][0] {
    _id,
    title,
    "slug": slug.current,
    "year": coalesce(year, ""),
    "description": coalesce(description, ""),
    "disciplines": coalesce(disciplines, []),
    "collaborators": coalesce(collaborators, []),
    "role": coalesce(role, ""),

    "callout": coalesce(callout, ""),

    heroImage {
      "src": asset->url,
      "alt": coalesce(alt, ""),
      caption,
      objectPosition
    },

    "slides": coalesce(
      heroSlides[defined(asset->url)] {
        "src": asset->url,
        "alt": coalesce(alt, ""),
        caption,
        objectPosition
      },
      []
    ),

    "bodyDescription": coalesce(
      bodyDescription,
      description,
      ""
    ),

    "bodyText": coalesce(bodyText, ""),

    "items": coalesce(
      sections[defined(thumbnail.asset->url)] {
        _key,
        caption,
        "bodyText": coalesce(bodyText, ""),

        thumbnail {
          "src": asset->url,
          "alt": coalesce(alt, ""),
          caption,
          objectPosition
        },

        "secondarySlides": coalesce(
          secondarySlides[
            _type == "textSlide" ||
            (
              _type == "imageSlide" &&
              defined(image.asset->url)
            )
          ] {
            _key,

            _type == "imageSlide" => {
              "type": "image",
              "src": image.asset->url,
              "alt": coalesce(image.alt, ""),
              "caption": image.caption,
              "objectPosition": image.objectPosition,
              "display": coalesce(display, "contain"),

              "width": image.asset->metadata.dimensions.width,
              "height": image.asset->metadata.dimensions.height,

              "editorialAlign": coalesce(editorialAlign, "left"),
              "editorialText": coalesce(editorialText, ""),

              defined(secondImage.asset->url) => {
                "secondImage": {
                  "src": secondImage.asset->url,
                  "alt": coalesce(secondImage.alt, ""),
                  "caption": secondImage.caption,
                  "objectPosition": secondImage.objectPosition
                }
              }
            },

            _type == "textSlide" => {
              "type": "text",
              "portableText": coalesce(content, []),
              caption,
              "variant": coalesce(variant, "excerpt")
            }
          },
          []
        )
      },
      []
    )
  }
`);

export const TEMPLATE_TWO_PROJECT_QUERY = defineQuery(`
  *[
    _type == "project" &&
    slug.current == $slug &&
    template == "two"
  ][0] {
    _id,
    title,
    "slug": slug.current,

    "year": coalesce(year, ""),
    "description": coalesce(description, ""),
    "disciplines": coalesce(disciplines, []),
    "collaborators": coalesce(collaborators, []),
    "role": coalesce(role, ""),

    "media": coalesce(
      carouselMedia[
        (
          _type == "projectImage" &&
          defined(asset->url)
        ) ||
        (
          _type == "carouselVideo" &&
          defined(video.asset->url)
        )
      ] {
        _key,

        _type == "projectImage" => {
          "type": "image",
          "src": asset->url,
          "alt": coalesce(alt, "")
        },

        _type == "carouselVideo" => {
          "type": "video",
          "src": video.asset->url,

          defined(poster.asset->url) => {
            "poster": poster.asset->url
          }
        }
      },
      []
    ),

    "gallery": coalesce(
      gallery[defined(image.asset->url)] {
        _key,

        "src": image.asset->url,
        "alt": coalesce(image.alt, ""),

        "frame": coalesce(frame, "auto"),
        "size": coalesce(size, "auto"),
        "aspectRatio": coalesce(aspectRatio, "auto")
      },
      []
    )
  }
`);

export const PROJECT_DIRECTORY_QUERY = defineQuery(`
  *[
    _type == "project" &&
    listed == true &&
    defined(category) &&
    defined(slug.current) &&
    defined(thumbnail.asset->url) &&
    defined(homePosition.x) &&
    defined(homePosition.y)
  ] | order(coalesce(order, 0) asc, title asc) {
    _id,
    title,

    "slug": slug.current,
    "href": "/work/" + slug.current,

    category,
    template,

    "order": coalesce(order, 0),

    "image": {
      "src": thumbnail.asset->url,
      "alt": coalesce(thumbnail.alt, title)
    },

    "position": {
      "x": homePosition.x,
      "y": homePosition.y
    },

    "rotation": coalesce(homePosition.rotation, 0)
  }
`);

export const PROJECT_TEMPLATE_QUERY = defineQuery(`
  *[
    _type == "project" &&
    slug.current == $slug
  ][0] {
    _id,
    template
  }
`);

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[
    _type == "siteSettings" &&
    _id == "siteSettings"
  ][0] {
    name,
    role,
    location,
    nameMeaning,

    biography,
    enquiries,

    email,
    "socialLinks": coalesce(socialLinks, []),

    siteTitle,
    siteDescription,

    socialImage {
      "src": asset->url,
      "alt": coalesce(alt, "")
    },

    "featuredMedia": [
      {
        "categoryKey": "editorial-systems",
        "media": editorialMedia[0]
      },
      {
        "categoryKey": "motion-and-play",
        "media": motionMedia[0]
      },
      {
        "categoryKey": "brand-and-identity",
        "media": brandMedia[0]
      },
      {
        "categoryKey": "spatial-experiences",
        "media": spatialMedia[0]
      }
    ][] {
      categoryKey,

      media {
        _type == "projectImage" => {
          "type": "image",
          "src": asset->url,
          "alt": coalesce(alt, "")
        },

        _type == "carouselVideo" => {
          "type": "video",
          "src": video.asset->url,

          defined(poster.asset->url) => {
            "poster": poster.asset->url
          }
        }
      }
    }
  }
`);