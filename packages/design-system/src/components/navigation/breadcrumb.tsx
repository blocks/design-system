// From johno/june@d22e27b3 packages/design-system/src/server/breadcrumb.tsx.
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import styles from "./breadcrumb.module.css";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

interface OwnBreadcrumbRootProps extends EscapeHatchProps {
  /** Shown between items. Defaults to `"/"`. */
  separator?: ReactNode;
}

export type BreadcrumbRootProps = OwnBreadcrumbRootProps &
  ElementProps<"nav", OwnBreadcrumbRootProps>;

/** A breadcrumb trail: a labelled `<nav>` that puts a separator between its items. */
export const BreadcrumbRoot = ({
  children,
  separator = "/",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: BreadcrumbRootProps) => {
  const items = Children.toArray(children);

  return (
    <nav
      aria-label="Breadcrumb"
      {...props}
      className={clsx(styles.root, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <ol className={styles.list}>
        {items.map((item, index) => (
          // Children.toArray has already given every element a stable key.
          <Fragment key={isValidElement(item) ? item.key : String(item)}>
            {item}
            {index < items.length - 1 && (
              <li className={styles.separator} aria-hidden="true">
                {separator}
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
};

interface OwnBreadcrumbItemProps extends EscapeHatchProps {
  /** Makes the item a link, unless it's the current page. */
  href?: string;
  /** Called when the item's link is clicked. */
  onClick?: () => void;
  /** Marks the item as the current page: plain text with `aria-current="page"`. */
  isCurrentPage?: boolean;
}

export type BreadcrumbItemProps = OwnBreadcrumbItemProps &
  ElementProps<"li", OwnBreadcrumbItemProps>;

/** One step in the trail, a link when it has an `href`. */
export const BreadcrumbItem = ({
  children,
  href,
  onClick,
  isCurrentPage = false,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: BreadcrumbItemProps) => {
  return (
    <li
      {...props}
      className={clsx(styles.item, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      {href && !isCurrentPage ? (
        <a href={href} onClick={onClick} className={styles.link}>
          {children}
        </a>
      ) : (
        <span
          className={clsx(isCurrentPage && styles.currentPage)}
          aria-current={isCurrentPage ? "page" : undefined}
        >
          {children}
        </span>
      )}
    </li>
  );
};

// Compound component pattern
export const Breadcrumb = {
  Root: BreadcrumbRoot,
  Item: BreadcrumbItem,
};
