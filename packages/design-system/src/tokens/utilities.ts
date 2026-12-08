import { tokens } from "./values.js";

/**
 * A family of utility classes: `.<prefix>-<key> { <property>: <value> }` for
 * each value. Utilities generated with `responsive` also get
 * `.<bp>:<prefix>-<key>` variants inside `@media (--ds-<bp>)`.
 */
interface UtilityFamily {
  prefix: string;
  properties: string[];
  /**
   * Each key's value. A function gets the breakpoint suffix (`""` for the
   * base rule, `"-md"` inside `@media (--ds-md)`), for values that read a
   * per-breakpoint custom property.
   */
  values: Record<string, string | ((suffix: string) => string)>;
}

const tokenValues = (
  category: Record<string, unknown>,
  cssVar: (key: string) => string,
) => Object.fromEntries(Object.keys(category).map((key) => [key, cssVar(key)]));

const keywords = (...values: string[]) =>
  Object.fromEntries(values.map((value) => [value, value]));

const space = tokenValues(tokens.space, (key) => `var(--ds-space-${key})`);
const spaceOrAuto = { ...space, auto: "auto" };

const sides = {
  "": [""],
  "-x": ["-left", "-right"],
  "-y": ["-top", "-bottom"],
  "-top": ["-top"],
  "-right": ["-right"],
  "-bottom": ["-bottom"],
  "-left": ["-left"],
};

function sided(
  prefix: string,
  property: string,
  values: Record<string, string>,
): UtilityFamily[] {
  return Object.entries(sides).map(([suffix, propertySuffixes]) => ({
    prefix: `${prefix}${suffix}`,
    properties: propertySuffixes.map((side) => `${property}${side}`),
    values,
  }));
}

const flexAlignment = {
  start: "flex-start",
  end: "flex-end",
  center: "center",
  baseline: "baseline",
  stretch: "stretch",
};

const borderValues = {
  none: "none",
  default: "var(--ds-border-width-sm) solid var(--ds-color-border-subtle)",
  accent: "var(--ds-border-width-sm) solid var(--ds-color-accent)",
  danger: "var(--ds-border-width-sm) solid var(--ds-color-danger)",
};

/** Box's layout utilities. Every family is responsive. */
export const boxUtilities: UtilityFamily[] = [
  {
    prefix: "width",
    properties: ["width"],
    values: { ...space, full: "100%", "100vw": "100vw" },
  },
  {
    prefix: "height",
    properties: ["height"],
    values: { ...space, full: "100%", "100vh": "100vh" },
  },
  {
    prefix: "min-height",
    properties: ["min-height"],
    values: { ...space, full: "100%", "100vh": "100vh" },
  },
  {
    prefix: "max-height",
    properties: ["max-height"],
    values: { ...space, full: "100%", "100vh": "100vh" },
  },
  {
    prefix: "max-width",
    properties: ["max-width"],
    values: {
      ...tokenValues(tokens.measures, (key) => `var(--ds-measure-${key})`),
      full: "100%",
      "100vw": "100vw",
    },
  },
  ...sided("pad", "padding", space),
  ...sided("margin", "margin", spaceOrAuto),
  { prefix: "gap", properties: ["gap"], values: space },
  {
    prefix: "display",
    properties: ["display"],
    values: keywords("block", "inline", "inline-block", "flex", "grid", "none"),
  },
  {
    prefix: "justify-content",
    properties: ["justify-content"],
    values: {
      start: "flex-start",
      end: "flex-end",
      ...keywords("center", "space-between", "space-around", "space-evenly"),
    },
  },
  { prefix: "align-items", properties: ["align-items"], values: flexAlignment },
  {
    prefix: "align-self",
    properties: ["align-self"],
    values: { auto: "auto", ...flexAlignment },
  },
  {
    prefix: "flex-direction",
    properties: ["flex-direction"],
    values: keywords("row", "row-reverse", "column", "column-reverse"),
  },
  {
    prefix: "flex-wrap",
    properties: ["flex-wrap"],
    values: keywords("nowrap", "wrap", "wrap-reverse"),
  },
  {
    prefix: "flex-grow",
    properties: ["flex-grow"],
    values: keywords("0", "1"),
  },
  {
    prefix: "flex-shrink",
    properties: ["flex-shrink"],
    values: keywords("0", "1"),
  },
  {
    prefix: "flex",
    properties: ["flex"],
    values: {
      "1": "1 1 0%",
      auto: "1 1 auto",
      initial: "0 1 auto",
      none: "none",
    },
  },
  {
    prefix: "text-align",
    properties: ["text-align"],
    values: keywords("left", "center", "right", "justify"),
  },
  ...sided("border", "border", borderValues).filter(
    (family) => !family.prefix.endsWith("-x") && !family.prefix.endsWith("-y"),
  ),
  {
    prefix: "position",
    properties: ["position"],
    values: keywords("static", "relative", "absolute", "fixed", "sticky"),
  },
];

const colorValues = tokenValues(
  tokens.colors,
  (key) => `var(--ds-color-${key})`,
);

/** Semantic color utilities. Text and background colors are responsive. */
export const colorUtilities: UtilityFamily[] = [
  { prefix: "color", properties: ["color"], values: colorValues },
  {
    prefix: "background-color",
    properties: ["background-color"],
    values: colorValues,
  },
];
const borderColorUtilities: UtilityFamily[] = [
  { prefix: "border-color", properties: ["border-color"], values: colorValues },
];

/** Typography utilities for Text and the font hooks. */
export const textUtilities: UtilityFamily[] = [
  {
    prefix: "font-size",
    properties: ["font-size"],
    values: tokenValues(
      tokens.fontSizes,
      (key) => `var(--ds-font-size-${key})`,
    ),
  },
  {
    prefix: "font-weight",
    properties: ["font-weight"],
    values: tokenValues(
      tokens.fontWeights,
      (key) => `var(--ds-font-weight-${key})`,
    ),
  },
  {
    prefix: "line-height",
    properties: ["line-height"],
    values: tokenValues(
      tokens.lineHeights,
      (key) => `var(--ds-line-height-${key})`,
    ),
  },
  {
    prefix: "font-family",
    properties: ["font-family"],
    values: tokenValues(tokens.fonts, (key) => `var(--ds-font-${key})`),
  },
];

/** Border utilities for Card, the inputs and the border hooks. */
export const borderUtilities: UtilityFamily[] = [
  {
    prefix: "border-radius",
    properties: ["border-radius"],
    values: tokenValues(
      tokens.borderRadius,
      (key) => `var(--ds-border-radius-${key})`,
    ),
  },
  {
    prefix: "border-width",
    properties: ["border-width"],
    values: tokenValues(
      tokens.borderWidths,
      (key) => `var(--ds-border-width-${key})`,
    ),
  },
  {
    prefix: "border-style",
    properties: ["border-style"],
    values: keywords("solid", "dashed", "dotted", "none"),
  },
];

/**
 * Grid's equal-column templates, 1 to 12, and `columns-template`, which
 * reads a custom template Grid sets inline: `--ds-grid-template-columns`,
 * or `--ds-grid-template-columns-md` inside `@media (--ds-md)`. Counts and
 * templates share each breakpoint's block, so either can follow the other.
 * Responsive.
 */
export const gridUtilities: UtilityFamily[] = [
  {
    prefix: "columns",
    properties: ["grid-template-columns"],
    values: {
      ...Object.fromEntries(
        Array.from({ length: 12 }, (_, index) => [String(index + 1), `repeat(${index + 1}, minmax(0, 1fr))`]),
      ),
      template: (suffix: string) => `var(--ds-grid-template-columns${suffix})`,
    },
  },
];

const header =
  "/* Generated by scripts/generate-tokens.ts from src/tokens. Do not edit. */";

function rules(families: UtilityFamily[], breakpoint?: string) {
  const classPrefix = breakpoint ? `${breakpoint}:` : "";
  const suffix = breakpoint ? `-${breakpoint}` : "";
  return families.flatMap(({ prefix, properties, values }) =>
    Object.entries(values).map(([key, value]) => {
      const className = `${classPrefix}${prefix}-${key}`.replaceAll(":", "\\:");
      const resolved = typeof value === "function" ? value(suffix) : value;
      const declarations = properties
        .map((property) => `${property}: ${resolved};`)
        .join(" ");
      return `.${className} { ${declarations} }`;
    }),
  );
}

function render(families: UtilityFamily[], responsive: UtilityFamily[] = []) {
  const lines = [header, "", ...rules(families)];
  if (responsive.length > 0) {
    for (const breakpoint of Object.keys(tokens.breakpoints)) {
      lines.push(
        "",
        `@media (--ds-${breakpoint}) {`,
        ...rules(responsive, breakpoint).map((rule) => `  ${rule}`),
        "}",
      );
    }
  }
  return [...lines, ""].join("\n");
}

/** The generated utility CSS modules, keyed by file name. */
export function renderUtilityModules(): Record<string, string> {
  return {
    "box.module.css": render(boxUtilities, boxUtilities),
    "colors.module.css": render(
      [...colorUtilities, ...borderColorUtilities],
      colorUtilities,
    ),
    "text.module.css": render(textUtilities),
    "border.module.css": render(borderUtilities),
    "grid.module.css": render(gridUtilities, gridUtilities),
  };
}
