// Container: the page-width content column. New in @blocks/design-system for
// the North Bound Goods storefront layout; no donor component.
import type { ElementType } from "react";
import { clsx } from "../../shared/clsx.js";
import { Box, type BoxProps } from "../box/box.js";
import styles from "./container.module.css";

/** Box props Container sets itself: its width, inline padding and inline margin. */
type OwnLayoutProps =
  | "width"
  | "maxWidth"
  | "margin"
  | "marginX"
  | "marginLeft"
  | "marginRight"
  | "padding"
  | "paddingX"
  | "paddingLeft"
  | "paddingRight";

export type ContainerProps<T extends ElementType = "div"> = Omit<BoxProps<T>, OwnLayoutProps>;

/**
 * Centers page content at a maximum width with inline gutters, so sections
 * line up down the page. The cap is `--ds-container-width` (80rem, gutters
 * included) and the gutter `--ds-container-gutter` (16px); redefine them in
 * a theme. Takes the other Box props (vertical spacing, color, flex) and
 * renders a `<div>` unless you pass `as`. For a readable text width, use
 * Measure.
 */
export const Container = <T extends ElementType = "div">({ dangerouslySetClassName, ...rest }: ContainerProps<T>) => {
  return <Box {...(rest as BoxProps<T>)} dangerouslySetClassName={clsx(styles.container, dangerouslySetClassName)} />;
};
