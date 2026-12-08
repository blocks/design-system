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

/**
 * Maps a (possibly responsive) free-form value, such as an aspect ratio or a
 * column template, to classes and custom properties: `prefix` with
 * `--<variable>` for the base value and `prefix-<bp>` with `--<variable>-<bp>`
 * for each breakpoint. The CSS Module defines each class, inside
 * `@media (--ds-<bp>)` for a breakpoint, to read its property.
 */
export function responsiveCustomProperties<T extends string | number>(
  styles: Record<string, string>,
  prefix: string,
  variable: string,
  value: ResponsiveValue<T> | undefined,
  toCss: (value: T) => string | undefined = String,
): { classNames: string[]; style: Record<string, string> } {
  const classNames: string[] = [];
  const style: Record<string, string> = {};
  if (value === undefined || value === null) return { classNames, style };

  const byBreakpoint: Array<[string, T | undefined]> = isResponsiveObject(value)
    ? [
        ["base", value.base],
        ...breakpoints.map((bp): [string, T | undefined] => [bp, value[bp]]),
      ]
    : [["base", value]];

  for (const [breakpoint, breakpointValue] of byBreakpoint) {
    if (breakpointValue === undefined) continue;
    const css = toCss(breakpointValue);
    if (css === undefined) continue;
    const suffix = breakpoint === "base" ? "" : `-${breakpoint}`;
    const className = styles[`${prefix}${suffix}`];
    if (!className) continue;
    classNames.push(className);
    style[`--${variable}${suffix}`] = css;
  }
  return { classNames, style };
}
