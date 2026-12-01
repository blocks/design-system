"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/select.tsx, with a
// caller-controlled portal container on SelectContent.

import type { ReactNode } from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronsUpDown } from "lucide-react";
import styles from "./select.module.css";
import { type ControlSize, useControlClassName } from "../input/input.js";
import { clsx } from "../../shared/clsx.js";
import type { Unstyled } from "../../shared/unstyled.js";

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>;

/**
 * A select on Base UI. Pass `items` (`{ value, label }[]`) so the trigger
 * can show the selected item's label, then compose `Select.Trigger`,
 * `Select.Content` and `Select.Item`.
 */
export const Select = <Value, Multiple extends boolean | undefined = false>(
  props: SelectProps<Value, Multiple>,
) => <BaseSelect.Root {...props} />;

export type SelectLabelProps = Unstyled<BaseSelect.Label.Props>;

/** Labels the select. Clicking it focuses the trigger. */
export function SelectLabel({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectLabelProps) {
  return (
    <BaseSelect.Label
      {...props}
      className={clsx(styles.label, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

export type SelectTriggerProps = Unstyled<BaseSelect.Trigger.Props> & {
  /** Shown when nothing is selected. */
  placeholder?: ReactNode;
  /** Height from the `--ds-control-height-*` tokens. */
  size?: ControlSize;
}

/** The button that shows the selected value and opens the list. */
export function SelectTrigger({
  placeholder,
  size,
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectTriggerProps) {
  const controlClassName = useControlClassName({ size });
  return (
    <BaseSelect.Trigger
      {...props}
      className={clsx(
        controlClassName,
        styles.trigger,
        dangerouslySetClassName,
      )}
      style={dangerouslySetStyle}
    >
      {children ?? (
        <BaseSelect.Value className={styles.value} placeholder={placeholder} />
      )}
      <BaseSelect.Icon className={styles.icon}>
        <ChevronsUpDown aria-hidden />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export type SelectContentProps = Unstyled<BaseSelect.Popup.Props> &
  Pick<
    BaseSelect.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignItemWithTrigger"
  > & {
    /**
     * Where the list mounts. Defaults to `document.body`; pass an element
     * inside a `data-ds-theme` subtree so the list inherits its theme.
     */
    container?: BaseSelect.Portal.Props["container"];
  };

/** The list of options, rendered in a portal next to the trigger. */
export function SelectContent({
  children,
  container,
  side,
  align,
  sideOffset = 4,
  alignItemWithTrigger,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectContentProps) {
  return (
    <BaseSelect.Portal container={container}>
      <BaseSelect.Positioner
        className={styles.positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <BaseSelect.Popup
          {...props}
          className={clsx(styles.popup, dangerouslySetClassName)}
          style={dangerouslySetStyle}
        >
          <BaseSelect.List>{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type SelectItemProps = Unstyled<BaseSelect.Item.Props>;

/** One option. Its children are the label shown in the list. */
export function SelectItem({
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectItemProps) {
  return (
    <BaseSelect.Item
      {...props}
      className={clsx(styles.item, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <BaseSelect.ItemIndicator className={styles.itemIndicator}>
        <Check aria-hidden />
      </BaseSelect.ItemIndicator>
      <BaseSelect.ItemText className={styles.itemText}>
        {children}
      </BaseSelect.ItemText>
    </BaseSelect.Item>
  );
}

export type SelectGroupProps = Unstyled<BaseSelect.Group.Props>;

/** Groups related options. Label it with `Select.GroupLabel`. */
export function SelectGroup({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectGroupProps) {
  return (
    <BaseSelect.Group
      {...props}
      className={dangerouslySetClassName}
      style={dangerouslySetStyle}
    />
  );
}

export type SelectGroupLabelProps = Unstyled<BaseSelect.GroupLabel.Props>;

/** The heading of a `Select.Group`. */
export function SelectGroupLabel({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectGroupLabelProps) {
  return (
    <BaseSelect.GroupLabel
      {...props}
      className={clsx(styles.groupLabel, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

export type SelectSeparatorProps = Unstyled<BaseSelect.Separator.Props>;

/** A line between groups of options. */
export function SelectSeparator({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SelectSeparatorProps) {
  return (
    <BaseSelect.Separator
      {...props}
      className={clsx(styles.separator, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `SelectLabel` rather than
// `Select.Label`.
Select.Label = SelectLabel;
Select.Trigger = SelectTrigger;
Select.Content = SelectContent;
Select.Item = SelectItem;
Select.Group = SelectGroup;
Select.GroupLabel = SelectGroupLabel;
Select.Separator = SelectSeparator;
