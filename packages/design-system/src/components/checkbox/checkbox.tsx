"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/checkbox.tsx.

import type { ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import styles from "../choice/choice.module.css";
import type { EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type CheckboxProps = Omit<
  BaseCheckbox.Root.Props,
  "className" | "style" | "children"
> &
  EscapeHatchProps & {
    /** The checkbox's label, rendered next to it inside a `<label>`. */
    children?: ReactNode;
  };

/**
 * A checkbox on Base UI. Pass the label as children; without one, give it an
 * `aria-label` or put it inside a `Field.Label`.
 */
export const Checkbox = ({
  children,
  indeterminate,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: CheckboxProps) => {
  const checkbox = (
    <BaseCheckbox.Root
      indeterminate={indeterminate}
      {...props}
      className={clsx(styles.box, styles.checkbox, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <BaseCheckbox.Indicator>
        {indeterminate ? <Minus aria-hidden /> : <Check aria-hidden />}
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  if (!children) return checkbox;

  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the Base UI control is the `checkbox` element above
    <label className={styles.label}>
      {checkbox}
      {children}
    </label>
  );
};
