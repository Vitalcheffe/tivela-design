# Mouvement — une seule langue cinétique

Le mouvement fait partie des fondations. Tous les produits Tivela utilisent les mêmes durées, les mêmes courbes et les mêmes principes. Seule l'expression change.

## Principes

1. **Le mouvement explique, il ne décore pas.** Une transition montre un changement d'état ; si elle ne montre rien, elle disparaît.
2. **Rapide et discret.** 150–400 ms pour l'interface ; 650 ms maximum pour une entrée de page.
3. **Jamais au-dessus de 400 ms pour un feedback direct** : le clic doit être suivi d'un effet immédiat.
4. **Respecter `prefers-reduced-motion`** : tout est coupé ou réduit à un changement de fondu.
5. **Pas de mouvement sur le texte en lecture** : seuls les chiffres, statuts et surfaces bougent.

## Tokens

| Token | Valeur | Usage |
| --- | --- | --- |
| `--tv-duration-fast` | 150 ms | Survol, appui, état d'un bouton |
| `--tv-duration-base` | 250 ms | Ouverture de menu, changement d'onglet |
| `--tv-duration-slow` | 400 ms | Entrée de contenu, validation |
| `--tv-duration-slower` | 650 ms | Entrée de page, drawer |
| `--tv-ease-standard` | cubic-bezier(0.2, 0, 0, 1) | Mouvement neutre |
| `--tv-ease-emphasized` | cubic-bezier(0.3, 0, 0, 1) | Entrée qui attire l'œil |
| `--tv-ease-exit` | cubic-bezier(0.4, 0, 0, 1) | Sortie |

## Les 20 recettes

| # | Nom | Usage | Durée | Statut |
| --- | --- | --- | --- | --- |
| 1 | 3D tilt | Cartes de biens, hover profond | slow | **Livré** (`<TiltCard>`) |
| 2 | Number pop-in | Compteurs qui passent de 0 à la valeur | slow | **Livré** (`<CountUp>`) |
| 3 | Text state swaps | Changement de statut sans saut de ligne | base | **Livré** (`<TextSwap>`) |
| 4 | Confetti burst | Succès majeur (dossier validé) | slower | **Livré** (`<ConfettiBurst>`) |
| 5 | Gooey plus reveal | Ajout d'un élément dans une liste | slow | **Livré** (`<GooeyMenu>`) |
| 6 | Icon swap | Icône qui change de sens (œil, favori) | base | **Livré** (`<IconSwap>`) |
| 7 | Success check | Validation en deux temps (coche) | slow | **Livré** (`.tv-check`) |
| 8 | Avatar group hover | Révèle les membres d'un groupe | base | **Livré** (`<AvatarGroup>`) |
| 9 | Card stack hover | Empilement de cartes au survol | slow | **Livré** (`<CardStack>`) |
| 10 | Error state shake | Champ invalide | slow | **Livré** (`.tv-animate-shake`) |
| 11 | Input clear with dissolve | Effacer le contenu d'un champ | base | **Livré** (`<Field clearable>` + `.tv-dissolve`) |
| 12 | Skeleton loader and reveal | Chargement puis apparition | base/slow | **Livré** (Skeleton + fade-up) |
| 13 | Text reveal | Titre de page qui se dévoile | slow | **Livré** (`<TextReveal>`) |
| 14 | Shimmer text | Texte en cours de génération | 2,2 s | **Livré** (`.tv-shimmer-text` + `<ShimmerText>`) |
| 15 | Organic shimmer | Halo doux qui dérive (surface vivante) | 9 s | **Livré** (`.tv-organic`) |
| 16 | Dropdown menu morph | Menu qui se déploie depuis son déclencheur | base | **Livré** (`.tv-menu-morph`) |
| 17 | Toast open/close | Notification en bas d'écran | base | **Livré** (`<ToastProvider>` + `.tv-toast-in/out`) |
| 18 | Like button | Favori avec micro-rebond | slow | **Livré** (`<LikeButton>`) |
| 19 | Learn more hover | Lien qui révèle une flèche | fast | **Livré** (`<LearnMore>`) |
| 20 | Checkbox check | Case cochée avec dessin du trait | slow | **Livré** (`<CheckButton>` + `.tv-check`) |

## Recettes livrées dans `styles/motion.css`

```css
.tv-animate-fade-up    { animation: tv-fade-up var(--tv-duration-slow) var(--tv-ease-standard) both; }
.tv-animate-pop       { animation: tv-pop var(--tv-duration-base) var(--tv-ease-standard) both; }
.tv-animate-shake     { animation: tv-shake var(--tv-duration-slow) var(--tv-ease-standard) both; }
.tv-animate-raise    { animation: tv-raise var(--tv-duration-slower) var(--tv-ease-standard) both; }
.tv-shimmer          { /* surface de chargement */ }
.tv-shimmer-text     { /* texte en génération */ }
.tv-check path       { /* coche SVG dessinée */ }
```

## Exemples

### Nombre qui apparaît

```tsx
<span key={value} className="tv-animate-pop tv-num">{formatMAD(value)}</span>
```

### Champ invalide

```tsx
<Input aria-invalid={invalid} className={invalid ? "tv-animate-shake" : undefined} />
```

### Chargement d'un graphique

```tsx
<ChartFrame title="Prix moyen" loading>
  <Skeleton className="h-full w-full" />
</ChartFrame>
```

## Règles d'or

- Une seule animation à la fois par zone.
- Pas de rebond sur un formulaire professionnel : le mouvement reste tendu.
- Les chiffres apparaissent avec un léger pop, jamais avec un compteur long.
- Une erreur secoue une fois ; un succès coche une fois.
- Tout ce qui bouge doit pouvoir être coupé sans perte d'information.
