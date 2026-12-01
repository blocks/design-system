// From johno/june@d22e27b3 packages/design-system/src/server/measure.tsx.
import type { ElementType } from "react";
import type { MeasureToken } from "../../tokens/index.js";
import { Box, type BoxProps } from "../box/box.js";

export type MeasureProps<T extends ElementType = "div"> = Omit<BoxProps<T>, "maxWidth"> & {
  /** A measure token: `sm` (26rem), `md` (38rem) or `lg` (46rem). Defaults to `"md"`. */
  size?: MeasureToken;
};

/**
 * Centers its content and caps its width at a readable measure. Renders a
 * `<div>` unless you pass `as`, e.g. `as="article"`.
 */
export const Measure = <T extends ElementType = "div">({ size = "md", ...rest }: MeasureProps<T>) => {
  return <Box maxWidth={size} marginX="auto" {...(rest as BoxProps<T>)} />;
};
