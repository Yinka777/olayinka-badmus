import type { SchemaTypeDefinition } from "sanity";

import { project } from "./documents/project";

import { projectImage } from "./objects/projectImage";
import { richText } from "./objects/richText";
import { imageSlide } from "./objects/imageSlide";
import { textSlide } from "./objects/textSlide";
import { projectSection } from "./objects/projectSection";
import { carouselVideo } from "./objects/carouselVideo";
import { galleryImage } from "./objects/galleryImage";

export const schema: {
  types: SchemaTypeDefinition[];
} = {
  types: [
    project,
    projectImage,
    richText,
    imageSlide,
    textSlide,
    projectSection,
    carouselVideo,
    galleryImage,
  ],
};