// From johno/june@d22e27b3 packages/design-system/src/server/link.tsx.
import type { ElementType } from "react";
import { Text, type TextProps } from "../typography/text.js";

export type LinkProps<T extends ElementType = "a"> = TextProps<T>;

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
  ...rest
}: LinkProps<T>) => {
  return <Text as={as ?? "a"} color={color} fontSize={fontSize} lineHeight={lineHeight} {...(rest as TextProps<T>)} />;
};
