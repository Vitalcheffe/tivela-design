# AGENTS — règles pour les agents Tivela

Ce document s'adresse aux agents (humains ou IA) qui construisent un produit Tivela. Il se lit avant la première ligne de code.

## 1. Le périmètre

Un agent = un produit = un repo = un sous-domaine. Ne touche ni au socle (`tivela-design`) ni à un autre produit. Si le socle doit changer, ouvre une PR dans `tivela-design` et continue avec la version publiée.

## 2. Toujours partir de la registry

```bash
npx shadcn@latest add tivela/button tivela/data-table tivela/theme
```

- Ne pas réécrire un composant existant.
- Ne pas copier-coller un composant d'un autre produit.
- Si un comportement manque : variante, prop ou token — jamais une fourche.

## 3. Les couleurs viennent des tokens

- Utiliser `bg-accent`, `text-muted-foreground`, `border-border`, etc.
- Interdit : `#hex`, `rgb()`, `oklch()` en dehors de `tokens/`.
- Un nouveau besoin de couleur = un nouveau token, pas une couleur locale.

## 4. Les formats viennent de `lib/format`

- `formatMAD`, `formatPercent`, `formatSurface`, `formatPeriod`, `formatInterval`, `MISSING`.
- Interdit : `toLocaleString` local, `Math.round(n / 1000) + "k"`, `value || 0`.

## 5. Honnêteté des données

- Une estimation est signalée : `DataSourceNote kind="estimated"` + pointillé + note.
- Une valeur manquante est « — », jamais 0.
- Un intervalle est affiché comme un intervalle, pas comme un point sûr.
- Une source est visible quand elle existe.

## 6. Thème et structure

- `<html data-theme="<produit>" dir="ltr|rtl">` côté serveur pour éviter le flash.
- `ThemeProvider` côté client, avec le même thème.
- Layout produit : `Sidebar` + `Topbar` + `Breadcrumbs` + `PageHeader`.
- La densité se règle au niveau page (`dense`) ; jamais en changeant les tokens.

## 7. Accessibilité et RTL

- Toute icône seule a un `aria-label`.
- Tout champ a un `Label` ou un `aria-label`.
- `aria-invalid`, `aria-busy`, `aria-sort` sont posés par les composants.
- Pas de `left/right` en CSS : `start/end`, `ms/me`, `ps/pe`.
- Tester `dir="rtl"` sur les écrans clés.

## 8. Mouvement

- Utiliser les classes `tv-animate-*` ou les tokens de durée.
- Jamais plus de 400 ms pour un feedback direct.
- Tout doit survivre à `prefers-reduced-motion`.

## 9. Ajouter ou modifier un composant du socle

1. Modifier le fichier dans `src/`.
2. Ajouter la story (variantes + 4 états + 2 thèmes).
3. Ajouter l'item dans `scripts/build-registry.mjs`.
4. `npm run tokens:build` (si tokens), `npm run registry:build`, `npm run typecheck`.
5. `npm run build-storybook` doit passer.
6. Mettre à jour `docs/COMPONENTS.md` et le changelog.

## 10. Definition of Done

- [ ] Typecheck et build Storybook passent.
- [ ] Story ajoutée ou mise à jour.
- [ ] Les 4 états sont visibles (prêt, chargement, vide, erreur).
- [ ] Aucune couleur en dur, aucun format local.
- [ ] Thème produit vérifié + un thème voisin.
- [ ] RTL vérifié sur un écran.
- [ ] Données réelles / estimées distinguées.
- [ ] Aucun `console.log`, aucun `TODO`, aucun placeholder.

## 11. Commits

- Convention : `feat(scope): …`, `fix(scope): …`, `docs: …`, `chore: …`.
- Un commit = une intention.
- Ne jamais committer de secret, de token, de clé ou d'identifiant.
