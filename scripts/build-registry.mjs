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

  /* --- Familles v2 : formulaires --- */
  {
    name: "field",
    type: U,
    title: "Field",
    description: "Champ complet : label, aide, erreur (shake) et effacement doux (dissolve).",
    files: ["src/components/forms/field.tsx"],
    registryDependencies: ["input", "label", "utils", "motion"],
  },
  {
    name: "date-field",
    type: U,
    title: "DateField",
    description: "Champ date natif habillé famille, valeur lisible en clair dessous.",
    files: ["src/components/forms/date-field.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["label", "format", "utils"],
  },
  {
    name: "upload",
    type: U,
    title: "UploadField",
    description: "Dépôt de fichiers : glisser-déposer, liste lisible, erreurs honnêtes.",
    files: ["src/components/forms/upload.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["format", "utils"],
  },

  /* --- Familles v2 : feedback --- */
  {
    name: "toast",
    type: U,
    title: "Toast",
    description: "Toast provider + useToast : entrée franche, sortie discrète, tons sémantiques.",
    files: ["src/components/feedback/toast.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "motion"],
  },
  {
    name: "confirm-dialog",
    type: U,
    title: "ConfirmDialog",
    description: "Confirmation explicite avant toute action destructive.",
    files: ["src/components/feedback/confirm-dialog.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["dialog", "button", "utils"],
  },
  {
    name: "error-state",
    type: U,
    title: "ErrorState",
    description: "Erreur avec shake : quelque chose a échoué, on le dit et on propose de réessayer.",
    files: ["src/components/feedback/error-state.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "utils", "motion"],
  },

  /* --- Familles v2 : géographie --- */
  {
    name: "zone-map",
    type: U,
    title: "ZoneMap",
    description: "Carte de zones SVG pure : choroplèthe, marqueurs, données manquantes hachurées, focusable.",
    files: ["src/components/geography/zone-map.tsx"],
    registryDependencies: ["format", "utils"],
  },

  /* --- Familles v2 : property --- */
  {
    name: "property-card",
    type: U,
    title: "PropertyCard",
    description: "Fiche de bien : photo, prix MAD, caractéristiques, estimation signalée.",
    files: ["src/components/property/property-card.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "data-source-note", "format", "utils"],
  },
  {
    name: "property-history",
    type: U,
    title: "PropertyHistory",
    description: "Historique d'un bien : transactions, annonces, estimations — chaque type se voit.",
    files: ["src/components/property/property-history.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "format", "utils"],
  },

  /* --- Familles v2 : intelligence --- */
  {
    name: "score",
    type: U,
    title: "Score & Kpi",
    description: "Score explicable (jauge + facteurs pondérés + confiance) et indicateur vigilant.",
    files: ["src/components/intelligence/score.tsx"],
    registryDependencies: ["confidence-badge", "format", "utils"],
  },
  {
    name: "alert",
    type: U,
    title: "Alert",
    description: "Alerte sémantique : ton, titre, explication, action — jamais une pub.",
    files: ["src/components/intelligence/alert.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "motion"],
  },

  /* --- Familles v2 : workflow --- */
  {
    name: "stepper",
    type: U,
    title: "Stepper",
    description: "Étapes d'un dossier : passé coché, présent accent, erreur danger + shake.",
    files: ["src/components/workflow/stepper.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "motion"],
  },
  {
    name: "task-list",
    type: U,
    title: "TaskList",
    description: "Checklist du dossier : validation animée, échéances, responsables.",
    files: ["src/components/workflow/task-list.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["check-button", "format", "utils"],
  },
  {
    name: "timeline",
    type: U,
    title: "Timeline",
    description: "Journal du dossier : qui, quand, quoi — sans trous ni fantômes.",
    files: ["src/components/workflow/timeline.tsx"],
    registryDependencies: ["format", "utils"],
  },

  /* --- Familles v2 : documents --- */
  {
    name: "report-preview",
    type: U,
    title: "ReportPreview",
    description: "Aperçu de rapport avant le PDF : titre, période, sections, statut.",
    files: ["src/components/documents/report-preview.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "badge", "format", "utils"],
  },
  {
    name: "summary-table",
    type: U,
    title: "SummaryTable",
    description: "Tableau de synthèse : alignements famille, honnêteté ligne par ligne.",
    files: ["src/components/documents/summary-table.tsx"],
    registryDependencies: ["data-source-note", "utils"],
  },

  /* --- Familles v2 : motion, les 20 gestes --- */
  {
    name: "motion",
    type: U,
    title: "Motion — les 20 gestes",
    description: "CSS des 20 gestes de la famille + composants : CountUp, TiltCard, TextSwap, ConfettiBurst, LikeButton, CheckButton, LearnMore, IconSwap, AvatarGroup, CardStack, GooeyMenu, TextReveal, ShimmerText.",
    files: ["src/components/motion/count-up.tsx", "src/components/motion/tilt-card.tsx", "src/components/motion/text-swap.tsx", "src/components/motion/confetti-burst.tsx", "src/components/motion/like-button.tsx", "src/components/motion/check-button.tsx", "src/components/motion/learn-more.tsx", "src/components/motion/icon-swap.tsx", "src/components/motion/avatar-group.tsx", "src/components/motion/card-stack.tsx", "src/components/motion/gooey-menu.tsx", "src/components/motion/text-reveal.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "theme"],
  },
  {
    name: "count-up",
    type: U,
    title: "CountUp",
    description: "Geste 2 · number pop-in — un nombre qui compte puis se pose.",
    files: ["src/components/motion/count-up.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "tilt-card",
    type: U,
    title: "TiltCard",
    description: "Geste 1 · 3D tilt — la carte suit le pointeur.",
    files: ["src/components/motion/tilt-card.tsx"],
    registryDependencies: ["utils"],
  },
  {
    name: "like-button",
    type: U,
    title: "LikeButton",
    description: "Geste 18 · like — cœur qui gonfle, couronne qui éclate, compte qui pop.",
    files: ["src/components/motion/like-button.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils", "motion"],
  },
  {
    name: "check-button",
    type: U,
    title: "CheckButton",
    description: "Gestes 7 & 20 · checkbox / success check — la coche se dessine.",
    files: ["src/components/motion/check-button.tsx"],
    registryDependencies: ["utils", "motion"],
  },
  {
    name: "learn-more",
    type: U,
    title: "LearnMore",
    description: "Geste 19 · learn more hover — flèche qui avance, soulignement qui grandit.",
    files: ["src/components/motion/learn-more.tsx"],
    dependencies: ["lucide-react"],
    registryDependencies: ["utils"],
  },
  {
    name: "text-reveal",
    type: U,
    title: "TextReveal & ShimmerText",
    description: "Gestes 13 & 14 · lignes qui montent, texte en attente qui scintille.",
    files: ["src/components/motion/text-reveal.tsx"],
    registryDependencies: ["utils"],
  },
];

function rewriteImports(content) {
  return content
    .replace(/from "\.\.\/\.\.\/lib\//g, 'from "@/lib/')
    .replace(/from "\.\.\/ui\//g, 'from "@/components/ui/')
    .replace(/from "\.\.\/data\//g, 'from "@/components/data/')
    .replace(/from "\.\.\/layout\//g, 'from "@/components/layout/')
    .replace(/from "\.\.\/charts\//g, 'from "@/components/charts/')
    .replace(/from "\.\.\/forms\//g, 'from "@/components/forms/')
    .replace(/from "\.\.\/feedback\//g, 'from "@/components/feedback/')
    .replace(/from "\.\.\/geography\//g, 'from "@/components/geography/')
    .replace(/from "\.\.\/property\//g, 'from "@/components/property/')
    .replace(/from "\.\.\/intelligence\//g, 'from "@/components/intelligence/')
    .replace(/from "\.\.\/workflow\//g, 'from "@/components/workflow/')
    .replace(/from "\.\.\/documents\//g, 'from "@/components/documents/')
    .replace(/from "\.\.\/motion\//g, 'from "@/components/motion/');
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
