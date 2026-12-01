// From johno/june@d22e27b3 packages/design-system/src/server/prose.tsx, made
// polymorphic so an article can be the Prose itself.
import type { ElementType } from "react";
import { clsx } from "../../shared/clsx.js";
import { Box, type BoxProps } from "../box/box.js";
import styles from "./prose.module.css";

export type ProseProps<T extends ElementType = "div"> = BoxProps<T>;

/**
 * Styles the markdown-like HTML inside it: paragraphs, headings, images and
 * code. Renders a `<div>` unless you pass `as`, e.g. `as="article"`.
 */
export const Prose = <T extends ElementType = "div">({ dangerouslySetClassName, ...rest }: ProseProps<T>) => {
  return <Box {...(rest as BoxProps<T>)} dangerouslySetClassName={clsx(styles.prose, dangerouslySetClassName)} />;
};
