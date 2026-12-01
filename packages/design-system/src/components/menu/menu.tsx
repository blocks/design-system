"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/menu.tsx.

import type { ReactNode } from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, Dot } from "lucide-react";
import styles from "../popup/popup.module.css";
import { type Unstyled, popupContent, unstyled } from "../../shared/unstyled.js";
import { clsx } from "../../shared/clsx.js";

export type MenuProps = BaseMenu.Root.Props;
export type MenuTriggerProps = Unstyled<BaseMenu.Trigger.Props>;
export type MenuItemProps = Unstyled<BaseMenu.Item.Props>;
export type MenuLinkItemProps = Unstyled<BaseMenu.LinkItem.Props>;
export type MenuCheckboxItemProps = Unstyled<BaseMenu.CheckboxItem.Props>;
export type MenuRadioGroupProps = Unstyled<BaseMenu.RadioGroup.Props>;
export type MenuRadioItemProps = Unstyled<BaseMenu.RadioItem.Props>;

/**
 * A menu of actions opened from a trigger, on Base UI. The arrow keys move
 * between items, typing jumps to an item, and Escape closes it. Compose it
 * from `Menu.Trigger`, `Menu.Content` and `Menu.Item`.
 */
export const Menu = (props: MenuProps) => <BaseMenu.Root {...props} />;

/** Opens the menu. Pass `render` to use another element, such as a Button. */
export const MenuTrigger = unstyled(BaseMenu.Trigger, undefined, "MenuTrigger");

/** The menu's list of items, rendered in a portal. Takes `side`, `align` and `sideOffset`. */
export const MenuContent = popupContent(BaseMenu, {
  positionerClassName: styles.positioner,
  popupClassName: clsx(styles.popup, styles.menu),
  defaults: { align: "start", sideOffset: 4 },
  displayName: "MenuContent",
});

// Every item's text sits after the indicator gutter, so items line up
const label = (children: ReactNode) => (
  <span className={styles.menuLabel}>{children}</span>
);

/** An action. Handle it with `onClick`; the menu closes afterwards. */
export const MenuItem = unstyled(
  BaseMenu.Item,
  styles.menuItem,
  "MenuItem",
  label,
);

// Base UI leaves the menu open after a link item by default, assuming the
// navigation unmounts it. A menu in a persistent layout, or a hash link,
// would stay open over the new page, so links close it unless told not to.
const ClosingLinkItem = (props: BaseMenu.LinkItem.Props) => <BaseMenu.LinkItem closeOnClick {...props} />;

/** A link styled as a menu item. Following it closes the menu (`closeOnClick`). */
export const MenuLinkItem = unstyled(
  ClosingLinkItem,
  styles.menuItem,
  "MenuLinkItem",
  label,
);

/** A line between groups of items. */
export const MenuSeparator = unstyled(
  BaseMenu.Separator,
  styles.menuSeparator,
  "MenuSeparator",
);

/** Groups related items. Label it with `Menu.GroupLabel`. */
export const MenuGroup = unstyled(BaseMenu.Group, undefined, "MenuGroup");

/** The heading of a `Menu.Group`. */
export const MenuGroupLabel = unstyled(
  BaseMenu.GroupLabel,
  styles.menuGroupLabel,
  "MenuGroupLabel",
);

/** An item that toggles on and off, with `checked`/`onCheckedChange`. */
export const MenuCheckboxItem = unstyled(
  BaseMenu.CheckboxItem,
  styles.menuItem,
  "MenuCheckboxItem",
  (children) => (
    <>
      <BaseMenu.CheckboxItemIndicator className={styles.menuIndicator}>
        <Check aria-hidden />
      </BaseMenu.CheckboxItemIndicator>
      {label(children)}
    </>
  ),
);

/** Groups `Menu.RadioItem`s, with `value`/`onValueChange`. */
export const MenuRadioGroup = unstyled(
  BaseMenu.RadioGroup,
  undefined,
  "MenuRadioGroup",
);

/** One choice in a `Menu.RadioGroup`. */
export const MenuRadioItem = unstyled(
  BaseMenu.RadioItem,
  styles.menuItem,
  "MenuRadioItem",
  (children) => (
    <>
      <BaseMenu.RadioItemIndicator className={styles.menuIndicator}>
        <Dot aria-hidden />
      </BaseMenu.RadioItemIndicator>
      {label(children)}
    </>
  ),
);

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `MenuTrigger` rather than
// `Menu.Trigger`.
Menu.Trigger = MenuTrigger;
Menu.Content = MenuContent;
Menu.Item = MenuItem;
Menu.LinkItem = MenuLinkItem;
Menu.Separator = MenuSeparator;
Menu.Group = MenuGroup;
Menu.GroupLabel = MenuGroupLabel;
Menu.CheckboxItem = MenuCheckboxItem;
Menu.RadioGroup = MenuRadioGroup;
Menu.RadioItem = MenuRadioItem;
