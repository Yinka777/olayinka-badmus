import type { SchemaTypeDefinition } from "sanity";

import { project } from "./documents/project";

import { projectImage } from "./objects/projectImage";
import { richText } from "./objects/richText";
import { imageSlide } from "./objects/imageSlide";
import { textSlide } from "./objects/textSlide";
import { projectSection } from "./objects/projectSection";
import { carouselVideo } from "./objects/carouselVideo";
import { galleryImage } from "./objects/galleryImage";
import { siteSettings } from "./documents/siteSettings";
import { categoryMedia } from "./objects/categoryMedia";

export const schema: {
  types: SchemaTypeDefinition[];
} = {
  types: [
    project,
    siteSettings,

    projectImage,
    richText,
    imageSlide,
    textSlide,
    projectSection,
    carouselVideo,
    galleryImage,
    categoryMedia,
  ],
};