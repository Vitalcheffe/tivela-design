"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export type AvatarGroupProps = {
  /** Avatars empilés (composants Avatar de la famille). */
  children: ReactNode;
  /** Libellé accessible, ex. « 4 agents suivent ce dossier ». */
  label: string;
  className?: string;
};

/**
 * Geste 8 · Avatar group hover — les avatars serrés s'écartent au survol
 * pour se laisser lire. L'équipe derrière le dossier.
 */
export function AvatarGroup({ children, label, className }: AvatarGroupProps) {
  return (
    <span className={cn("tv-avatar-group", className)} role="img" aria-label={label}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <span key={index} className="tv-avatar-member">
              {child}
            </span>
          ))
        : children}
    </span>
  );
}
