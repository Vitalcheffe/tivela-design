import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Field } from "../src/components/forms/field";
import { DateField } from "../src/components/forms/date-field";
import { UploadField, type UploadedFile } from "../src/components/forms/upload";
import { Button } from "../src/components/ui/button";

const meta = {
  title: "Formulaires/Champs famille",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

function EmailPlayground() {
  const [value, setValue] = useState("amine@");
  return (
    <div className="flex flex-col gap-6">
      <Field
        label="Adresse e-mail"
        type="email"
        placeholder="prenom@exemple.ma"
        value={value}
        onChange={setValue}
        hint="Le lien de connexion sera envoyé à cette adresse."
      />
      <Field
        label="Adresse e-mail"
        type="email"
        value="amine@tivela"
        onChange={() => {}}
        error="Cette adresse semble incomplète — il manque le domaine."
      />
      <Field label="Champ désactivé" value="Non modifiable" onChange={() => {}} disabled />
    </div>
  );
}

export const ChampsTexte: Story = {
  render: () => <EmailPlayground />,
};

function DatePlayground() {
  const [value, setValue] = useState("2026-12-01");
  return (
    <DateField
      label="Date de visite"
      value={value}
      onChange={setValue}
      min="2026-12-15"
      max="2027-03-31"
      hint="Le créneau se confirme par e-mail sous 24 h."
    />
  );
}

export const ChampDate: Story = {
  render: () => <DatePlayground />,
};

function UploadPlayground() {
  const [files, setFiles] = useState<UploadedFile[]>([
    { id: "f1", name: "acte-vente-2022.pdf", size: 2_400_000 },
  ]);
  return (
    <UploadField
      label="Documents du bien"
      accept=".pdf,.jpg,.png"
      files={files}
      onFilesChange={setFiles}
      hint="Acte, plan, photos — jusqu'à 5 fichiers, 10 Mo maximum chacun."
    />
  );
}

export const DepotDeFichiers: Story = {
  render: () => <UploadPlayground />,
};

export const BoutonAvecChargement: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button loading>Envoi du lien…</Button>
      <Button variant="secondary" loading>
        Calcul en cours…
      </Button>
    </div>
  ),
};
