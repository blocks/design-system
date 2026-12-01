"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/separator.tsx.
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { type Unstyled, unstyled } from "../../shared/unstyled.js";
import styles from "./separator.module.css";

export type SeparatorProps = Unstyled<BaseSeparator.Props>;

/**
 * A line between groups of content, on Base UI so screen readers perceive
 * it as a separator. Set `orientation="vertical"` inside rows.
 */
export const Separator = unstyled(BaseSeparator, styles.separator, "Separator");
