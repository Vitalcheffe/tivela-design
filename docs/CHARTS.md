# Données et graphiques — la grammaire commune

Un graphique Tivela se lit de la même façon sur la vitrine, dans l'espace MRE, dans Invest ou dans Studio. Ces règles sont la colonne vertébrale de la confiance.

## 1. Montants

```ts
import { formatMAD, formatPricePerM2 } from "@tivela/design";

formatMAD(14_690);            // "14 690 MAD"
formatMAD(1_240_000_000, { compact: true }); // "1,24 M MAD"
formatPricePerM2(14_690);    // "14 690 MAD/m²"
```

- Toujours `Intl.NumberFormat("fr-MA")` : espace insécable comme séparateur de milliers.
- Pas de décimales sur un prix affiché ; décimales autorisées sur un prix au m² calculé (2 max).
- Jamais « k » pour un prix : on reste en milliers untilément « M » à partir d'un million.
- Les montants sont `tabular-nums` pour s'aligner.

## 2. Périodes

```ts
formatPeriod({ year: 2025, quarter: 4 }); // "T4 2025"
formatPeriod({ year: 2025, month: 11 });   // "novembre 2025"
formatPeriod({ year: 2025 });              // "2025"
```

- Quatre formats seulement : trimestre, mois, année, « 12 derniers mois » (libellé).
- Une période est toujours affichée avec le graphique : titre, infobulle ou note.
- Les comparaisons utilisent la même longueur de période.

## 3. Données réelles et estimations

```tsx
<DataSourceNote kind="real" period="T4 2025" source="ANSA et déclarations" />
<DataSourceNote kind="estimated" period="T4 2025" source="Modèle Tivela" />
```

- Une estimation **n'est jamais** présentée comme une donnée réelle.
- Dans un graphique, une estimation est en pointillé + légende « Estimation » + note.
- Une fiche de prix affiche la source quand elle existe.

## 4. Valeurs manquantes

```ts
formatMAD(null); // "—"
```

- La valeur manquante est un « — » (em dash), jamais 0, jamais « N/A », jamais un vide qui ressemble à un bug.
- `null` signifie « non disponible » ; 0 signifie « zéro ». Ne jamais confondre.
- Un graphique avec une valeur manquante coupe la ligne (`connectNulls={false}`), il ne l'invente pas.

## 5. Incertitude

```tsx
<Interval low={1_200_000} high={1_450_000} />
// "1 200 000 MAD – 1 450 000 MAD"
```

- Un intervalle se lit « entre X et Y », pas « X ± Y ».
- Dans un graphique, une bande d'incertitude est possible ; le texte reste la référence.
- Toujours indiquer la méthode dans la note (modèle, marge, période).

## 6. Infobulles

Une infobulle contient, dans cet ordre :

1. La période (ex. « T4 2025 »).
2. La ou les séries, avec leur point de couleur et leur nom.
3. La valeur formatée (`formatMAD`, `formatPercent`…).
4. Si pertinent, la source ou la nature (réel / estimé).

Règles : fond carte, ombre `md`, texte `xs`, pas de bordure colorée, alignement des valeurs à droite.

## 7. Navigation synthèse → détail

- Une vue de synthèse montre 1 à 3 indicateurs et un graphique.
- Un clic ouvre un panneau de détail avec la période, la source, la méthode et le tableau sous-jacent.
- Le retour à la synthèse conserve la période et les filtres.

## 8. Palette et lisibilité

- Maximum 5 séries par graphique ; au-delà, agréger ou filtrer.
- Palette du thème : `--chart-1..5`. La première série prend `--chart-1`, jamais une couleur libre.
- Les fonds alternés et les grilles sont en `--border`, très discrets.
- Les axes utilisent `--muted-foreground`, taille 11 px, sans ligne d'axe.
- Les animations de graphique sont coupées par `prefers-reduced-motion`.

## 9. Accessibilité

- Un graphique a un titre (`ChartFrame`), une légende et une note.
- Un tableau accessible est proposé pour les données clés.
- Les couleurs ne portent pas seules le sens : libellés, pointillés, icônes.

## 10. Exemple complet

```tsx
<ChartFrame
  title="Prix moyen au m² — Casablanca"
  subtitle="Appartements, toutes surfaces"
  actions={<PeriodControl options={periods} value="12m" onValueChange={setPeriod} />}
  legend={
    <Legend
      items={[
        { label: "Prix constaté", color: "var(--accent)" },
        { label: "Estimation", color: "var(--accent-2)", dashed: true },
      ]}
    />
  }
  note={<DataSourceNote kind="real" period="T4 2025" source="ANSA et déclarations" />}
>
  <TivelaLineChart
    data={data}
    xKey="period"
    series={[
      { key: "prix", label: "Prix moyen" },
      { key: "estimation", label: "Estimation", dashed: true },
    ]}
  />
</ChartFrame>
```
