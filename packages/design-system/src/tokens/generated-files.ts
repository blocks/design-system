import { renderCustomMediaCss, renderTokensCss } from "./css.js";
import { renderUtilityModules } from "./utilities.js";

/** Every file in src/generated, keyed by name, rendered from the tokens. */
export function generatedFiles(): Record<string, string> {
  return {
    "tokens.css": renderTokensCss(),
    "media.css": renderCustomMediaCss(),
    ...renderUtilityModules(),
  };
}
