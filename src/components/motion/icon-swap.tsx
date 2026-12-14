"use client";

import { useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export type IconSwapProps = {
  /** Icône au repos. */
  icon: ReactNode;
  /** Icône au survol (l'échange se joue sur place). */
  iconHover: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * Geste 6 · Icon swap — une icône cède la place à l'autre par une rotation douce.
 * Pour les actions réversibles : ajouter/retirer, suivre/ne plus suivre.
 */
export function IconSwap({ icon, iconHover, children, className }: IconSwapProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="relative inline-flex size-4 items-center justify-center" aria-hidden>
        <span
          className="absolute inset-0 flex items-center justify-center transition-all duration-200"
          style={{
            opacity: hovered ? 0 : 1,
            transform: hovered ? "rotate(90deg) scale(0.6)" : "none",
          }}
        >
          {icon}
        </span>
        <span
          className="absolute inset-0 flex items-center justify-center transition-all duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "none" : "rotate(-90deg) scale(0.6)",
          }}
        >
          {iconHover}
        </span>
      </span>
      {children}
    </span>
  );
}
