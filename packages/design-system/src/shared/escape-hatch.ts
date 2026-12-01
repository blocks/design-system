import type { ComponentPropsWithRef, CSSProperties, ElementType } from "react";

/**
 * Explicit escape hatches. Components don't take `className` or `style`, so
 * styling outside the design system is deliberate and easy to grep for.
 */
export interface EscapeHatchProps {
  /** Extra classes, applied after the component's own. */
  dangerouslySetClassName?: string;
  /** Inline styles, applied after the component's own. */
  dangerouslySetStyle?: CSSProperties;
}

/** An element's props, including `ref`, without `className` and `style`. */
export type ElementProps<
  T extends ElementType,
  Own extends object = object,
> = Omit<ComponentPropsWithRef<T>, keyof Own | "as" | "className" | "style">;

/** Props for a component that renders `T` (changeable with `as`). */
export type PolymorphicProps<T extends ElementType, Own extends object> = Own &
  EscapeHatchProps & {
    /** The element or component to render, e.g. `as={NextLink}`. */
    as?: T;
  } & ElementProps<T, Own & EscapeHatchProps>;
