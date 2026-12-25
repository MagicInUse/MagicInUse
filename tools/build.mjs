// Draws every picture in ../assets from content.mjs. Run it with `pnpm build` in this folder.
//
// GitHub shows a README's pictures as plain images, which can't load a font or another file.
// So the letters are drawn as shapes, from the two fonts in ./fonts, and the screenshots in
// ./img are written into the pictures themselves.
//
// A picture is 410 wide (half the page) or 820 (all of it), and its card sits 3 in from the
// edge. Two halves side by side fill the page on a computer and stack on a phone, where each
// stays big enough to read. The headings and buttons are small, so a phone shows them as they are.
import fs from 'node:fs';
import * as fontkit from 'fontkit';
import { me, statuses, products, companyLine, companyLines, hops, tunnel, headings, links } from './content.mjs';

const at = (path) => new URL(path, import.meta.url);
const OUT = at('../assets/');

// The colours of jacobnorr.me, and of magicapps.dev.
const own = { ground: '#240a47', deep: '#180630', terminal: '#12041f', stripe: '#5b00b3', line: '#7d55c4', lineSoft: '#3b1d66', input: '#a98ae0', ink: '#f4effb', soft: '#d5c8ea', quiet: '#c9b9e6', green: '#2fe83a' };
const company = { ground: '#0a0c0a', panel: '#141814', rule: '#343b34', ink: '#f3f6f2', soft: '#b0b8ae', green: '#22dd22' };

const HALF = 410;
const FULL = 820;
const EDGE = 3;

// ---------------------------------------------------------------- letters

const fonts = {
  mono: fontkit.openSync(at('./fonts/martian-mono-latin-wght-normal.woff2')),
  sans: fontkit.openSync(at('./fonts/schibsted-grotesk-latin-wght-normal.woff2')),
};
const faces = new Map();
function face(family, weight) {
  const key = `${family} ${weight}`;
  if (!faces.has(key)) faces.set(key, fonts[family].getVariation({ wght: weight }));
  return faces.get(key);
}

const round = (value) => +value.toFixed(2);
const LETTERS = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' };

// The outline of a line of text, starting at 0 0 on its baseline, and how wide it is.
// `tracking` is extra space after each letter, as a share of the size.
function outline(string, { family = 'sans', weight = 400, size = 16, tracking = 0 } = {}) {
  const font = face(family, weight);
  const scale = size / font.unitsPerEm;
  const run = font.layout(string);
  let pen = 0;
  let d = '';
  run.glyphs.forEach((glyph, index) => {
    if (glyph.id === 0) throw new Error(`The ${family} font has no letter for "${string[index]}" in "${string}". Draw it as a shape or use another letter.`);
    const position = run.positions[index];
    const left = pen + position.xOffset * scale;
    const up = position.yOffset * scale;
    for (const { command, args } of glyph.path.commands) {
      const points = [];
      for (let i = 0; i < args.length; i += 2) points.push(round(left + args[i] * scale), round(-up - args[i + 1] * scale));
      d += LETTERS[command] + points.join(' ');
    }
    pen += position.xAdvance * scale + tracking * size;
  });
  return { d, width: string ? pen - tracking * size : 0 };
}

const widthOf = (string, style) => outline(string, style).width;

// Text as a shape. `anchor` is 'start', 'middle' or 'end', like text-anchor.
function text(string, x, y, { fill = own.ink, anchor = 'start', opacity, ...style } = {}) {
  const { d, width } = outline(string, style);
  const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return `<path transform="translate(${round(left)} ${round(y)})" fill="${fill}"${opacity ? ` opacity="${opacity}"` : ''} d="${d}"/>`;
}

// Breaks a sentence into lines no wider than `max`.
function wrap(string, max, style) {
  const lines = [];
  let line = '';
  for (const word of string.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && widthOf(longer, style) > max) {
      lines.push(line);
      line = word;
    } else {
      line = longer;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function paragraph(string, x, y, { max, leading, ...style }) {
  const lines = wrap(string, max, style);
  return { svg: lines.map((line, index) => text(line, x, y + index * leading, style)).join(''), end: y + (lines.length - 1) * leading };
}

// ---------------------------------------------------------------- pieces

// Motion only for people who haven't asked their system for less of it. Without it every
// picture shows its finished state.
const motion = (css) => `@media (prefers-reduced-motion:no-preference){${css}}`;

function svg(width, height, title, body, css = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>${title}</title>${css ? `<style>${css}</style>` : ''}${body}</svg>\n`;
}

const picture = (file) => `data:image/webp;base64,${fs.readFileSync(at(`./img/${file}`)).toString('base64')}`;

// A box with only some corners round: `corners` is [top left, top right, bottom right, bottom left].
function box(x, y, w, h, [tl, tr, br, bl]) {
  return `M${x + tl} ${y}H${x + w - tr}a${tr} ${tr} 0 0 1 ${tr} ${tr}V${y + h - br}a${br} ${br} 0 0 1 ${-br} ${br}H${x + bl}a${bl} ${bl} 0 0 1 ${-bl} ${-bl}V${y + tl}a${tl} ${tl} 0 0 1 ${tl} ${-tl}Z`;
}

// The outline of a half: round on the outside, and open on the side where it meets the other half.
function openEdge(x, y, w, h, r, side) {
  return side === 'left'
    ? `M${x + w} ${y}H${x + r}a${r} ${r} 0 0 0 ${-r} ${r}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w}`
    : `M${x} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x}`;
}

// A path through points that only turns at right angles, with rounded corners.
// The same drawing rule as the diagrams on magicapps.dev.
function route(points, radius = 10) {
  let path = `M${points[0]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const toward = ([px, py]) => {
      const length = Math.hypot(px - x, py - y);
      const step = Math.min(radius, length / 2) / length;
      return [round(x + (px - x) * step), round(y + (py - y) * step)];
    };
    path += `L${toward(points[i - 1])}Q${x} ${y} ${toward(points[i + 1])}`;
  }
  return `${path}L${points.at(-1)}`;
}

// A small arrow pointing up and to the right, 8 by 8, with its top left at x y.
const arrow = (x, y, color) => `<path d="M${round(x)} ${round(y + 8)}l8 -8m-5.6 0h5.6v5.6" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;

// The same numbers every run, so a build with nothing changed writes the same files.
function dice(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- the top of the page

function hero() {
  const W = FULL;
  const H = 306;
  const x = 47;
  const mono = { family: 'mono' };

  // The torn stripes of the site's share image: dark bars reaching in from both sides.
  const random = dice(11);
  const layers = ['', '', ''];
  for (let i = 0; i < 64; i++) {
    const fromLeft = i % 2 === 0;
    const height = 2 + Math.round(random() * 5);
    const top = EDGE + Math.round(random() * (H - 2 * EDGE - height));
    const reach = fromLeft ? 30 + random() ** 2 * 230 : 90 + random() ** 1.4 * 330;
    const left = fromLeft ? EDGE - 24 : W - EDGE - reach + 24;
    layers[i % 3] += `<rect x="${round(left)}" y="${top}" width="${round(reach)}" height="${height}" fill="url(#${fromLeft ? 'l' : 'r'})" opacity="${round(0.45 + random() * 0.5)}"/>`;
  }

  const prompt = outline(`${me.prompt} `, { ...mono, size: 13 });
  const command = outline(me.command, { ...mono, size: 13, weight: 600 });
  const last = widthOf(me.headline.at(-1), { ...mono, size: 36, weight: 700 });
  const lineY = (index) => 150 + index * 45;

  const css = `.w{clip-path:inset(0)}${motion(`
@keyframes drift{to{transform:translateX(var(--by))}}
@keyframes show{from{opacity:0}}
@keyframes type{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes blink{50%{opacity:0}}
@keyframes glow{50%{opacity:.55}}
.a{--by:14px;animation:drift 9s ease-in-out infinite alternate}
.b{--by:-18px;animation:drift 13s ease-in-out infinite alternate}
.c{--by:10px;animation:drift 7s ease-in-out infinite alternate}
.w{animation:type .7s steps(${me.command.length}) .5s both}
.n{animation:show .01s 1.45s both}
${me.headline.map((line, index) => `.h${index}{animation:show .01s ${round(1.7 + index * 0.22)}s both}`).join('')}
.e{animation:show .6s ${round(1.7 + me.headline.length * 0.22)}s both}
.k{animation:blink 1.1s steps(1) infinite}
.g{animation:glow 5s ease-in-out infinite}`)}`;

  const body = `<defs>
<clipPath id="card"><rect x="${EDGE}" y="${EDGE}" width="${W - 2 * EDGE}" height="${H - 2 * EDGE}" rx="16"/></clipPath>
<linearGradient id="field"><stop offset="0" stop-color="#1d0540"/><stop offset=".16" stop-color="#4a049b"/><stop offset=".42" stop-color="${own.stripe}"/><stop offset=".66" stop-color="#40058a"/><stop offset="1" stop-color="#160430"/></linearGradient>
<linearGradient id="l"><stop offset="0" stop-color="#0c0219"/><stop offset=".55" stop-color="#0c0219" stop-opacity=".8"/><stop offset="1" stop-color="#0c0219" stop-opacity="0"/></linearGradient>
<linearGradient id="r"><stop offset="0" stop-color="#0c0219" stop-opacity="0"/><stop offset=".45" stop-color="#0c0219" stop-opacity=".8"/><stop offset="1" stop-color="#0c0219"/></linearGradient>
<radialGradient id="flame"><stop offset="0" stop-color="${own.green}" stop-opacity=".34"/><stop offset="1" stop-color="${own.green}" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="url(#field)"/>
<g class="a">${layers[0]}</g><g class="b">${layers[1]}</g><g class="c">${layers[2]}</g>
<circle class="g" cx="712" cy="${H / 2 + 12}" r="170" fill="url(#flame)"/>
<image class="e" href="${picture('emblem.webp')}" x="625" y="15" width="173" height="276"/>
<path transform="translate(${x} 62)" fill="${own.quiet}" d="${prompt.d}"/>
<path class="w" transform="translate(${round(x + prompt.width)} 62)" fill="${own.ink}" d="${command.d}"/>
<g class="n">${text(me.name, x, 103, { ...mono, size: 20, weight: 500, tracking: 0.02, fill: own.green })}</g>
${me.headline.map((line, index) => `<g class="h${index}">${text(line, x, lineY(index), { ...mono, size: 36, weight: 700 })}</g>`).join('')}
<g class="h${me.headline.length - 1}"><rect class="k" x="${round(x + last + 9)}" y="${lineY(me.headline.length - 1) - 30}" width="20" height="35" fill="${own.green}"/></g>
<g class="e">${text(me.roles, x, 276, { ...mono, size: 12.5, fill: own.soft })}</g>
</g>
<rect x="${EDGE + 0.5}" y="${EDGE + 0.5}" width="${W - 2 * EDGE - 1}" height="${H - 2 * EDGE - 1}" rx="15.5" fill="none" stroke="${own.line}" stroke-opacity=".55"/>`;
  return svg(W, H, `${me.name}. ${me.headline.join(' ')}`, body, css);
}

// ---------------------------------------------------------------- headings and buttons

function heading({ command, lamp, cursor }) {
  const mono = { family: 'mono', size: 14 };
  const H = 40;
  const dollar = widthOf('$ ', { ...mono, weight: 700 });
  const words = widthOf(command, { ...mono, weight: 500 });
  const tail = cursor ? 11 : lamp ? 24 : 0;
  const W = Math.ceil(17 + dollar + words + tail + 17);
  const lampX = 17 + dollar + words + 17;
  const light = { on: `<circle cx="${round(lampX)}" cy="20" r="5" fill="${own.green}"/>`, half: `<circle cx="${round(lampX)}" cy="20" r="4.25" fill="none" stroke="${own.green}" stroke-width="1.5"/><path d="M${round(lampX)} 15a5 5 0 0 0 0 10Z" fill="${own.green}"/>`, off: `<circle cx="${round(lampX)}" cy="20" r="4.25" fill="none" stroke="#ffc27a" stroke-width="1.5"/>` }[lamp] ?? '';
  const body = `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="10" fill="${own.terminal}" stroke="${own.lineSoft}" stroke-width="1.5"/>
${text('$', 17, 25, { ...mono, weight: 700, fill: own.green })}${text(command, 17 + dollar, 25, { ...mono, weight: 500 })}${light}${cursor ? `<rect class="k" x="${round(17 + dollar)}" y="12" width="9" height="16" fill="${own.green}"/>` : ''}`;
  return svg(W, H, command ? `$ ${command}` : 'A prompt, waiting', body, cursor ? motion('@keyframes blink{50%{opacity:0}}.k{animation:blink 1.1s steps(1) infinite}') : '');
}

function button({ label }) {
  const style = { family: 'mono', size: 12.5, weight: 500 };
  const H = 36;
  const words = widthOf(label, style);
  const W = Math.ceil(18 + words + 9 + 8 + 16);
  const body = `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="${H / 2 - 0.75}" fill="${own.deep}" stroke="${own.line}" stroke-width="1.5"/>
${text(label, 18, 22.5, style)}${arrow(18 + words + 9, 14, own.green)}`;
  return svg(W, H, label, body);
}

// ---------------------------------------------------------------- MagicApps

// Four lines, one per product, joining into one that switches the company's logo on.
function companyStrip() {
  const W = FULL;
  const H = 92;
  const mid = H / 2;
  const heights = [mid - 27, mid - 9, mid + 9, mid + 27];
  const bends = [150, 132, 132, 150];
  const name = outline('MagicApps', { size: 31, weight: 800, tracking: -0.04 });
  const switchW = 39;
  const nameX = W - EDGE - 26 - switchW - 10 - name.width;
  const lineEnd = nameX - 18;
  const switchX = W - EDGE - 26 - switchW;
  const switchY = mid - 10.4;

  const css = motion(`
@keyframes draw{from{stroke-dashoffset:1}}
@keyframes show{from{opacity:0}}
@keyframes on{from{transform:translateX(-18.2px)}}
@keyframes lit{from{fill:${company.rule}}}
.p{stroke-dasharray:1;animation:draw .7s ease-out both}
${companyLines.map((_, index) => `.p${index}{animation-delay:${round(0.25 + index * 0.12)}s}`).join('')}
.j{stroke-dasharray:1;animation:draw .9s ease-in-out 1s both}
.t{animation:show .5s 1.5s both}
.s{animation:lit .25s 1.9s both}
.o{animation:on .25s ease-out 1.9s both}`);

  const body = `<defs><clipPath id="card"><rect x="${EDGE}" y="${EDGE}" width="${W - 2 * EDGE}" height="${H - 2 * EDGE}" rx="14"/></clipPath></defs>
<rect x="${EDGE + 0.5}" y="${EDGE + 0.5}" width="${W - 2 * EDGE - 1}" height="${H - 2 * EDGE - 1}" rx="13.5" fill="${company.ground}" stroke="${company.rule}"/>
<g clip-path="url(#card)" fill="none" stroke-width="5" stroke-linejoin="round">
${companyLines.map((color, index) => `<path class="p p${index}" pathLength="1" stroke="${color}" d="${route([[0, heights[index]], [bends[index], heights[index]], [bends[index], mid], [164, mid]], 10)}"/>`).join('')}
<path class="j" pathLength="1" stroke="${company.green}" stroke-linecap="round" d="M132 ${mid}H${round(lineEnd)}"/>
</g>
<g class="t">${text(companyLine, lineEnd, mid - 14, { size: 13, fill: company.soft, anchor: 'end' })}</g>
<path class="t" transform="translate(${round(nameX)} ${mid + 11})" fill="${company.ink}" d="${name.d}"/>
<g class="t"><rect class="s" x="${round(switchX)}" y="${round(switchY)}" width="${switchW}" height="20.8" rx="10.4" fill="${company.green}"/><circle class="o" cx="${round(switchX + switchW - 10.4)}" cy="${mid}" r="6.5" fill="${company.ground}"/></g>`;
  return svg(W, H, 'MagicApps: four products, one company', body, css);
}

function pill(status, x, y) {
  const { label, color, solid } = statuses[status];
  const style = { size: 12.5, weight: 700, tracking: 0.01 };
  const width = Math.ceil(widthOf(label, style) + 26);
  return {
    width,
    svg: `<rect x="${x + 0.75}" y="${y + 0.75}" width="${width - 1.5}" height="24.5" rx="12.25" fill="${solid ? color : 'none'}" stroke="${color}" stroke-width="1.5"/>${text(label, x + 13, y + 17.4, { ...style, fill: solid ? company.ground : color })}`,
  };
}

// The green line every product hangs on, with a light that runs along it.
function band(x, y, w, h, delay) {
  const down = h > w;
  const light = down
    ? `<rect class="l" x="${x}" y="${y - 90}" width="${w}" height="90" fill="url(#light)"/>`
    : `<rect class="l" x="${x - 90}" y="${y}" width="90" height="${h}" fill="url(#light)"/>`;
  return {
    defs: `<linearGradient id="light"${down ? ' x2="0" y2="1"' : ''}><stop offset="0" stop-color="#eaffd9" stop-opacity="0"/><stop offset=".6" stop-color="#eaffd9" stop-opacity=".9"/><stop offset="1" stop-color="#eaffd9" stop-opacity="0"/></linearGradient>`,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${company.green}"/>${light}`,
    css: motion(`@keyframes run{0%{transform:translate(0,0)}34%,100%{transform:translate(${down ? `0,${h + 90}px` : `${w + 90}px,0`})}}.l{animation:run 7s linear ${delay}s infinite backwards}`),
  };
}

// One product, half the page wide: its screenshot, then its name, job, a sentence and status.
function tile(product, index) {
  const W = HALF;
  const H = 358;
  const cardW = W - 2 * EDGE;
  const shotH = 216;
  const left = EDGE + 22;
  const line = band(EDGE, EDGE + shotH, cardW, 6, index * 1.1);
  const status = pill(product.status, left, 314);
  const where = product.where ? text(product.where, W - EDGE - 22, 331.5, { family: 'mono', size: 10.5, fill: company.soft, anchor: 'end' }) : '';

  const body = `<defs><clipPath id="card"><rect x="${EDGE}" y="${EDGE}" width="${cardW}" height="${H - 2 * EDGE}" rx="14"/></clipPath><clipPath id="shot"><path d="${box(left, EDGE + 22, cardW - 22, shotH - 22, [7, 0, 0, 0])}"/></clipPath>${line.defs}</defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${company.panel}"/>
<rect x="${EDGE}" y="${EDGE}" width="${cardW}" height="${shotH}" fill="${product.field}"/>
<image href="${picture(product.image)}" x="${left}" y="${EDGE + 22}" width="${cardW - 22}" height="${shotH - 22}" preserveAspectRatio="xMinYMin slice" clip-path="url(#shot)"/>
${line.svg}
</g>
${text(product.name, left, 266, { size: 27, weight: 700, tracking: -0.03, fill: company.ink })}
${text(product.job, W - EDGE - 22, 265, { size: 15, weight: 500, fill: company.soft, anchor: 'end' })}
${text(product.tagline, left, 292, { size: 15.5, fill: company.soft })}
${status.svg}${where}
<rect x="${EDGE + 0.5}" y="${EDGE + 0.5}" width="${cardW - 1}" height="${H - 2 * EDGE - 1}" rx="13.5" fill="none" stroke="${company.rule}"/>`;
  return svg(W, H, `${product.name}, ${product.job.toLowerCase()}: ${product.tagline}. ${statuses[product.status].label}.`, body, line.css);
}

// A product across the whole page, as two pictures: `part` is 'image' or 'words'.
// `side` is where this picture goes, so its outer corners are round and the inner edge is straight.
function half(product, part, side) {
  const W = HALF;
  const H = 262;
  const x0 = side === 'left' ? EDGE : 0;
  const cardW = W - EDGE;
  const corners = side === 'left' ? [14, 0, 0, 14] : [0, 14, 14, 0];
  const shape = box(x0, EDGE, cardW, H - 2 * EDGE, corners);
  const edge = `<path d="${openEdge(side === 'left' ? x0 + 0.5 : x0, EDGE + 0.5, cardW - 0.5, H - 2 * EDGE - 1, 13.5, side)}" fill="none" stroke="${company.rule}"/>`;
  const label = `${product.name}, ${product.job.toLowerCase()}`;

  if (part === 'image') {
    // The line runs down the inner edge, where the two pictures meet.
    const lineX = side === 'left' ? W - 6 : 0;
    const line = band(lineX, EDGE, 6, H - 2 * EDGE, 0);
    const fieldX = side === 'left' ? x0 : 6;
    const shotX = fieldX + 24;
    const shotW = (side === 'left' ? lineX : W - EDGE) - shotX;
    const body = `<defs><clipPath id="card"><path d="${shape}"/></clipPath><clipPath id="shot"><path d="${box(shotX, EDGE + 24, shotW, H - 2 * EDGE - 24, [7, 0, 0, 0])}"/></clipPath>${line.defs}</defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${product.field}"/>
<image href="${picture(product.image)}" x="${shotX}" y="${EDGE + 24}" width="${shotW}" height="${H - 2 * EDGE - 24}" preserveAspectRatio="xMinYMin slice" clip-path="url(#shot)"/>
${line.svg}
</g>${edge}`;
    return svg(W, H, `A screenshot of ${product.name}`, body, line.css);
  }

  const left = x0 + 30;
  const max = cardW - 58;
  const tagline = paragraph(product.tagline, left, 116, { max, leading: 23, size: 17.5, weight: 600, fill: company.ink });
  const blurb = paragraph(product.text, left, tagline.end + 30, { max, leading: 20.5, size: 14, fill: company.soft });
  const status = pill(product.status, left, 213);
  const where = product.where ? text(product.where, x0 + cardW - 28, 230.5, { family: 'mono', size: 10.5, fill: company.soft, anchor: 'end' }) : '';
  const body = `<path d="${shape}" fill="${company.panel}"/>
${text(product.job.toUpperCase(), left, 47, { family: 'mono', size: 10.5, weight: 500, tracking: 0.1, fill: company.soft })}
${text(product.name, left, 84, { size: 32, weight: 700, tracking: -0.03, fill: company.ink })}
${tagline.svg}${blurb.svg}
${status.svg}${where}${edge}`;
  return svg(W, H, `${label}: ${product.tagline}. ${product.text} ${statuses[product.status].label}.`, body);
}

// ---------------------------------------------------------------- the road home

// Three stops of the road to the home lab. `first` is the index of the leftmost one.
function road(first) {
  const W = HALF;
  const H = 184;
  const side = first === 0 ? 'left' : 'right';
  const x0 = side === 'left' ? EDGE : 0;
  const cardW = W - EDGE;
  const corners = side === 'left' ? [14, 0, 0, 14] : [0, 14, 14, 0];
  const column = cardW / 3;
  const y = 60;
  const centers = [0, 1, 2].map((index) => x0 + column * (index + 0.5));
  const from = side === 'left' ? centers[0] : 0;
  const to = side === 'left' ? W : centers[2];
  const whole = 6; // seconds for the dot to cross both pictures

  // The tunnel: a dashed tube around the line between two stops, which may cross the join.
  let tube = '';
  const [tunnelFrom, tunnelTo] = tunnel;
  const a = tunnelFrom < first ? 0 : centers[tunnelFrom - first];
  const b = tunnelTo > first + 2 ? W : centers[tunnelTo - first];
  if (a !== undefined && b > a) tube = `<path d="M${round(a)} ${y - 9}H${round(b)}M${round(a)} ${y + 9}H${round(b)}" stroke="${own.line}" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/><rect x="${round(a)}" y="${y - 9}" width="${round(b - a)}" height="18" fill="${own.line}" opacity=".16"/>`;

  const stops = centers.map((cx, index) => {
    const [name, caption] = hops[first + index];
    const lines = wrap(caption, column - 14, { size: 12.5 });
    return `<circle class="s s${index}" cx="${round(cx)}" cy="${y}" r="16" fill="${own.terminal}" stroke="${own.line}" stroke-width="2"/>
${text(String(first + index), cx, y + 5, { family: 'mono', size: 13, weight: 600, anchor: 'middle' })}
${text(name, cx, y + 47, { size: 15.5, weight: 700, anchor: 'middle' })}
${lines.map((line, row) => text(line, cx, y + 68 + row * 17, { size: 12.5, fill: own.quiet, anchor: 'middle' })).join('')}`;
  });

  // The dot spends the first half of every round in the left picture and the second in the right,
  // and each stop lights up as the dot reaches it. Nothing is lit before the first round starts.
  const begins = first === 0 ? 0 : 50;
  const reached = (cx) => round(begins + ((cx - from) / (to - from)) * 48 + 1);
  const css = motion(`
@keyframes go{0%,${begins}%{transform:translateX(0);opacity:0}${begins + 2}%{opacity:1}${begins + 48}%{opacity:1}${begins + 50}%,100%{transform:translateX(${round(to - from)}px);opacity:0}}
${centers.map((cx, index) => `@keyframes ping${index}{0%,${reached(cx)}%{stroke:${own.line}}${round(reached(cx) + 2)}%{stroke:${own.green}}${round(reached(cx) + 20)}%,100%{stroke:${own.line}}}`).join('')}
.d{animation:go ${whole}s linear infinite}
${centers.map((cx, index) => `.s${index}{animation:ping${index} ${whole}s linear infinite}`).join('')}`);

  const body = `<defs><clipPath id="card"><path d="${box(x0, EDGE, cardW, H - 2 * EDGE, corners)}"/></clipPath><radialGradient id="dot"><stop offset=".3" stop-color="${own.green}"/><stop offset="1" stop-color="${own.green}" stop-opacity="0"/></radialGradient></defs>
<path d="${box(x0, EDGE, cardW, H - 2 * EDGE, corners)}" fill="${own.deep}"/>
<g clip-path="url(#card)">
${tube}
<path d="M${round(from)} ${y}H${round(to)}" stroke="${own.lineSoft}" stroke-width="2"/>
<circle class="d" cx="${round(from)}" cy="${y}" r="11" fill="url(#dot)" opacity="0"/>
</g>
${stops.join('')}
<path d="${openEdge(side === 'left' ? x0 + 0.5 : x0, EDGE + 0.5, cardW - 0.5, H - 2 * EDGE - 1, 13.5, side)}" fill="none" stroke="${own.lineSoft}"/>`;
  const names = hops.slice(first, first + 3).map(([name, caption], index) => `${first + index}. ${name}: ${caption}.`).join(' ');
  return svg(W, H, `The road to the home lab, stops ${first} to ${first + 2}. ${names}`, body, css);
}

// ---------------------------------------------------------------- write

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const written = [];
function write(name, content) {
  fs.writeFileSync(new URL(name, OUT), content);
  written.push([name, content.length]);
}

write('hero.svg', hero());
write('magicapps.svg', companyStrip());
let tiles = 0;
for (const product of products) {
  if (product.shape === 'tile') {
    write(`${product.id}.svg`, tile(product, tiles++));
  } else {
    const other = product.imageSide === 'left' ? 'right' : 'left';
    write(`${product.id}-image.svg`, half(product, 'image', product.imageSide));
    write(`${product.id}-words.svg`, half(product, 'words', other));
  }
}
write('road-1.svg', road(0));
write('road-2.svg', road(3));
for (const item of headings) write(`heading-${item.id}.svg`, heading(item));
for (const item of links) write(`button-${item.id}.svg`, button(item));

for (const [name, size] of written) console.log(`${String(Math.ceil(size / 1024)).padStart(4)} KB  assets/${name}`);
console.log(`${written.length} pictures, ${Math.ceil(written.reduce((sum, [, size]) => sum + size, 0) / 1024)} KB in all`);
