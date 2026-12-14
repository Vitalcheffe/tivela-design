"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export type CardStackProps = {
  /** Carte principale (devant). */
  children: ReactNode;
  /** Cartes d'arrière-plan (jusqu'à 2 visibles). */
  behind?: ReactNode[];
  className?: string;
};

/**
 * Geste 9 · Card stack hover — les cartes d'arrière-plan se soulèvent
 * et s'écartent. Pour suggérer la profondeur : historique, comparaisons, dossiers liés.
 */
export function CardStack({ children, behind = [], className }: CardStackProps) {
  return (
    <div className={cn("tv-card-stack", className)}>
      {children}
      {behind.slice(0, 2).map((card, index) => (
        <div key={index} aria-hidden className="rounded-xl border border-border bg-card">
          {card}
        </div>
      ))}
    </div>
  );
}
