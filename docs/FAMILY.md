# La famille Tivela

## L'idée en une phrase

Tous les produits Tivela partagent le même squelette — fondations, composants, conventions de données — et changent seulement de peau : l'accent, la densité, la voix. C'est ce qui donne la sensation « même maison, autre pièce », sans que deux produits se confondent.

## Le nom de la discipline

Ce que tu cherchais à nommer s'appelle un **design system** (système de design). Sa couche de base s'appelle les **fondations** (*foundations*) : couleurs, typographie, espacements, icônes. Ces décisions sont codées dans des **tokens** (design tokens). La bibliothèque de composants s'appelle un **UI kit**, distribué ici via une **registry** compatible shadcn, et documenté dans **Storybook**.

- **Design system** : l'ensemble (fondations + composants + règles + catalogue).
- **Fondations** : la base commune non négociable.
- **Tokens** : les variables qui portent les décisions (couleur, taille, durée).
- **Registry** : le mécanisme de distribution (un repo GitHub devient une bibliothèque installable).
- **Storybook** : le catalogue vivant où l'on voit et teste chaque composant, chaque état, chaque thème.

## Le socle ne se négocie pas

| Élément | Commun à Tivela | Variable par produit |
| --- | --- | --- |
| Typographie | Familles et échelle de base | Hiérarchie éditoriale |
| Espacements | Échelle commune | Densité des écrans |
| Boutons | Construction et interactions | Couleur d'accent |
| Cartes | Structure et comportement | Présentation métier |
| Graphiques | Lisibilité et conventions | Couleurs thématiques |
| Navigation | Cohérence et accessibilité | Organisation des rubriques |
| Animations | Principes et durées | Expressions particulières |
| Montants | Format MAD, arrondis | Décimales métier |
| Périodes | T1–T4, années, 12 mois | Libellés produits |
| Données | Réel vs estimé, manquants | Sources affichées |

## La règle 80/20

- **80 % commun** : composants, tokens, formats, motion, accessibilité, RTL, structure des pages.
- **20 % expression** : accent, densité, voix, modules métier, illustrations.

Si un produit a besoin de changer les 80 %, ce n'est pas un produit : c'est une erreur de design system. On corrige le socle, pas le produit.

## Ce qui change par produit

1. **Accent et accent doux** : terracotta pour la vitrine, Majorelle pour les MRE, vert profond pour Invest, acier pour Pro, encre pour Auth, violet pour Studio.
2. **Papier** : un fond très légèrement teinté, jamais blanc pur partout, jamais deux papiers opposés.
3. **Densité** : Pro et Studio sont plus compacts (tableaux denses, 32 px de hauteur), la vitrine et MRE sont plus aérées.
4. **Voix** : même grammaire, autre registre. La vitrine raconte, Invest démontre, Pro va droit au but.
5. **Navigation** : mêmes composants (Sidebar, Topbar, Breadcrumbs), autres rubriques.

## Ce qui ne change jamais

- Les familles typographiques et l'échelle de taille.
- Les composants livrés par la registry — on les étend, on ne les fork pas.
- Le format des montants en MAD (jamais de « k » pour un prix immobilier).
- La distinction entre données réelles et estimations.
- La valeur manquante affichée « — », jamais 0.
- La présentation des intervalles d'incertitude.
- Les durées et courbes de mouvement.
- Le support RTL et l'accessibilité clavier.
- Storybook comme unique catalogue de référence.

## Anti-patterns

- Forquer un composant « juste pour un produit » : on ajoute une variante ou un token.
- Inventer une couleur hors tokens : elle cassera le thème.
- Formater les montants localement : toujours `formatMAD`.
- Remplacer une valeur manquante par 0 : c'est un mensonge statistique.
- Masquer une estimation derrière un chiffre sûr : toujours `DataSourceNote`.
- Une nouvelle police : la famille perd sa voix.
- Un graphique sans période ni source : illisible et non comparable.

## Ajouter un produit à la famille

1. Créer `tokens/themes/<produit>.json` (id, label, accent, accentSoft, accent2, chart, background).
2. `npm run tokens:build` : le CSS des thèmes est régénéré, contrastes vérifiés.
3. Ajouter l'id dans `TIVELA_THEMES` (theme-provider) et dans le sélecteur Storybook.
4. Poservar `data-theme="<produit>"` sur `<html>` et envelopper l'app dans `ThemeProvider`.
5. Choisir la densité (confortable ou compacte) et la voix.
6. Vérifier les 4 états de chaque composant : chargement, vide, erreur, prêt.
7. Si un composant commun change : `npm run registry:build`, story, docs, typecheck.

## Le contrôle final

Ouvre trois produits côte à côte. Si l'on reconnaît la même maison — qualité, graphiques, interactions, typographie, attention au détail — sans que les accents se confondent, la famille fonctionne.
