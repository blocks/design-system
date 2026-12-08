// From johno/june@d22e27b3 packages/design-system/src/server/grid.tsx, with
// responsive column counts and templates from the generated grid utilities.
import type { CSSProperties, ElementType } from "react";
import gridStyles from "../../generated/grid.module.css";
import { clsx } from "../../shared/clsx.js";
import { type ResponsiveValue, responsiveEntries } from "../../shared/responsive.js";
import { Box, type BoxProps } from "../box/box.js";

/** A column count from 1 to 12. */
export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type GridProps<T extends ElementType = "div"> = Omit<BoxProps<T>, "gap" | "display"> & {
  /**
   * Equal columns, from 1 to 12, or a `grid-template-columns` value such as
   * `"minmax(0, 1.15fr) minmax(0, 1fr)"`. Responsive, and a breakpoint
   * object can mix the two, e.g. `{ base: 1, md: "minmax(0, 2fr) 18rem" }`.
   * Defaults to `1`.
   */
  columns?: ResponsiveValue<GridColumns | string>;
  /** `sm`, `md`, `lg` or `xl`. Defaults to `"md"`. Responsive. */
  gap?: ResponsiveValue<"sm" | "md" | "lg" | "xl">;
};

/**
 * Column classes for each breakpoint. A count picks its generated class; a
 * template picks `columns-template` and sets the custom property it reads.
 */
function columnClasses(columns: ResponsiveValue<GridColumns | string>) {
  const classNames: string[] = [];
  const style: Record<string, string> = {};
  for (const [breakpoint, value] of responsiveEntries(columns)) {
    const at = breakpoint === "base" ? "" : `${breakpoint}:`;
    const className = gridStyles[`${at}columns-${typeof value === "number" ? value : "template"}`];
    if (!className) continue;
    classNames.push(className);
    if (typeof value === "string") {
      style[`--ds-grid-template-columns${breakpoint === "base" ? "" : `-${breakpoint}`}`] = value;
    }
  }
  return { classNames, style };
}

/** A CSS grid of equal columns or custom column templates. Takes Box props. */
export const Grid = <T extends ElementType = "div">({
  columns = 1,
  gap = "md",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: GridProps<T>) => {
  const { classNames, style } = columnClasses(columns);
  const hasTemplate = Object.keys(style).length > 0;

  return (
    <Box
      {...(rest as BoxProps<T>)}
      display="grid"
      gap={gap}
      dangerouslySetClassName={clsx(...classNames, dangerouslySetClassName)}
      dangerouslySetStyle={hasTemplate || dangerouslySetStyle ? ({ ...style, ...dangerouslySetStyle } as CSSProperties) : undefined}
    />
  );
};
