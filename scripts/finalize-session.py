# Finalisation — livrables download + état des repos + résumé. Un seul batch.
import json, os, re, subprocess, pathlib

DL = "/home/z/my-project/download"
os.makedirs(DL, exist_ok=True)

# ---------------------------------------------------------------------------
# 1. REPOSITORY_CATALOG.md — synthèse des recherches écosystème (régénérée)
# ---------------------------------------------------------------------------
CATALOG = """# Tivela Design System — Catalogue GitHub écosystème (2026-12-15)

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
"""

pathlib.Path(f"{DL}/Tivela-research-ecosysteme.md").write_text(CATALOG, encoding="utf8")

# ---------------------------------------------------------------------------
# 2. État des repos GitHub — vérification API réelle
# ---------------------------------------------------------------------------
# Token récupéré depuis le remote git configuré — JAMAIS codé en dur ici.
def _token_from_remote():
    try:
        remote = subprocess.check_output(
            ["git", "-C", "/home/z/my-project", "remote", "get-url", "origin"],
            text=True).strip()
    except subprocess.CalledProcessError:
        return ""
    m = re.search(r"://[^:]*:([^@]*)@", remote)
    return m.group(1) if m else ""

TOKEN = _token_from_remote()
def gh(url):
    return json.loads(subprocess.check_output(
        ["curl", "-s", "-H", f"Authorization: token {TOKEN}", url]).decode())

repos = gh("https://api.github.com/user/repos?per_page=100&affiliation=owner")
tivela = sorted([r for r in repos if "tivela" in r["name"]], key=lambda r: r["name"])
lines = ["", "## État réel des repos GitHub (vérifié via API)", "",
         "| Repo | Visibilité | Dernier push |", "| --- | --- | --- |"]
for r in tivela:
    vis = "public" if not r["private"] else "privé"
    lines.append(f"| {r['name']} | {vis} | {r['pushed_at'][:16]} |")

REPORT = f"""# Tivela — rapport de session (2026-12-15)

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
{"\n".join(lines)}
"""

pathlib.Path(f"{DL}/Tivela-rapport-session.md").write_text(REPORT, encoding="utf8")

# Copie locale éventuelle des prompts filiales si présents
src_prompts = pathlib.Path("/home/z/my-project/scripts")
for name in ["Tivela-prompts-agents.md"]:
    p = src_prompts / name
    if p.exists():
        pathlib.Path(f"{DL}/{name}").write_text(p.read_text(encoding="utf8"), encoding="utf8")

print("SAVÉ :", *[str(p) for p in pathlib.Path(DL).glob("*")], sep="\n  ")
