// From johno/june@d22e27b3 packages/design-system/src/server/stack.tsx.
import type { ElementType } from "react";
import type { ResponsiveValue } from "../../shared/responsive.js";
import { Box, type BoxProps } from "../box/box.js";

type Direction = "row" | "column" | "row-reverse" | "column-reverse";
type Align = "start" | "end" | "center" | "baseline" | "stretch";
type Justify = "start" | "end" | "center" | "space-between" | "space-around" | "space-evenly";

export type StackProps<T extends ElementType = "div"> = Omit<
  BoxProps<T>,
  "display" | "flexDirection" | "alignItems" | "justifyContent" | "flexWrap"
> & {
  /** Main axis. Defaults to `"column"`. Responsive. */
  direction?: ResponsiveValue<Direction>;
  /** Cross axis alignment. Responsive. */
  align?: ResponsiveValue<Align>;
  /** Main axis distribution. Responsive. */
  justify?: ResponsiveValue<Justify>;
  /** Whether children wrap onto new lines. Responsive. */
  wrap?: ResponsiveValue<"nowrap" | "wrap" | "wrap-reverse">;
};

/**
 * Lays out its children in a row or column with `gap` from the space
 * tokens. Every prop is responsive, e.g. `direction={{ base: "column", md: "row" }}`.
 */
export const Stack = <T extends ElementType = "div">({
  direction = "column",
  align,
  justify,
  wrap,
  gap = "md",
  ...rest
}: StackProps<T>) => {
  return (
    <Box
      display="flex"
      flexDirection={direction}
      alignItems={align}
      justifyContent={justify}
      flexWrap={wrap}
      gap={gap}
      {...(rest as BoxProps<T>)}
    />
  );
};
