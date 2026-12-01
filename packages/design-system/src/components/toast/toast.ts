"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/toast.ts. In June this
// sat behind the client index's directive. Its own directive keeps the helpers
// client-only: a call from a Server Component fails instead of queuing a toast
// on a server-side manager that no Toaster renders.

import type { ReactNode } from "react";
import { Toast } from "@base-ui/react/toast";

/** The status a toast shows. It sets the toast's color and icon. */
export type ToastType =
  "default" | "success" | "error" | "info" | "warning" | "loading";

export interface ToastOptions {
  /** Replaces the toast with this id instead of adding a new one. */
  id?: string;
  description?: ReactNode;
  /** Milliseconds before the toast closes. `0` keeps it open. */
  timeout?: number;
  onClose?: () => void;
}

/**
 * The manager behind `<Toaster />`. It lives at module scope so toasts can
 * be shown from anywhere, including outside React.
 */
export const toastManager = Toast.createToastManager();

function show(type: ToastType, title: ReactNode, options: ToastOptions = {}) {
  return toastManager.add({ ...options, title, type });
}

export function toast(message: ReactNode, options?: ToastOptions) {
  return show("default", message, options);
}

export function toastSuccess(message: ReactNode, options?: ToastOptions) {
  return show("success", message, options);
}

export function toastError(message: ReactNode, options?: ToastOptions) {
  return show("error", message, options);
}

export function toastInfo(message: ReactNode, options?: ToastOptions) {
  return show("info", message, options);
}

export function toastWarning(message: ReactNode, options?: ToastOptions) {
  return show("warning", message, options);
}

/**
 * Shows a toast that stays open until it's updated or dismissed. Loading
 * toasts never time out, and once `toastUpdate` gives one another type it
 * times out like any other toast.
 */
export function toastLoading(message: ReactNode, options?: ToastOptions) {
  return show("loading", message, options);
}

/** Shows a loading toast that turns into a success or error toast. */
export function toastPromise<T>(
  promise: Promise<T>,
  messages: {
    loading: ReactNode;
    success: ReactNode | ((data: T) => ReactNode);
    error: ReactNode | ((error: unknown) => ReactNode);
  },
) {
  const resolve =
    <V>(message: ReactNode | ((value: V) => ReactNode)) =>
    (value: V) => ({
      title: typeof message === "function" ? message(value) : message,
    });

  return toastManager.promise(promise, {
    loading: { title: messages.loading, type: "loading" },
    success: (data: T) => ({
      ...resolve(messages.success)(data),
      type: "success",
    }),
    error: (error: unknown) => ({
      ...resolve(messages.error)(error),
      type: "error",
    }),
  });
}

/**
 * Changes an open toast's message. It keeps its type unless `type` is
 * given, so pass one to resolve a loading toast, e.g. `{ type: "success" }`.
 */
export function toastUpdate(
  id: string,
  message: ReactNode,
  options: Omit<ToastOptions, "id"> & { type?: ToastType } = {},
) {
  toastManager.update(id, { ...options, title: message });
}

/** Closes the toast with this id, or every toast when no id is given. */
export function toastDismiss(id?: string) {
  toastManager.close(id);
}

export const toasts = {
  success: toastSuccess,
  error: toastError,
  info: toastInfo,
  warning: toastWarning,
  loading: toastLoading,
  promise: toastPromise,
  update: toastUpdate,
  dismiss: toastDismiss,
  custom: toast,
};
