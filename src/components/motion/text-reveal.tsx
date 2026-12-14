"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export type TextRevealProps = {
  /** Lignes à révéler, de haut en bas. */
  lines: string[];
  /** Décalage entre lignes en ms (défaut 90). */
  stagger?: number;
  /** Décalage initial en ms (défaut 0). */
  delay?: number;
  /** Balise conteneur (défaut p). */
  as?: "p" | "h1" | "h2" | "h3" | "span";
  className?: string;
};

/**
 * Geste 13 · Text reveal — chaque ligne monte depuis sa ligne de base,
 * décalée de la précédente. Pour les titres éditoriaux, jamais le corps.
 */
export function TextReveal({ lines, stagger = 90, delay = 0, as = "p", className }: TextRevealProps) {
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={index} className="tv-text-reveal-line">
          <span style={{ animationDelay: `${delay + index * stagger}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

export type ShimmerTextProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Geste 14 · Shimmer text — un texte en attente de données qui scintille.
 * Indique toujours une action en cours : jamais décoratif.
 */
export function ShimmerText({ children, className }: ShimmerTextProps) {
  return (
    <span className={cn("tv-shimmer-text", className)} aria-busy="true" aria-live="polite">
      {children}
    </span>
  );
}
