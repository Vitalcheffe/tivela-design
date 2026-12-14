"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "../../lib/utils";

export type ConfettiBurstProps = {
  /** Joue l'éclat (déclencheur contrôlé). Repasse à false pour réarmer. */
  active: boolean;
  /** Nombre de confettis (défaut 18). */
  pieces?: number;
  className?: string;
};

const COLORS = ["var(--accent)", "var(--accent-2, var(--accent))", "var(--success)", "var(--warning)", "var(--info)"];

/**
 * Geste 4 · Confetti burst — réservé aux vraies réussites : un dossier validé,
 * un rapport livré. Jamais pour décorer.
 */
export function ConfettiBurst({ active, pieces = 18, className }: ConfettiBurstProps) {
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (active) setRound((current) => current + 1);
  }, [active]);

  const seeds = useCallback(
    () =>
      Array.from({ length: pieces }, (_, index) => {
        const angle = (index / pieces) * Math.PI * 2 + Math.random() * 0.5;
        const distance = 40 + Math.random() * 45;
        return {
          fx: `${Math.cos(angle) * distance}px`,
          fy: `${Math.sin(angle) * distance - 20}px`,
          fr: `${Math.round((Math.random() - 0.5) * 540)}deg`,
          color: COLORS[index % COLORS.length],
        };
      }),
    [pieces]
  );

  if (round === 0) return null;

  return (
    <span className={cn("pointer-events-none relative inline-block", className)} aria-hidden>
      {seeds().map((seed, index) => (
        <span
          key={`${round}-${index}`}
          className="tv-confetti-piece"
          style={
            {
              "--tv-fx": seed.fx,
              "--tv-fy": seed.fy,
              "--tv-fr": seed.fr,
              backgroundColor: seed.color,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
