import styles from "../generated/border.module.css";
import type { BorderRadiusToken } from "../tokens/index.js";

export type BorderRadiusValue = BorderRadiusToken;

export type BorderRadiusProps = {
  /** A border radius token, e.g. `"md"`, `"pill"` or `"circle"`. */
  borderRadius?: BorderRadiusValue;
};

export const useBorderRadius = ({
  borderRadius,
  ...restProps
}: BorderRadiusProps) => {
  const className = borderRadius
    ? (styles[`border-radius-${borderRadius}`] ?? "")
    : "";

  return { className, restProps };
};
