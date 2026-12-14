#!/usr/bin/env python3
"""Build : regroupe et minifie les CSS/JS, puis génère index.html à partir de index.src.html.

Usage (depuis la racine du projet) :   python3 tools/build.py
- Source de vérité : index.src.html + css/*.css + js/*.js (tu continues à modifier ceux-là)
- Sorties générées : css/bundle.min.css, js/bundle.min.js, index.html  (à commiter)
- Minification via esbuild si Node est installé (npx), sinon simple concaténation.
- js/data/icons.js n'est pas dans le bundle : il est chargé à la demande par js/main.js.
"""
import hashlib, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / "index.src.html").read_text(encoding="utf-8")

css_files = re.findall(r'<link rel="stylesheet" href="(css/[^"]+)"', src)
js_files = re.findall(r'<script src="(js/[^"]+)"></script>', src)


def minify(text, loader):
    if shutil.which("npx"):
        r = subprocess.run(
            ["npx", "--yes", "esbuild", "--minify", f"--loader={loader}", "--legal-comments=none"],
            input=text, capture_output=True, text=True,
        )
        if r.returncode == 0:
            return r.stdout
        print("esbuild a échoué, concaténation simple :", r.stderr[:200], file=sys.stderr)
    return text


def bundle(files, loader, out):
    text = "\n".join((ROOT / f).read_text(encoding="utf-8") for f in files)
    text = minify(text, loader)
    (ROOT / out).write_text(text, encoding="utf-8")
    return hashlib.md5(text.encode()).hexdigest()[:8], len(text)


hc, sc = bundle(css_files, "css", "css/bundle.min.css")
hj, sj = bundle(js_files, "js", "js/bundle.min.js")

html = re.sub(r'(?:\s*<link rel="stylesheet" href="css/[^"]+" />)+',
              f'\n    <link rel="stylesheet" href="css/bundle.min.css?v={hc}" />', src, count=1)
html = re.sub(r'(?:\s*<script src="js/[^"]+"></script>)+',
              f'\n    <script src="js/bundle.min.js?v={hj}"></script>', html, count=1)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"CSS : {len(css_files)} fichiers -> {sc // 1024} Ko | JS : {len(js_files)} fichiers -> {sj // 1024} Ko")
