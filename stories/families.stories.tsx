import type { Meta, StoryObj } from "@storybook/react-vite";
import { TIVELA_THEMES } from "../src/themes/theme-provider";
import { Button } from "../src/components/ui/button";
import { Badge } from "../src/components/ui/badge";
import { Card, CardContent } from "../src/components/ui/card";

const labels: Record<(typeof TIVELA_THEMES)[number], string> = {
  vitrine: "Vitrine",
  mre: "MRE",
  invest: "Invest",
  pro: "Pro",
  auth: "Auth",
  studio: "Studio",
};

const meta = {
  title: "Famille/Familles",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Galerie: Story = {
  render: () => (
    <div className="space-y-6 p-8">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Tivela Design System
        </p>
        <h1 className="tv-display mt-1 text-4xl">Une famille, six personnalités</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Mêmes fondations, mêmes composants, mêmes conventions de données. Seuls l'accent, la densité et
          la voix changent. Voici la preuve visuelle : chaque carte ci-dessous est thémée par data-theme.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TIVELA_THEMES.map((theme) => (
          <div key={theme} data-theme={theme} className="rounded-xl border border-border bg-background p-5 shadow-xs">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{labels[theme]}</p>
            <h2 className="tv-display mt-1 text-2xl text-foreground">Titre {labels[theme]}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Même squelette, autre personnalité : l'accent et le papier changent, la famille reste
              reconnaissable.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button size="sm" variant="primary">
                Action
              </Button>
              <Badge variant="default">Badge</Badge>
              <span className="ml-auto tv-num text-xs text-muted-foreground">14 690 MAD/m²</span>
            </div>
          </div>
        ))}
      </div>
      <Card>
        <CardContent className="pt-5">
          <p className="text-xs text-muted-foreground">
            Le même composant Button est rendu six fois. Il lit uniquement les variables CSS du thème : aucune
            variante par produit, aucune fourche de code.
          </p>
        </CardContent>
      </Card>
    </div>
  ),
};
