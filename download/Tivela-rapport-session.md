# Tivela — rapport de session (2026-12-15)

## Ce qui a été fait et vérifié

### 1. Le site corporate tivela.ma — construit, buildé, vérifié, POUSSÉ (commit a8ad6de, signé)

- **13 routes** : accueil (promesse, chiffres sourcés 5 898 / 17 118 / 236 / 2 661, 5 produits),
  à-propos (mission + 6 principes), annuaire produits + 5 fiches détaillées (pour qui, parcours,
  limites honnêtes), méthode (6 piliers + peut/ne peut pas établir), services (8 réels),
  tarifs (2 tableaux SLA), exemples (structure DPA — zéro faux dossier client),
  publications (3 listées, contenus dits « en préparation »), contact (3 canaux réels,
  aucune coordonnée inventée), connexion (sélecteur 5 espaces → auth.tivela.ma).
- **SEO technique** : sitemap.xml (15 URLs), robots.txt, canonicals, Open Graph fr_MA,
  titles uniques, H1 uniques, sémantique HTML.
- **QA exécutée** : build 20/20 pages statiques · 14 routes HTTP 200 · prix vérifiés au
  centime dans le DOM rendu (690/1290/1990/5400 DH, 290/1900/4900 DH/mois) ·
  captures desktop prises (home, produits, tarifs).
- **10 docs de livraison** : SITE_MAP, ARCHITECTURE, CONTENT_INVENTORY,
  DESIGN_SYSTEM_INTEGRATION, SEO_STRATEGY, ACCESSIBILITY_REPORT, TEST_REPORT,
  KNOWN_LIMITATIONS, README + DEPLOY.md existant.

### 2. La recherche écosystème design system — 40+ projets évalués

3 subagents ont évalué à la source (licences vérifiées, maintenance datée, compat R19/N15).
Synthèse : voir Tivela-research-ecosysteme.md (ci-joint).

### 3. GPG restauré

Clé régénérée + uploadée (key_id 68E4C73CF5C4AA12) — les commits re-signés ;
les anciens commits restent vérifiés par l'ancienne clé publique restée au compte.

## Ce qui n'est PAS fini (dit honnêtement)

- **Le push des recherches vers tivela-design a échoué 2 fois** (merge/rebase cassés par
  l'historique du sandbox recyclé ; fichiers perdus au reset). La synthèse complète est
  SAUVÉE ICI (Tivela-research-ecosysteme.md) — à pousser dans tivela-design/research/ à la
  prochaine session (2 commandes : mkdir + git add/commit/push).
- **Vercel** : rien n'est déployé (conformément à la consigne : DNS et production restent
  à l'autorisation du propriétaire ; procédure dans DEPLOY.md du repo).
- **Publications** : les 3 articles sont listés mais leurs textes restent à écrire.
- **QA mobile/lecteur d'écran** : captures desktop prises ; revue mobile et NVDA à couvrir
  au déploiement.

## Comment continuer

Ouvre une nouvelle discussion et dis par exemple : « pousse les recherches design system
et déploie tivela.ma sur Vercel » — tout est dans ce rapport, le repo tivela.ma (a8ad6de)
et les fichiers download/.

## État réel des repos GitHub (vérifié via API)

| Repo | Visibilité | Dernier push |
| --- | --- | --- |
| tivela-auth | privé | 2026-12-14T23:52 |
| tivela-dakhla | privé | 2026-11-12T18:36 |
| tivela-design | public | 2026-12-14T23:50 |
| tivela-intelligence | privé | 2026-12-14T23:53 |
| tivela-invest | privé | 2026-12-15T00:39 |
| tivela-mre | privé | 2026-12-15T00:39 |
| tivela-museum | privé | 2026-12-08T10:17 |
