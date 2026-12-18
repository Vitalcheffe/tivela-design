#!/usr/bin/env python3
"""QA rapide des 4 repos produits après re-sourcing scan n°12 :
captures desktop + mobile, nouveaux chiffres présents, anciens absents,
overflow et erreurs console."""
import asyncio, os, json
from playwright.async_api import async_playwright

OUT = "/tmp/qa-products"
TARGETS = [
    ("http://localhost:3201/", "pro"),
    ("http://localhost:3202/", "mre"),
    ("http://localhost:3203/", "invest"),
    ("http://localhost:3204/", "studio"),
    ("http://localhost:3204/suivi", "studio-suivi"),
]
NEW = ["5 977", "17 878", "237"]
OLD = ["5 898", "17 118"]

async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        report = {}
        for vp, vw, vh in [("desktop", 1440, 900), ("mobile", 375, 740)]:
            ctx = await browser.new_context(viewport={"width": vw, "height": vh})
            for url, name in TARGETS:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                resp = await page.goto(url, wait_until="networkidle")
                await page.wait_for_timeout(300)
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                text = await page.evaluate("document.body.innerText")
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {
                    "status": resp.status if resp else None,
                    "overflow": doc_w > vw,
                    "nouveaux": [n for n in NEW if n in text],
                    "anciens": [o for o in OLD if o in text],
                    "consoleErrors": len(errors),
                }
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))

asyncio.run(main())
