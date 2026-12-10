"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import Toast, { type ToastVariant } from "@/components/ui/Toast";

interface Notification {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setNotifications((current) => current.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = "info") => {
    const id = nextId.current++;
    setNotifications((current) => [...current, { id, message, variant }]);

    if (variant !== "error") {
      timers.current.set(id, window.setTimeout(() => dismiss(id), 4000));
    }
  }, [dismiss]);

  const renderToast = (toast: Notification) => (
    <Toast key={toast.id} {...toast} onDismiss={() => dismiss(toast.id)} />
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-70 flex max-h-[60dvh] flex-col gap-2 overflow-y-auto sm:left-auto sm:right-6 sm:w-96">
        <div aria-live="polite" aria-relevant="additions" className="flex flex-col gap-2 empty:hidden">
          {notifications.filter(({ variant }) => variant !== "error").map(renderToast)}
        </div>
        {notifications.filter(({ variant }) => variant === "error").map(renderToast)}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider.");
  return context;
}
