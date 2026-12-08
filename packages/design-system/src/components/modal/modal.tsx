"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/modal.tsx, with a
// caller-controlled portal container on ModalContent.

import type { ComponentProps, ReactNode, Ref } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import modalStyles from "./modal.module.css";
import { Box, type BoxProps } from "../box/box.js";
import { Button } from "../button/button.js";
import type { EscapeHatchProps } from "../../shared/escape-hatch.js";
import { clsx } from "../../shared/clsx.js";

export interface ModalProps extends Omit<Dialog.Root.Props, "children"> {
  children: ReactNode;
}

/**
 * A dialog that opens on top of the page, built on Base UI Dialog. Compose
 * it from `Modal.Trigger`, `Modal.Content`, `Modal.Header`, `Modal.Body`,
 * `Modal.Footer` and `Modal.Close`.
 */
export const Modal = ({ children, ...props }: ModalProps) => {
  return <Dialog.Root {...props}>{children}</Dialog.Root>;
}

export type ModalTriggerProps = Omit<
  Dialog.Trigger.Props,
  "className" | "style"
> &
  EscapeHatchProps & { ref?: Ref<HTMLButtonElement> };

/** Opens the modal. Pass `render` to use another element, such as a Button. */
export function ModalTrigger({
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: ModalTriggerProps) {
  return (
    <Dialog.Trigger
      {...props}
      className={dangerouslySetClassName}
      style={dangerouslySetStyle}
    />
  );
}

export type ModalCloseProps = Omit<Dialog.Close.Props, "className" | "style"> &
  EscapeHatchProps & { children?: ReactNode; ref?: Ref<HTMLButtonElement> };

/** Closes the modal. Renders an icon button unless given `render` or children. */
export function ModalClose({
  children,
  render,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...props
}: ModalCloseProps) {
  const escapeHatches = {
    className: dangerouslySetClassName,
    style: dangerouslySetStyle,
  };

  if (render || children) {
    return (
      <Dialog.Close render={render} {...props} {...escapeHatches}>
        {children}
      </Dialog.Close>
    );
  }

  return (
    <Dialog.Close
      aria-label="Close"
      render={({ children: icon, className, style, ...buttonProps }) => (
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          borderRadius="circle"
          dangerouslySetClassName={className}
          dangerouslySetStyle={style}
          {...(buttonProps as ComponentProps<"button">)}
        >
          {icon}
        </Button>
      )}
      {...props}
      {...escapeHatches}
    >
      <X aria-hidden />
    </Dialog.Close>
  );
}

/** The popup's maximum width. Below the `sm` breakpoint every size fills the screen's width less a margin. */
export type ModalSize = "sm" | "md" | "lg" | "xl";

export type ModalContentProps = BoxProps<"div"> & {
  children: ReactNode;
  /**
   * The popup's maximum width: `sm` (26rem), `md` (38rem), `lg` (46rem) or
   * `xl` (64rem). On a phone the popup fills the width less a margin at any
   * size. Defaults to `"md"`.
   */
  size?: ModalSize;
  /** Shows a close button in the corner. Defaults to `true`. */
  showCloseButton?: boolean;
  /** The element to focus when the modal opens. Defaults to the first focusable element. */
  initialFocus?: Dialog.Popup.Props["initialFocus"];
  /** The element to focus when the modal closes. Defaults to the trigger. */
  finalFocus?: Dialog.Popup.Props["finalFocus"];
  /**
   * Where the modal mounts. Defaults to `document.body`; pass an element
   * inside a `data-ds-theme` subtree so the modal inherits its theme.
   */
  container?: Dialog.Portal.Props["container"];
}

/**
 * The modal's backdrop and popup, rendered in a portal. `size` sets the
 * popup's maximum width; `ref` and the escape hatches apply to the popup; the
 * Box props lay out its contents.
 */
export function ModalContent({
  children,
  showCloseButton = true,
  size = "md",
  initialFocus,
  finalFocus,
  container,
  ref,
  dangerouslySetClassName,
  dangerouslySetStyle,
  ...boxProps
}: ModalContentProps) {
  return (
    <Dialog.Portal container={container}>
      <Dialog.Backdrop className={modalStyles.overlay} />
      <Dialog.Popup
        ref={ref}
        className={clsx(modalStyles.content, size !== "md" && modalStyles[`size-${size}`], dangerouslySetClassName)}
        style={dangerouslySetStyle}
        initialFocus={initialFocus}
        finalFocus={finalFocus}
      >
        <Box {...boxProps} dangerouslySetClassName={modalStyles.layout}>
          {showCloseButton && (
            <div className={modalStyles.closeButton}>
              <ModalClose />
            </div>
          )}
          {children}
        </Box>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

export type ModalHeaderProps = BoxProps<"div">;

/** Titles the modal: its content becomes the dialog's accessible name. */
export function ModalHeader({
  children,
  dangerouslySetClassName,
  ...boxProps
}: ModalHeaderProps) {
  return (
    <Box
      {...boxProps}
      dangerouslySetClassName={clsx(
        modalStyles.header,
        dangerouslySetClassName,
      )}
    >
      <Dialog.Title render={<div />}>{children}</Dialog.Title>
    </Box>
  );
}

export type ModalBodyProps = BoxProps<"div">;

/** The modal's main content: it becomes the dialog's accessible description. */
export function ModalBody({
  children,
  dangerouslySetClassName,
  ...boxProps
}: ModalBodyProps) {
  return (
    <Box
      {...boxProps}
      dangerouslySetClassName={clsx(modalStyles.body, dangerouslySetClassName)}
    >
      <Dialog.Description render={<div />}>{children}</Dialog.Description>
    </Box>
  );
}

export type ModalFooterProps = BoxProps<"div">;

/** Actions at the bottom of the modal, aligned to the end. */
export function ModalFooter({
  dangerouslySetClassName,
  ...boxProps
}: ModalFooterProps) {
  return (
    <Box
      {...boxProps}
      dangerouslySetClassName={clsx(
        modalStyles.footer,
        dangerouslySetClassName,
      )}
    />
  );
}

// Parts are also named exports: Server Components can't read properties
// of a client component, so they import `ModalTrigger` rather than
// `Modal.Trigger`.
Modal.Trigger = ModalTrigger;
Modal.Close = ModalClose;
Modal.Content = ModalContent;
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
