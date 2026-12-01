/**
 * Blueprint-style technical illustrations of textile processing machinery.
 * Clearly illustrative (not photographs), used until real machine photos are supplied.
 */
const BG = '#14283B';
const DEEP = '#0D1B29';
const BODY = '#1B3550';
const L = '#D6E2EC'; // line colour
const COPPER = '#C89B6D';
const TEAL = '#167D8D';
const W = 800;
const H = 600;

/** Outline attributes; pass { w, c } to override stroke width / colour (avoids duplicate SVG attributes). */
const line = ({ w = 3, c = L } = {}) => `stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const solid = (fill = BODY) => `stroke="${L}" stroke-width="3" fill="${fill}" stroke-linejoin="round"`;

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  return `#${((1 << 24) | (ch((n >> 16) & 255) << 16) | (ch((n >> 8) & 255) << 8) | ch(n & 255)).toString(16).slice(1)}`;
}

function frame(body) {
  const defs =
    `<pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".05" stroke-width="1"/></pattern>` +
    `<pattern id="g5" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="1"/></pattern>` +
    `<radialGradient id="vg" cx="50%" cy="50%" r="70%"><stop offset="60%" stop-color="${DEEP}" stop-opacity="0"/><stop offset="100%" stop-color="${DEEP}" stop-opacity=".6"/></radialGradient>`;
  // corner registration marks give the technical-drawing feel
  const marks = [[24, 24, 1, 1], [W - 24, 24, -1, 1], [24, H - 24, 1, -1], [W - 24, H - 24, -1, -1]]
    .map(([x, y, sx, sy]) => `<path d="M${x} ${y + sy * 18}V${y}H${x + sx * 18}" stroke="${COPPER}" stroke-width="2" fill="none"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="${BG}"/><rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#g5)"/>${body}<rect width="${W}" height="${H}" fill="url(#vg)"/>${marks}</svg>\n`;
}

const ground = (x1 = 90, x2 = 710, y = 470) =>
  `<path d="M${x1} ${y}H${x2}" ${line()}/>` +
  Array.from({ length: Math.floor((x2 - x1) / 24) }, (_, i) => `<path d="M${x1 + 10 + i * 24} ${y}l-10 12" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>`).join('');

const dimension = (x1, x2, y) =>
  `<g stroke="${COPPER}" stroke-width="1.5" fill="none" opacity=".8"><path d="M${x1} ${y}H${x2}" stroke-dasharray="6 6"/><path d="M${x1} ${y - 8}v16M${x2} ${y - 8}v16"/><path d="M${x1 + 10} ${y - 5}l-10 5 10 5M${x2 - 10} ${y - 5}l10 5-10 5"/></g>`;

const panel = (x, y, w = 60, h = 110) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${solid(DEEP)}/>` +
  `<rect x="${x + 10}" y="${y + 12}" width="${w - 20}" height="22" rx="3" fill="${TEAL}" opacity=".85"/>` +
  `<circle cx="${x + w / 2 - 10}" cy="${y + 56}" r="6" fill="${COPPER}"/><circle cx="${x + w / 2 + 10}" cy="${y + 56}" r="6" fill="${L}" opacity=".6"/>` +
  `<rect x="${x + 10}" y="${y + 76}" width="${w - 20}" height="6" rx="3" fill="${L}" opacity=".4"/><rect x="${x + 10}" y="${y + 88}" width="${(w - 20) * 0.6}" height="6" rx="3" fill="${L}" opacity=".25"/>`;

/* Soft-flow / jet dyeing machine: horizontal vessel with fabric rope circulating */
export function jetDyeing(dye = '#B4233A') {
  return frame(
    dimension(150, 570, 150) +
    `<path d="M210 205 C 205 130, 330 120, 365 165 L 385 205" ${line({ w: 16, c: BODY })}/>` +
    `<path d="M210 205 C 205 130, 330 120, 365 165 L 385 205" ${line()}/>` +
    `<path d="M214 210 C 212 145, 320 138, 356 172" stroke="${dye}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<rect x="150" y="200" width="420" height="160" rx="80" ${solid()}/>` +
    `<rect x="172" y="222" width="376" height="116" rx="58" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    `<path d="M200 300 C 250 250, 300 330, 350 285 S 450 255, 500 300 S 540 320, 530 280" stroke="${dye}" stroke-width="16" fill="none" stroke-linecap="round"/>` +
    `<path d="M200 300 C 250 250, 300 330, 350 285 S 450 255, 500 300 S 540 320, 530 280" stroke="${shade(dye, 0.2)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M230 360 L220 470 M490 360 L500 470" ${line()}/>` +
    `<path d="M570 310 H610 V380" ${line()}/><rect x="585" y="380" width="70" height="90" rx="8" ${solid()}/><circle cx="620" cy="425" r="18" ${line()}/>` +
    panel(640, 190) +
    ground(),
  );
}

/* Yarn package dyeing machine: vertical pressure vessel with yarn cones on a spindle */
export function packageDyeing(dye = '#167D8D') {
  let cones = '';
  for (let i = 0; i < 5; i++) {
    const y = 214 + i * 40;
    cones += `<path d="M366 ${y + 34} L380 ${y} H420 L434 ${y + 34} Z" fill="${shade(dye, (i - 2) * 0.05)}" stroke="${shade(dye, -0.25)}" stroke-width="2"/>`;
    cones += `<path d="M374 ${y + 22} H426" stroke="${shade(dye, 0.18)}" stroke-width="2" opacity=".6"/>`;
  }
  return frame(
    dimension(290, 510, 92) +
    `<path d="M300 175 Q400 108 500 175" ${solid()}/>` +
    `<rect x="300" y="175" width="200" height="255" ${solid()}/>` +
    `<path d="M292 175 H508" ${line({ w: 6 })}/>` +
    `<rect x="330" y="200" width="140" height="215" rx="6" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    `<path d="M400 205 V412" stroke="${L}" stroke-width="3" opacity=".6"/>` +
    cones +
    `<path d="M320 430 L310 470 M480 430 L490 470" ${line()}/>` +
    `<path d="M500 260 H580 V220" ${line()}/><rect x="555" y="130" width="50" height="90" rx="25" ${solid()}/>` +
    `<path d="M500 400 H600" ${line()}/><rect x="600" y="370" width="70" height="100" rx="8" ${solid()}/><circle cx="635" cy="420" r="18" ${line()}/>` +
    `<path d="M300 330 H230 V380" ${line()}/>` +
    panel(150, 300, 70, 120) +
    ground(),
  );
}

/* Hank dyeing machine: cabinet with yarn hanks hanging on arms */
export function hankDyeing(dye = '#6B3FA0') {
  let hanks = '';
  for (let i = 0; i < 7; i++) {
    const x = 245 + i * 52;
    const c = shade(dye, (i % 3 - 1) * 0.07);
    for (let k = -2; k <= 2; k++) {
      hanks += `<path d="M${x + k * 3} 215 Q${x - 20 + k * 2} 300 ${x + k * 2} 352 Q${x + 20 + k * 2} 300 ${x + k * 3} 215" stroke="${c}" stroke-width="2.4" fill="none" opacity=".9"/>`;
    }
  }
  return frame(
    dimension(200, 600, 140) +
    `<rect x="200" y="180" width="400" height="240" rx="10" ${solid()}/>` +
    `<rect x="220" y="198" width="360" height="200" rx="6" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    `<path d="M225 214 H575" ${line({ w: 5 })}/>` +
    hanks +
    `<path d="M222 372 Q260 362 300 372 T380 372 T460 372 T540 372 T578 372 V396 H222 Z" fill="${dye}" opacity=".35"/>` +
    `<path d="M200 180 L215 150 H585 L600 180" ${line()}/>` +
    `<path d="M240 420 V470 M560 420 V470" ${line()}/>` +
    panel(625, 230) +
    ground(),
  );
}

/* Loose fibre dyeing machine: open vessel with a perforated carrier full of fibre */
export function fibreDyeing(dye = '#D9822B') {
  let fluff = '';
  for (let i = 0; i < 60; i++) {
    const x = 300 + ((i * 37) % 200);
    const y = 230 + ((i * 53) % 150);
    fluff += `<path d="M${x} ${y} q12 -14 24 0 q12 14 24 0" stroke="${shade(dye, ((i % 5) - 2) * 0.06)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  let holes = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) holes += `<circle cx="${305 + c * 24}" cy="${250 + r * 40}" r="3" fill="${L}" opacity=".25"/>`;
  return frame(
    `<path d="M400 70 V150" ${line()}/><path d="M385 150 h30 l-8 18 h-14 Z" ${solid(DEEP)}/><path d="M400 168 C 380 185, 395 200, 400 205" ${line()}/>` +
    `<rect x="260" y="205" width="280" height="225" rx="10" ${solid()}/>` +
    `<rect x="285" y="215" width="230" height="195" rx="6" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    holes + fluff +
    `<path d="M250 205 H550" ${line({ w: 6 })}/>` +
    `<path d="M280 430 L270 470 M520 430 L530 470" ${line()}/>` +
    `<path d="M540 380 H610" ${line()}/><rect x="600" y="370" width="70" height="100" rx="8" ${solid()}/><circle cx="635" cy="420" r="18" ${line()}/>` +
    panel(130, 290, 70, 120) +
    ground(),
  );
}

/* Laboratory sample dyeing machine: beakers for lab dips */
export function labDyeing(colors = ['#B4233A', '#D9822B', '#E3B23C', '#2F8F5B', '#167D8D', '#2B4C9B']) {
  let beakers = '';
  colors.forEach((c, i) => {
    const x = 215 + i * 62;
    beakers += `<rect x="${x}" y="195" width="40" height="90" rx="6" ${solid(DEEP)}/>`;
    beakers += `<rect x="${x + 4}" y="235" width="32" height="46" rx="3" fill="${c}"/>`;
    beakers += `<path d="M${x + 4} 235 q8 -4 16 0 t16 0" stroke="${shade(c, 0.25)}" stroke-width="2" fill="none"/>`;
    beakers += `<rect x="${x - 4}" y="188" width="48" height="10" rx="3" ${solid()}/>`;
  });
  return frame(
    dimension(180, 620, 150) +
    beakers +
    `<rect x="180" y="270" width="440" height="160" rx="14" ${solid()}/>` +
    `<path d="M180 300 H620" stroke="${L}" stroke-opacity=".3" stroke-width="2"/>` +
    `<rect x="210" y="330" width="150" height="64" rx="6" fill="${DEEP}" stroke="${L}" stroke-opacity=".5" stroke-width="2"/>` +
    `<path d="M222 380 L250 360 L278 368 L306 346 L346 352" stroke="${TEAL}" stroke-width="3" fill="none"/>` +
    `<circle cx="420" cy="362" r="22" ${line()}/><path d="M420 362 L432 350" ${line()}/>` +
    `<rect x="480" y="340" width="110" height="14" rx="7" fill="${COPPER}" opacity=".85"/><rect x="480" y="366" width="80" height="10" rx="5" fill="${L}" opacity=".35"/>` +
    `<path d="M200 430 V455 M600 430 V455" ${line()}/>` +
    ground(140, 660, 455),
  );
}

/* Hydro extractor: centrifugal machine that removes excess water */
export function hydroExtractor() {
  let perf = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) perf += `<circle cx="${262 + c * 28}" cy="${262 + r * 30}" r="3.5" fill="${L}" opacity=".35"/>`;
  return frame(
    dimension(220, 580, 110) +
    `<path d="M230 220 V400 A170 40 0 0 0 570 400 V220" ${solid()}/>` +
    `<ellipse cx="400" cy="220" rx="170" ry="40" ${solid(DEEP)}/>` +
    `<path d="M250 240 V395 A150 30 0 0 0 550 395 V240" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    perf +
    `<ellipse cx="400" cy="226" rx="120" ry="24" stroke="${TEAL}" stroke-width="3" fill="none" stroke-dasharray="14 10"/>` +
    `<path d="M520 214 q22 -8 30 -24" stroke="${TEAL}" stroke-width="3" fill="none"/><path d="M546 182 l6 10 l-12 2" stroke="${TEAL}" stroke-width="3" fill="none"/>` +
    `<path d="M230 220 L170 140 L200 125 L262 196" ${solid(BODY)}/>` +
    `<path d="M570 340 H640 V470" ${line()}/><rect x="610" y="400" width="60" height="70" rx="6" ${solid()}/>` +
    `<path d="M300 440 L290 470 M500 440 L510 470" ${line()}/>` +
    ground(),
  );
}

/* Tumble dryer: front-loading drum with fabric tumbling inside */
export function tumbleDryer(colors = ['#167D8D', '#C2417A', '#E3B23C']) {
  const blobs = colors
    .map((c, i) => {
      const a = (i / colors.length) * Math.PI * 2 + 0.6;
      const x = 400 + Math.cos(a) * 42;
      const y = 320 + Math.sin(a) * 38;
      return `<path d="M${x - 34} ${y} C ${x - 30} ${y - 30}, ${x + 18} ${y - 34}, ${x + 30} ${y - 8} C ${x + 42} ${y + 18}, ${x + 6} ${y + 34}, ${x - 16} ${y + 22} C ${x - 30} ${y + 16}, ${x - 38} ${y + 12}, ${x - 34} ${y} Z" fill="${c}" stroke="${shade(c, -0.25)}" stroke-width="2"/>` +
        `<path d="M${x - 22} ${y - 4} C ${x - 6} ${y - 18}, ${x + 12} ${y - 14}, ${x + 22} ${y - 2}" stroke="${shade(c, 0.22)}" stroke-width="2.5" fill="none"/>`;
    })
    .join('');
  let vents = '';
  for (let i = 0; i < 6; i++) vents += `<path d="M${520} ${400 + i * 10} H${552}" stroke="${L}" stroke-opacity=".45" stroke-width="2"/>`;
  return frame(
    dimension(230, 570, 110) +
    `<rect x="230" y="140" width="340" height="320" rx="16" ${solid()}/>` +
    `<rect x="250" y="160" width="300" height="34" rx="6" fill="${DEEP}" stroke="${L}" stroke-opacity=".4" stroke-width="2"/>` +
    `<rect x="262" y="169" width="70" height="16" rx="3" fill="${TEAL}" opacity=".85"/><circle cx="500" cy="177" r="9" fill="${COPPER}"/><circle cx="528" cy="177" r="9" ${line({ w: 2 })}/>` +
    `<circle cx="400" cy="320" r="112" stroke="${L}" stroke-width="12" fill="none"/>` +
    `<circle cx="400" cy="320" r="96" fill="${DEEP}" stroke="${L}" stroke-opacity=".4" stroke-width="2"/>` +
    `<g clip-path="url(#door)">${blobs}</g><clipPath id="door"><circle cx="400" cy="320" r="94"/></clipPath>` +
    `<ellipse cx="360" cy="270" rx="46" ry="16" fill="#fff" opacity=".1" transform="rotate(-30 360 270)"/>` +
    `<path d="M512 300 v40" stroke="${L}" stroke-width="8" stroke-linecap="round"/>` +
    vents +
    `<path d="M250 460 v10 M550 460 v10" ${line()}/>` +
    `<path d="M600 250 A 210 210 0 0 1 600 390" stroke="${COPPER}" stroke-width="3" fill="none" stroke-dasharray="8 8"/><path d="M590 384 l10 8 l4 -12" stroke="${COPPER}" stroke-width="3" fill="none"/>` +
    `<path d="M200 390 A 210 210 0 0 1 200 250" stroke="${COPPER}" stroke-width="3" fill="none" stroke-dasharray="8 8"/><path d="M210 256 l-10 -8 l-4 12" stroke="${COPPER}" stroke-width="3" fill="none"/>` +
    ground(160, 640, 470),
  );
}

/* Stenter: long heat-setting frame with fabric passing through chambers */
export function stenter(dye = '#2B4C9B') {
  let chambers = '';
  for (let i = 0; i < 5; i++) {
    const x = 150 + i * 110;
    chambers += `<rect x="${x}" y="220" width="110" height="160" ${solid()}/>`;
    chambers += `<rect x="${x + 18}" y="270" width="74" height="54" rx="4" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>`;
    chambers += `<circle cx="${x + 55}" cy="200" r="18" ${solid(DEEP)}/><path d="M${x + 55} 186 v28 M${x + 41} 200 h28" stroke="${L}" stroke-width="2" opacity=".6"/>`;
    chambers += `<path d="M${x + 30} 380 v90 M${x + 80} 380 v90" stroke="${L}" stroke-opacity=".5" stroke-width="2"/>`;
  }
  return frame(
    dimension(150, 700, 140) +
    `<path d="M40 330 L150 297" stroke="${dye}" stroke-width="16" fill="none"/>` +
    `<path d="M700 297 L770 297" stroke="${dye}" stroke-width="16" fill="none"/>` +
    chambers +
    `<path d="M168 297 H682" stroke="${dye}" stroke-width="14" opacity=".9"/>` +
    `<path d="M168 290 H682 M168 304 H682" stroke="${COPPER}" stroke-width="2" stroke-dasharray="4 6" opacity=".8"/>` +
    `<circle cx="70" cy="350" r="22" ${solid(DEEP)}/><circle cx="110" cy="330" r="16" ${solid(DEEP)}/>` +
    `<path d="M120 220 V150 H150" ${line()}/>` +
    ground(40, 760, 470),
  );
}

/* Compactor: shrinkage-control rollers for knitted fabric */
export function compactor(dye = '#2F8F5B') {
  return frame(
    dimension(250, 550, 120) +
    `<rect x="210" y="170" width="380" height="270" rx="12" ${solid()}/>` +
    `<rect x="230" y="190" width="340" height="230" rx="8" fill="${DEEP}" stroke="${L}" stroke-opacity=".35" stroke-width="2"/>` +
    `<path d="M60 250 C 160 250, 230 220, 300 230 A 70 70 0 1 1 330 360 C 380 370, 420 230, 470 235 A 70 70 0 1 0 500 365 C 560 380, 640 330, 740 330" stroke="${dye}" stroke-width="14" fill="none" stroke-linecap="round"/>` +
    `<circle cx="330" cy="295" r="62" ${line({ w: 4 })}/><circle cx="330" cy="295" r="10" fill="${L}"/>` +
    `<circle cx="490" cy="300" r="62" ${line({ w: 4 })}/><circle cx="490" cy="300" r="10" fill="${L}"/>` +
    `<path d="M330 233 A 62 62 0 0 1 392 295" stroke="${COPPER}" stroke-width="5" fill="none"/>` +
    `<path d="M240 440 v30 M560 440 v30" ${line()}/>` +
    panel(615, 200) +
    ground(),
  );
}

/* Spectrophotometer + light box: instrumental colour measurement */
export function spectrophotometer(dye = '#C2417A') {
  return frame(
    `<rect x="130" y="300" width="250" height="130" rx="18" ${solid()}/>` +
    `<path d="M160 300 V250 Q160 220 190 220 H320 Q350 220 350 250 V300" ${solid()}/>` +
    `<circle cx="255" cy="262" r="20" fill="${DEEP}" stroke="${L}" stroke-width="3"/><circle cx="255" cy="262" r="8" fill="${TEAL}"/>` +
    `<rect x="205" y="226" width="100" height="16" rx="3" fill="${dye}" transform="rotate(-4 255 234)"/>` +
    `<rect x="160" y="340" width="120" height="40" rx="5" fill="${DEEP}" stroke="${L}" stroke-opacity=".5" stroke-width="2"/><rect x="300" y="350" width="50" height="10" rx="5" fill="${COPPER}"/>` +
    `<rect x="430" y="150" width="270" height="190" rx="10" ${solid(DEEP)}/>` +
    `<path d="M455 310 C 490 300, 510 200, 545 210 S 600 300, 630 240 S 665 190, 680 200" stroke="${dye}" stroke-width="4" fill="none"/>` +
    `<path d="M455 310 C 490 296, 512 212, 545 222 S 600 296, 630 246 S 665 202, 680 210" stroke="${L}" stroke-width="2" stroke-dasharray="5 5" fill="none" opacity=".6"/>` +
    `<path d="M455 170 V315 H685" stroke="${L}" stroke-opacity=".4" stroke-width="2" fill="none"/>` +
    `<path d="M565 340 V395 M520 395 H610" ${line()}/>` +
    `<rect x="440" y="404" width="56" height="34" rx="3" fill="${dye}"/><rect x="504" y="404" width="56" height="34" rx="3" fill="${shade(dye, 0.06)}" /><path d="M500 398 v46" stroke="${COPPER}" stroke-width="2"/>` +
    ground(100, 720, 440),
  );
}
