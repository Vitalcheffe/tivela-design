import {
  CONFIDENCE_DESCRIPTIONS,
  CONFIDENCE_LABELS,
  type ConfidenceLevel,
} from "../../lib/format";
import { cn } from "../../lib/utils";

const TONE: Record<ConfidenceLevel, string> = {
  high: "bg-success-soft text-success",
  medium: "bg-warning-soft text-warning",
  low: "bg-danger-soft text-danger",
};

const DOT: Record<ConfidenceLevel, string> = {
  high: "bg-success",
  medium: "bg-warning",
  low: "bg-danger",
};

export type ConfidenceBadgeProps = {
  level: ConfidenceLevel;
  score?: number;
  reason?: string;
  className?: string;
};

export function ConfidenceBadge({ level, score, reason, className }: ConfidenceBadgeProps) {
  const label = CONFIDENCE_LABELS[level];
  const detail = [
    CONFIDENCE_DESCRIPTIONS[level],
    score != null ? `Score ${score}/100.` : null,
    reason,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONE[level],
        className
      )}
      title={detail}
      aria-label={`${label}. ${detail}`}
    >
      <span className={cn("size-1.5 rounded-full", DOT[level])} aria-hidden />
      {label}
    </span>
  );
}
