"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/nav-list.tsx.

import {
  Children,
  isValidElement,
  useId,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronRight } from "lucide-react";
import styles from "./nav-list.module.css";
import type {
  ElementProps,
  EscapeHatchProps,
  PolymorphicProps,
} from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export type NavListProps = EscapeHatchProps &
  ElementProps<"nav"> & {
    /** Names the navigation landmark, e.g. "Design system". */
    "aria-label": string;
  };

/**
 * Docs-style side navigation: a `<nav>` landmark of grouped links. Compose it
 * from `NavList.Section`, `NavList.Group` and `NavList.Item`.
 */
export const NavList = ({
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NavListProps) => (
  <nav
    {...props}
    className={clsx(styles.root, dangerouslySetClassName)}
    style={dangerouslySetStyle}
  >
    <ul className={styles.list}>{children}</ul>
  </nav>
);

export type NavListSectionProps = EscapeHatchProps &
  ElementProps<"li", { title?: ReactNode }> & {
    /** The section heading. The section's list is labelled by it. */
    title?: ReactNode;
  };

/** A titled group of items that's always expanded. */
export const NavListSection = ({
  title,
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NavListSectionProps) => {
  const headingId = useId();
  return (
    <li
      {...props}
      className={clsx(styles.section, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      {title && <NavListHeading id={headingId}>{title}</NavListHeading>}
      <ul
        className={styles.list}
        aria-labelledby={title ? headingId : undefined}
      >
        {children}
      </ul>
    </li>
  );
};

export type NavListHeadingProps = EscapeHatchProps & ElementProps<"span">;

/** The label above a section. `NavList.Section` renders one from its `title`. */
export const NavListHeading = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NavListHeadingProps) => (
  <span
    {...props}
    className={clsx(styles.heading, dangerouslySetClassName)}
    style={dangerouslySetStyle}
  />
);

export type NavListItemProps<T extends ElementType = "a"> = PolymorphicProps<
  T,
  {
    /** Marks the current page: sets `aria-current="page"` and the active styles. */
    active?: boolean;
  }
>;

/**
 * A link in the list. Pass `as` to render a router link, e.g.
 * `<NavList.Item as={NextLink} href="/docs" active>`.
 */
export const NavListItem = <T extends ElementType = "a">({
  as,
  active = false,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NavListItemProps<T>) => {
  const Component: ElementType = as || "a";
  return (
    <li className={styles.itemRow}>
      <Component
        {...props}
        aria-current={active ? "page" : undefined}
        className={clsx(
          styles.item,
          active && styles.active,
          dangerouslySetClassName,
        )}
        style={dangerouslySetStyle}
      />
    </li>
  );
};

export type NavListGroupProps = EscapeHatchProps &
  ElementProps<"li", { title: ReactNode }> & {
    /** The label on the button that expands and collapses the group. */
    title: ReactNode;
    /**
     * Whether the group starts open. Defaults to open when one of its items
     * is `active`.
     */
    defaultOpen?: boolean;
  };

const containsActiveItem = (children: ReactNode) =>
  Children.toArray(children).some(
    (child) =>
      isValidElement<{ active?: boolean }>(child) && child.props.active,
  );

/**
 * A collapsible group of items on Base UI Collapsible. It opens when one of
 * its items becomes active, and Enter or Space on its button toggles it.
 */
export const NavListGroup = ({
  title,
  defaultOpen,
  children,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: NavListGroupProps) => {
  const containsActive = containsActiveItem(children);
  const [open, setOpen] = useState(defaultOpen ?? containsActive);
  const [hadActive, setHadActive] = useState(containsActive);
  // Navigating to a page inside a closed group opens it
  if (containsActive !== hadActive) {
    setHadActive(containsActive);
    if (containsActive) setOpen(true);
  }

  return (
    <li
      {...props}
      className={clsx(styles.group, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger className={styles.groupTrigger}>
          {title}
          <ChevronRight className={styles.chevron} aria-hidden />
        </Collapsible.Trigger>
        <Collapsible.Panel className={styles.groupPanel}>
          <ul className={styles.list}>{children}</ul>
        </Collapsible.Panel>
      </Collapsible.Root>
    </li>
  );
};

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `NavListItem` rather than `NavList.Item`.
NavList.Section = NavListSection;
NavList.Heading = NavListHeading;
NavList.Item = NavListItem;
NavList.Group = NavListGroup;
