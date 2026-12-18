#!/usr/bin/env python3
"""QA du produit Intelligence avec la base du scan n°12 : captures desktop +
mobile de l'accueil et des pages zones/biens, recherche des chiffres au DOM."""
import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:3300"
OUT = "/tmp/qa-intel"
ROUTES = [("/", "accueil"), ("/zones", "zones"), ("/bien", "biens")]

async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        report = {}
        for vp, vw, vh in [("desktop", 1440, 900), ("mobile", 375, 740)]:
            ctx = await browser.new_context(viewport={"width": vw, "height": vh})
            for route, name in ROUTES:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                try:
                    resp = await page.goto(BASE + route, wait_until="networkidle", timeout=25000)
                    status = resp.status if resp else None
                except Exception as e:
                    status = f"NAV-KO {e.__class__.__name__}"
                await page.wait_for_timeout(500)
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                text = await page.evaluate("document.body.innerText")
                found = [n for n in ["17 878", "5 977", "6 022", "2 716", "237", "scan n° 12"] if n in text]
                old = [o for o in ["17 118", "5 898", "2 661"] if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=False)
                report[f"{name}-{vp}"] = {"status": status, "overflow": doc_w > vw,
                                          "chiffres": found, "anciens": old,
                                          "consoleErrors": len(errors)}
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))

asyncio.run(main())
