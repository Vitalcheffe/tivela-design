# Thèmes — une base, six personnalités

## Comment ça marche

Chaque thème est un fichier JSON dans `tokens/themes/`. Le script `build-tokens.mjs` produit un bloc CSS :

```css
:root { --background: #FBF8F3; --accent: #B5471F; ... }          /* vitrine par défaut */
[data-theme="mre"] { --background: #F9FAFC; --accent: #2F4FB3; ... }
```

Les composants ne lisent que les variables sémantiques. Changer `data-theme` change la peau, pas le code.

## Anatomie d'un thème

```json
{
  "id": "mre",
  "label": "MRE",
  "description": "Marocains du monde : achat au pays, projets de vie, confiance et distance.",
  "background": "#F9FAFC",
  "card": "#FFFFFF",
  "accent": "#2F4FB3",
  "accentSoft": "#E8EDF9",
  "accent2": "#6D86D6",
  "chart": ["#2F4FB3", "#7C93DD", "#B9C6EC", "#8A7A69", "#B5471F"]
}
```

- `accent` : couleur d'action, de focus et de sélection.
- `accentSoft` : fond de sélection, badge, hover.
- `accent2` : deuxième couleur de graphique, plus claire.
- `chart` : 5 couleurs maximum, contrastées entre elles.
- `background` : papier légèrement teinté ; `card` : surface élevée.

## Créer un thème

1. Copier le thème le plus proche, renommer `id`.
2. Choisir l'accent en respectant AA sur `accent` et `accent-soft`.
3. Vérifier que 5 couleurs de graphique se distinguent à la fois en mode clair et en impression.
4. `npm run tokens:build` : le CSS est régénéré, les contrastes recalculés.
5. Ajouter l'id dans `TIVELA_THEMES` et dans la toolbar Storybook.
6. Ajouter une story « Galerie » pour vérifier la famille.

## Densité

La densité ne se met pas dans le thème : elle se règle par composant ou par page.

- **Confortable** (vitrine, MRE, Invest) : hauteurs 40–44 px, `p-5`, interlignes 1,65.
- **Compacte** (Pro, Studio) : hauteurs 32–36 px, `p-3`, tableaux `dense`, interlignes 1,4.

## Voix

Même grammaire, autre registre :

- **Vitrine** : raconte un lieu, une vie, un projet. Phrases complètes, vocabulaire sensoriel.
- **MRE** : rassure sur la distance, explique les démarches, tutoiement ou vouvoiement selon le marché.
- **Invest** : démontre, chiffre, compare. Sujet : le rendement, pas l'émotion.
- **Pro** : va droit au but, verbes d'action, pas de florie.
- **Studio** : instructions internes, précision, aucune poésie.

## Pièges

- **Deux accents sur un écran** : confusion. L'accent secondaire sert aux graphiques, pas aux boutons.
- **Un papier trop teinté** : le texte perd en contraste. Rester entre 95 % et 98 % de luminosité.
- **Un accent sombre sur fond sombre** : utiliser `accent-soft` et vérifier le contraste calculé.
- **Un thème sans story** : il cassera au premier changement de composant.
- **Oublier `color-scheme`** : les contrôles natifs restent clairs ; `tokens.css` le pose sur `:root`.

## Vérification

- Storybook, toolbar de thème : les six cartes de la Galerie restent lisibles.
- Chaque composant a ses 4 états testés dans au moins deux thèmes.
- Un produit doit être identifiable en 2 secondes (accent) et appartenir à la famille en 10 secondes (structure, typographie, données).
