# Tivela vitrine — Rapport QA (2026-12-15, cycle n°2)

> Audit VLM 40+ captures (desktop 1440 + mobile 375), validé au DOM (Playwright).
> Scores VLM convergents 78-93 selon pages ; variance d'un même rendu : ±10 pts
> (mesurée) — les défauts corrigés sont ceux confirmés au DOM, pas seulement visuels.

## Synthèse du cycle

- build 23/23 routes statiques · 21 routes 200/404 conformes · overflow horizontal 0px partout
- services : CTA Commander/Devis par carte (18 CTA), hauteurs égales, prix TTC
- publications : 3 articles complets réels (layout 2 colonnes, sommaire, ancrages, end-nav)
- tarifs : CTA par ligne (14+4), public et garantie par offre
- contraste méta 6.0:1 (AA, calculé) ; titre ambigu reformulé ; tirets insécables
- commit final aa0d105 — signature GPG VALID confirmée via GraphQL GitHub

# Audit visuel VLM — tivela.ma

| Page | Note | Verdict | Défauts |
| --- | --- | --- | --- |
| desktop-a-propos | 88 | FAIL | 12 |
| desktop-accueil | 78 | FAIL | 14 |
| desktop-connexion | 84 | FAIL | 13 |
| desktop-contact | 88 | FAIL | 10 |
| desktop-exemples | 82 | FAIL | 12 |
| desktop-methode | 88 | FAIL | 12 |
| desktop-page-inexistante-qa | 88 | FAIL | 10 |
| desktop-produits-intelligence | 88 | FAIL | 10 |
| desktop-produits-invest | 88 | FAIL | 11 |
| desktop-produits-mre | 86 | FAIL | 12 |
| desktop-produits-pro | 92 | FAIL | 8 |
| desktop-produits-studio | 91 | FAIL | 10 |
| desktop-produits | 78 | FAIL | 13 |
| desktop-publications-236-zones | 86 | FAIL | 11 |
| desktop-publications-bande-honnete | 88 | FAIL | 12 |
| desktop-publications-prix-affiche-vs-transige | 88 | FAIL | 11 |
| desktop-publications | 82 | FAIL | 10 |
| desktop-services | 86 | FAIL | 12 |
| desktop-tarifs | 87 | FAIL | 11 |
| mobile-a-propos | 84 | FAIL | 9 |
| mobile-accueil | 84 | FAIL | 12 |
| mobile-connexion | 82 | FAIL | 10 |
| mobile-contact | 88 | FAIL | 10 |
| mobile-exemples | 87 | FAIL | 9 |
| mobile-methode | 92 | FAIL | 10 |
| mobile-page-inexistante-qa | 82 | FAIL | 8 |
| mobile-produits-intelligence | 88 | FAIL | 12 |
| mobile-produits-invest | 78 | FAIL | 11 |
| mobile-produits-mre | 84 | FAIL | 11 |
| mobile-produits-pro | 90 | FAIL | 10 |
| mobile-produits-studio | 91 | PASS | 9 |
| mobile-produits | 82 | FAIL | 9 |
| mobile-publications-236-zones | 78 | FAIL | 14 |
| mobile-publications-bande-honnete | 84 | FAIL | 15 |
| mobile-publications-prix-affiche-vs-transige | 82 | FAIL | 12 |
| mobile-publications | 91 | FAIL | 6 |
| mobile-services | 88 | FAIL | 12 |
| mobile-tarifs | 78 | FAIL | 10 |

Moyenne : 85.5/100 (38 pages)

## Détail par page

### desktop-a-propos — 88/100 (FAIL)

- 1. **Marges de section « Nos principes » vs hero** : les cartes en grille démarrent à ~168px de large alors que le texte intro est à ~168px, mais les cartes s'étendent jusqu'à ~1270px alors que la colonne de texte s'arrête à ~840px — la grille de cartes n'est pas alignée avec la largeur du contenu introductif, créant une asymétrie droite/droite (section « Nos principes »).
- 2. **Espacement vertical incohérent entre cartes** : les deux rangées de cartes « Nos principes » ont un gap horizontal (~20px) visiblement supérieur au gap vertical — mineur, mais la grille paraît moins régulière que la grille « Ce que nous ne prétendons pas » dont les gaps sont plus serrés (comparaison des deux sections : espacements différents pour des blocs identiques).
- 3. **Hiérarchie faible entre les deux grilles** : les cartes « Nos principes » et celles de « Ce que nous ne prétendons pas » sont visuellement identiques (même style de bordure, même typo), aucune différenciation — un lecteur ne distingue pas « principes » de « non-prétentions » (sections médianes).
- 4. **Footer colonne « COMPTE » déséquilibrée** : seulement 2 liens contre 6 pour « LE SITE » et 5 pour « PRODUITS », laissant un grand vide sous la colonne COMPTE (footer, zone droite).
- 5. **Colonne description du footer très courte** : « La mémoire neutre du marché immobilier marocain. » occupe ~1/3 de la largeur gauche du footer, le reste est vide — mauvais équilibre de grille (footer, bloc logo/tagline).
- 6. **Grand espace vide avant le copyright** : ~90px de blanc entre les liens du footer et la ligne séparatrice/copyright, disproportionné par rapport à l'espacement supérieur du footer (footer, bas de page).
- 7. **Menu de navigation sans état actif** : la page est « À propos » (affichée dans le contenu) mais aucun item du menu (« Produits, Méthode, Services… ») n'est marqué comme actif/souligné — le lien « À propos » n'existe même pas dans la nav principale alors qu'il est dans le footer (header).
- 8. **Contraste du texte de cartes limité** : le corps des cartes (« Un chiffre sans sa source… », « Ce qui n'est pas encore lancé… ») est en gris clair sur fond blanc/crème — contraste estimé < 4.5:1, insuffisant WCAG AA pour du texte de 15px (cartes « Sourcé et daté », « Dire les limites », « Indépendance », etc.).
- 9. **Eyebrow « À PROPOS » faible densité** : seul élément au-dessus du H1, très petit et très espacé (letter-spacing large), isolé avec un grand blanc au-dessus — déséquilibre du haut de page (hero).
- 10. **Lien « Voir la méthode complète → » mal hiérarchisé** : simple lien texte souligné orange, noyé sous la grille, alors qu'il s'agit du seul CTA de la page — placement et poids visuel faibles (bas de section « Ce que nous ne prétendons pas »).
- 11. **Double CTA header redondant** : « Se connecter » (outline) et « Explorer Intelligence » (plein) très proches avec des rayons de bordure identiques mais des poids très différents, l'outline est faible sur fond crème (header, droite).
- 12. **Copyright avec mentions incohérentes avec la page** : « Aucun mur sur les données publiques » répète le wording des cartes (redondance éditoriale visible en bas de page) — mineur, cohérence.

### desktop-accueil — 78/100 (FAIL)

- 1. **Défaut de hiérarchie / fiche produit "Intelligence"** — Lien "Voir la fiche →" aligné verticalement au milieu à droite, alors que sur les 4 autres fiches (MRE, Invest, Pro, Studio) il est placé en bas gauche sous le texte. Incohérence de pattern d'interaction visible.
- 2. **Espace vide important sous le CTA principal** — Grande zone blanche entre les boutons "Découvrir les produits / La méthode" et le début de la section "Ce que Tivela n'est pas" (~100-150px de vide non justifié).
- 3. **Texte de la carte Intelligence tronqué/mal cale** — La phrase "…le marché immobilier marocain tel qu'il est." casse sur un seul mot ("est.") sur la deuxième ligne, indiquant une largeur de colonne mal calibrée.
- 4. **Fond dégradé léger et grain/bruit visible** dans le hero — texture à peine perceptible entre les boutons et la section suivante ; rendu "sale" plutôt qu'intentionnel.
- 5. **Fiche "Intelligence" : badge "en ligne"** — pastille verte très claire avec texte vert peu contrasté sur fond crème (contraste faible, illisible en accessibilité AA probablement).
- 6. **Incohérence de statut visuel** — Les badges "bientôt" sont identiques pour les 4 produits, mais aucune indication de date ou d'état différencié ; contenu répétitif à faible valeur informative.
- 7. **Ligne de séparation verticale irrégulière** dans la bande "Les chiffres, sourcés" — les 4 cellules séparées par des bordures fines, mais la 4e cellule (17 118 observations) semble plus étroite / bord droit mal aligné avec le conteneur.
- 8. **Légende des chiffres trop.large** — "Chiffres d'observation de la base Intelligence — datés, sourcés, affichés avec leurs limites sur intelligence.tivela.ma." — wrap sur deux lignes déséquilibré ("intelligence.tivela.ma." seul quasi-centré), césure maladroite.
- 9. **Footer : colonne "PRODUITS"** — les liens Intelligence/MRE/Invest/Pro/Studio dupliquent la section produits sans états "bientôt" ; incohérence informationnelle avec la page.
- 10. **Footer : 3 colonnes déséquilibrées** — "LE SITE" a 6 liens, "PRODUITS" 5, "COMPTE" seulement 2 ; grand vide sous "Créer un compte".
- 11. **Copyright orphelin** — "© 2026 Tivela…" isolé en bas à gauche, immense espace blanc à droite ; absence de liens légaux (mentions, confidentialité) habituellement attendus.
- 12. **Hero : titre sur 3 lignes avec veuve** — "engager votre argent." seul motif de la 3e ligne ; veuve typographique, largeur de colonne trop étroite pour la taille du titre.
- 13. **Navigation : aucun état actif/hover visible** — impossible de savoir sur quelle page on est (aucun indicateur de page courante dans le menu).
- 14. **Bouton "Explorer Intelligence"** — CTA principal du header dirigé vers un produit "en ligne" alors que le hero pousse "Découvrir les produits" ; double CTA concurrent sans priorité claire.

### desktop-connexion — 84/100 (FAIL)

- 1. **Grille irrégulière — grille "Espaces"** : la rangée 1 contient 3 cartes, la rangée 2 seulement 2 cartes beaucoup plus larges, déséquilibrant visuellement la composition (largeur des cartes Pro/Studio ≠ celle des 3 premières).
- 2. **Hiérarchie faible — cartes "bientôt"** : les 4 espaces MRE/Invest/Pro/Studio sont marqués indisponibles mais les liens "Se connecter →" restent actifs et identiques à celui de l'espace en ligne, sans désactivation ni mention "indisponible".
- 3. **Incohérence d'espacement — cartes Espace Pro / Espace Studio** : l'interligne entre "Le cockpit des agents" et "Se connecter" semble légèrement plus grand que sur les cartes de la rangée 1 (rendu moins compact).
- 4. **Contraste insuffisant — liens orange/terracotta** ("Se connecter →", "Acheter depuis l'étranger", "Décider avec les chiffres", "Créer un compte Tivela") : l'orange clair sur fond blanc crème est proche du seuil WCAG AA pour du texte petit.
- 5. **Contraste — badge "bientôt"** : texte gris clair sur fond gris très pâle, lisibilité limite.
- 6. **Incohérence typographique — badges "en ligne" vs "bientôt"** : même rôle, mais styles de couleur différents (vert texte / gris) sans logique apparente avec les pastilles colorées à droite.
- 7. **Éléments décoratifs ambigus — pastilles colorées** (points rouge/bleu/vert foncé/violet en haut à droite des cartes) : aucune légende, fonction visuelle incomprise, redondant avec les badges.
- 8. **Redondance / placement — CTA "Se connecter"** : le lien "Se connecter →" dans chaque carte et le bouton "Se connecter" du header créent une ambiguïté de destination (quel espace ?), le CTA header n'est pas contextualisé.
- 9. **Hiérarchie faible — titre de section** : "Un compte, toute la maison." n'est suivi d'aucun séparateur visuel avant la grille ; la transition sous-header → contenu est trop abrupte (grand vide sous la barre de nav).
- 10. **Footer incohérent — colonnes "LE SITE"** : le footer liste "Exemples" qui n'existe pas dans la navigation principale (incohérence de structure nav/footer).
- 11. **Espacement — footer** : grand vide vertical entre le bloc de liens et la ligne de copyright, déséquilibre haut/bas du footer.
- 12. **Micro-défaut — em-dash dans le sous-titre** : "Choisissez votre espace — la connexion passe…" : la césure typographique française serait préférable avec deux-points ou un deux-points français ; mineur mais notable sur un site éditorial.
- 13. **Boutons/header** : "Explorer Intelligence" (CTA primaire) et "Se connecter" (secondaire) sont très proches visuellement en poids ; hiérarchie des deux CTA peu différenciée.

### desktop-contact — 88/100 (FAIL)

- 1. **Incohérence de nommage produits** — Le menu principal affiche « Produits » avec un lien « Explorer Intelligence », mais la carte 1 mentionne « intelligence.tivela.ma/commander » sans lien cliquable (texte souligné mais peut-être non actif) — section Hero / Carte « Demande de dossier ».
- 2. **Hiérarchie faible dans les cartes** — Les liens (intelligence.tivela.ma, auth.tivela.ma, github.com/Vitalcheffe) sont soulignés mais avec un contraste rouge/brun relativement faible sur fond blanc, et leur longueur crée des ruptures de lecture (« — » en début/fin de ligne) — cartes 1 et 3.
- 3. **Carte 3 déséquilibrée** — La carte « Presse, partenariats, études » contient moins de contenu que les deux autres, créant un blanc important sous le texte ; la grille 3 colonnes paraît inégale visuellement — section Cartes contact.
- 4. **Bandeau d'avertissement au style ambigu** — Le bloc « Aucun numéro de téléphone… » en pointillés ressemble à un champ de formulaire vide ou une zone en erreur ; la bordure pointillée + fond légèrement rosé peut être confondue avec un état cassé — section sous les cartes.
- 5. **Espace vertical excessif dans le footer** — Grand vide (~100 px) entre les colonnes de liens et la ligne de copyright — section Footer.
- 6. **Footer déséquilibré** — Colonne 1 (logo + tagline) est large et basse, tandis que les colonnes LE SITE / PRODUITS / COMPTE sont resserrées ; l'alignement vertical des titres de colonnes n'est pas aligné avec la baseline du logo — section Footer.
- 7. **Colonnes inégales footer** — « COMPTE » ne contient que 2 liens contre 6 pour « LE SITE » ; espacement horizontal irrégulier entre colonnes (gros écart entre PRODUITS et COMPTE) — section Footer.
- 8. **Contraste du texte secondaire** — « La mémoire neutre du marché immobilier marocain. » et le copyright en gris clair sur fond beige : ratio probablement < 4.5:1 — section Footer.
- 9. **Pas de CTA primaire clair sur la page Contact** — Le bouton « Explorer Intelligence » en header renvoie probablement vers le produit, mais la page Contact n'a aucun bouton d'action (le lien du formulaire est inline dans la carte 1) — hiérarchie globale de la page.
- 10. **Espacement des cartes** — Padding intérieur identique mais la carte 1 a un texte sur 3 lignes avec un retour forcé (« — devis sous 24 h ») créant une ligne orpheline — carte « Demande de dossier ».

### desktop-exemples — 82/100 (FAIL)

- 1. **Carte 1 "L'audit de l'annonce" — texte quasi tronqué** : la ligne "?" reste orpheline sur une 3e ligne seule ("...vit-elle encore ?") ; la carte est plus haute que les deux autres de la rangée (hauteurs de grille irrégulières, rangée 1 : cartes 2 et 3 plus courtes sans équilibrage). Section "Exemples", grille 3 colonnes.
- 2. **Grille à hauteurs inégales** : les cartes de la rangée 1 n'ont pas la même hauteur (carte 1 ~130px, cartes 2–3 ~120px) ; les cartes de la rangée 2 sont plus courtes que celles de la rangée 1, créant un rythme visuel irrégulier. Section "Exemples".
- 3. **Hiérarchie faible des titres de cartes** : les titres "1. L'audit de l'annonce" etc. sont en gras mais très proches en taille du corps de texte (rapport ~1.1), la numérotation est le seul repère visuel. Section "Exemples".
- 4. **Bloc texte final mal aligné avec la grille** : le paragraphe "Pour voir la matière première..." est limité à ~2/3 de largeur et ne s'aligne ni sur la grille de cartes ni sur la largeur du titre — largeur arbitraire. Section "Exemples", bas de page.
- 5. **Footer : colonne "COMPTE" clairsemée** : seulement 2 liens face à 6 et 5 dans les colonnes voisines, créant un grand vide à droite et un déséquilibre de grille. Footer, colonne "COMPTE".
- 6. **Footer : espace vertical excessif** : ~120px de vide entre le bas des colonnes de liens et la ligne de séparation du copyright. Footer.
- 7. **Section "Exemples" : faible densité / grand blanc en bas** : la zone beige entre le lien "intelligence.tivela.ma" et le début du footer (~60px) est vide et la page semble inachevée — aucune illustration ou exemple visuel alors que la page promet une "structure illustrée". Section "Exemples".
- 8. **Incohérence typographique titre H1** : le titre "Ce que contient un dossier, vraiment." passe sur deux lignes avec un veuot important mais la largeur du bloc n'est pas contrainte proprement ("vraiment." seul sur la 2e ligne à moitié vide). Section hero.
- 9. **Contenu promis absent** : la page s'intitule "Exemples" et annonce une "structure exacte d'un Dossier Prudent d'Achat" mais n'affiche que 6 cartes texte — aucun exemple, schéma ou capture ; déception de contenu visible dès la première lecture. Ensemble de la page.
- 10. **Contraste limite du texte descriptif** : le paragraphe d'introduction en gris clair sur fond beige clair (ratio estimé ~4.2:1, sous le seuil AA pour du petit texte). Section hero, paragraphe sous le H1.
- 11. **Bouton "Explorer Intelligence"** : couleur pleine terracotta avec texte blanc, mais aucune cohérence visible avec le lien souligné "intelligence.tivela.ma" (même cible présumée, deux styles différents). Header vs section "Exemples".
- 12. **Pas d'états hover/focus discernables** sur les cartes (bordures identiques, aucune affordance cliquable alors que ce sont des sections de contenu). Section "Exemples".

### desktop-methode — 88/100 (FAIL)

- 1. **Contraste insuffisant — en-tête de page « MÉTHODE »** : le libellé en capitales orange-brun sur fond crème est petit (≈11-12px) et son contraste est limite (ratio ≈3:1), sous le seuil AA pour du texte de petite taille (section hero, au-dessus du titre).
- 2. **Contraste insuffisant — liens de pied de page** : « À propos », « Méthode », « Exemples », etc., en gris clair sur fond beige/rosé ; contraste estimé ≈3.5:1, insuffisant pour du texte de 14-15px (footer, colonnes « LE SITE », « PRODUITS », « COMPTE »).
- 3. **Contraste insuffisant — footer description** : « La mémoire neutre du marché immobilier marocain. » en gris clair sur fond beige, contraste faible et lecture difficile (colonne gauche du footer).
- 4. **Hiérarchie faible — titres de cartes** : les titres « Observation, pas dictionnaire », « Le micro-marché comme unité », etc., sont en gras mais quasi à la même taille que le corps de texte ; la différence repose presque uniquement sur la graisse, ce qui affaiblit la scannabilité (section grille des 6 principes, cartes 01 à 06).
- 5. **Numéros de cartes peu visibles** : les indices « 01 » à « 06 » sont très petits et en gris pâle sur fond blanc, quasi invisibles ; ils sont censés rythmer la grille mais disparaissent (haut de chaque carte).
- 6. **Déséquilibre de contenu dans les cartes** : les cartes 01 et 04 ont des paragraphes beaucoup plus longs que les 02/03/05/06, créant des hauteurs de texte irrégulières et un blanc important sous les textes courts (grille des 6 principes, rangée 1 vs rangée 2).
- 7. **Incohérence typographique — guillemets et caractères** : mélange de guillemets français « » (carte 01) et de tirets longs sans espaces insécables cohérents (« — » dans la phrase hero et carte 03) ; typographie française incomplètement appliquée (hero + cartes 01/03).
- 8. **Espacement important et vide entre le bloc « Ce que Tivela peut / ne peut pas établir » et le footer** : grande zone vide sous le paragraphe « Ne peut pas établir » avant la séparation de section, ce qui donne un aspect inachevé (fin de section principale, avant le footer).
- 9. **Hiérarchie faible — sous-titre du hero** : la phrase « Six principes qui gouvernent chaque chiffre… » est en gris moyen de taille intermédiaire, ni clairement un lead ni du corps ; elle manque de distinction (sous le titre « Observer, sourcer, dater, conclure. »).
- 10. **Bouton « Se connecter » sans état visuel différencié** : bouton outline blanc peu contrasté sur fond crème, contour très clair à peine visible ; il ressemble à un champ désactivé (header, à gauche de « Explorer Intelligence »).
- 11. **Grille pied de page irrégulière** : la colonne « LE SITE » contient 6 liens alors que « PRODUITS » en contient 5 et « COMPTE » 2, créant un fort déséquilibre vertical avec beaucoup de vide à droite (footer, colonne « COMPTE »).
- 12. **Copyright gris peu lisible** : « © 2026 Tivela — données observées, sourcées, datées… » en gris clair sur beige, contraste sous AA (barre inférieure du footer).

### desktop-page-inexistante-qa — 88/100 (FAIL)

- 1. Page d'erreur 404 évaluée : le contenu principal est correct, mais quelques défauts détectés.
- 2. Incohérence de navigation : le lien « À propos » existe dans le footer (colonne LE SITE) mais est absent du menu principal (header), qui propose « Produits, Méthode, Services, Tarifs, Publications, Contact » — incohérence d'arborescence.
- 3. Déséquilibre de grille footer : la colonne « COMpte » (droite) n'a que 2 liens contre 6 pour « LE SITE » et 5 pour « PRODUITS », créant un vide important dans la partie droite du footer.
- 4. Espacement vertical excessif : très grand espace vide entre la zone de boutons CTA (Retour à l'accueil, etc.) et le bas de la section hero (~150px de vide inutile avant le footer).
- 5. Hiérarchie faible du message secondaire : le paragraphe explicatif (« L'URL est introuvable… ») en gris clair sur fond crème — contraste limite (gris moyen sur #f7f0e8), risque de contraste insuffisant pour les petits textes.
- 6. Bouton « Nous contacter » (section 404) redondant avec le lien « Contact » du header : multiplication des points d'entrée sans distinction visuelle de priorité.
- 7. Footer : grand espace vertical vide sous la colonne « La mémoire neutre du marché immobilier marocain. » avant le séparateur — déséquilibre vertical entre colonnes gauche et droites.
- 8. Incohérence terminologique : le header affiche « Explorer Intelligence » (majuscule) alors que le footer liste le produit comme « Intelligence » — cohérence de nommage à vérifier.
- 9. Copyright : « © 2026 » — date future / à confirmer (possible erreur ou choix volontaire, mais prêt à confusion).
- 10. Aucun débordement, aucun texte tronqué, aucun chevauchement détecté ; alignements et typographie globalement propres.

### desktop-produits-intelligence — 88/100 (FAIL)

- 1. **Duplication CTA « Explorer Intelligence »** — présent à la fois dans le header (haut droit) et dans la carte latérale à ~40 px en dessous. Redondance visuelle de premier écran, affaiblit la hiérarchie d'action.
- 2. **Pied de page : © 2026** — année incohérente/futuriste (erreur probable, 2024/2025 attendu), bas de page.
- 3. **Colonne droite déséquilibrée** — la carte « en ligne / Explorer Intelligence » occupe peu de hauteur, laissant un grand vide blanc de ~700 px sous elle jusqu'au footer (section Hero / colonne droite). La mise en page deux colonnes semble à moitié remplie.
- 4. **Grand espace vide avant le footer** — bande claire vide (~60 px) entre le bloc « Limites » et la séparation de section ; l'espacement de fin de page paraît non travaillé.
- 5. **Footer : colonne COMpte très courte** (2 liens) vs « Le site » (6 liens) — déséquilibre de grille, grand vide à droite de la colonne Compte.
- 6. **Footer : grand espace vide entre les colonnes de liens et la ligne de copyright** (~150 px de blanc) — respiration excessive, rythme vertical incohérent.
- 7. **Numérotation « Le parcours »** : les pastilles 1-4 sont alignées à gauche mais le texte des étapes n'est pas aligné sur une grille verticale stricte (léger flottement de l'alignement des libellés) — mineur.
- 8. **Typographie mixte** — titres en serif (Intelligence, Pour qui, Le parcours, footer « Tivela ») mais logo header + navigation en sans-serif avec graisse forte : l'identité est cohérente mais le contraste serif/sans du logo (header vs footer identiques ici — ok) — point surveillé, non bloquant.
- 9. **Chiffres non tabulaires dans le paragraphe d'intro** — « 5 898 », « 2 661 », « 17 118 » : les espaces fins des milliers risquent un rendu irrégulier selon la police ; à vérifier.
- 10. **Lien « Parler à un humain »** — libellé informel sans hiérarchie visuelle distincte des deux autres liens de la carte ; tous trois de même poids, aucun CTA différencié.

### desktop-produits-invest — 88/100 (FAIL)

- 1. **Contraste insuffisant** — Lien "bientôt" (badge grisé) dans la carte latérale : texte gris clair sur fond beige, ratio probablement < 4.5:1, illisible pour les petits textes.
- 2. **Hiérarchie faible** — Colonne "COMPTE" du footer très déséquilibrée : seulement 2 liens ("Se connecter", "Créer un compte") face à 6-7 liens dans les colonnes "LE SITE" et "PRODUITS", créant un grand vide vertical à droite du footer.
- 3. **Grille irrégulière / espacement** — Grand espace vide sous la colonne "COMPTE" et dans la zone gauche du footer : la baseline "La mémoire neutre du marché immobilier marocain." occupe peu de hauteur face aux longues colonnes de liens ; le footer semble déséquilibré.
- 4. **Incohérence de lien actif** — Nav principale : "Produits" marqué actif (souligné orange), mais la page concerne "Invest" (sous-produit) ; aucune indication de sous-navigation ni de fil d'Ariane au-delà de l'eyebrow "PRODUIT · INVEST".
- 5. **Bouton/lien redondant mal placé** — "Explorer Intelligence" (header) et "Explorer la base Intelligence" (carte latérale) doublonnent la même action sur la même page ; de plus la carte vend "Invest" mais le CTA renvoie vers "Intelligence" (produit différent), confusion fonctionnelle.
- 6. **Hiérarchie visuelle** — L'encadré "Limites, dites honnêtement" (fond beige) a une bordure gauche fine et un contraste de fond très proche du fond de page : bloc peu distinct, presque invisible au premier coup d'œil.
- 7. **Espacement incohérent** — Carte latérale : espace vertical important et irrégulier entre le bloc beige "Invest ouvre bientôt…" et le séparateur avant les liens ("Voir les tarifs" etc.) ; les trois liens n'ont pas de style de bouton ni d'icône alors qu'ils sont des actions principales secondaires.
- 8. **Numérotation "Le parcours"** — Les pastilles 1-4 sont très proches verticalement des textes avec un espacement serré et irrégulier (interligne des étapes vs marges des titres) ; l'alignement des pastilles avec la baseline du texte est légèrement décalé (pastille plus haute que le centre du texte).
- 9. **Hiérarchie du "Pour qui"** — Section monoligne très courte entre deux grands titres ("Pour qui" / "Le parcours") : rythme vertical haché, beaucoup de vide à droite de cette ligne sur la colonne principale.
- 10. **Footer — lien cassé/manquant** — "Invest" listé dans PRODUITS mais la page est justement Invest ; aucune mention de la carte latérale ni d'état "bientôt" dans le footer, incohérence de statut produit.
- 11. **Typographie** — Eyebrow "PRODUIT · INVEST" en très petites capitales espacées, contrastant avec le reste ; le séparateur "·" est faible et peu lisible à cette taille.

### desktop-produits-mre — 86/100 (FAIL)

- 1. **Justification de texte avec rivières** — paragraphe d'intro du hero (« Le parcours d'achat pensé… ») : alignement justifié créant des espaces irréguliers entre les mots, à préférer aligné à gauche (Section Hero).
- 2. **Badge "bientôt" minuscule et peu lisible** — petit texte beige clair sur fond blanc, contraste faible (env. 3:1), en haut de la carte latérale (Carte produit droite).
- 3. **Hiérarchie faible entre H2 "Pour qui" / "Le parcours"** — même poids/taille que le H1 visuellement proche ; la distinction H1/H2 repose surtout sur la couleur, insuffisante (Corps de page).
- 4. **Puces numérotées désalignées verticalement** — les pastilles 1–4 ne sont pas alignées à la première ligne du texte quand ilwrappe sur 2 lignes (étape 2 : pastille alignée en haut, texte décalé) (Liste "Le parcours", étape 2).
- 5. **Carte latérale isolée / déséquilibre de grille** — colonne droite se termine à mi-page laissant un grand vide blanc sous la carte, sans remplissage ni contenu complémentaire (Zone droite sous "Parler à un humain").
- 6. **Mention "mre.tivela.ma" en gris très clair** — contraste insuffisant (est. <4.5:1) pour un texte d'information utile (Carte latérale, sous le badge).
- 7. **Encart "Limites" à bordure gauche rouge mais texte gris moyen** — l'encart d'avertissement n'a pas de titre ni d'icône, son rôle n'est pas scannable (Section "Limites, dites honnêtement").
- 8. **Incohérence d'espacement vertical** — l'espace entre "Le parcours" et sa liste (~24px) est inférieur à celui entre "Pour qui" et son paragraphe (~8px vs marges H2 incohérentes) (Corps central).
- 9. **Étapes numérotées sans fin claire** — la liste s'arrête à 4 puis enchaîne sur H2 "Limites" sans espacement suffisant ; le bloc liste/encart semble collé (Transition liste → section Limites).
- 10. **Lien "Explorer la base Intelligence" (carte) et CTA "Explorer Intelligence" (header) quasi homonymes** — risque de confusion utilisateur, deux libellés trop proches pour deux destinations possibles (Header vs carte latérale).
- 11. **Footer : colonne "COMPTE" très clairsemée** — 2 liens vs 6 dans "LE SITE", déséquilibre de grille à 4 colonnes avec grand vide en bas de colonne (Footer, colonne COMPTE).
- 12. **Grand vide vertical entre les colonnes footer et le copyright** — ~150px d'espace vide inutile avant la ligne "© 2026 Tivela" (Footer, bas de page).

### desktop-produits-pro — 92/100 (FAIL)

- 1. Espacement vertical excessif entre la carte "bientôt" (sidebar) et la fin de la colonne — grand vide blanc sous la carte jusqu'au footer (section Hero/sidebar droite) : la sidebar se termine vers y=540 alors que le contenu gauche descend jusqu'à y=820, créant un déséquilibre de colonnes.
- 2. Espacement vertical très important entre le bloc "Limites, dites honnêtement" et le footer (~80px de vide au bas de la section principale, y=820–865) — rythme vertical incohérent par rapport aux marges du haut.
- 3. Colonne footer "COMPTE" très clairsemée (2 liens) face à "LE SITE" (6 liens) — grille du footer irrégulière, déséquilibre visuel entre colonnes (section Footer).
- 4. Numéros de la liste "Le parcours" (pastilles 1–4) : alignement vertical des pastilles légèrement haut par rapport au texte sur la ligne 2 (item 2, "Recevoir les dossiers…") — micro-défaut d'alignement.
- 5. Badge "bientôt" en minuscules sans majuscule ni accent, incohérent avec le style des autres labels ("PRODUIT · PRO" en capitales) — incohérence typographique (carte sidebar).
- 6. Hiérarchie faible : aucun CTA principal dans la colonne de gauche (le seul bouton "Explorer la base Intelligence" est dans la carte à droite) ; la section "Pour qui" n'a pas de mise en avant (simple paragraphe) malgré son rôle commercial.
- 7. Lien "Produits" actif : le soulignement rouge s'étend légèrement plus large que le texte (sous-ligne plus large que "Produits", zone nav header) — défaut mineur de style d'état actif.
- 8. Pas de débordement, pas de texte tronqué, pas de chevauchement détecté ; contraste global correct (seul point de vigilance : lien "Voir les tarifs"/"La méthode"/"Parler à un humain" en terracotta sur blanc, ratio ~4.5:1, limite acceptable mais à surveiller en petit corps).

### desktop-produits-studio — 91/100 (FAIL)

- 1. **Bouton "Explorer Intelligence" (header)** : risque de contraste texte blanc / fond terracotta #B05C3A ≈ 4.2:1, limite pour du petit texte — en réalité ici OK en gras, mais à vérifier ; défaut mineur.
- 2. **Badge "bientôt"** : texte gris clair sur fond beige, contraste faible (< 4.5:1) — carte latérale "Studio".
- 3. **Encart "Studio ouvre bientôt"** : texte sur fond beige très proche du fond de carte, séparation faible — carte latérale.
- 4. **Incohérence d'espacement** : grand vide entre le bas de l'encart "Limites, dites honnêtement" (~750px) et le début du footer (~800px) puis à nouveau un espace très important entre les colonnes du footer et la ligne de copyright — section footer, rythme vertical irrégulier.
- 5. **Colonne footer "LE SITE" déséquilibrée** : 6 liens vs "PRODUITS" 4 liens et "COMPTE" 2 liens, la colonne "COMPTE" laisse un grand vide à droite — grille footer irrégulière.
- 6. **Section principale courte vs colonne latérale** : la colonne de droite se termine à ~560px alors que le contenu gauche descend à ~750px, laissant un vide important sous la carte — section hero/produit.
- 7. **Copyright "© 2026"** : année future/erronée (incohérence de contenu) — footer.
- 8. **Lien "Produits" actif** : soulignement seul comme indicateur, le souligné terracotta fin sous le texte est peu visible (indicateur d'état faible) — navigation header.
- 9. **Étapes 1-4 du parcours** : pastilles numérotées très serrées verticalement, espacement identique mais hiérarchie visuelle faible face aux titres serif — section "Le parcours".
- 10. **Encart "Limites"** : bordure gauche terracotta + fond beige, mais la bordure n'entoure que partiellement visuellement (pas de bordure sur les autres côtés nette), rendu légèrement flottant — section "Limites, dites honnêtement".

### desktop-produits — 78/100 (FAIL)

- 1. **Grille irrégulière section Produits** : rangée 1 en 3 colonnes, rangée 2 en 2 colonnes larges — rupture de grille non justifiée visuellement, les cartes Pro et Studio ont des proportions très différentes des trois premières (section « Cinq produits, un seul ADN »).
- 2. **Déséquilibre de hauteur de cartes (rangée 1)** : la carte MRE a un texte plus court, laissant un grand vide entre le paragraphe et « Voir la fiche → » ; les liens ne sont pas alignés sur une même baseline entre les trois cartes.
- 3. **Cartes rangée 2 trop larges** : Pro et Studio s'étirent sur ~½ largeur chacune, lignes de texte très longues (~90+ caractères), lisibilité dégradée (section Produits).
- 4. **Hiérarchie faible des badges** : badges « bientôt » gris pâle peu contrastés sur fond blanc (contraste probablement < 4.5:1) — cartouches MRE, Invest, Pro, Studio.
- 5. **Points de couleur des cartes sans signification visible** : pastilles orange/bleu/vert/bleu foncé/violet en haut à droite de chaque carte, aucune légende — éléments décoratifs ambigus (section Produits).
- 6. **Incohérence d'espacement vertical** : grand vide entre la fin des cartes (y≈780) et le début du footer (bandeau beige vide y≈820–900) — respiration excessive non structurée.
- 7. **Tiret typographique incohérent** : « Ce site les présente ; » — point-virgule incorrect, devrait être deux-points (intro, sous le H1).
- 8. **Contraste sous-optimal des sous-titres orange** : « L'œil sur le marché », « Acheter depuis l'étranger », etc. en orange/terracotta sur blanc, taille ~15px — ratio limite (≈3.5:1), insuffisant pour du texte de corps.
- 9. **Footer très aéré sans structure** : énorme padding vertical entre les colonnes de liens et la ligne de copyright, colonne « COMPTE » limitée à 2 liens contre 6 pour « LE SITE » — déséquilibre (footer).
- 10. **Pied de page sans liens légaux** : absence de mentions légales / confidentialité / CGU, anormal pour un site vitrine marocain (footer, ligne copyright).
- 11. **Bouton « Explorer Intelligence » placé avant la présentation des produits** : CTA fort en header redondant avec la carte « en ligne » — placement discutable, mais surtout le bouton header et le badge « en ligne » créent deux points d'entrée concurrents sans distinction claire (header vs carte Intelligence).
- 12. **Alignement baseline header** : nav centrée verticalement mais soulignement « Produits » touche presque le bord inférieur du header — marge insuffisante sous l'onglet actif (header).
- 13. **Largeur de contenu non contrainte côté header** : le logo est à ~168px de la gauche mais le contenu principal commence aussi à ~168px alors que les cartes finissent à ~1270px ; cohérent, mais le footer gauche commence à ~168px avec un texte descriptif très court « La mémoire neutre du marché immobilier marocain. » coupé sur deux lignes sans nécessité (colonne trop étroite) — footer.

### desktop-publications-236-zones — 86/100 (FAIL)

- 1. Sommaire latéral non affublée d'état actif — aucun indicateur de section courante visible (colonne SOMMAIRE, haut droit) ; la navigation "Explorer" (La base publique, etc.) semble fonctionnelle mais sans survol visible sur la capture.
- 2. Espacement vertical important entre la section "Explorer" et la fin de la colonne latérale — grand blanc sous "Les services de décision" (colonne droite) qui déséquilibre la grille par rapport au contenu principal.
- 3. Marge gauche du contenu principal (titre "236 zones...") alignée à ~170px alors que le footer et la nav utilisent un conteneur plus large — légère incohérence d'alignement vertical gauche entre header/footer et l'article (comparer bord gauche "Tivela" nav vs "PUBLICATION · GÉOGRAPHIE").
- 4. Ligne de métadonnées sous le titre dense et peu hiérarchisée ("Publié le 15 décembre 2026 · observation au 14 décembre 2026 · base : scan n° 11 (17 118 observations, 236 zones résolues)") : interlignage serré, retour à la ligne mal maîtrisé, hierarchie faible.
- 5. Pastilles de villes ("Casablanca", "Rabat"...) : contrastes de bordure/fond très faibles (gris clair sur fond crème), lisibilité insuffisante en AA probable (bloc sous "Comment une zone est résolue").
- 6. Sommaire : liens soulignés en continu — surcharge visuelle, hiérarchie faible (colonne SOMMAIRE).
- 7. Lien "À lire ensuite : Prix affiché ≠ prix transigé..." souligné + couleur cuivre : contraste du texte gris "À lire ensuite :" faible sur fond crème (bas d'article).
- 8. Colonne latérale non sticky visible : sur une page longue, le sommaire disparaît au scroll (défaut UX, non vérifiable sur capture mais probable).
- 9. Espacement entre "← Toutes les publications" et le lien "À lire ensuite" trop serré comparé à la respiration du reste (fin d'article).
- 10. Footer : colonne COMTE mal alignée verticalement avec PRODUITS/LE SITE (bord gauche "Se connecter"/"Créer un compte" distant, grille irrégulière) ; libellé "COMTE" orthographié — vérifier s'il s'agit de "COMPTE".
- 11. Séparateur horizontal très long et clair dans le footer (ligne au-dessus du copyright) : quasi invisible, contraste insuffisant.

### desktop-publications-bande-honnete — 88/100 (FAIL)

- 1. **Sommaire sans lien actif/état** — colonne « SOMMAIRE » (sidebar droite) : les 4 entrées sont de simples liens soulignés, aucun indicateur de section courante (scroll-spy) ; hiérarchie de navigation latérale faible.
- 2. **Incohérence de guillemets/typographie** — corps d'article (« Un quartier peut cacher… ») : mélange de guillemets français « » et de guillemets droits "…" (« le prix moyen au m² », « le m² dans ce quartier est à X » avec parenthèses enropées), et apostrophes mixtes (’ vs ') visibles dans « Limites, dites telles quelles » (« l'article » en apostrophe droite, ailleurs courbe ’).
- 3. **Espacement après titre H2 incohérent** — « Ce que ça change en pratique » : le paragraphe colle davantage au titre qu'après « Un quartier peut cacher 5× d'écart » ; marges H2→p irrégulières entre sections.
- 4. **Espace insécable manquante / ponctuation** — métadonnées sous le H1 (« Publié le 15 décembre 2026 · observation au 14 décembre 2026 · base : scan n° 11… ») : les « · » sont collés de façon irrégulière et le bloc est dense, faiblement lisible ; même constat « 5 898 biens · 17 118 observations » (sidebar).
- 5. **Datation incohérente/suspecte** — « Publié le 15 décembre 2026 » et footer « © 2026 Tivela » : cohérent en interne, mais « observation au 14 décembre 2026 » publié le lendemain paraît non vérifié ; pas bloquant visuel mais signal de contenu.
- 6. **Sidebar « EXPLORER » déséquilibrée** — « Les services de décision » (dernier lien) n'a pas le même traitement que les deux premiers (« La base publique → » avec flèche, les autres sans) : incohérence de pattern de liens.
- 7. **Hiérarchie faible du lien retour** — « ← Toutes les publications » en bas d'article : lien peu visible (texte gris clair, faible contraste estimé < 4.5:1 sur fond crème), et trop proche du séparateur.
- 8. **Contraste des métadonnées** — ligne « Publié le … / base : scan n°… » en gris clair sur fond crème : contraste limite pour du texte d'information (estimé ~4:1).
- 9. **Grille footer irrégulière** — footer : colonne « COMPTE » n'a que 2 entrées contre 6 pour « LE SITE » et 5 pour « PRODUITS », laissant un grand vide vertical déséquilibré ; largeur de colonne marque (gauche) disproportionnée par rapport aux trois colonnes de liens.
- 10. **Emplacement « À lire ensuite »** — lien « 236 zones : la granularité du micro-marché » isolé sous le lien retour, sans carte ni encouragement visuel : CTA de rétention faible.
- 11. **Boutons header sans états visibles distincts** — « Se connecter » (outline) et « Explorer Intelligence » (rempli) : bonne hiérarchie, mais l'item actif « Publications » n'est différencié que par un souligné fin, faible affordance.
- 12. **Largeur de mesure du texte variable** — paragraphes de l'article rendus sur ~640px, mais certains (section « Ce que ça change en pratique ») montent en lignes plus longues (~700px) : mesure de ligne non uniforme, confort de lecture inégal.

### desktop-publications-prix-affiche-vs-transige — 88/100 (FAIL)

- 1. **Grande zone vide dans le footer** : importante espace blanc entre les colonnes de liens du footer (« Publications / Studio ») et la ligne de copyright — la hauteur du footer semble fixée indépendamment du contenu, créant un vide de ~200 px (Footer, entre les colonnes et « © 2026 Tivela »).
- 2. **Déséquilibre de grille dans le footer** : la colonne « COMPTE » (Se connecter / Créer un compte) est beaucoup plus courte que les autres et son libellé « Se connecter » n'est pas un lien visuellement distinct — incohérence avec la colonne « PRODUITS » qui a 5 items vs 2 pour « COMPTE » (Footer).
- 3. **Hiérarchie du sommaire latérale faible** : les liens « Sommaire » et les entrées sont tous du même corps/taille, seul le soulignement les distingue ; aucun état actif/section courante visible malgré le scroll de la page (Sidebar « Sommaire »).
- 4. **Ligne de méta-dense et peu hiérarchisée** : « Publié le 15 décembre 2026 · observation au 14 décembre 2026 · base : scan n° 11 (17 118 observations) » sur une seule ligne grise sans séparateurs visuels forts — lisibilité moyenne (En-tête de l'article).
- 5. **Lien « À lire ensuite » isolé et peu visible** : seul lien coloré de la zone, « La bande honnête : pourquoi un point unique ment » est en petit corps avec le libellé « À lire ensuite : » en texte brut — pas de carte ni de bloc de recommandation (Bas de l'article).
- 6. **Espacement incohérent entre sections** : l'espace avant « Limites, dites telles quelles » est plus grand qu'avant les titres « Ce que les re-postages révèlent » et « Comment lire une annonce avec cette grille » — rythme vertical irrégulier (Corps de l'article).
- 7. **Alignement du fil d'Ariana implicite** : le badge « PUBLICATION · MÉTHODE » est aligné sur la colonne de texte mais l'article n'a pas de breadcrumb ni de lien retour au-dessus du titre ; le retour « ← Toutes les publications » n'apparaît qu'en bas (En-tête de l'article vs bas de page).
- 8. **Contraste des liens du sommaire** : liens gris bleuté soulignés sur fond crème — ratio de contraste proche du seuil AA, insuffisant pour du texte de petite taille (Sidebar).
- 9. **Boutons header non alignés verticalement** avec le logo : « Se connecter » (contour) et « Explorer Intelligence » (plein) ont des hauteurs proches mais leurs marges diffèrent légèrement, l'ensemble paraît désaxé par rapport à la baseline du logo « Tivela » (Header).
- 10. **« Explorer Intelligence » surdimensionné par rapport au reste de la nav** : il capte plus d'attention que le lien actif « Publications » (souligné) — concurrence hiérarchique (Header).
- 11. **Largeur de colonne article vs sidebar** : la colonne de texte est très large (~680 px) pour une interlignage court, lines longues (~85–95 caractères) supérieures à la longueur de ligne confortable (~65–75) (Corps de l'article).

### desktop-publications — 82/100 (FAIL)

- 1. **Badges catégorie étirés sur toute la largeur** : dans les 3 cartes de publication ("MÉTHODE", "MARCHÉ", "GÉOGRAPHIE"), le fond peach du badge s'étend sur toute la largeur de la carte au lieu d'épouser la largeur du texte — le libellé est un petit texte à gauche avec un long rectangke vide. Défaut visuel majeur (section Publications, cartes d'articles).
- 2. **Dates incohérentes / futures** : "15 décembre 2026" sur les 3 articles — daté dans le futur, probablement une donnée de test non remplacée (section Publications, métadonnées des cartes).
- 3. **Grille irrégulière de la rangée de cartes** : 2 cartes côte à côte puis 1 carte pleine largeur seule — rupture de rythme de grille sans justification éditoriale visible ; la 3e carte occupe 2 colonnes avec beaucoup d'espace vide à droite du texte (section Publications, carte "236 zones").
- 4. **Hiérarchie faible entre titres et texte** : le titre de la 3e carte ("236 zones…") a la même taille apparente que les titres des 2 premières cartes mais la carte étant plus large, le texte s'étale sur une seule ligne très longue (~90 caractères), mauvaise lisibilité (section Publications, carte Géographie).
- 5. **Espacement vertical incohérent dans le footer** : grand vide (~150px) entre les colonnes de liens et la ligne de copyright, alors que le haut du footer est compact ; le bloc logo/tagline "La mémoire neutre…" est visuellement décentré verticalement par rapport aux colonnes (footer).
- 6. **Section vides / marge excessive** : zone beige entre la fin des cartes (~y=780) et le contenu du footer (~y=910) avec aucun contenu — grande zone morte (transition section Publications → footer).
- 7. **Contraste limite du texte de description** : le paragraphe d'intro et les extraits des cartes en gris moyen (#8a8a8a estimé) sur fond blanc/beige — contraste probablement < 4.5:1 (intro "Chaque publication date ses données…" et extraits de cartes).
- 8. **Métadonnées peu hiérarchisées** : "15 décembre 2026 · 4 min de lecture" en gris clair très proche de la description en dessous — même taille/couleur quasi identique, distinction faible (les 3 cartes).
- 9. **Bouton "Lire l'article" style ghost très discret** : bordure fine grise, faible affordance cliquable, et position incohérente verticalement entre cartes (aligné au flux plutôt qu'aligné en bas de carte — visible si les extraits ont des longueurs différentes) (section Publications).
- 10. **Pas d'état hover visible ni indication de lien sur les titres d'articles** : les titres ne semblent pas cliquables (pas de couleur lien ni soulignement), seul le bouton porte l'action (section Publications).

### desktop-services — 86/100 (FAIL)

- 1. **Hiérarchie faible dans le hero** — le titre h1 ("Le travail de décision, facturé au moment du risque.") et l'eyebrow "SERVICES" sont alignés à gauche sur ~55% de largeur seulement ; la colonne droite du hero est vide, déséquilibrant la composition (section hero).
- 2. **Cartes en grille irrégulière** — hauteur inégale par rangée : "DPA International (EN)" a un grand espace vide entre ses 3 puces et le bouton "Commander" (la carte s'aligne sur la carte voisine plus haute), laissant un blanc important (rangée 2, colonne droite). Même problème pour "API & études sur devis" (rangée 4, droite) et "Pro Étalonnage" (rangée 3, droite) : boutons flottants mal ancrés.
- 3. **Bouton CTA non hiérarchisé** — tous les boutons "Commander" sont des outline gris identiques ; aucune variante primaire/secondaire, et le CTA principal de la page (commander une prestation) est moins visible que "Explorer Intelligence" du header (toutes les cartes).
- 4. **Interligne/typographie des sous-titres de cartes** — "abonnement mensuel · résiliable chaque mois · pour cabinets et fédérations d'agences" : texte petite taille (≈13px) et gris clair, contraste limite sur fond blanc (WCAG AA probablement non atteint) ; idem pour "prestation ponctuelle · 48 h ou remboursé..." (cartes Essentiel, Approfondi, MRE, International).
- 5. **Puces en gras incohérent** — certains items de liste sont en gras ("tout l'Essentiel", "tout l'Étalonnage", "20 dossiers/mois", "5 dossiers Essentiels co-brandés/mois") et d'autres non dans la même carte (cartes Approfondi, Pro Étalonnage, Pro Cabinet) : mélange de poids de police non justifié.
- 6. **Prix hétérogènes** — "690 DH", "1 290 DH", "sur devis" mélangent formats et couleurs identiques ; "≈ 490 €" (carte DPA International) introduit une devise différente sans explication de conversion (rangée 2, colonne droite).
- 7. **Liens texte du footer de section** — "Intelligence" et "page tarifs" soulignés mais faible indice visuel au repos ; la phrase coupée en deux lignes ("le récapitulatif / des délais") suggère une largeur de conteneur trop étroite (bloc sous la grille).
- 8. **Espacement vertical excessif du footer** — grand vide entre les colonnes de liens et la ligne de copyright (~150px de blanc) (section footer).
- 9. **Footer : colonne "PRODUITS" déséquilibrée** — 5 liens vs 6 pour "LE SITE", 2 pour "COMPTE" ; grande zone blanche sous "Se connecter / Créer un compte" (footer, colonne droite).
- 10. **Navigation active ambiguë** — "Services" est souligné en orange comme page active, mais le lien "Tarifs" coexiste avec une page entière de tarifs de services : risque de duplication d'arborescence (header).
- 11. **Espacement interne des cartes incohérent** — les cartes à 3-5 puces gardent le même padding mais le bouton est positionné à la suite du flux : les boutons ne sont jamais alignés verticalement au sein d'une rangée (grille complète).
- 12. **Pas d'état de survol/repère visible sur les titres de cartes** — les titres ne sont pas cliquables et aucune carte n'est interactive ; seul le bouton est actionnable, ce qui réduit la zone cliquable mobile (toutes les cartes).

### desktop-tarifs — 87/100 (FAIL)

- 1. **Alignement de la colonne PRIX** — Tableaux "Prestations ponctuelles" et "Abonnements" : les prix ne sont ni alignés à gauche ni à droite de façon cohérente ("690 DH", "1 290 DH", "sur devis" apparaissent à des positions x légèrement différentes), ce qui casse la lisibility en balayage vertical d'une colonne chiffrée.
- 2. **Désalignement vertical GARANTIE / Commander** — Mêmes tableaux : dans chaque ligne, le texte de garantie et le lien "Commander" sont décalés verticalement (le lien passe sous la ligne de base, p.ex. "48 h ou remboursé" / "Commander" désaxés par rapport au prix), rendant les rangées visuellement bancales.
- 3. **Incohérence de densité entre les deux tableaux** — Le tableau "Abonnements" a des hauteurs de ligne plus compactes que "Prestations ponctuelles" (padding différent), donnant deux grilles au rythme visuel distinct sur une même page.
- 4. **Gros vide blanc avant le footer** — Section sous le paragraphe "Aucun prix négocié…" : importante zone vide entre la fin du contenu et la ligne de séparation du footer (~150px+), ressemblant à un bloc manquant ou à un espacement non maîtrisé.
- 5. **Copyright daté 2026** — Footer : "© 2026 Tivela" — année future, incohérence de contenu crédible.
- 6. **Hiérarchie faible des liens "Commander"** — Les 8 CTA principaux de la page sont de simples liens texte soulignés en brun, sans bouton ni bouton secondaire ; aucune mise en avant tarifaire (pas de plan recommandé, pas de badge "populaire").
- 7. **Contraste insuffisant du texte secondaire** — Sous-titres de services ("tout acheteur sur un bien identifié", "investisseurs et futurs acheteurs") en gris clair sur fond blanc/crème, proche du seuil WCAG AA (≈4:1).
- 8. **En-têtes de colonnes trop faibles** — "SERVICE / PRIX / GARANTIE" en petites capitales gris très clair sur fond blanc : contraste limite et poids hiérarchique insuffisant par rapport aux données.
- 9. **Colonne GARANTIE mal exploitée** — Le prix "≈ 490 €" est mélangé dans la colonne garantie ("96 h ou remboursé · ≈ 490 €") pour "DPA International (EN)" : information tarifaire placée dans la mauvaise colonne.
- 10. **Duplication de l'entrée "API & études sur devis"** — Présente dans les deux tableaux avec contenu quasi identique : redondance non traitée visuellement (aucun groupement ni note).
- 11. **Paragraphe intro non justifié à la grille** — Le texte d'intro sous le H1 occupe ~55% de la largeur disponible, laissant un grand vide à droite non compensé (pas d'élément compagnon, pas d'illustration).

### mobile-a-propos — 84/100 (FAIL)

- 1. **Navigation mobile non vérifiable / potentiellement non fonctionnelle** — le bouton hamburger (header, haut droit) est présent mais son état ouvert n'est pas démontrable sur une capture statique ; aucun lien de navigation primaire n'est accessible sans lui. Risque élevé si le menu ne s'ouvre pas correctement.
- 2. **Espace vide anormalement important avant le footer** — grande zone blanche (~400px) entre le lien « Voir la méthode complète → » et le footer ; rupture visuelle et gaspillage d'espace, probable marge/padding erroné.
- 3. **Incohérence d'espacement entre cartes** — section « Nos principes » : l'espacement vertical entre les cartes varie légèrement (les cartes « Sourcé et daté », « La bande honnête », « Vendre le travail » semblent plus resserrées que « Gratuit, pour toujours » ou « Indépendance »). Grille irrégulière.
- 4. **Typographie : guillemets incohérents** — section « Sourcé et daté » utilise « — » avec guillemets français, tandis que « Dire les limites » utilise « bientôt » avec un mélange guillemet ouvrant français et fermant right-quote (»). Incohérence de ponctuation typographique.
- 5. **Format « 5x »** — paragraphe d'introduction : « 5x » sans espace ni exposant (5×) ; incohérent avec les conventions typographiques françaises utilisées ailleurs (guillemets, tirets cadratins).
- 6. **Alignement footer** — colonne « COMPTE » (Se connecter / Créer un compte) est alignée à gauche sous « LE SITE » au lieu d'aligner avec la colonne « PRODUITS » ; le bloc semble flotter sans symétrie claire dans la grille du footer.
- 7. **Hiérarchie faible du lien CTA** — « Voir la méthode complète → » est le seul CTA de la page mais il est rendu comme simple lien souligné inline, faible en poids visuel comparé aux titres ; bouton attendu.
- 8. **Marge interne inégale dans les cartes** — certaines cartes ont plus de padding haut/bas que d'autres (comparer « Prix affiché ≠ prix transigé » à « Couverture, dite telle quelle »), sensation d'irrégularité.
- 9. **Copyright futuriste suspect** — footer : « © 2026 Tivela » ; année potentiellement erronée ou codée en dur.

### mobile-accueil — 84/100 (FAIL)

- 1. **Menu hamburger non fonctionnel / navigation mobile absente** — Header (haut de page) : le bouton hamburger est visible mais aucun menu déroulant n'est ouvert ou visible dans la capture ; impossible de vérifier l'accès aux liens de navigation sur mobile. Si le menu ne s'ouvre pas, c'est bloquant.
- 2. **Mauvaise césure / espace insécable manquant dans le titre H1** — Section Hero : « 17\n118 observations » — le nombre « 17 118 » est coupé entre deux lignes (« 17 » en fin de ligne, « 118 » en début de ligne suivante). Il faut une espace insécable ou `white-space: nowrap` sur les nombres.
- 3. **Hiérarchie faible dans les cartes produits** — Section « La famille de produits » : le badge « en ligne » / « bientôt » est placé au-dessus du titre de la carte, ce qui perturbe la lecture attendue (titre → statut). Le badge en gras noir « bientôt » attire plus l'attention que le titre du produit dans certaines cartes.
- 4. **Contraste insuffisant du lien « Voir la fiche → »** — Cartes produits (Intelligence, MRE, Invest, Pro, Studio) : le lien orange/terracotta sur fond crème clair est de faible contraste, particulièrement en petit corps de texte — problème d'accessibilité WCAG probable (< 4.5:1).
- 5. **Cartes incohérentes en densité** — Section « La famille de produits » : la carte « Intelligence » a une bordure supérieure épaisse orange et un fond légèrement différent (état actif), tandis que les autres cartes ont une bordure fine — cohérent avec l'état « en ligne », mais la différence visuelle est subtile et repose surtout sur le badge ; risque de confusion.
- 6. **Espacement vertical irrégulier entre cartes** — Section « La famille de produits » : les cartes « MRE », « Invest », « Pro » et « Studio » semblent collées avec un interlettrage/espacement plus serré que l'écart entre « Intelligence » et « MRE » ; rythme vertical à harmoniser.
- 7. **Chevauchement possible des badges** — Cartes MRE/Invest/Pro/Studio : le badge « bientôt » en gras noir dense paraît visuellement plus lourd que le badge « en ligne » (fond vert clair), créant une asymétrie de traitement des statuts.
- 8. **Footer : section « COMPTE » isolée** — Footer : « Se connecter » et « Créer un compte » forment une troisième colonne/titre en dessous des deux colonnes « LE SITE » et « PRODUITS », créant une grille déséquilibrée (2 colonnes + 1 bloc décalé).
- 9. **Texte de disclaimer dense** — Section « Les chiffres, sourcés » : le paragraphe « Chiffres d'observation de la base Intelligence — datés, sourcés, affichés avec leurs limites sur intelligence.tivela.ma » est en petit texte centré, faible hiérarchie, URL difficile à tapoter sur mobile.
- 10. **Boutons CTA non alignés en largeur** — Hero et CTA final : le bouton primaire « Découvrir les produits » et le bouton secondaire « La méthode » (idem « Voir les dossiers & tarifs » / « Nous contacter ») ne partagent ni largeur ni alignement vertical cohérent ; sur mobile, il serait préférable de les empiler en pleine largeur.
- 11. **Titre H1 très long sur mobile** — Hero : « Voir le marché tel qu'il est, avant d'y engager votre argent. » occupe 3 lignes avec des césures naturelles acceptables, mais la taille réduit fortement la zone de contenu ; à vérifier avec un `clamp()` typographique.
- 12. **Pas de preuve visuelle** — Toute la page est purement textuelle : aucune image, icône ou illustration (hors logo). Pour un site immobilier, cela affaiblit l'attrait visuel — pas un défaut de bug, mais un déficit de qualité perçue.

### mobile-connexion — 82/100 (FAIL)

- 1. **Liens "Se connecter →" sur cartes marquées "bientôt"** — les cartes Espace MRE, Invest, Pro et Studio affichent un lien de connexion actif alors que le badge indique "bientôt" (section cartes espace client). Incohérence fonctionnelle : soit lien désactivé, soit mention "ouvrir bientôt".
- 2. **Hiérarchie faible du lien "Créer un compte Tivela"** — le lien souligné se coupe sur deux lignes ("Créer un compte / Tivela") dans le paragraphe de fin de section hero ; le soulignement continu rend la lecture hachée.
- 3. **Zone vide importante avant le footer** — grand espace vide (~150-200px) entre le paragraphe "Pas encore de compte…" et le bloc logo footer (section footer, haut). Espacement vertical anormal / bloc probablement vide.
- 4. **Puces colorées sans signification explicite** — les pastilles (orange, bleu, vert, bleu foncé, violet) en haut à droite de chaque carte n'ont aucune légende ; valeur informationnelle nulle, risque de confusion accessibilité (section cartes).
- 5. **Footer : colonne "LE SITE" déséquilibrée** — 6 liens dans "LE SITE" vs 5 dans "PRODUITS" puis bloc "COMPTE" seul sous la colonne gauche ; grille irrégulière, blanc résiduel sous "PRODUITS" (footer, grille 2 colonnes).
- 6. **Contraste faible du texte gris sur fond crème** — "La mémoire neutre du marché immobilier marocain." et les liens du footer en gris clair sur fond beige (#f5f0e8 environ) : ratio probablement < 4.5:1 (footer).
- 7. **Badge "bientôt" peu contrasté** — texte gris moyen sur pastille grise très claire, faible différentiation avec le fond de la carte (cartes MRE/Invest/Pro/Studio).
- 8. **Répétition visuelle monotone sans état différencié** — les 4 cartes "bientôt" sont identiques à la carte active hormis la pastille et la couleur du point ; aucun style "désactivé" (opacité, bordure pointillée) pour signaler l'indisponibilité (section cartes).
- 9. **Espacement intérieur des cartes hétérogène** — l'écart entre le badge et le titre varie légèrement selon les cartes (Espace Intelligence vs Espace Studio) ; rythme vertical à harmoniser.
- 10. **Menu hamburger sans preuve d'état** — bouton présent seul en header mobile ; rien n'indique dans la capture un menu déroulant fonctionnel, à vérifier (header).

### mobile-contact — 88/100 (FAIL)

- 1. Lien externe non pertinent pour un site immobilier : « github.com/Vitalcheffe » comme canal de contact presse/partenariats (section « Presse, partenariats, études ») — incohérence de crédibilité pour un site vitrine immobilier Maroc.
- 2. Copy incohérente avec le domaine : « d'Intelligence », « canal de suivi dédié », « issue GitHub » — vocabulaire produit/SaaS, aucune référence immobilière dans la page Contact (toute la section CONTACT).
- 3. Espacement très irrégulier : grand vide (~150-200px) entre le bloc pointillé et le début du footer (transition section contact → footer) ; zone visuellement vide/cassée.
- 4. Le bloc pointillé « Aucun numéro de téléphone… » a un padding intérieur plus large à gauche que les 3 cartes au-dessus (titre décalé par rapport aux autres cartes) — alignement gauche incohérent.
- 5. Contraste faible probable du lien « auth.tivela.ma » en orange sur fond blanc de carte (lien plus clair que le lien « intelligence.tivela.ma », deux styles de lien différents : l'un souligné, l'autre non) — incohérence typographique des liens.
- 6. Footer : colonne « LE SITE » (6 liens) déséquilibrée face à « PRODUITS » (5 liens) puis bloc « COMPTE » en dessous créant une grille asymétrique — mineur mais visible.
- 7. Menu hamburger présent sans libellé ni aria-label visible ; état fermé uniquement sur la capture — impossible de valider la navigation mobile (non bloquant mais non vérifiable).
- 8. Phrase d'accroche avec formulation ambiguë « traitées publiquement quand elles servent tout le monde » — lisibilité faible, phrase longue sur 4 lignes avec veuves/orphelines (monde. seul en début de bloc visuel).
- 9. Tiret cadratin « — » utilisé après les liens avec espacement incohérent (espace avant/après variable selon les cartes).
- 10. Copyright « © 2026 » — année futuriste probablement erronée (footer).

### mobile-exemples — 87/100 (FAIL)

- 1. **Menu hamburger sans état visible** – Header : le bouton burger est présent mais aucun lien de navigation n'est visible sur la capture ; impossible de vérifier son fonctionnement, et aucune navigation alternative (liens inline) n'existe sur mobile. Risque de navigation cassée/inaccessible.
- 2. **Coupure de mot suspecte** – Carte « 1. L'audit de l'annonce » : le texte affiche « re-po stages » (césure bizarre « re-postages » coupée avec espace parasite), suggérant un problème de rendu ou de copie du texte.
- 3. **Absence de CTA principal** – Fin de la section contenu : le paragraphe renvoie vers intelligence.tivela.ma via un simple lien texte souligné ; aucun bouton d'action visible, hiérarchie d'action faible pour une page vitrine.
- 4. **Interlettrage du corps de texte trop large** – Paragraphes d'intro et cartes : le tracking important appliqué au texte de corps réduit la lisibilité et crée des lignes visuellement « creuses » (ex. « d'observation publiques »).
- 5. **Copyright incohérent** – Footer : « © 2026 Tivela » — année future, incohérence de contenu (devrait être l'année en cours).
- 6. **Déséquilibre de la grille footer** – Footer : colonne « LE SITE » (6 liens) vs « PRODUITS » (5 liens) puis bloc « COMPTE » isolé sous la colonne gauche ; la répartition deux colonnes + bloc orphelin casse la régularité de la grille.
- 7. **Incohérence typographique cartes** – Titres de cartes (« 1. L'audit… » à « 6. Le plan… ») en gras noir, mais l'eyebrow « EXEMPLES » et les labels footer en majuscules espacées : deux systèmes de labels coexistent sans logique claire (mineur).
- 8. **Grand espace vide au-dessus du footer** – Entre le paragraphe de clôture et le bloc footer (zone beige claire), un vide important (~300px) sans contenu, donnant l'impression d'une section vide/cassée.
- 9. **Contraste des liens footer** – Liens « À propos », « Méthode », etc. en gris clair sur fond beige : contraste probablement < 4.5:1, insuffisant pour le texte de taille normale (WCAG AA).

### mobile-methode — 92/100 (FAIL)

- 1. Navigation mobile : le header affiche uniquement un bouton hamburger sans aucun état de menu visible ni libellé accessible (aria-label non vérifiable visuellement) — aucune preuve que le menu fonctionne ; zone à risque à tester (Header, haut de page).
- 2. Footer : grande zone vide (≈200px de blanc) entre le bord supérieur du footer et le bloc logo Tivela — espacement vertical anormal (Footer, haut).
- 3. Footer : colonnes "LE SITE" (6 liens) et "PRODUITS" (4 liens) déséquilibrées, laissant un grand vide sous "Studio" avant le bloc "COMPTE" — grille irrégulière (Footer, colonnes lien).
- 4. Footer : les blocs "LE SITE/PRODUITS" puis "COMPTE" créent une hiérarchie ambiguë — "COMPTE" apparaît sous la colonne de gauche, on ne sait s'il appartient à une 3e colonne ou empilé (Footer).
- 5. Cartes 01–06 : grande disparité de hauteur entre cartes (carte 03 beaucoup plus courte que 04), rythme visuel irrégulier en colonne unique — acceptable mais à harmoniser (Section Méthode, cartes).
- 6. Typographie : le corps de texte du chapô et des cartes utilise une police sans-serif très grande par rapport aux titres serif ; l'ampleur du contraste de tailles (H1 ≈ 40px vs body ≈ 22px) crée une hiérarchie un peu déséquilibrée sur mobile (Section intro).
- 7. "Prix affiché ≠ prix transigé" : le caractère ≠ dans un titre en serif gras peut être mal rendu selon les fallbacks de police — à vérifier (Carte 04).
- 8. Pas de CTA ni lien contextuel après la section "Ce que Tivela peut / ne peut pas établir" — fin de contenu brut avant le footer, opportunité manquée mais pas un défaut bloquant.
- 9. Contraste : le texte "MÉTHODE" en orange terracotta sur fond crème est petit et en capitales espacées — contraste correct mais limite pour le style eyebrow sur mobile (Section intro).
- 10. Footer : copyright "© 2026" — année prospective, cohérence éditoriale à confirmer (Footer, bas).

### mobile-page-inexistante-qa — 82/100 (FAIL)

- 1. Hiérarchie faible entre les deux boutons secondaires : « Voir les produits » et « Nous contacter » ont un style identique sans bouton primaire/secondaire distinct visible — section hero 404. (Mineur, choix de design discutable.)
- 2. Déséquilibre de grille footer : colonne « LE SITE » contient 6 liens tandis que « PRODUITS » n'en contient que 5, laissant un vide sous « Studio » face à « Contact » — section footer, blocs colonnes.
- 3. Espacement vertical excessif entre la fin du hero 404 et le logo Tivela du footer : grand zone vide (~200px) sans contenu entre la bordure de séparation et le logo — transition hero/footer.
- 4. Titre 404 avec césure de ligne mal maîtrisée : « Cette page n'existe / pas — ou plus. » — la coupure isole « pas » en début de ligne 2, typographiquement peu élégant — section hero.
- 5. Aucune mention légale (mentions, confidentialité) dans le footer : seulement « LE SITE », « PRODUITS », « COMPTE » — section footer bas.
- 6. Copyright « © 2026 » (année future/erronée potentiellement) — section footer bas.
- 7. Menu hamburger présent mais contenu non vérifiable sur la capture ; risque si le menu mobile n'est pas fonctionnel — header. (À confirmer.)
- 8. Contraste du texte « © 2026 Tivela — données observées… » gris clair sur fond beige : ratio probablement < 4.5:1 — section footer bas.

### mobile-produits-intelligence — 88/100 (FAIL)

- 1. **Interlignage excessif du paragraphe d'intro** — section hero : le texte descriptif ("La base publique qui observe…") a un line-height très élevé (~1.9), rendant la lecture disjointe et créant un bloc de texte visuellement incohérent avec le reste de la page.
- 2. **Hiérarchie plate entre "Pour qui", "Le parcours", "Limites"** — ces trois titres de section ont la même taille/pondération que des sous-titres ; aucune différenciation visuelle (pas de séparation, d'icône ou d'espacement accru), la page paraît être un flux continu.
- 3. **Espacement irrégulier entre sections** — grand vide sous le hero (~90px) avant "PRODUIT · INTELLIGENCE", puis espacement resserré entre "Pour qui" et "Le parcours" : rythme vertical incohérent.
- 4. **Burger menu non démontré fonctionnel** — la capture mobile montre un bouton hamburger en haut à droite mais aucun menu ouvert ni test ; le bouton a un padding généreux mais aucune trace de navigation principale hors menu (risque : navigation mobile dépendante d'un JS non vérifié).
- 5. **Badge "en ligne"** — contraste correct, mais aligné à gauche seul dans la carte sans libellé associé ("Produit en ligne" ?) : sens ambigu pour un nouvel utilisateur.
- 6. **Écart typographique entre titres serif et corps sans-serif** — cohérent, mais le corps de texte utilise une taille relativement grande (~19-20px) dans l'intro et plus petite dans le bloc "Limites" : deux échelles de corps de texte sur la même page.
- 7. **Numéros du parcours** — les pastilles 1-4 sont bien alignées mais le texte des étapes n'est pas optiquement centré verticalement sur la pastille (étape 2 et 4, texte sur deux lignes décale l'alignement).
- 8. **Liens "Voir les tarifs / La méthode / Parler à un humain"** — empilés sans séparateur ni icône, ressemblent plus à du texte qu'à des actions ; la hiérarchie avec le bouton principal "Explorer Intelligence" est correcte mais ces liens secondaires manquent d'affordance (flèche ou underline).
- 9. **Footer : colonne "LE SITE" plus longue que "PRODUITS"** — déséquilibre de grille (6 items vs 5) laissant un vide sous "Studio", puis section "COMPTE" collée sous la colonne gauche uniquement : répartition irrégulière.
- 10. **Mention copyright inhabituelle** — "© 2026" : année future, à vérifier/corriger ; et le slogan "Aucun mur sur les données publiques" sans ponctuation finale incohérente avec le reste du texte.
- 11. **Bloc "Limites"** — la bordure gauche orange et le fond beige sont bien rendus, mais l'espacement interne haut/bas (~24px) diffère de celui de la carte CTA (~28px) : padding non uniformisé entre composants.
- 12. **Aucun skip-link ni retour en haut visible** — page longue en mobile, aucune ancre de navigation après le hero.

### mobile-produits-invest — 78/100 (FAIL)

- 1. **Énorme espace vide entre la carte CTA et le footer** — la zone beige entre « Parler à un humain » et le logo Tivela du footer fait plusieurs centaines de px sans aucun contenu ; mauvaise gestion de padding/margin (section CTA → footer).
- 2. **Badge « bientôt » peu lisible** — texte gris clair sur fond gris très clair, contraste probablement < 4.5:1 (carte CTA).
- 3. **Lien « invest.tivela.ma » en gris clair** — contraste insuffisant sur fond blanc de la carte (carte CTA).
- 4. **Mention « invest.tivela.ma » sans lien cliquable visible** — un domaine affiché en texte brut alors que la page parle d'un produit qui « ouvre bientôt » : lien mort ou absent (carte CTA).
- 5. **Incohérence de nommage produit** — la page s'intitule « Invest » mais le CTA principal dit « Explorer la base **Intelligence** » et le footer liste « Intelligence » et « Invest » comme deux produits distincts ; risque de confusion de hiérarchie (CTA + footer).
- 6. **Numéros de liste sans libellé de section relié** — les pastilles 1–4 (« Le parcours ») sont bien alignées mais l'espacement vertical entre items 2/3/4 est irrégulier (interligne 2 lignes vs 1 ligne sans marge compensatoire) (section « Le parcours »).
- 7. **Menu burger sans état visible** — icône seule, aucun label ; conformité/accessibilité douteuse, et impossible de vérifier son fonctionnement (header).
- 8. **Aucun fil d'Ariane ni lien de retour** — page produit profonde sans navigation secondaire hors footer (haut de page).
- 9. **Footer très dense, colonnes « LE SITE » / « PRODUITS » déséquilibrées** — 6 liens vs 4, puis section « COMPTE » isolée créant un vide vertical à droite (footer).
- 10. **Copyright « © 2026 »** — année futuriste probablement en dur/erronée (footer bas).
- 11. **Hiérarchie faible dans « Limites, dites honnêtement »** — l'encadré utilise la même taille de texte que le corps, seul un bord gauche orange le distingue ; pas de titre ou d'icône (section Limites).

### mobile-produits-mre — 84/100 (FAIL)

- 1. **Navigation mobile absente/cassée** — Header : le burger (☰) est présent mais son comportement est incertain ; aucune trace de menu ouvert ou de lien principal visible dans la capture. Si le menu ne s'ouvre pas ou est vide, c'est bloquant sur mobile.
- 2. **Hiérarchie faible / section en attente** — Carte CTA (encart "bientôt" / mre.tivela.ma) : le produit est marqué indisponible, ce qui affaiblit la valeur de la page ; le badge "bientôt" et le domaine en gris clair ont un contraste faible.
- 3. **Contraste insuffisant** — Badge "bientôt" : texte brun/gris sur fond crème, ratio probablement < 4.5:1.
- 4. **Contraste insuffisant** — Texte "mre.tivela.ma" en gris clair sous le badge, difficilement lisible.
- 5. **Espacement incohérent** — Grand vide (≈200px) entre le bas de la carte CTA et le début du footer : rupture de rythme visuelle anormale.
- 6. **Incohérence de contenu** — Footer : "© 2026" alors que la page semble décrire un produit à venir ; date de copyright dans le futur, signal de contenu non finalisé.
- 7. **Incohérence typographique** — Intro : mélange de graisses dans un même paragraphe courant ("livré sous 96 h ou remboursé" rendu en gras au milieu du texte normal) sans logique hiérarchique claire — style sémantique ou artefact de rendu.
- 8. **Grille irrégulière (footer)** — Colonne "LE SITE" (6 liens) vs "PRODUITS" (5 liens) vs "COMPTE" rejeté en dessous sur une seule colonne : déséquilibre et alignement vertical non harmonisé ; grande zone blanche à droite de "COMPTE".
- 9. **Alignement** — Liste "Le parcours" : les pastilles numérotées (1–4) ne sont pas alignées sur une ligne de base commune avec les textes multi-lignes (items 2 et 4), pastille calée en haut plutôt que centrée — léger mais visible.
- 10. **Bouton/liens mal hiérarchisés** — Carte CTA : trois liens texte (Voir les tarifs / La méthode / Parler à un humain) empilés sans séparateur visuel clair ni espacement suffisant entre le bouton principal et le séparateur fin.
- 11. **Espacement incohérent** — Section "Limites, dites honnêtement" : l'encart bordé gauche orange a un padding intérieur généreux mais un espacement réduit avec la carte CTA en dessous, contrairement aux grandes marges utilisées ailleurs.

### mobile-produits-pro — 90/100 (FAIL)

- 1. **Badge « bientôt »** (carte CTA, section card) : texte gris clair sur fond crème très pâle — contraste faible, illisible pour un badge de statut important.
- 2. **Espacement vertical excessif** entre la carte CTA (fin du bloc « Parler à un humain ») et le début du footer — grand vide (~150px+) qui casse le rythme de la page.
- 3. **Copyright footer** (« © 2026 Tivela… ») : gris très clair sur fond crème — contraste insuffisant pour un texte légal/petit corps.
- 4. **Paragraphe d'introduction** : césures/mécanique de retour à la ligne maladroite — « co-brandés » coupé en « co-/brandés » et « 4 / 900 DH/mois » séparé de son prix, rendant la lecture des tarifs confuse.
- 5. **Incohérence de blocage de ligne dans l'intro** : « plans Étalonnage 1 900 DH/mois » — le nom du plan et son prix se retrouvent séparés visuellement (« plans » en fin de ligne, prix en début de ligne suivante) ; faible hiérarchie pour des données commerciales clés.
- 6. **Colonne COMPTE du footer** : seule colonne sans équivalent à droite (LE SITE/PRODUITS en 2 colonnes, COMPTE isolé à gauche sous LE SITE) — grille irrégulière, déséquilibre visuel du footer.
- 7. **Lien « MRE » footer** : acronyme non explicité, cohérence douteuse avec le reste des labels (« Intelligence », « Invest », « Studio ») — clarté faible.
- 8. **Numéros 1–4 du parcours** : alignement vertical des pastilles avec leur texte légèrement décalé (pastille plus haute que la première ligne du texte) — micro-défaut d'alignement sur les items 2 et 3.
- 9. **Pas de lien direct vers les plans Pro** dans le corps de page : les prix (1 900 DH / 4 900 DH) mentionnés dans l'intro ne sont pas cliquables ni reliés au lien « Voir les tarifs » plus bas — navigation commerciale faible.
- 10. **Bouton burger header** : bordure grise très pâle et icône fine sur fond blanc — affordance/tap-target visuellement faible sur mobile.

### mobile-produits-studio — 91/100 (PASS)

- 1. **Zone vide importante** entre la carte CTA ("Explorer la base Intelligence") et le footer : espace mort d'environ 300–400px qui donne une impression de page inachevée ou de section manquante.
- 2. **Titre H1 avec tiret cadratin en début de ligne 2** : « Studio — La vérité / sur un terrain » — la césure place le tiret en fin de ligne 1 mais « sur un terrain » seul sur la ligne 2 crée un équilibre typographique discutable ; une `text-wrap: balance` améliorerait la composition.
- 3. **Badge « bientôt »** : contraste du texte gris-brun sur fond crème faible, taille petite (~13px) — lisibilité limite pour un badge d'état important.
- 4. **Menu burger sans libellé ni aria-label visible** : accessibilité mobile perfectible (icône seule dans un bouton).
- 5. **Espacement vertical du footer** : colonne « COMPTE » (Se connecter / Créer un compte) très détachée des deux colonnes précédentes ; la hiérarchie du footer gagnerait à être resserrée ou en accordéon mobile.
- 6. **Chip « studio.tivela.ma »** : présenté comme texte brut, non cliquable et non souligné — ambiguïté (lien ou label ?).
- 7. **Étape 2** : « (sur devis, sous 48 h) » — parenthèse coupée entre les lignes (« sous 48 h » seul), légère rupture de lecture.
- 8. **Le menu burger est ouvert par défaut sur la capture** ? Non visible — mais aucune trace du contenu du menu : impossible de valider la navigation mobile elle-même (défaut de test, pas visuel).
- 9. **Contraste du texte descriptif** (gris moyen sur crème) : correct mais proche du seuil AA pour les petits corps ; à vérifier.

### mobile-produits — 82/100 (FAIL)

- 1. **Badge « bientôt » à contraste insuffisant** : texte gris clair sur fond beige (4 cartes), proche du seuil WCAG AA 4.5:1 — très faible lisibilité, surtout en plein soleil sur mobile.
- 2. **Liens footer peu contrastés** : « À propos, Méthode, Exemples… » en gris moyen sur fond crème, contraste limite (~4:1), sous les recommandations AA pour du petit texte.
- 3. **Pastilles colorées décoratives non signifiantes** : les points orange/bleu/vert/violet en haut à droite des cartes ne véhiculent aucune information (doublent le badge de statut), bruit visuel non accessible (aucun label aria).
- 4. **Menu burger seul point d'entrée de navigation** : aucune nav visible hors footer ; sur mobile, la section « Le site » du footer compense, mais le menu burger n'est pas testable dans la capture (état fermé, aucun lien principal visible au scroll initial).
- 5. **Liens « Voir la fichhe → » génériques répétés 5×** : texte de lien identique pour 5 destinations différentes — mauvais pour l'accessibilité (lecteurs d'écran listant les liens) et l'UX ; manque le nom du produit dans le lien.
- 6. **Incohérence de statut** : carte « Intelligence » badge vert « en ligne » + lien actif, mais rien n'indique visuellement (bordure, opacité) que les 4 autres cartes sont inactives — les CTA « Voir la fiche » sur des produits « bientôt » prêtent à confusion.
- 7. **© 2026** : mention d'année future, probable placeholder non vérifié.
- 8. **Déséquilibre footer** : colonne « Le site » (6 liens) beaucoup plus longue que « Produits » (5 liens) + bloc « Compte » décalé, laissant un grand vide à droite de « Contact » — layout non équilibré.
- 9. **Hiérarchie titre/carte** : le soulignement orange de « L'oeil sur le marché » (sous-titre) utilise la même couleur que les CTA « Voir la fiche → » — deux niveaux différents partagent le même signal visuel, ambiguïté cliquable/non-cliquable.

### mobile-publications-236-zones — 78/100 (FAIL)

- 1. **Colonne de texte trop étroite / lignes très courtes** — Tout l'article (« Le problème de l'unité », « Comment une zone est résolue », etc.) : le corps de texte occupe environ la moitié gauche de l'écran, laissant une immense zone vide à droite. Sur une page article, il faudrait une largeur de lecture plus importante ou centrée.
- 2. **Métadonnées de publication peu lisibles** — Sous le titre (« Publié le 15 décembre 2026 · observation au 14 décembre 2026… ») : texte gris clair de petite taille, contraste faible sur fond crème, et la ligne se coupe de façon peu élégante (« base : scan n° 11 (17 118 » / « observations, 236 zones résolues) »).
- 3. **Trous de glossaire incohérents** — Les chips de villes (Casablanca, Rabat, etc.) : la ligne 3 est composée de « Mohammedia » qui déborde visuellement en bas de sa capsule (le texte semble coupé/dépassé), et l'alignement des rangées n'est pas justifié (3e ligne flottante à gauche sans équilibre).
- 4. **Chips sans rôle ni lien apparent** — Section « Comment une zone est résolue » : les pastilles de villes ne ressemblent pas à des boutons ou liens cliquables (pas d'icône, pas d'affordance), leur fonction est ambiguë.
- 5. **Interlignage incohérent entre titres H2 et paragraphes** — Espacement avant « Ce que la granularité change » et « Limites, dites telles quelles » visuellement différent de l'espace avant « Comment une zone est résolue » (marges verticales irrégulières entre sections).
- 6. **Hiérarchie faible des H2** — Les titres de sections (« Le problème de l'unité », etc.) sont en serif gras mais de taille très proche du corps de texte : la structure de l'article est difficile à scanner.
- 7. **Bloc « À lire ensuite » mal hiérarchisé** — Le lien « Prix affiché ≠ prix transigé : lire une annonce marocaine » est en couleur tertiaire avec soulignement, mais le libellé « À lire ensuite : » en petit gris clair contraste peu ; le bloc n'est pas visuellement séparé du lien de retour « ← Toutes les publications » au-dessus.
- 8. **Sommaire redondant et peu différencié** — Section « SOMMAIRE » en bas : les entrées répètent exactement les titres H2 déjà lus, sans numéro ni indication de position ; les liens soulignés gris clair ont un contraste limite (texte fin sur fond crème).
- 9. **Deux blocs de navigation en fin d'article** — « Toutes les publications », « À lire ensuite », puis « EXPLORER » (La base publique →, La méthode complète, Les services de décision), puis encore footer complet : trop de zones de liens empilées, risque de confusion.
- 10. **Menu hamburger sans label** — En-tête : bouton hamburger seul, sans libellé « Menu » ; le logo et le bouton sont très écartés sur mobile, laissant le centre vide.
- 11. **Footer déséquilibré sur mobile** — Colonnes « LE SITE » et « PRODUITS » côte à côte puis « COMPTE » isolé en dessous : grille irrégulière, la colonne COMPTE crée un déséquilibre (une colonne seule très courte).
- 12. **Mention légale copyright quasi illisible** — « © 2026 Tivela — données observées, sourcées, datées… » : gris très clair, contraste insuffisant.
- 13. **Largeur de contenu non harmonisée** — L'article est aligné à gauche avec une marge droite énorme, mais le footer et les sections SOMMAIRE/BASE DE RÉFÉRENCE s'étendent sur une largeur différente : rupture d'alignement vertical entre le corps et le pied de page.
- 14. **Aucune image ni illustration** — Page entièrement textuelle : pour un site immobilier, l'absence totale de visuel (carte des 236 zones, capture de la base) affaiblit l'attrait et la démonstration annoncée dans le texte.

### mobile-publications-bande-honnete — 84/100 (FAIL)

- 1. **Titre H1 — mot cassé par espace** : « point unique ment » — le mot « uniquement » est rendu avec des espaces intercalés (« point un ique ment » visible aussi dans le texte du titre), défaut de rendu typographique majeur (section titre de l'article).
- 2. **Titre H1 — césure disgracieuse** : « La bande honnête : pourquoi un / point unique… » — deux-points en début de ligne 2, typographie française non respectée (pas d'espace insécable), section titre.
- 3. **Incohérence de casse dans le H1** : « PUBLICATION · MARCHÉ » en petites capitales OK, mais le H1 descend jusqu'à coller visuellement au méta-texte « Publié le 15 décembre 2026… » avec un espacement très faible (hiérarchie titre/métadonnées peu lisible).
- 4. **Faute de contenu** : section « Limites, dites telles quelles » — « dites telles quelles » devrait être « dites telles quelles » avec liaison correcte (« dites-telles quelles » / formulation fautive), défaut éditorial visible dans le H2 et le sommaire.
- 5. **Incohérence de casse dans les métadonnées** : « observation au 14 décembre 2026 » en minuscule après un point médian, alors que « Publié » est capitalisé — incohérence typographique (bloc métadonnées sous le H1).
- 6. **Chevauchement/espacement irrégulier du texte** : « sommet du marché casablancais (Anfa Supérieur, annonces 2024-25) » — interlignage irrégulier et mots resserrés sur plusieurs lignes du 1er paragraphe (rendu de justification/césure inégal, section « Un quartier peut cacher 5× d'écart »).
- 7. **Fausse date** : « Publié le 15 décembre 2026 » — date future/erronée, défaut de contenu crédibilité (bloc métadonnées).
- 8. **Incohérence espacement des nombres** : « 2024-25 » (tiret simple) vs « 2024-2025 » quelques lignes plus bas dans le même paragraphe — incohérence, section intro.
- 9. **Marge gauche/droite du contenu très réduite** en haut de page : le kicker « PUBLICATION · MARCHÉ » est quasi collé au bord gauche alors que le header (logo Tivela) a une marge différente — alignements verticaux non alignés entre header et contenu.
- 10. **Contraste des liens du sommaire** : liens « Un quartier peut cacher 5× d'écart », « Pourquoi la fourchette, pas le point », etc., en gris clair souligné sur fond beige — contraste probablement insuffisant (section SOMMAIRE, bas de page).
- 11. **Espacement incohérent footer** : colonne « LE SITE » (À propos, Méthode…) et « PRODUITS » — les items de droite (« Intelligence », « MRE », « Invest », « Pro », « Studio ») paraissent décalés verticalement par rapport à la colonne de gauche (alignement de grille irrégulier).
- 12. **Bloc « BASE DE RÉFÉRENCE »** : « Scan n° 11 · 14/12/2026 », « 5 898 biens · 17 118 observations », « 236 zones résolues » rendus comme texte plein sans séparation claire — hiérarchie faible, ressemble à trois lignes de paragraphe plutôt qu'à une liste structurée.
- 13. **Incohérence de casse footer vs header** : « COMPTE » / « Se connecter » / « Créer un compte » — mixed case non traité comme les autres rubriques footer (LE SITE, PRODUITS en capitales mais leurs liens en casse mixte sans hiérarchie claire).
- 14. **Lien « 236 zones : la granularité du micro-marché »** — lien long sur deux lignes avec soulignement discontinu visuellement lourd, contraste rouge/orange sur beige à vérifier (section « À lire ensuite »).
- 15. **Burger menu sans libellé/état** : bouton hamburger en haut à droite sans aria-label visible ni indication de fermeture — accessibilité/UX (header).

### mobile-publications-prix-affiche-vs-transige — 82/100 (FAIL)

- 1. **Métadonnée incohérente / non réaliste** : « Publié le 15 décembre 2026 · observation au 14 décembre 2026 » — dates dans le futur et formulation ambiguë (« observation au » vs « base : scan »), section bloc titre.
- 2. **Épaisseur typographique du titre** : le H1 « Prix affiché ≠ prix transigé » est très condensé/gras avec un espacement inter-mots quasi nul (« affiché≠prix transigé:lire » semble collé) — espaces fines autour du « ≠ » et des « : » manquantes, section titre.
- 3. **Incohérence de date dans le pied de page** : « © 2026 Tivela » et « Scan n° 11 · 14/12/2026 » — cohérents entre eux mais futur ; vérifier la fraîcheur (bis).
- 4. **Contraste faible du lien sommaire actif** : les liens du « SOMMAIRE » (bas de page) sont soulignés en gris clair sur fond crème, contraste probablement < 4.5:1, section sommaire.
- 5. **Lien « À lire ensuite » : « point unique ment »** — césure/espacement incorrect du mot « seulement » (« point unique ment »), contenu du lien tronqué/mal rendu, section fin d'article.
- 6. **Sous-titres sans espace avant le paragraphe** : les H2 (« Ce que les re-postages révèlent », « Comment lire une annonce avec cette grille », « Limites, dites telles quelles ») sont collés visuellement au paragraphe suivant — interligne/espacement réduit par rapport au H1, hiérarchie visuelle faible entre niveaux.
- 7. **Menu burger sans label/état** : icône hamburger seule en haut à droite, aucune indication d'ouverture dans la capture — navigation mobile non vérifiable, à confirmer (risque).
- 8. **Absence de fil d'Ariane ou retour visible en haut de page** : seul lien de retour « ← Toutes les publications » en bas — navigation de retour peu accessible en début de lecture.
- 9. **Densité de texte excessive** : paragraphes très longs sans sauts visuels, images ou éléments de respiration sur toute la hauteur de l'article (aucun visuel, encadré ou citation) — lisibilité mobile dégradée.
- 10. **Espacement incohérent du bloc métadonnées** : la ligne « Publié le… » utilise des séparateurs « · » avec espacement irrégulier et retour à la ligne mal rythmé sur trois lignes, sous le titre.
- 11. **Encarts « BASE DE RÉFÉRENCE » / « EXPLORER »** : libellés en petites capitales gris très pâles, contraste insuffisant, zone pied de page avant footer.
- 12. **Footer : colonnes déséquilibrées** : colonne « LE SITE » à gauche nettement plus large que « PRODUITS » à droite, grille irrégulière sur mobile.

### mobile-publications — 91/100 (FAIL)

- 1. **Pills de catégorie étirées sur toute la largeur** — Sections cartes "MÉTHODE", "MARCHÉ", "GÉOGRAPHIE" : les badges occupent 100% de la largeur de la carte au lieu d'épouser la largeur du texte (padding horizontal excessif ou `width:100%` sur le label). Rend le statut de "tag" ambigu, ressemble à une barre de progression cassée.
- 2. **Dates incohérentes / futuristes** — Cartes articles : "15 décembre 2026" et pied de page "© 2026" : date future probablement non voulue (contenu placeholder affiché en production).
- 3. **Menu hamburger sans état vérifiable** — Header mobile : le bouton burger est présent mais aucun indice d'accessibilité visible (pas de label "Menu"), et la capture ne montre pas son état ouvert — à tester, risque de navigation mobile non fonctionnelle.
- 4. **Hiérarchie titre cartes vs corps proche** — Cartes articles : la différence de graisse entre le titre ("Prix affiché ≠ prix transigé…") et le texte de date/extrait est faible ; le corps gris #a0a0a0-ish est un peu pâle sur fond crème (contraste limite ~4:1 sur "15 décembre 2026 · 4 min de lecture").
- 5. **Espacement vertical irrégulier entre les cartes** — La marge entre la carte 1 et la carte 2 semble légèrement inférieure à celle entre carte 2 et carte 3 (rythme de grille non strictement uniforme).
- 6. **Bouton "Lire l'article" style ambigu** — Cartes : boutons outline très pâles, sans icône ni chevron, hiérarchie d'action faible face au texte environnant ; zone tactile correcte mais affordance cliquable discrète.

### mobile-services — 88/100 (FAIL)

- 1. **Contraste insuffisant** – Section intro (paragraphe sous le H1) : texte gris clair sur fond crème, ratio probablement < 4.5:1, lecture fatigante sur mobile.
- 2. **Contraste insuffisant** – Descriptions des cartes ("prestation ponctuelle · 48 h ou remboursé…") : gris trop clair, même problème de contraste.
- 3. **Contraste footer** – Baseline "La mémoire neutre du marché immobilier marocain." et copyright en fin de page : gris pâle sur crème, quasi illisible.
- 4. **Hiérarchie faible dans les cartes** – Les titres de cartes ("Dossier Prudent d'Achat — Essentiel", "Pro Étalonnage") et le prix (690 DH) sont visuellement trop proches en graisse/taille ; le prix, information clé, n'est pas assez hiérarchisé.
- 5. **Hiérarchie de page** – Aucun CTA global ni récapitulatif avant une série de 9 cartes : très longue scroll mobile sans ancre ni sommaire des offres ; le lien "page tarifs" arrive seulement après tout le contenu.
- 6. **Incohérence terminologique/typographique** – Carte "DPA International (EN)" : le titre est en anglais ("decision brief complet en anglais") alors que la page est francophone ; le prix "≈ 490 €" introduit une seconde devise non harmonisée avec les autres cartes (DH).
- 7. **Grille/puces irrégulières** – Carte "DPA MRE" : la puce "points d'arnaque connus du segment MRE" touche presque le bord droit du padding, respiration moindre que les autres lignes.
- 8. **Boutons secondaires peu affirmés** – Les 9 boutons "Commander" sont des outlines gris identiques à toutes les cartes : aucun bouton primaire, l'action principale de la page est noyée.
- 9. **Navigation mobile** – Menu hamburger présent mais état fermé uniquement dans la capture ; impossible de valider le menu déroulant (à vérifier : tap target, overlay, fermeture).
- 10. **Espace vertical important** – Zone entre le bas de la dernière carte et le bloc "Les conditions détaillées…" : large blanc (~100px+) non justifié, rupture de rythme.
- 11. **Élément potentiellement redondant** – Lien "Intelligence" dans le paragraphe final : souligné + couleur, mais sans affordance claire de type bouton ; risque de cible tactile < 44px sur mobile.
- 12. **Contenu daté** – Footer : "© 2026" — date future, incohérence de crédibilité.

### mobile-tarifs — 78/100 (FAIL)

- 1. **Carte "API & études sur devis" dupliquée** — elle apparaît deux fois : une fois dans « Prestations ponctuelles » et une fois dans « Abonnements » (fin de section). Contenu identique (titre, sous-titre, prix « sur devis », conditions, lien). Probable erreur d'inclusion de bloc, ou mauvais classement : un produit « sur devis » n'est pas un abonnement.
- 2. **Menu hamburger non vérifiable / sections sans navigation visible** — capture mobile : le menu existe (icône burger en haut à droite) mais rien n'indique son fonctionnement ; aucune navigation active/fil d'Ariane sur la page. À confirmer, mais risque si le menu est purement décoratif.
- 3. **Hiérarchie faible dans les cartes tarifaires** — les libellés « PRIX » et « CONDITIONS » en petites capitales grises ont un poids visuel quasi identique à leur valeur ; la valeur (« 690 DH ») ressort, mais « CONDITIONS : 48 h ou remboursé » est peu lisible (contraste faible du gris sur fond crème).
- 4. **Contraste insuffisant des liens « Commander »** — lien texte orange/terracotta souligné sur fond blanc, taille modeste ; ratio de contraste probablement < 4.5:1 pour un élément d'action critique. Ce sont les seuls CTA de conversion et ils sont traités comme de simples liens texte plutôt que des boutons.
- 5. **CTA sous-dimensionnés pour le tactile (mobile)** — « Commander », « Demander un devis », « Intelligence », « page services » sont des liens texte courts ; zone tactile < 44px, cibles rapprochées dans les cartes.
- 6. **Incohérence d'espacement vertical entre cartes** — les cartes « Prestations ponctuelles » et « Abonnements » semblent avoir le même gabarit, mais la carte dupliquée en fin d'Abonnements casse le rythme ; par ailleurs l'espacement avant « Aucun prix négocié… » est plus serré qu'entre les sections précédentes.
- 7. **Densité typographique du paragraphe d'intro** — le pavé sous le H1 mêle chiffres, pourcentages et mentions légales (« Prix TTC ; tous les dossiers sont remboursés au-delà de leur SLA ») en un seul bloc gris ; la mention importante (remboursement SLA) mériterait un encadré ou un style distinct.
- 8. **Footer : section COMPTE orpheline** — « Se connecter » / « Créer un compte » placés sous la colonne LE SITE sans titre de colonne équilibré ; la colonne PRODUITS se termine à « Studio » alors que LE SITE + COMPTE s'empilent à gauche → grille footer asymétrique sur mobile.
- 9. **Copyright sans liens légaux** — « © 2026 Tivela — données observées, sourcées, datées… » : aucun lien Mentions légales / CGV / confidentialité, attendu sur une page de tarifs e-commerce (obligation française/marocaine d'information précontractuelle).
- 10. **Terminologie incohérente** — « DPA MRE », « DPA International (EN) » : le dernier mélange code produit et langue (« EN ») sans explication ; « 96 h ou remboursé · ≈ 490 € » est le seul prix avec conversion devise, rupture de cohérence avec les autres cartes.
