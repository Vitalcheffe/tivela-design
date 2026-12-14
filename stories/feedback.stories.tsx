import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ToastProvider, useToast } from "../src/components/feedback/toast";
import { ConfirmDialog } from "../src/components/feedback/confirm-dialog";
import { ErrorState } from "../src/components/feedback/error-state";
import { Button } from "../src/components/ui/button";

const meta = {
  title: "Feedback/Toast, confirmation, erreur",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

function ToastPlayground() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="primary"
        size="sm"
        onClick={() => toast({ tone: "success", title: "Dossier mis à jour", description: "La zone Gauthier est confirmée." })}
      >
        Succès
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast({ tone: "warning", title: "Estimation fragile", description: "Moins de 8 comparables sur cette zone." })}
      >
        Avertissement
      </Button>
      <Button
        variant="danger"
        size="sm"
        onClick={() => toast({ tone: "error", title: "Import impossible", description: "Le fichier dépasse 10 Mo." })}
      >
        Erreur
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => toast({ tone: "info", title: "Nouvelle données", description: "236 zones suivies, 17 118 observations." })}
      >
        Info
      </Button>
    </div>
  );
}

export const Toasts: Story = {
  render: () => (
    <ToastProvider>
      <ToastPlayground />
    </ToastProvider>
  ),
};

function ConfirmPlayground() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <Button variant="danger" onClick={() => setOpen(true)}>
        Retirer l'accès de l'agent
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        destructive
        title="Retirer l'accès de cet agent ?"
        description="Il perdra immédiatement l'accès au dossier n° 2026-0142. Cette action est réversible en le réinvitant."
        confirmLabel="Retirer l'accès"
        onConfirm={() => {}}
      />
    </div>
  );
}

export const Confirmation: Story = {
  render: () => <ConfirmPlayground />,
};

export const Erreur: Story = {
  render: () => (
    <div className="w-[520px]">
      <ErrorState
        title="Le classement n'a pas pu être recalculé"
        description="La source des transactions n'a pas répondu (code 504). Les derniers chiffres datent de ce matin."
        onRetry={() => {}}
      />
    </div>
  ),
};
