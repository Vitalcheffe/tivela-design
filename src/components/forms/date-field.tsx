"use client";

import { useId, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Label } from "../ui/label";
import { formatDate } from "../../lib/format";

export type DateFieldProps = {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  /** Bornes de sélection (ISO yyyy-mm-dd). */
  min?: string;
  max?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

/**
 * Champ date de la famille — natif (clavier, lecteur d'écran, mobile), habillé Tivela.
 * La valeur affichée en clair sous le champ suit formatDate : jamais de date machine.
 */
export function DateField({
  label,
  value,
  onChange,
  min,
  max,
  hint,
  error,
  required = false,
  disabled = false,
  className,
}: DateFieldProps) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("flex w-full max-w-xs flex-col gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden>
            *
          </span>
        )}
      </Label>
      <div className="relative">
        <CalendarDays
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          id={id}
          type="date"
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          min={min}
          max={max}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-9 w-full rounded-md border border-border bg-card pl-9 pr-8 text-sm text-foreground",
            "transition-shadow focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
            error && "border-danger focus:ring-danger/40",
            disabled && "cursor-not-allowed opacity-50"
          )}
        />
        {value && !disabled && (
          <button
            type="button"
            aria-label="Effacer la date"
            onClick={() => onChange?.("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {value && !error && (
        <p className="text-xs text-muted-foreground" aria-hidden>
          {formatDate(value, "long")}
        </p>
      )}
    </div>
  );
}
