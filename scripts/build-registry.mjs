/**
 * Builds registry.json — a shadcn-compatible registry of the Tivela family.
 * Source files are copied verbatim; relative imports are rewritten to "@/" so
 * every product (Next.js + shadcn alias) consumes them without edits.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const U = "registry:ui";
const L = "registry:lib";
const T = "registry:theme";

const itemDefs = [
  {
    name: "utils",
    type: L,
    title: "Utils",
    description: "cn() — la fusion de classes partagée par tous les composants.",
    files: ["src/lib/utils.ts"],
    dependencies: ["clsx", "tailwind-merge"],
  },
  {
    name: "format",
    type: L,
    title: "Formatteurs métier",
    description: "MAD, m², pourcentages, périodes, intervalles et valeurs manquantes — une seule règle pour toute la famille.",
    files: ["src/lib/format.ts"],
  },
  {
    name: "use-chart-palette",
    type: L,
    title: "Palette graphique",
    description: "Lit --chart-1..5 du thème actif et se met à jour au changement de thème.",
    files: ["src/lib/use-chart-palette.ts"],
  },
  {
    name: "theme",
    type: T,
    title: "Thèmes Tivela",
    description: "Tokens CSS, base layer, recettes de mouvement et pont Tailwind v4.",
    files: ["styles/tokens.css", "styles/base.css", "styles/motion.css", "tailwind/theme.css"],
  },
  {
    name: "theme-provider",
    type: U,
    title: "ThemeProvider",
    description: "Applique data-theme et dir sur <html>, avec persistance optionnelle.",
    files: ["src/themes/theme-provider.tsx"],
  },
  {
    name: "button",
    type: U,
    title: "Button",
    description: "Bouton de la famille : 6 variantes, 5 tailles, état de chargement.",
    files: ["src/components/ui/button.tsx"],
    dependencies: ["@radix-ui/react-slot", "class-variance-authority", "lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "card",
    type: U,
    title: "Card",
    description: "Carte et ses zones header / content / footer.",
    files: ["src/components/ui/card.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "input",
    type: U,
    title: "Input & Textarea",
    description: "Champs de texte avec anneau de focus et état invalide.",
    files: ["src/components/ui/input.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "label",
    type: U,
    title: "Label",
    description: "Libellé de champ associé.",
    files: ["src/components/ui/label.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "badge",
    type: U,
    title: "Badge",
    description: "Badge et ses variantes sémantiques.",
    files: ["src/components/ui/badge.tsx"],
    dependencies: ["class-variance-authority"],
    registryDependencies: ["utils"],
  },
  {
    name: "skeleton",
    type: U,
    title: "Skeleton",
    description: "Placeholder de chargement.",
    files: ["src/components/ui/skeleton.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "separator",
    type: U,
    title: "Separator",
    description: "Séparateur horizontal ou vertical.",
    files: ["src/components/ui/separator.tsx"],
    dependencies: ["@radix-ui/react-separator"],
    registryDependencies: ["utils"],
  },
  {
    name: "progress",
    type: U,
    title: "Progress",
    description: "Barre de progression accessible.",
    files: ["src/components/ui/progress.tsx"],
    dependencies: ["@radix-ui/react-progress"],
    registryDependencies: ["utils"],
  },
  {
    name: "avatar",
    type: U,
    title: "Avatar",
    description: "Avatar avec fallback typographique.",
    files: ["src/components/ui/avatar.tsx"],
    dependencies: ["@radix-ui/react-avatar"],
    registryDependencies: ["utils"],
  },
  {
    name: "select",
    type: U,
    title: "Select",
    description: "Liste déroulante Radix stylée famille.",
    files: ["src/components/ui/select.tsx"],
    dependencies: ["@radix-ui/react-select", "lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "tabs",
    type: U,
    title: "Tabs",
    description: "Onglets segmentés, état actif sur carte.",
    files: ["src/components/ui/tabs.tsx"],
    dependencies: ["@radix-ui/react-tabs"],
    registryDependencies: ["utils"],
  },
  {
    name: "tooltip",
    type: U,
    title: "Tooltip",
    description: "Infobulle contrôlée, contraste garanti.",
    files: ["src/components/ui/tooltip.tsx"],
    dependencies: ["@radix-ui/react-tooltip"],
    registryDependencies: ["utils"],
  },
  {
    name: "dialog",
    type: U,
    title: "Dialog",
    description: "Fenêtre modale avec overlay et fermeture accessible.",
    files: ["src/components/ui/dialog.tsx"],
    dependencies: ["@radix-ui/react-dialog", "lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "dropdown-menu",
    type: U,
    title: "DropdownMenu",
    description: "Menu contextuel et items à case à cocher.",
    files: ["src/components/ui/dropdown-menu.tsx"],
    dependencies: ["@radix-ui/react-dropdown-menu", "lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "empty-state",
    type: U,
    title: "EmptyState",
    description: "État vide avec icône, message et action.",
    files: ["src/components/ui/empty-state.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "sidebar",
    type: U,
    title: "Sidebar",
    description: "Navigation latérale des produits, état actif sur accent doux.",
    files: ["src/components/layout/sidebar.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "topbar",
    type: U,
    title: "Topbar",
    description: "Barre supérieure sticky avec fil d'Ariane et actions.",
    files: ["src/components/layout/topbar.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "breadcrumbs",
    type: U,
    title: "Breadcrumbs",
    description: "Fil d'Ariane accessible.",
    files: ["src/components/layout/breadcrumbs.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "page-header",
    type: U,
    title: "PageHeader",
    description: "Titre éditorial, description et actions de page.",
    files: ["src/components/layout/page-header.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "stat",
    type: U,
    title: "Stat",
    description: "Indicateur avec delta, unité, note de source et état de chargement.",
    files: ["src/components/data/stat.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "format"],
  },
  {
    name: "confidence-badge",
    type: U,
    title: "ConfidenceBadge",
    description: "Niveau de confiance expliqué — jamais un chiffre sans contexte.",
    files: ["src/components/data/confidence-badge.tsx"],
    registryDependencies: ["utils", "format"],
  },
  {
    name: "interval",
    type: U,
    title: "Interval",
    description: "Intervalle d'incertitude formaté (bas – haut).",
    files: ["src/components/data/interval.tsx"],
    registryDependencies: ["utils", "format"],
  },
  {
    name: "data-source-note",
    type: U,
    title: "DataSourceNote",
    description: "Mention données réelles / estimation, période et source.",
    files: ["src/components/data/data-source-note.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "format"],
  },
  {
    name: "legend",
    type: U,
    title: "Legend",
    description: "Légende de graphique avec trait plein ou pointillé.",
    files: ["src/components/data/legend.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "period-control",
    type: U,
    title: "PeriodControl",
    description: "Sélecteur de période standardisé.",
    files: ["src/components/data/period-control.tsx"],
    registryDependencies: ["select", "utils"],
  },
  {
    name: "data-table",
    type: U,
    title: "DataTable",
    description: "Tableau de données : tri, pagination, sélection, état vide, chargement.",
    files: ["src/components/data/data-table.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "empty-state", "skeleton"],
  },
  {
    name: "chart-frame",
    type: U,
    title: "ChartFrame",
    description: "Cadre de graphique : titre, actions, légende, note, états.",
    files: ["src/components/charts/chart-frame.tsx"],
    registryDependencies: ["utils", "empty-state", "skeleton"],
  },
  {
    name: "line-chart",
    type: U,
    title: "LineChart",
    description: "Courbe avec palette du thème et infobulle famille.",
    files: ["src/components/charts/line-chart.tsx"],
    dependencies: ["recharts"],
    registryDependencies: ["utils", "format", "use-chart-palette"],
  },
  {
    name: "bar-chart",
    type: U,
    title: "BarChart",
    description: "Histogramme avec palette du thème et infobulle famille.",
    files: ["src/components/charts/bar-chart.tsx"],
    dependencies: ["recharts"],
    registryDependencies: ["line-chart", "utils", "format", "use-chart-palette"],
  },
];

function rewriteImports(content) {
  return content
    .replace(/from "\.\.\/\.\.\/lib\//g, 'from "@/lib/')
    .replace(/from "\.\.\/ui\//g, 'from "@/components/ui/')
    .replace(/from "\.\.\/data\//g, 'from "@/components/data/')
    .replace(/from "\.\.\/layout\//g, 'from "@/components/layout/');
}

const items = itemDefs.map((def) => ({
  name: def.name,
  type: def.type,
  title: def.title,
  description: def.description,
  dependencies: def.dependencies ?? [],
  registryDependencies: def.registryDependencies ?? [],
  files: def.files.map((file) => ({
    path: file.replace(/^src\//, ""),
    content: rewriteImports(fs.readFileSync(path.join(root, file), "utf8")),
  })),
}));

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "tivela",
  homepage: "https://tivela.ma",
  items,
};

fs.writeFileSync(path.join(root, "registry.json"), JSON.stringify(registry, null, 2));
console.log(`registry.json written — ${items.length} items.`);
