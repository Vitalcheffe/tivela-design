import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Stepper } from "../src/components/workflow/stepper";
import { TaskList } from "../src/components/workflow/task-list";
import { Timeline } from "../src/components/workflow/timeline";
import { Avatar, AvatarFallback } from "../src/components/ui/avatar";

const meta = {
  title: "Workflow/Étapes, tâches, historique",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const STEPS = [
  { id: "cible", label: "Zone ciblée", description: "Criteres figés" },
  { id: "visite", label: "Visites", description: "3 biens prévus" },
  { id: "offre", label: "Offre & négo", description: "Prix plancher fixé" },
  { id: "acte", label: "Acte notarié", description: "Signe chez le notaire" },
];

export const DossierDAchat: Story = {
  render: () => {
    const [current, setCurrent] = useState(1);
    return (
      <div className="w-[760px]">
        <Stepper steps={STEPS} current={current} onStepClick={setCurrent} />
      </div>
    );
  },
};

export const DossierBloque: Story = {
  render: () => (
    <div className="w-[760px]">
      <Stepper steps={STEPS} current={2} errorAt={2} />
    </div>
  ),
};

export const ChecklistDocuments: Story = {
  render: () => {
    const [tasks, setTasks] = useState([
      { id: "1", label: "Copie de la carte nationale", done: true },
      { id: "2", label: "Attestation de travail", done: true },
      { id: "3", label: "3 derniers bulletins de salaire", done: false, due: "2026-12-18" },
      { id: "4", label: "Relevé bancaire — compte MRE", done: false, due: "2026-12-11", meta: "Échéance passée" },
    ]);
    return (
      <TaskList
        title="Documents à fournir — dossier n° 2026-0142"
        tasks={tasks}
        onToggle={(id, done) =>
          setTasks((current) => current.map((task) => (task.id === id ? { ...task, done } : task)))
        }
      />
    );
  },
};

export const JournalDuDossier: Story = {
  render: () => (
    <div className="w-[520px]">
      <Timeline
        entries={[
          { id: "1", at: "2026-12-14T10:32:00Z", actor: "Yasmine B.", action: "a validé la zone ciblée", detail: "Gauthier, budget 1,2–1,4 M MAD" },
          { id: "2", at: "2026-12-13T16:08:00Z", actor: "Agent Tivela", action: "a ajouté 3 biens à la sélection" },
          { id: "3", at: "2026-12-12T09:15:00Z", actor: "Karim M.", action: "a ouvert le dossier", detail: "Mandat de recherche signé" },
        ]}
      />
    </div>
  ),
};

export const AvecProprietaires: Story = {
  render: () => (
    <TaskList
      title="Lecture seule — dossier clôturé"
      readOnly
      tasks={[
        { id: "1", label: "Compromis signé", done: true, owner: <Avatar><AvatarFallback>KB</AvatarFallback></Avatar> },
        { id: "2", label: "Crédit accordé", done: true, owner: <Avatar><AvatarFallback>SM</AvatarFallback></Avatar> },
        { id: "3", label: "Acte définitif", done: false, due: "2027-01-20", owner: <Avatar><AvatarFallback>—</AvatarFallback></Avatar> },
      ]}
    />
  ),
};
