#!/usr/bin/env python3
"""QA du re-sourcing scan n°19 : captures desktop 1440 + mobile 375 des pages
modifiées, erreurs console, overflow horizontal, présence des nouveaux chiffres
dans le DOM (6 648 / 6 690 / 27 375 / 3 128 / scan n° 19 / 24/12/2026 /
246 zones / 13 636 / 7 755) et absence des anciens (6 359 / 6 403 / 6 488 /
6 531 / 22 973 / 24 801 / 26 417 / 2 893 / 2 970 / 3 037 / scan n° 16 /
scan n° 18 / 22/12/2026 / 23/12/2026 / 239 zones / 240 zones / 243 zones /
14 247 / 7 710). Espaces insécables (\u00a0, \u202f) normalisés avant comparaison.

EXCEPTION de provenance : la page bande-honnete cite légitimement
« scan n° 17 » (dernier balayage réel de Casablanca, où Anfa a été mesuré) —
cet ancien numéro reste exclu de la liste interdite sur cette page : la QA
doit distinguer une provenance exacte d'un chiffre périmé."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = os.environ.get("QA_BASE", "http://localhost:3000")
OUT = "/tmp/qa-scan19"
PAGES = [
    ("/", "accueil"),
    ("/publications/bande-honnete", "bande-honnete"),
    ("/publications/236-zones", "236-zones"),
    ("/publications/memoire-du-scanner", "memoire"),
    ("/publications/prix-affiche-vs-transige", "prix-affiche"),
    ("/produits/intelligence", "produit-intelligence"),
    ("/methode", "methode"),
]
NEW = ["6 648", "6 690", "27 375", "3 128", "scan n° 19", "24/12/2026",
       "246 zones", "13 636", "7 755", "2026-12-24"]
OLD = ["6 359", "6 403", "6 488", "6 531", "22 973", "24 801", "26 417",
       "2 893", "2 970", "3 037", "scan n° 16", "scan n° 18", "22/12/2026",
       "23/12/2026", "239 zones", "240 zones", "243 zones", "14 247", "7 710",
       "2026-12-23"]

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
                old_page = [o for o in OLD if not (name == "bande-honnete" and o == "scan n° 17")]
                found_old = [o for o in old_page if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {
                    "status": resp.status if resp else None,
                    "overflow": overflow, "docW": doc_w,
                    "consoleErrors": errors[:5],
                    "new_found": found_new, "old_found": found_old,
                    "shot": shot,
                }
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
    bad = {k: v for k, v in report.items()
           if v["overflow"] or v["consoleErrors"] or v["status"] != 200
           or (not v["new_found"]) or v["old_found"]}
    print("\n=== RÉSUMÉ ===")
    if bad:
        for k, v in bad.items():
            print(f"  KO {k}: overflow={v['overflow']} err={v['consoleErrors'][:2]} "
                  f"old={v['old_found']} new_manquant={[n for n in NEW if n not in v['new_found']]}")
        raise SystemExit(1)
    print(f"  {len(report)}/{len(report)} pages OK (HTTP 200, 0 overflow, "
          f"0 erreur console, nouveaux chiffres présents, anciens absents)")

asyncio.run(main())
