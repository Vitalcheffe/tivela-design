import { formatInterval, formatMAD } from "../../lib/format";
import { cn } from "../../lib/utils";

export type IntervalProps = {
  low?: number | null;
  high?: number | null;
  format?: (value: number) => string;
  label?: string;
  className?: string;
};

export function Interval({
  low,
  high,
  format = formatMAD,
  label = "Intervalle d'incertitude",
  className,
}: IntervalProps) {
  const text = formatInterval(low, high, format);
  return (
    <span className={cn("tv-num", className)} aria-label={`${label} : ${text}`}>
      {text}
    </span>
  );
}
