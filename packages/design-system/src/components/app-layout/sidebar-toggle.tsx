"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/sidebar-toggle.tsx,
// with aria-controls and a ref the drawer returns focus to.
import { Menu } from "lucide-react";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import { useAppLayout } from "./app-layout.js";
import styles from "./sidebar-toggle.module.css";

interface OwnSidebarToggleProps extends EscapeHatchProps {
  /** `"fixed"` pins it beside the sidebar's edge. Defaults to `"relative"`. */
  position?: "fixed" | "relative";
}

export type SidebarToggleProps = OwnSidebarToggleProps & Omit<ElementProps<"button", OwnSidebarToggleProps>, "onClick">;

/**
 * A button that opens and closes the `AppLayout` sidebar. Its name is "Open
 * sidebar" or "Close sidebar" unless you pass `aria-label`; `aria-expanded`
 * always reports the state.
 */
export const SidebarToggle = ({
  position = "relative",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: SidebarToggleProps) => {
  const { toggleSidebar, isSidebarOpen, sidebarId, toggleRef } = useAppLayout();

  return (
    <button
      type="button"
      aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
      aria-expanded={isSidebarOpen}
      aria-controls={sidebarId}
      {...rest}
      ref={toggleRef}
      onClick={toggleSidebar}
      className={clsx(styles.toggle, position === "fixed" && styles.fixed, isSidebarOpen && styles.open, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    >
      <Menu className={styles.icon} aria-hidden />
    </button>
  );
};
