"use client";

import type { ReactNode } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";

export type ErrorStateProps = {
  title: string;
  description?: ReactNode;
  /** Action de retente — un vrai handler, pas un lien mort. */
  onRetry?: () => void;
  retryLabel?: string;
  /** Joue le geste 10 · error state shake à l'apparition. */
  shake?: boolean;
  className?: string;
};

/**
 * Geste 10 · Error state shake — l'erreur se fait remarquer une fois, puis se laisse lire.
 * Distinct d'EmptyState : ici quelque chose a échoué, on le dit et on propose de réessayer.
 */
export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel = "Réessayer",
  shake = true,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-danger/30 bg-danger-soft/50 p-8 text-center",
        shake && "tv-animate-shake",
        className
      )}
    >
      <div className="flex size-11 items-center justify-center rounded-full bg-danger-soft text-danger">
        <TriangleAlert className="size-5" aria-hidden />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          <RefreshCw aria-hidden />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
