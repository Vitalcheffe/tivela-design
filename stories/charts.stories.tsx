import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChartFrame } from "../src/components/charts/chart-frame";
import { TivelaLineChart } from "../src/components/charts/line-chart";
import { TivelaBarChart } from "../src/components/charts/bar-chart";
import { Legend } from "../src/components/data/legend";
import { DataSourceNote } from "../src/components/data/data-source-note";
import { PeriodControl } from "../src/components/data/period-control";
import { formatMAD } from "../src/lib/format";

const periods = [
  { value: "12m", label: "12 derniers mois" },
  { value: "2025", label: "Année 2025" },
  { value: "t4", label: "T4 2025" },
];

const priceData = [
  { period: "T1 2024", prix: 13_800, estimation: 13_650 },
  { period: "T2 2024", prix: 14_050, estimation: 13_900 },
  { period: "T3 2024", prix: 14_100, estimation: 14_020 },
  { period: "T4 2024", prix: 14_250, estimation: 14_180 },
  { period: "T1 2025", prix: 14_320, estimation: 14_300 },
  { period: "T2 2025", prix: 14_480, estimation: 14_390 },
  { period: "T3 2025", prix: 14_560, estimation: 14_470 },
  { period: "T4 2025", prix: 14_690, estimation: 14_560 },
];

const volumeData = [
  { city: "Casablanca", volume: 4_820 },
  { city: "Rabat", volume: 2_140 },
  { city: "Marrakech", volume: 1_760 },
  { city: "Tanger", volume: 1_310 },
  { city: "Agadir", volume: 1_090 },
];

const meta = {
  title: "Données/Charts",
  component: ChartFrame,
} satisfies Meta<typeof ChartFrame>;

export default meta;
type Story = StoryObj;

export const EvolutionPrix: Story = {
  render: () => (
    <div className="w-[760px]">
      <ChartFrame
        title="Prix moyen au m² — Casablanca"
        subtitle="Appartements, toutes surfaces"
        actions={<PeriodControl options={periods} value="12m" onValueChange={() => {}} />}
        legend={
          <Legend
            items={[
              { label: "Prix moyen constaté", color: "var(--accent)" },
              { label: "Estimation", color: "var(--accent-2)", dashed: true },
            ]}
          />
        }
        note={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DataSourceNote kind="real" period="T4 2025" source="ANSA et déclarations" />
            <span className="text-xs">Série en pointillé : modèle Tivela, intervalle ±3,2 %.</span>
          </div>
        }
      >
        <TivelaLineChart
          data={priceData}
          xKey="period"
          series={[
            { key: "prix", label: "Prix moyen" },
            { key: "estimation", label: "Estimation", dashed: true },
          ]}
          valueFormatter={(value) => formatMAD(value)}
        />
      </ChartFrame>
    </div>
  ),
};

export const VolumesParVille: Story = {
  render: () => (
    <div className="w-[760px]">
      <ChartFrame
        title="Transactions par ville"
        subtitle="Volume sur 12 mois"
        note={<DataSourceNote kind="estimated" period="T4 2025" source="Modèle Tivela" />}
      >
        <TivelaBarChart data={volumeData} xKey="city" series={[{ key: "volume", label: "Transactions" }]} />
      </ChartFrame>
    </div>
  ),
};

export const Chargement: Story = {
  render: () => (
    <div className="w-[760px]">
      <ChartFrame title="Prix moyen au m² — Casablanca" loading />
    </div>
  ),
};
