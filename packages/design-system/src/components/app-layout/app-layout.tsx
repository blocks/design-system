"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/app-layout.tsx. Below
// the md breakpoint the sidebar is a drawer: closed by default, closed with
// Escape (focus returns to SidebarToggle), and focused into when it opens. A
// closed sidebar is hidden and inert, so its links leave the Tab order.
import {
  createContext,
  type ReactNode,
  type RefObject,
  type KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ElementProps, EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import { breakpoints } from "../../tokens/values.js";
import styles from "./app-layout.module.css";

interface AppLayoutContextType {
  isSidebarOpen: boolean;
  /** True below the md breakpoint, where the sidebar is a drawer over the page. */
  isDrawer: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  /** The sidebar's id, for `aria-controls`. */
  sidebarId: string;
  /** The SidebarToggle button, so closing the drawer can return focus to it. */
  toggleRef: RefObject<HTMLButtonElement | null>;
  /** False until the layout has measured the viewport after hydration. */
  ready: boolean;
}

const AppLayoutContext = createContext<AppLayoutContextType | undefined>(undefined);

/** The sidebar state from the nearest `AppLayoutProvider`. */
export const useAppLayout = () => {
  const context = useContext(AppLayoutContext);
  if (!context) {
    throw new Error("useAppLayout must be used within AppLayoutProvider");
  }
  return context;
};

export interface AppLayoutProviderProps {
  children: ReactNode;
  /** Whether the sidebar starts open on wide screens. Defaults to `true`. On narrow screens it starts closed. */
  defaultSidebarOpen?: boolean;
}

const drawerQuery = `(width < ${breakpoints.md})`;

/**
 * Holds the sidebar's open state for `AppLayout.Sidebar` and `SidebarToggle`.
 * Read it with `useAppLayout()`.
 */
export const AppLayoutProvider = ({ children, defaultSidebarOpen = true }: AppLayoutProviderProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(defaultSidebarOpen);
  const [isDrawer, setIsDrawer] = useState(false);
  const [ready, setReady] = useState(false);
  const sidebarId = useId();
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  // Crossing the breakpoint resets the sidebar: a closed drawer on narrow
  // screens, the default on wide ones.
  useEffect(() => {
    const media = window.matchMedia(drawerQuery);
    const apply = () => {
      setIsDrawer(media.matches);
      setIsSidebarOpen(media.matches ? false : defaultSidebarOpen);
    };
    apply();
    setReady(true);
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [defaultSidebarOpen]);

  const toggleSidebar = useCallback(() => setIsSidebarOpen((open) => !open), []);
  const setSidebarOpen = useCallback((open: boolean) => setIsSidebarOpen(open), []);

  const value = useMemo(
    () => ({ isSidebarOpen, isDrawer, toggleSidebar, setSidebarOpen, sidebarId, toggleRef, ready }),
    [isSidebarOpen, isDrawer, toggleSidebar, setSidebarOpen, sidebarId, ready],
  );

  return <AppLayoutContext.Provider value={value}>{children}</AppLayoutContext.Provider>;
};

export type AppLayoutRootProps = EscapeHatchProps & ElementProps<"div">;

/** The page shell that places the sidebar beside the main area. */
export const AppLayoutRoot = ({ dangerouslySetClassName, dangerouslySetStyle, ...props }: AppLayoutRootProps) => {
  return <div {...props} className={clsx(styles.root, dangerouslySetClassName)} style={dangerouslySetStyle} />;
};

export type AppLayoutSidebarProps = EscapeHatchProps & ElementProps<"aside">;

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/** The `<aside>` that opens and closes with the provider's sidebar state. */
export const AppLayoutSidebar = ({
  dangerouslySetClassName,
  dangerouslySetStyle,
  onKeyDown,
  ...props
}: AppLayoutSidebarProps) => {
  const { isSidebarOpen, isDrawer, ready, setSidebarOpen, sidebarId, toggleRef } = useAppLayout();
  const ref = useRef<HTMLElement>(null);

  // Opening the drawer moves focus into it.
  useEffect(() => {
    if (isDrawer && isSidebarOpen) ref.current?.querySelector<HTMLElement>(focusable)?.focus();
  }, [isDrawer, isSidebarOpen]);

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event);
    if (isDrawer && event.key === "Escape" && !event.defaultPrevented) {
      setSidebarOpen(false);
      toggleRef.current?.focus();
    }
  }

  return (
    <aside
      id={sidebarId}
      {...props}
      ref={ref}
      inert={!isSidebarOpen}
      data-ready={ready || undefined}
      onKeyDown={closeOnEscape}
      className={clsx(styles.sidebar, isSidebarOpen ? styles.open : styles.closed, dangerouslySetClassName)}
      style={dangerouslySetStyle}
    />
  );
};

export type AppLayoutMainProps = EscapeHatchProps & ElementProps<"main">;

/** The `<main>` landmark next to the sidebar. */
export const AppLayoutMain = ({ dangerouslySetClassName, dangerouslySetStyle, ...props }: AppLayoutMainProps) => {
  return <main {...props} className={clsx(styles.main, dangerouslySetClassName)} style={dangerouslySetStyle} />;
};

export type AppLayoutTopBarProps = EscapeHatchProps & ElementProps<"header">;

/** A `<header>` bar across the top of the layout. */
export const AppLayoutTopBar = ({ dangerouslySetClassName, dangerouslySetStyle, ...props }: AppLayoutTopBarProps) => {
  return <header {...props} className={clsx(styles.topBar, dangerouslySetClassName)} style={dangerouslySetStyle} />;
};

export type AppLayoutContentProps = EscapeHatchProps & ElementProps<"div">;

/** The row below the top bar that holds the sidebar and the main area. */
export const AppLayoutContent = ({ dangerouslySetClassName, dangerouslySetStyle, ...props }: AppLayoutContentProps) => {
  return <div {...props} className={clsx(styles.content, dangerouslySetClassName)} style={dangerouslySetStyle} />;
};

// Compound component pattern, kept from June. A Server Component imports the
// named parts instead, since it can't read properties of a client module.
export const AppLayout = {
  Provider: AppLayoutProvider,
  Root: AppLayoutRoot,
  Sidebar: AppLayoutSidebar,
  Main: AppLayoutMain,
  TopBar: AppLayoutTopBar,
  Content: AppLayoutContent,
};
