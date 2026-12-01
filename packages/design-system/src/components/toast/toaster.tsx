"use client";

// From johno/june@d22e27b3 packages/design-system/src/client/toaster.tsx.

import { Toast } from "@base-ui/react/toast";
import {
  CircleCheck,
  CircleX,
  Info,
  LoaderCircle,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";
import styles from "./toaster.module.css";
import { type ToastType, toastManager } from "./toast.js";

const icons: Partial<Record<ToastType, LucideIcon>> = {
  success: CircleCheck,
  error: CircleX,
  info: Info,
  warning: TriangleAlert,
  loading: LoaderCircle,
};

function ToastList() {
  const { toasts } = Toast.useToastManager();

  return toasts.map((toast) => {
    const Icon = icons[toast.type as ToastType];
    return (
      <Toast.Root key={toast.id} toast={toast} className={styles.toast}>
        {Icon && <Icon className={styles.icon} aria-hidden />}
        <div className={styles.text}>
          <Toast.Title className={styles.title} />
          <Toast.Description className={styles.description} />
        </div>
        <Toast.Close className={styles.close} aria-label="Dismiss">
          <X aria-hidden />
        </Toast.Close>
      </Toast.Root>
    );
  });
}

/**
 * Shows the toasts added with `toast()` and its variants. Render it once,
 * near the root of the app.
 */
export function Toaster() {
  return (
    <Toast.Provider toastManager={toastManager} limit={5}>
      <Toast.Portal>
        <Toast.Viewport className={styles.viewport}>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
