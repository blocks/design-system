// From johno/june@d22e27b3 packages/design-system/src/server/pre.tsx.
import type { ElementType } from "react";
import { clsx } from "../../shared/clsx.js";
import { Box, type BoxProps } from "../box/box.js";
import styles from "./pre.module.css";

export type PreProps<T extends ElementType = "pre"> = BoxProps<T>;

/** A preformatted block on the `surface` background. Long lines scroll inside it. Takes Box props. */
export const Pre = <T extends ElementType = "pre">({
  as,
  dangerouslySetClassName,
  ...rest
}: PreProps<T>) => {
  return (
    <Box
      as={as ?? "pre"}
      backgroundColor="surface"
      paddingX="md"
      paddingY="sm"
      {...(rest as BoxProps<T>)}
      dangerouslySetClassName={clsx(styles.pre, dangerouslySetClassName)}
    />
  );
};
