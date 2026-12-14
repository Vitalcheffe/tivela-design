"use client";

import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "../../lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";

export type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  /** Libellé de l'action confirmée — un verbe, jamais « OK ». */
  confirmLabel: string;
  onConfirm: () => void;
  /** Action destructive : le bouton passe au rouge, l'icône s'installe. */
  destructive?: boolean;
  cancelLabel?: string;
  children?: ReactNode;
};

/**
 * Confirmation de la famille — on ne détruit rien sans un oui explicite.
 * Le libellé porte l'action (« Retirer l'accès »), jamais la mécanique (« Confirmer »).
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  destructive = false,
  cancelLabel = "Annuler",
  children,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {destructive && (
              <span className="flex size-8 items-center justify-center rounded-full bg-danger-soft">
                <AlertTriangle className="size-4 text-danger" aria-hidden />
              </span>
            )}
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
