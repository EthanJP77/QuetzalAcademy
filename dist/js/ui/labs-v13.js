// 8 nuevos laboratorios científicos interactivos insignia V13 (total: 29 -> 37 laboratorios):
// riemann, limits, matrix2d, incline, dccircuit, vsepr, montecarlo, pvthermo.
// Todos los modelos son matemáticamente verificables, finitos en sus extremos y sin dependencias externas.
import { math, rich, escapeHTML as esc } from "../rendering.js?v=14.0.0";

const svgLabel = (x, y, text, anchor = "middle", fill = "#142A34") =>
  `<text x="${F(x, 1)}" y="${F(y, 1)}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${fill}" style="fill:${fill}">${esc(text)}</text>`;
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";

const T = String.raw;
const F = (x, d = 2) => (Number.isFinite(Number(x)) ? Number(x).toFixed(d) : "0.00");
const clamp = (v, fallback, lo, hi) =>
  Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : fallback;

export const v13LabCatalog = [
  ["riemann", "Sumas de Riemann e integral", "Cálculo"],
  ["limits", "Límites y banda épsilon", "Cálculo"],
  ["matrix2d", "Transformación matricial 2×2", "Álgebra lineal"],
  ["incline", "Plano inclinado y fricción", "Mecánica"],
  ["dccircuit", "Circuito DC: Ohm y Kirchhoff", "Electricidad"],
  ["vsepr", "Geometría molecular VSEPR", "Química"],
  ["montecarlo", "Experimento binomial y gaussiana", "Probabilidad"],
  ["pvthermo", "Diagrama P-V y trabajo termodinámico", "Termodinámica"],
];

function logGamma(z) {
  // Lanczos approximation (valid for z > 0)
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
  const t = z + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

function binomPmf(k, n, p) {
  if (k < 0 || k > n) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  const logC = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function v13LabModel(type, v = {}) {
  if (type === "riemann") {
    const n = Math.round(clamp(v.rieN, 8, 2, 24));
    const b = clamp(v.rieB, 2.0, 0.8, 3.0);
    const methodIdx = Math.round(clamp(v.rieMethod, 1, 0, 2)); // 0=left, 1=mid, 2=right
    const fnMode = Math.round(clamp(v.rieFn, 0, 0, 1)); // 0=x^2+0.5, 1=sin(x)+1.2
    const f = (x) => (fnMode === 0 ? x * x + 0.5 : Math.sin(x) + 1.2);
    const exact =
      fnMode === 0
        ? (b * b * b) / 3 + 0.5 * b
        : 1 - Math.cos(b) + 1.2 * b;
    const dx = b / n;
    let sum = 0;
    const rects = [];
    for (let i = 0; i < n; i++) {
      const x0 = i * dx;
      const xs = methodIdx === 0 ? x0 : methodIdx === 1 ? x0 + 0.5 * dx : x0 + dx;
      const h = f(xs);
      sum += h * dx;
      rects.push({ x0, x1: x0 + dx, xs, h });
    }
    const methodLabel = methodIdx === 0 ? "Izquierda" : methodIdx === 1 ? "Punto medio" : "Derecha";
    const err = Math.abs(sum - exact);
    return { n, b, methodIdx, methodLabel, fnMode, dx, sum, exact, err, rects, f };
  }

  if (type === "limits") {
    // Removable discontinuity f(x) = (x^2 - 4)/(x - 2) = x + 2 for x != 2, L = 4
    const delta = clamp(v.limDx, 0.45, -1.5, 1.5);
    const eps = clamp(v.limEps, 0.6, 0.15, 1.2);
    const safeDx = Math.abs(delta) < 0.04 ? (delta < 0 ? -0.04 : 0.04) : delta;
    const x = 2 + safeDx;
    const L = 4;
    const fx = (x * x - 4) / (x - 2); // equals x + 2 identically for x != 2
    const distY = Math.abs(fx - L);
    const insideBand = distY < eps ? 1 : 0;
    return { x, safeDx, fx, L, eps, distY, insideBand };
  }

  if (type === "matrix2d") {
    const a = clamp(v.matA, 1.4, -2.5, 2.5);
    const b = clamp(v.matB, 0.4, -2.0, 2.0);
    const c = clamp(v.matC, 0.2, -2.0, 2.0);
    const d = clamp(v.matD, 1.1, -2.5, 2.5);
    const det = a * d - b * c;
    const trace = a + d;
    const areaScale = Math.abs(det);
    const flips = det < -1e-6 ? 1 : 0;
    const singular = Math.abs(det) < 0.08 ? 1 : 0;
    return { a, b, c, d, det, trace, areaScale, flips, singular };
  }

  if (type === "incline") {
    const m = clamp(v.incM, 5.0, 1.0, 20.0);
    const thetaDeg = clamp(v.incTheta, 30, 5, 60);
    const mu = clamp(v.incMu, 0.2, 0.0, 0.8);
    const g = 9.81;
    const rad = (thetaDeg * Math.PI) / 180;
    const weight = m * g;
    const fPar = weight * Math.sin(rad);
    const normal = weight * Math.cos(rad);
    const maxStatic = mu * normal;
    const slides = Math.tan(rad) > mu + 1e-9 ? 1 : 0;
    const fFric = slides ? maxStatic : fPar;
    const accel = slides ? g * (Math.sin(rad) - mu * Math.cos(rad)) : 0;
    return { m, thetaDeg, mu, g, rad, weight, fPar, normal, maxStatic, fFric, slides, accel };
  }

  if (type === "dccircuit") {
    const V = clamp(v.dcV, 12, 3, 24);
    const R1 = clamp(v.dcR1, 4, 1, 20);
    const R2 = clamp(v.dcR2, 6, 1, 20);
    const mode = Math.round(clamp(v.dcMode, 0, 0, 1)); // 0=series, 1=parallel
    const Req = mode === 0 ? R1 + R2 : (R1 * R2) / (R1 + R2);
    const Itot = V / Req;
    const I1 = mode === 0 ? Itot : V / R1;
    const I2 = mode === 0 ? Itot : V / R2;
    const V1 = mode === 0 ? Itot * R1 : V;
    const V2 = mode === 0 ? Itot * R2 : V;
    const Ptot = V * Itot;
    return { V, R1, R2, mode, modeLabel: mode === 0 ? "Serie" : "Paralelo", Req, Itot, I1, I2, V1, V2, Ptot };
  }

  if (type === "vsepr") {
    const domains = Math.round(clamp(v.vsDomains, 4, 2, 4));
    const loneMax = Math.max(0, domains - 2);
    const lone = Math.round(clamp(v.vsLone, 0, 0, loneMax));
    const bonded = domains - lone;
    const table = {
      "2-0": { name: "Lineal", angle: 180, polar: 0, example: "CO₂" },
      "3-0": { name: "Trigonal plana", angle: 120, polar: 0, example: "BF₃" },
      "3-1": { name: "Angular (bent)", angle: 118, polar: 1, example: "SO₂" },
      "4-0": { name: "Tetraédrica", angle: 109.5, polar: 0, example: "CH₄" },
      "4-1": { name: "Pirámide trigonal", angle: 107, polar: 1, example: "NH₃" },
      "4-2": { name: "Angular", angle: 104.5, polar: 1, example: "H₂O" },
    };
    const info = table[`${domains}-${lone}`] || table["4-0"];
    return { domains, lone, bonded, angle: info.angle, polar: info.polar, name: info.name, example: info.example };
  }

  if (type === "montecarlo") {
    const n = Math.round(clamp(v.mcN, 20, 5, 50));
    const p = clamp(v.mcP, 0.5, 0.1, 0.9);
    const mu = n * p;
    const sigma = Math.sqrt(n * p * (1 - p));
    const probs = [];
    let maxP = 0;
    for (let k = 0; k <= n; k++) {
      const pk = binomPmf(k, n, p);
      if (pk > maxP) maxP = pk;
      probs.push(pk);
    }
    const skew = (1 - 2 * p) / Math.max(1e-6, sigma);
    return { n, p, mu, sigma, maxP, probs, skew };
  }

  if (type === "pvthermo") {
    const Tval = clamp(v.pvT, 320, 200, 600);
    const V1 = clamp(v.pvV1, 2.0, 1.0, 4.0);
    const V2 = Math.max(V1 + 0.5, clamp(v.pvV2, 6.0, 2.0, 10.0));
    const nMol = 1.0;
    const R = 8.314; // J/(mol*K) -> with V in L, P in kPa since kPa*L = J
    const P1 = (nMol * R * Tval) / V1;
    const P2 = (nMol * R * Tval) / V2;
    const Wisoth = nMol * R * Tval * Math.log(V2 / V1);
    const Wisob = P1 * (V2 - V1);
    const diffW = Wisob - Wisoth;
    return { T: Tval, V1, V2, nMol, R, P1, P2, Wisoth, Wisob, diffW };
  }

  throw new Error(`Laboratorio V13 no disponible: ${type}`);
}

let v13Serial = 0;
const slider = (key, label, value, min, max, step, unit = "") =>
  `<label class="slider-label" for="v13-${key}-${v13Serial}"><span>${rich(label)}</span><output>${math(F(value, step >= 1 ? 0 : 2) + (unit ? T`\,\mathrm{${unit}}` : ""))}</output></label><input id="v13-${key}-${v13Serial}" data-sim="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${esc(label.replace(/\\[()]/g, ""))}">`;

const statsRow = (items) =>
  `<div class="viz-stats">${items.map(([l, val]) => `<div><small>${rich(l)}</small><strong>${math(val)}</strong></div>`).join("")}</div>`;

const gridCanvas = (inside, label, height = 270) =>
  `<svg class="math-graph" viewBox="0 0 560 ${height}" role="img" aria-label="${esc(label)}"><defs><pattern id="v13g-${v13Serial}" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#007A76" stroke-opacity=".08"/></pattern></defs><rect width="560" height="${height}" fill="#ffffff"/><rect width="560" height="${height}" fill="url(#v13g-${v13Serial})"/>${inside}</svg>`;

export function v13LabRender(type, v = {}, opts = {}) {
  v13Serial++;
  const m = v13LabModel(type, v);
  let graph = "",
    controls = "",
    facts = "",
    formula = "",
    caption = "",
    coachCue = "";

  if (type === "riemann") {
    const ox = 56, oy = 232, sx = 148, yMax = m.fnMode === 0 ? 10 : 2.6;
    const sy = 192 / yMax;
    const mapX = (x) => ox + x * sx;
    const mapY = (y) => oy - y * sy;

    const rectSvg = m.rects
      .map((r) => {
        const x = mapX(r.x0);
        const w = Math.max(1, (r.x1 - r.x0) * sx);
        const y = mapY(Math.max(0, r.h));
        const h = Math.max(0, oy - y);
        return `<rect x="${F(x, 1)}" y="${F(y, 1)}" width="${F(w, 1)}" height="${F(h, 1)}" fill="#14B8A6" fill-opacity="0.28" stroke="#007A76" stroke-width="1"/>`;
      })
      .join("");

    let dCurve = "";
    for (let i = 0; i <= 60; i++) {
      const xv = (i / 60) * 3.1;
      const yv = m.f(xv);
      dCurve += `${i === 0 ? "M" : "L"}${F(mapX(xv), 1)} ${F(mapY(yv), 1)} `;
    }
    graph = gridCanvas(
      `<line x1="${ox}" y1="${oy}" x2="532" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       <line x1="${ox}" y1="22" x2="${ox}" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       ${rectSvg}
       <path d="${dCurve}" class="curve" fill="none" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
       ${svgLabel(536, oy + 4, "x", "end")}
       ${svgLabel(ox + 8, 30, "y=f(x)", "start")}`,
      "Sumas de Riemann comparadas con la curva exacta",
    );
    controls =
      slider("rieN", "Rectángulos \\(n\\)", m.n, 2, 24, 1) +
      slider("rieB", "Límite superior \\(b\\)", m.b, 0.8, 3.0, 0.2) +
      slider("rieMethod", "Regla (0: izq., 1: medio, 2: der.)", m.methodIdx, 0, 2, 1) +
      slider("rieFn", "Función (0: \\(x^2+0.5\\), 1: \\(\\sin x+1.2\\))", m.fnMode, 0, 1, 1);
    facts = statsRow([
      [`Suma (${m.methodLabel})`, F(m.sum, 3)],
      ["Integral exacta", F(m.exact, 3)],
      ["Error absoluto", F(m.err, 3)],
    ]);
    formula = T`\sum_{i=1}^{${m.n}} f(x_i^*)\,\Delta x \approx \int_0^{${F(m.b, 1)}} f(x)\,dx`;
    caption = "Al aumentar n, cada rectángulo se vuelve más fino y el área aproximada converge al valor exacto.";
    coachCue = m.err < 0.08
      ? "¡Excelente aproximación! El error bajó a menos de 0.08."
      : "Prueba subir n a 20 o cambiar a punto medio para ver cómo cae el error.";
  } else if (type === "limits") {
    const ox = 70, oy = 236, sx = 125, sy = 34;
    const mapX = (x) => ox + x * sx;
    const mapY = (y) => oy - y * sy;
    const yLo = mapY(m.L - m.eps), yHi = mapY(m.L + m.eps);
    const px = mapX(m.x), py = mapY(m.fx);
    const color = m.insideBand ? "#059669" : "#D97706";

    graph = gridCanvas(
      `<rect x="${ox}" y="${F(yHi, 1)}" width="465" height="${F(yLo - yHi, 1)}" fill="#14B8A6" fill-opacity="0.16" stroke="#007A76" stroke-dasharray="5 4" stroke-width="1"/>
       <line x1="${ox}" y1="${oy}" x2="535" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       <line x1="${ox}" y1="22" x2="${ox}" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       <line x1="${F(mapX(0), 1)}" y1="${F(mapY(2), 1)}" x2="${F(mapX(3.6), 1)}" y2="${F(mapY(5.6), 1)}" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
       <circle cx="${F(mapX(2), 1)}" cy="${F(mapY(4), 1)}" r="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.6"/>
       <line x1="${F(px, 1)}" y1="${oy}" x2="${F(px, 1)}" y2="${F(py, 1)}" stroke="${color}" stroke-dasharray="4 3" stroke-width="1.5"/>
       <line x1="${ox}" y1="${F(py, 1)}" x2="${F(px, 1)}" y2="${F(py, 1)}" stroke="${color}" stroke-dasharray="4 3" stroke-width="1.5"/>
       <circle cx="${F(px, 1)}" cy="${F(py, 1)}" r="6" fill="${color}"/>
       ${svgLabel(mapX(2), oy + 20, "x=2", "middle")}
       ${svgLabel(ox - 10, mapY(4) + 4, "L=4", "end")}`,
      "Límite con discontinuidad removible y banda épsilon",
    );
    controls =
      slider("limDx", "Separación \\(\\Delta x = x - 2\\)", m.safeDx, -1.5, 1.5, 0.05) +
      slider("limEps", "Banda de tolerancia \\(\\varepsilon\\)", m.eps, 0.15, 1.2, 0.05);
    facts = statsRow([
      ["Valor \\(x\\)", F(m.x, 2)],
      ["\\(f(x)\\)", F(m.fx, 2)],
      ["¿Dentro de \\(\\varepsilon\\)?", m.insideBand ? T`\text{Sí}` : T`\text{No}`],
    ]);
    formula = T`\lim_{x\to 2}\frac{x^2-4}{x-2}=4,\quad |f(x)-4|=${F(m.distY, 2)}`;
    caption = "El hueco en x = 2 no impide que el límite exista: importa hacia dónde se acercan las alturas alrededor.";
    coachCue = m.insideBand
      ? "Tu punto cayó dentro de la banda épsilon alrededor de L = 4."
      : "Acerca Δx hacia cero hasta entrar en la franja turquesa.";
  } else if (type === "matrix2d") {
    const cx = 280, cy = 140, scale = 42;
    const pt = (x, y) => [cx + x * scale, cy - y * scale];
    const O = pt(0, 0);
    const I = pt(m.a, m.c);
    const J = pt(m.b, m.d);
    const IJ = pt(m.a + m.b, m.c + m.d);
    const u0 = pt(0, 0), u1 = pt(1, 0), u2 = pt(1, 1), u3 = pt(0, 1);
    const fillCol = m.flips ? "#E04F5F" : "#14B8A6";
    const strokeCol = m.flips ? "#BE123C" : "#007A76";

    graph = gridCanvas(
      `<line x1="20" y1="${cy}" x2="540" y2="${cy}" stroke="#94a3b8" stroke-width="1.3"/>
       <line x1="${cx}" y1="14" x2="${cx}" y2="266" stroke="#94a3b8" stroke-width="1.3"/>
       <polygon points="${u0.join(",")} ${u1.join(",")} ${u2.join(",")} ${u3.join(",")}" fill="none" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.5"/>
       <polygon points="${O.join(",")} ${I.join(",")} ${IJ.join(",")} ${J.join(",")}" fill="${fillCol}" fill-opacity="0.22" stroke="${strokeCol}" stroke-width="2"/>
       <line x1="${O[0]}" y1="${O[1]}" x2="${I[0]}" y2="${I[1]}" stroke="#0284C7" stroke-width="3.2" stroke-linecap="round"/>
       <line x1="${O[0]}" y1="${O[1]}" x2="${J[0]}" y2="${J[1]}" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/>
       <circle cx="${I[0]}" cy="${I[1]}" r="5" fill="#0284C7"/>
       <circle cx="${J[0]}" cy="${J[1]}" r="5" fill="#D97706"/>
       ${svgLabel(I[0] + 8, I[1] - 6, "T(i)", "start", "#0284C7")}
       ${svgLabel(J[0] + 8, J[1] - 6, "T(j)", "start", "#D97706")}`,
      "Transformación lineal 2x2 del cuadrado unitario",
    );
    controls =
      slider("matA", "Entrada \\(a\\) (fila 1, col 1)", m.a, -2.5, 2.5, 0.1) +
      slider("matB", "Entrada \\(b\\) (fila 1, col 2)", m.b, -2.0, 2.0, 0.1) +
      slider("matC", "Entrada \\(c\\) (fila 2, col 1)", m.c, -2.0, 2.0, 0.1) +
      slider("matD", "Entrada \\(d\\) (fila 2, col 2)", m.d, -2.5, 2.5, 0.1);
    facts = statsRow([
      ["\\(\\det(A)\\)", F(m.det, 2)],
      ["Escala de área", F(m.areaScale, 2)],
      ["Orientación", m.singular ? T`\text{Colapsa}` : m.flips ? T`\text{Invertida}` : T`\text{Conserva}`],
    ]);
    formula = T`A=\begin{pmatrix}${F(m.a, 1)} & ${F(m.b, 1)}\\ ${F(m.c, 1)} & ${F(m.d, 1)}\end{pmatrix},\quad \det(A)=${F(m.det, 2)}`;
    caption = "Las columnas de A son exactamente el destino de los vectores base; el determinante mide cómo escala e invierte el área.";
    coachCue = m.singular
      ? "¡Atención! Determinante casi cero: la transformación aplasta el plano en una recta."
      : m.flips
        ? "Determinante negativo: el área ahora tiene orientación opuesta (en rojo)."
        : "Observa cómo la primera columna mueve el vector azul y la segunda el vector ámbar.";
  } else if (type === "incline") {
    const x0 = 96, y0 = 228, Lpx = 310;
    const xTop = x0 + Lpx * Math.cos(m.rad), yTop = y0 - Lpx * Math.sin(m.rad);
    const xm = x0 + 0.54 * Lpx * Math.cos(m.rad), ym = y0 - 0.54 * Lpx * Math.sin(m.rad);
    const degRot = -m.thetaDeg;
    const parLen = Math.min(82, 22 + m.fPar * 0.5);
    const fricLen = Math.min(72, 16 + m.fFric * 0.5);
    const tx = -Math.cos(m.rad), ty = Math.sin(m.rad);
    const nx = -Math.sin(m.rad), ny = -Math.cos(m.rad);

    graph = gridCanvas(
      `<polygon points="${x0},${y0} ${F(xTop, 1)},${y0} ${F(xTop, 1)},${F(yTop, 1)}" fill="#E6F4F3" stroke="#007A76" stroke-width="2"/>
       <g transform="translate(${F(xm, 1)} ${F(ym, 1)}) rotate(${degRot})">
         <rect x="-22" y="-32" width="44" height="32" rx="4" fill="#142A34" stroke="#2DD4CB" stroke-width="1.5"/>
       </g>
       <line x1="${F(xm, 1)}" y1="${F(ym - 14, 1)}" x2="${F(xm, 1)}" y2="${F(ym + 46, 1)}" stroke="#E04F5F" stroke-width="3" stroke-linecap="round"/>
       <line x1="${F(xm, 1)}" y1="${F(ym - 14, 1)}" x2="${F(xm + nx * 52, 1)}" y2="${F(ym - 14 + ny * 52, 1)}" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
       <line x1="${F(xm, 1)}" y1="${F(ym - 14, 1)}" x2="${F(xm + tx * parLen, 1)}" y2="${F(ym - 14 + ty * parLen, 1)}" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
       <line x1="${F(xm, 1)}" y1="${F(ym - 14, 1)}" x2="${F(xm - tx * fricLen, 1)}" y2="${F(ym - 14 - ty * fricLen, 1)}" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
       ${svgLabel(xm + 12, ym + 42, "mg", "start", "#E04F5F")}
       ${svgLabel(xm + nx * 56, ym - 14 + ny * 56, "N", "middle", "#0284C7")}
       ${svgLabel(xm + tx * parLen - 8, ym - 14 + ty * parLen + 14, "mg sin θ", "end", "#0D9488")}
       ${svgLabel(xm - tx * fricLen + 8, ym - 14 - ty * fricLen - 8, "fr", "start", "#D97706")}`,
      "Diagrama de cuerpo libre en un plano inclinado con fricción",
    );
    controls =
      slider("incTheta", "Ángulo de inclinación \\(\\theta\\)", m.thetaDeg, 5, 60, 1, "deg") +
      slider("incMu", "Coeficiente de fricción \\(\\mu\\)", m.mu, 0.0, 0.8, 0.05) +
      slider("incM", "Masa \\(m\\)", m.m, 1, 20, 1, "kg");
    facts = statsRow([
      ["Normal \\(N\\)", `${F(m.normal, 1)}\\,\\mathrm{N}`],
      ["Fricción \\(f_r\\)", `${F(m.fFric, 1)}\\,\\mathrm{N}`],
      ["Aceleración \\(a\\)", `${F(m.accel, 2)}\\,\\mathrm{m/s^2}`],
    ]);
    formula = T`a=\max\!\big(0,\;g(\sin${F(m.thetaDeg, 0)}^\circ - ${F(m.mu, 2)}\cos${F(m.thetaDeg, 0)}^\circ)\big)=${F(m.accel, 2)}\,\mathrm{m/s^2}`;
    caption = m.slides
      ? "La componente paralela supera la fricción máxima y el bloque desliza acelerando hacia abajo."
      : "Equilibrio estático: la fricción detiene exactamente la componente del peso (tan θ ≤ μ).";
    coachCue = m.slides
      ? "Cambia la masa m: notarás que la aceleración NO depende de la masa."
      : "Sube el ángulo hasta que tan(θ) supere μ para romper el equilibrio.";
  } else if (type === "dccircuit") {
    const dots = m.mode === 0
      ? `<rect x="115" y="54" width="330" height="162" rx="10" fill="none" stroke="#142A34" stroke-width="3"/>
         <rect x="200" y="38" width="66" height="32" rx="6" fill="#E6F4F3" stroke="#007A76" stroke-width="2"/>
         <rect x="310" y="38" width="66" height="32" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
         ${svgLabel(233, 59, `R1=${F(m.R1, 0)}Ω`, "middle", "#007A76")}
         ${svgLabel(343, 59, `R2=${F(m.R2, 0)}Ω`, "middle", "#B45309")}`
      : `<path d="M115 54 H445 V216 H115 Z M280 54 V216" fill="none" stroke="#142A34" stroke-width="3"/>
         <rect x="247" y="114" width="66" height="34" rx="6" fill="#E6F4F3" stroke="#007A76" stroke-width="2"/>
         <rect x="412" y="114" width="66" height="34" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
         ${svgLabel(280, 136, `R1=${F(m.R1, 0)}Ω`, "middle", "#007A76")}
         ${svgLabel(445, 136, `R2=${F(m.R2, 0)}Ω`, "middle", "#B45309")}`;
    const pulseR = Math.min(8, 3 + m.Itot * 0.45);
    graph = gridCanvas(
      `${dots}
       <circle cx="115" cy="135" r="24" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
       ${svgLabel(115, 140, `${F(m.V, 0)}V`, "middle", "#0284C7")}
       <circle cx="170" cy="216" r="${F(pulseR, 1)}" fill="#14B8A6"/>
       <circle cx="280" cy="216" r="${F(pulseR, 1)}" fill="#14B8A6" opacity="0.7"/>
       <circle cx="385" cy="216" r="${F(pulseR, 1)}" fill="#14B8A6" opacity="0.5"/>
       ${svgLabel(280, 246, `I = ${F(m.Itot, 2)} A · P = ${F(m.Ptot, 1)} W`, "middle")}`,
      `Circuito DC en ${m.modeLabel} con ley de Ohm`,
    );
    controls =
      slider("dcMode", "Conexión (0: Serie, 1: Paralelo)", m.mode, 0, 1, 1) +
      slider("dcV", "Voltaje de la fuente \\(V\\)", m.V, 3, 24, 1, "V") +
      slider("dcR1", "Resistencia \\(R_1\\)", m.R1, 1, 20, 1, "\\Omega") +
      slider("dcR2", "Resistencia \\(R_2\\)", m.R2, 1, 20, 1, "\\Omega");
    facts = statsRow([
      ["\\(R_{eq}\\)", `${F(m.Req, 2)}\\,\\Omega`],
      ["Corriente \\(I\\)", `${F(m.Itot, 2)}\\,\\mathrm{A}`],
      ["Potencia \\(P\\)", `${F(m.Ptot, 1)}\\,\\mathrm{W}`],
    ]);
    formula = m.mode === 0
      ? T`R_{eq}=R_1+R_2=${F(m.Req, 2)}\,\Omega,\quad I_1=I_2=${F(m.Itot, 2)}\,\mathrm{A}`
      : T`R_{eq}=\frac{R_1R_2}{R_1+R_2}=${F(m.Req, 2)}\,\Omega,\quad I_1=${F(m.I1, 2)}\,\mathrm{A},\;I_2=${F(m.I2, 2)}\,\mathrm{A}`;
    caption = `En ${m.modeLabel.toLowerCase()}, ${m.mode === 0 ? "la corriente es igual en ambas resistencias y el voltaje se reparte" : "el voltaje es igual en ambas ramas y la resistencia equivalente baja"}.`;
    coachCue = "Alterna entre serie (0) y paralelo (1) con los mismos valores para comparar potencia y corriente.";
  } else if (type === "vsepr") {
    const cx = 280, cy = 140;
    const bondPts =
      m.domains === 2
        ? [[cx - 95, cy], [cx + 95, cy]]
        : m.domains === 3
          ? [[cx, cy - 88], [cx - 80, cy + 50], [cx + 80, cy + 50]]
          : [[cx, cy - 90], [cx - 86, cy + 44], [cx + 86, cy + 44], [cx, cy + 72]];
    const drawItems = bondPts
      .map((pt, idx) => {
        const isLone = idx >= m.bonded;
        if (isLone) {
          return `<line x1="${cx}" y1="${cy}" x2="${pt[0]}" y2="${pt[1]}" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 4"/>
            <ellipse cx="${pt[0]}" cy="${pt[1]}" rx="20" ry="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
            <circle cx="${pt[0] - 6}" cy="${pt[1]}" r="3" fill="#B45309"/>
            <circle cx="${pt[0] + 6}" cy="${pt[1]}" r="3" fill="#B45309"/>`;
        }
        return `<line x1="${cx}" y1="${cy}" x2="${pt[0]}" y2="${pt[1]}" stroke="#007A76" stroke-width="5" stroke-linecap="round"/>
          <circle cx="${pt[0]}" cy="${pt[1]}" r="18" fill="#14B8A6" stroke="#0F766E" stroke-width="2"/>`;
      })
      .join("");
    graph = gridCanvas(
      `${drawItems}
       <circle cx="${cx}" cy="${cy}" r="24" fill="#142A34" stroke="#2DD4CB" stroke-width="2.5"/>
       ${svgLabel(cx, cy + 5, "A", "middle", "#FFFFFF")}
       ${svgLabel(cx, 250, `${m.name} · ${m.example} · ${m.angle}°`, "middle")}`,
      `Geometría molecular VSEPR ${m.name}`,
    );
    controls =
      slider("vsDomains", "Dominios electrónicos (2 a 4)", m.domains, 2, 4, 1) +
      slider("vsLone", "Pares solitarios (según dominios)", m.lone, 0, Math.max(0, m.domains - 2), 1);
    facts = statsRow([
      ["Forma", T`\text{${m.name.split(" ")[0]}}`],
      ["Ángulo enlace", `${m.angle}^\\circ`],
      ["Polaridad", m.polar ? T`\text{Polar}` : T`\text{Apolar}`],
    ]);
    formula = T`\text{Enlazantes}=${m.bonded},\quad \text{Pares solitarios}=${m.lone},\quad \theta\approx ${m.angle}^\circ`;
    caption = "Los pares solitarios repelen con más fuerza que los enlaces, comprimiendo el ángulo molecular (de 109.5° en CH₄ a 104.5° en H₂O).";
    coachCue = "Mantén 4 dominios y sube pares solitarios de 0 a 2 para pasar de metano a amoniaco y agua.";
  } else if (type === "montecarlo") {
    const ox = 52, oy = 228, W = 472, H = 188;
    const bw = Math.max(4, W / (m.n + 1) - 1.5);
    const bars = m.probs
      .map((pk, k) => {
        const x = ox + (k / (m.n + 1)) * W;
        const h = (pk / Math.max(0.01, m.maxP * 1.15)) * H;
        return `<rect x="${F(x, 1)}" y="${F(oy - h, 1)}" width="${F(bw, 1)}" height="${F(h, 1)}" rx="2" fill="#14B8A6" fill-opacity="0.72"/>`;
      })
      .join("");
    let env = "";
    for (let i = 0; i <= 50; i++) {
      const k = (i / 50) * m.n;
      const g = Math.exp(-0.5 * ((k - m.mu) / Math.max(0.1, m.sigma)) ** 2) / (m.sigma * Math.sqrt(2 * Math.PI));
      const x = ox + ((k + 0.5) / (m.n + 1)) * W;
      const y = oy - (g / Math.max(0.01, m.maxP * 1.15)) * H;
      env += `${i === 0 ? "M" : "L"}${F(x, 1)} ${F(y, 1)} `;
    }
    graph = gridCanvas(
      `<line x1="${ox}" y1="${oy}" x2="${ox + W}" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       ${bars}
       <path d="${env}" fill="none" stroke="#E04F5F" stroke-width="2.6" stroke-linecap="round"/>
       ${svgLabel(ox + W, oy + 20, `k (0..${m.n})`, "end")}
       ${svgLabel(ox + 6, 30, "P(X=k) vs Normal", "start")}`,
      "Distribución binomial y aproximación normal",
    );
    controls =
      slider("mcN", "Número de ensayos \\(n\\)", m.n, 5, 50, 1) +
      slider("mcP", "Probabilidad de éxito \\(p\\)", m.p, 0.1, 0.9, 0.05);
    facts = statsRow([
      ["Media \\(\\mu=np\\)", F(m.mu, 2)],
      ["Desv. \\(\\sigma\\)", F(m.sigma, 2)],
      ["Asimetría", F(m.skew, 2)],
    ]);
    formula = T`X\sim\mathrm{Bin}(${m.n},\,${F(m.p, 2)}),\quad \mu=${F(m.mu, 1)},\;\sigma=${F(m.sigma, 2)}`;
    caption = "Las barras muestran la probabilidad binomial exacta; la curva roja es la aproximación normal con misma media y desviación.";
    coachCue = "Con p = 0.5 es simétrica; prueba p = 0.15 y sube n para ver cómo se suaviza la campana.";
  } else if (type === "pvthermo") {
    const ox = 64, oy = 232, W = 450, H = 190;
    const vMax = 10.5, pMax = Math.max(m.P1 * 1.15, 1800);
    const mapX = (vol) => ox + (vol / vMax) * W;
    const mapY = (pr) => oy - Math.min(H, (pr / pMax) * H);

    let isoPath = "";
    let isoArea = `M${F(mapX(m.V1), 1)} ${oy} `;
    for (let i = 0; i <= 40; i++) {
      const vol = m.V1 + (i / 40) * (m.V2 - m.V1);
      const pr = (m.nMol * m.R * m.T) / vol;
      isoPath += `${i === 0 ? "M" : "L"}${F(mapX(vol), 1)} ${F(mapY(pr), 1)} `;
      isoArea += `L${F(mapX(vol), 1)} ${F(mapY(pr), 1)} `;
    }
    isoArea += `L${F(mapX(m.V2), 1)} ${oy} Z`;

    const isobY = mapY(m.P1);
    graph = gridCanvas(
      `<line x1="${ox}" y1="${oy}" x2="${ox + W + 16}" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       <line x1="${ox}" y1="22" x2="${ox}" y2="${oy}" stroke="#475569" stroke-width="1.6"/>
       <rect x="${F(mapX(m.V1), 1)}" y="${F(isobY, 1)}" width="${F(mapX(m.V2) - mapX(m.V1), 1)}" height="${F(oy - isobY, 1)}" fill="#D97706" fill-opacity="0.14" stroke="#D97706" stroke-dasharray="5 4" stroke-width="1.5"/>
       <path d="${isoArea}" fill="#14B8A6" fill-opacity="0.28"/>
       <path d="${isoPath}" fill="none" stroke="#007A76" stroke-width="3"/>
       <circle cx="${F(mapX(m.V1), 1)}" cy="${F(mapY(m.P1), 1)}" r="5" fill="#007A76"/>
       <circle cx="${F(mapX(m.V2), 1)}" cy="${F(mapY(m.P2), 1)}" r="5" fill="#0284C7"/>
       ${svgLabel(ox + W + 12, oy + 20, "V (L)", "end")}
       ${svgLabel(ox + 8, 30, "P (kPa)", "start")}`,
      "Diagrama P-V comparando expansión isotérmica e isobárica",
    );
    controls =
      slider("pvT", "Temperatura \\(T\\)", m.T, 200, 600, 10, "K") +
      slider("pvV1", "Volumen inicial \\(V_1\\)", m.V1, 1.0, 4.0, 0.2, "L") +
      slider("pvV2", "Volumen final \\(V_2\\)", m.V2, 2.0, 10.0, 0.2, "L");
    facts = statsRow([
      ["\\(W\\) isotérmico", `${F(m.Wisoth, 0)}\\,\\mathrm{J}`],
      ["\\(W\\) isobárico", `${F(m.Wisob, 0)}\\,\\mathrm{J}`],
      ["Diferencia", `${F(m.diffW, 0)}\\,\\mathrm{J}`],
    ]);
    formula = T`W_{\text{iso}}=nRT\ln\!\left(\frac{${F(m.V2, 1)}}{${F(m.V1, 1)}}\right)=${F(m.Wisoth, 0)}\,\mathrm{J}`;
    caption = "El trabajo es el área bajo la trayectoria en el plano P-V: la expansión a presión constante (ámbar) siempre realiza más trabajo que la isotérmica (turquesa).";
    coachCue = "Aumenta T y observa cómo se eleva la isoterma y crece el trabajo útil.";
  }

  const coachStrip = opts.compact
    ? ""
    : `<div class="q01-coach-live">${q01Mascot({ mood: "experimenting", size: 36 })}<span>${esc(coachCue)}</span></div>`;

  return `<div class="visualization" data-simulation="${esc(type)}">${graph}<div class="viz-equation">${math(formula, true)}</div><div class="viz-controls">${controls}</div>${facts}${coachStrip}<p class="viz-caption">${rich(caption)}</p></div>`;
}
