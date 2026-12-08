// From johno/june@d22e27b3 packages/design-system/src/server/input.tsx.
import type { ElementType } from "react";
import { useBorderStyle } from "../../shared/useBorderStyle.js";
import { type BorderRadiusProps, useBorderRadius } from "../../shared/useBorderRadius.js";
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

export type InputGroupProps<T extends ElementType = "div"> = Omit<BoxProps<T>, "display"> &
  BorderRadiusProps & {
    /**
     * Height, padding and text size, from the control tokens. Set the size
     * here rather than on the Input inside. Defaults to `"md"`.
     */
    size?: ControlSize;
  };

/**
 * One field drawn around an Input and its adornments: a leading icon, a
 * prefix, a trailing button. The group has the border, background and focus
 * ring; the Input inside drops its own and fills the rest of the row. Error
 * and disabled states follow the Input. Also `Input.Group`.
 */
export const InputGroup = <T extends ElementType = "div">({
  size = "md",
  borderRadius = "sm",
  dangerouslySetClassName,
  ...rest
}: InputGroupProps<T>) => {
  const borderStyle = useBorderStyle({ borderColor: "border", borderWidth: "sm", borderStyle: "solid" });
  const radius = useBorderRadius({ borderRadius });
  return (
    <Box
      {...(rest as BoxProps<T>)}
      dangerouslySetClassName={clsx(
        styles.group,
        styles[`group-size-${size}`],
        borderStyle.className,
        radius.className,
        dangerouslySetClassName,
      )}
    />
  );
};

export type InputAddonProps<T extends ElementType = "span"> = BoxProps<T>;

/**
 * Text or an icon beside the Input inside `Input.Group`, in the muted text
 * color, e.g. a search icon or a currency. Icons are sized for you; mark
 * decorative ones `aria-hidden`. Put buttons in the group directly. Also
 * `Input.Addon`.
 */
export const InputAddon = <T extends ElementType = "span">({ dangerouslySetClassName, ...rest }: InputAddonProps<T>) => {
  return <Box as="span" {...(rest as BoxProps<T>)} dangerouslySetClassName={clsx(styles.addon, dangerouslySetClassName)} />;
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
 * labelled field and a native select in the same style; `Input.Group` and
 * `Input.Addon` draw one field around an input and its icons or buttons.
 */
export const Input = Object.assign(InputComponent, {
  Wrap: InputWrap,
  Label: InputLabel,
  Select: InputSelect,
  Group: InputGroup,
  Addon: InputAddon,
});
