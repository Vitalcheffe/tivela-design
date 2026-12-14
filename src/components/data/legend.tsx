import { cn } from "../../lib/utils";

export type LegendItem = { label: string; color: string; dashed?: boolean };

export type LegendProps = { items: LegendItem[]; className?: string };

export function Legend({ items, className }: LegendProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)} role="list" aria-label="Légende">
      {items.map((item) => (
        <span
          key={item.label}
          role="listitem"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <span
            className="h-0.5 w-4 rounded-full"
            style={{
              background: item.dashed
                ? `repeating-linear-gradient(90deg, ${item.color} 0 3px, transparent 3px 6px)`
                : item.color,
            }}
            aria-hidden
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}
