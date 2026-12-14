"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatPercent } from "../../lib/format";
import { Skeleton } from "../ui/skeleton";

export type StatProps = {
  label: string;
  value: ReactNode;
  unit?: string;
  delta?: { value: number; label?: string; format?: (value: number) => string };
  /** When false, a negative delta is the good news (e.g. a price drop for a buyer). */
  positiveIsGood?: boolean;
  footnote?: ReactNode;
  loading?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZES: Record<NonNullable<StatProps["size"]>, string> = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
};

export function Stat({
  label,
  value,
  unit,
  delta,
  positiveIsGood = true,
  footnote,
  loading = false,
  size = "md",
  className,
}: StatProps) {
  const deltaValue = delta?.value;
  const isFlat = deltaValue != null && Math.abs(deltaValue) < 0.05;
  const isGood = deltaValue == null ? true : deltaValue >= 0 ? positiveIsGood : !positiveIsGood;
  const deltaTone = isFlat ? "text-muted-foreground" : isGood ? "text-success" : "text-danger";
  const deltaFormat = delta?.format ?? ((value: number) => formatPercent(value, { signed: true }));

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>

      {loading ? (
        <Skeleton className="h-7 w-28" />
      ) : (
        <span className="flex items-baseline gap-1">
          <span className={cn("tv-num font-semibold tracking-tight", SIZES[size])}>{value}</span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </span>
      )}

      {delta && !loading && (
        <span className={cn("inline-flex items-center gap-1 text-xs font-medium", deltaTone)}>
          {isFlat ? (
            <Minus className="size-3.5" aria-hidden />
          ) : deltaValue != null && deltaValue >= 0 ? (
            <ArrowUpRight className="size-3.5" aria-hidden />
          ) : (
            <ArrowDownRight className="size-3.5" aria-hidden />
          )}
          {deltaFormat(deltaValue ?? 0)}
          {delta.label && <span className="font-normal text-muted-foreground">{delta.label}</span>}
        </span>
      )}

      {footnote && <span className="text-xs text-muted-foreground">{footnote}</span>}
    </div>
  );
}
