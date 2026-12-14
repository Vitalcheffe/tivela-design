"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "../../lib/utils";

export type LikeButtonProps = {
  count: number;
  /** État aimé contrôlé (non contrôlé si absent). */
  liked?: boolean;
  onToggle?: (liked: boolean) => void;
  /** Libellé accessible (défaut « Ajouter à la sélection »). */
  label?: string;
  className?: string;
};

/**
 * Geste 18 · Like button — un cœur qui gonfle et éclate, un compteur qui pop.
 * Pour les sélections de biens : léger, silencieux, réversible.
 */
export function LikeButton({ count, liked, onToggle, label = "Ajouter à la sélection", className }: LikeButtonProps) {
  const [internal, setInternal] = useState(false);
  const [bursting, setBursting] = useState(false);
  const isLiked = liked ?? internal;

  const toggle = () => {
    const next = !isLiked;
    setInternal(next);
    onToggle?.(next);
    if (next) {
      setBursting(true);
      setTimeout(() => setBursting(false), 420);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isLiked}
      aria-label={label}
      className={cn(
        "relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors",
        "hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isLiked ? "text-accent" : "text-muted-foreground",
        className
      )}
    >
      <span className="relative inline-flex">
        <Heart
          className={cn("size-4", isLiked && "tv-heart-pop fill-accent text-accent")}
          aria-hidden
        />
        {bursting && (
          <Heart className="absolute inset-0 size-4 fill-accent text-accent tv-heart-burst" aria-hidden />
        )}
      </span>
      <span key={count} className="tv-animate-pop tabular-nums">
        {count}
      </span>
    </button>
  );
}
