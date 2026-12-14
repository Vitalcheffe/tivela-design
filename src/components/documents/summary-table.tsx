"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { DataSourceNote } from "../data/data-source-note";
import type { DataKind } from "../../lib/format";

export type SummaryRow = {
  label: string;
  /** Valeur déjà formatée (formatMAD, formatPercent…) ou brute React. */
  value: ReactNode;
  /** Honnêteté : réel, estimé, ou absent. */
  kind?: DataKind;
  /** Note courte (période, source). */
  note?: string;
};

export type SummaryTableProps = {
  title?: string;
  rows: SummaryRow[];
  /** Mention globale sous le tableau (source, méthode). */
  footer?: ReactNode;
  className?: string;
};

/**
 * Documents · Tableau de synthèse — les chiffres qui comptent, présentés pareil partout.
 * Mêmes alignements (étiquette à gauche, valeur à droite tabulaire), même honnêteté par ligne.
 */
export function SummaryTable({ title, rows, footer, className }: SummaryTableProps) {
  return (
    <section className={cn("flex w-full flex-col gap-2", className)} aria-label={title ?? "Synthèse"}>
      {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
      <dl className="divide-y divide-border rounded-xl border border-border bg-card">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 px-4 py-2.5">
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="flex items-baseline gap-2">
              <span className="tv-num text-sm font-semibold tabular-nums text-foreground">{row.value}</span>
              {row.kind && (
                <span className="w-4 shrink-0" aria-hidden>
                  {row.kind === "estimated" && <span className="text-xs text-muted-foreground" title="Estimation">≈</span>}
                </span>
              )}
            </dd>
            {row.note && (
              <p className="w-full text-xs text-muted-foreground" style={{ marginTop: "-2px" }}>
                {row.note}
              </p>
            )}
          </div>
        ))}
      </dl>
      {footer ?? (rows.some((row) => row.kind === "estimated") ? (
        <DataSourceNote kind="estimated" source="estimations Tivela" />
      ) : null)}
    </section>
  );
}
