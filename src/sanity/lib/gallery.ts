import type {
  MuseumFrame,
  MuseumGalleryItem,
  MuseumSize,
} from "@/features/projects/components/ProjectMuseumGallery";

import type { SanityGalleryImage } from "@/sanity/types";

const FRAME_PATTERN: MuseumFrame[] = [
  "thin",
  "mat",
  "thin",
  "double",
  "thin",
  "ornate",
  "mat",
  "double",
  "thin",
  "mat",
  "thin",
];

const SIZE_PATTERN: MuseumSize[] = [
  "medium",
  "small",
  "large",
  "small",
  "medium",
  "medium",
  "large",
  "small",
  "small",
  "large",
  "medium",
];

const RATIO_PATTERN = [
  "4 / 5",
  "3 / 2",
  "4 / 5",
  "1 / 1",
  "2 / 3",
] as const;

export function resolveGallery(
  images: SanityGalleryImage[],
): MuseumGalleryItem[] {
  return images.map((image, index) => ({
    src: image.src,
    alt: image.alt,

    frame:
      image.frame && image.frame !== "auto"
        ? image.frame
        : FRAME_PATTERN[
            index % FRAME_PATTERN.length
          ],

    size:
      image.size && image.size !== "auto"
        ? image.size
        : SIZE_PATTERN[
            index % SIZE_PATTERN.length
          ],

    aspectRatio:
      image.aspectRatio &&
      image.aspectRatio !== "auto"
        ? image.aspectRatio
        : RATIO_PATTERN[
            index % RATIO_PATTERN.length
          ],
  }));
}