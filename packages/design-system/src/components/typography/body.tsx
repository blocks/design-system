// From johno/june@d22e27b3 packages/design-system/src/server/body.tsx.
import { Text, type TextProps } from "./text.js";

export type BodyProps = Omit<TextProps<"p">, "as"> & {
  /** `"p"` or `"span"`. Defaults to `"p"`. */
  as?: "p" | "span";
};

/** A paragraph of body text at the `md` size. Pass `as="span"` for inline text. */
export const Body = ({ as = "p", ...rest }: BodyProps) => {
  return (
    <Text
      as={as}
      fontSize="md"
      fontWeight="body"
      lineHeight="body"
      {...(rest as TextProps<"p">)}
    />
  );
};

/** Body text at the `sm` size. */
export const BodySmall = ({ as = "p", ...rest }: BodyProps) => {
  return (
    <Text
      as={as}
      fontSize="sm"
      fontWeight="body"
      lineHeight="body"
      {...(rest as TextProps<"p">)}
    />
  );
};
