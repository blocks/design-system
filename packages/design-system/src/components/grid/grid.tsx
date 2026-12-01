// From johno/june@d22e27b3 packages/design-system/src/server/grid.tsx, with
// responsive column counts from the generated grid utilities.
import type { CSSProperties, ElementType } from "react";
import gridStyles from "../../generated/grid.module.css";
import { clsx } from "../../shared/clsx.js";
import { type ResponsiveValue, responsiveClasses } from "../../shared/responsive.js";
import { Box, type BoxProps } from "../box/box.js";

/** A column count from 1 to 12. */
export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type GridProps<T extends ElementType = "div"> = Omit<BoxProps<T>, "gap" | "display"> & {
  /**
   * Equal columns, from 1 to 12, or a `grid-template-columns` value. A count
   * is responsive, e.g. `{ base: 1, md: 3 }`. Defaults to `1`.
   */
  columns?: ResponsiveValue<GridColumns> | string;
  /** `sm`, `md`, `lg` or `xl`. Defaults to `"md"`. Responsive. */
  gap?: ResponsiveValue<"sm" | "md" | "lg" | "xl">;
};

/** A CSS grid of equal columns, or a custom column template. Takes Box props. */
export const Grid = <T extends ElementType = "div">({
  columns = 1,
  gap = "md",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: GridProps<T>) => {
  // A custom template can't be a class, so it goes through inline style.
  const template = typeof columns === "string" ? columns : undefined;
  const style: CSSProperties | undefined =
    template || dangerouslySetStyle ? { gridTemplateColumns: template, ...dangerouslySetStyle } : undefined;

  return (
    <Box
      {...(rest as BoxProps<T>)}
      display="grid"
      gap={gap}
      dangerouslySetClassName={clsx(
        template === undefined && responsiveClasses(gridStyles, "columns", columns as ResponsiveValue<GridColumns>),
        dangerouslySetClassName,
      )}
      dangerouslySetStyle={style}
    />
  );
};
