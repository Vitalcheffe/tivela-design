import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/ui/button";

const meta = {
  title: "Fondations/Button",
  component: Button,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Tailles: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Réglages">
        ⚙
      </Button>
    </div>
  ),
};

export const Chargement: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Enregistrement…</Button>
      <Button variant="outline" disabled>
        Indisponible
      </Button>
    </div>
  ),
};
