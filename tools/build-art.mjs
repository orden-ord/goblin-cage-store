/**
 * Собирает HTML-страницы с гравюрами: их затем снимает headless-браузер,
 * и готовые JPEG уезжают в public/product_img и public/category_img бэкенда.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ART, CATEGORY_ART } from "./art.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const out = resolve(root, "_art");
mkdirSync(out, { recursive: true });

const paper = readFileSync(resolve(root, "src/assets/images/paper-tile.jpg")).toString("base64");
const font = readFileSync(resolve(root, "src/assets/fonts/yeseva-one-400-normal-cyrillic.woff2")).toString("base64");

function page(svg, { w, h, scale }) {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>
  @font-face{font-family:'Yeseva One';src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400;font-display:block}
  html,body{margin:0;padding:0;width:${w}px;height:${h}px;overflow:hidden}
  body{
    background-color:#f4f0e7;
    background-image:
      radial-gradient(130% 110% at 50% 0%, rgba(255,253,246,.9) 0%, rgba(255,253,246,0) 62%),
      radial-gradient(120% 120% at 50% 110%, rgba(120,100,76,.07) 0%, rgba(120,100,76,0) 58%),
      linear-gradient(rgba(246,242,234,.62), rgba(246,242,234,.62)),
      url(data:image/jpeg;base64,${paper});
    background-size:auto,auto,auto,520px 520px;
    display:grid;place-items:center;
  }
  svg{width:${scale}px;height:${scale}px;display:block}
  </style></head><body><span style="font-family:'Yeseva One';position:absolute;left:-9999px;top:0">Привет</span>${svg}</body></html>`;
}

for (const [name, make] of Object.entries(ART)) {
  writeFileSync(resolve(out, `${name}.html`), page(make(), { w: 900, h: 900, scale: 700 }), "utf8");
}

for (const [name, make] of Object.entries(CATEGORY_ART)) {
  writeFileSync(resolve(out, `${name}.html`), page(make(), { w: 1200, h: 800, scale: 700 }), "utf8");
}

console.log("html:", Object.keys(ART).length, "products,", Object.keys(CATEGORY_ART).length, "categories");
