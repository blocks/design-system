// Media: a cropping frame for images and artwork, with overlay layers. New in
// @blocks/design-system for the North Bound Goods storefront patterns (hero,
// product tile, product gallery); no donor component.
import type { ComponentPropsWithRef, CSSProperties, ElementType } from "react";
import type { PolymorphicProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import { type ResponsiveValue, responsiveCustomProperties } from "../../shared/responsive.js";
import { type BorderRadiusProps, useBorderRadius } from "../../shared/useBorderRadius.js";
import { Box, type BoxProps } from "../box/box.js";
import styles from "./media.module.css";

/** A CSS aspect ratio: a number (`1.5`) or a ratio string (`"16 / 9"`). */
export type MediaAspectRatio = number | string;

export type MediaProps<T extends ElementType = "div"> = Omit<BoxProps<T>, "display"> &
  BorderRadiusProps & {
    /**
     * Width to height, e.g. `"16 / 9"`, `"1 / 1.07"` or `1`. The frame
     * reserves this space before the image loads and grows if an overlay’s
     * content needs more height. Responsive.
     */
    aspectRatio?: ResponsiveValue<MediaAspectRatio>;
  };

/**
 * A frame that reserves space at an aspect ratio and clips what's inside it.
 * Children share one cell: `Media.Image` fills the frame, other content
 * (an `<svg>`, a `<picture>`) is centered, and `Media.Overlay` layers sit on
 * top. Renders a `<div>` unless you pass `as`, e.g. `as="figure"`.
 */
const MediaRoot = <T extends ElementType = "div">({
  aspectRatio,
  borderRadius,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: MediaProps<T>) => {
  const { className: radiusClass } = useBorderRadius({ borderRadius });
  const ratio = responsiveCustomProperties(styles, "aspect-ratio", "ds-media-aspect-ratio", aspectRatio);
  const style =
    ratio.classNames.length > 0 || dangerouslySetStyle
      ? ({ ...ratio.style, ...dangerouslySetStyle } as CSSProperties)
      : undefined;
  return (
    <Box
      {...(rest as BoxProps<T>)}
      dangerouslySetClassName={clsx(styles.media, ...ratio.classNames, radiusClass, dangerouslySetClassName)}
      dangerouslySetStyle={style}
    />
  );
};

export type MediaFit = "cover" | "contain";

export interface BaseMediaImageProps {
  /** `cover` crops to fill the frame; `contain` shows the whole image. Defaults to `"cover"`. */
  fit?: MediaFit;
  /**
   * The point to keep in view when the frame crops the image, as a CSS
   * `object-position`, e.g. `"70% 40%"` or `"right"`. Defaults to the center.
   */
  focalPoint?: string;
}

export type MediaImageProps<T extends ElementType = "img"> = PolymorphicProps<T, BaseMediaImageProps>;

/**
 * An image that fills its `Media` frame. Renders an `<img>` and passes every
 * native attribute through (`alt`, `width`, `height`, `srcSet`, `sizes`,
 * `loading`); pass `as` for a framework image, e.g. `as={NextImage}`. Inside a
 * `<picture>`, put `Media.Image` in place of its `<img>`.
 */
export const MediaImage = <T extends ElementType = "img">({
  as,
  fit = "cover",
  focalPoint,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: MediaImageProps<T>) => {
  const Component = as || "img";
  const style =
    focalPoint || dangerouslySetStyle ? { objectPosition: focalPoint, ...dangerouslySetStyle } : undefined;
  return (
    <Component
      {...(rest as ComponentPropsWithRef<typeof Component>)}
      className={clsx(styles.image, styles[`fit-${fit}`], dangerouslySetClassName)}
      style={style}
    />
  );
};

export type MediaOverlayPlacement =
  | "fill"
  | "center"
  | "top"
  | "bottom"
  | "start"
  | "end"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end";

export type MediaOverlayProps<T extends ElementType = "div"> = BoxProps<T> & {
  /**
   * Where the layer sits in the frame. `fill` covers it (lay out the content
   * with Box props); the others size the layer to its content and place it
   * at a side or corner. Defaults to `"fill"`.
   */
  placement?: MediaOverlayPlacement;
};

/**
 * A layer over the media: hero copy, a badge or a corner action. Layers stack
 * in source order above the image. The layer itself lets clicks through, so
 * an empty decorative layer (a gradient) never blocks what's under it; its
 * children take clicks and focus as usual.
 */
export const MediaOverlay = <T extends ElementType = "div">({
  placement = "fill",
  dangerouslySetClassName,
  ...rest
}: MediaOverlayProps<T>) => {
  return (
    <Box
      {...(rest as BoxProps<T>)}
      dangerouslySetClassName={clsx(styles.overlay, styles[`placement-${placement}`], dangerouslySetClassName)}
    />
  );
};

/**
 * A frame that crops media to an aspect ratio, with `Media.Image` and
 * `Media.Overlay`. Server-safe: import `MediaImage` and `MediaOverlay` by
 * name or use the dot API from anywhere.
 */
export const Media = Object.assign(MediaRoot, {
  Image: MediaImage,
  Overlay: MediaOverlay,
});
