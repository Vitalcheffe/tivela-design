"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export type SidebarItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  active?: boolean;
  badge?: ReactNode;
};

export type SidebarProps = {
  items: SidebarItem[];
  title?: ReactNode;
  footer?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function Sidebar({ items, title, footer, className, ariaLabel = "Navigation principale" }: SidebarProps) {
  return (
    <aside className={cn("flex w-64 shrink-0 flex-col border-r border-border bg-card p-3", className)}>
      {title && <div className="mb-2 px-2 py-2 text-sm font-semibold text-foreground">{title}</div>}
      <nav className="flex flex-col gap-0.5" aria-label={ariaLabel}>
        {items.map((item) => {
          const state = item.active
            ? "bg-accent-soft text-accent-soft-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground";
          const content = (
            <>
              {item.icon && <span className="flex shrink-0 items-center [&_svg]:size-4">{item.icon}</span>}
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && <span className="ml-auto shrink-0">{item.badge}</span>}
            </>
          );
          const base =
            "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors";
          if (item.href) {
            return (
              <a
                key={item.label}
                href={item.href}
                className={cn(base, state)}
                aria-current={item.active ? "page" : undefined}
              >
                {content}
              </a>
            );
          }
          return (
            <button key={item.label} type="button" onClick={item.onClick} className={cn(base, state)}>
              {content}
            </button>
          );
        })}
      </nav>
      {footer && <div className="mt-auto border-t border-border pt-3">{footer}</div>}
    </aside>
  );
}
