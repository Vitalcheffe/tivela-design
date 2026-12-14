# Composants — le catalogue de la famille

Chaque composant a un nom de registry, une story et des règles d'usage. Statuts : **stable** (utilisable en production), **bêta** (API susceptible de bouger), **à venir** (spécifié, non livré).

## Vue par famille

| Famille | Composants communs | Statut |
| --- | --- | --- |
| **Fondations** | Button, Card, Input, Textarea, Label, Badge, Skeleton, Separator, Progress, Avatar | Stable |
| **Navigation** | Sidebar, Topbar, Breadcrumbs, PageHeader, Tabs, Select, DropdownMenu | Stable |
| **Formulaires** | Input, Textarea, Label, Select, état invalide, focus | Stable — date picker, upload, validation à venir |
| **Tables de données** | DataTable : tri, pagination, sélection, état vide, chargement, densité | Stable |
| **Visualisation** | ChartFrame, LineChart, BarChart, Legend, PeriodControl, Interval, ConfidenceBadge, DataSourceNote | Stable |
| **Géographie** | Carte, zones, parcelles, marqueurs, couches | À venir |
| **Bien immobilier** | Fiche de bien, photos, caractéristiques, historique | À venir (modèle de données à stabiliser) |
| **Intelligence** | Score explicable, alertes, niveaux de confiance | ConfidenceBadge livré ; score et alertes à venir |
| **Workflow** | Étapes, dossiers, tâches, validation, historique | À venir |
| **Feedback** | EmptyState, Skeleton, états d'erreur ; Toast et bannières | EmptyState stable, Toast à venir |
| **Documents** | Rapports, aperçus PDF, tableaux de synthèse | À venir |
| **Interaction** | Tooltip, Dialog, menus contextuels, raccourcis | Tooltip et Dialog stables ; raccourcis à venir |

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
// ou via la registry :
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data/data-table";
```

## Ajouter un composant

1. Créer le fichier dans la bonne famille (`ui`, `layout`, `data`, `charts`).
2. Utiliser `cn()` et uniquement des classes tokens.
3. Ajouter l'export dans `src/index.ts`.
4. Écrire la story : variantes + 4 états + thèmes.
5. Ajouter l'item dans `scripts/build-registry.mjs` avec ses dépendances.
6. `npm run registry:build && npm run typecheck`.
7. Documenter dans ce catalogue (statut + règles).
