// 4 nuevos laboratorios científicos interactivos V12 (total: 25 -> 29 laboratorios):
// vectors3d (producto cruz y área en R^3), odephase (oscilador amortiguado 2do orden),
// phtitration (curva de titulación ácido débil-base fuerte), normaldist (distribución gaussiana).
import { math, rich, svgMath } from "../rendering.js?v=14.0.0";

const T = String.raw;
const F = (x, d = 2) => Number(x).toFixed(d);
const clamp = (v, fallback, lo, hi) =>
  Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : fallback;

export const v12LabCatalog = [
  ["vectors3d", "Vectores y producto cruz en 3D", "Álgebra lineal"],
  ["odephase", "Oscilador amortiguado (EDO 2º orden)", "Ecuaciones diferenciales"],
  ["phtitration", "Curva de titulación ácido-base", "Química"],
  ["normaldist", "Distribución normal y probabilidad", "Probabilidad"],
];

// Abramowitz & Stegun 7.1.26 approximation for erf(x), max error < 1.5e-7
export function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function v12LabModel(type, v = {}) {
  if (type === "vectors3d") {
    const ax = clamp(v.v3ax, 2.0, -3, 3);
    const ay = clamp(v.v3ay, 0.5, -3, 3);
    const bx = clamp(v.v3bx, 0.5, -3, 3);
    const by = clamp(v.v3by, 2.0, -3, 3);
    const yawDeg = clamp(v.v3yaw, 35, -80, 80);
    const a = [ax, ay, 1.0];
    const b = [bx, by, 0.5];
    const cross = [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
    const area = Math.hypot(cross[0], cross[1], cross[2]);
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return { a, b, cross, area, dot, yawDeg };
  }
  if (type === "odephase") {
    const zeta = clamp(v.odeZeta, 0.35, 0.0, 2.0);
    const w0 = clamp(v.odeW0, 2.5, 0.8, 5.0);
    const evalY = (t) => {
      if (zeta < 0.995) {
        const wd = w0 * Math.sqrt(1 - zeta * zeta);
        return Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
      }
      if (Math.abs(zeta - 1.0) <= 0.005) {
        return (1 + w0 * t) * Math.exp(-w0 * t);
      }
      const s = Math.sqrt(zeta * zeta - 1);
      const r1 = -w0 * (zeta - s);
      const r2 = -w0 * (zeta + s);
      return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
    };
    const regime =
      zeta < 0.995
        ? "Subamortiguado"
        : Math.abs(zeta - 1.0) <= 0.005
          ? "Crítico"
          : "Sobreamortiguado";
    return { zeta, w0, regime, evalY, yAt2: evalY(2), yAt4: evalY(4) };
  }
  if (type === "phtitration") {
    const pKa = clamp(v.titPka, 4.76, 3.0, 7.0);
    const vb = clamp(v.titVb, 12.5, 0.0, 50.0);
    const Va = 25.0;
    const Ca = 0.1;
    const Cb = 0.1;
    const evalPh = (vol) => {
      if (vol <= 0.01) return 0.5 * (pKa - Math.log10(Ca));
      if (vol < Va - 0.01) return pKa + Math.log10(vol / (Va - vol));
      if (Math.abs(vol - Va) <= 0.01) {
        const cSalt = (Ca * Va) / (Va + vol);
        const pKb = 14 - pKa;
        return 14 - 0.5 * (pKb - Math.log10(cSalt));
      }
      const oh = (Cb * (vol - Va)) / (Va + vol);
      return Math.min(13.9, 14 + Math.log10(Math.max(1e-12, oh)));
    };
    const ph = evalPh(vb);
    const zone =
      vb < 0.5 ? "Inicial" : vb < 23.5 ? "Región amortiguadora" : vb <= 26.5 ? "Equivalencia" : "Exceso de base";
    return { pKa, vb, ph, eqPh: evalPh(Va), zone, evalPh };
  }
  if (type === "normaldist") {
    const z = clamp(v.normZ, 1.0, -3.0, 3.0);
    const mu = clamp(v.normMu, 0.0, -2.0, 2.0);
    const sigma = clamp(v.normSigma, 1.0, 0.5, 2.0);
    const cdf = normalCdf(z);
    const xVal = mu + z * sigma;
    return { z, mu, sigma, xVal, cdf, tail: 1 - cdf };
  }
  throw new Error(`Laboratorio V12 no disponible: ${type}`);
}

let v12Serial = 0;
const slider = (key, label, value, min, max, step, unit = "") =>
  `<label class="slider-label" for="v12-${key}-${v12Serial}"><span>${rich(label)}</span><output>${math(F(value) + (unit ? T`\,\mathrm{${unit}}` : ""))}</output></label><input id="v12-${key}-${v12Serial}" data-sim="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${label.replace(/\\[()]/g, "")}">`;

const statsRow = (items) =>
  `<div class="viz-stats">${items.map(([l, val]) => `<div><small>${rich(l)}</small><strong>${math(val)}</strong></div>`).join("")}</div>`;

const gridCanvas = (inside, label) =>
  `<svg class="math-graph" viewBox="0 0 560 280" role="img" aria-label="${label}"><defs><pattern id="v12g-${v12Serial}" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#007A76" stroke-opacity=".08"/></pattern></defs><rect width="560" height="280" fill="#ffffff"/><rect width="560" height="280" fill="url(#v12g-${v12Serial})"/>${inside}</svg>`;

export function v12LabRender(type, v = {}) {
  v12Serial++;
  const m = v12LabModel(type, v);
  let graph = "",
    controls = "",
    facts = "",
    formula = "",
    caption = "";

  if (type === "vectors3d") {
    const yaw = (m.yawDeg * Math.PI) / 180;
    const proj = ([x, y, z]) => [
      280 + (x * Math.cos(yaw) - y * Math.sin(yaw)) * 42,
      195 - z * 42 + (x * Math.sin(yaw) + y * Math.cos(yaw)) * 18,
    ];
    const O = proj([0, 0, 0]);
    const A = proj(m.a);
    const B = proj(m.b);
    const AB = proj([m.a[0] + m.b[0], m.a[1] + m.b[1], m.a[2] + m.b[2]]);
    const C = proj([m.cross[0] * 0.45, m.cross[1] * 0.45, m.cross[2] * 0.45]);
    const axX = proj([3.4, 0, 0]), axY = proj([0, 3.4, 0]), axZ = proj([0, 0, 2.8]);
    graph = gridCanvas(
      `<path d="M${O[0]} ${O[1]}L${axX[0]} ${axX[1]}M${O[0]} ${O[1]}L${axY[0]} ${axY[1]}M${O[0]} ${O[1]}L${axZ[0]} ${axZ[1]}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4"/>
       <polygon points="${O[0]},${O[1]} ${A[0]},${A[1]} ${AB[0]},${AB[1]} ${B[0]},${B[1]}" fill="#14B8A6" fill-opacity="0.16" stroke="#007A76" stroke-width="1.2"/>
       <path d="M${O[0]} ${O[1]}L${A[0]} ${A[1]}" stroke="#0284C7" stroke-width="3.2" stroke-linecap="round"/>
       <path d="M${O[0]} ${O[1]}L${B[0]} ${B[1]}" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/>
       <path d="M${O[0]} ${O[1]}L${C[0]} ${C[1]}" stroke="#E04F5F" stroke-width="3" stroke-linecap="round"/>
       <circle cx="${A[0]}" cy="${A[1]}" r="4.5" fill="#0284C7"/>
       <circle cx="${B[0]}" cy="${B[1]}" r="4.5" fill="#D97706"/>
       <circle cx="${C[0]}" cy="${C[1]}" r="4.5" fill="#E04F5F"/>
       ${svgMath("\\mathbf{a}", A[0] + 6, A[1] - 18, 30)}
       ${svgMath("\\mathbf{b}", B[0] + 6, B[1] - 18, 30)}
       ${svgMath("\\mathbf{a}\\times\\mathbf{b}", C[0] + 6, C[1] - 20, 80)}`,
      `Vectores 3D a=(${F(m.a[0])},${F(m.a[1])},1), b=(${F(m.b[0])},${F(m.b[1])},0.5), área ${F(m.area)}`,
    );
    controls =
      slider("v3ax", T`Componente \(a_x\)`, m.a[0], -3, 3, 0.25) +
      slider("v3by", T`Componente \(b_y\)`, m.b[1], -3, 3, 0.25) +
      slider("v3yaw", T`Ángulo de vista \(\theta\)`, m.yawDeg, -80, 80, 2, "deg");
    facts = statsRow([
      [T`\(|\mathbf{a}\times\mathbf{b}|\)`, F(m.area)],
      [T`\(\mathbf{a}\cdot\mathbf{b}\)`, F(m.dot)],
      ["Giro", F(m.yawDeg, 0) + T`^\circ`],
    ]);
    formula = T`\mathbf{a}\times\mathbf{b}=(${F(m.cross[0])},\,${F(m.cross[1])},\,${F(m.cross[2])})`;
    caption = "El paralelogramo verde tiene área igual a la norma del producto cruz. El vector coral es perpendicular a ambos.";
  }

  if (type === "odephase") {
    const X = (t) => 52 + (t / 6) * 485;
    const Y = (y) => 145 - y * 82;
    let path = "";
    for (let t = 0; t <= 6.001; t += 0.04) {
      path += (path ? "L" : "M") + F(X(t), 2) + "," + F(Y(m.evalY(t)), 2);
    }
    const envTop = [];
    let envPath = "";
    if (m.zeta > 0 && m.zeta < 1) {
      for (let t = 0; t <= 6.001; t += 0.08) {
        const e = Math.exp(-m.zeta * m.w0 * t);
        envPath += (envPath ? "L" : "M") + F(X(t), 2) + "," + F(Y(e), 2);
      }
      envTop.push(`<path d="${envPath}" fill="none" stroke="#D97706" stroke-width="1.3" stroke-dasharray="5 5"/>`);
    }
    graph = gridCanvas(
      `<path d="M52 145H540M52 24V256" stroke="#94a3b8" stroke-width="1.4" fill="none"/>
       ${envTop.join("")}
       <path d="${path}" fill="none" stroke="#007A76" stroke-width="2.8" stroke-linecap="round"/>
       ${svgMath("y(t)", 60, 18, 50)}${svgMath("t", 522, 150, 25)}`,
      `Oscilador amortiguado zeta=${F(m.zeta)}, omega0=${F(m.w0)}, régimen ${m.regime}`,
    );
    controls =
      slider("odeZeta", T`Razón de amortiguamiento \(\zeta\)`, m.zeta, 0, 2, 0.05) +
      slider("odeW0", T`Frecuencia natural \(\omega_0\)`, m.w0, 0.8, 5, 0.1, "rad/s");
    facts = statsRow([
      ["Régimen", T`\text{${m.regime}}`],
      [T`\(y(2)\)`, F(m.yAt2, 3)],
      [T`\(y(4)\)`, F(m.yAt4, 3)],
    ]);
    formula = T`y\prime\prime + ${F(2 * m.zeta * m.w0)}y\prime + ${F(m.w0 * m.w0)}y = 0`;
    caption = T`Con \(\zeta<1\) oscila; en \(\zeta=1\) regresa más rápido sin oscilar; con \(\zeta>1\) se amortigua sin sobrepasar el equilibrio.`;
  }

  if (type === "phtitration") {
    const X = (vol) => 55 + (vol / 50) * 475;
    const Y = (ph) => 248 - ((ph - 1) / 13) * 218;
    let path = "";
    for (let vol = 0; vol <= 50.001; vol += 0.5) {
      path += (path ? "L" : "M") + F(X(vol), 2) + "," + F(Y(m.evalPh(vol)), 2);
    }
    graph = gridCanvas(
      `<path d="M55 248H532M55 24V248" stroke="#94a3b8" stroke-width="1.4" fill="none"/>
       <path d="M${X(25)} 24V248" stroke="#E04F5F" stroke-width="1.3" stroke-dasharray="5 5"/>
       <path d="${path}" fill="none" stroke="#0284C7" stroke-width="2.8" stroke-linecap="round"/>
       <circle cx="${X(12.5)}" cy="${Y(m.pKa)}" r="4.5" fill="#D97706"/>
       <circle cx="${X(25)}" cy="${Y(m.eqPh)}" r="5" fill="#E04F5F"/>
       <circle cx="${X(m.vb)}" cy="${Y(m.ph)}" r="6" fill="#007A76" stroke="#ffffff" stroke-width="2"/>
       ${svgMath("\\mathrm{pH}", 14, 24, 42)}${svgMath("V_b\\,(\\mathrm{mL})", 445, 246, 95)}`,
      `Curva de titulación pKa=${F(m.pKa)}, volumen añadido=${F(m.vb)} mL, pH=${F(m.ph)}`,
    );
    controls =
      slider("titVb", T`Base añadida \(V_b\)`, m.vb, 0, 50, 0.5, "mL") +
      slider("titPka", T`Constante \(\mathrm{p}K_a\)`, m.pKa, 3.0, 7.0, 0.1);
    facts = statsRow([
      [T`\(\mathrm{pH}\)`, F(m.ph)],
      [T`\(\mathrm{pH}_{eq}\)`, F(m.eqPh)],
      ["Zona", T`\text{${m.zone === "Región amortiguadora" ? "Buffer" : m.zone}}`],
    ]);
    formula = T`\mathrm{pH}=\mathrm{p}K_a+\log_{10}\!\left(\frac{V_b}{25-V_b}\right)\quad (0<V_b<25)`;
    caption = T`En la semiequivalencia (\(12.5\,\mathrm{mL}\)) el pH coincide exactamente con \(\mathrm{p}K_a\). En el punto de equivalencia (\(25\,\mathrm{mL}\)) el pH es básico por hidrólisis.`;
  }

  if (type === "normaldist") {
    const X = (z) => 55 + ((z + 3.5) / 7) * 450;
    const Y = (phi) => 242 - phi * 490;
    const pdf = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
    let curvePath = "";
    let shadePath = `M${F(X(-3.5), 2)},242`;
    for (let z = -3.5; z <= 3.501; z += 0.05) {
      const px = F(X(z), 2);
      const py = F(Y(pdf(z)), 2);
      curvePath += (curvePath ? "L" : "M") + px + "," + py;
      if (z <= m.z) shadePath += `L${px},${py}`;
    }
    shadePath += `L${F(X(m.z), 2)},242Z`;
    graph = gridCanvas(
      `<path d="${shadePath}" fill="#14B8A6" fill-opacity="0.28"/>
       <path d="M55 242H505" stroke="#94a3b8" stroke-width="1.4" fill="none"/>
       <path d="${curvePath}" fill="none" stroke="#007A76" stroke-width="2.8" stroke-linecap="round"/>
       <path d="M${F(X(m.z), 2)} ${F(Y(pdf(m.z)), 2)}V242" stroke="#0284C7" stroke-width="2"/>
       ${svgMath("z", 506, 238, 25)}${svgMath("\\Phi(z)="+F(m.cdf,4), 70, 22, 160)}`,
      `Distribución normal z=${F(m.z)}, probabilidad acumulada ${F(m.cdf, 4)}`,
    );
    controls =
      slider("normZ", T`Puntaje estándar \(z\)`, m.z, -3, 3, 0.05) +
      slider("normMu", T`Media \(\mu\)`, m.mu, -2, 2, 0.25) +
      slider("normSigma", T`Desviación \(\sigma\)`, m.sigma, 0.5, 2, 0.1);
    facts = statsRow([
      [T`\(P(Z\le z)\)`, F(m.cdf * 100, 2) + T`\%`],
      [T`\(P(Z>z)\)`, F(m.tail * 100, 2) + T`\%`],
      [T`\(x=\mu+z\sigma\)`, F(m.xVal, 2)],
    ]);
    formula = T`z=\frac{x-${F(m.mu)}}{${F(m.sigma)}}=${F(m.z)},\qquad \Phi(z)=${F(m.cdf, 4)}`;
    caption = T`El área sombreada bajo la campana de Gauss representa la probabilidad acumulada hasta \(z\). En \(z=1.96\) acumula \(97.5\%\).`;
  }

  return `<div class="visualization" data-simulation="${type}">${graph}<div class="viz-equation">${math(formula, true)}</div>${controls}${facts}<p class="viz-caption">${rich(caption)}</p></div>`;
}
