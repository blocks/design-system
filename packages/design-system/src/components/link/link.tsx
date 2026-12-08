// From johno/june@d22e27b3 packages/design-system/src/server/link.tsx, with
// an opt-in decoration.
import type { ElementType } from "react";
import { clsx } from "../../shared/clsx.js";
import { Text, type TextProps } from "../typography/text.js";
import styles from "./link.module.css";

export type LinkDecoration = "underline" | "hover" | "none";

export type LinkProps<T extends ElementType = "a"> = TextProps<T> & {
  /**
   * `underline` keeps the browser's underline, for links in running text.
   * `hover` underlines only under the pointer; `none` never underlines,
   * even on hover, for navigation, footers and actions whose placement
   * already says they're links. Defaults to `"underline"`.
   */
  decoration?: LinkDecoration;
};

/**
 * A text link, `accent-text` by default, in the font size and line height
 * of the text around it unless you pass `fontSize` or `lineHeight`. Pass
 * `as` to render a router link, e.g. `<Link as={NextLink} href="/runs">`;
 * the package itself never imports a router.
 */
export const Link = <T extends ElementType = "a">({
  as,
  color = "accent-text",
  fontSize = "inherit",
  lineHeight = "inherit",
  decoration = "underline",
  dangerouslySetClassName,
  ...rest
}: LinkProps<T>) => {
  return (
    <Text
      as={as ?? "a"}
      color={color}
      fontSize={fontSize}
      lineHeight={lineHeight}
      {...(rest as TextProps<T>)}
      dangerouslySetClassName={clsx(decoration !== "underline" && styles[`decoration-${decoration}`], dangerouslySetClassName)}
    />
  );
};
