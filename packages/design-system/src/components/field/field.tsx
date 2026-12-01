"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/field.tsx.

import { Field as BaseField } from "@base-ui/react/field";
import styles from "./field.module.css";
import { type FieldStyleProps, useControlClassName } from "../input/input.js";
import { clsx } from "../../shared/clsx.js";
import type { Unstyled } from "../../shared/unstyled.js";

export type FieldProps = Unstyled<BaseField.Root.Props>;

/**
 * A form field that wires its label, control, description and error together
 * with the right ids and `aria-*` attributes. Base UI controls inside it
 * (Checkbox, Switch, RadioGroup, Select) join the field automatically.
 */
export const Field = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: FieldProps) => (
  <BaseField.Root
    {...props}
    className={clsx(styles.root, dangerouslySetClassName)}
    style={dangerouslySetStyle}
  />
);

export type FieldLabelProps = Unstyled<BaseField.Label.Props>;

/** The field's label, linked to its control. */
export function FieldLabel({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: FieldLabelProps) {
  return (
    <BaseField.Label
      {...props}
      className={clsx(styles.label, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

export type FieldControlProps = Unstyled<BaseField.Control.Props> &
  Pick<FieldStyleProps, "size"> & {
    /** The initial value. Use when uncontrolled. */
    defaultValue?: BaseField.Control.Props["defaultValue"];
  };

/**
 * The field's text input, styled like Input. Pass `render={<Textarea />}`
 * for a multi-line field.
 */
export function FieldControl({
  size,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: FieldControlProps) {
  const className = useControlClassName({ size, dangerouslySetClassName });
  return (
    <BaseField.Control
      {...props}
      className={props.render ? dangerouslySetClassName : className}
      style={dangerouslySetStyle}
    />
  );
}

export type FieldDescriptionProps = Unstyled<BaseField.Description.Props>;

/** Help text under the control, linked with `aria-describedby`. */
export function FieldDescription({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: FieldDescriptionProps) {
  return (
    <BaseField.Description
      {...props}
      className={clsx(styles.description, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

export type FieldErrorProps = Unstyled<BaseField.Error.Props>;

/** Shown when the field is invalid. With no children it shows the browser's message. */
export function FieldError({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: FieldErrorProps) {
  return (
    <BaseField.Error
      {...props}
      className={clsx(styles.error, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
}

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `FieldLabel` rather than
// `Field.Label`.
Field.Label = FieldLabel;
Field.Control = FieldControl;
Field.Description = FieldDescription;
Field.Error = FieldError;
