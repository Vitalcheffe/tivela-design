"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "../../lib/utils";

export type GooeyMenuProps = {
  /** Actions du menu (boutons déjà stylés par l'appelant). */
  actions: { id: string; label: string; icon: ReactNode; onClick: () => void }[];
  /** Libellé accessible du déclencheur. */
  label?: string;
  className?: string;
};

/**
 * Geste 5 · Gooey plus reveal — un bouton + qui « fond » en corolle d'actions.
 * Le filtre SVG gooey relie les gouttes entre elles. Une action primaire par écran, pas deux.
 */
export function GooeyMenu({ actions, label = "Actions", className }: GooeyMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative", className)} onPointerLeave={() => setOpen(false)}>
      {/* filtre gooey : les éléments proches se fusionnent comme du miel */}
      <svg aria-hidden className="absolute h-0 w-0">
        <defs>
          <filter id="tv-gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div
        className="flex flex-col-reverse items-center gap-2"
        style={{ filter: open ? "url(#tv-gooey)" : undefined }}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-label={label}
          onClick={() => setOpen((current) => !current)}
          className="z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm transition-transform duration-200 hover:scale-105"
          style={{ transform: open ? "rotate(45deg)" : undefined }}
        >
          <Plus className="size-5" aria-hidden />
        </button>

        {actions.map((action, index) => (
          <button
            key={action.id}
            type="button"
            onClick={action.onClick}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm"
            style={{
              transition: "all 200ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: open
                ? "translateY(0) scale(1)"
                : `translateY(${(index + 1) * -8}px) scale(0.2)`,
              opacity: open ? 1 : 0,
              pointerEvents: open ? "auto" : "none",
            }}
            tabIndex={open ? 0 : -1}
            aria-label={action.label}
          >
            {action.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
