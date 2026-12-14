"use client";

import { Check } from "lucide-react";
import { cn } from "../../lib/utils";

export type Step = {
  id: string;
  label: string;
  description?: string;
};

export type StepperProps = {
  steps: Step[];
  /** Index de l'étape courante (0-based). */
  current: number;
  /** Étape en erreur (index) : le point passe au danger et tremble une fois. */
  errorAt?: number;
  /** Clic autorisé sur les étapes atteintes — fournir le handler pour activer. */
  onStepClick?: (index: number) => void;
  className?: string;
};

/**
 * Workflow · Stepper — les étapes d'un dossier, lisibles d'un coup d'œil.
 * Passé = coché, présent = accent, futur = discret, erreur = danger + geste 10 (shake).
 * Connecteurs : la ligne entre i-1 et i se remplit quand i est atteint.
 */
export function Stepper({ steps, current, errorAt, onStepClick, className }: StepperProps) {
  const reached = (index: number) => index <= current;
  const clickable = (index: number) => index < current && onStepClick != null;

  return (
    <ol className={cn("flex w-full flex-col gap-4 sm:flex-row sm:items-start sm:gap-0", className)} aria-label="Progression">
      {steps.map((step, index) => {
        const state =
          index === errorAt ? "error" : index < current ? "done" : index === current ? "current" : "todo";
        return (
          <li key={step.id} className="flex flex-1 items-start gap-2">
            <span
              aria-hidden
              className={cn(
                "mt-3.5 hidden h-0.5 flex-1 rounded-full sm:block",
                index === 0 && "invisible",
                index > 0 && reached(index) ? "bg-accent" : "bg-border"
              )}
            />
            <button
              type="button"
              disabled={!clickable(index)}
              onClick={() => clickable(index) && onStepClick?.(index)}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "flex flex-col items-center gap-1.5 sm:items-start",
                clickable(index) ? "cursor-pointer" : "cursor-default"
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors",
                  state === "done" && "border-accent bg-accent text-accent-foreground",
                  state === "current" && "border-accent bg-card text-accent ring-2 ring-accent/30",
                  state === "todo" && "border-border bg-card text-muted-foreground",
                  state === "error" && "tv-animate-shake border-danger bg-danger text-white"
                )}
              >
                {state === "done" ? <Check className="size-3.5" aria-hidden /> : index + 1}
              </span>
              <span className="flex flex-col items-center gap-0.5 sm:items-start">
                <span
                  className={cn(
                    "text-sm font-medium",
                    state === "todo" ? "text-muted-foreground" : "text-foreground"
                  )}
                >
                  {step.label}
                </span>
                {step.description && state !== "todo" && (
                  <span className="text-xs text-muted-foreground">{step.description}</span>
                )}
              </span>
            </button>
            <span
              aria-hidden
              className={cn(
                "mt-3.5 hidden h-0.5 flex-1 rounded-full sm:block",
                index === steps.length - 1 && "invisible",
                index < steps.length - 1 && reached(index + 1) ? "bg-accent" : "bg-border"
              )}
            />
          </li>
        );
      })}
    </ol>
  );
}
