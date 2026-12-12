import {
  getAttachmentSrcset,
  getAttachmentUrl,
  getFocalPoint,
  getHeight,
  getWidth,
} from "@apostrophecms/apostrophe-astro/helpers/universal";

export interface AposImageAttachment {
  _alt?: string | null;
  _url?: string;
  _urls?: Record<string, string>;
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  [key: string]: unknown;
}

export interface AposImageFields {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

export interface AposImage {
  _id?: string;
  alt?: string | null;
  attachment?: AposImageAttachment;
  _fields?: AposImageFields;
  [key: string]: unknown;
}

export type AposImageField = AposImage | AposImage[] | null | undefined;

export interface ImageView {
  src: string;
  srcset: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  objectPosition: string;
  aspectRatio?: string;
  style?: string;
}

export interface ImageViewOptions {
  src?: string;
  srcset?: boolean;
  alt?: string | null;
  size?: string;
  aspectRatio?: boolean;
  fallbackPosition?: string;
  class?: string;
}

export function getFirstImage(field?: AposImageField): AposImage | undefined {
  return Array.isArray(field) ? field[0] : (field ?? undefined);
}

export function getImageView(
  image?: AposImage | null,
  options: ImageViewOptions = {},
): ImageView {
  const target = image as object;
  const width = getWidth(target);
  const height = getHeight(target);

  return {
    src:
      options.src ??
      getAttachmentUrl(
        target,
        options.size ? { size: options.size } : undefined,
      ),
    srcset: options.srcset === false ? "" : getAttachmentSrcset(target),
    alt: image?.alt || image?.attachment?._alt || options.alt || "",
    width,
    height,
    objectPosition: getFocalPoint(target, options.fallbackPosition),
    aspectRatio:
      options.aspectRatio && width && height ? `${width}/${height}` : undefined,
    style: options.class,
  };
}

export interface AposBackground {
  _image?: AposImageField;
  backgroundImage?: { _image?: AposImageField; [key: string]: unknown } | null;
  [key: string]: unknown;
}

export function getBackgroundImage(
  background?: AposBackground | null,
): AposImage | undefined {
  return (
    getFirstImage(background?._image) ??
    getFirstImage(background?.backgroundImage?._image)
  );
}
