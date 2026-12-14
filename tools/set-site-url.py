#!/usr/bin/env python3
"""Remplace __SITE_URL__ par l'adresse définitive du site (nécessaire pour l'aperçu de partage).
Usage :  python3 tools/set-site-url.py https://artushebert.fr
"""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
    sys.exit("Usage : python3 tools/set-site-url.py https://ton-domaine.fr")
url = sys.argv[1].rstrip("/")
root = pathlib.Path(__file__).resolve().parent.parent
for name in ("index.src.html",):
    p = root / name
    t = p.read_text(encoding="utf-8")
    p.write_text(t.replace("__SITE_URL__", url), encoding="utf-8")
    print("OK :", name, "-> lance ensuite : python3 tools/build.py")
