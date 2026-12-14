import type { Meta, StoryObj } from "@storybook/react-vite";
import { PropertyCard } from "../src/components/property/property-card";
import { PropertyHistory } from "../src/components/property/property-history";
import { Badge } from "../src/components/ui/badge";

const meta = {
  title: "Property/Fiche & historique",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const FicheDeBien: Story = {
  render: () => (
    <div className="w-[340px]">
      <PropertyCard
        title="Appartement 3 chambres — résidence fermée"
        location="Californie · Casablanca"
        price={1_480_000}
        surface={96}
        rooms={3}
        bathrooms={2}
        badge={<Badge>Score 82</Badge>}
        media={
          <div className="size-full" style={{ background: "linear-gradient(160deg, var(--accent-soft), var(--muted) 70%)" }} />
        }
        specs={[
          { label: "Étage", value: "3/6" },
          { label: "Ascenseur", value: "Oui" },
          { label: "Terrasse", value: "12 m²" },
          { label: "Parking", value: "1 place" },
        ]}
      />
    </div>
  ),
};

export const EstimationHonnete: Story = {
  render: () => (
    <div className="w-[340px]">
      <PropertyCard
        title="Riad à restaurer — médina"
        location="Ancienne médina · Marrakech"
        price={2_900_000}
        priceKind="estimated"
        surface={210}
        rooms={6}
        bathrooms={3}
      />
    </div>
  ),
};

export const Historique: Story = {
  render: () => (
    <div className="w-[420px]">
      <PropertyHistory
        events={[
          { id: "1", date: "2025-11-14", kind: "listing", label: "Mise en vente à 1 550 000 MAD", amount: 1_550_000, detail: "Annonce agence · 92 jours" },
          { id: "2", date: "2024-06-02", kind: "estimate", label: "Estimation Tivela révisée", amount: 1_610_000, amountKind: "estimated", detail: "Après 14 transactions comparables dans la zone" },
          { id: "3", date: "2023-09-19", kind: "transaction", label: "Vente constatée", amount: 1_395_000, detail: "Acte 2023-4471" },
          { id: "4", date: "2018-03-05", kind: "transaction", label: "Vente constatée", amount: 890_000, detail: "Acte 2018-1204" },
        ]}
      />
    </div>
  ),
};
