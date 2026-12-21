#!/usr/bin/env python3
"""QA du re-sourcing scan n°13-15 : captures desktop 1440 + mobile 375 des pages
modifiées, erreurs console, overflow horizontal, présence des nouveaux chiffres
dans le DOM (22 159 / 6 193 / 2 857 / 239 / scan n° 15 / 21/12/2026) et absence
des anciens (17 878 / 5 977 / 2 716 / « scan n° 12 »)."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3100"
OUT = "/tmp/qa-scan13"
PAGES = [
    ("/", "accueil"),
    ("/publications/bande-honnete", "bande-honnete"),
    ("/publications/236-zones", "236-zones"),
    ("/publications/memoire-du-scanner", "memoire"),
    ("/publications/prix-affiche-vs-transige", "prix-affiche"),
    ("/produits/intelligence", "produit-intelligence"),
    ("/methode", "methode"),
]
NEW = ["22 159", "6 193", "2 857", "239", "scan n° 15", "21/12/2026"]
OLD = ["17 878", "5 977", "2 716", "scan n° 12", "18/12/2026"]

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
                await page.wait_for_timeout(400)
                status = resp.status if resp else 0
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                overflow = doc_w > vw
                text = await page.evaluate("document.body.innerText")
                found_new = [n for n in NEW if n in text]
                found_old = [o for o in OLD if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "mobile"))
                report_row = {
                    "page": route, "vp": vp, "status": status,
                    "overflow": overflow, "doc_w": doc_w,
                    "console_errors": errors[:3],
                    "new_found": found_new, "old_found": found_old,
                }
                print(json.dumps(report_row, ensure_ascii=False))
                if overflow or errors or found_old or status != 200:
                    problems.append(report_row)
                await page.close()
            await ctx.close()
        await browser.close()
    if problems:
        print(f"\nPROBLÈMES : {len(problems)}")
        for p in problems:
            print("  -", p["page"], p["vp"], "overflow" if p["overflow"] else "", p["old_found"] or "", p["console_errors"] or "")
        return 1
    print("\nCLEAN — 0 overflow, 0 erreur console, 0 ancien chiffre, nouveaux chiffres présents.")
    return 0

import sys
sys.exit(asyncio.run(main()))
