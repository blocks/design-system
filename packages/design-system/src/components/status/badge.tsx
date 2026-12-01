// From johno/june@d22e27b3 packages/design-system/src/server/badge.tsx.
import styles from "./badge.module.css";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type BadgeTone =
  "neutral" | "accent" | "danger" | "warning" | "success" | "info";

interface OwnBadgeProps extends EscapeHatchProps {
  /** The semantic color. Defaults to `"neutral"`. */
  tone?: BadgeTone;
  /** `"subtle"` (default) tints the background; `"solid"` fills it. */
  variant?: "subtle" | "solid";
}

export type BadgeProps = OwnBadgeProps & ElementProps<"span", OwnBadgeProps>;

/** A short status label, such as a run's state or a count. */
export const Badge = ({
  tone = "neutral",
  variant = "subtle",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: BadgeProps) => {
  return (
    <span
      {...props}
      className={clsx(
        styles.badge,
        styles[tone],
        variant === "solid" && styles.solid,
        dangerouslySetClassName,
      )}
      style={dangerouslySetStyle}
    />
  );
};
