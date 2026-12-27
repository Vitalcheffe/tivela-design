# RECOVERY — tivela-design (design system + coordination famille)

Dernière mise à jour : 2026-12-27 22:00 Casablanca (cycle 04:00 UTC+8 du 28/12 —
scan n° 22 exécuté en G1 naturel, famille re-sourcée, kits QA n°22 committés).

## Ce que ce repo est

Le design system et le poste de commandement de l'écosystème Tivela :
- `tokens/` — fondations DTCG + 6 thèmes, générées vers `styles/tokens.css`
  (`scripts/build-tokens.mjs`). **Seuls les tokens sont autorisés : jamais de
  #hex en dur dans les repos produits.**
- `scripts/` — les outils de reconstruction et de vérification de la famille :
  `setup-signing.sh` (clé GPG Ed25519 + publication GitHub), `clone-repos.sh`
  (les 7 checkouts), le kit QA du re-sourcing (`qa_scanN.py` vitrine,
  `qa_intel_scanN.py` produit Intelligence, `qa_products_scanN.py` filiales —
  dernier cycle vivant fait foi, actuellement **scan n° 22**),
  `refresh_products_scanNN.py` (ancêtres ; la version courante vit dans
  tivela-pro/scripts/).
- Le README.md documente la structure complète.

## Reconstruire l'environnement après recyclage du sandbox

1. **Ce repo survit au recyclage** (il EST /home/z/my-project) — mais son
   `main` local peut être EN RETARD sur origin (leçon du cycle 22 : les
   commits des autres sandboxes n'étaient pas locaux). Toujours
   `git fetch && git pull --rebase origin main` AVANT de committer.
2. `~/.gnupg` vide → `bash scripts/setup-signing.sh` : génère la clé
   Ed25519, la publie sur GitHub (HTTP 201 attendu), configure la signature.
   Le « dry-run KO » affiché à la fin est un FAUX NÉGATIF (arbre propre) :
   vérifier par un vrai commit `--allow-empty -s` + `git log -1
   --show-signature` (attendu : « Good signature »), puis
   `git reset --hard HEAD~1`.
3. Checkouts manquants → `bash scripts/clone-repos.sh` (PAT lu depuis
   `git remote get-url origin`, jamais affiché ni committé).
4. Les générateurs perdus par le passé (gen_zones_data.py,
   gen_etalonnage_data.py) sont aujourd'hui committés DANS leurs repos
   (tivela-invest, tivela-pro) — ne jamais recréer un générateur non committé.

## Convention QA (cycle de scan)

Après chaque scan : trois suites Playwright (1440 + 375), à dupliquer du
dernier cycle vivant en adaptant les chiffres et les EXCEPTIONS de
provenance (ex. bandes Casa = scan où Casablanca a été balayé en dernier,
fenêtre d'analyse de memoire = scan n° 11) :
- `qa_scanN.py` — 7 pages vitrine, serveur `next start` sur :3300 ;
- `qa_products_scanN.py` — 4 filiales sur :3201-3204 ;
- `qa_intel_scanN.py` — 9 routes Intelligence sur le standalone :3103
  (`PORT=3103 TIVELA_DB_PATH=<dev.db> node .next/standalone/server.js`,
  `.next/static` copié dans `.next/standalone/.next/`).
Critères : status 200, 0 overflow 375, 0 erreur console, nouveaux chiffres
au DOM, anciens interdits, espaces insécables normalisés. Plus analyse
visuelle VLM des captures clés. Committes TOUJOURS le kit du cycle —
les kits 20-21 ont failli être perdus.

## État des repos (post cycle 28/12 04:00 +08:00)

Scan n° 22 consigné partout : tivela-intelligence (base 7b7efe2, RECOVERY
0d9f094 + 67cf85e), tivela.ma (ec76a0f + 849c98e), tivela-pro (90f42a9 +
fafdefd), tivela-mre (2a02902 + a53d06d), tivela-invest (a60b934 + 621698c),
tivela-studio (30526fd + 591e41a), tivela-auth (aucun changement — pas de
chiffres cités). Prochain scan : n° 23 = G2 sans forcer le groupe.

## Défauts trouvés par la QA (mémoire des réflexes)

- 28/12 : « 3 238 biens résidentiels actifs » de Studio /suivi datait d'un
  vieux cycle — les refresh n'alignaient que les totaux globaux. Leçon :
  toute la QA du cycle suivant doit ajouter aux assertions TOUT chiffre
  spécifique cité par une page (pas seulement les totaux).
