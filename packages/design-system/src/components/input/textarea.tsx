// From johno/june@d22e27b3 packages/design-system/src/server/textarea.tsx.
import { useBorderStyle } from "../../shared/useBorderStyle.js";
import { useBorderRadius } from "../../shared/useBorderRadius.js";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import styles from "./textarea.module.css";

export interface OwnTextareaProps extends EscapeHatchProps {
  /** `"error"` shows the danger border and sets `aria-invalid`. Defaults to `"default"`. */
  variant?: "default" | "error";
}

export type TextareaProps = OwnTextareaProps &
  ElementProps<"textarea", OwnTextareaProps>;

/** A multi-line text input, styled like Input. */
export const Textarea = ({
  variant = "default",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: TextareaProps) => {
  const borderStyle = useBorderStyle({
    borderColor: variant === "error" ? "danger" : "border",
    borderWidth: "sm",
    borderStyle: "solid",
  });
  const borderRadius = useBorderRadius({ borderRadius: "sm" });

  return (
    <textarea
      aria-invalid={variant === "error" || undefined}
      {...props}
      className={clsx(
        styles.textarea,
        borderStyle.className,
        borderRadius.className,
        dangerouslySetClassName,
      )}
      style={dangerouslySetStyle}
    />
  );
};
