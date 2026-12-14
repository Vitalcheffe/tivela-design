"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "../../lib/utils";

export type ToastTone = "success" | "error" | "warning" | "info";

export type Toast = {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
};

type ToastContextValue = {
  toast: (toast: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast doit vivre sous <ToastProvider>.");
  return context;
}

const TONE_ICON: Record<ToastTone, ReactNode> = {
  success: <CheckCircle2 className="size-4 text-success" aria-hidden />,
  error: <XCircle className="size-4 text-danger" aria-hidden />,
  warning: <AlertTriangle className="size-4 text-warning" aria-hidden />,
  info: <Info className="size-4 text-info" aria-hidden />,
};

const TONE_BAR: Record<ToastTone, string> = {
  success: "bg-success",
  error: "bg-danger",
  warning: "bg-warning",
  info: "bg-info",
};

/**
 * Geste 17 · Toast open/close — le message arrive franc, part discret.
 * Une seule voix à la fois par priorité : les toasts s'empilent dans l'ordre.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<(Toast & { leaving?: boolean })[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
    setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 180);
  }, []);

  const toast = useCallback(
    (input: Omit<Toast, "id">) => {
      const id = Date.now() + Math.random();
      setToasts((current) => [...current.slice(-2), { ...input, id }]);
      setTimeout(() => dismiss(id), 5000);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex w-80 flex-col gap-2"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "relative overflow-hidden rounded-lg border border-border bg-card px-4 py-3 shadow-md",
              item.leaving ? "tv-toast-out" : "tv-toast-in"
            )}
          >
            <span className={cn("absolute inset-y-0 left-0 w-0.5", TONE_BAR[item.tone])} aria-hidden />
            <div className="flex items-start gap-2.5 pl-1.5">
              {TONE_ICON[item.tone]}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                {item.description && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Fermer le message"
                onClick={() => dismiss(item.id)}
                className="rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
