// From johno/june@d22e27b3 packages/design-system/src/server/code.tsx.
import { Text, type TextProps } from "../typography/text.js";

export type CodeProps = Omit<TextProps<"code">, "as"> & {
  /** `"code"`, `"pre"` or `"span"`. Defaults to `"code"`. */
  as?: "code" | "pre" | "span";
};

/** Inline code in the monospace font. */
export const Code = ({ as = "code", ...rest }: CodeProps) => {
  return (
    <Text
      as={as}
      fontSize="code"
      fontFamily="monospace"
      {...(rest as TextProps<"code">)}
    />
  );
};
