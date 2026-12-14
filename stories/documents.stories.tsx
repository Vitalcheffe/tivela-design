import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReportPreview } from "../src/components/documents/report-preview";
import { SummaryTable } from "../src/components/documents/summary-table";
import { formatMAD, formatPercent } from "../src/lib/format";

const meta = {
  title: "Documents/Rapport & synthèse",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const ApercuRapport: Story = {
  render: () => (
    <ReportPreview
      title="La note — trimestriel immobilier Casablanca"
      period={{ year: 2026, quarter: 4 }}
      status="Publié"
      pages={14}
      onDownload={() => {}}
      sections={[
        { title: "Lecture du trimestre", lines: "Les prix casablancais marquent une pause : +0,8 % sur trois mois, après deux années d'accélération." },
        { title: "Zones sous surveillance", lines: "Californie et Gauthier ralentissent ; Maârif et Bourgogne tendent leurs loyers." },
        { title: "Méthode", lines: "17 118 observations croisées, trimestres pondérés, estimations signalées." },
      ]}
    />
  ),
};

export const SyntheseDunBien: Story = {
  render: () => (
    <div className="w-[440px]">
      <SummaryTable
        title="Synthèse — appartement Californie"
        rows={[
          { label: "Prix affiché", value: formatMAD(1_480_000), kind: "real" },
          { label: "Estimation Tivela", value: formatMAD(1_390_000), kind: "estimated", note: "Intervalle 1,32 M – 1,47 M MAD" },
          { label: "Prix au m²", value: "15 400 MAD", kind: "real" },
          { label: "Loyer potentiel mensuel", value: formatMAD(8_200), kind: "estimated" },
          { label: "Rentabilité brute", value: formatPercent(6.7), kind: "estimated" },
          { label: "Dernière transaction", value: formatMAD(1_220_000), kind: "real", note: "Juin 2022 · acte 2022-3391" },
        ]}
        footer={<span className="text-xs text-muted-foreground">Sources : ANRPI, annonces croisées 2026-T4 · estimations modèle Tivela v3</span>}
      />
    </div>
  ),
};
