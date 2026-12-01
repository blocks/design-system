import type { SpaceToken } from "../tokens/index.js";
import boxStyles from "../generated/box.module.css";
import { type ResponsiveValue, responsiveClasses } from "./responsive.js";
import { clsx } from "./clsx.js";

export type MarginSpaceValue = SpaceToken | "auto";

export interface MarginProps {
  /** Margin on all sides. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  margin?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the left and right. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginX?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the top and bottom. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginY?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the left. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginLeft?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the right. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginRight?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the top. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginTop?: ResponsiveValue<MarginSpaceValue>;
  /** Margin on the bottom. A space token or `"auto"`, e.g. `"md"`. Responsive. */
  marginBottom?: ResponsiveValue<MarginSpaceValue>;
}

export const useMargin = <T extends MarginProps>(props: T) => {
  const {
    margin,
    marginX,
    marginY,
    marginLeft,
    marginRight,
    marginTop,
    marginBottom,
    ...restProps
  } = props;

  const className = clsx(
    responsiveClasses(boxStyles, "margin", margin),
    responsiveClasses(boxStyles, "margin-x", marginX),
    responsiveClasses(boxStyles, "margin-y", marginY),
    responsiveClasses(boxStyles, "margin-left", marginLeft),
    responsiveClasses(boxStyles, "margin-right", marginRight),
    responsiveClasses(boxStyles, "margin-top", marginTop),
    responsiveClasses(boxStyles, "margin-bottom", marginBottom),
  );

  return { className, restProps };
};
