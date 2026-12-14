"use client";

import { useId, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export type FieldProps = {
  label: string;
  /** Valeur contrôlée (nécessaire pour afficher le bouton d'effacement). */
  value: string;
  onChange: (value: string) => void;
  /** Type de champ (défaut text). */
  type?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  /** Afficher le bouton d'effacement (dissolution) — défaut true. */
  clearable?: boolean;
  className?: string;
};

/**
 * Champ de formulaire complet de la famille : label, aide, erreur (avec geste 10 · shake)
 * et effacement doux (geste 11 · input clear with dissolve).
 */
export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  hint,
  error,
  required = false,
  disabled = false,
  clearable = true,
  className,
}: FieldProps) {
  const id = useId();
  const [clearing, setClearing] = useState(false);
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const clear = () => {
    setClearing(true);
    setTimeout(() => {
      onChange("");
      setClearing(false);
    }, 140);
  };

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
        <Input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className={cn(error && "tv-animate-shake border-danger", "pr-8")}
        />
        {clearable && value && !disabled && (
          <button
            type="button"
            aria-label="Effacer le champ"
            onClick={clear}
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground",
              clearing && "tv-dissolve"
            )}
          >
            <X className="size-3.5" aria-hidden />
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
