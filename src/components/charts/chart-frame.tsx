import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { EmptyState } from "../ui/empty-state";
import { Skeleton } from "../ui/skeleton";

export type ChartFrameProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Top-right controls: period, filters, export. */
  actions?: ReactNode;
  legend?: ReactNode;
  /** Footnote under the plot: real vs estimated, source, reading advice. */
  note?: ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  height?: number;
  className?: string;
  children?: ReactNode;
};

export function ChartFrame({
  title,
  subtitle,
  actions,
  legend,
  note,
  loading = false,
  empty = false,
  emptyTitle = "Aucune donnée sur cette période",
  emptyDescription,
  height = 280,
  className,
  children,
}: ChartFrameProps) {
  return (
    <section
      className={cn("rounded-xl border border-border bg-card p-5 shadow-xs", className)}
      aria-label={typeof title === "string" ? title : undefined}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>

      {legend && <div className="mt-3">{legend}</div>}

      <div className="mt-3" style={{ height }}>
        {loading ? (
          <Skeleton className="h-full w-full rounded-lg" />
        ) : empty ? (
          <div className="flex h-full items-center justify-center">
            <EmptyState title={emptyTitle} description={emptyDescription} />
          </div>
        ) : (
          children
        )}
      </div>

      {note && <div className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">{note}</div>}
    </section>
  );
}
