// From johno/june@d22e27b3 packages/design-system/src/server/heading.tsx.
import { Text, type TextProps } from "./text.js";

type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span";

export type HeadingProps = Omit<TextProps<"h3">, "as"> & {
  /** A heading level from `"h1"` to `"h6"`, or `"span"`. Defaults to `"h3"`. */
  as?: HeadingElement;
};

/**
 * A heading in the heading font, size and weight. Renders an `<h3>` unless
 * you pass `as`; choose the level for the outline and `fontSize` for the
 * look, independently.
 */
export const Heading = ({ as = "h3", ...rest }: HeadingProps) => {
  return (
    <Text
      as={as}
      fontSize="heading"
      fontFamily="heading"
      fontWeight="heading"
      lineHeight="heading"
      margin="none"
      {...(rest as TextProps<"h3">)}
    />
  );
};
