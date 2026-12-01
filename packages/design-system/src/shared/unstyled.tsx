// From johno/june@d22e27b3 packages/design-system/src/shared/unstyled.tsx.
import type { ComponentType, CSSProperties, ReactNode } from "react";
import type { EscapeHatchProps } from "./escape-hatch.js";
import { clsx } from "./clsx.js";

/** A Base UI part's props with `className`/`style` swapped for the escape hatches. */
export type Unstyled<Props> = Omit<Props, "className" | "style"> &
  EscapeHatchProps;

type StyleableProps = {
  className?: unknown;
  style?: unknown;
  children?: unknown;
};

/**
 * Wraps a Base UI part so it always has `baseClassName` and takes
 * `dangerouslySetClassName`/`dangerouslySetStyle` instead of `className` and
 * `style`, like every other design system component. `renderChildren` wraps
 * the children, e.g. to add an indicator next to them.
 */
export function unstyled<Props extends StyleableProps>(
  Part: ComponentType<Props>,
  baseClassName?: string,
  displayName?: string,
  renderChildren?: (children: ReactNode) => ReactNode,
) {
  function Styled({
    dangerouslySetClassName,
    dangerouslySetStyle,
    ...props
  }: Unstyled<Props>) {
    const children = props.children as ReactNode;
    return (
      <Part
        {...(props as unknown as Props)}
        className={clsx(baseClassName, dangerouslySetClassName) || undefined}
        style={dangerouslySetStyle as CSSProperties}
      >
        {renderChildren ? renderChildren(children) : children}
      </Part>
    );
  }
  Styled.displayName = displayName;
  return Styled;
}
