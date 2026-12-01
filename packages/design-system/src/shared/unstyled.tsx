// From johno/june@d22e27b3 packages/design-system/src/shared/unstyled.tsx; the
// popup Content parts also take a portal `container`.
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

/** An element (or ref to one) that a portal mounts into. */
export type PortalContainer = HTMLElement | ShadowRoot | null | { current: HTMLElement | ShadowRoot | null };

type Placement = {
  side?: unknown;
  align?: unknown;
  sideOffset?: unknown;
};

interface PopupParts<PositionerProps, PopupProps> {
  Portal: ComponentType<{ children?: ReactNode; container?: PortalContainer }>;
  Positioner: ComponentType<PositionerProps>;
  Popup: ComponentType<PopupProps>;
}

/**
 * Builds a `.Content` part for a Base UI popup (Popover, Menu, Tooltip):
 * Portal (`container`) → Positioner (`positionerClassName`, placement
 * props) → Popup (`popupClassName` and the escape hatches).
 */
export function popupContent<
  PositionerProps extends Placement & {
    className?: unknown;
    children?: unknown;
  },
  PopupProps extends StyleableProps,
>(
  { Portal, Positioner, Popup }: PopupParts<PositionerProps, PopupProps>,
  {
    positionerClassName,
    popupClassName,
    defaults,
    displayName,
  }: {
    positionerClassName: string | undefined;
    popupClassName: string;
    defaults: Pick<PositionerProps, "side" | "align" | "sideOffset">;
    displayName: string;
  },
) {
  type ContentProps = Unstyled<PopupProps> &
    Pick<PositionerProps, "side" | "align" | "sideOffset"> & {
      /**
       * Where the popup mounts. Defaults to `document.body`; pass an element
       * inside a `data-ds-theme` subtree so the popup inherits its theme.
       */
      container?: PortalContainer;
    };

  // biome-ignore lint/correctness/noComponentHookFactories: called once per popup at module load, never during render
  function Content({
    container,
    side,
    align,
    sideOffset,
    dangerouslySetClassName,
    dangerouslySetStyle,
    ...props
  }: ContentProps) {
    const placement = {
      side: side ?? defaults.side,
      align: align ?? defaults.align,
      sideOffset: sideOffset ?? defaults.sideOffset,
    };
    return (
      <Portal container={container}>
        <Positioner
          {...(placement as PositionerProps)}
          className={positionerClassName}
        >
          <Popup
            {...(props as unknown as PopupProps)}
            className={clsx(popupClassName, dangerouslySetClassName)}
            style={dangerouslySetStyle as CSSProperties}
          />
        </Positioner>
      </Portal>
    );
  }
  Content.displayName = displayName;
  return Content;
}
