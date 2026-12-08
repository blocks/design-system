/**
 * The design tokens. These typed sources are the single source of truth:
 * `scripts/generate-tokens.ts` renders them into the `--ds-*` custom
 * properties in `tokens.css`, and the style props derive their types from
 * them.
 */
import { radixScales, semanticColors, type SemanticColor } from "./colors.js";

/** Spacing scale in px, doubling from 1px. */
export const space = {
  none: 0,
  xxs: 1,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 16,
  xl: 32,
  xxl: 64,
  xxxl: 128,
  xxxxl: 256,
  xxxxxl: 512,
} as const;

export const systemSans =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';
export const systemMono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/**
 * Neutral system stacks. `fonts/geist.css` swaps Geist in by redefining
 * `--ds-font-*`; a scoped stylesheet can name its own families instead.
 */
export const fonts = {
  body: systemSans,
  heading: systemSans,
  monospace: systemMono,
} as const;

/** Font sizes in px. */
export const fontSizes = {
  body: 16,
  heading: 24,
  code: 14,
  xxs: 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  xxxxl: 64,
  xxxxxl: 96,
} as const;

export const fontWeights = {
  body: 400,
  medium: 500,
  heading: 600,
  bold: 700,
  semibold: 600,
} as const;

export const lineHeights = {
  body: 1.5,
  heading: 1.125,
} as const;

/**
 * Max widths for readable text. These are rem rather than ch because ch
 * follows the loaded font's "0" glyph, so a ch width changes when the web
 * font swaps in. The values match the old 45ch/65ch/80ch in the system font.
 */
export const measures = {
  sm: "26rem",
  md: "38rem",
  lg: "46rem",
} as const;

export const borderRadius = {
  none: "0",
  button: "4px",
  pill: "9999px",
  circle: "50%",
  sm: "4px",
  md: "8px",
  xl: "12px",
  xxl: "16px",
  xxxl: "24px",
} as const;

export const borderWidths = {
  none: "0",
  sm: "1px",
  md: "2px",
  lg: "4px",
} as const;

/**
 * Min widths for the responsive props and the `@custom-media` queries:
 * `(--ds-md)` matches at or above md, `(--ds-below-md)` below it.
 */
export const breakpoints = {
  sm: "40rem",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
} as const;

/** Shadows from the light slate alpha scale, which reads as shadow in both themes. */
export const shadows = {
  sm: "0 1px 2px var(--ds-slate-a3)",
  md: "0 1px 2px var(--ds-slate-a3), 0 4px 12px var(--ds-slate-a4)",
  lg: "0 4px 8px var(--ds-slate-a3), 0 16px 40px var(--ds-slate-a6)",
} as const;

export const zIndices = {
  dropdown: 1000,
  sticky: 1100,
  drawer: 1200,
  overlay: 1300,
  modal: 1400,
  toast: 1500,
} as const;

export const durations = {
  /** What reduced-motion users get: effectively no animation. */
  instant: "1ms",
  fast: "100ms",
  normal: "200ms",
  slow: "300ms",
} as const;

export const easings = {
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  emphasized: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** For continuous motion such as spinners. */
  linear: "linear",
} as const;

export const controlHeights = {
  sm: "28px",
  md: "32px",
  lg: "40px",
} as const;

export const iconSizes = {
  sm: "16px",
  md: "20px",
} as const;

/**
 * Fixed dimensions of layout chrome. Container reads `container-width` (its
 * cap, gutters included) and `container-gutter` (its inline padding); a site
 * theme can redefine either, e.g. a fluid `clamp()` gutter.
 */
export const layout = {
  "sidebar-width": "280px",
  "container-width": "80rem",
  "container-gutter": "16px",
} as const;

/** Token categories that render as one `--ds-<prefix>-<key>` var per key. */
export const scalarTokens = {
  space,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  measures,
  borderRadius,
  borderWidths,
  breakpoints,
  shadows,
  zIndices,
  durations,
  easings,
  controlHeights,
  iconSizes,
  layout,
} as const;

export const tokens = {
  ...scalarTokens,
  colors: semanticColors,
  colorScales: radixScales,
} as const;

export type Tokens = typeof tokens;
export type ScalarTokens = typeof scalarTokens;
export type SpaceToken = keyof typeof space;
export type FontToken = keyof typeof fonts;
export type FontSizeToken = keyof typeof fontSizes;
export type FontWeightToken = keyof typeof fontWeights;
export type LineHeightToken = keyof typeof lineHeights;
export type ColorToken = SemanticColor;
export type { ColorRef, ColorScale, ThemedColor } from "./colors.js";
export type MeasureToken = keyof typeof measures;
export type BorderRadiusToken = keyof typeof borderRadius;
export type BorderWidthToken = keyof typeof borderWidths;
export type BreakpointToken = keyof typeof breakpoints;
export type ShadowToken = keyof typeof shadows;
export type ZIndexToken = keyof typeof zIndices;
export type DurationToken = keyof typeof durations;
export type EasingToken = keyof typeof easings;
export type ControlHeightToken = keyof typeof controlHeights;
export type IconSizeToken = keyof typeof iconSizes;
