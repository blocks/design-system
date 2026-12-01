// From johno/june@d22e27b3 packages/design-system/src/server/box.tsx.
import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import type {
  EscapeHatchProps,
  PolymorphicProps,
} from "../../shared/escape-hatch.js";
import boxStyles from "../../generated/box.module.css";
import colorStyles from "../../generated/colors.module.css";
import type { ColorToken, MeasureToken, SpaceToken } from "../../tokens/index.js";
import { type MarginProps, useMargin } from "../../shared/useMargin.js";
import { type PaddingProps, usePadding } from "../../shared/usePadding.js";
import { clsx } from "../../shared/clsx.js";
import { type ResponsiveValue, responsiveClasses } from "../../shared/responsive.js";

type SpaceValue = SpaceToken;
type ColorValue = ColorToken;
type MeasureValue = MeasureToken | "100vw" | "full";
type HeightValue = SpaceValue | "100vh" | "full";
type WidthValue = SpaceValue | "100vw" | "full";
type BorderValue = "none" | "default" | "accent" | "danger";
type DisplayValue =
  "block" | "inline" | "inline-block" | "flex" | "grid" | "none";
type JustifyContentValue =
  | "start"
  | "end"
  | "center"
  | "space-between"
  | "space-around"
  | "space-evenly";
type AlignItemsValue = "start" | "end" | "center" | "baseline" | "stretch";
type FlexDirectionValue = "row" | "row-reverse" | "column" | "column-reverse";
type FlexWrapValue = "nowrap" | "wrap" | "wrap-reverse";
type AlignSelfValue =
  "auto" | "start" | "end" | "center" | "baseline" | "stretch";
type TextAlignValue = "left" | "center" | "right" | "justify";
type PositionValue = "static" | "relative" | "absolute" | "fixed" | "sticky";

export interface BaseBoxProps
  extends MarginProps, PaddingProps, EscapeHatchProps {
  /** A space token, `"100vh"` or `"full"`. Responsive. */
  height?: ResponsiveValue<HeightValue>;
  /** A space token, `"100vw"` or `"full"`. Responsive. */
  width?: ResponsiveValue<WidthValue>;
  /** A space token, `"100vh"` or `"full"`. Responsive. */
  minHeight?: ResponsiveValue<HeightValue>;
  /** A space token, `"100vh"` or `"full"`. Responsive. */
  maxHeight?: ResponsiveValue<HeightValue>;
  /** A text color token. Responsive. */
  color?: ResponsiveValue<ColorValue>;
  /** A background color token, e.g. `"surface"`. Responsive. */
  backgroundColor?: ResponsiveValue<ColorValue>;
  /** A measure token (`sm`, `md`, `lg`), `"100vw"` or `"full"`. Responsive. */
  maxWidth?: ResponsiveValue<MeasureValue>;
  /** The CSS `display`. Responsive. */
  display?: ResponsiveValue<DisplayValue>;

  // Flexbox props
  /** Distributes children along the main axis. Responsive. */
  justifyContent?: ResponsiveValue<JustifyContentValue>;
  /** Aligns children on the cross axis. Responsive. */
  alignItems?: ResponsiveValue<AlignItemsValue>;
  /** The flex main axis. Responsive. */
  flexDirection?: ResponsiveValue<FlexDirectionValue>;
  /** Whether flex children wrap. Responsive. */
  flexWrap?: ResponsiveValue<FlexWrapValue>;
  /** Overrides the parent's `alignItems` for this element. Responsive. */
  alignSelf?: ResponsiveValue<AlignSelfValue>;
  /** `1` to grow into free space. Responsive. */
  flexGrow?: ResponsiveValue<0 | 1>;
  /** `0` to stop shrinking below its size. Responsive. */
  flexShrink?: ResponsiveValue<0 | 1>;
  /** The CSS `flex` shorthand. Responsive. */
  flex?: ResponsiveValue<"1" | "auto" | "initial" | "none">;
  /** A space token between flex or grid children, e.g. `"md"`. Responsive. */
  gap?: ResponsiveValue<SpaceValue>;

  // Text alignment
  /** The CSS `text-align`. Responsive. */
  textAlign?: ResponsiveValue<TextAlignValue>;

  // Border props
  /** A border on all sides: `none`, `default`, `accent` or `danger`. Responsive. */
  border?: ResponsiveValue<BorderValue>;
  /** A top border: `none`, `default`, `accent` or `danger`. Responsive. */
  borderTop?: ResponsiveValue<BorderValue>;
  /** A right border: `none`, `default`, `accent` or `danger`. Responsive. */
  borderRight?: ResponsiveValue<BorderValue>;
  /** A bottom border: `none`, `default`, `accent` or `danger`. Responsive. */
  borderBottom?: ResponsiveValue<BorderValue>;
  /** A left border: `none`, `default`, `accent` or `danger`. Responsive. */
  borderLeft?: ResponsiveValue<BorderValue>;

  // Position
  /** The CSS `position`. Responsive. */
  position?: ResponsiveValue<PositionValue>;

  children?: ReactNode;
}

export type BoxProps<T extends ElementType = "div"> = PolymorphicProps<
  T,
  BaseBoxProps
>;

const getResponsiveClasses = <T extends string | number>(
  value: ResponsiveValue<T> | undefined,
  prefix: string,
  styles: Record<string, string> = boxStyles,
) => responsiveClasses(styles, prefix, value);

/**
 * The layout primitive: spacing, size, color, flexbox and border props from
 * the tokens. Renders a `<div>` unless you pass `as`.
 */
export const Box = <T extends ElementType = "div">({
  as,
  height,
  width,
  minHeight,
  maxHeight,
  color,
  backgroundColor,
  maxWidth,
  display,
  justifyContent,
  alignItems,
  flexDirection,
  flexWrap,
  alignSelf,
  flexGrow,
  flexShrink,
  flex,
  gap,
  textAlign,
  border,
  borderTop,
  borderRight,
  borderBottom,
  borderLeft,
  position,
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: BoxProps<T>) => {
  const Component = as || "div";

  const { className: paddingClass, restProps: restWithoutPadding } =
    usePadding(rest);
  const { className: marginClass, restProps: restWithoutMargin } =
    useMargin(restWithoutPadding);

  const className = clsx(
    // Size classes
    ...getResponsiveClasses(height, "height"),
    ...getResponsiveClasses(minHeight, "min-height"),
    ...getResponsiveClasses(maxHeight, "max-height"),
    ...getResponsiveClasses(width, "width"),
    ...getResponsiveClasses(maxWidth, "max-width"),

    // Display
    ...getResponsiveClasses(display, "display"),

    // Flexbox
    ...getResponsiveClasses(justifyContent, "justify-content"),
    ...getResponsiveClasses(alignItems, "align-items"),
    ...getResponsiveClasses(flexDirection, "flex-direction"),
    ...getResponsiveClasses(flexWrap, "flex-wrap"),
    ...getResponsiveClasses(alignSelf, "align-self"),
    ...getResponsiveClasses(flexGrow, "flex-grow"),
    ...getResponsiveClasses(flexShrink, "flex-shrink"),
    ...getResponsiveClasses(flex, "flex"),
    ...getResponsiveClasses(gap, "gap"),

    // Colors
    ...getResponsiveClasses(color, "color", colorStyles),
    ...getResponsiveClasses(backgroundColor, "background-color", colorStyles),

    // Text
    ...getResponsiveClasses(textAlign, "text-align"),

    // Borders
    ...getResponsiveClasses(border, "border"),
    ...getResponsiveClasses(borderTop, "border-top"),
    ...getResponsiveClasses(borderRight, "border-right"),
    ...getResponsiveClasses(borderBottom, "border-bottom"),
    ...getResponsiveClasses(borderLeft, "border-left"),

    // Position
    ...getResponsiveClasses(position, "position"),

    // Spacing from hooks
    paddingClass,
    marginClass,

    dangerouslySetClassName,
  );

  return (
    <Component
      {...(restWithoutMargin as ComponentPropsWithRef<typeof Component>)}
      className={className || undefined}
      style={dangerouslySetStyle}
    >
      {children}
    </Component>
  );
};
