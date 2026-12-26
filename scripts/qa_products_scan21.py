#!/usr/bin/env python3
"""QA rapide des 4 repos produits après re-sourcing scan n°21 :
captures desktop + mobile, nouveaux chiffres présents (6 859 / 29 793),
anciens absents (6 802 / 28 922 / 6 690 / 27 375 / 6 648 / 26 417), overflow
et erreurs console. Plus les pages régénérées : /zones (Invest — fenêtre
d'observation réelle « 13 décembre – 26 décembre 2026 », 3 873 résidentiels)
et /etalonnage (Pro — même fenêtre). Servir avant : npx next start
-p 3201..3204 sur chaque filiale."""
import asyncio, os, json
from playwright.async_api import async_playwright

OUT = "/tmp/qa-products-scan21"
TARGETS = [
    ("http://localhost:3201/", "pro"),
    ("http://localhost:3201/etalonnage", "pro-etalonnage"),
    ("http://localhost:3202/", "mre"),
    ("http://localhost:3203/", "invest"),
    ("http://localhost:3203/zones", "invest-zones"),
    ("http://localhost:3204/", "studio"),
    ("http://localhost:3204/suivi", "studio-suivi"),
]
NEW = ["6 859", "29 793"]
OLD = ["6 802", "28 922", "6 690", "27 375", "6 648", "26 417", "6 531",
       "6 403", "17 878", "5 977"]
FENETRE = "13 décembre – 26 décembre 2026"
RES_ACTIFS = "3 873"

def norm(t: str) -> str:
    return t.replace("\u00a0", " ").replace("\u202f", " ")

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
                text = norm(await page.evaluate("document.body.innerText"))
                shot = f"{OUT}/{name}-{vp}.png"
                await page.screenshot(path=shot, full_page=(vp == "desktop"))
                row = {
                    "status": resp.status if resp else None,
                    "overflow": doc_w > vw,
                    "nouveaux": [n for n in NEW if n in text],
                    "anciens": [o for o in OLD if o in text],
                    "consoleErrors": len(errors),
                }
                if name in ("invest-zones", "pro-etalonnage"):
                    # ces pages citent LEURS méta (résidentiels actifs + fenêtre
                    # réelle), pas les totaux globaux de la bande de preuve
                    row["fenetre_ok"] = FENETRE in text
                    row["res_actifs_ok"] = RES_ACTIFS in text
                    row["nouveaux_ok"] = row["fenetre_ok"] and row["res_actifs_ok"] and not row["anciens"]
                else:
                    row["nouveaux_ok"] = bool(row["nouveaux"]) and not row["anciens"]
                report[f"{name}-{vp}"] = row
                await page.close()
            await ctx.close()
        await browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
    bad = {k: v for k, v in report.items()
           if v["overflow"] or v["consoleErrors"] or v["status"] != 200
           or v["anciens"] or not v.get("nouveaux_ok")}
    print("\n=== RÉSUMÉ ===")
    if bad:
        for k, v in bad.items():
            extra = ""
            if "fenetre_ok" in v:
                extra = f" fenetre={v['fenetre_ok']} res_actifs={v['res_actifs_ok']}"
            print(f"  KO {k}: overflow={v['overflow']} err={v['consoleErrors']} "
                  f"anciens={v['anciens']} nouveaux="
                  f"{v['nouveaux']}{extra}")
        raise SystemExit(1)
    print(f"  {len(report)}/{len(report)} OK (200, 0 overflow, 0 erreur console, "
          f"chiffres du scan n° 21 au DOM, anciens absents, fenêtre réelle au DOM)")

asyncio.run(main())
