// From johno/june@d22e27b3 packages/design-system/src/server/input.tsx.
import type { ElementType } from "react";
import { useBorderStyle } from "../../shared/useBorderStyle.js";
import { useBorderRadius } from "../../shared/useBorderRadius.js";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import { Box, type BoxProps } from "../box/box.js";
import { Text, type TextProps } from "../typography/text.js";
import styles from "./input.module.css";

export type InputVariant = "default" | "error";
export type ControlSize = "sm" | "md" | "lg";

export interface FieldStyleProps extends EscapeHatchProps {
  /** `"error"` shows the danger border and sets `aria-invalid`. Defaults to `"default"`. */
  variant?: InputVariant;
  /** Height from the `--ds-control-height-*` tokens. */
  size?: ControlSize;
}

/** The border, radius, size and states every text control shares. */
export function useControlClassName({
  variant = "default",
  size = "md",
  dangerouslySetClassName,
}: FieldStyleProps) {
  const borderStyle = useBorderStyle({
    borderColor: variant === "error" ? "danger" : "border",
    borderWidth: "sm",
    borderStyle: "solid",
  });
  const borderRadius = useBorderRadius({ borderRadius: "sm" });
  return clsx(
    styles.input,
    styles[`size-${size}`],
    borderStyle.className,
    borderRadius.className,
    dangerouslySetClassName,
  );
}

export type InputProps = FieldStyleProps &
  ElementProps<"input", FieldStyleProps>;

const InputComponent = ({
  variant,
  size,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: InputProps) => {
  const className = useControlClassName({
    variant,
    size,
    dangerouslySetClassName,
  });
  return (
    <input
      aria-invalid={variant === "error" || undefined}
      {...props}
      className={className}
      style={dangerouslySetStyle}
    />
  );
};

export type NativeSelectProps = FieldStyleProps &
  ElementProps<"select", FieldStyleProps>;

/** A native `<select>` in the Input style. Also `Input.Select`. */
export const InputSelect = ({
  variant,
  size,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NativeSelectProps) => {
  const className = useControlClassName({
    variant,
    size,
    dangerouslySetClassName,
  });
  return (
    <select
      aria-invalid={variant === "error" || undefined}
      {...props}
      className={className}
      style={dangerouslySetStyle}
    />
  );
};

export type InputWrapProps = BoxProps<"div">;

/** Spacing around a label and control. Also `Input.Wrap`. */
export const InputWrap = (props: InputWrapProps) => {
  return <Box marginBottom="md" {...props} />;
};

export type InputLabelProps<T extends ElementType = "span"> = TextProps<T>;

/**
 * Presentational label text, a `<span>` (also `Input.Label`). For a real
 * label pass `as="label"` and `htmlFor`, or use `Label`.
 */
export const InputLabel = <T extends ElementType = "span">(props: InputLabelProps<T>) => {
  return <Text fontSize="sm" fontWeight="semibold" marginBottom="xxs" {...(props as TextProps<T>)} />;
};

/**
 * A text input. `Input.Wrap`, `Input.Label` and `Input.Select` lay out a
 * labelled field and a native select in the same style.
 */
export const Input = Object.assign(InputComponent, {
  Wrap: InputWrap,
  Label: InputLabel,
  Select: InputSelect,
});
