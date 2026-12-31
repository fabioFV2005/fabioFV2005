// Generates the animated SVGs used in README.md.
// Run: node scripts/build-assets.mjs   (needs internet once, to embed the font)
import { writeFileSync } from "node:fs";

const INK = "#17151F", PAPER = "#F6F3EA", YELLOW = "#FFC83D", RED = "#F2503B",
      BLUE = "#3E7BFA", GREEN = "#2FB673", MUTED = "#A9A5B8", BAR = "#4A4659";

const TEXT = " ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzáéíóúñ0123456789.,:()²·'-/";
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

// ---------------------------------------------------------------- shared by the algorithm races
// One value per tick; the last one holds until the loop restarts.
function ticks(id, vals, tick, total, ease) {
  const k = [];
  vals.forEach((v, n) => {
    k.push(`${pct(n * tick, total)}{${v}}`);
    if (ease) k.push(`${pct((n + 0.45) * tick, total)}{${v}}`);
  });
  k.push(`100%{${vals.at(-1)}}`);
  return `@keyframes ${id}{${k.join("")}}#${id}{${vals.at(-1)};animation:${id} ${total}s ${ease ? "ease-in-out" : "step-end"} infinite}\n`;
}
const showFrom = (id, n, tick, total) =>
  `@keyframes ${id}{0%{opacity:0}${pct(n * tick, total)}{opacity:1}100%{opacity:1}}#${id}{animation:${id} ${total}s step-end infinite}\n`;

// A number that changes every tick: a vertical strip of values behind a window.
function counter(id, vals, x, y, label, tick, total) {
  const uniq = vals.filter((v, i) => v !== vals[i - 1]);
  let at = -1;
  const rows = vals.map((v, i) => (v !== vals[i - 1] ? ++at : at));
  return {
    css: ticks(id, rows.map(r => `transform:translateY(${-r * 60}px)`), tick, total),
    svg: `<clipPath id="${id}c"><rect x="${x - 4}" y="${y - 38}" width="108" height="50"/></clipPath>
<g clip-path="url(#${id}c)"><g id="${id}">${uniq.map((v, n) => `<text class="w" x="${x}" y="${y + n * 60}" font-size="38" fill="${PAPER}">${v}</text>`).join("")}</g></g>
<text x="${x}" y="${y + 27}" font-size="18" fill="${MUTED}">${label}</text>`,
  };
}
const check = (id, x, y) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="22" fill="${GREEN}"/><path d="M${x - 10} ${y}l7 8l14 -16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const header = (x0, name, cost) => `<text class="w" x="${x0}" y="52" font-size="23" fill="${PAPER}">${name}</text>
<text x="${x0 + 340}" y="52" font-size="21" fill="${MUTED}" text-anchor="end">${cost}</text>`;

// ---------------------------------------------------------------- two pointers
{
  const H = [1, 8, 6, 2, 5, 4, 8, 3, 7];
  const area = (i, j) => (j - i) * Math.min(H[i], H[j]);
  const naive = [], fast = [];
  for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) naive.push([i, j]);
  for (let l = 0, r = H.length - 1; l < r;) { fast.push([l, r]); H[l] < H[r] ? l++ : r--; }

  const TICK = 0.42, TOTAL = naive.length * TICK + 3.5;
  const STEP = 40, UNIT = 19, BW = 14, FLOOR = 262, CELL = 17;
  let css = "", body = `<rect width="860" height="510" rx="14" fill="${INK}"/>`;
  const panel = (p, x0, name, cost, rule, steps, ease) => {
    const bx = i => x0 + 6 + i * STEP;
    let best = 0;
    const bests = steps.map(([i, j]) => (best = Math.max(best, area(i, j))));
    css += ticks(`${p}i`, steps.map(([i]) => `transform:translateX(${bx(i)}px) scaleY(${H[i]})`), TICK, TOTAL, ease);
    css += ticks(`${p}j`, steps.map(([, j]) => `transform:translateX(${bx(j)}px) scaleY(${H[j]})`), TICK, TOTAL, ease);
    css += ticks(`${p}w`, steps.map(([i, j]) => `transform:translateX(${bx(i) + BW / 2}px) scale(${(j - i) * STEP},${Math.min(H[i], H[j])})`), TICK, TOTAL, ease);
    if (ease) H.forEach((_, b) => { css += ticks(`${p}h${b}`, steps.map(([l, r]) => `opacity:${b < l || b > r ? 0.35 : 1}`), TICK, TOTAL); });
    steps.forEach((_, n) => { css += showFrom(`${p}m${n}`, n, TICK, TOTAL); });
    css += showFrom(`${p}d`, steps.length, TICK, TOTAL);
    const pairs = counter(`${p}n`, steps.map((_, n) => n + 1), x0, 356, "pairs checked", TICK, TOTAL);
    const top = counter(`${p}b`, bests, x0, 442, "best area", TICK, TOTAL);
    css += pairs.css + top.css;
    const mx = j => x0 + 204 + (j - 1) * CELL, my = i => 326 + i * CELL;
    const cell = (i, j, extra) => `<rect x="${mx(j)}" y="${my(i)}" width="${CELL - 3}" height="${CELL - 3}" rx="2" ${extra}/>`;
    body += `
${header(x0, name, cost)}
<g transform="translate(0 ${FLOOR})"><rect id="${p}w" y="${-UNIT}" width="1" height="${UNIT}" fill="${BLUE}" opacity=".55"/></g>
${H.map((h, i) => `<rect id="${p}h${i}" x="${bx(i)}" y="${FLOOR - h * UNIT}" width="${BW}" height="${h * UNIT}" fill="${BAR}"/>`).join("")}
<g transform="translate(0 ${FLOOR})"><rect id="${p}i" y="${-UNIT}" width="${BW}" height="${UNIT}" fill="${YELLOW}"/><rect id="${p}j" y="${-UNIT}" width="${BW}" height="${UNIT}" fill="${YELLOW}"/></g>
<rect x="${x0}" y="${FLOOR}" width="340" height="2" fill="${MUTED}"/>
<text x="${x0}" y="294" font-size="18" fill="${MUTED}">${rule}</text>
${pairs.svg}${top.svg}
${naive.map(([i, j]) => cell(i, j, `fill="${BAR}" opacity=".7"`)).join("")}
${steps.map(([i, j], n) => cell(i, j, `id="${p}m${n}" fill="${YELLOW}"`)).join("")}
${check(`${p}d`, x0 + 228, 438)}`;
  };
  panel("a", 50, "Every pair", "O(n²)", "Try every combination", naive, false);
  panel("b", 470, "Two pointers", "O(n)", "Drop the shorter wall each step", fast, true);
  save("two-pointers", 860, 510, "Container With Most Water solved two ways",
    `Brute force checks all ${naive.length} pairs. Two pointers drops the shorter wall each step and checks ${fast.length}. Both find the best area, 49. A grid shows which pairs each one had to look at.`, css, body);
}

// ---------------------------------------------------------------- sliding window
{
  const A = [4, 2, 7, 1, 3, 8, 5, 9, 2, 6, 1, 4], K = 5;
  const sum = s => A.slice(s, s + K).reduce((a, b) => a + b, 0);
  // one tick per value read: [cell, +1/-1, window start, window size, running sum, best]
  const naive = [], fast = [];
  let best = 0;
  for (let s = 0; s + K <= A.length; s++) {
    let run = 0;
    for (let j = s; j < s + K; j++) { run += A[j]; if (j === s + K - 1) best = Math.max(best, run); naive.push([j, 1, s, K, run, best]); }
  }
  best = 0;
  let run = 0;
  for (let i = 0; i < A.length; i++) {
    if (i >= K) { run -= A[i - K]; fast.push([i - K, -1, i - K + 1, K - 1, run, best]); }
    run += A[i];
    if (i >= K - 1) best = Math.max(best, run);
    fast.push([i, 1, Math.max(0, i - K + 1), Math.min(i + 1, K), run, best]);
  }
  if (best !== Math.max(...A.map((_, s) => (s + K <= A.length ? sum(s) : 0))) || naive.at(-1)[5] !== best) throw new Error("sums disagree");

  const TICK = 0.42, TOTAL = naive.length * TICK + 3.5, W = 28, Y = 138;
  let css = "", body = `<rect width="860" height="340" rx="14" fill="${INK}"/>`;
  const panel = (p, x0, name, cost, rule, steps) => {
    const cx = i => x0 + 2 + i * W;
    css += ticks(`${p}w`, steps.map(([, , s, k]) => `transform:translateX(${cx(s)}px) scaleX(${k})`), TICK, TOTAL, true);
    css += ticks(`${p}r`, steps.map(([i]) => `transform:translateX(${cx(i) + W / 2}px)`), TICK, TOTAL);
    css += ticks(`${p}o`, steps.map(([, sign]) => `opacity:${sign < 0 ? 1 : 0}`), TICK, TOTAL);
    css += showFrom(`${p}d`, steps.length, TICK, TOTAL);
    const cs = [counter(`${p}n`, steps.map((_, n) => n + 1), x0, 262, "values read", TICK, TOTAL),
                counter(`${p}s`, steps.map(s => s[4]), x0 + 112, 262, "window sum", TICK, TOTAL),
                counter(`${p}b`, steps.map(s => s[5]), x0 + 240, 262, "best sum", TICK, TOTAL)];
    css += cs.map(c => c.css).join("");
    body += `
${header(x0, name, cost)}
<rect id="${p}w" y="${Y - 26}" width="${W}" height="40" fill="${BLUE}" opacity=".75"/>
<rect x="${cx(0)}" y="${Y - 26}" width="${W * A.length}" height="40" fill="none" stroke="${BAR}" stroke-width="2"/>
${A.map((v, i) => `${i ? `<path d="M${cx(i)} ${Y - 26}v40" stroke="${BAR}" stroke-width="2"/>` : ""}<text class="w" x="${cx(i) + W / 2}" y="${Y + 1}" font-size="18" fill="${PAPER}" text-anchor="middle">${v}</text>`).join("")}
<g id="${p}r"><circle cy="${Y - 43}" r="11" fill="${YELLOW}"/><path d="M-5 ${Y - 43}h10M0 ${Y - 48}v10" stroke="${INK}" stroke-width="3"/><g id="${p}o"><circle cy="${Y - 43}" r="11" fill="${RED}"/><path d="M-5 ${Y - 43}h10" stroke="${INK}" stroke-width="3"/></g></g>
<text x="${x0}" y="${Y + 44}" font-size="18" fill="${MUTED}">${rule}</text>
${cs.map(c => c.svg).join("")}${check(`${p}d`, x0 + 316, 182)}`;
  };
  panel("a", 50, "Add it all again", "O(n·k)", "Every window starts from zero", naive);
  panel("b", 470, "Sliding window", "O(n)", "One value leaves, one comes in", fast);
  save("sliding-window", 860, 340, "Best sum of five neighbours, solved two ways",
    `Adding every window from scratch reads ${naive.length} values. The sliding window reads ${fast.length}, because it only removes the value that leaves and adds the one that enters. Both find the best sum, ${best}.`, css, body);
}

// ---------------------------------------------------------------- complexity
{
  const N = 16, MAX = 64, X0 = 64, X1 = 500, Y0 = 356, Y1 = 60, T = 10;
  const x = n => X0 + ((X1 - X0) * n) / N, y = v => Y0 - ((Y0 - Y1) * v) / MAX;
  const curves = [ // colour, f, last n, name, what I used, label y
    [RED, n => n * n, 8, "O(n²)", "nested loops", 0],
    [BLUE, n => n * Math.log2(n), N, "O(n log n)", "sort first", 0],
    [GREEN, n => n, N, "O(n)", "two pointers, sliding window", 0],
    ["#A66BE8", n => Math.log2(n), N, "O(log n)", "binary search", -5],
    [PAPER, () => 1, N, "O(1)", "a formula", 12],
  ];
  const line = (f, end) => { const p = []; for (let n = 1; n <= end + 1e-9; n += 0.25) p.push(`${x(n).toFixed(1)} ${y(f(n)).toFixed(1)}`); return "M" + p.join("L"); };
  const css = `#rev{transform-origin:${X0}px 0;animation:rev ${T}s linear infinite}@keyframes rev{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
#head{transform:translateX(${X1}px);animation:head ${T}s linear infinite}@keyframes head{0%{transform:translateX(${X0}px)}60%,100%{transform:translateX(${X1}px)}}`;
  const body = `<rect width="860" height="420" rx="14" fill="${INK}"/>
<clipPath id="rc"><rect id="rev" x="${X0}" y="0" width="${X1 - X0 + 3}" height="420"/></clipPath>
<path d="M${X0} ${Y1 - 10}V${Y0}H${X1}" fill="none" stroke="${BAR}" stroke-width="2"/>
<path id="head" d="M0 ${Y1 - 10}V${Y0}" stroke="${BAR}" stroke-width="2"/>
<g clip-path="url(#rc)" fill="none" stroke-width="4" stroke-linejoin="round">${curves.map(([c, f, end]) => `<path d="${line(f, end)}" stroke="${c}"/>`).join("")}</g>
<text x="${X0}" y="34" font-size="18" fill="${MUTED}">steps</text>
<text x="${X1}" y="${Y0 + 32}" font-size="18" fill="${MUTED}" text-anchor="end">more data</text>
${curves.map(([c, f, end, name, use, dy]) => {
    const lx = x(end) + 14, ly = y(f(end)) + 6 + dy;
    return `<text class="w" x="${lx}" y="${ly}" font-size="18" fill="${PAPER}">${name}</text><text x="${lx + (name.length > 8 ? 128 : name.length > 6 ? 106 : name.length > 4 ? 76 : 62)}" y="${ly}" font-size="18" fill="${MUTED}">${use}</text>`;
  }).join("\n")}`;
  save("complexity", 860, 420, "How the work grows with the input",
    "Steps needed as the input grows. O(n²) shoots up, O(n log n) climbs steadily, O(n) grows in a straight line, O(log n) barely rises and O(1) stays flat.", css, body);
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
