import styles from "../generated/border.module.css";
import colorStyles from "../generated/colors.module.css";
import type { BorderWidthToken, ColorToken } from "../tokens/index.js";
import { clsx } from "./clsx.js";

export interface BorderStyleProps {
  /** A color token for the border, e.g. `"border"`. */
  borderColor?: ColorToken;
  /** A border width token: `none`, `sm`, `md` or `lg`. */
  borderWidth?: BorderWidthToken;
  /** The border line style. */
  borderStyle?: "solid" | "dashed" | "dotted" | "none";
}

export const useBorderStyle = ({
  borderColor,
  borderWidth,
  borderStyle,
  ...restProps
}: BorderStyleProps) => {
  const className = clsx(
    borderColor && colorStyles[`border-color-${borderColor}`],
    borderWidth && styles[`border-width-${borderWidth}`],
    borderStyle && styles[`border-style-${borderStyle}`],
  );

  return { className, restProps };
};
