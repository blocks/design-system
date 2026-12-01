// From johno/june@d22e27b3 packages/design-system/src/server/sidebar.tsx.
import type { ElementType } from "react";
import styles from "./sidebar.module.css";
import type {
  ElementProps,
  EscapeHatchProps,
  PolymorphicProps,
} from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type SidebarRootProps = EscapeHatchProps & ElementProps<"div">;

/** The sidebar's column of sections. Wrap it in a labelled `<nav>`. */
export const SidebarRoot = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SidebarRootProps) => {
  return (
    <div
      {...props}
      className={clsx(styles.sidebar, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
};

export type SidebarSectionProps = EscapeHatchProps & {
  /** Fills the remaining height, e.g. to push later sections to the bottom. */
  grow?: boolean;
} & ElementProps<"section", { grow?: boolean }>;

/** A group of sidebar items. */
export const SidebarSection = ({
  grow = false,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SidebarSectionProps) => {
  return (
    <section
      {...props}
      className={clsx(
        styles.section,
        grow && styles.grow,
        dangerouslySetClassName,
      )}
      style={dangerouslySetStyle}
    />
  );
};

export type SidebarItemProps<T extends ElementType = "button"> =
  PolymorphicProps<
    T,
    {
      /** Shows the item in the accent colors. */
      active?: boolean;
    }
  >;

/** A sidebar button. Pass `as` to render a link, e.g. `as={NextLink}`. */
export const SidebarItem = <T extends ElementType = "button">({
  as,
  active = false,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SidebarItemProps<T>) => {
  const Component: ElementType = as || "button";

  return (
    <Component
      {...props}
      className={clsx(
        styles.item,
        active && styles.active,
        dangerouslySetClassName,
      )}
      style={dangerouslySetStyle}
    />
  );
};

export type SidebarDividerProps = EscapeHatchProps & ElementProps<"div">;

/** A horizontal rule between sidebar sections. */
export const SidebarDivider = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: SidebarDividerProps) => {
  return (
    <div
      {...props}
      className={clsx(styles.divider, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
};

// Compound component pattern
export const Sidebar = {
  Root: SidebarRoot,
  Section: SidebarSection,
  Item: SidebarItem,
  Divider: SidebarDivider,
};

