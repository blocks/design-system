// From johno/june@d22e27b3 packages/design-system/src/server/card.tsx.
import type { ElementType } from "react";
import { Box, type BoxProps } from "../box/box.js";
import { type BorderStyleProps, useBorderStyle } from "../../shared/useBorderStyle.js";
import { type BorderRadiusProps, useBorderRadius } from "../../shared/useBorderRadius.js";
import { clsx } from "../../shared/clsx.js";

export type CardProps<T extends ElementType = "div"> = BoxProps<T> &
  BorderStyleProps &
  BorderRadiusProps;

/**
 * A Box with a subtle border, rounded corners and `md` padding. `padding`
 * replaces the default; `paddingX` and `paddingY` refine it.
 */
export const Card = <T extends ElementType = "div">({
  borderColor = "border-subtle",
  borderWidth = "sm",
  borderStyle = "solid",
  borderRadius = "md",
  padding = "md",
  dangerouslySetClassName,
  ...rest
}: CardProps<T>) => {
  const { className: borderStyleClass } = useBorderStyle({
    borderColor,
    borderWidth,
    borderStyle,
  });
  const { className: borderRadiusClass } = useBorderRadius({ borderRadius });

  return (
    <Box
      padding={padding}
      {...(rest as BoxProps<T>)}
      dangerouslySetClassName={clsx(
        borderStyleClass,
        borderRadiusClass,
        dangerouslySetClassName,
      )}
    />
  );
};
