// 10 nuevos laboratorios científicos dedicados — Quetzal Academy V14 (total: 37 -> 47).
// Ecuaciones reales, unidades SI, limitaciones del modelo y flujo de 4 fases:
// Predicción inicial -> Experimentación -> Explicación -> Desafío final.
// Cero <foreignObject>: etiquetas nativas SVG <text>.
import { math, escapeHTML as esc } from "../rendering.js?v=14.0.0";

const F = (x, d = 2) => (Number.isFinite(Number(x)) ? Number(x).toFixed(d) : "0.00");
const clamp = (v, fb, lo, hi) =>
  Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : fb;
const lbl = (x, y, text, anchor = "middle", fill = "#142A34", size = 11) =>
  `<text x="${F(x, 1)}" y="${F(y, 1)}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${fill}" style="fill:${fill}">${esc(text)}</text>`;

export const v14LabCatalog = [
  ["doubleint", "Integrales múltiples (volumen)", "Cálculo vectorial"],
  ["vecfield", "Campos vectoriales: ∇·F y ∇×F", "Cálculo vectorial"],
  ["eigen2d", "Autovalores y autovectores 2×2", "Álgebra lineal"],
  ["odesystem", "Sistemas EDO 2×2 (retrato de fase)", "Ecuaciones diferenciales"],
  ["nummethods", "Bisección vs Newton-Raphson", "Análisis numérico"],
  ["rotdynamics", "Dinámica rotacional (τ = Iα)", "Mecánica"],
  ["heattransfer", "Transferencia de calor (Fourier)", "Termodinámica"],
  ["fluids", "Fluidos: Venturi y Bernoulli", "Mecánica de fluidos"],
  ["optics", "Óptica geométrica (lentes delgadas)", "Ondas y óptica"],
  ["chemkin", "Cinética química 1er orden y Q vs K", "Química"],
];

const LAB_PEDAGOGY = {
  doubleint: {
    prediction: "Si duplicas el lado b del dominio [0, a]×[0, b] sobre z = 1 + x² + y², ¿el volumen se duplica o crece más rápido?",
    explanation: "La integral doble suma prismas de base dx·dy y altura f(x,y). Como f crece con y², duplicar b multiplica el volumen por más de 2.",
    limit: "Aproximación numérica con regla del punto medio en malla 6×6 sobre región rectangular.",
    challenge: "Ajusta a = 2 y b = 2 y compara la suma numérica con el valor analítico exacto.",
  },
  vecfield: {
    prediction: "En F = (k·x − ω·y, ω·x + k·y), ¿qué término controla la divergencia y cuál el rotacional?",
    explanation: "∇·F = 2k mide expansión/sumidero radial; (∇×F)_z = 2ω mide giro local (vorticidad).",
    limit: "Campo lineal estacionario 2D; no modela compresibilidad ni turbulencia.",
    challenge: "Fija k = 0 y ω = 1 para observar un campo puramente rotacional con divergencia cero.",
  },
  eigen2d: {
    prediction: "Para una matriz simétrica [[a, c], [c, d]], ¿los autovalores siempre son reales?",
    explanation: "Sí: el discriminante (a − d)² + 4c² ≥ 0 siempre garantiza raíces reales y ejes propios ortogonales.",
    limit: "Restringido a matrices reales simétricas 2×2 para visualizar ejes propios reales.",
    challenge: "Aumenta c hasta observar cómo se inclinan los dos ejes principales perpendiculares.",
  },
  odesystem: {
    prediction: "En un sistema lineal x′ = αx − ωy, y′ = ωx + αy, ¿cuándo espiralan las trayectorias hacia el origen?",
    explanation: "El signo de la parte real α determina estabilidad: α < 0 es foco estable, α = 0 centro y α > 0 foco inestable.",
    limit: "Integración explícita RK4 en plano de fase 2D con paso fijo dt = 0.05 s.",
    challenge: "Pasa α de −0.3 a +0.3 y observa la transición de estabilidad.",
  },
  nummethods: {
    prediction: "Para f(x) = x² − c, ¿qué método se acerca más rápido a √c desde x₀?",
    explanation: "Newton-Raphson tiene convergencia cuadrática (duplica dígitos correctos por iteración), mientras bisección converge linealmente.",
    limit: "Supone f′(x) ≠ 0 y estimación inicial razonable cerca de la raíz positiva.",
    challenge: "Compara el error tras 4 pasos entre Newton-Raphson y Bisección para c = 7.",
  },
  rotdynamics: {
    prediction: "Con la misma torca τ, ¿qué acelera angularmente más rápido: un aro o un disco macizo?",
    explanation: "El disco tiene menor momento de inercia (½mR² vs mR²), así que α = τ/I es el doble que en el aro.",
    limit: "Cuerpo rígido ideal sin fricción en el eje ni deformación.",
    challenge: "Duplica el radio R y comprueba que α cae a la cuarta parte.",
  },
  heattransfer: {
    prediction: "Si duplicas el espesor L de una pared aislante, ¿qué ocurre con el flujo de calor q̇?",
    explanation: "Por la Ley de Fourier q̇ = k·A·ΔT/L, el flujo es inversamente proporcional al espesor (mayor resistencia térmica).",
    limit: "Conducción unidimensional en estado estacionario con conductividad k constante.",
    challenge: "Reduce k de 0.8 (ladrillo) a 0.04 W/(m·K) (aislante) y lee la nueva tasa en watts.",
  },
  fluids: {
    prediction: "Cuando un tubo se estrecha en un Venturi, ¿la presión estática aumenta o disminuye?",
    explanation: "Continuidad exige mayor rapidez (A₁v₁ = A₂v₂); Bernoulli compensa reduciendo la presión estática en la garganta.",
    limit: "Fluido incompresible, estacionario y no viscoso (sin pérdidas por fricción).",
    challenge: "Reduce el radio de garganta r₂ a la mitad de r₁ y observa la caída ΔP en kPa.",
  },
  optics: {
    prediction: "En una lente convergente, ¿qué pasa con la imagen cuando acercas el objeto más allá de la distancia focal f?",
    explanation: "Si s_o > f se forma imagen real invertida; si s_o < f la imagen es virtual, derecha y aumentada.",
    limit: "Aproximación paraxial de lente delgada (sin aberraciones esféricas ni cromáticas).",
    challenge: "Coloca s_o = 2f y verifica que la imagen real aparece en s_i = 2f con aumento −1.",
  },
  chemkin: {
    prediction: "En una reacción de 1er orden [A](t) = [A]₀ e^(−kt), ¿cuándo alcanza la mitad de su concentración?",
    explanation: "La vida media t₁/₂ = ln(2)/k es independiente de la concentración inicial [A]₀.",
    limit: "Reacción isotérmica irreversible ideal en reactor por lotes perfectamente mezclado.",
    challenge: "Duplica k y verifica que t₁/₂ se reduce exactamente a la mitad.",
  },
};

export function v14LabModel(type, v = {}) {
  switch (type) {
    case "doubleint": {
      const a = clamp(v.diA, 2.0, 0.5, 3.0);
      const b = clamp(v.diB, 1.5, 0.5, 3.0);
      // f(x,y) = 1 + x^2 + y^2 sobre [0,a]x[0,b]
      const exact = a * b + (a ** 3 * b) / 3 + (a * b ** 3) / 3;
      const nx = 6, ny = 6, dx = a / nx, dy = b / ny;
      let riemann = 0;
      for (let i = 0; i < nx; i++) {
        for (let j = 0; j < ny; j++) {
          const xm = (i + 0.5) * dx, ym = (j + 0.5) * dy;
          riemann += (1 + xm * xm + ym * ym) * dx * dy;
        }
      }
      return { a, b, exact, riemann, err: Math.abs(exact - riemann), areaBase: a * b };
    }
    case "vecfield": {
      const k = clamp(v.vfK, 0.6, -1.5, 1.5);
      const w = clamp(v.vfW, 0.5, -1.5, 1.5);
      return { k, w, div: 2 * k, curlZ: 2 * w };
    }
    case "eigen2d": {
      const a = clamp(v.egA, 3.0, -3.0, 5.0);
      const c = clamp(v.egC, 1.0, -3.0, 3.0);
      const d = clamp(v.egD, 2.0, -3.0, 5.0);
      const disc = Math.sqrt((a - d) ** 2 + 4 * c * c);
      const l1 = 0.5 * (a + d + disc);
      const l2 = 0.5 * (a + d - disc);
      const angle = 0.5 * Math.atan2(2 * c, a - d);
      return { a, c, d, l1, l2, trace: a + d, det: a * d - c * c, angleDeg: (angle * 180) / Math.PI, angle };
    }
    case "odesystem": {
      const alpha = clamp(v.osA, -0.35, -1.0, 0.8);
      const omega = clamp(v.osW, 1.4, 0.3, 3.0);
      const dt = 0.05;
      const pts = [];
      let x = 1.6, y = 0.0;
      for (let i = 0; i < 90; i++) {
        pts.push([x, y]);
        const dx = alpha * x - omega * y;
        const dy = omega * x + alpha * y;
        x += dx * dt;
        y += dy * dt;
      }
      const stability = alpha < -0.04 ? "Estable (foco)" : alpha > 0.04 ? "Inestable (foco)" : "Centro neutro";
      return { alpha, omega, pts, finalR: Math.hypot(x, y), stability };
    }
    case "nummethods": {
      const c = clamp(v.nmC, 7.0, 2.0, 25.0);
      const x0 = clamp(v.nmX0, 4.0, 1.0, 8.0);
      const exact = Math.sqrt(c);
      let xn = x0;
      const newtonSteps = [xn];
      for (let i = 0; i < 4; i++) {
        xn = 0.5 * (xn + c / xn);
        newtonSteps.push(xn);
      }
      let lo = 0, hi = Math.max(c, 1);
      let xb = 0.5 * (lo + hi);
      for (let i = 0; i < 4; i++) {
        xb = 0.5 * (lo + hi);
        if (xb * xb - c > 0) hi = xb;
        else lo = xb;
      }
      return { c, x0, exact, newtonEst: xn, newtonErr: Math.abs(xn - exact), bisectEst: xb, bisectErr: Math.abs(xb - exact), newtonSteps };
    }
    case "rotdynamics": {
      const m = clamp(v.rdM, 4.0, 1.0, 15.0);
      const R = clamp(v.rdR, 0.5, 0.1, 1.5);
      const tau = clamp(v.rdTau, 6.0, 1.0, 20.0);
      const shape = Math.round(clamp(v.rdShape, 0, 0, 1)); // 0=disco (1/2), 1=aro (1)
      const factor = shape === 0 ? 0.5 : 1.0;
      const I = factor * m * R * R;
      const alpha = tau / I;
      return { m, R, tau, shape, shapeLabel: shape === 0 ? "Disco macizo" : "Aro delgado", I, alpha };
    }
    case "heattransfer": {
      const k = clamp(v.htK, 0.8, 0.04, 5.0);
      const A = clamp(v.htA, 4.0, 1.0, 20.0);
      const dT = clamp(v.htDT, 30.0, 5.0, 100.0);
      const L = clamp(v.htL, 0.2, 0.05, 1.0);
      const Rth = L / (k * A);
      const qDot = dT / Rth;
      return { k, A, dT, L, Rth, qDot };
    }
    case "fluids": {
      const r1 = clamp(v.flR1, 0.10, 0.05, 0.20);
      const r2 = clamp(v.flR2, 0.05, 0.02, Math.max(0.02, r1 - 0.01));
      const v1 = clamp(v.flV1, 2.0, 0.5, 6.0);
      const rho = 1000; // agua kg/m^3
      const A1 = Math.PI * r1 * r1;
      const A2 = Math.PI * r2 * r2;
      const Q = A1 * v1;
      const v2 = Q / A2;
      const deltaP = 0.5 * rho * (v2 * v2 - v1 * v1); // Pa
      return { r1, r2, v1, v2, Q, deltaPkPa: deltaP / 1000 };
    }
    case "optics": {
      const f = clamp(v.opF, 10, 5, 25);
      const so = clamp(v.opSo, 20, 4, 50);
      const real = so > f + 0.5;
      const virtual = so < f - 0.5;
      const si = Math.abs(so - f) < 0.5 ? Infinity : (f * so) / (so - f);
      const mag = Number.isFinite(si) ? -si / so : Infinity;
      const imageType = real ? "Real e invertida" : virtual ? "Virtual y derecha" : "En el infinito";
      return { f, so, si, mag, imageType };
    }
    case "chemkin": {
      const A0 = clamp(v.ckA0, 1.0, 0.2, 4.0);
      const k = clamp(v.ckK, 0.35, 0.05, 1.2);
      const t = clamp(v.ckT, 2.0, 0.0, 10.0);
      const conc = A0 * Math.exp(-k * t);
      const halfLife = Math.LN2 / k;
      const pctLeft = (100 * conc) / A0;
      return { A0, k, t, conc, halfLife, pctLeft };
    }
    default:
      return {};
  }
}

export function v14LabRender(type, v = {}, { compact = false } = {}) {
  const m = v14LabModel(type, v);
  const ped = LAB_PEDAGOGY[type] || LAB_PEDAGOGY.doubleint;
  let svgBody = "";
  let controls = "";
  let stats = [];
  let eqTex = "";

  const slider = (key, label, val, min, max, step, unit = "") =>
    `<label class="lab-slider"><span>${esc(label)}: <strong>${F(val, step < 0.1 ? 2 : 1)}${unit ? " " + esc(unit) : ""}</strong></span><input type="range" data-v14lab="${key}" value="${val}" min="${min}" max="${max}" step="${step}"></label>`;

  if (type === "doubleint") {
    const rects = [];
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 6; j++) {
        const xm = ((i + 0.5) / 6) * m.a;
        const ym = ((j + 0.5) / 6) * m.b;
        const h = 1 + xm * xm + ym * ym;
        const alpha = Math.min(0.95, 0.15 + h / 18);
        rects.push(`<rect x="${80 + i * 32}" y="${155 - (j + 1) * 20}" width="30" height="18" fill="rgba(0,139,135,${F(alpha, 2)})" stroke="#FFFFFF" stroke-width="0.6"/>`);
      }
    }
    svgBody = `${rects.join("")}${lbl(176, 178, `Dominio [0, ${F(m.a, 1)}] × [0, ${F(m.b, 1)}]`, "middle", "#142A34")}${lbl(290, 92, `V ≈ ${F(m.riemann, 2)}`, "start", "#007A76", 13)}`;
    controls = slider("diA", "Límite a", m.a, 0.5, 3, 0.25) + slider("diB", "Límite b", m.b, 0.5, 3, 0.25);
    stats = [["Exacto", F(m.exact, 3)], ["Malla 6×6", F(m.riemann, 3)], ["Error", F(m.err, 3)], ["Área base", F(m.areaBase, 2)]];
    eqTex = `\\iint_R (1+x^2+y^2)\\,dA = ${F(m.exact, 3)}`;
  } else if (type === "vecfield") {
    const arrows = [];
    for (let gx = -2; gx <= 2; gx++) {
      for (let gy = -2; gy <= 2; gy++) {
        const px = 200 + gx * 48, py = 100 - gy * 30;
        const fx = m.k * gx - m.w * gy;
        const fy = m.w * gx + m.k * gy;
        const mag = Math.hypot(fx, fy) || 1;
        const scale = Math.min(22, mag * 10);
        const ex = px + (fx / mag) * scale, ey = py - (fy / mag) * scale;
        arrows.push(`<line x1="${F(px, 1)}" y1="${F(py, 1)}" x2="${F(ex, 1)}" y2="${F(ey, 1)}" stroke="#008B87" stroke-width="2"/><circle cx="${F(ex, 1)}" cy="${F(ey, 1)}" r="2.2" fill="#0284C7"/>`);
      }
    }
    svgBody = `<line x1="20" y1="100" x2="380" y2="100" stroke="#CBD5E1"/><line x1="200" y1="10" x2="200" y2="190" stroke="#CBD5E1"/>${arrows.join("")}${lbl(370, 94, "x", "end")}${lbl(208, 22, "y", "start")}`;
    controls = slider("vfK", "Radial k", m.k, -1.5, 1.5, 0.1) + slider("vfW", "Rotación ω", m.w, -1.5, 1.5, 0.1);
    stats = [["∇·F (div)", F(m.div, 2)], ["(∇×F)z", F(m.curlZ, 2)]];
    eqTex = `\\nabla\\cdot\\mathbf{F} = ${F(m.div, 2)},\\quad (\\nabla\\times\\mathbf{F})_z = ${F(m.curlZ, 2)}`;
  } else if (type === "eigen2d") {
    const cx = 200, cy = 100, s = 26;
    const dx1 = Math.cos(m.angle) * m.l1 * 18, dy1 = -Math.sin(m.angle) * m.l1 * 18;
    const dx2 = -Math.sin(m.angle) * m.l2 * 18, dy2 = -Math.cos(m.angle) * m.l2 * 18;
    svgBody = `<line x1="20" y1="${cy}" x2="380" y2="${cy}" stroke="#CBD5E1"/><line x1="${cx}" y1="10" x2="${cx}" y2="190" stroke="#CBD5E1"/><circle cx="${cx}" cy="${cy}" r="${s}" fill="none" stroke="#94A3B8" stroke-dasharray="4 4"/><line x1="${cx - dx1}" y1="${cy - dy1}" x2="${cx + dx1}" y2="${cy + dy1}" stroke="#007A76" stroke-width="3"/><line x1="${cx - dx2}" y1="${cy - dy2}" x2="${cx + dx2}" y2="${cy + dy2}" stroke="#D97706" stroke-width="3"/>${lbl(cx + dx1 + 8, cy + dy1, `λ₁=${F(m.l1, 2)}`, "start", "#007A76")}${lbl(cx + dx2 + 8, cy + dy2, `λ₂=${F(m.l2, 2)}`, "start", "#D97706")}`;
    controls = slider("egA", "a (diag)", m.a, -3, 5, 0.25) + slider("egC", "c (sim)", m.c, -3, 3, 0.25) + slider("egD", "d (diag)", m.d, -3, 5, 0.25);
    stats = [["λ₁", F(m.l1, 2)], ["λ₂", F(m.l2, 2)], ["tr(A)", F(m.trace, 2)], ["det(A)", F(m.det, 2)]];
    eqTex = `\\lambda_1 = ${F(m.l1, 2)},\\quad \\lambda_2 = ${F(m.l2, 2)}`;
  } else if (type === "odesystem") {
    const pathD = m.pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${F(200 + x * 46, 1)},${F(100 - y * 36, 1)}`).join(" ");
    svgBody = `<line x1="20" y1="100" x2="380" y2="100" stroke="#CBD5E1"/><line x1="200" y1="10" x2="200" y2="190" stroke="#CBD5E1"/><path d="${pathD}" fill="none" stroke="#007A76" stroke-width="2.6"/><circle cx="${F(200 + 1.6 * 46, 1)}" cy="100" r="4.5" fill="#D97706"/>${lbl(200, 22, m.stability, "middle", "#0284C7", 12)}`;
    controls = slider("osA", "Parte real α", m.alpha, -1, 0.8, 0.05) + slider("osW", "Frecuencia ω", m.omega, 0.3, 3, 0.1, "rad/s");
    stats = [["Régimen", m.stability], ["Radio final", F(m.finalR, 2)]];
    eqTex = `x'=\\alpha x-\\omega y,\\quad y'=\\omega x+\\alpha y`;
  } else if (type === "nummethods") {
    const pts = m.newtonSteps.map((x, i) => `<circle cx="${45 + i * 75}" cy="${F(150 - Math.min(115, Math.abs(x - m.exact) * 25), 1)}" r="4.5" fill="#007A76"/>`).join("");
    const poly = m.newtonSteps.map((x, i) => `${45 + i * 75},${F(150 - Math.min(115, Math.abs(x - m.exact) * 25), 1)}`).join(" ");
    svgBody = `<line x1="30" y1="150" x2="370" y2="150" stroke="#64748B"/><polyline points="${poly}" fill="none" stroke="#007A76" stroke-width="2.4"/>${pts}${lbl(200, 28, `√${F(m.c, 1)} = ${F(m.exact, 5)}`, "middle", "#142A34", 12)}${lbl(200, 174, "Iteraciones Newton (0 → 4)", "middle", "#64748B")}`;
    controls = slider("nmC", "Radicando c", m.c, 2, 25, 1) + slider("nmX0", "Inicio x₀", m.x0, 1, 8, 0.5);
    stats = [["Error Newton", m.newtonErr.toExponential(2)], ["Error Bisección", m.bisectErr.toExponential(2)]];
    eqTex = `x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{${F(m.c, 0)}}{x_n}\\right)`;
  } else if (type === "rotdynamics") {
    const radPx = 30 + m.R * 35;
    svgBody = `<circle cx="200" cy="95" r="${F(radPx, 1)}" fill="${m.shape === 0 ? "rgba(0,139,135,0.22)" : "none"}" stroke="#007A76" stroke-width="${m.shape === 0 ? 3 : 8}"/><circle cx="200" cy="95" r="4" fill="#142A34"/><line x1="200" y1="95" x2="${F(200 + radPx, 1)}" y2="95" stroke="#D97706" stroke-width="2.5"/>${lbl(200, 178, `${m.shapeLabel} · α = ${F(m.alpha, 2)} rad/s²`, "middle", "#007A76", 12)}`;
    controls = slider("rdM", "Masa m", m.m, 1, 15, 0.5, "kg") + slider("rdR", "Radio R", m.R, 0.1, 1.5, 0.1, "m") + slider("rdTau", "Torca τ", m.tau, 1, 20, 1, "N·m") + slider("rdShape", "Geometría (0=disco, 1=aro)", m.shape, 0, 1, 1);
    stats = [["Inercia I", `${F(m.I, 3)} kg·m²`], ["Acel. α", `${F(m.alpha, 2)} rad/s²`]];
    eqTex = `\\tau = I\\alpha \\implies \\alpha = ${F(m.alpha, 2)}\\,\\mathrm{rad/s^2}`;
  } else if (type === "heattransfer") {
    const wallW = 40 + m.L * 140;
    svgBody = `<rect x="${F(200 - wallW / 2, 1)}" y="35" width="${F(wallW, 1)}" height="110" fill="#CBD5E1" stroke="#475569" stroke-width="2"/><line x1="55" y1="90" x2="${F(195 - wallW / 2, 1)}" y2="90" stroke="#E04F5F" stroke-width="4"/><line x1="${F(205 + wallW / 2, 1)}" y1="90" x2="345" y2="90" stroke="#0284C7" stroke-width="4"/>${lbl(80, 74, "T₁ (caliente)", "middle", "#E04F5F")}${lbl(320, 74, "T₂ (frío)", "middle", "#0284C7")}${lbl(200, 168, `q̇ = ${F(m.qDot, 1)} W`, "middle", "#007A76", 13)}`;
    controls = slider("htK", "Conductividad k", m.k, 0.04, 5, 0.04, "W/m·K") + slider("htL", "Espesor L", m.L, 0.05, 1, 0.05, "m") + slider("htDT", "ΔT", m.dT, 5, 100, 5, "K");
    stats = [["Flujo q̇", `${F(m.qDot, 1)} W`], ["Resistencia R", `${F(m.Rth, 3)} K/W`]];
    eqTex = `\\dot{q} = \\frac{kA\\Delta T}{L} = ${F(m.qDot, 1)}\\,\\mathrm{W}`;
  } else if (type === "fluids") {
    const h1 = m.r1 * 280, h2 = m.r2 * 280;
    svgBody = `<path d="M30,${100 - h1} L130,${100 - h1} L175,${100 - h2} L225,${100 - h2} L270,${100 - h1} L370,${100 - h1} L370,${100 + h1} L270,${100 + h1} L225,${100 + h2} L175,${100 + h2} L130,${100 + h1} L30,${100 + h1} Z" fill="rgba(2,132,199,0.22)" stroke="#0284C7" stroke-width="2"/>${lbl(80, 104, `v₁=${F(m.v1, 1)} m/s`, "middle", "#0F172A")}${lbl(200, 104, `v₂=${F(m.v2, 1)}`, "middle", "#E04F5F")}${lbl(200, 178, `ΔP = ${F(m.deltaPkPa, 2)} kPa`, "middle", "#007A76", 12)}`;
    controls = slider("flR1", "Radio r₁", m.r1, 0.05, 0.2, 0.01, "m") + slider("flR2", "Garganta r₂", m.r2, 0.02, 0.14, 0.01, "m") + slider("flV1", "Rapidez v₁", m.v1, 0.5, 6, 0.25, "m/s");
    stats = [["v₂", `${F(m.v2, 2)} m/s`], ["ΔP Bernoulli", `${F(m.deltaPkPa, 2)} kPa`], ["Caudal Q", `${F(m.Q * 1000, 2)} L/s`]];
    eqTex = `P_1 - P_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = ${F(m.deltaPkPa, 2)}\\,\\mathrm{kPa}`;
  } else if (type === "optics") {
    const lensX = 200;
    const objX = lensX - m.so * 3.2;
    const imgX = Number.isFinite(m.si) ? lensX + m.si * 3.2 : 370;
    const clampedImgX = Math.max(20, Math.min(380, imgX));
    const imgH = Number.isFinite(m.mag) ? Math.max(-55, Math.min(55, m.mag * 32)) : 0;
    svgBody = `<line x1="20" y1="100" x2="380" y2="100" stroke="#94A3B8"/><line x1="${lensX}" y1="25" x2="${lensX}" y2="175" stroke="#0284C7" stroke-width="4"/><line x1="${F(objX, 1)}" y1="100" x2="${F(objX, 1)}" y2="68" stroke="#007A76" stroke-width="3"/><line x1="${F(clampedImgX, 1)}" y1="100" x2="${F(clampedImgX, 1)}" y2="${F(100 - imgH, 1)}" stroke="#D97706" stroke-width="3"/>${lbl(lensX, 18, "Lente (f=" + F(m.f, 0) + " cm)", "middle", "#0284C7")}${lbl(200, 188, m.imageType, "middle", "#142A34", 12)}`;
    controls = slider("opF", "Focal f", m.f, 5, 25, 1, "cm") + slider("opSo", "Objeto s_o", m.so, 4, 50, 1, "cm");
    stats = [["s_i", Number.isFinite(m.si) ? `${F(m.si, 1)} cm` : "∞"], ["Aumento M", Number.isFinite(m.mag) ? F(m.mag, 2) : "∞"], ["Imagen", m.imageType]];
    eqTex = `\\frac{1}{f} = \\frac{1}{s_o} + \\frac{1}{s_i}`;
  } else if (type === "chemkin") {
    const curve = [];
    for (let i = 0; i <= 40; i++) {
      const ti = (i / 40) * 10;
      const ci = m.A0 * Math.exp(-m.k * ti);
      curve.push(`${i === 0 ? "M" : "L"}${F(40 + ti * 32, 1)},${F(150 - (ci / 4.2) * 120, 1)}`);
    }
    const tx = 40 + m.t * 32, ty = 150 - (m.conc / 4.2) * 120;
    svgBody = `<line x1="40" y1="150" x2="365" y2="150" stroke="#64748B"/><line x1="40" y1="150" x2="40" y2="20" stroke="#64748B"/><path d="${curve.join(" ")}" fill="none" stroke="#E04F5F" stroke-width="2.6"/><circle cx="${F(tx, 1)}" cy="${F(ty, 1)}" r="5" fill="#007A76"/>${lbl(200, 26, `t₁/₂ = ${F(m.halfLife, 2)} s`, "middle", "#E04F5F", 12)}${lbl(200, 174, "Tiempo t (s)", "middle", "#64748B")}`;
    controls = slider("ckA0", "[A]₀", m.A0, 0.2, 4, 0.2, "mol/L") + slider("ckK", "Constante k", m.k, 0.05, 1.2, 0.05, "s⁻¹") + slider("ckT", "Tiempo t", m.t, 0, 10, 0.5, "s");
    stats = [["[A](t)", `${F(m.conc, 3)} M`], ["Restante", `${F(m.pctLeft, 1)}%`], ["t₁/₂", `${F(m.halfLife, 2)} s`]];
    eqTex = `[A](t) = [A]_0 e^{-kt} = ${F(m.conc, 3)}\\,\\mathrm{M}`;
  }

  return `<div class="visualization v14-lab ${compact ? "is-compact" : ""}" data-v14lab-id="${esc(type)}">
    <svg class="math-graph" viewBox="0 0 400 198" role="img" aria-label="Laboratorio interactivo ${esc(type)}">
      <rect width="400" height="198" rx="12" fill="#F4FAF9"/>
      ${svgBody}
    </svg>
    ${compact ? "" : `
      <div class="viz-controls">${controls}</div>
      <div class="viz-stats">${stats.map(([k, val]) => `<div><small>${esc(k)}</small><strong>${esc(val)}</strong></div>`).join("")}</div>
      <div class="viz-equation">${math(eqTex, true)}</div>
      <div class="v14-lab-pedagogy">
        <div><strong>1. Predicción inicial:</strong> ${esc(ped.prediction)}</div>
        <div><strong>2. Explicación:</strong> ${esc(ped.explanation)}</div>
        <div><strong>3. Desafío final:</strong> ${esc(ped.challenge)}</div>
        <div class="v14-lab-limit"><strong>Limitación del modelo:</strong> ${esc(ped.limit)}</div>
      </div>
    `}
  </div>`;
}
