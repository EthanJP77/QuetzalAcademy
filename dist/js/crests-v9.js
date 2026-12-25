/**
 * Quetzal Academy V9 — emblemas originales «Plumaje». Sin dependencias.
 * La silueta central se trazó del PNG oficial; no sustituye el logotipo de marca.
 * Las coordenadas fuente conservan su proporción 360 × 256.
 */
const QUETZAL =
  "M0,0 L71,38 L142,80 L150,83 L154,78 L156,78 L163,86 L173,93 L177,97 L178,170 L165,150 L137,98 L21,31 Z M358,0 L360,0 L360,2 L357,4 L356,8 L340,31 L226,98 L217,84 L217,81 L223,79 L234,71 L254,61 L265,53 L343,10 Z M183,15 L206,17 L211,23 L218,23 L222,25 L227,32 L227,35 L216,33 L202,36 L195,51 L193,52 L193,56 L214,85 L215,89 L223,99 L223,102 L185,170 L183,157 L182,97 L172,56 L149,55 Z M193,24 L192,27 L195,29 L199,26 L199,24 Z M36,53 L49,59 L102,92 L130,107 L144,135 L54,82 Z M323,53 L326,54 L306,83 L218,135 L232,107 L248,99 Z M164,67 L166,67 L168,71 L172,85 L158,75 Z M156,157 L158,157 L170,175 L170,241 L168,241 L156,227 Z M204,157 L205,228 L195,238 L195,240 L192,241 L192,175 Z M179,191 L180,193 L183,191 L184,196 L184,252 L182,255 L179,254 Z";
const DIVISIONS = ["Bronce", "Plata", "Oro", "Platino", "Ónice"];
const ROMANS = ["I", "II", "III", "IV", "V"];
const MATERIALS = [
  {
    ink: "#9c5e38",
    mid: "#bd8359",
    light: "#edc9a2",
    shade: "#654734",
    accent: "#e3a576",
    bird: ["#bd8359", "#c78e64", "#d29b71", "#dfab80", "#edbd91"],
  },
  {
    ink: "#778c99",
    mid: "#b0c4cf",
    light: "#eef4ef",
    shade: "#3e5664",
    accent: "#c6e1e6",
    bird: ["#b2c4ca", "#c0d2d8", "#d1e0e3", "#e0ebea", "#f0f5ed"],
  },
  {
    ink: "#96712b",
    mid: "#d9b75c",
    light: "#fff0b6",
    shade: "#654e28",
    accent: "#f1d57f",
    bird: ["#cca548", "#d8b453", "#e3c160", "#efd06e", "#ffdf86"],
  },
  {
    ink: "#569895",
    mid: "#a1d0ca",
    light: "#effbf1",
    shade: "#375d67",
    accent: "#a3e7e1",
    bird: ["#88bfc0", "#9dccca", "#b1dcd3", "#c9ece0", "#e1f7e9"],
  },
  {
    ink: "#465465",
    mid: "#597b76",
    light: "#a3f3cb",
    shade: "#242d40",
    accent: "#83e4b9",
    bird: ["#6aa68d", "#7bbca0", "#8bd4b1", "#9ce8c0", "#c3ffd8"],
  },
];
let serial = 0;
const n = (x) => +Number(x).toFixed(2);
const poly = (points) =>
  `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join(" L")} Z`;
const path = (d, fill, extra = "") =>
  `<path d="${d}" fill="${fill}" ${extra}/>`;
const paired = (body) =>
  body + `<g transform="translate(360 0) scale(-1 1)">${body}</g>`;
const line = (d, color, width = 1, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
function plume(points, fill, k, m, stroke = 0.8) {
  return path(
    poly(points),
    fill,
    `class="crest-feather" style="--feather:${k}" stroke="${m.light}" stroke-opacity=".48" stroke-width="${stroke}" stroke-linejoin="round"`,
  );
}

/** Metadata shared by the gallery and accessible presentation. */
export function crestInfo(index = 0) {
  index = Number.isFinite(+index)
    ? Math.max(0, Math.min(24, Math.floor(+index)))
    : 0;
  const tier = Math.floor(index / 5),
    sub = index % 5;
  return {
    index,
    tier,
    sub,
    division: DIVISIONS[tier],
    numeral: ROMANS[sub],
    name: `${DIVISIONS[tier]} ${ROMANS[sub]}`,
    color: MATERIALS[tier].bird[sub],
  };
}

function bronze(s, m, id) {
  let feathers = "";
  for (let k = 0; k <= s; k++) {
    const x = 53 + k * 13 - s * 2,
      y = 111 + k * 18;
    feathers += plume(
      [
        [165, 182 + k * 3],
        [x, y],
        [x + 11, y + 28],
        [153 - k * 3, 199 + k * 3],
      ],
      k % 2 ? m.ink : `url(#${id}-metal)`,
      k,
      m,
    );
    if (k > 0)
      feathers += line(
        `M${n(x + 14)} ${n(y + 22)} L${153 - k * 3} ${192 + k * 3}`,
        m.light,
        0.8,
        'opacity=".3"',
      );
  }
  return (
    paired(feathers) +
    line(
      `M${149 - s * 4} ${250 + s * 5} L180 ${266 + s * 5} L${211 + s * 4} ${250 + s * 5}`,
      m.ink,
      2.2,
    ) +
    (s > 1
      ? line(
          `M${158 - s * 3} ${262 + s * 5} L180 ${274 + s * 5} L${202 + s * 3} ${262 + s * 5}`,
          m.light,
          1.1,
        )
      : "")
  );
}
function silver(s, m, id) {
  let feathers = "";
  for (let k = 0; k < 2 + s; k++) {
    const x = 36 + k * 13 - s * 1.5,
      y = 83 + k * 21;
    feathers += plume(
      [
        [163, 175 + k * 4],
        [x, y],
        [x + 8, y + 25],
        [116 + k * 7, 184 + k * 8],
        [158, 195 + k * 4],
      ],
      k % 2 ? m.shade : `url(#${id}-metal)`,
      k,
      m,
      1,
    );
    feathers += line(
      `M${x + 12} ${y + 22} L${153} ${187 + k * 5}`,
      m.light,
      0.85,
      'opacity=".45"',
    );
  }
  const halo = line(
    `M${113 - s * 4} 89 A${73 + s * 4} ${73 + s * 4} 0 0 1 ${247 + s * 4} 89`,
    m.ink,
    1.2,
    'opacity=".65"',
  );
  const upper = line(
    `M${139 - s * 3} 70 L${151 - s * 2} ${53 - s * 2} L${172} ${64 - s * 2}`,
    m.light,
    1.3,
    'opacity=".8"',
  );
  return halo + paired(upper + feathers);
}
function gold(s, m, id) {
  let feathers = "";
  for (let k = 0; k < 3 + s; k++) {
    const x = 28 + k * 13 - s,
      y = 71 + k * 20;
    feathers += plume(
      [
        [166, 182 + k * 2],
        [x, y],
        [x + 3, y + 22],
        [66 + k * 12, y + 41],
        [153 - k * 3, 206 + k * 2],
      ],
      k % 2 ? m.shade : `url(#${id}-metal)`,
      k,
      m,
      1.1,
    );
    feathers += line(
      `M${x + 9} ${y + 24} L${143 - k * 2} ${192 + k * 3}`,
      m.light,
      1,
      'opacity=".43"',
    );
  }
  let rays = "";
  for (let k = 0; k < 7 + s * 2; k++) {
    const a = ((204 + (k * 132) / (6 + s * 2)) * Math.PI) / 180,
      r = 85 + s * 3,
      R = r + 9 + (k % 2) * 9;
    rays += line(
      `M${n(180 + Math.cos(a) * r)} ${n(150 + Math.sin(a) * r)} L${n(180 + Math.cos(a) * R)} ${n(150 + Math.sin(a) * R)}`,
      m.accent,
      k % 2 ? 1 : 2,
      'opacity=".65"',
    );
  }
  const collar = path(
    poly([
      [157, 233 + s],
      [180, 246 + s],
      [203, 233 + s],
      [199, 244 + s],
      [180, 259 + s],
      [161, 244 + s],
    ]),
    `url(#${id}-metal)`,
    'stroke="' + m.light + '" stroke-width=".8"',
  );
  return rays + paired(feathers) + collar;
}
function platinum(s, m, id) {
  let crystals = "";
  for (let k = 0; k < 3 + s; k++) {
    const x = 31 + k * 15 - s,
      y = 79 + k * 20;
    crystals += plume(
      [
        [164, 183 + k * 2],
        [x, y],
        [x - 3, y + 17],
        [59 + k * 14, y + 41],
        [151 - k * 3, 205 + k * 2],
      ],
      k % 2 ? m.shade : `url(#${id}-metal)`,
      k,
      m,
      1.2,
    );
    crystals += path(
      poly([
        [x, y],
        [x - 3, y + 17],
        [59 + k * 14, y + 41],
        [x + 9, y + 12],
      ]),
      m.accent,
      'opacity=".38"',
    );
  }
  let satellites = "";
  for (let k = 0; k < 1 + Math.floor(s / 2); k++) {
    const x = 35 + k * 15,
      y = 187 + k * 30;
    satellites += path(
      poly([
        [x, y - 13],
        [x + 5, y],
        [x, y + 15],
        [x - 5, y],
      ]),
      m.accent,
      `class="crest-crystal" style="--crystal:${k}"`,
    );
    satellites += line(`M${x} ${y - 7} L${x} ${y + 8}`, m.light, 0.8);
  }
  const orbit = line(
    `M${80 - s * 3} ${178 + s * 3} L${99 - s * 3} ${77 - s * 2} L${137 - s * 2} ${46 - s * 2}`,
    m.ink,
    1.15,
    'opacity=".75"',
  );
  return paired(orbit + crystals + satellites);
}
function onyx(s, m, id) {
  let mantle = "";
  for (let k = 0; k < 4 + s; k++) {
    const x = 20 + k * 14 - s * 0.8,
      y = 66 + k * 21;
    mantle += plume(
      [
        [168, 180 + k * 2],
        [x, y],
        [x + 1, y + 23],
        [59 + k * 13, y + 47],
        [153 - k * 2, 207 + k * 2],
      ],
      k % 2 ? "#263a42" : `url(#${id}-metal)`,
      k,
      m,
      1.1,
    );
    mantle += line(
      `M${x + 5} ${y + 15} L${154 - k * 2} ${192 + k * 3}`,
      k % 2 ? m.accent : "#93a6b7",
      0.85,
      'opacity=".42"',
    );
    if (k % 2 === 0)
      mantle += path(
        poly([
          [x + 8, y + 16],
          [x + 12, y + 22],
          [x + 8, y + 27],
          [x + 4, y + 22],
        ]),
        m.accent,
        'opacity=".75"',
      );
  }
  const r = 87 + s * 6;
  const eclipse =
    line(
      `M${n(180 - r * 0.82)} ${n(141 - r * 0.57)} A${r} ${r} 0 0 1 ${n(180 + r * 0.82)} ${n(141 - r * 0.57)}`,
      m.ink,
      2.4,
    ) +
    line(
      `M${n(180 - r * 0.76)} ${n(141 - r * 0.65)} A${r} ${r} 0 0 1 ${n(180 + r * 0.76)} ${n(141 - r * 0.65)}`,
      m.accent,
      0.8,
      'opacity=".7"',
    );
  let stars = "";
  for (let k = 0; k < s + 1; k++) {
    const x = 61 + k * 12,
      y = 226 + k * 11;
    stars += path(
      poly([
        [x, y - 3],
        [x + 2, y],
        [x, y + 3],
        [x - 2, y],
      ]),
      m.accent,
      'opacity=".9"',
    );
  }
  const zenith =
    s === 4
      ? path(
          poly([
            [180, 11],
            [184, 25],
            [198, 29],
            [184, 33],
            [180, 47],
            [176, 33],
            [162, 29],
            [176, 25],
          ]),
          m.light,
          'class="crest-zenith"',
        ) + line("M180 52 L180 61", m.accent, 1)
      : "";
  return eclipse + paired(mantle + stars) + zenith;
}

function tail(t, s, m, id) {
  let body = "";
  const count = 1 + Math.floor(s / 2) + (t > 1 ? 1 : 0),
    length = 266 + t * 9 + s * 4;
  for (let k = 0; k < count; k++) {
    const x = 170 - k * 10,
      y = 216 + k * 4,
      tipx = 166 - k * (8 + t),
      bottom = Math.min(329, length - k * 8);
    body += path(
      poly([
        [x, y],
        [x + 7, y + 16],
        [tipx + 6, bottom - 15],
        [tipx, bottom],
        [tipx - 2, bottom - 21],
      ]),
      k % 2 ? m.shade : `url(#${id}-metal)`,
      `class="crest-tail" style="--feather:${k}" stroke="${m.ink}" stroke-width=".8"`,
    );
    if (t > 0)
      body += line(
        `M${x + 2} ${y + 18} L${tipx + 2} ${bottom - 10}`,
        m.light,
        0.85,
        'opacity=".5"',
      );
  }
  return paired(body);
}
function crown(t, s, m, width, top) {
  if (t === 0 && s === 0) return "";
  const scale = width / 360,
    cx = (360 - width) / 2 + 190 * scale,
    cy = top + 20 * scale;
  let body = "";
  const count =
    t === 0 ? Math.ceil(s / 2) : Math.min(5, 1 + t + Math.floor(s / 2));
  for (let k = 0; k < count; k++) {
    const x = cx - 7 - k * 4,
      y = cy + 2 - k * 0.4,
      h = 12 + t * 5 + s * 2 + k * 3;
    body += path(
      poly([
        [x + 2, y],
        [x - 8 - k * 0.8, y - h],
        [x + 1, y - h + 5],
        [x + 7, y + 3],
      ]),
      k % 2 ? m.ink : m.mid,
      `class="crest-crown" stroke="${m.light}" stroke-width=".8"`,
    );
  }
  return body;
}

/**
 * One autonomous SVG. Every invocation has unique IDs, including repeated ranks.
 * Supported sizes: mini, small, normal, large, hero. No external fonts or images.
 */
export function crest(
  index = 0,
  { size = "normal", idPrefix = "quetzal-v9" } = {},
) {
  const r = crestInfo(index),
    { tier: t, sub: s } = r,
    m = MATERIALS[t];
  const safeSize = ["mini", "small", "normal", "large", "hero"].includes(size)
    ? size
    : "normal";
  const prefix =
    String(idPrefix)
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 40) || "quetzal-v9";
  const id = `${prefix}-${r.index}-${++serial}`;
  const width = 244 + t * 8 + s * 3,
    top = 76 - t * 2 - s * 0.7,
    scale = width / 360,
    left = (360 - width) / 2;
  const stages = [bronze, silver, gold, platinum, onyx];
  const bird = m.bird[s];
  const facets =
    path(
      poly([
        [0, 0],
        [177, 97],
        [178, 170],
        [142, 81],
      ]),
      m.light,
      'opacity=".23"',
    ) +
    path(
      poly([
        [360, 0],
        [223, 101],
        [185, 170],
        [217, 81],
      ]),
      m.shade,
      'opacity=".18"',
    ) +
    path(
      poly([
        [183, 15],
        [202, 36],
        [193, 56],
        [214, 85],
        [184, 144],
      ]),
      m.light,
      'opacity=".22"',
    ) +
    path(
      poly([
        [179, 191],
        [184, 196],
        [184, 252],
        [182, 255],
      ]),
      m.light,
      'opacity=".45"',
    );
  const eye =
    path("M192.5 25 L199 25 L195 29 Z", "#101f28", 'class="crest-eye-socket"') +
    path(
      `M194 25.5 L${t > 1 ? 198 : 197} 25.5 L195.1 27.5 Z`,
      t < 2 ? m.light : m.accent,
      'class="crest-eye"',
    );
  return `<svg xmlns="http://www.w3.org/2000/svg" class="crest-svg badge ${safeSize} tier-${t} sub-${s + 1}" viewBox="0 0 360 340" role="img" aria-labelledby="${id}-title" data-rank="${r.index}"><title id="${id}-title">Quetzal Academy · ${r.name}</title><defs><linearGradient id="${id}-metal" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="${m.light}"/><stop offset=".24" stop-color="${m.mid}"/><stop offset=".62" stop-color="${m.ink}"/><stop offset="1" stop-color="${m.shade}"/></linearGradient><linearGradient id="${id}-bird" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="${m.light}"/><stop offset=".25" stop-color="${bird}"/><stop offset=".62" stop-color="${bird}"/><stop offset="1" stop-color="${m.ink}"/></linearGradient><clipPath id="${id}-clip"><path d="${QUETZAL}" fill-rule="evenodd"/></clipPath></defs><g class="crest-art">${stages[t](s, m, id)}${tail(t, s, m, id)}${crown(t, s, m, width, top)}<g class="crest-bird" transform="translate(${n(left)} ${n(top)}) scale(${n(scale)})"><path d="${QUETZAL}" fill="url(#${id}-bird)" fill-rule="evenodd" stroke="#101f28" stroke-opacity=".55" stroke-width="1.2" stroke-linejoin="round"/><g clip-path="url(#${id}-clip)">${facets}${line("M24 16 L147 90 M337 17 L227 91 M197 44 L189 64 L211 98", m.light, 1.6, 'opacity=".38"')}</g>${eye}</g>${
    t > 1
      ? path(
          poly([
            [180, 283 + s * 3],
            [184, 290 + s * 3],
            [180, 297 + s * 3],
            [176, 290 + s * 3],
          ]),
          m.accent,
          'class="crest-jewel"',
        )
      : ""
  }</g></svg>`;
}
