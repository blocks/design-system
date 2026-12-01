"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/radio.tsx.

import type { ReactNode } from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import styles from "../choice/choice.module.css";
import type { EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type RadioGroupProps = Omit<
  BaseRadioGroup.Props,
  "className" | "style"
> &
  EscapeHatchProps;

/**
 * A group of radios with one selected value. Label it with `aria-label`,
 * `aria-labelledby` or a surrounding `Field`.
 */
export const RadioGroup = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: RadioGroupProps) => (
  <BaseRadioGroup
    {...props}
    className={clsx(styles.radioGroup, dangerouslySetClassName)}
    style={dangerouslySetStyle}
  />
);

export type RadioProps = Omit<
  BaseRadio.Root.Props,
  "className" | "style" | "children"
> &
  EscapeHatchProps & {
    /** The radio's label, rendered next to it inside a `<label>`. */
    children?: ReactNode;
  };

/** One option in a `RadioGroup`. Pass the label as children. */
export const Radio = ({
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: RadioProps) => {
  const radio = (
    <BaseRadio.Root
      {...props}
      className={clsx(styles.box, styles.radio, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <BaseRadio.Indicator className={styles.radioDot} />
    </BaseRadio.Root>
  );

  if (!children) return radio;

  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the Base UI control is the `radio` element above
    <label className={styles.label}>
      {radio}
      {children}
    </label>
  );
};
