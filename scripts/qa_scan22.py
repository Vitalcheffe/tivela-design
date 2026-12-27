#!/usr/bin/env python3
"""QA du re-sourcing scan n°22 : captures desktop 1440 + mobile 375 des pages
modifiées de la vitrine, erreurs console, overflow horizontal, présence des
nouveaux chiffres dans le DOM (6 941 / 6 900 / 30 526 / 3 283 / scan n° 22 /
27/12/2026 / 247 zones / 2026-12-27) et absence des anciens (6 859 / 6 817 /
6 802 / 6 760 / 29 793 / 28 922 / 3 244 / 3 204 / scan n° 21 / 26/12/2026 /
2026-12-26 / 246 zones). Espaces insécables (\\u00a0, \\u202f) normalisés.

EXCEPTIONS de provenance (légitimes, pas des chiffres périmés) :
- « scan n° 20 » et « 25/12/2026 » sur bande-honnete et 236-zones : la
  PROVENANCE des bandes Casablanca (dernier balayage réel de Casa, où Anfa
  a été mesuré) — le G1 du scan n° 22 ne couvre pas Casablanca ;
- « scan n° 11 » sur memoire-du-scanner : la fenêtre d'analyse de la
  publication (l'analyse reste celle du scan n° 11, seul le tampon de
  fraîcheur de base bouge) ;
- « 28 800 » (médiane Anfa mesurée au scan n° 20) et « 29 756 » / « 5 700 »
  (chiffres publics 2024-2025 cités comme sources externes)."""
import asyncio, os, json, sys
from playwright.async_api import async_playwright

BASE = os.environ.get("QA_BASE", "http://localhost:3300")
OUT = "/tmp/qa-scan22"
# (route, nom, nouveaux attendus dans le DOM, anciens interdits)
NEW_ALL = ["scan n° 22", "30 526", "27/12/2026"]
LEGACY_OK = {
    "bande-honnete": ["scan n° 20", "25/12/2026", "28 800"],
    "236-zones": ["scan n° 20", "25/12/2026"],
    "memoire": ["scan n° 11"],
}
PAGES = [
    ("/", "accueil", ["6 941", "6 900", "30 526", "247 zones"]),
    ("/produits/intelligence", "produit-intelligence", ["3 283"]),
    ("/methode", "methode", ["247 zones"]),
    ("/publications/bande-honnete", "bande-honnete", NEW_ALL + ["6 900", "247 zones"]),
    ("/publications/236-zones", "236-zones", NEW_ALL + ["6 900", "247 zones"]),
    ("/publications/prix-affiche-vs-transige", "prix-affiche", NEW_ALL + ["6 941", "6 900", "247 zones"]),
    ("/publications/memoire-du-scanner", "memoire", ["scan n° 22", "30 526", "6 941", "27 décembre"]),
]
OLD = ["6 859", "6 817", "6 802", "6 760", "29 793", "28 922", "3 244", "3 204",
       "scan n° 21", "26/12/2026", "2026-12-26", "246 zones"]

def norm(t: str) -> str:
    return t.replace("\u00a0", " ").replace("\u202f", " ")

async def main():
    os.makedirs(OUT, exist_ok=True)
    failures = []
    report = {}
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        for vp, vw, vh in [("desktop", 1440, 900), ("mobile", 375, 740)]:
            ctx = await browser.new_context(viewport={"width": vw, "height": vh})
            for route, name, expected_new in PAGES:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                resp = await page.goto(BASE + route, wait_until="networkidle")
                await page.wait_for_timeout(400)
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                overflow = doc_w > vw
                text = norm(await page.evaluate("document.body.innerText"))
                missing_new = [n for n in expected_new if n not in text]
                allowed = LEGACY_OK.get(name, [])
                found_old = [o for o in OLD if o in text and o not in allowed]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                row = {
                    "status": resp.status if resp else None,
                    "overflow": overflow, "docW": doc_w,
                    "consoleErrors": errors[:5],
                    "missing_new": missing_new, "old_found": found_old,
                    "shot": shot,
                }
                report[f"{name}-{vp}"] = row
                if resp is None or resp.status != 200:
                    failures.append(f"{name}-{vp}: status {row['status']}")
                if overflow:
                    failures.append(f"{name}-{vp}: OVERFLOW docW={doc_w} > {vw}")
                if errors:
                    failures.append(f"{name}-{vp}: console {errors[:2]}")
                if missing_new:
                    failures.append(f"{name}-{vp}: ABSENT du DOM: {missing_new}")
                if found_old:
                    failures.append(f"{name}-{vp}: ANCIEN CHIFFRE PRÉSENT: {found_old}")
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
    if failures:
        print("\nÉCHECS :")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print(f"\nOK — 7 pages × 2 viewports : 200, 0 overflow, 0 erreur console, chiffres scan n° 22 au DOM, anciens absents.")

asyncio.run(main())
