# Composants — le catalogue de la famille

Chaque composant a un nom de registry, une story et des règles d'usage. Statuts : **stable** (utilisable en production), **bêta** (API susceptible de bouger), **à venir** (spécifié, non livré).

## Vue par famille

| Famille | Composants communs | Statut |
| --- | --- | --- |
| **Fondations** | Button, Card, Input, Textarea, Label, Badge, Skeleton, Separator, Progress, Avatar | Stable |
| **Navigation** | Sidebar, Topbar, Breadcrumbs, PageHeader, Tabs, Select, DropdownMenu | Stable |
| **Formulaires** | Field (label + aide + erreur + dissolve), DateField, UploadField, Select | Stable (v2) |
| **Tables de données** | DataTable : tri, pagination, sélection, état vide, chargement, densité | Stable |
| **Visualisation** | ChartFrame, LineChart, BarChart, Legend, PeriodControl, Interval, ConfidenceBadge, DataSourceNote | Stable |
| **Géographie** | ZoneMap (SVG pur) : choroplèthe, marqueurs, couches, données manquantes hachurées | Stable (v2) |
| **Bien immobilier** | PropertyCard (fiche, photo, MAD, caractéristiques), PropertyHistory (transactions / annonces / estimations) | Stable (v2) |
| **Intelligence** | Score (jauge + facteurs pondérés + confiance), Kpi (indicateur vigilant), Alert, ConfidenceBadge | Stable (v2) |
| **Workflow** | Stepper (étapes), TaskList (tâches & validation), Timeline (historique) | Stable (v2) |
| **Feedback** | Toast (+ useToast), ConfirmDialog, ErrorState, EmptyState, Skeleton | Stable (v2) |
| **Documents** | ReportPreview (aperçu avant PDF), SummaryTable (synthèse alignée) | Stable (v2) |
| **Interaction** | Tooltip, Dialog, menus contextuels + les 20 gestes (voir MOTION.md) | Stable (v2) |

## Règles d'usage

- **Un composant, un rôle.** Ne pas détourner un Badge pour un statut de données : `ConfidenceBadge` existe.
- **Les 4 états sont obligatoires** : prêt, chargement, vide, erreur. Si une story manque d'un état, le composant n'est pas fini.
- **Densité par produit, pas par composant.** `dense` est une prop des composants de données ; la densité globale se règle dans la page.
- **Les couleurs viennent des tokens.** Un composant ne contient jamais une couleur en dur ; les graphiques lisent `--chart-1..5`.
- **Les formats viennent de `lib/format`.** Un composant de données ne formate jamais localement.
- **Accessibilité par défaut** : `aria-sort`, `aria-busy`, `aria-invalid`, `aria-label` sur les icônes seules, `role="status"` pour les états vides.

## Exemples d'import

```tsx
import { Button, Card, DataTable, ConfidenceBadge, formatMAD, Interval } from "@tivela/design";
import { Score, Kpi, Alert } from "@tivela/design";        // intelligence
import { PropertyCard, PropertyHistory } from "@tivela/design"; // biens
import { ZoneMap } from "@tivela/design";                  // géographie
import { Stepper, TaskList, Timeline } from "@tivela/design"; // workflow
import { ReportPreview, SummaryTable } from "@tivela/design"; // documents
import { ToastProvider, useToast } from "@tivela/design";   // feedback
// ou via la registry :
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data/data-table";
```

## Ajouter un composant

1. Créer le fichier dans la bonne famille (`ui`, `layout`, `data`, `charts`, `forms`, `feedback`, `geography`, `property`, `intelligence`, `workflow`, `documents`, `motion`).
2. Utiliser `cn()` et uniquement des classes tokens.
3. Ajouter l'export dans `src/index.ts`.
4. Écrire la story : variantes + 4 états + thèmes.
5. Ajouter l'item dans `scripts/build-registry.mjs` avec ses dépendances (et le chemin `from "../<famille>/…"` dans `rewriteImports` si nouvelle famille).
6. `npm run registry:build && npm run typecheck`.
7. Documenter dans ce catalogue (statut + règles).
