"use client";

import type { ReactNode } from "react";
import { CalendarClock, CircleDashed } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatDate } from "../../lib/format";
import { CheckButton } from "../motion/check-button";

export type Task = {
  id: string;
  label: string;
  done?: boolean;
  /** Échéance — passée et non faite = danger. */
  due?: Date | string;
  /** Responsable (avatar ou initiales). */
  owner?: ReactNode;
  meta?: string;
};

export type TaskListProps = {
  /** Titre du groupe de tâches (ex. « Documents à fournir »). */
  title?: string;
  tasks: Task[];
  onToggle?: (id: string, done: boolean) => void;
  /** Lecture seule : les cases ne bougent pas (dossier clôturé). */
  readOnly?: boolean;
  className?: string;
};

/**
 * Workflow · Tâches & validation — la checklist du dossier.
 * Le geste 20 · checkbox check anime chaque validation ; une échéance dépassée se voit avant de se lit.
 */
export function TaskList({ title, tasks, onToggle, readOnly = false, className }: TaskListProps) {
  const now = Date.now();
  return (
    <section className={cn("flex flex-col gap-3", className)} aria-label={title ?? "Tâches"}>
      {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
      <ul className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
        {tasks.map((task) => {
          const overdue =
            !task.done && task.due != null && new Date(task.due).getTime() < now;
          return (
            <li
              key={task.id}
              className={cn(
                "flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/40",
                task.done && "opacity-60"
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                {readOnly ? (
                  <span
                    className={cn(
                      "flex size-4.5 items-center justify-center rounded-[5px] border",
                      task.done ? "border-accent bg-accent text-accent-foreground" : "border-border-strong"
                    )}
                    aria-label={task.done ? "Terminé" : "À faire"}
                  >
                    {task.done && <Checkmark />}
                  </span>
                ) : (
                  <CheckButton
                    label={task.label}
                    checked={task.done}
                    onCheckedChange={(checked) => onToggle?.(task.id, checked)}
                  />
                )}
                {readOnly && <span className="text-sm text-foreground">{task.label}</span>}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {task.meta && <span className="hidden text-xs text-muted-foreground sm:inline">{task.meta}</span>}
                {task.due != null && (
                  <span
                    className={cn(
                      "flex items-center gap-1 text-xs tabular-nums",
                      overdue ? "font-medium text-danger" : "text-muted-foreground"
                    )}
                  >
                    {overdue ? (
                      <CalendarClock className="size-3" aria-hidden />
                    ) : (
                      <CircleDashed className="size-3" aria-hidden />
                    )}
                    {formatDate(task.due, "short")}
                  </span>
                )}
                {task.owner}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Checkmark() {
  return (
    <svg viewBox="0 0 16 16" className="tv-check size-3" fill="none" aria-hidden>
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
