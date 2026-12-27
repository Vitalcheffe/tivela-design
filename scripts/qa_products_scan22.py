#!/usr/bin/env python3
"""QA des 4 filiales après re-sourcing scan n°22 : captures desktop 1440 +
mobile 375, erreurs console, overflow horizontal, nouveaux chiffres au DOM
(6 941 suivis / 30 526 observations ; étalonnage : 3 923 résidentiels +
Marrakech 625/16 250 ; zones : Agadir 107/15 700 + Essaouira 56/13 239 +
fenêtre « 27 décembre 2026 ») et absence des anciens (6 859 / 29 793 /
6 802 / 28 922 / 3 873 / 16 432 / 16 087 / 12 802 / 26 décembre 2026).
Ports : pro 3201, mre 3202, invest 3203, studio 3204."""
import asyncio, os, json, sys
from playwright.async_api import async_playwright

OUT = "/tmp/qa-products22"
# (url, nom, nouveaux attendus)
TARGETS = [
    ("http://localhost:3201/", "pro", ["6 941", "30 526"]),
    ("http://localhost:3201/etalonnage", "pro-etalonnage",
     ["3 923", "27 décembre 2026", "16 250", "625"]),
    ("http://localhost:3202/", "mre", ["6 941", "30 526"]),
    ("http://localhost:3203/", "invest", ["6 941", "30 526"]),
    ("http://localhost:3203/zones", "invest-zones",
     ["3 923", "27 décembre 2026", "15 700", "13 239"]),
    ("http://localhost:3204/", "studio", ["6 941", "30 526"]),
    ("http://localhost:3204/suivi", "studio-suivi", ["30 526", "3 923"]),
]
OLD = ["6 859", "29 793", "6 802", "28 922", "3 873", "16 432", "16 087",
       "12 802", "26 décembre 2026", "13 décembre – 26 décembre", "3 238"]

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
            for url, name, expected_new in TARGETS:
                page = await ctx.new_page()
                errors = []
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: errors.append(str(e)))
                resp = await page.goto(url, wait_until="networkidle")
                await page.wait_for_timeout(300)
                doc_w = await page.evaluate("document.documentElement.scrollWidth")
                text = norm(await page.evaluate("document.body.innerText"))
                missing_new = [n for n in expected_new if n not in text]
                found_old = [o for o in OLD if o in text]
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                report[f"{name}-{vp}"] = {
                    "status": resp.status if resp else None,
                    "overflow": doc_w > vw, "docW": doc_w,
                    "consoleErrors": errors[:5],
                    "missing_new": missing_new, "old_found": found_old,
                    "shot": shot,
                }
                if resp is None or resp.status != 200:
                    failures.append(f"{name}-{vp}: status {report[f'{name}-{vp}']['status']}")
                if doc_w > vw:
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
    print("\nOK — 7 pages × 2 viewports : 200, 0 overflow, 0 erreur console, chiffres scan n° 22 au DOM, anciens absents.")

asyncio.run(main())
