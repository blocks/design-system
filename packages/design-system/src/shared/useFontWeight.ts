import type { FontWeightToken } from "../tokens/index.js";
import textStyles from "../generated/text.module.css";

type FontWeightValue = FontWeightToken;

export interface FontWeightProps {
  /** A font weight token: `body`, `medium`, `semibold`, `heading` or `bold`. */
  fontWeight?: FontWeightValue;
}

export const useFontWeight = ({
  fontWeight,
  ...restProps
}: FontWeightProps) => {
  const fontWeightClass = fontWeight
    ? textStyles[`font-weight-${fontWeight}`]
    : "";

  const className = `${fontWeightClass}`.trim();

  return { className, restProps };
};
