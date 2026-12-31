// Generates the animated SVGs used in README.md.
// Run: node scripts/build-assets.mjs   (needs internet once, to embed the font)
import { writeFileSync } from "node:fs";

const INK = "#17151F", PAPER = "#F6F3EA", YELLOW = "#FFC83D", RED = "#F2503B",
      BLUE = "#3E7BFA", GREEN = "#2FB673", MUTED = "#A9A5B8", BAR = "#4A4659";

const TEXT = " ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzáéíóúñ0123456789.,:()²'-/";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

async function face(name, wdth, wght) {
  const url = `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${wdth},${wght}&text=${encodeURIComponent(TEXT)}`;
  const css = await (await fetch(url, { headers: { "User-Agent": UA } })).text();
  const src = css.match(/url\((https:[^)]+)\)/)[1];
  const b64 = Buffer.from(await (await fetch(src)).arrayBuffer()).toString("base64");
  return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
}
const FONTS = (await face("Wide", 125, 800)) + (await face("Body", 100, 500));

const BASE = `${FONTS}
text{font-family:Body,"Segoe UI",Helvetica,Arial,sans-serif;font-weight:500}
.w{font-family:Wide,"Arial Black",Arial,sans-serif;font-weight:800}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

const pct = (t, total) => +((t / total) * 100).toFixed(3) + "%";

function save(name, w, h, title, desc, css, body) {
  writeFileSync(new URL(`../assets/${name}.svg`, import.meta.url),
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${title}</title><desc id="d">${desc}</desc>
<style>${BASE}
${css}</style>
${body}
</svg>
`);
}

// ---------------------------------------------------------------- hero
{
  const balloons = [ // letter, x, y, r, fill, letter colour, sway seconds
    ["A", 596, 150, 40, RED, PAPER, 5.2],
    ["B", 686, 92, 46, PAPER, INK, 6.1],
    ["C", 774, 156, 40, BLUE, PAPER, 5.6],
    ["D", 640, 232, 34, GREEN, INK, 4.8],
    ["E", 730, 238, 36, INK, YELLOW, 5.9],
  ];
  const css = `
.rise{animation:rise 1.5s cubic-bezier(.16,1,.3,1) backwards}
.sway{animation:sway 5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes rise{from{transform:translateY(420px)}}
@keyframes sway{from{transform:rotate(-3deg) translateY(3px)}to{transform:rotate(3deg) translateY(-6px)}}`;
  const body = `<defs><clipPath id="c"><rect width="860" height="360" rx="14"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="860" height="360" fill="${YELLOW}"/>
${balloons.map(([l, x, y, r, f, c, s], i) => `<g class="rise" style="animation-delay:${(0.15 + i * 0.22).toFixed(2)}s"><g class="sway" style="animation-duration:${s}s;animation-delay:-${i * 1.3}s">
<path d="M${x} ${y + r * 1.2}C${x - 14} ${y + r + 60} ${x + 14} ${y + r + 110} ${x} 400" fill="none" stroke="${INK}" stroke-width="1.5"/>
<path d="M${x - 6} ${y + r * 1.2 + 7}L${x} ${y + r * 1.12}L${x + 6} ${y + r * 1.2 + 7}Z" fill="${f}"/>
<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${f}"/>
<text class="w" x="${x}" y="${y + r * 0.27}" text-anchor="middle" font-size="${r * 0.78}" fill="${c}">${l}</text></g></g>`).join("\n")}
<g fill="${INK}">
<text class="w" x="44" y="128" font-size="74" letter-spacing="-2">Fabio</text>
<text class="w" x="44" y="204" font-size="74" letter-spacing="-2">Fernández</text>
<text x="46" y="268" font-size="24">Software developer</text>
<text x="46" y="300" font-size="24">and QA automation engineer</text>
</g></g>`;
  save("hero", 860, 360, "Fabio Fernández, software developer and QA automation engineer",
    "Five balloons lettered A to E rise beside the name, like the ones ICPC teams receive for each solved problem.", css, body);
}

// ---------------------------------------------------------------- race
{
  const H = [1, 8, 6, 2, 5, 4, 8, 3, 7];
  const area = (i, j) => (j - i) * Math.min(H[i], H[j]);
  const naive = [], fast = [];
  for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) naive.push([i, j]);
  for (let l = 0, r = H.length - 1; l < r;) { fast.push([l, r]); H[l] < H[r] ? l++ : r--; }

  const TICK = 0.42, TOTAL = naive.length * TICK + 3.5;
  const STEP = 40, UNIT = 19, BW = 14, FLOOR = 262;
  const anim = (id, vals, ease) => { // one value per tick, last one holds
    const k = [];
    vals.forEach((v, n) => {
      k.push(`${pct(n * TICK, TOTAL)}{${v}}`);
      if (ease) k.push(`${pct((n + 0.45) * TICK, TOTAL)}{${v}}`);
    });
    k.push(`100%{${vals.at(-1)}}`);
    return `@keyframes ${id}{${k.join("")}}#${id}{${vals.at(-1)};animation:${id} ${TOTAL}s ${ease ? "ease-in-out" : "step-end"} infinite}`;
  };

  let css = "", body = `<rect width="860" height="430" rx="14" fill="${INK}"/>`;
  const panel = (p, x0, name, cost, steps, ease) => {
    const bx = i => x0 + 6 + i * STEP;
    let best = 0;
    const bests = steps.map(([i, j]) => (best = Math.max(best, area(i, j))));
    css += anim(`${p}i`, steps.map(([i]) => `transform:translateX(${bx(i)}px) scaleY(${H[i]})`), ease);
    css += anim(`${p}j`, steps.map(([, j]) => `transform:translateX(${bx(j)}px) scaleY(${H[j]})`), ease);
    css += anim(`${p}w`, steps.map(([i, j]) => `transform:translateX(${bx(i) + BW / 2}px) scale(${(j - i) * STEP},${Math.min(H[i], H[j])})`), ease);
    css += anim(`${p}n`, steps.map((_, n) => `transform:translateY(${-n * 60}px)`), false);
    css += anim(`${p}b`, bests.map(v => `transform:translateY(${-[...new Set(bests)].indexOf(v) * 60}px)`), false);
    const end = pct(steps.length * TICK, TOTAL);
    css += `@keyframes ${p}d{0%{opacity:0}${end}{opacity:1}100%{opacity:1}}#${p}d{animation:${p}d ${TOTAL}s step-end infinite}`;
    const strip = (id, vals, x) => `<g clip-path="url(#${id}c)"><g id="${id}">${vals.map((v, n) => `<text class="w" x="${x}" y="${352 + n * 60}" font-size="40" fill="${PAPER}">${v}</text>`).join("")}</g></g>
<clipPath id="${id}c"><rect x="${x - 4}" y="312" width="110" height="52"/></clipPath>`;
    body += `
<text class="w" x="${x0}" y="52" font-size="23" fill="${PAPER}">${name}</text>
<text x="${x0 + 340}" y="52" font-size="21" fill="${MUTED}" text-anchor="end">${cost}</text>
<g transform="translate(0 ${FLOOR})"><rect id="${p}w" y="${-UNIT}" width="1" height="${UNIT}" fill="${BLUE}" opacity=".55"/></g>
${H.map((h, i) => `<rect x="${bx(i)}" y="${FLOOR - h * UNIT}" width="${BW}" height="${h * UNIT}" fill="${BAR}"/>`).join("")}
<g transform="translate(0 ${FLOOR})"><rect id="${p}i" y="${-UNIT}" width="${BW}" height="${UNIT}" fill="${YELLOW}"/><rect id="${p}j" y="${-UNIT}" width="${BW}" height="${UNIT}" fill="${YELLOW}"/></g>
<rect x="${x0}" y="${FLOOR}" width="340" height="2" fill="${MUTED}"/>
${strip(`${p}n`, steps.map((_, n) => n + 1), x0)}${strip(`${p}b`, [...new Set(bests)], x0 + 150)}
<text x="${x0}" y="388" font-size="18" fill="${MUTED}">pairs checked</text>
<text x="${x0 + 150}" y="388" font-size="18" fill="${MUTED}">best area</text>
<g id="${p}d"><circle cx="${x0 + 312}" cy="338" r="24" fill="${GREEN}"/><path d="M${x0 + 301} 338l8 9l15 -17" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  };
  // #id rules transform from the svg origin of each translated group
  panel("a", 50, "Every pair", "O(n²)", naive, false);
  panel("b", 470, "Two pointers", "O(n)", fast, true);
  save("two-pointers", 860, 430, "Container With Most Water solved two ways",
    `Brute force checks ${naive.length} pairs while two pointers checks ${fast.length}. Both find the best area, 49.`, css, body);
}

// ---------------------------------------------------------------- agent loop
{
  const T = 13, Y = 150, W = 136, X = [22, 192, 362, 532, 702];
  const nodes = [["I define", "the problem", 1], ["Agent", "writes a draft", 0], ["Tests", "try to break it", 0], ["I review", "every line", 1], ["Merge", "I own it", 1]];
  const cx = i => X[i] + W / 2;
  // [time, x, y] : fails tests once, gets sent back in review once, then ships
  const top = Y - 62, bot = Y + 142;
  const path = [[0, 0, 0], [.8, 0, 0], [1.4, 1, 0], [2.2, 1, 0], [2.8, 2, 0], [3.6, 2, 0], [3.9, 2, top], [4.5, 1, top], [4.8, 1, 0], [5.5, 1, 0], [6.1, 2, 0], [6.7, 2, 0], [7.3, 3, 0], [8.1, 3, 0], [8.4, 3, bot], [9.2, 1, bot], [9.5, 1, 0], [10, 1, 0], [10.4, 2, 0], [10.7, 2, 0], [11.1, 3, 0], [11.5, 3, 0], [11.9, 4, 0], [T, 4, 0]];
  const pos = ([, i, y]) => `transform:translate(${cx(i)}px,${y || Y}px)`;
  const flash = (id, a, b) => `#${id}{opacity:0;animation:${id} ${T}s step-end infinite}@keyframes ${id}{0%{opacity:0}${pct(a, T)}{opacity:1}${pct(b, T)}{opacity:0}100%{opacity:0}}`;
  const css = `#tok{${pos(path.at(-1))};animation:tok ${T}s ease-in-out infinite}
@keyframes tok{${path.map(p => `${pct(p[0], T)}{${pos(p)}}`).join("")}}
${flash("f1", 3.1, 4.8)}${flash("f2", 7.7, 9.5)}
#ok{animation:ok ${T}s step-end infinite}@keyframes ok{0%{opacity:0}${pct(11.8, T)}{opacity:1}100%{opacity:1}}`;
  const body = `<rect width="860" height="350" rx="14" fill="${INK}"/>
<g fill="none" stroke="${BAR}" stroke-width="3">
<path d="M${cx(0)} ${Y}H${cx(4)}"/>
<path d="M${cx(2)} ${Y}V${top}H${cx(1)}V${Y}" stroke="#77728A" stroke-dasharray="3 7"/>
<path d="M${cx(3)} ${Y}V${bot}H${cx(1)}V${Y}" stroke="#77728A" stroke-dasharray="3 7"/></g>
<text x="${(cx(1) + cx(2)) / 2}" y="${top - 20}" font-size="18" fill="${MUTED}" text-anchor="middle">fails</text>
<text x="${cx(2)}" y="${bot + 40}" font-size="18" fill="${MUTED}" text-anchor="middle">not good enough</text>
${nodes.map(([a, b, me], i) => `<rect x="${X[i]}" y="${Y - 22}" width="${W}" height="112" rx="10" fill="${me ? YELLOW : "#2A2736"}"/>
<text class="w" x="${cx(i)}" y="${Y + 46}" font-size="20" fill="${me ? INK : PAPER}" text-anchor="middle">${a}</text>
<text x="${cx(i)}" y="${Y + 71}" font-size="17" fill="${me ? INK : MUTED}" text-anchor="middle">${b}</text>`).join("\n")}
<g id="tok"><circle r="14" fill="${BLUE}" stroke="${PAPER}" stroke-width="3"/><circle id="f1" r="14" fill="${RED}" stroke="${PAPER}" stroke-width="3"/><circle id="f2" r="14" fill="${RED}" stroke="${PAPER}" stroke-width="3"/><circle id="ok" r="14" fill="${GREEN}" stroke="${PAPER}" stroke-width="3"/></g>`;
  save("agent-loop", 860, 350, "How I work with AI agents",
    "I define the problem, an agent drafts, tests try to break it, I review every line, and only then it merges. Failed tests and rejected reviews go back to the agent. The steps in yellow are mine.", css, body);
}
