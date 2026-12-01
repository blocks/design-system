"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/tabs.tsx.

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import styles from "./tabs.module.css";
import { type Unstyled, unstyled } from "../../shared/unstyled.js";

const TabsRoot = unstyled(BaseTabs.Root, styles.root, "Tabs");

export type TabsProps = Unstyled<BaseTabs.Root.Props>;
export type TabsListProps = Unstyled<BaseTabs.List.Props>;
export type TabsTabProps = Unstyled<BaseTabs.Tab.Props>;
export type TabsPanelProps = Unstyled<BaseTabs.Panel.Props>;

/**
 * Tabs on Base UI. The arrow keys move between tabs, and Tab moves into the
 * active panel. Compose them from `Tabs.List`, `Tabs.Tab` and `Tabs.Panel`.
 */
export const Tabs = (props: TabsProps) => <TabsRoot {...props} />;

/** The row of tabs, with an indicator under the active one. */
export const TabsList = unstyled(
  BaseTabs.List,
  styles.list,
  "TabsList",
  (children) => (
    <>
      {children}
      <BaseTabs.Indicator className={styles.indicator} />
    </>
  ),
);

/** One tab. Its `value` matches a `Tabs.Panel`. */
export const TabsTab = unstyled(BaseTabs.Tab, styles.tab, "TabsTab");

/** The content shown while the tab with the same `value` is active. */
export const TabsPanel = unstyled(BaseTabs.Panel, styles.panel, "TabsPanel");

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `TabsList` rather than `Tabs.List`.
Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;
