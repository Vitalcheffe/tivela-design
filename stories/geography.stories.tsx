import type { Meta, StoryObj } from "@storybook/react-vite";
import { ZoneMap, type MapZone } from "../src/components/geography/zone-map";
import { formatNumber } from "../src/lib/format";

/* Silhouettes volontairement stylisées : la donnée compte plus que le géodétique. */
const ZONES: MapZone[] = [
  { id: "anfa", label: "Anfa", value: 18_200, polygon: [[8, 12], [34, 8], [38, 30], [14, 36]] },
  { id: "californie", label: "Californie", value: 12_400, polygon: [[14, 36], [38, 30], [42, 55], [10, 60]] },
  { id: "maarif", label: "Maârif", value: 9_800, polygon: [[8, 12], [14, 36], [10, 60], [2, 40]] },
  { id: "bdi", label: "Bd d'Anfa", value: 21_500, polygon: [[38, 30], [62, 26], [66, 44], [42, 55]] },
  { id: "sidi", label: "Sidi Bousseta", value: null, polygon: [[42, 55], [66, 44], [70, 66], [46, 74]] },
  { id: "aindiab", label: "Aïn Diab", value: 15_300, polygon: [[62, 26], [86, 34], [82, 58], [66, 44]] },
  { id: "bourgogne", label: "Bourgogne", value: 11_100, polygon: [[70, 66], [82, 58], [88, 80], [74, 88]] },
];

const meta = {
  title: "Géographie/ZoneMap",
  component: ZoneMap,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ZoneMap>;

export default meta;
type Story = StoryObj;

export const PrixCasablanca: Story = {
  render: () => (
    <div className="w-[560px]">
      <ZoneMap
        caption="Prix moyen au m² — Casablanca, littoral"
        zones={ZONES}
        markers={[
          { id: "m1", label: "Tivela HQ", x: 50, y: 18 },
        ]}
        format={(value) => formatNumber(value)}
        unit="MAD/m²"
      />
    </div>
  ),
};
