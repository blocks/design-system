import type { FontToken } from "../tokens/index.js";
import textStyles from "../generated/text.module.css";

type FontFamilyValue = FontToken;

export interface FontFamilyProps {
  /** A font token: `body`, `heading` or `monospace`. */
  fontFamily?: FontFamilyValue;
}

export const useFontFamily = ({
  fontFamily,
  ...restProps
}: FontFamilyProps) => {
  const fontFamilyClass = fontFamily
    ? textStyles[`font-family-${fontFamily}`]
    : "";

  const className = `${fontFamilyClass}`.trim();

  return { className, restProps };
};
