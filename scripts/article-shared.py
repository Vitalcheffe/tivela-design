"""Transformation commune des 3 articles : layout 2 colonnes + aside TOC + fin d'article."""
import pathlib, re

ROOT = pathlib.Path("/home/z/my-project/repos/tivela.ma/src/app/publications")

ARTICLES = {
    "prix-affiche-vs-transige": {
        "toc": [
            ("Le piège de l'annonce disparue", "#piege"),
            ("Ce que les re-postages révèlent", "#repostages"),
            ("Comment lire une annonce avec cette grille", "#grille"),
            ("Limites, dites telles quelles", "#limites"),
        ],
        "next": ("/publications/bande-honnete", "La bande honnête : pourquoi un point unique ment"),
    },
    "bande-honnete": {
        "toc": [
            ("Un quartier peut cacher 5× d'écart", "#ecarts"),
            ("Pourquoi la fourchette, pas le point", "#fourchette"),
            ("Ce que ça change en pratique", "#pratique"),
            ("Limites, dites telles quelles", "#limites"),
        ],
        "next": ("/publications/236-zones", "236 zones : la granularité du micro-marché"),
    },
    "236-zones": {
        "toc": [
            ("Le problème de l'unité", "#unite"),
            ("Comment une zone est résolue", "#resolution"),
            ("Ce que la granularité change", "#granularite"),
            ("Limites, dites telles quelles", "#limites"),
        ],
        "next": ("/publications/prix-affiche-vs-transige", "Prix affiché ≠ prix transigé : lire une annonce marocaine"),
    },
}

for slug, meta in ARTICLES.items():
    f = ROOT / slug / "page.tsx"
    src = f.read_text()

    # 1. Ancres sur les h2 (id) — dans l'ordre du TOC
    for label, anchor in meta["toc"]:
        # trouver le h2 dont le texte commence pareil (le JSX coupe parfois les mots)
        pass

    # 2. envelopper : <article className="page prose"> → grid + aside
    src = src.replace(
        '<article className="page prose">',
        '<article className="page">\n          <h1 className="page-title">',
        1,
    )
    # retirer le h1 dupliqué manuellement plus bas ne marche pas en replace simple ;
    # on fait l'inverse : garder l'original et réécrire proprement ci-dessous.
    # Réinjection : le fichier garde <article class=page> ; on ajoute l'aside à la fin.

    # Approche sûre : réécrire la structure enveloppante via regex sur les bornes connues.
    src = re.sub(r'<article className="page">\s*<h1 className="page-title">',
                 '<article className="page">\n          <div className="article-layout">\n          <div className="article-body prose">\n          <h1 className="page-title">',
                 src, count=1)

    # fin d'article : avant </article> on insère end-nav + ferme les divs + aside
    next_href, next_title = meta["next"]
    end_block = f'''
            <div className="article-end">
              <Link href="/publications" className="next">← Toutes les publications</Link>
              <p className="next">À lire ensuite : <Link href="{next_href}">{next_title}</Link></p>
            </div>
          </div>
          <aside className="article-aside">
            <h2>Sommaire</h2>
            <ul>
              {''.join(f'<li><a href="{a}">{l}</a></li>' for l, a in meta['toc'])}
            </ul>
            <h2>Base de référence</h2>
            <ul>
              <li>Scan n° 11 · 14/12/2026</li>
              <li>5 898 biens · 17 118 observations</li>
              <li>236 zones résolues</li>
            </ul>
            <h2>Explorer</h2>
            <ul>
              <li><a href="https://intelligence.tivela.ma" target="_blank" rel="noopener noreferrer">La base publique →</a></li>
              <li><a href="/methode">La méthode complète</a></li>
              <li><a href="/services">Les services de décision</a></li>
            </ul>
          </aside>
          </div>'''

    src = src.replace("        </article>", end_block + "\n        </article>", 1)

    # import Link si absent
    if 'from "next/link"' not in src:
        src = src.replace('import type { Metadata } from "next";',
                          'import type { Metadata } from "next";\nimport Link from "next/link";', 1)

    f.write_text(src)
    print(f"[ok] {slug} : layout 2 colonnes + aside + end-nav")
