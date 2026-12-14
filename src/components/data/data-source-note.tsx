import { Database, Sparkles } from "lucide-react";
import { DATA_KIND_LABEL, type DataKind } from "../../lib/format";
import { cn } from "../../lib/utils";

export type DataSourceNoteProps = {
  kind: DataKind;
  period?: string;
  source?: string;
  className?: string;
};

/**
 * The family's honesty label: every number states whether it is real or estimated,
 * which period it covers and where it comes from.
 */
export function DataSourceNote({ kind, period, source, className }: DataSourceNoteProps) {
  const Icon = kind === "real" ? Database : Sparkles;
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground", className)}>
      <Icon
        className={cn("size-3.5 shrink-0", kind === "real" ? "text-success" : "text-warning")}
        aria-hidden
      />
      <span className="font-medium text-foreground/80">{DATA_KIND_LABEL[kind]}</span>
      {period && (
        <>
          <span aria-hidden>·</span>
          <span>{period}</span>
        </>
      )}
      {source && (
        <>
          <span aria-hidden>·</span>
          <span>{source}</span>
        </>
      )}
    </span>
  );
}
