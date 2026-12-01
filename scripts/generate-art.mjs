/**
 * Generates on-brand textile artwork (SVG) used as interim imagery until
 * real Amaan Knitwears facility photography is supplied.
 *
 * Run: npm run art   → writes files to public/images/art/
 *
 * These are illustrations, not photographs, so they never misrepresent
 * the company's actual facilities.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as machines from './machines.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'art');
mkdirSync(OUT, { recursive: true });

// Brand + dye-house palette
const NAVY_DEEP = '#0D1B29';

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  const r = ch((n >> 16) & 255), g = ch((n >> 8) & 255), b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function svg(w, h, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>\n`;
}

/* 3 — Plain-weave fabric macro */
function weave({ w, h, warp, weft, cell = 28 }) {
  const c = cell;
  const warpOver = (x, y) =>
    `<rect x="${x}" y="${y + c * 0.12}" width="${c}" height="${c * 0.76}" fill="${shade(weft, -0.38)}"/>` +
    `<rect x="${x + c * 0.08}" y="${y - c * 0.04}" width="${c * 0.84}" height="${c * 1.08}" rx="${c * 0.3}" fill="url(#wp)"/>`;
  const weftOver = (x, y) =>
    `<rect x="${x + c * 0.12}" y="${y}" width="${c * 0.76}" height="${c}" fill="${shade(warp, -0.38)}"/>` +
    `<rect x="${x - c * 0.04}" y="${y + c * 0.08}" width="${c * 1.08}" height="${c * 0.84}" rx="${c * 0.3}" fill="url(#wf)"/>`;
  const defs =
    `<pattern id="wv" width="${c * 2}" height="${c * 2}" patternUnits="userSpaceOnUse">` +
    `<rect width="${c * 2}" height="${c * 2}" fill="${NAVY_DEEP}"/>` +
    warpOver(0, 0) + weftOver(c, 0) + weftOver(0, c) + warpOver(c, c) +
    `</pattern>` +
    `<linearGradient id="wp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(warp, -0.25)}"/><stop offset=".5" stop-color="${shade(warp, 0.1)}"/><stop offset="1" stop-color="${shade(warp, -0.25)}"/></linearGradient>` +
    `<linearGradient id="wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(weft, -0.25)}"/><stop offset=".5" stop-color="${shade(weft, 0.1)}"/><stop offset="1" stop-color="${shade(weft, -0.25)}"/></linearGradient>` +
    `<linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>`;
  const body = `<g transform="rotate(-8 ${w / 2} ${h / 2})"><rect x="-${w}" y="-${h}" width="${w * 3}" height="${h * 3}" fill="url(#wv)"/></g><rect width="${w}" height="${h}" fill="url(#lt)"/>`;
  return svg(w, h, body, defs);
}

const files = {
  'cta-weave.svg': weave({ w: 1600, h: 900, warp: '#14283B', weft: '#0D1B29', cell: 18 }),

  // Machinery (blueprint-style illustrations)
  'machine-jet-dyeing.svg': machines.jetDyeing('#B4233A'),
  'machine-package-dyeing.svg': machines.packageDyeing('#167D8D'),
  'machine-hank-dyeing.svg': machines.hankDyeing('#6B3FA0'),
  'machine-fibre-dyeing.svg': machines.fibreDyeing('#D9822B'),
  'machine-lab-dyeing.svg': machines.labDyeing(),
  'machine-hydro-extractor.svg': machines.hydroExtractor(),
  'machine-tumble-dryer.svg': machines.tumbleDryer(),
  'machine-stenter.svg': machines.stenter('#2B4C9B'),
  'machine-compactor.svg': machines.compactor('#2F8F5B'),
  'machine-spectrophotometer.svg': machines.spectrophotometer('#C2417A'),
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUT, name), content);
}
console.log(`Wrote ${Object.keys(files).length} artworks to ${OUT}`);
