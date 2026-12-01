"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/popover.tsx.

import { Popover as BasePopover } from "@base-ui/react/popover";
import styles from "../popup/popup.module.css";
import { type Unstyled, popupContent, unstyled } from "../../shared/unstyled.js";
import { clsx } from "../../shared/clsx.js";

export type PopoverProps = BasePopover.Root.Props;
export type PopoverTriggerProps = Unstyled<BasePopover.Trigger.Props>;
export type PopoverTitleProps = Unstyled<BasePopover.Title.Props>;
export type PopoverDescriptionProps = Unstyled<BasePopover.Description.Props>;
export type PopoverCloseProps = Unstyled<BasePopover.Close.Props>;

/**
 * A non-modal popup anchored to its trigger, on Base UI. Compose it from
 * `Popover.Trigger`, `Popover.Content`, `Popover.Title`,
 * `Popover.Description` and `Popover.Close`.
 */
export const Popover = (props: PopoverProps) => <BasePopover.Root {...props} />;

/** Opens the popover. Pass `render` to use another element, such as a Button. */
export const PopoverTrigger = unstyled(
  BasePopover.Trigger,
  undefined,
  "PopoverTrigger",
);

/**
 * The popover's panel, rendered in a portal and kept within the viewport.
 * Takes `side`, `align` and `sideOffset`.
 */
export const PopoverContent = popupContent(BasePopover, {
  positionerClassName: styles.positioner,
  popupClassName: clsx(styles.popup, styles.popover),
  defaults: { sideOffset: 8 },
  displayName: "PopoverContent",
});

/** Labels the popover. */
export const PopoverTitle = unstyled(
  BasePopover.Title,
  styles.title,
  "PopoverTitle",
);

/** Describes the popover. */
export const PopoverDescription = unstyled(
  BasePopover.Description,
  styles.description,
  "PopoverDescription",
);

/** Closes the popover. */
export const PopoverClose = unstyled(
  BasePopover.Close,
  undefined,
  "PopoverClose",
);

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `PopoverTrigger` rather than
// `Popover.Trigger`.
Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
Popover.Title = PopoverTitle;
Popover.Description = PopoverDescription;
Popover.Close = PopoverClose;
