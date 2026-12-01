"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/tooltip.tsx.

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import styles from "../popup/popup.module.css";
import { type Unstyled, popupContent, unstyled } from "../../shared/unstyled.js";
import { clsx } from "../../shared/clsx.js";

export type TooltipProps = BaseTooltip.Root.Props;
export type TooltipTriggerProps = Unstyled<BaseTooltip.Trigger.Props>;

/**
 * A short label shown when its trigger is hovered or focused, on Base UI.
 * Compose it from `Tooltip.Trigger` and `Tooltip.Content`. Tooltips don't
 * show on touch devices, so don't put essential information in them.
 */
export const Tooltip = (props: TooltipProps) => <BaseTooltip.Root {...props} />;

export type TooltipProviderProps = BaseTooltip.Provider.Props;

/**
 * Optional. Shares delays across the tooltips inside it, so moving between
 * neighbouring triggers shows the next tooltip immediately.
 */
export const TooltipProvider = (props: TooltipProviderProps) => (
  <BaseTooltip.Provider {...props} />
);

/** The element the tooltip describes. Give icon-only triggers an `aria-label`. */
export const TooltipTrigger = unstyled(
  BaseTooltip.Trigger,
  undefined,
  "TooltipTrigger",
);

/** The tooltip's label, rendered in a portal. Takes `side`, `align` and `sideOffset`. */
export const TooltipContent = popupContent(BaseTooltip, {
  positionerClassName: styles.positioner,
  popupClassName: clsx(styles.popup, styles.tooltip),
  defaults: { sideOffset: 6 },
  displayName: "TooltipContent",
});

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `TooltipTrigger` rather than
// `Tooltip.Trigger`.
Tooltip.Provider = TooltipProvider;
Tooltip.Trigger = TooltipTrigger;
Tooltip.Content = TooltipContent;
