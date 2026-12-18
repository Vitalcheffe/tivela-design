#!/usr/bin/env python3
"""Mise à niveau des chiffres cités des 4 repos produits (pro, mre, invest,
studio) vers le scan n°12 — même base de vérité que tivela.ma :
5 977 biens actifs · 17 878 observations · 237 zones. Idempotent."""
import pathlib, sys

ROOTS = ["tivela-pro", "tivela-mre", "tivela-invest", "tivela-studio"]
PAIRS = [
    ('"5 898"', '"5 977"'),
    ('"17 118"', '"17 878"'),
    ('"236"', '"237"'),  # stat zones résolues (bande PROUVE)
    ("17 118 à ce jour", "17 878 à ce jour"),
]
errors = []
for r in ROOTS:
    base = pathlib.Path(f"/home/z/my-project/repos/{r}")
    for rel in ["src/app/page.tsx", "src/app/suivi/page.tsx"]:
        p = base / rel
        if not p.exists():
            continue
        s = p.read_text(encoding="utf-8")
        orig = s
        for old, new in PAIRS:
            s = s.replace(old, new)
        if s != orig:
            p.write_text(s, encoding="utf-8")
            print(f"  [{r}/{rel}] mis à jour")
        else:
            print(f"  [{r}/{rel}] déjà à jour ou rien à faire")
# vérification : aucun ancien chiffre restant dans src/
for r in ROOTS:
    base = pathlib.Path(f"/home/z/my-project/repos/{r}")
    for f in base.glob("src/**/*.tsx"):
        s = f.read_text(encoding="utf-8")
        for bad in ["5 898", "17 118", '"236"', "2 661"]:
            if bad in s:
                errors.append(f"{r}: {f} contient encore {bad}")
if errors:
    print("\nERREURS :")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("\nOK — aucun ancien chiffre restant dans les 4 repos produits.")
