#!/usr/bin/env python3
"""QA du re-sourcing scan n°21 : captures desktop 1440 + mobile 375 des pages
modifiées, erreurs console, overflow horizontal, présence des nouveaux chiffres
dans le DOM (6 817 / 6 859 / 29 793 / 3 244 / scan n° 21 / 26/12/2026 /
247 zones / 218 zones / 2026-12-26) et absence des anciens (6 359 / 6 403 /
6 488 / 6 531 / 6 648 / 6 690 / 6 760 / 6 802 / 22 973 / 24 801 / 26 417 /
27 375 / 28 922 / 2 893 / 2 970 / 3 037 / 3 128 / 3 204 / scan n° 16 /
scan n° 17 / scan n° 18 / scan n° 19 / 22/12/2026 / 23/12/2026 / 24/12/2026 /
239 zones / 240 zones / 243 zones / 246 zones / 14 247 / 7 710 / 20 738 /
2026-12-24 / 2026-12-25). Espaces insécables (\\u00a0, \\u202f) normalisés
avant comparaison.

Particularités scan n°21 (G3 explicite — Casablanca NON re-balayée) :
- les bandes Casablanca sont INCHANGÉES ; leur provenance légitime reste le
  scan n° 20 (25/12/2026) — le corps de bande-honnete le dit (« le scan n° 20
  place la médiane observée d&apos;Anfa Supérieur… ») et figures.ts porte
  désormais CASA_META (provenance dédiée). Donc « scan n° 20 » et
  « 25/12/2026 » sont des provenances HONNÊTES et ne sont PAS interdits ;
- « 23 225 » (max Racine, scan n° 20) reste VRAI — ancre de contrôle des
  bandes inchangées ;
- « 246 zones » est désormais interdit (247 au scan 21)."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = os.environ.get("QA_BASE", "http://localhost:3000")
OUT = "/tmp/qa-scan21"
PAGES = [
    ("/", "accueil"),
    ("/publications/bande-honnete", "bande-honnete"),
    ("/publications/236-zones", "236-zones"),
    ("/publications/memoire-du-scanner", "memoire"),
    ("/publications/prix-affiche-vs-transige", "prix-affiche"),
    ("/produits/intelligence", "produit-intelligence"),
    ("/methode", "methode"),
]
NEW = ["6 817", "6 859", "29 793", "3 244", "scan n° 21", "26/12/2026",
       "247 zones", "218 zones", "2026-12-26"]
# Attentes précises par page (au moins une de chaque liste doit sortir du DOM)
REQUIRED = {
    "bande-honnete": ["scan n° 21", "29 793", "6 817", "247 zones",
                      "scan n° 20", "23 225"],
    "prix-affiche": ["scan n° 21", "29 793", "6 859"],
    "memoire": ["scan n° 21", "29 793", "6 859"],
    "236-zones": ["scan n° 21", "29 793", "247 zones", "218 zones"],
    "accueil": ["6 859", "29 793", "247 zones"],
    "produit-intelligence": ["6 817", "3 244", "29 793"],
    "methode": ["247 zones"],
}
OLD = ["6 359", "6 403", "6 488", "6 531", "6 648", "6 690", "6 760", "6 802",
       "22 973", "24 801", "26 417", "27 375", "28 922", "2 893", "2 970",
       "3 037", "3 128", "3 204",
       "scan n° 16", "scan n° 17", "scan n° 18", "scan n° 19",
       "22/12/2026", "23/12/2026", "24/12/2026", "239 zones", "240 zones",
       "243 zones", "246 zones", "14 247", "7 710", "20 738",
       "2026-12-24", "2026-12-25"]

def norm(t: str) -> str:
    return t.replace("\u00a0", " ").replace("\u202f", " ")

async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        report = {}
        for vp, vw, vh in [("desktop", 1440, 900), ("mobile", 375, 740)]:
            ctx = await browser.new_context(viewport={"width": vw, "height": vh})
            for route, name in PAGES:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                resp = await page.goto(BASE + route, wait_until="networkidle")
                await page.wait_for_timeout(400)
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                overflow = doc_w > vw
                text = norm(await page.evaluate("document.body.innerText"))
                found_new = [n for n in NEW if n in text]
                required_missing = [r for r in REQUIRED.get(name, []) if r not in text]
                found_old = [o for o in OLD if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {
                    "status": resp.status if resp else None,
                    "overflow": overflow, "docW": doc_w,
                    "consoleErrors": errors[:5],
                    "new_found": found_new, "required_missing": required_missing,
                    "old_found": found_old,
                    "shot": shot,
                }
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
    bad = {k: v for k, v in report.items()
           if v["overflow"] or v["consoleErrors"] or v["status"] != 200
           or (not v["new_found"]) or v["required_missing"] or v["old_found"]}
    print("\n=== RÉSUMÉ ===")
    if bad:
        for k, v in bad.items():
            print(f"  KO {k}: overflow={v['overflow']} err={v['consoleErrors'][:2]} "
                  f"old={v['old_found']} required_manquant={v['required_missing']}")
        raise SystemExit(1)
    print(f"  {len(report)}/{len(report)} pages OK (HTTP 200, 0 overflow, "
          f"0 erreur console, chiffres requis présents, anciens absents)")

asyncio.run(main())
