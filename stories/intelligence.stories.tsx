import type { Meta, StoryObj } from "@storybook/react-vite";
import { Score, Kpi } from "../src/components/intelligence/score";
import { Alert } from "../src/components/intelligence/alert";
import { formatPercent } from "../src/lib/format";

const meta = {
  title: "Intelligence/Score & KPI",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const ScoreExplicable: Story = {
  render: () => (
    <Score
      value={72}
      label="Zone Gauthier — potentiel de valorisation"
      confidence="medium"
      factors={[
        { label: "Prix au m² sous la moyenne de la zone", contribution: 18, detail: "Le bien est négocié 9 % sous la médiane de la zone sur 24 mois." },
        { label: "Projets à proximité (TP)", contribution: 12, detail: "Deux stations de tramway livrées en 2027 à moins de 700 m." },
        { label: "Ancienneté du bien", contribution: -6, detail: "Construction de 1996 : charges de rénovation probables." },
        { label: "Volume de transactions", contribution: -4, detail: "Volume faible : peu d'historique pour confirmer la tendance." },
      ]}
    />
  ),
};

export const IndicateursVigilants: Story = {
  render: () => (
    <div className="flex w-[640px] flex-col gap-6">
      <div className="grid grid-cols-2 gap-6">
        <Kpi
          label="Tension locative · Gauthier"
          value={formatPercent(81, { decimals: 0 })}
          trend={3.2}
          trendLabel="12 mois"
        />
        <Kpi
          label="Délai de vente moyen"
          value="64 jours"
          trend={-8.1}
          trendLabel="12 mois"
          alertLevel="warning"
          alertLabel="Seuil attentif"
        />
      </div>
      <Alert tone="warning" title="Zone sous surveillance : Maârif">
        Le volume de transactions a baissé de 21 % sur deux trimestres. Les estimations de prix sur
        cette zone sont marquées « confiance moyenne ».
      </Alert>
      <Alert
        tone="danger"
        title="Écart de prix détecté"
        action={<span className="text-sm font-medium text-danger underline underline-offset-4">Voir le détail de la comparaison</span>}
      >
        Une annonce du quartier s'écarte de +38 % de la médiane confirmée. Possible erreur de saisie.
      </Alert>
    </div>
  ),
};
