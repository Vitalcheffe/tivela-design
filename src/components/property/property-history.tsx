"use client";

import { CircleDashed, Home, TrendingUp } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatMAD, formatDate, MISSING, type DataKind } from "../../lib/format";
import { Badge } from "../ui/badge";

export type HistoryEvent = {
  id: string;
  /** Date de l'événement. */
  date: Date | string;
  kind: "transaction" | "listing" | "estimate" | "other";
  label: string;
  /** Montant en MAD, si pertinent. */
  amount?: number | null;
  amountKind?: DataKind;
  detail?: string;
};

const KIND_ICON = {
  transaction: <Home className="size-3.5" aria-hidden />,
  listing: <CircleDashed className="size-3.5" aria-hidden />,
  estimate: <TrendingUp className="size-3.5" aria-hidden />,
  other: <CircleDashed className="size-3.5" aria-hidden />,
} as const;

const KIND_TONE = {
  transaction: "bg-accent-soft text-accent-soft-foreground",
  listing: "bg-muted text-muted-foreground",
  estimate: "bg-muted text-muted-foreground",
  other: "bg-muted text-muted-foreground",
} as const;

const KIND_LABEL = {
  transaction: "Transaction",
  listing: "Annonce",
  estimate: "Estimation",
  other: "Événement",
} as const;

/**
 * Property · Historique — la vie d'un bien, du plus ancien au plus récent.
 * Une transaction se distingue d'une estimation : l'icône et la pastille changent, jamais cachées.
 */
export function PropertyHistory({ events, className }: { events: HistoryEvent[]; className?: string }) {
  const sorted = [...events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ol className={cn("relative flex flex-col gap-0 pl-2", className)}>
      {sorted.map((event, index) => (
        <li key={event.id} className="relative flex gap-3 pb-5 last:pb-0">
          {/* ligne verticale */}
          {index < sorted.length - 1 && (
            <span className="absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px bg-border" aria-hidden />
          )}
          <span
            className={cn(
              "z-10 flex size-7 shrink-0 items-center justify-center rounded-full",
              KIND_TONE[event.kind]
            )}
          >
            {KIND_ICON[event.kind]}
          </span>
          <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-sm font-medium text-foreground">{event.label}</span>
              <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                {KIND_LABEL[event.kind]}
              </Badge>
            </div>
            <span className="text-xs text-muted-foreground">{formatDate(event.date, "long")}</span>
            {event.amount != null && (
              <span
                className={cn(
                  "tv-num mt-0.5 text-sm font-semibold",
                  event.amountKind === "estimated" ? "text-muted-foreground" : "text-foreground"
                )}
                title={event.amountKind === "estimated" ? "Estimation — valeur non observée" : undefined}
              >
                {formatMAD(event.amount)}
                {event.amountKind === "estimated" ? " (estimé)" : ""}
              </span>
            )}
            {event.amount == null && event.kind === "estimate" && (
              <span className="text-sm text-muted-foreground">{MISSING}</span>
            )}
            {event.detail && <p className="mt-0.5 text-xs text-muted-foreground">{event.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
