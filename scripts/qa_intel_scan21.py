#!/usr/bin/env python3
"""QA du produit Intelligence après le scan n°21 : les pages dynamiques du
produit (données réécrites par le scan G3 — Fès, Meknès, Azrou, Ifrane,
Oujda, Nador, Berkane, Taourirt, Taza) doivent rendre correctement —
1440 + 375, overflow, erreurs console, code 200, captures.
Réflexe obligatoire post-scan (RECOVERY Intelligence).
Assertions de fraîcheur sur /history : la base au scan n° 21 (29 793
observations) et la réparation du mot de direction VISIBLES — la baisse de
-65 % pendant réapparition (MBW-8262131, scan n° 21) doit être titrée
« Baisse de prix » et jamais « Hausse de prix » (l'ancien moteur écrivait
« Hausse » pour toute reprise)."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3103"
OUT = "/tmp/qa-intel-scan21"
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

def norm(t: str) -> str:
    return t.replace("\u00a0", " ").replace("\u202f", " ")

async def main():
    os.makedirs(OUT, exist_ok=True)
    problems = []
    seen = {}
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
                await page.screenshot(path=f"{OUT}/{name}-{vp}.png", full_page=(vp == "desktop"))
                if vp == "desktop" and route == "/history":
                    seen["totaux21"] = "29 793" in text and "6 817" in text
                    seen["baisse_reparee"] = "Baisse de prix : MBW-8262131" in text
                    seen["ancien_titre"] = "Hausse de prix : MBW-8262131" in text
                    seen["hausse_juste"] = "Hausse de prix : MBW-8170440" in text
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
    if not seen.get("totaux21"):
        print("ÉCHEC fraîcheur : /history n'affiche pas les totaux du scan n° 21 (29 793 / 6 817).")
        return 1
    if not seen.get("baisse_reparee"):
        print("ÉCHEC réparation : la baisse -65 % (MBW-8262131) n'est pas titrée « Baisse de prix » sur /history.")
        return 1
    if seen.get("ancien_titre"):
        print("ÉCHEC réparation : l'ancien titre contradictoire (« Hausse de prix : MBW-8262131 ») est encore affiché.")
        return 1
    if not seen.get("hausse_juste"):
        print("ÉCHEC : la vraie hausse (MBW-8170440) n'est plus titrée « Hausse de prix » — la réparation a inversé quelque chose.")
        return 1
    print("\nCLEAN — 0 overflow, 0 erreur console, toutes les routes 200, contenu présent, totaux scan n° 21 et réparation de direction au DOM.")
    return 0

asyncio.run(main())
