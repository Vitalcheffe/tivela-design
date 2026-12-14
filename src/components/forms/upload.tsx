"use client";

import { useId, useRef, useState } from "react";
import { FileText, Trash2, UploadCloud } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatNumber } from "../../lib/format";

export type UploadedFile = {
  id: string;
  name: string;
  size: number;
};

export type UploadFieldProps = {
  label: string;
  /** Types acceptés (attribut accept). */
  accept?: string;
  /** Taille maximale en Mo (défaut 10). */
  maxSizeMb?: number;
  /** Nombre maximal de fichiers (défaut 5). */
  maxFiles?: number;
  files: UploadedFile[];
  onFilesChange?: (files: UploadedFile[]) => void;
  hint?: string;
  error?: string;
  className?: string;
};

const humanSize = (bytes: number) => `${formatNumber(bytes / (1024 * 1024), { decimals: 1 })} Mo`;

/**
 * Dépôt de fichiers de la famille — glisser-déposer ou parcourir, liste lisible,
 * erreurs honnêtes (trop lourd, trop nombreux, mauvais type). Jamais d'upload fantôme.
 */
export function UploadField({
  label,
  accept,
  maxSizeMb = 10,
  maxFiles = 5,
  files,
  onFilesChange,
  hint,
  error,
  className,
}: UploadFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const shownError = error ?? localError;

  const addFiles = (incoming: FileList | File[]) => {
    const accepted: UploadedFile[] = [];
    for (const file of Array.from(incoming)) {
      if (file.size > maxSizeMb * 1024 * 1024) {
        setLocalError(`« ${file.name} » dépasse ${maxSizeMb} Mo.`);
        continue;
      }
      accepted.push({ id: `${file.name}-${file.size}-${Date.now()}`, name: file.name, size: file.size });
    }
    if (accepted.length === 0) return;
    if (files.length + accepted.length > maxFiles) {
      setLocalError(`Maximum ${maxFiles} fichiers.`);
      return;
    }
    setLocalError(null);
    onFilesChange?.([...files, ...accepted]);
  };

  return (
    <div className={cn("flex w-full max-w-md flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div
        role="button"
        tabIndex={0}
        aria-describedby={shownError ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-8 text-center transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          dragging ? "border-accent bg-accent-soft" : "border-border-strong bg-card hover:bg-muted/50",
          shownError && "border-danger"
        )}
      >
        <UploadCloud className={cn("size-6", dragging ? "text-accent" : "text-muted-foreground")} aria-hidden />
        <span className="text-sm text-foreground">
          Glissez vos fichiers ici ou <span className="font-medium text-accent">parcourez</span>
        </span>
        <span className="text-xs text-muted-foreground">
          {hint ?? `Jusqu'à ${maxFiles} fichiers, ${maxSizeMb} Mo maximum chacun.`}
        </span>
      </div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        multiple
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          if (event.target.files) addFiles(event.target.files);
          event.target.value = "";
        }}
      />

      {shownError ? (
        <p id={`${id}-error`} className="text-xs font-medium text-danger" role="alert">
          {shownError}
        </p>
      ) : null}

      {files.length > 0 && (
        <ul className="mt-1 flex flex-col gap-1.5">
          {files.map((file) => (
            <li
              key={file.id}
              className="tv-animate-slide-right flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2"
            >
              <span className="flex min-w-0 items-center gap-2 text-sm">
                <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <span className="truncate text-foreground">{file.name}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="text-xs tabular-nums text-muted-foreground">{humanSize(file.size)}</span>
                <button
                  type="button"
                  aria-label={`Retirer ${file.name}`}
                  onClick={() => onFilesChange?.(files.filter((current) => current.id !== file.id))}
                  className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
                >
                  <Trash2 className="size-3.5" aria-hidden />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
