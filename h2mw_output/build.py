#!/usr/bin/env python3
"""Régénère index.html (depuis src/template.html) puis le PDF via Playwright.
Usage : python3 build.py   (nécessite node + playwright)"""
import re, math, random, subprocess, pathlib
root = pathlib.Path(__file__).parent

def wave(w, h, n, seed=1, color="#083F91", op=1, mode="c", gap=0.45, amp=1.0, fade=0):
    r = random.Random(seed); bw = w / (n + (n - 1) * gap); out = []
    for i in range(n):
        t = i / max(n - 1, 1)
        env = 0.35 + 0.65 * abs(math.sin(t * math.pi * 2.3 + seed) * math.cos(t * 5.1 + seed * .7))
        v = max(.06, min(1, env * (0.55 + 0.45 * r.random()) * amp))
        bh = h * v; x = i * bw * (1 + gap)
        y = (h - bh) / 2 if mode == "c" else h - bh
        o = op * (1 - fade * t)
        out.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="{bw/2:.1f}" fill="{color}" opacity="{o:.2f}"/>')
    return f'<svg class="wave" xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{"".join(out)}</svg>'

def sub(m):
    a = m.group(1).split()
    w, h, n, seed = int(a[0]), int(a[1]), int(a[2]), int(a[3])
    kw = dict(x.split("=") for x in a[4:])
    return wave(w, h, n, seed, kw.get("c", "#083F91"), float(kw.get("o", 1)), kw.get("m", "c"),
                float(kw.get("g", .45)), float(kw.get("a", 1)), float(kw.get("f", 0)))

html = re.sub(r"\{\{W ([^}]*)\}\}", sub, (root / "src/template.html").read_text(encoding="utf-8"))
(root / "index.html").write_text(html, encoding="utf-8")
subprocess.run(["node", str(root / "export.cjs")], check=True)
