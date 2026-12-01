import type { SpaceToken } from "../tokens/index.js";
import boxStyles from "../generated/box.module.css";
import { type ResponsiveValue, responsiveClasses } from "./responsive.js";
import { clsx } from "./clsx.js";

export interface PaddingProps {
  /** Padding on all sides. A space token, e.g. `"md"`. Responsive. */
  padding?: ResponsiveValue<SpaceToken>;
  /** Padding on the left and right. A space token, e.g. `"md"`. Responsive. */
  paddingX?: ResponsiveValue<SpaceToken>;
  /** Padding on the top and bottom. A space token, e.g. `"md"`. Responsive. */
  paddingY?: ResponsiveValue<SpaceToken>;
  /** Padding on the left. A space token, e.g. `"md"`. Responsive. */
  paddingLeft?: ResponsiveValue<SpaceToken>;
  /** Padding on the right. A space token, e.g. `"md"`. Responsive. */
  paddingRight?: ResponsiveValue<SpaceToken>;
  /** Padding on the top. A space token, e.g. `"md"`. Responsive. */
  paddingTop?: ResponsiveValue<SpaceToken>;
  /** Padding on the bottom. A space token, e.g. `"md"`. Responsive. */
  paddingBottom?: ResponsiveValue<SpaceToken>;
}

export const usePadding = <T extends PaddingProps>(props: T) => {
  const {
    padding,
    paddingX,
    paddingY,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    ...restProps
  } = props;

  const className = clsx(
    responsiveClasses(boxStyles, "pad", padding),
    responsiveClasses(boxStyles, "pad-x", paddingX),
    responsiveClasses(boxStyles, "pad-y", paddingY),
    responsiveClasses(boxStyles, "pad-left", paddingLeft),
    responsiveClasses(boxStyles, "pad-right", paddingRight),
    responsiveClasses(boxStyles, "pad-top", paddingTop),
    responsiveClasses(boxStyles, "pad-bottom", paddingBottom),
  );

  return { className, restProps };
};
