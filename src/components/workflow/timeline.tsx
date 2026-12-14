"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { formatDate } from "../../lib/format";

export type TimelineEntry = {
  id: string;
  /** Horodatage de l'événement. */
  at: Date | string;
  /** Qui ou quoi a agi. */
  actor: string;
  /** Ce qui s'est passé, au passé composé : « a validé la zone », « a déposé le rapport ». */
  action: string;
  /** Détail optionnel (commentaire, référence). */
  detail?: string;
};

export type TimelineProps = {
  entries: TimelineEntry[];
  /** Inverser l'ordre (plus récent en haut, défaut). */
  newestFirst?: boolean;
  className?: string;
};

/**
 * Workflow · Historique — le journal du dossier, sans trous ni fantômes.
 * Chaque entrée dit qui, quand, quoi. Le reste est silence.
 */
export function Timeline({ entries, newestFirst = true, className }: TimelineProps) {
  const sorted = [...entries].sort((a, b) => {
    const delta = new Date(a.at).getTime() - new Date(b.at).getTime();
    return newestFirst ? -delta : delta;
  });

  return (
    <ol className={cn("flex flex-col", className)} aria-label="Historique du dossier">
      {sorted.map((entry, index) => (
        <li key={entry.id} className="relative flex gap-3 pb-4 last:pb-0">
          {index < sorted.length - 1 && (
            <span className="absolute left-[5px] top-4 h-[calc(100%-0.5rem)] w-px bg-border" aria-hidden />
          )}
          <span className="z-10 mt-1.5 size-2.5 shrink-0 rounded-full border-2 border-accent bg-card" aria-hidden />
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="text-sm text-foreground">
              <span className="font-medium">{entry.actor}</span> {entry.action}
            </p>
            <time className="text-xs tabular-nums text-muted-foreground">{formatDate(entry.at, "long")}</time>
            {entry.detail && <p className="mt-0.5 text-xs text-muted-foreground">{entry.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
