"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

export type CountUpProps = {
  /** Valeur finale à atteindre. */
  value: number;
  /** Formatteur famille (formatMAD, formatNumber…). */
  format?: (value: number) => string;
  /** Durée en ms. La famille anime les nombres en 600–900 ms. */
  duration?: number;
  /** Repart de zéro à chaque changement de valeur (défaut : depuis la valeur précédente). */
  restart?: boolean;
  className?: string;
};

/**
 * Geste 2 · Number pop-in — un nombre qui compte, puis se pose.
 * Utilise requestAnimationFrame et respecte prefers-reduced-motion.
 */
export function CountUp({ value, format, duration = 800, restart = false, className }: CountUpProps) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(restart ? 0 : value);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || duration <= 0) {
      fromRef.current = value;
      setDisplay(value);
      return;
    }

    const from = fromRef.current;
    if (from === value) return;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // ease-out cubic : rapide au départ, doux à l'arrivée
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
      else fromRef.current = value;
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value, duration]);

  const text = format ? format(display) : Math.round(display).toLocaleString("fr-FR");

  return (
    <span className={cn("tv-num tabular-nums", className)} aria-label={format ? format(value) : String(value)}>
      {text}
    </span>
  );
}
