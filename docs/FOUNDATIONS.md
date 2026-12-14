# Fondations

Les fondations sont la partie de Tivela qui ne se négocie pas. Tout produit les hérite ; aucun produit ne les réécrit.

## 1. Pipeline des tokens

```
tokens/global.json          + tokens/themes/*.json
        │  npm run tokens:build
        ▼
styles/tokens.css           (généré, ne pas éditer à la main)
        │  @import
        ▼
styles/base.css             (couche de base : body, focus, titres)
styles/motion.css           (recettes de mouvement)
tailwind/theme.css          (pont Tailwind v4 : bg-accent, text-muted, rounded-lg…)
```

- Format inspiré DTCG (`$value`, `$type`), lisible par les outils du W3C Design Tokens Community Group.
- Le script de build calcule les contrastes : `accent-foreground` est choisi automatiquement entre blanc et encre pour rester accessible.
- Les tokens sémantiques (`--background`, `--accent`, `--border`…) sont redéfinis par `[data-theme="…"]`.

## 2. Couleur

### Neutres communs

Deux gammes chaudes, partagées par tous les thèmes :

- **Encre** (texte) : `ink-950` → `ink-50`, du presque-noir chaud au papier.
- **Sable** (surfaces) : `sand-900` → `sand-50`, du brun profond au papier clair.

### Accents par thème

| Thème | Accent | Doux | Usage |
| --- | --- | --- | --- |
| vitrine | `#B5471F` terracotta | `#F7E7DE` | Institutionnel, chaleur, découverte |
| mre | `#2F4FB3` Majorelle | `#E8EDF9` | Marocains du monde, confiance, distance |
| invest | `#1E6B4F` vert profond | `#E3F0EA` | Rendement, risque, analyse |
| pro | `#2F4E63` acier | `#E7EEF3` | Outils, volume, efficacité |
| auth | `#2B2620` encre | `#EFEAE3` | Connexion, neutre, sans distraction |
| studio | `#57458C` violet | `#ECE8F6` | Back-office, administration |

### Sémantique

`success`, `warning`, `danger`, `info` et leur variante douce sont identiques dans tous les thèmes. Un rouge reste un rouge, un vert reste un vert : le sens ne change pas avec la marque.

### Règles

- Un seul accent dominant par écran, un accent secondaire pour les graphiques.
- Jamais de noir pur `#000` ni de blanc pur `#FFF` en plein écran.
- Le texte principal utilise `foreground` ; le secondaire `muted-foreground`, jamais une opacité approximative.
- Les zones cliquables utilisent `accent-soft` au survol, pas un changement brutal de fond.

## 3. Typographie

| Rôle | Pile | Usage |
| --- | --- | --- |
| Texte | Inter, Noto Sans, Noto Sans Arabic, system-ui | Corps, UI, tableaux |
| Titre éditorial | Fraunces, Noto Serif, Noto Naskh Arabic, Georgia | Titres de page, chiffres héros |
| Code | JetBrains Mono, ui-monospace | Références, données techniques |

Échelle : `xs 12`, `sm 14`, `base 16`, `lg 18`, `xl 20`, `2xl 24`, `3xl 30`, `4xl 36`, `5xl 48` px.

- Les titres de page utilisent `.tv-display` (serif) : c'est la signature typographique de la famille.
- Les chiffres utilisent `.tv-num` (tabular-nums) pour s'aligner dans les tableaux et graphiques.
- Les libellés de champs et de statuts sont en `xs` ou `sm`, en moyen, jamais en gras.
- Une ligne ne dépasse pas `--tv-max-prose` (672 px) en lecture continue.

## 4. Espacements et grille

Échelle de 4 px : `1 = 4`, `2 = 8`, `3 = 12`, `4 = 16`, `5 = 20`, `6 = 24`, `8 = 32`, `10 = 40`, `12 = 48`.

- Gouttière de page : `--tv-gutter` (24 px).
- Largeur de contenu : `--tv-max-content` (1152 px).
- Lecture continue : `--tv-max-prose` (672 px).
- Densité : confortable par défaut (44 px de cible tactile) ; `dense` pour Pro/Studio (32–36 px).

## 5. Rayons et ombres

- `sm 6`, `md 8`, `lg 12`, `xl 16`, `2xl 20` px ; cartes en `xl`, boutons en `md/lg`.
- Ombres chaudes et discrètes (`shadow-xs` à `shadow-lg`), jamais noires.
- Une seule ombre par élévation : `xs` au repos, `md` au survol, `lg` pour les modales.

## 6. Icônes

- Lucide, trait de 1,5 px, taille 16 px dans la UI, 20 px en contextuel.
- Une icône n'est jamais le seul porteur d'information : libellé visible ou `aria-label`.
- Les icônes décoratives sont `aria-hidden`.

## 7. RTL et bilinguisme

- Toutes les propriétés directionnelles utilisent les versions logiques (`ms`, `me`, `ps`, `pe`, `start`, `end`).
- `dir="rtl"` sur `<html>` retourne toute la mise en page sans réécriture.
- Les piles typographiques incluent Noto Sans Arabic et Noto Naskh Arabic.
- Les montants restent en chiffres occidentaux (`14 690 MAD`) ; les dates en français ou en arabe selon la locale.

## 8. Accessibilité

- Contraste AA minimum pour le texte, AAA pour les corps de lecture.
- Focus visible : anneau 2 px `--ring`, décalé de 2 px.
- Toute action clavier : la cible fait au moins 24 px, idéalement 44 px.
- `prefers-reduced-motion` coupe toutes les animations (géré dans `base.css` et `motion.css`).
- Chaque graphique a un équivalent textuel : légende, note, tableau accessible.

## 9. Ajouter un token

1. Modifier `tokens/global.json` (ou le thème).
2. `npm run tokens:build`.
3. Mettre à jour `tailwind/theme.css` si le token doit devenir une utilitaire.
4. Documenter dans ce fichier et dans Storybook.
