"""Снимает HTML-заготовки гравюр в JPEG для бэкенда."""
import os
import sys
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = r"C:\Users\MSI\Desktop\final lida"
ART = os.path.join(ROOT, "_art")
P_OUT = os.path.join(ROOT, "backend", "public", "product_img")
C_OUT = os.path.join(ROOT, "backend", "public", "category_img")
os.makedirs(P_OUT, exist_ok=True)
os.makedirs(C_OUT, exist_ok=True)

TMP = os.path.join(ART, "_png")
os.makedirs(TMP, exist_ok=True)

jobs = []
for f in sorted(os.listdir(ART)):
    if not f.endswith(".html"):
        continue
    name = f[:-5]
    jobs.append((name, os.path.join(ART, f)))

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, path in jobs:
        page = browser.new_page(viewport={"width": 1200, "height": 900}, device_scale_factor=1)
        page.goto("file:///" + path.replace("\\", "/"))
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(350)
        box = page.evaluate("() => { const b = document.body.getBoundingClientRect(); return [b.width, b.height] }")
        page.set_viewport_size({"width": int(box[0]), "height": int(box[1])})
        page.wait_for_timeout(150)
        png = os.path.join(TMP, name + ".png")
        page.screenshot(path=png, clip={"x": 0, "y": 0, "width": box[0], "height": box[1]})
        page.close()

        im = Image.open(png).convert("RGB")
        if name.startswith("cat-"):
            dst = os.path.join(C_OUT, name.replace("cat-", "") + ".jpeg")
        else:
            dst = os.path.join(P_OUT, name + ".jpeg")
        im.save(dst, quality=88, optimize=True, progressive=True)
        print(name, im.size, round(os.path.getsize(dst) / 1024), "KB")
    browser.close()
