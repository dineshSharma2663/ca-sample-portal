import { images, type ImageKey } from "@/content/images";
import type { SiteImage } from "@/types";

/** Resolves an image key from content to an image, falling back to the office photo. */
export function getImage(key: string | undefined): SiteImage {
  return (key && key in images ? images[key as ImageKey] : images.office) as SiteImage;
}
