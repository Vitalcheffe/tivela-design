import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { DataTable, type DataTableColumn } from "../src/components/data/data-table";
import { ConfidenceBadge } from "../src/components/data/confidence-badge";
import { formatMAD, formatSurface } from "../src/lib/format";

type Listing = {
  id: string;
  city: string;
  district: string;
  price: number;
  surface: number;
  confidence: "high" | "medium" | "low";
  period: string;
};

const listings: Listing[] = [
  { id: "TIV-1042", city: "Casablanca", district: "Maârif", price: 2_450_000, surface: 96, confidence: "high", period: "T4 2025" },
  { id: "TIV-1043", city: "Rabat", district: "Agdal", price: 3_100_000, surface: 120, confidence: "high", period: "T4 2025" },
  { id: "TIV-1044", city: "Marrakech", district: "Guéliz", price: 1_850_000, surface: 84, confidence: "medium", period: "T3 2025" },
  { id: "TIV-1045", city: "Tanger", district: "Malabata", price: 1_420_000, surface: 72, confidence: "medium", period: "T4 2025" },
  { id: "TIV-1046", city: "Agadir", district: "Founty", price: 1_150_000, surface: 68, confidence: "low", period: "T2 2025" },
];

const columns: DataTableColumn<Listing>[] = [
  { key: "id", header: "Réf.", sortable: true, width: "112px", className: "whitespace-nowrap tabular-nums" },
  { key: "city", header: "Ville", sortable: true, className: "whitespace-nowrap" },
  { key: "district", header: "Quartier", hideBelow: "md", className: "whitespace-nowrap" },
  {
    key: "price",
    header: "Prix",
    sortable: true,
    align: "right",
    render: (row) => <span className="tv-num font-medium">{formatMAD(row.price)}</span>,
  },
  {
    key: "surface",
    header: "Surface",
    sortable: true,
    align: "right",
    render: (row) => formatSurface(row.surface),
  },
  {
    key: "confidence",
    header: "Confiance",
    render: (row) => <ConfidenceBadge level={row.confidence} />,
  },
];

const meta = {
  title: "Données/DataTable",
  component: DataTable,
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj;

export function WithSelection() {
  const [selected, setSelected] = React.useState<Array<string | number>>(["TIV-1042"]);
  return (
    <div className="w-[880px]">
      <DataTable
        data={listings}
        columns={columns}
        rowKey={(row) => row.id}
        selectable
        selected={selected}
        onSelectionChange={setSelected}
        caption="Annonces immobilières"
      />
      <p className="mt-3 text-xs text-muted-foreground">{selected.length} ligne(s) sélectionnée(s).</p>
    </div>
  );
}

export const TriEtSelection: Story = { render: () => <WithSelection /> };

export const Chargement: Story = {
  render: () => (
    <div className="w-[880px]">
      <DataTable data={[]} columns={columns} rowKey={(row) => row.id} loading />
    </div>
  ),
};

export const Vide: Story = {
  render: () => (
    <div className="w-[880px]">
      <DataTable
        data={[]}
        columns={columns}
        rowKey={(row) => row.id}
        emptyTitle="Aucune annonce dans cette zone"
        emptyDescription="Élargissez la zone de recherche ou modifiez les filtres."
      />
    </div>
  ),
};
