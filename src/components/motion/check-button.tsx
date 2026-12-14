"use client";

import { useState } from "react";
import { cn } from "../../lib/utils";

export type CheckButtonProps = {
  /** État coché contrôlé (non contrôlé si absent). */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Libellé accessible — toujours requis : une case sans but n'existe pas. */
  label: string;
  /** Erreur de validation : le contour passe au rouge et la case tremble. */
  error?: boolean;
  disabled?: boolean;
  className?: string;
};

/**
 * Gestes 7 & 20 · Checkbox check / Success check — la coche se dessine.
 * Le même geste sert à valider une ligne de dossier et à confirmer une action réussie.
 */
export function CheckButton({ checked, onCheckedChange, label, error = false, disabled = false, className }: CheckButtonProps) {
  const [internal, setInternal] = useState(false);
  const isChecked = checked ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isChecked}
      aria-label={label}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "group inline-flex items-center gap-2 rounded-md text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
    >
      <span
        className={cn(
          "flex size-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
          isChecked ? "border-accent bg-accent text-accent-foreground" : "border-border-strong bg-card",
          error && !isChecked && "tv-animate-shake border-danger",
          error && isChecked && "border-accent"
        )}
        aria-hidden
      >
        {isChecked && (
          <svg viewBox="0 0 16 16" className="tv-check size-3" fill="none">
            <path
              d="M3.5 8.5 6.5 11.5 12.5 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={cn(error && !isChecked && "text-danger")}>{label}</span>
    </button>
  );
}
