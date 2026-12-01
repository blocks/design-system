// From johno/june@d22e27b3 packages/design-system/src/shared/util/cva.ts.
import { clsx } from "./clsx.js";

// Class names read from a CSS Module may be undefined under strict indexing.
type ClassNames = string | string[] | undefined;

type CVAConfig<T> = {
  base?: ClassNames;
  variants?: {
    [K in keyof T]: {
      [key: string]: ClassNames;
    };
  };
  compoundVariants?: Array<T & { class: string | string[] }>;
  defaultVariants?: Partial<T>;
};

export function cva<T>(config: CVAConfig<T>) {
  return (props?: Partial<T> & { class?: string | string[] }) => {
    const { base, variants, compoundVariants, defaultVariants } = config;
    const resolvedProps = { ...defaultVariants, ...props };
    const classes: ClassNames[] = [];

    if (base) {
      classes.push(base);
    }

    if (variants) {
      for (const variant in variants) {
        const variantProp =
          resolvedProps[variant as keyof typeof resolvedProps];
        const variantClass = variantProp ? variants[variant as keyof T][variantProp as string] : undefined;
        if (variantClass) {
          classes.push(variantClass);
        }
      }
    }

    if (compoundVariants) {
      for (const compound of compoundVariants) {
        const { class: compoundClass, ...condition } = compound;
        const matches = Object.entries(condition).every(
          ([key, value]) =>
            (resolvedProps as Record<string, unknown>)[key] === value,
        );
        if (matches) {
          classes.push(compoundClass);
        }
      }
    }

    if (props?.class) {
      classes.push(props.class);
    }

    return clsx(classes);
  };
}
