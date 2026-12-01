// From johno/june@d22e27b3 packages/design-system/src/server/spinner.tsx.
import styles from "./spinner.module.css";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export interface OwnSpinnerProps extends EscapeHatchProps {
  /** `sm` and `md` match the icon sizes; `lg` matches a medium control. */
  size?: "sm" | "md" | "lg";
  /** Announced to screen readers. Defaults to "Loading". */
  label?: string;
}

export type SpinnerProps = OwnSpinnerProps &
  ElementProps<"span", OwnSpinnerProps>;

/**
 * An indeterminate loading indicator. It's a `role="status"` region labelled
 * "Loading" (or `label`), and it slows down under `prefers-reduced-motion`.
 */
export const Spinner = ({
  size = "md",
  label = "Loading",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SpinnerProps) => {
  return (
    <span
      role="status"
      aria-label={label}
      {...props}
      className={clsx(styles.spinner, styles[size], dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
};
