import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../src/components/ui/card";
import { Button } from "../src/components/ui/button";
import { Badge } from "../src/components/ui/badge";

const meta = {
  title: "Fondations/Card",
  component: Card,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fiche: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Villa — Palmier, Casablanca</CardTitle>
          <Badge variant="success">Vérifié</Badge>
        </div>
        <CardDescription>4 chambres · 280 m² · jardin 120 m²</CardDescription>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Prix affiché</p>
          <p className="tv-num text-2xl font-semibold">4 850 000 MAD</p>
        </div>
        <p className="text-right text-xs text-muted-foreground">
          Soit 17 321 MAD/m²
          <br />
          T4 2025
        </p>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-xs text-muted-foreground">Réf. TIV-1042</span>
        <Button size="sm">Contacter</Button>
      </CardFooter>
    </Card>
  ),
};
