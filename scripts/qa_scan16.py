#!/usr/bin/env python3
"""QA du re-sourcing scan n°16 : captures desktop 1440 + mobile 375 des pages
modifiées, erreurs console, overflow horizontal, présence des nouveaux chiffres
dans le DOM (6 247 / 6 292 / 22 973 / 2 893 / scan n° 16 / 22/12/2026) et
absence des anciens. Espaces insécables (\u00a0, \u202f) normalisés avant
comparaison."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3100"
OUT = "/tmp/qa-scan16"
PAGES = [
    ("/", "accueil"),
    ("/publications/bande-honnete", "bande-honnete"),
    ("/publications/236-zones", "236-zones"),
    ("/publications/memoire-du-scanner", "memoire"),
    ("/publications/prix-affiche-vs-transige", "prix-affiche"),
    ("/produits/intelligence", "produit-intelligence"),
]
NEW = ["6 247", "6 292", "22 973", "2 893", "scan n° 16", "22/12/2026"]
OLD = ["6 193", "22 159", "2 857", "scan n° 15", "21/12/2026"]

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
                found_old = [o for o in OLD if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {
                    "status": resp.status if resp else None,
                    "overflow": overflow, "docW": doc_w,
                    "consoleErrors": errors[:5],
                    "nouveauxChiffres": found_new,
                    "anciensRestants": found_old,
                }
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))

asyncio.run(main())
