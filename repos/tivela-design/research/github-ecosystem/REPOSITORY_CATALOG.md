# Tivela Design System — Catalogue GitHub écosystème (2026-12-15)

> Évaluation réelle de 40+ projets open-source (licences vérifiées à la source,
> compat React 19 / Next.js 15, maintenance vérifiée). Synthèse des 4 domaines.

## Décisions par domaine

| Domaine | ADOPTER | PROTOTYPER | ÉTUDIER | REJETER |
| --- | --- | --- | --- | --- |
| **Motion & animation** | motion (framer) v15 + Lenis v1.3 | auto-animate | react-spring, R3F, OGL | GSAP (licence propriétaire non-OSI, IP Webflow), Theatre.js (dev privé, figé depuis mai 2024), lottie-web (passif) |
| **Dataviz** | Recharts 3.11 (déjà en dépendance) + TanStack Table v9 + Virtual 3.15 | Apache ECharts (heatmap 236 zones), uPlot (séries longues) | D3 modules (scale/array/shape), visx, Observable Plot | nivo (19 mois sans release), AG Grid (enterprise ~999$/dev/app) |
| **Géospatial** | MapLibre GL v6.22 (BSD-3) + PMTiles (BSD-3, zéro clé/zéro coût) + Turf (paquets scoped) | deck.gl (MIT, >500k points GPU) | Kepler.gl (alpha) | Leaflet (raster/DOM, 2.0-beta), OpenLayers (doublon plus lourd), Mapbox (token + licence restrictive) |
| **Composants avancés** | Radix UI 1.x (base actuelle du registry) + cmdk + sonner + Embla (wrapper) | Tiptap core MIT (rapports DPA), dnd-kit 0.5 | Base UI (successeur Radix, plan de bascule), Lexical (plan B), XYFlow, React Aria hooks | Mantine (design non neutre), vaul (« unmaintained » officiellement → coder le drawer maison sur Radix Dialog) |

## Architecture de capacités recommandée (CAPABILITY_ARCHITECTURE)

1. **Primitives** : Radix UI 1.x — la base shadcn du registry Tivela (57 items) ; Base UI documenté comme plan de succession (critères : canal shadcn/Base UI stable + ralentissement Radix).
2. **Copy-paste dans le registry** : cmdk (palette ⌘K), sonner (toasts), drawer maison sur Radix Dialog (vaul abandonné), Embla en wrapper galeries.
3. **Motion** : motion avec `<MotionConfig reducedMotion="user">` OBLIGATOIRE (défaut = "never", piège vérifié) + Lenis (respectReducedMotion par défaut) ; les 20 gestes CSS restent pour micro-interactions.
4. **Dataviz** : wrapper Tivela sur Recharts exposant la grammaire famille — bande honnête (intervalle + échantillon + fraîcheur), couleurs tokens terracotta, tabular-nums ; TanStack Table + Virtual pour grilles longues.
5. **Géo** : MapLibre GL + PMTiles auto-hébergé (fond Maroc extrait du planet, ~120 Go z0-15, zéro coût API) ; deck.gl en prototype si >500k points.
6. **Interdits définitifs** : GSAP, nivo, AG Grid enterprise, lottie-web, Theatre.js, Mapbox, Leaflet, OpenLayers, Mantine, vaul.

## Découvertes notables (vérifiées)

- GSAP « gratuit » ≠ open source : licence Standard propriétaire depuis avr. 2025, IP Webflow, clause de non-compète.
- vaul affiche officiellement « This repo is unmaintained » — le drawer Tivela doit être codé maison sur Radix Dialog.
- shadcn/ui prépare le multi-moteurs (topics base-ui/react-aria/tanstack) — signal fort pour la gouvernance du registry.
- MapLibre est BSD-3 (pas BSD-2) ; deck.gl est MIT (pas Apache-2.0) — corrections vérifiées aux sources.
- « Leaflet repris par MapLibre » : rumeur non vérifiable — mainteneurs distincts.
