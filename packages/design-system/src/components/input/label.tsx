// From johno/june@d22e27b3 packages/design-system/src/server/label.tsx.
import { Text, type TextProps } from "../typography/text.js";

export type LabelProps = Omit<TextProps<"label">, "as">;

/** A small, semibold `<label>` for a form control. */
export const Label = ({
  fontSize = "sm",
  fontWeight = "semibold",
  marginBottom = "xxs",
  ...rest
}: LabelProps) => {
  return (
    <Text
      as="label"
      fontSize={fontSize}
      fontWeight={fontWeight}
      marginBottom={marginBottom}
      {...rest}
    />
  );
};
