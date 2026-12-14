"use client";

import type { ReactNode } from "react";
import { AlertTriangle, BellRing, Info, X } from "lucide-react";
import { cn } from "../../lib/utils";

export type AlertTone = "info" | "warning" | "danger";

export type AlertProps = {
  tone: AlertTone;
  title: string;
  children?: ReactNode;
  /** Action proposée — toujours remédier, jamais constater. */
  action?: ReactNode;
  /** Alerte fermable par le lecteur. */
  onDismiss?: () => void;
  className?: string;
};

const TONE_STYLE: Record<AlertTone, string> = {
  info: "border-info/30 bg-info-soft/60",
  warning: "border-warning/30 bg-warning-soft/60",
  danger: "border-danger/30 bg-danger-soft/60",
};

const TONE_ICON: Record<AlertTone, ReactNode> = {
  info: <Info className="size-4 text-info" aria-hidden />,
  warning: <AlertTriangle className="size-4 text-warning" aria-hidden />,
  danger: <BellRing className="size-4 text-danger" aria-hidden />,
};

/**
 * Intelligence · Alerte — un signal du système, jamais une pub.
 * Ton, titre, explication, action : l'alerte dit quoi faire.
 */
export function Alert({ tone, title, children, action, onDismiss, className }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "tv-animate-slide-right flex items-start gap-3 rounded-xl border px-4 py-3",
        TONE_STYLE[tone],
        className
      )}
    >
      <span className="mt-0.5 shrink-0">{TONE_ICON[tone]}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {children && <div className="mt-0.5 text-sm text-muted-foreground">{children}</div>}
        {action && <div className="mt-2.5">{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Masquer l'alerte"
          className="rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      )}
    </div>
  );
}
