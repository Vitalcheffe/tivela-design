#!/usr/bin/env python3
"""QA du produit Intelligence après le scan n°22 : les pages dynamiques
(écrire ce cycle : 82 nouvelles, 411 réobservations, 2 baisses / 3 hausses
G1) doivent rendre correctement — 1440 + 375, status 200, overflow,
erreurs console, captures. Contrat honnêteté : /history titre les
mouvements avec le mot issu des PRIX (bug du mot de direction corrigé au
scan n° 21 — régression verrouillée par qa-regression côté produit).
Serveur : PORT=3103 TIVELA_DB_PATH=<dev.db> node .next/standalone/server.js
(le produit est `output: standalone`, il ne se sert PAS avec next start)."""
import asyncio, os, json, sys
from playwright.async_api import async_playwright

BASE = "http://localhost:3103"
OUT = "/tmp/qa-intel-scan22"
PAGES = [
    ("/", "accueil"),
    ("/opportunities", "opportunites"),
    ("/properties", "biens"),
    ("/map", "carte"),
    ("/market", "marche"),
    ("/rankings", "classements"),
    ("/suivi", "suivi"),
    ("/history", "historique"),
    ("/sources", "sources"),
]
NEW = ["30 526", "6 900"]   # observations totales et biens actifs (base scan 22)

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
            for route, name in PAGES:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                resp = await page.goto(BASE + route, wait_until="networkidle")
                await page.wait_for_timeout(500)
                status = resp.status if resp else 0
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                overflow = doc_w > vw
                text = norm(await page.evaluate("document.body.innerText"))
                found_new = [n for n in NEW if n in text]
                await page.screenshot(path=f"{OUT}/{name}-{vp}.png", full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {"status": status, "overflow": overflow,
                                          "doc_w": doc_w, "err": errors[:2],
                                          "new_found": found_new}
                if status != 200:
                    failures.append(f"{name}-{vp}: status {status}")
                if overflow:
                    failures.append(f"{name}-{vp}: OVERFLOW docW={doc_w} > {vw}")
                if errors:
                    failures.append(f"{name}-{vp}: console {errors[:2]}")
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
    if failures:
        print("\nÉCHECS :")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print("\nOK — 9 routes × 2 viewports : 200, 0 overflow, 0 erreur console.")

asyncio.run(main())
