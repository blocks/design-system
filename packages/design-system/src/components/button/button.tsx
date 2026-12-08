// From johno/june@d22e27b3 packages/design-system/src/server/button.tsx.
import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import buttonStyles from "./button.module.css";
import type {
  EscapeHatchProps,
  PolymorphicProps,
} from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";
import { type MarginProps, useMargin } from "../../shared/useMargin.js";
import { type FontWeightProps, useFontWeight } from "../../shared/useFontWeight.js";
import { type BorderRadiusProps, useBorderRadius } from "../../shared/useBorderRadius.js";
import { cva } from "../../shared/cva.js";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "link" | "base" | "primary" | "ghost" | "plain";

const buttonVariants = cva({
  base: buttonStyles.button,
  variants: {
    size: {
      sm: buttonStyles["size-sm"],
      md: buttonStyles["size-md"],
      lg: buttonStyles["size-lg"],
    },
    variant: {
      link: buttonStyles["variant-link"],
      base: buttonStyles["variant-base"],
      primary: buttonStyles["variant-primary"],
      ghost: buttonStyles["variant-ghost"],
      plain: buttonStyles["variant-plain"],
    },
  },
  defaultVariants: {
    size: "md",
    variant: "base",
  },
});

export interface BaseButtonProps
  extends MarginProps, FontWeightProps, BorderRadiusProps, EscapeHatchProps {
  children?: ReactNode;
  /** `sm`, `md` or `lg`. Defaults to `"md"`. */
  size?: ButtonSize;
  /**
   * A square button holding only an icon: as wide as it is tall at its
   * `size`, with the glyph centered at the icon size. Give it an
   * `aria-label`, and mark the icon `aria-hidden`.
   */
  iconOnly?: boolean;
  /**
   * `base`, `primary`, `ghost`, `link` or `plain`. `plain` is text with no
   * border, fill or underline at the button's size, for secondary actions
   * such as "Reset filters". Defaults to `"base"`.
   */
  variant?: ButtonVariant;
}

export type ButtonProps<T extends ElementType = "button"> = PolymorphicProps<
  T,
  BaseButtonProps
>;

/**
 * A button in one of five variants, or a square icon button with `iconOnly`.
 * Pass `as` to render a link that looks like a button.
 */
export const Button = <T extends ElementType = "button">({
  as,
  children,
  size = "md",
  variant = "base",
  iconOnly = false,
  fontWeight = "semibold",
  borderRadius = "button",
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...rest
}: ButtonProps<T>) => {
  const Component = as || "button";

  const { className: marginClass, restProps: restWithoutMargin } =
    useMargin(rest);
  const { className: fontWeightClass } = useFontWeight({ fontWeight });
  const { className: borderRadiusClass } = useBorderRadius({ borderRadius });

  const className = clsx(
    buttonVariants({ size, variant }),
    iconOnly && buttonStyles["icon-only"],
    marginClass,
    fontWeightClass,
    borderRadiusClass,
    dangerouslySetClassName,
  );

  return (
    <Component
      {...(restWithoutMargin as ComponentPropsWithRef<typeof Component>)}
      className={className}
      style={dangerouslySetStyle}
    >
      {children}
    </Component>
  );
};
