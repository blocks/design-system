// From johno/june@d22e27b3 packages/design-system/src/server/text.tsx.
import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import type { ColorToken, FontSizeToken, LineHeightToken } from "../../tokens/index.js";
import textStyles from "../../generated/text.module.css";
import colorStyles from "../../generated/colors.module.css";
import { type FontWeightProps, useFontWeight } from "../../shared/useFontWeight.js";
import { type MarginProps, useMargin } from "../../shared/useMargin.js";
import { type FontFamilyProps, useFontFamily } from "../../shared/useFontFamily.js";
import type {
  EscapeHatchProps,
  PolymorphicProps,
} from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

// `inherit` sets no size class, so the text takes its parent's value.
type FontSizeValue = FontSizeToken | "inherit";
type LineHeightValue = LineHeightToken | "inherit";
type ColorValue = ColorToken;

export interface BaseTextProps
  extends FontWeightProps, MarginProps, FontFamilyProps, EscapeHatchProps {
  children?: ReactNode;
  /** A font size token, e.g. `"sm"` or `"heading"`, or `"inherit"` to keep the parent's size. Defaults to `"body"`. */
  fontSize?: FontSizeValue;
  /** `body` or `heading`, or `"inherit"` to keep the parent's. Defaults to `"body"`. */
  lineHeight?: LineHeightValue;
  /** A color token. Defaults to `"text"`. */
  color?: ColorValue;
}

export type TextProps<T extends ElementType = "span"> = PolymorphicProps<
  T,
  BaseTextProps
>;

/**
 * Styled text from the font, size, weight and color tokens. Renders a
 * `<span>` unless you pass `as`.
 */
export const Text = <T extends ElementType = "span">({
  as,
  children,
  fontSize = "body",
  lineHeight = "body",
  color = "text",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: TextProps<T>) => {
  const Component = as || "span";

  const { className: fontWeightClass, restProps: restWithoutFontWeight } =
    useFontWeight(rest);
  const { className: fontFamilyClass, restProps: restWithoutFontFamily } =
    useFontFamily(restWithoutFontWeight);
  const { className: marginClass, restProps: restWithoutMargin } = useMargin(
    restWithoutFontFamily,
  );

  const className = clsx(
    fontSize === "inherit" ? undefined : textStyles[`font-size-${fontSize}`],
    fontWeightClass,
    fontFamilyClass,
    lineHeight === "inherit" ? undefined : textStyles[`line-height-${lineHeight}`],
    colorStyles[`color-${color}`],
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
