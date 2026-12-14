"use client";

import { useState } from "react";
import { cn } from "../../lib/utils";

export type TextSwapProps = {
  /** Texte affiché. Chaque changement joue le geste d'échange. */
  value: string;
  className?: string;
};

/**
 * Geste 3 · Text state swap — l'ancien libellé glisse vers le haut,
 * le nouveau entre par en bas. Pour les filtres, onglets, statuts.
 */
export function TextSwap({ value, className }: TextSwapProps) {
  const [previous, setPrevious] = useState(value);
  const [swapping, setSwapping] = useState(false);

  if (value !== previous && !swapping) {
    setSwapping(true);
    // l'ancien texte reste affiché un instant pendant l'animation
    setTimeout(() => {
      setPrevious(value);
      setSwapping(false);
    }, 180);
  }

  return (
    <span className={cn("tv-text-swap", className)} aria-live="polite">
      <span key={swapping ? `out-${previous}` : `idle-${previous}`} className={swapping ? "tv-text-swap-out" : undefined}>
        {previous}
      </span>
      {swapping && (
        <span className="tv-text-swap-in" aria-hidden>
          {value}
        </span>
      )}
    </span>
  );
}
