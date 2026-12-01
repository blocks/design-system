// Public named exports. Each family adds explicit re-exports here; this module
// never carries a client directive.

// Layout
export { Box } from "./components/box/box.js";
export type { BaseBoxProps, BoxProps } from "./components/box/box.js";

// Shared prop types
export type { ElementProps, EscapeHatchProps, PolymorphicProps } from "./shared/escape-hatch.js";
export type { ResponsiveObject, ResponsiveValue } from "./shared/responsive.js";
export type { MarginProps, MarginSpaceValue } from "./shared/useMargin.js";
export type { PaddingProps } from "./shared/usePadding.js";
