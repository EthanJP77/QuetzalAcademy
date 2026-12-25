import { crest } from "./crests-v9.js?v=14.0.0";
import { math, rich, svgMath } from "./rendering.js?v=14.0.0";
import { rank } from "./progress.js?v=14.0.0";
export function icon(name, cls = "") {
  const paths = {
    plus: "M12 5v14M5 12h14",
    user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2",
    home: "M3 10 12 3l9 7v10H7V10m3 10v-6h4v6",
    route: "M6 5h12M6 12h12M6 19h12M3 5h.01M3 12h.01M3 19h.01",
    lab: "M9 3h6m-5 0v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M7 16h10",
    calc: "M6 3h12v18H6zM9 6h6M9 11h1m4 0h1m-6 4h1m4 0h1m-6 3h1m4 0h1",
    award: "m12 3 3 5 6 1-4 5 1 7-6-3-6 3 1-7-4-5 6-1z",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    back: "M19 12H5m6-6-6 6 6 6",
    check: "m5 12 4 4L19 6",
    close: "m6 6 12 12M6 18 18 6",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    slope: "M3 20h18M5 18 19 4M4 15q5 2 8-5t8-7",
    layers: "m3 8 9-5 9 5-9 5zm0 5 9 5 9-5M3 18l9 5 9-5",
    link: "m8 16 8-8M7 14l-2 2a3 3 0 0 0 4 4l3-3m-2-10 3-3a3 3 0 0 1 4 4l-2 2",
    orbit: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18m-9-9q8 9 0 18-8-9 0-18",
    pulse: "M2 12h5l3-8 4 16 3-8h5",
    infinity: "M12 12q-8-12-10 0 2 12 10 0 8-12 10 0-2 12-10 0",
    cone: "M12 3 3 19q9 5 18 0zm0 0v17",
    wave: "M2 16Q7 1 12 12t10-5",
    peak: "m2 20 7-15 4 8 3-5 6 12M6 12l3 2 2-4",
    equal: "M4 8h16M4 16h16",
    box: "m3 7 9-4 9 4v11l-9 4-9-4zm0 0 9 4 9-4m-9 4v11",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 4v6l4 2",
    flame: "M12 2q3 6 0 9 4-1 4-5 10 14-4 16Q0 20 7 9q-1 6 2 5 3-2 3-12",
    book: "M12 5q-5-3-9-1v15q4-2 9 1 5-3 9-1V4q-4-2-9 1v15",
    refresh: "M20 9a8 8 0 1 0 0 6M20 3v6h-6",
    keyboard: "M2 6h20v13H2zM5 10h1m3 0h1m3 0h1m3 0h1M6 15h12",
    download: "M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4",
    upload: "M12 15V3m-5 5 5-5 5 5M4 17v4h16v-4",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35",
    shield: "M12 2 3 6v7q1 6 9 9 8-3 9-9V6z",
    spark: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
  };
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.spark}"/></svg>`;
}
export function badge(xpOrIndex, size = "normal", direct = false) {
  const i = direct ? xpOrIndex : rank(xpOrIndex).index;
  const sizes = {
    tiny: "mini",
    small: "small",
    normal: "normal",
    "hero-badge": "hero",
    "exhibit-badge": "hero",
    "ceremony-badge": "hero",
  };
  return `<span class="badge ${size}">${crest(i, { size: sizes[size] || "normal" })}</span>`;
}

const T = String.raw;
const fnum = (n, d = 2) => Number(n).toFixed(d);
const grid = () =>
  `<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#244c43" stroke-opacity=".075"/></pattern><clipPath id="plotclip"><rect x="20" y="10" width="520" height="230"/></clipPath></defs><rect width="560" height="260" fill="url(#grid)"/>`;
let plotSerial = 0,
  vizSerial = 0;
const svg = (body, label) =>
  `<svg class="math-graph" viewBox="0 0 560 260" role="img" aria-label="${label}">${grid()}${body}</svg>`
    .replaceAll("plotclip", "plotclip-" + ++plotSerial)
    .replaceAll('id="grid"', 'id="grid-' + plotSerial + '"')
    .replaceAll("url(#grid)", "url(#grid-" + plotSerial + ")");
const control = (key, label, v, min, max, step, unit = "") =>
  `<label class="slider-label" for="viz-${key}-${vizSerial}"><span>${rich(label)}</span><output>${math(fnum(v) + (unit ? T`\,\mathrm{${unit}}` : ""))}</output></label><input id="viz-${key}-${vizSerial}" aria-label="${label.replace(/\\[()]/g, "")}" data-viz="${key}" type="range" value="${v}" min="${min}" max="${max}" step="${step}">`;
const stats = (a) =>
  `<div class="viz-stats">${a.map(([label, value]) => `<div><small>${rich(label)}</small><strong>${math(value)}</strong></div>`).join("")}</div>`;
export function visualization(type, v = {}, compact = false) {
  vizSerial++;
  let body = "",
    controls = "",
    facts = "",
    caption = "",
    formula = "";
  if (type === "derivative") {
    const a = v.a ?? 1,
      h = Math.abs(v.h ?? 1.1) < 0.049 ? 0.05 : (v.h ?? 1.1),
      X = (x) => 280 + x * 70,
      Y = (y) => 220 - y * 23,
      f = (x) => x * x,
      m = 2 * a + h;
    let path = "";
    for (let x = -3.5; x <= 3.5; x += 0.05)
      path += (path ? "L" : "M") + X(x) + "," + Y(f(x));
    const line = (slope, color, dash = "") =>
      `<path d="M20 ${Y(f(a) + slope * (-3.714 - a))}L540 ${Y(f(a) + slope * (3.714 - a))}" stroke="${color}" stroke-width="2" ${dash}/>`;
    body = svg(
      `<path class="axis" d="M20 220H540M280 15V245"/><g clip-path="url(#plotclip)"><path d="${path}" class="curve"/>${line(2 * a, "#a77d42", 'stroke-dasharray="6 6"')}${line(m, "#607b96")}<circle cx="${X(a)}" cy="${Y(f(a))}" r="5" fill="#2e735c"/><circle cx="${X(a + h)}" cy="${Y(f(a + h))}" r="5" fill="#607b96"/></g>${svgMath("P", X(a) + 8, Y(f(a)) - 32, 40)}${compact ? "" : svgMath("f(x)=x^2", 25, 10, 130)}${svgMath("x", 522, 222, 30)}`,
      `Curva x al cuadrado; x=${a}, incremento h=${h}, pendiente secante ${m}, tangente ${2 * a}`,
    );
    controls =
      control("a", T`Punto de contacto \(x\)`, a, -1.8, 1.8, 0.1) +
      control("h", T`Separación \(h\)`, h, -1.5, 1.5, 0.05);
    facts = stats([
      ["Secante", fnum(m)],
      [T`Tangente · \(2x\)`, fnum(2 * a)],
      ["Diferencia", fnum(h)],
    ]);
    caption = T`Acerca \(Q\) a \(P\). La secante azul se aproxima a la tangente ocre, sin hacer \(h=0\).`;
    formula = T`\frac{(x+h)^2-x^2}{h}=2x+h\longrightarrow2x`;
  }
  if (type === "shadow") {
    const d = v.d ?? 6,
      s = (2 * d) / 3,
      X = (x) => 55 + x * 27,
      G = 210,
      K = 33,
      px = X(d),
      end = X(d + s);
    body = svg(
      `<path class="axis" d="M20 ${G}H540"/><path d="M55 ${G}V${G - 5 * K}" stroke="#405a54" stroke-width="5"/><circle cx="55" cy="${G - 5 * K}" r="7" fill="#b18a49"/><path d="M55 ${G - 5 * K}L${end} ${G}" stroke="#ad8c52" stroke-width="2"/><path d="M${px} ${G - 2 * K}V${G}" stroke="#33765b" stroke-width="5"/><circle cx="${px}" cy="${G - 2 * K}" r="5" fill="#33765b"/><path d="M${px} ${G}H${end}" stroke="#b18a49" stroke-width="4"/>${svgMath(T`5\,\mathrm m`, 9, 102, 55)}${svgMath(T`2\,\mathrm m`, px - 50, 154, 55)}${svgMath("d", (55 + px) / 2, 217, 40)}${svgMath("s", (px + end) / 2, 217, 40)}<path d="M${px - 40} 100h-24m8-6-8 6 8 6" stroke="#33765b" fill="none"/>`,
      `Poste de 5 metros, persona de 2 metros a ${d} metros, sombra ${fnum(s)} metros`,
    );
    controls = control("d", T`Distancia al poste \(d\)`, d, 1, 10, 0.1, "m");
    facts = stats([
      [T`Sombra \(s\)`, fnum(s) + T`\,\mathrm m`],
      [T`\(dd/dt\)`, T`-1.2\,\mathrm{m/s}`],
      [T`\(ds/dt\)`, T`-0.8\,\mathrm{m/s}`],
    ]);
    caption = T`La persona se acerca al poste a \(1.2\,\mathrm{m/s}\). El control cambia su posición. Los dos triángulos comparten el ángulo del rayo.`;
    formula = T`\frac{5}{d+s}=\frac{2}{s},\qquad s=\frac23d`;
  }
  if (type === "cone") {
    const h = v.height ?? 2,
      r = h / 2,
      rx = r * 65,
      top = 215 - h * 44;
    body = svg(
      `<ellipse cx="280" cy="215" rx="${rx}" ry="${rx * 0.23}" fill="#2e735c0c" stroke="#33765b"/><path d="M${280 - rx} 215 280 ${top} ${280 + rx} 215" fill="#2e735c0e" stroke="#33765b" stroke-width="2"/><path d="M280 ${top}V215h${rx}" stroke="#b18a49" stroke-dasharray="5 5" fill="none"/>${svgMath("h", 290, (215 + top) / 2 - 14, 40)}${svgMath("r", 285 + rx / 2, 188, 40)}<path d="M280 10v${Math.max(10, top - 30)}m-6-7 6 7 6-7" fill="none" stroke="#607b96" stroke-width="2"/>${svgMath(T`Q=2\,\mathrm{m^3/min}`, 315, 10, 220)}`,
      `Cono h=${h} metros, radio ${r} metros, caudal 2 metros cúbicos por minuto`,
    );
    controls = control("height", T`Altura \(h\)`, h, 0.5, 4, 0.1, "m");
    facts = stats([
      [T`Radio \(h/2\)`, fnum(r) + T`\,\mathrm m`],
      ["Volumen", fnum((Math.PI * h ** 3) / 12) + T`\,\mathrm m^3`],
      [T`\(dh/dt\)`, fnum(8 / (Math.PI * h * h), 4) + T`\,\mathrm{m/min}`],
    ]);
    caption = T`La forma se conserva: \(r=h/2\). Cuanto mayor es el cono, más despacio crece la altura. El control explora estados; no representa tiempo.`;
    formula = T`V=\frac{\pi h^3}{12},\qquad\frac{dh}{dt}=\frac8{\pi h^2}`;
  }
  if (type === "analysis") {
    const a = v.position ?? 0,
      X = (x) => 280 + x * 105,
      Y = (y) => 130 - y * 25,
      f = (x) => x * x * x - 3 * x;
    const paths = [
      [-2.2, -1],
      [-1, 1],
      [1, 2.2],
    ]
      .map(([lo, hi], i) => {
        let p = "";
        for (let x = lo; x <= hi + 0.001; x += 0.02)
          p += (p ? "L" : "M") + X(x) + "," + Y(f(x));
        return `<path d="${p}" stroke="${i === 1 ? "#b18a49" : "#33765b"}" fill="none" stroke-width="2.5"/>`;
      })
      .join("");
    body = svg(
      `<path class="axis" d="M20 130H540M280 10V250"/>${paths}${[-1, 0, 1].map((x) => `<circle cx="${X(x)}" cy="${Y(f(x))}" r="4" fill="${x === 0 ? "#607b96" : "#b18a49"}"/>`).join("")}<circle cx="${X(a)}" cy="${Y(f(a))}" r="6" fill="#1a3028"/>${svgMath("f(x)=x^3-3x", 20, 3, 210)}<text x="${X(-1) - 30}" y="${Y(2) - 15}">máx.</text><text x="${X(1) - 18}" y="${Y(-2) + 25}">mín.</text>`,
      `Análisis de x cúbica menos 3x; punto x=${a}`,
    );
    controls = control("position", T`Posición \(x\)`, a, -2, 2, 0.1);
    facts = stats([
      [T`\(f\prime(x)\)`, fnum(3 * a * a - 3)],
      [T`\(f\prime\prime(x)\)`, fnum(6 * a)],
      [
        "Comportamiento",
        T`\text{${Math.abs(a) === 1 ? "Crítico" : Math.abs(a) > 1 ? "Crece" : "Decrece"}}`,
      ],
    ]);
    caption = T`Verde: crece. Ocre: decrece. Máximo local en \((-1,2)\), mínimo en \((1,-2)\). La concavidad cambia en \((0,0)\).`;
    formula = T`f\prime(x)=3x^2-3,\qquad f\prime\prime(x)=6x`;
  }
  if (type === "optimization") {
    const x = v.width ?? 4,
      y = 12 - x,
      w = x * 27,
      hh = y * 15;
    body = svg(
      `<rect x="${280 - w / 2}" y="${135 - hh / 2}" width="${w}" height="${hh}" fill="#33765b0c" stroke="#33765b" stroke-width="2"/><path d="M${280 - w / 2} ${155 + hh / 2}h${w}" stroke="#b18a49"/>${svgMath(T`x=${fnum(x, 1)}\,\mathrm m`, 235, 158 + hh / 2, 160)}${svgMath(T`${fnum(y, 1)}\,\mathrm m`, 295 + w / 2, 120, 120)}${svgMath(T`${fnum(x * y, 1)}\,\mathrm m^2`, 242, 115, 150)}`,
      `Rectángulo de lados ${x} y ${y} metros, perímetro 24 metros, área ${x * y} metros cuadrados`,
    );
    controls = control("width", T`Base \(x\)`, x, 1, 11, 0.1, "m");
    facts = stats([
      ["Perímetro", T`24\,\mathrm m`],
      ["Área actual", fnum(x * y) + T`\,\mathrm m^2`],
      ["Área máxima", T`36\,\mathrm m^2`],
    ]);
    caption = T`La cerca siempre mide lo mismo. El área alcanza su máximo con lados iguales: \(x=y=6\,\mathrm m\).`;
    formula = T`A=x(12-x),\qquad A\prime=12-2x`;
  }
  return `<div class="visualization ${compact ? "compact" : ""}" data-visualization="${type}">${body}${compact ? "" : `<div class="viz-controls">${controls}</div>${facts}<p class="viz-caption">${rich(caption)}</p><div class="viz-equation">${math(formula, true)}</div>`}</div>`;
}
