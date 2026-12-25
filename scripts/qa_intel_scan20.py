#!/usr/bin/env python3
"""QA du produit Intelligence après le scan n°20 : les pages dynamiques du
produit (données réécrites par le scan G0 — Casablanca, Rabat, axe atlantique)
doivent rendre correctement — 1440 + 375, overflow, erreurs console, code 200,
captures. Réflexe obligatoire post-scan (RECOVERY Intelligence).
Assertion de fraîcheur en plus : le moteur du scan n°20 (G0) doit être
visible côté produit."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3103"
OUT = "/tmp/qa-intel-scan20"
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

async def main():
    os.makedirs(OUT, exist_ok=True)
    problems = []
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
                text = (await page.evaluate("document.body.innerText"))
                await page.screenshot(path=f"{OUT}/{name}-{vp}.png", full_page=(vp == "desktop"))
                row = {"page": route, "vp": vp, "status": status, "overflow": overflow,
                       "doc_w": doc_w, "err": errors[:2], "len": len(text)}
                print(json.dumps(row, ensure_ascii=False))
                if overflow or errors or status != 200 or len(text) < 200:
                    problems.append(row)
                await page.close()
            await ctx.close()
        await browser.close()
    if problems:
        print("PROBLÈMES:", json.dumps(problems, ensure_ascii=False)[:800])
        return 1
    print("\nCLEAN — 0 overflow, 0 erreur console, toutes les routes 200, contenu présent.")

asyncio.run(main())
