import { radixScales } from "./radix.js";

export { radixScales };

export type ColorScale = keyof typeof radixScales;
type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * A reference to a generated scale var, such as `slate-12`
 * (`--ds-slate-12`), `indigo-dark-a3` (`--ds-indigo-dark-a3`), or a literal
 * hex color for the few values every theme shares.
 */
export type ColorRef =
  | `${ColorScale}-${"" | "a"}${Step}`
  | `${ColorScale}-dark-${"" | "a"}${Step}`
  | `#${string}`;

export type ThemedColor = { light: ColorRef; dark: ColorRef };

/** The same step of a scale in each theme. */
function step(scale: ColorScale, n: Step): ThemedColor {
  return { light: `${scale}-${n}`, dark: `${scale}-dark-${n}` };
}

function intent(scale: ColorScale, fg: ThemedColor) {
  return {
    subtle: step(scale, 3),
    solid: step(scale, 9),
    hover: step(scale, 10),
    text: step(scale, 11),
    fg,
  };
}

const white: ThemedColor = { light: "#fff", dark: "#fff" };
// Radix recommends dark text on the bright amber solid in both themes.
const onAmber: ThemedColor = { light: "slate-12", dark: "slate-12" };

const accent = intent("indigo", white);
const danger = intent("red", white);
const warning = intent("amber", onAmber);
const success = intent("green", white);
const info = intent("blue", white);

/**
 * The semantic color tier. Components only read these, never a scale var.
 * They follow Radix's step roles: 1–2 app backgrounds, 3–5 component fills,
 * 6–8 borders and focus, 9–10 solid fills, 11–12 text.
 */
export const semanticColors = {
  bg: step("slate", 1),
  "bg-subtle": step("slate", 2),
  surface: step("slate", 3),
  "surface-hover": step("slate", 4),
  "surface-active": step("slate", 5),
  selected: step("indigo", 4),
  "border-subtle": step("slate", 6),
  border: step("slate", 7),
  "border-strong": step("slate", 8),
  // Step 8 is Radix's focus step, but it's under 3:1 against the
  // backgrounds; step 9 keeps focus rings visible in both themes.
  "focus-ring": step("indigo", 9),
  accent: accent.solid,
  "accent-hover": accent.hover,
  "accent-fg": accent.fg,
  "accent-subtle": accent.subtle,
  "accent-text": accent.text,
  danger: danger.solid,
  "danger-hover": danger.hover,
  "danger-fg": danger.fg,
  "danger-subtle": danger.subtle,
  "danger-text": danger.text,
  warning: warning.solid,
  "warning-hover": warning.hover,
  "warning-fg": warning.fg,
  "warning-subtle": warning.subtle,
  "warning-text": warning.text,
  success: success.solid,
  "success-hover": success.hover,
  "success-fg": success.fg,
  "success-subtle": success.subtle,
  "success-text": success.text,
  info: info.solid,
  "info-hover": info.hover,
  "info-fg": info.fg,
  "info-subtle": info.subtle,
  "info-text": info.text,
  "text-muted": step("slate", 11),
  text: step("slate", 12),
  // The light alpha scale darkens in both themes, so it works as a scrim.
  overlay: { light: "slate-a9", dark: "slate-a11" },
} as const satisfies Record<string, ThemedColor>;

export type SemanticColor = keyof typeof semanticColors;
