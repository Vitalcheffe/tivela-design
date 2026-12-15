# TIVELA — ÉTAT DE L'AGENT (persistant entre cycles)

> Mis à jour : 2026-12-15 (cycle autonome n°2 — sandbox recyclé, état reconstruit).
> Ce fichier est la mémoire de l'opérateur autonome. Le lire PUIS le mettre à jour à chaque cycle.
> Il vit dans `.agent/` (gitignoré) : la clé GPG de sauvegarde est à côté (`gpg-private.asc`).

## Cadre de travail (vérifié ce cycle)

- **Branche sandbox** : `/home/z/my-project` = repo `tivela-design` (design system public, MIT).
- **Checkouts famille** : `/home/z/my-project/repos/` → tivela.ma, tivela-intelligence, tivela-pro,
  tivela-mre, tivela-invest, tivela-studio, tivela-auth, atlas (ops sécurité — autre programme).
- **PAT** : récupéré via `git -C /home/z/my-project remote get-url origin` (ne jamais l'afficher,
  le committer, ni l'écrire en dur — voir incident du 15/12, corrigé par fb71ff1).
- **Signature** : `bash .agent/scripts/setup-signing.sh` — régénère/importe la clé Ed25519,
  l'uploade sur GitHub (admin:gpg_key), configure git global. Idempotent. TOUJOURS l'exécuter
  en début de cycle si `gpg --list-secret-keys` est vide.
- **Identité** : Vitalcheffe <amineharchelkorane5@gmail.com>. 100% des commits signés.

## État des repos (après ce cycle)

> Correction d'infrastructure : l'ID de signature git doit être l'ID LONG
> (16 derniers caractères de l'empreinte — ex. BC5A07B9751B168D), pas les
> 16 premiers. setup-signing.sh corrigé en conséquence.

| Repo | HEAD | État |
| --- | --- | --- |
| tivela.ma | aa0d105 (VALID ✓) | 23 routes statiques, 3 articles réels, CTA partout, VLM ~78-92 |
| tivela-design | fb71ff1 | propre : .gitignore complet, secret purgé, research catalogue |
| tivela-intelligence | 254ecf6 | miroir LIVE https://tivela-qajc.zai-ai.site (200), prod Vercel 402 (runbook docs/MIROIR-SECOURS.md) |
| tivela-pro / mre / invest / studio | fondés 15/12 | squelettes vérifiés + packs déploiement |
| tivela-auth | 2c0dff8 | service compte, pack déploiement |

## Ce qui a été fait et vérifié — cycle du 15/12 (n°2)

1. **Reprise après recyclage sandbox** : re-clone des 7 repos, GPG régénérée (nouvelle clé
   122A1134C6AD987A → uploadée), scripts .agent/ reconstitués.
2. **tivela.ma — travaux réels du cycle** (poussés) :
   - services : CTA « Commander / Demander un devis » par carte (18 CTA DOM), cartes hauteur
     égale (flex column + margin-top auto), casse cohérente minuscules, prix TTC affichés,
     « prestation ponctuelle / abonnement mensuel » par offre.
   - publications : 3 articles COMPLETS et réels écrits (prix affiché≠transigé / bande honnête /
     236 zones) — ~4-5 sections chacun, datés, limites écrites ; layout 2 colonnes desktop
     (corps 42rem + aside sticky sommaire/base/explorer), villes en pills ; fin d'article
     (retour + à lire ensuite) ; sitemap +3 URLs ; index cliquable avec temps de lecture.
   - tarifs : CTA par ligne de tableau (14 Commander + 4 devis DOM), public par offre,
     « Garantie/Engagement » au lieu de « Conditions ».
   - typographie : Fraunces/Inter déjà servis ; titre ambigu reformulé (« un point unique
     trompe » — le VLM lisait « uniquement » coupé) ; tirets cadratins insécables.
   - mobile : colonne de lecture 343px (gouttière 16px + corps 0.94rem), sommaire masqué
     (redondant), pills nowrap, meta ink-600 = 6.0:1 AA vérifié au calcul.
3. **QA exécutée** : build 23/23 statique, 21 routes 200/404 conformes, overflow horizontal
   0px sur toutes les pages testées (desktop+mobile), 40+ audits VLM cumulés (moyenne ~84-86,
   pics 91-93), contraste méta calculé (6.0:1), DOM mesuré (text-align start, fs 15.04px).
4. **Incertitude VLM quantifiée** : ±10 points sur un même rendu — les réclamations
   récurrentes (dates « futures » 2026 = date système réelle ; « césure unique ment » =
   syntaxe verbale correcte ; « justification » = text-align start au DOM) sont des faux
   positifs, réfutés par mesure DOM. Ne PAS re-corriger sur ces seuls signaux.

## Vérités de terrain (à ne pas réinventer)

- Chiffres réels affichés par le miroir LIVE : **5 898 biens / 2 661 opportunités / 236 zones /
  17 118 observations** (scan n°11 du 14/12). La vitrine est cohérente avec la base.
- Registre micro-zones : 11 villes, 101 districts, 69 micro-zones (220 zones nommées ;
  « 236 » = zones résolues runtime micro+district+fallback, dit à la source QA-PHASE2).
- Anfa Supérieur ~29 756 MAD/m² vs Derb Al Kabir ~5 700 (sources publiques 2024-25 :
  Yakeey, Agenz, TelQuel) — facteur 5, cité « à re-vérifier sur nos observations ».
- Prod tivela.ma (Vercel) : 402 DEPLOYMENT_DISABLED — action propriétaire seul
  (docs/MIROIR-SECOURS.md). Miroir ZCode : LIVE.
- Les prix (690/1290/1990/5400 DH, 290/1900/4900 DH/mois) = catalogue unique
  tivela-intelligence/lib/data/produits.ts — toujours y vérifier avant d'écrire.

## Prochaines actions prioritaires (ordre)

1. **VLM résiduel éditorial** : illustrer les articles (bande de prix mini-chart, carte des
   zones) + CTA in-article « voir la bande de votre zone » → traite les vrais restes des audits.
2. **Publications suivantes** : écrire l'article 4 (mémoire d'agence) sur le même gabarit.
3. **tivela-intelligence** : prod Vercel bloquée (402) — vérifier si réactivée ; sinon le
   miroir reste la surface publique. Scanner : relancer un scan pour rafraîchir la base
   (dernier : n°11 du 14/12).
4. **Filiale la plus faible** : auditer tivela-studio et tivela-pro (squelettes) — même
   traitement VLM que la vitrine (captures desktop+mobile, corriger les défauts DOM-réels).
5. **Legal minimum** (VLM le réclame, juste) : page mentions légales + politique de
   confidentialité sur tivela.ma (CGV sur devis, charte données déjà écrite dans l'écosystème).

## RÉSOLU (cycle n°2) — BAD_EMAIL sur les commits signés

- Symptôme : badge Verified absent. GraphQL `signature { state }` = BAD_EMAIL.
- Cause racine (2) : (1) la clé uploadée avait l'uid « email seul », GitHub
  n'associe alors AUCUN email vérifié à la clé ; (2) un override
  `user.signingkey` LOCAL au repo pointait sur l'ancienne clé.
- Correctif : clé 593240E644C2BD92 générée avec l'uid COMPLET
  « Vitalcheffe <amineharchelkorane5@gmail.com> », uploadée (email verified),
  ancienne clé effacée ; user.signingkey global + TOUS les checkouts mis à
  jour ; setup-signing.sh génère désormais l'uid complet et configure chaque
  checkout. Vérifié : GraphQL state VALID sur aa0d105 (tivela.ma).
- LEÇON : vérifier `GET /user/gpg_keys` → emails non vides APRÈS upload, et
  `git -C <repo> config user.signingkey` + `git log -1 --format=%GF` avant
  de pousser. Le champ REST `verification` reste absent de ce sandbox —
  utiliser GraphQL.

## Règles d'or de l'opérateur (rappel court)

- Ne jamais inventer client, traction, revenu, donnée. Chiffre sans source = pas de chiffre.
- VLM dit ≠ vérité : TOUJOURS réfuter/confirmé au DOM (getBoundingClientRect, computed style)
   avant de corriger. La variance d'un même rendu est ±10 points.
- Signature : exécuter setup-signing.sh si besoin, commit signé, push, vérifier.
- Le PAT ne s'écrit nulle part. Jamais. Le récupérer depuis le remote, en mémoire seule.
- Chaque cycle : lire ce fichier, travailler, METTRE À JOUR ce fichier (état + prochaines
  actions), commit+push le(s) repo(s) travaillé(s), rapport honnête.
