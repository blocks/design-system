import type { FontFaceDefinition } from "./css.js";
import { systemMono, systemSans } from "./values.js";

/**
 * Geist and Geist Mono (SIL OFL 1.1, see fonts/OFL.txt), plus fallback faces
 * whose metrics match them so the swap doesn't shift layout. `src` names the
 * files in the package's fonts/ directory: pass `assetBaseUrl` to
 * `renderTokensCss` when the stylesheet lives elsewhere.
 * From johno/june@d22e27b3 packages/design-system/src/tokens/index.ts.
 */
export const geistFontFaces = [
  { family: "Geist", src: 'url("Geist-Variable.woff2") format("woff2")', weight: "100 900" },
  { family: "Geist Mono", src: 'url("GeistMono-Variable.woff2") format("woff2")', weight: "100 900" },
  {
    family: "Geist Fallback",
    src: 'local("Arial")',
    weight: "100 549",
    sizeAdjust: "102.56%",
    ascentOverride: "98.48%",
    descentOverride: "28.28%",
    lineGapOverride: "0%",
  },
  {
    family: "Geist Fallback",
    src: 'local("Arial Bold"), local("Arial-BoldMT")',
    weight: "550 649",
    sizeAdjust: "100.35%",
    ascentOverride: "100.65%",
    descentOverride: "28.9%",
    lineGapOverride: "0%",
  },
  {
    family: "Geist Fallback",
    src: 'local("Arial Bold"), local("Arial-BoldMT")',
    weight: "650 900",
    sizeAdjust: "102.54%",
    ascentOverride: "98.49%",
    descentOverride: "28.28%",
    lineGapOverride: "0%",
  },
  {
    family: "Geist Mono Fallback",
    src: 'local("Courier New")',
    sizeAdjust: "99.98%",
    ascentOverride: "101.02%",
    descentOverride: "29%",
    lineGapOverride: "0%",
  },
] as const satisfies readonly FontFaceDefinition[];

/** The font tokens with Geist in front of the system stacks. */
export const geistFonts = {
  body: `"Geist", "Geist Fallback", ${systemSans}`,
  heading: `"Geist", "Geist Fallback", ${systemSans}`,
  monospace: `"Geist Mono", "Geist Mono Fallback", ${systemMono}`,
} as const;
