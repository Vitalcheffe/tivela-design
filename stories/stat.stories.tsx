import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stat } from "../src/components/data/stat";
import { formatMAD, formatPercent } from "../src/lib/format";

const meta = {
  title: "Données/Stat",
  component: Stat,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj;

export const Indicateurs: Story = {
  render: () => (
    <div className="grid w-[720px] grid-cols-1 gap-6 sm:grid-cols-3">
      <Stat
        label="Prix moyen · Casablanca"
        value={formatMAD(14_500)}
        unit="/m²"
        delta={{ value: 2.4, label: "sur 12 mois" }}
        footnote="Données réelles · T4 2025"
      />
      <Stat
        label="Volume de transactions"
        value={formatMAD(1_240_000_000, { compact: true })}
        delta={{ value: -3.1, label: "sur 12 mois" }}
        footnote="Estimation · T4 2025"
      />
      <Stat label="Tension du marché" value={formatPercent(78, { decimals: 0 })} loading />
    </div>
  ),
};
