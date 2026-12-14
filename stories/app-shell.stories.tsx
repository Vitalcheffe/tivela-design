import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard, Map, Search, Settings } from "lucide-react";
import { Sidebar } from "../src/components/layout/sidebar";
import { Topbar } from "../src/components/layout/topbar";
import { Breadcrumbs } from "../src/components/layout/breadcrumbs";
import { PageHeader } from "../src/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card";
import { Button } from "../src/components/ui/button";

const meta = {
  title: "Navigation/AppShell",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const TableauDeBord: Story = {
  render: () => (
    <div className="flex min-h-screen" data-theme="mre">
      <Sidebar
        title="Tivela · MRE"
        items={[
          { label: "Tableau de bord", icon: <LayoutDashboard aria-hidden />, active: true, href: "#" },
          { label: "Recherche", icon: <Search aria-hidden />, href: "#" },
          { label: "Zones", icon: <Map aria-hidden />, href: "#" },
          { label: "Réglages", icon: <Settings aria-hidden />, href: "#" },
        ]}
        footer={
          <div className="flex items-center gap-2 px-2 py-1 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-success" aria-hidden />
            Connecté
          </div>
        }
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onMenuClick={() => {}}
          actions={
            <>
              <Button variant="ghost" size="sm">
                Aide
              </Button>
              <Button size="sm">Nouvelle recherche</Button>
            </>
          }
        >
          <Breadcrumbs
            items={[
              { label: "MRE", href: "#" },
              { label: "Projets", href: "#" },
              { label: "Appartement Casablanca" },
            ]}
          />
        </Topbar>
        <main className="flex-1 space-y-6 p-6">
          <PageHeader
            title="Appartement — Casablanca"
            description="Suivi de votre projet d'achat, estimation et démarches."
            actions={
              <>
                <Button variant="outline">Comparer</Button>
                <Button>Contacter un agent</Button>
              </>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Budget</CardTitle>
                <CardDescription>Enveloppe validée</CardDescription>
              </CardHeader>
              <CardContent className="tv-num text-2xl font-semibold">2 450 000 MAD</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Surface</CardTitle>
                <CardDescription>Surface habitable</CardDescription>
              </CardHeader>
              <CardContent className="tv-num text-2xl font-semibold">96 m²</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Confiance</CardTitle>
                <CardDescription>Qualité des données</CardDescription>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">Élevée</CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  ),
};
