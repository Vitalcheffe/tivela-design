"use client";

import type { ReactNode } from "react";
import { FileDown, FileText } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatPeriod, type PeriodRef } from "../../lib/format";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

export type ReportSection = {
  title: string;
  /** Contenu résumé de la section (une à trois lignes). */
  lines: ReactNode;
};

export type ReportPreviewProps = {
  title: string;
  period?: PeriodRef;
  /** Sections du rapport, dans l'ordre. */
  sections: ReportSection[];
  /** Nombre de pages du document final. */
  pages?: number;
  /** Action de téléchargement (PDF). */
  onDownload?: () => void;
  /** Statut du rapport (brouillon, publié…). */
  status?: string;
  className?: string;
};

/**
 * Documents · Aperçu de rapport — la première page, avant le PDF.
 * On voit ce qu'on va recevoir avant de le télécharger : titre, période, sections, statut.
 */
export function ReportPreview({
  title,
  period,
  sections,
  pages = 1,
  onDownload,
  status,
  className,
}: ReportPreviewProps) {
  return (
    <article className={cn("flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs", className)}>
      <header className="flex items-start justify-between gap-3 border-b border-border bg-muted/40 px-5 py-4">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-soft-foreground">
            <FileText className="size-4" aria-hidden />
          </span>
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            {period && <p className="text-xs text-muted-foreground">{formatPeriod(period)}</p>}
          </div>
        </div>
        {status && <Badge variant="outline">{status}</Badge>}
      </header>

      <div className="flex flex-col gap-4 px-5 py-4">
        {sections.map((section, index) => (
          <section key={section.title} className="flex flex-col gap-1" aria-label={section.title}>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {index + 1}. {section.title}
            </h4>
            <div className="text-sm text-foreground">{section.lines}</div>
          </section>
        ))}
      </div>

      <footer className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-xs tabular-nums text-muted-foreground">
          {pages} page{pages > 1 ? "s" : ""} · PDF
        </span>
        {onDownload && (
          <Button variant="secondary" size="sm" onClick={onDownload}>
            <FileDown aria-hidden />
            Télécharger
          </Button>
        )}
      </footer>
    </article>
  );
}
