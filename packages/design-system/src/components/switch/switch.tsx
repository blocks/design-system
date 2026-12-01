"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/switch.tsx.

import type { ReactNode } from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import styles from "../choice/choice.module.css";
import type { EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type SwitchProps = Omit<
  BaseSwitch.Root.Props,
  "className" | "style" | "children"
> &
  EscapeHatchProps & {
    /** The switch's label, rendered next to it inside a `<label>`. */
    children?: ReactNode;
  };

/** An on/off switch on Base UI. Pass the label as children. */
export const Switch = ({
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SwitchProps) => {
  const control = (
    <BaseSwitch.Root
      {...props}
      className={clsx(styles.switch, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <BaseSwitch.Thumb className={styles.thumb} />
    </BaseSwitch.Root>
  );

  if (!children) return control;

  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the Base UI control is the `control` element above
    <label className={styles.label}>
      {control}
      {children}
    </label>
  );
};
