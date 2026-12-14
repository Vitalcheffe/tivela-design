"use client";

import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { cn } from "../../lib/utils";

export type TopbarProps = {
  children?: ReactNode;
  actions?: ReactNode;
  onMenuClick?: () => void;
  className?: string;
};

export function Topbar({ children, actions, onMenuClick, className }: TopbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--tv-z-sticky)] flex h-14 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur",
        className
      )}
    >
      {onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted lg:hidden"
          aria-label="Ouvrir le menu"
        >
          <Menu className="size-4" aria-hidden />
        </button>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
