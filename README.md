# @tivela/design

Le socle commun de la famille Tivela. Une seule base de design, six personnalités de produit.

## Ce que c'est

- **Fondations** : couleurs, typographie, espacements, rayons, ombres, mouvement — des tokens DTCG compilés en CSS.
- **Thèmes** : `vitrine`, `mre`, `invest`, `pro`, `auth`, `studio`. Mêmes composants, autre accent, autre papier, autre voix.
- **Composants — les 12 familles** : fondations, navigation, **formulaires**, tables de données, visualisation, **géographie** (ZoneMap SVG pur), **biens** (PropertyCard, PropertyHistory), **intelligence** (Score explicable, Kpi, Alert), **workflow** (Stepper, TaskList, Timeline), **feedback** (Toast, ConfirmDialog, ErrorState), **documents** (ReportPreview, SummaryTable), interaction — **57 items dans la registry** (v2).
- **Mouvement — les 20 gestes** : 3D tilt, number pop-in, text swap, confetti, gooey plus, icon swap, success check, avatar group, card stack, shake, dissolve, skeleton reveal, text reveal, shimmer text, organic shimmer, menu morph, toast open/close, like, learn more, checkbox check — tous livrés, tous coupés sous `prefers-reduced-motion`.
- **Conventions** : MAD, périodes, réel vs estimé, valeurs manquantes, incertitude — une seule règle pour tous les produits.
- **Distribution** : `registry.json` compatible shadcn, pour que chaque repo produit consomme les mêmes composants sans les forker.

## Démarrage

**Catalogue en ligne** : https://vitalcheffe.github.io/tivela-design/ — toutes les familles, tous les états, les 20 gestes.

```bash
npm install
npm run tokens:build     # tokens JSON -> styles/tokens.css
npm run registry:build   # src + styles -> registry.json
npm run storybook         # http://localhost:6006
npm run build-storybook   # catalogue statique dans dist-storybook
npm run typecheck
```

## Utiliser la registry dans un produit

Dans un repo Next.js avec l'alias `@/*` :

```bash
npx shadcn@latest add <url-de-registry.json>
# puis, composant par composant :
npx shadcn@latest add tivela/button tivela/data-table tivela/theme
```

Et dans le layout racine du produit :

```tsx
import { ThemeProvider } from "@/themes/theme-provider";
import "@tivela/design/styles/tokens.css";
import "@tivela/design/styles/base.css";
import "@tivela/design/styles/motion.css";

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-theme="mre" dir="ltr">
      <body>
        <ThemeProvider theme="mre">{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

## Structure

```
tokens/            Fondations JSON (DTCG) + 6 thèmes
scripts/           build-tokens.mjs, build-registry.mjs
                   + le kit QA du re-sourcing (python3, Playwright) :
                   qa_scanN.py (vitrine), qa_intel_scanN.py (produit
                   Intelligence), qa_products_scanN.py (4 filiales) —
                   le dernier cycle vivant fait foi (scan 22 : qa_scan22.py,
                   qa_intel_scan22.py, qa_products_scan22.py) ;
                   corp-qa.cjs, finalize-session.py
styles/            tokens.css (généré), base.css, motion.css, globals.css
tailwind/theme.css Pont Tailwind v4 -> tokens
src/components/    ui, layout, data, charts
src/lib/           utils, format, use-chart-palette
src/themes/        ThemeProvider
stories/           Storybook : la preuve visuelle de la famille
registry.json      Registry shadcn générée (à jour via npm run registry:build)
docs/              FAMILY, FOUNDATIONS, COMPONENTS, CHARTS, MOTION, THEMING, AGENTS
```

## La règle famille en une phrase

Les mêmes fondations, les mêmes composants et les mêmes conventions de données partout ; seuls l'accent, la densité et la voix changent par produit.

Lire [docs/FAMILY.md](docs/FAMILY.md) avant de construire une page Tivela. Les agents doivent aussi lire [docs/AGENTS.md](docs/AGENTS.md).

## Licence

MIT — voir [LICENSE](LICENSE).
