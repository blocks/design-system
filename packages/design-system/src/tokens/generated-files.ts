import { cssVarName, renderCustomMediaCss, renderFontFace, renderTokensCss } from "./css.js";
import { geistFontFaces, geistFonts } from "./fonts.js";
import { renderUtilityModules } from "./utilities.js";

/** fonts/geist.css: the Geist faces and the font tokens that use them. */
export function renderGeistCss(): string {
  return [
    "/* Geist and Geist Mono, SIL Open Font License 1.1 (OFL.txt). Import after styles.css or tokens.css. */",
    "",
    ...geistFontFaces.flatMap((face) => renderFontFace(face)),
    ":root {",
    ...Object.entries(geistFonts).map(([key, value]) => `  ${cssVarName("fonts", key)}: ${value};`),
    "}",
    "",
  ].join("\n");
}

/** Every file in src/generated, keyed by name, rendered from the tokens. */
export function generatedFiles(): Record<string, string> {
  return {
    "tokens.css": renderTokensCss(),
    "media.css": renderCustomMediaCss(),
    "geist.css": renderGeistCss(),
    ...renderUtilityModules(),
  };
}
