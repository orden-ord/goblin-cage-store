/**
 * Гравюры каталога: плотный контур, ручная подкраска, штриховка в тенях.
 * Одна сетка пропорций, разные силуэты. Результат сохраняется как JPEG
 * и раздаётся бэкендом — фронтенд получает готовые изображения.
 */

const INK = "#221a12";
const WOOD = "#c08a52";
const WOOD_DARK = "#8a5a2e";
const IRON = "#6d6a63";
const IRON_DARK = "#3b3833";
const DARK = "#18140f";
const BRASS = "#c79a4b";
const BRASS_DARK = "#8e6a28";
const PAPER = "#f7efdd";

let uid = 0;

function defs() {
  const s = `s${uid++}`;
  const h = `h${uid++}`;
  return {
    shadow: s,
    hatch: h,
    markup: `<filter id="${s}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="9"/>
      </filter>
      <pattern id="${h}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="${INK}" stroke-width="1.1" opacity=".5"/>
      </pattern>`,
  };
}

const groundShadow = (d, cy = 352, rx = 142, ry = 15) =>
  `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="${ry}" fill="${INK}" opacity=".18" filter="url(#${d.shadow})"/>`;

/* --------------------------------------------------------------- КЛЕТКА */

const CAGE = {
  classic: { top: 98, cornice: 64, apex: 24, roof: "peak", bars: 5, tint: null },
  prime: { top: 90, cornice: 56, apex: 16, roof: "peak", bars: 5, gold: true },
  gon: { top: 114, cornice: 80, apex: 60, roof: "slope", bars: 6, green: true },
  siege: { top: 86, cornice: 52, apex: 40, roof: "battlement", bars: 8, braces: true, red: true },
  hogstop: { top: 106, cornice: 72, apex: 48, roof: "battlement", bars: 6, bands: true },
  endless: { top: 94, cornice: 60, apex: 20, roof: "peak", bars: 6, depth: true, violet: true },
};

const BASE = 318;

function roofMarkup(v, cfg, d) {
  if (cfg.roof === "peak") {
    return `<g>
      <path d="M42 ${v.cornice} L200 ${v.apex} L358 ${v.cornice} Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3"/>
      <path d="M66 ${v.cornice - 6} L200 ${v.apex + 14} L334 ${v.cornice - 6}" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".45"/>
      <path d="M124 ${v.cornice - 4} L200 ${v.apex + 28} M276 ${v.cornice - 4} L200 ${v.apex + 28}" stroke="${INK}" stroke-width="1.4" opacity=".3"/>
      <circle cx="200" cy="${v.apex - 10}" r="11" fill="none" stroke="${INK}" stroke-width="4"/>
      ${cfg.gold ? `<circle cx="200" cy="${v.apex - 10}" r="4" fill="${BRASS}"/>` : ""}
    </g>`;
  }
  if (cfg.roof === "slope") {
    return `<g>
      <path d="M40 ${v.cornice} L360 ${v.cornice - 38} L360 ${v.cornice} Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3"/>
      <path d="M64 ${v.cornice - 5} L346 ${v.cornice - 34}" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".45"/>
      <path d="M296 ${v.cornice - 32}v-16" stroke="${INK}" stroke-width="3"/>
      <circle cx="296" cy="${v.cornice - 52}" r="8" fill="none" stroke="${INK}" stroke-width="3"/>
    </g>`;
  }
  const blocks = Array.from({ length: 6 }, (_, i) => `<rect x="${56 + i * 50}" y="${v.cornice - 18}" width="32" height="18" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="2.6"/>`).join("");
  return `<g>${blocks}</g>`;
}

export function cageSVG(variant = "classic") {
  const cfg = CAGE[variant] ?? CAGE.classic;
  const d = defs();
  const v = { top: cfg.top, cornice: cfg.cornice, apex: cfg.apex };
  const bars = Array.from({ length: cfg.bars }, (_, i) => 96 + (208 / (cfg.bars - 1)) * i);
  const thick = cfg.braces || cfg.bands ? 7 : 6;

  const accent = cfg.gold ? BRASS : cfg.green ? "#7c9b3f" : cfg.red ? "#a8453a" : cfg.violet ? "#6b4a8f" : WOOD;

  const depth = cfg.depth
    ? `<g opacity=".55" fill="none" stroke="${INK}" stroke-width="2">
        <rect x="126" y="${v.top + 30}" width="148" height="160"/>
        <path d="M96 ${v.top + 4} L126 ${v.top + 30}M304 ${v.top + 4} L274 ${v.top + 30}"/>
        <path d="M96 ${BASE - 4} L126 ${BASE - 30}M304 ${BASE - 4} L274 ${BASE - 30}"/>
      </g>`
    : "";

  const bands = cfg.bands
    ? `<g fill="${IRON_DARK}" stroke="${INK}" stroke-width="2.4">
        <rect x="94" y="${v.top + 66}" width="212" height="12"/>
        <rect x="94" y="${BASE - 74}" width="212" height="12"/>
      </g>`
    : "";

  const braces = cfg.braces
    ? `<g stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".85">
        <path d="M100 ${BASE - 20} L166 246"/><path d="M300 ${BASE - 20} L234 246"/>
      </g>`
    : "";

  const hatching = `<rect x="96" y="${v.top + 4}" width="208" height="${BASE - v.top - 8}" fill="url(#${d.hatch})" opacity=".18"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}</defs>
    ${groundShadow(d)}

    <!-- внутренняя тьма -->
    <rect x="96" y="${v.top + 4}" width="208" height="${BASE - v.top - 4}" fill="${DARK}"/>
    ${hatching}
    <g fill="none" stroke="${accent}" stroke-width="2.6" opacity=".85">
      <ellipse cx="186" cy="${v.top + 108}" rx="5" ry="6"/>
      <ellipse cx="214" cy="${v.top + 109}" rx="5" ry="6"/>
    </g>
    ${depth}

    <!-- прутья -->
    <g fill="${IRON}" stroke="${INK}" stroke-width="2.6">
      ${bars.map((x) => `<rect x="${(x - thick / 2).toFixed(1)}" y="${v.top + 4}" width="${thick}" height="${BASE - v.top - 4}" rx="1.5"/>`).join("")}
    </g>

    <!-- поперечные связи -->
    <g stroke="${INK}" stroke-width="2" opacity=".35">
      <path d="M96 ${v.top + 56}h208"/><path d="M96 ${BASE - 76}h208"/>
    </g>

    ${bands}

    <!-- дверца -->
    <g>
      <rect x="170" y="244" width="60" height="${BASE - 244}" fill="${IRON_DARK}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="220" cy="288" r="5" fill="none" stroke="${BRASS}" stroke-width="2.4"/>
    </g>

    <!-- стойки -->
    <g fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3">
      <rect x="60" y="${v.top - 4}" width="36" height="${BASE - v.top + 4}"/>
      <rect x="304" y="${v.top - 4}" width="36" height="${BASE - v.top + 4}"/>
    </g>
    <g stroke="${INK}" stroke-width="1.4" opacity=".3">
      <path d="M68 ${v.top + 20}v${BASE - v.top - 40}M88 ${v.top + 20}v${BASE - v.top - 40}"/>
      <path d="M312 ${v.top + 20}v${BASE - v.top - 40}M332 ${v.top + 20}v${BASE - v.top - 40}"/>
    </g>

    <!-- карниз -->
    <g fill="${WOOD}" stroke="${INK}" stroke-width="3">
      <rect x="40" y="${v.cornice}" width="320" height="34"/>
    </g>
    <g stroke="${INK}" stroke-width="1.4" opacity=".35">
      <path d="M52 ${v.cornice + 10}h296"/><path d="M52 ${v.cornice + 24}h296"/>
    </g>

    ${roofMarkup(v, cfg, d)}

    <!-- цоколь -->
    <g fill="${WOOD}" stroke="${INK}" stroke-width="3">
      <rect x="44" y="${BASE}" width="312" height="34"/>
    </g>
    <g stroke="${INK}" stroke-width="1.4" opacity=".32">
      <path d="M58 ${BASE + 12}h284"/>
    </g>

    <!-- металлические накладки -->
    ${[
      { x: 54, y: v.top - 10 },
      { x: 302, y: v.top - 10 },
      { x: 54, y: BASE - 40 },
      { x: 302, y: BASE - 40 },
    ]
      .map(
        (p) => `<g>
          <rect x="${p.x}" y="${p.y}" width="44" height="44" fill="${IRON_DARK}" stroke="${INK}" stroke-width="2.6"/>
          <path d="M${p.x + 22} ${p.y + 12} l12 10 -12 10 -12 -10Z" fill="${BRASS}" stroke="${INK}" stroke-width="1.8"/>
          <path d="M${p.x + 22} ${p.y + 12}v20M${p.x + 10} ${p.y + 22}h24" stroke="${INK}" stroke-width="1.2" opacity=".55"/>
        </g>`,
      )
      .join("")}

    ${braces}
    ${cfg.gold ? `<path d="M96 ${v.top + 128}h208" stroke="${BRASS}" stroke-width="5" opacity=".9"/>` : ""}
  </svg>`;
}

/* --------------------------------------------------------------- ОБЪЕКТЫ */

function frame(tint, inner, cy = 352) {
  const d = defs();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}
      <radialGradient id="wash">
        <stop offset="0" stop-color="${tint}" stop-opacity=".18"/>
        <stop offset=".6" stop-color="${tint}" stop-opacity=".07"/>
        <stop offset="1" stop-color="${tint}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="200" cy="${cy}" rx="118" ry="14" fill="${INK}" opacity=".16" filter="url(#${d.shadow})"/>
    <circle cx="200" cy="200" r="172" fill="url(#wash)"/>
    ${inner}
  </svg>`;
}

export function lockSVG(variant = "goblin") {
  const quiet = variant === "quiet";
  const body = quiet ? IRON : WOOD_DARK;
  return frame(
    quiet ? "#42617a" : "#8a5a2e",
    `<g>
      <path d="M148 198v-44a52 52 0 0 1 104 0v44" fill="none" stroke="${INK}" stroke-width="14"/>
      <path d="M148 198v-44a52 52 0 0 1 104 0v44" fill="none" stroke="${quiet ? IRON : "#9a9186"}" stroke-width="8"/>
      <rect x="116" y="194" width="168" height="146" rx="10" fill="${body}" stroke="${INK}" stroke-width="3"/>
      <rect x="126" y="204" width="148" height="126" rx="6" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".35"/>
      ${quiet ? `<path d="M126 232h148M126 300h148" stroke="${INK}" stroke-width="1.6" opacity=".3"/>` : ""}
      <circle cx="200" cy="248" r="15" fill="${DARK}" stroke="${INK}" stroke-width="2.6"/>
      <path d="M192 260h16l6 38h-28Z" fill="${DARK}" stroke="${INK}" stroke-width="2.6"/>
      ${quiet ? "" : `<circle cx="136" cy="318" r="4" fill="${BRASS}" stroke="${INK}" stroke-width="1.6"/><circle cx="264" cy="318" r="4" fill="${BRASS}" stroke="${INK}" stroke-width="1.6"/>`}
    </g>`,
  );
}

export function chainSVG(variant = "brass") {
  const heavy = variant === "ship";
  const body = heavy ? IRON_DARK : BRASS;
  const w = heavy ? 11 : 9;
  const links = [
    { x: 268, y: 146, rx: 30, ry: 38, a: 18 },
    { x: 230, y: 196, rx: 27, ry: 35, a: 38 },
    { x: 192, y: 246, rx: 27, ry: 35, a: 38 },
    { x: 154, y: 296, rx: 26, ry: 33, a: 38 },
  ];
  return frame(
    heavy ? "#42617a" : "#8a5a2e",
    `<g>
      <circle cx="278" cy="122" r="30" fill="none" stroke="${INK}" stroke-width="${w + 4}"/>
      <circle cx="278" cy="122" r="30" fill="none" stroke="${body}" stroke-width="${w}"/>
      ${links
        .map(
          (l, i) => `<g transform="rotate(${l.a} ${l.x} ${l.y})">
            <ellipse cx="${l.x}" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" fill="none" stroke="${INK}" stroke-width="${w + 4}"/>
            <ellipse cx="${l.x}" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" fill="none" stroke="${i % 2 ? body : heavy ? IRON : BRASS_DARK}" stroke-width="${w}"/>
          </g>`,
        )
        .join("")}
    </g>`,
  );
}

export function elixirSVG(variant = "moonshine") {
  const purple = variant === "moonshine";
  const tint = purple ? "#6b4a8f" : "#42617a";
  const liquid = purple ? "#7a52a6" : "#5b86a8";
  const d = defs();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}
      <radialGradient id="wash-e">
        <stop offset="0" stop-color="${tint}" stop-opacity=".18"/>
        <stop offset="1" stop-color="${tint}" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="belly-${d.hatch}"><circle cx="200" cy="268" r="86"/></clipPath>
    </defs>
    <ellipse cx="200" cy="366" rx="104" ry="13" fill="${INK}" opacity=".16" filter="url(#${d.shadow})"/>
    <circle cx="200" cy="215" r="172" fill="url(#wash-e)"/>
    <rect x="172" y="66" width="56" height="34" rx="5" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>
    <path d="M176 100h48v34l44 42a86 86 0 0 1-136 0l44-42V100Z" fill="rgba(255,252,244,.72)" stroke="${INK}" stroke-width="3"/>
    <g clip-path="url(#belly-${d.hatch})">
      <rect x="100" y="232" width="200" height="140" fill="${liquid}"/>
      <rect x="100" y="232" width="200" height="140" fill="url(#${d.hatch})" opacity=".2"/>
      <path d="M104 234q40-14 96 0t96 0" fill="none" stroke="${INK}" stroke-width="2.6"/>
    </g>
    <circle cx="200" cy="268" r="86" fill="none" stroke="${INK}" stroke-width="3"/>
    <g fill="rgba(255,255,255,.5)">
      <circle cx="172" cy="290" r="7"/><circle cx="212" cy="316" r="10"/><circle cx="190" cy="340" r="5"/>
    </g>
    <rect x="150" y="238" width="100" height="46" rx="3" transform="rotate(-6 200 261)" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>
    <g transform="rotate(-6 200 261)" stroke="${INK}" stroke-width="2" opacity=".6">
      <path d="M168 256h64"/><path d="M168 268h40"/>
    </g>
  </svg>`;
}

export function tokenSVG() {
  const d = defs();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}</defs>
    <ellipse cx="200" cy="342" rx="116" ry="14" fill="${INK}" opacity=".2" filter="url(#${d.shadow})"/>
    <circle cx="200" cy="196" r="124" fill="${BRASS_DARK}" stroke="${INK}" stroke-width="3"/>
    <circle cx="200" cy="196" r="112" fill="${BRASS}" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="200" cy="196" r="112" fill="url(#${d.hatch})" opacity=".18"/>
    <circle cx="200" cy="196" r="96" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".55"/>
    <g fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <rect x="170" y="164" width="60" height="64" rx="2"/>
      <path d="M170 186h60M170 210h60M186 164v64M214 164v64"/>
    </g>
    <path d="M182 196a18 18 0 0 1 36 0" fill="none" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="200" cy="146" r="9" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const x = 200 + Math.cos(a) * 118;
      const y = 196 + Math.sin(a) * 118;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${INK}" opacity=".55"/>`;
    }).join("")}
  </svg>`;
}

export function toothSVG() {
  const d = defs();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}</defs>
    <ellipse cx="200" cy="344" rx="104" ry="13" fill="${INK}" opacity=".16" filter="url(#${d.shadow})"/>
    <circle cx="200" cy="200" r="165" fill="url(#wash-e)"/>
    <path d="M136 146c30-26 48 4 68-10 20 14 38-16 68 10 28 24 24 66 12 98-10 26-14 52-22 74-6 18-12 32-26 30-16-2-18-30-26-56-4-16-10-26-18-26s-14 10-18 26c-8 26-10 54-26 56-14 2-20-12-26-30-8-22-12-48-22-74-12-32-16-74 12-98Z"
      fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M136 146c30-26 48 4 68-10 20 14 38-16 68 10 28 24 24 66 12 98-10 26-14 52-22 74-6 18-12 32-26 30-16-2-18-30-26-56-4-16-10-26-18-26s-14 10-18 26c-8 26-10 54-26 56-14 2-20-12-26-30-8-22-12-48-22-74-12-32-16-74 12-98Z"
      fill="url(#${d.hatch})" opacity=".22"/>
    <path d="M158 168q-10 46 4 82" fill="none" stroke="${INK}" stroke-width="2" opacity=".3"/>
    <path d="M244 172q8 40-2 74" fill="none" stroke="${INK}" stroke-width="2" opacity=".22"/>
    <path d="M196 130l-14 32 20 8-16 30" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".45"/>
    <path d="M118 106l6 17 17 6-17 6-6 17-6-17-17-6 17-6Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
  </svg>`;
}

export function signSVG() {
  const d = defs();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>${d.markup}</defs>
    <ellipse cx="200" cy="348" rx="124" ry="14" fill="${INK}" opacity=".16" filter="url(#${d.shadow})"/>
    <g fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3">
      <rect x="168" y="268" width="14" height="76"/><rect x="218" y="268" width="14" height="76"/>
    </g>
    <rect x="72" y="138" width="256" height="146" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>
    <rect x="84" y="150" width="232" height="122" rx="2" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".45"/>
    <g fill="${INK}" opacity=".7">
      <circle cx="100" cy="166" r="4"/><circle cx="300" cy="166" r="4"/>
      <circle cx="100" cy="256" r="4"/><circle cx="300" cy="256" r="4"/>
    </g>
    <text x="200" y="204" text-anchor="middle" fill="${INK}" font-family="Yeseva One" font-size="31" letter-spacing="0">НЕ КОРМИТЬ</text>
    <path d="M136 220h128" stroke="${INK}" stroke-width="1.6" opacity=".4"/>
    <text x="200" y="248" text-anchor="middle" fill="${INK}" opacity=".75" font-family="Yeseva One" font-size="17" letter-spacing="3">ГОБЛИН</text>
    <rect x="72" y="138" width="256" height="146" rx="4" fill="url(#${d.hatch})" opacity=".14"/>
  </svg>`;
}

export const ART = {
  "cage-classic": () => cageSVG("classic"),
  "cage-prime": () => cageSVG("prime"),
  "cage-gon": () => cageSVG("gon"),
  "cage-siege": () => cageSVG("siege"),
  "cage-hogstop": () => cageSVG("hogstop"),
  "cage-endless": () => cageSVG("endless"),
  "lock-goblin": () => lockSVG("goblin"),
  "lock-quiet": () => lockSVG("quiet"),
  "chain-ship": () => chainSVG("ship"),
  "chain-brass": () => chainSVG("brass"),
  "elixir-moonshine": () => elixirSVG("moonshine"),
  "elixir-quiet": () => elixirSVG("quiet"),
  "token-pirate": () => tokenSVG(),
  "tooth-goblin": () => toothSVG(),
};

export const CATEGORY_ART = {
  "cat-cages": () => cageSVG("prime"),
  "cat-locks": () => chainSVG("ship"),
  "cat-elixirs": () => elixirSVG("moonshine"),
  "cat-curios": () => tokenSVG(),
};
