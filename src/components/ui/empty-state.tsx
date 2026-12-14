import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { cn } from "../../lib/utils";

export type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center",
        className
      )}
      role="status"
    >
      <div className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-soft-foreground">
        {icon ?? <Search className="size-5" aria-hidden />}
      </div>
      <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
