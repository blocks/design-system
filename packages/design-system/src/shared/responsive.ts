import type { BreakpointToken } from "../tokens/index.js";

export type ResponsiveObject<T> = { base?: T } & {
  [Breakpoint in BreakpointToken]?: T;
};

export type ResponsiveValue<T> = T | ResponsiveObject<T>;

const breakpoints: BreakpointToken[] = ["sm", "md", "lg", "xl"];

/**
 * Checks if a value is a responsive object
 */
export function isResponsiveObject<T>(
  value: ResponsiveValue<T>,
): value is ResponsiveObject<T> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    ["base", ...breakpoints].some((key) =>
      Object.hasOwn(value, key),
    )
  );
}

/**
 * Maps a (possibly responsive) prop value to utility classes: `prefix-value`
 * for the base value and `bp:prefix-value` for each breakpoint. Values with
 * no matching class in `styles` are skipped.
 */
export function responsiveClasses<T extends string | number>(
  styles: Record<string, string>,
  prefix: string,
  value: ResponsiveValue<T> | undefined,
): string[] {
  if (value === undefined || value === null) return [];

  const byBreakpoint: Array<[string, T | undefined]> = isResponsiveObject(value)
    ? [
        ["base", value.base],
        ...breakpoints.map((bp): [string, T | undefined] => [bp, value[bp]]),
      ]
    : [["base", value]];

  return byBreakpoint.flatMap(([breakpoint, breakpointValue]) => {
    if (breakpointValue === undefined) return [];
    const name =
      breakpoint === "base"
        ? `${prefix}-${breakpointValue}`
        : `${breakpoint}:${prefix}-${breakpointValue}`;
    const className = styles[name];
    return className ? [className] : [];
  });
}
