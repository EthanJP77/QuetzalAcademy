// Pizarra Científica Interactiva — Quetzal Academy V14.
// 8 desarrollos paso a paso con resaltado de términos, cancelaciones visibles,
// explicación de qué cambió y por qué es válido, y cambio entre vistas
// simbólica, numérica y visual (SVG limpio, cero <foreignObject>).
import { verifyAlgebraicEquivalence } from "./math-verifier-v14.js?v=14.0.0";

export const WHITEBOARD_PRESETS = [
  {
    id: "wb-algebra-cancel",
    title: "Álgebra: simplificación y cancelación de términos",
    domain: "Álgebra",
    visualKind: "cartesian",
    numericLabel: "Evaluación en x = 2",
    numericFn: (x = 2) => ({ "Lado izquierdo": 2 * (x + 3) - 4, "Lado derecho": 2 * x + 2 }),
    steps: [
      { tex: "2(x + 3) - 4 = 2x + 6 - 4", highlight: "2(x + 3)", cancelled: "", whatChanged: "Se distribuyó el factor 2 sobre el paréntesis.", whyValid: "Propiedad distributiva de la multiplicación sobre la suma." },
      { tex: "2x + \\underbrace{6 - 4}_{=\\,2} = 2x + 2", highlight: "+ 2", cancelled: "6 − 4 → 2", whatChanged: "Se redujeron los términos constantes semejantes.", whyValid: "Aritmética en los reales: 6 − 4 = 2." },
      { tex: "2x + 2 = 2(x + 1)", highlight: "2(x + 1)", cancelled: "", whatChanged: "Se extrajo el factor común 2.", whyValid: "Propiedad distributiva inversa." },
    ],
  },
  {
    id: "wb-derivative",
    title: "Cálculo: derivada por cuatro pasos de f(x) = x²",
    domain: "Cálculo",
    visualKind: "tangent",
    numericLabel: "Cociente incremental en x = 1, h = 0.1",
    numericFn: () => ({ secant: ((1.1) ** 2 - 1) / 0.1, tangent: 2 }),
    steps: [
      { tex: "\\frac{(x+h)^2 - x^2}{h} = \\frac{x^2 + 2xh + h^2 - x^2}{h}", highlight: "2xh + h^2", cancelled: "", whatChanged: "Se expandió el binomio (x + h)².", whyValid: "Identidad (a + b)² = a² + 2ab + b²." },
      { tex: "\\frac{\\underbrace{x^2 - x^2}_{=\\,0} + 2xh + h^2}{h} = \\frac{h(2x+h)}{h}", highlight: "h(2x+h)", cancelled: "x² − x²", whatChanged: "Se canceló x² y se factorizó h.", whyValid: "Suma de inversos aditivos es 0." },
      { tex: "\\frac{h}{h}(2x+h) = 2x + h \\xrightarrow{h \\to 0} 2x", highlight: "2x", cancelled: "h / h (h ≠ 0)", whatChanged: "Se simplificó h y se tomó el límite cuando h → 0.", whyValid: "Válido porque en el límite h se aproxima a 0 sin valer 0." },
    ],
  },
  {
    id: "wb-integral",
    title: "Cálculo Integral: área bajo y = 3x² en [0, 2]",
    domain: "Cálculo Integral",
    visualKind: "area",
    numericLabel: "Comparación exacta vs 4 trapecios",
    numericFn: () => ({ exact: 8, approx: 8.25 }),
    steps: [
      { tex: "\\int_0^2 3x^2\\,dx = \\left[3 \\cdot \\frac{x^3}{3}\\right]_0^2", highlight: "\\frac{x^3}{3}", cancelled: "", whatChanged: "Se encontró una primitiva de x².", whyValid: "Regla de la potencia para integración (n ≠ −1)." },
      { tex: "\\left[\\frac{3}{3} \\cdot x^3\\right]_0^2 = \\left[x^3\\right]_0^2", highlight: "x^3", cancelled: "3 / 3", whatChanged: "Se canceló el factor 3.", whyValid: "3 / 3 = 1." },
      { tex: "2^3 - 0^3 = 8", highlight: "8", cancelled: "", whatChanged: "Se aplicó el Teorema Fundamental del Cálculo.", whyValid: "F(b) − F(a) da el área neta acumulada." },
    ],
  },
  {
    id: "wb-matrix",
    title: "Álgebra Lineal: determinante y traza 2×2",
    domain: "Álgebra Lineal",
    visualKind: "vector",
    numericLabel: "Invariantes para [[3,1],[2,4]]",
    numericFn: () => ({ det: 10, trace: 7 }),
    steps: [
      { tex: "\\det\\begin{pmatrix}3 & 1\\\\2 & 4\\end{pmatrix} = (3)(4) - (1)(2)", highlight: "(3)(4) - (1)(2)", cancelled: "", whatChanged: "Se expandió el determinante 2×2.", whyValid: "Definición ad − bc." },
      { tex: "12 - 2 = 10 \\neq 0", highlight: "10", cancelled: "", whatChanged: "Se evaluaron productos y resta.", whyValid: "Como det(A) ≠ 0, A es invertible y multiplica áreas por 10." },
    ],
  },
  {
    id: "wb-fbd",
    title: "Mecánica: Diagrama de Cuerpo Libre en rampa",
    domain: "Mecánica",
    visualKind: "fbd",
    numericLabel: "m = 5 kg, θ = 30°, g = 9.81 m/s²",
    numericFn: () => ({ N: Number((5 * 9.81 * Math.cos(Math.PI / 6)).toFixed(2)), Fpar: Number((5 * 9.81 * Math.sin(Math.PI / 6)).toFixed(2)) }),
    steps: [
      { tex: "\\sum F_y = N - mg\\cos\\theta = 0 \\implies N = mg\\cos\\theta", highlight: "mg\\cos\\theta", cancelled: "", whatChanged: "Se descompuso el peso en el eje perpendicular.", whyValid: "Equilibrio sin despegue en el eje normal." },
      { tex: "\\sum F_x = mg\\sin\\theta = ma \\implies a = g\\sin\\theta", highlight: "m", cancelled: "m en ambos lados", whatChanged: "Se canceló la masa m ≠ 0.", whyValid: "División de ambos miembros por una constante positiva." },
    ],
  },
  {
    id: "wb-circuit",
    title: "Electricidad: Ley de Kirchhoff en malla simple",
    domain: "Electromagnetismo",
    visualKind: "circuit",
    numericLabel: "V = 12 V, R₁ = 2 Ω, R₂ = 4 Ω",
    numericFn: () => ({ I: 2, V1: 4, V2: 8 }),
    steps: [
      { tex: "V - IR_1 - IR_2 = 0", highlight: "IR_1 + IR_2", cancelled: "", whatChanged: "Se recorrió la malla en sentido horario.", whyValid: "Ley de voltajes de Kirchhoff (conservación de energía)." },
      { tex: "I = \\frac{V}{R_1 + R_2} = \\frac{12}{6} = 2\\,\\mathrm{A}", highlight: "2\\,\\mathrm{A}", cancelled: "", whatChanged: "Se factorizó I y se despejó.", whyValid: "Resistencias en serie comparten la misma corriente." },
    ],
  },
  {
    id: "wb-ode",
    title: "EDO: solución de y′ = 3y con y(0) = 2",
    domain: "Ecuaciones Diferenciales",
    visualKind: "cartesian",
    numericLabel: "En t = 1: y(1) = 2e³",
    numericFn: () => ({ y0: 2, y1: Number((2 * Math.exp(3)).toFixed(2)) }),
    steps: [
      { tex: "\\frac{dy}{y} = 3\\,dt", highlight: "dy/y", cancelled: "", whatChanged: "Se separaron variables y y t.", whyValid: "Válido para y ≠ 0." },
      { tex: "\\ln|y| = 3t + C \\implies y(t) = 2e^{3t}", highlight: "2e^{3t}", cancelled: "", whatChanged: "Se integró y se aplicó y(0) = 2.", whyValid: "Residuo y′ − 3y = 6e^{3t} − 6e^{3t} = 0." },
    ],
  },
  {
    id: "wb-vecfield",
    title: "Cálculo Vectorial: divergencia de F = (x, y)",
    domain: "Cálculo Vectorial",
    visualKind: "vector",
    numericLabel: "En cualquier punto (x, y)",
    numericFn: () => ({ div: 2, curlZ: 0 }),
    steps: [
      { tex: "\\nabla \\cdot \\mathbf{F} = \\frac{\\partial x}{\\partial x} + \\frac{\\partial y}{\\partial y} = 1 + 1 = 2", highlight: "2", cancelled: "", whatChanged: "Se sumaron las derivadas parciales directas.", whyValid: "Divergencia positiva indica expansión o fuente neta." },
      { tex: "\\nabla \\times \\mathbf{F} = \\frac{\\partial y}{\\partial x} - \\frac{\\partial x}{\\partial y} = 0", highlight: "0", cancelled: "", whatChanged: "Derivadas cruzadas nulas.", whyValid: "Campo irrotacional (conservativo)." },
    ],
  },
];

export function renderWhiteboardVisual(kind = "cartesian") {
  if (kind === "fbd") {
    return `<svg class="wb-svg" viewBox="0 0 360 170" role="img" aria-label="Diagrama de cuerpo libre en plano inclinado"><rect width="360" height="170" rx="10" fill="#F1F8F7"/><polygon points="50,145 310,145 310,45" fill="#DCEFED" stroke="#007A76" stroke-width="2"/><rect x="160" y="68" width="44" height="28" transform="rotate(-21 182 82)" fill="#0284C7" rx="3"/><line x1="182" y1="82" x2="182" y2="138" stroke="#E04F5F" stroke-width="2.6"/><line x1="182" y1="82" x2="162" y2="32" stroke="#007A76" stroke-width="2.6"/><line x1="182" y1="82" x2="122" y2="105" stroke="#D97706" stroke-width="2.6"/><text x="192" y="132" font-size="11" font-weight="700" fill="#E04F5F" style="fill:#E04F5F">mg</text><text x="150" y="34" text-anchor="end" font-size="11" font-weight="700" fill="#007A76" style="fill:#007A76">N</text><text x="115" y="102" text-anchor="end" font-size="11" font-weight="700" fill="#D97706" style="fill:#D97706">mg sen θ</text></svg>`;
  }
  if (kind === "vector") {
    const arrows = [];
    for (let x = -2; x <= 2; x++) {
      for (let y = -1; y <= 1; y++) {
        const px = 180 + x * 60;
        const py = 85 - y * 40;
        const dx = x * 12;
        const dy = -y * 10;
        arrows.push(`<line x1="${px}" y1="${py}" x2="${px + dx}" y2="${py + dy}" stroke="#008B87" stroke-width="2"/><circle cx="${px + dx}" cy="${py + dy}" r="2.5" fill="#0284C7"/>`);
      }
    }
    return `<svg class="wb-svg" viewBox="0 0 360 170" role="img" aria-label="Representación vectorial en coordenadas cartesianas"><rect width="360" height="170" rx="10" fill="#F1F8F7"/><line x1="20" y1="85" x2="340" y2="85" stroke="#94A3B8"/><line x1="180" y1="12" x2="180" y2="158" stroke="#94A3B8"/>${arrows.join("")}<text x="330" y="78" font-size="11" fill="#142A34" style="fill:#142A34">x</text><text x="188" y="22" font-size="11" fill="#142A34" style="fill:#142A34">y</text></svg>`;
  }
  if (kind === "circuit") {
    return `<svg class="wb-svg" viewBox="0 0 360 170" role="img" aria-label="Circuito serie con malla Kirchhoff"><rect width="360" height="170" rx="10" fill="#F1F8F7"/><rect x="75" y="35" width="210" height="100" fill="none" stroke="#007A76" stroke-width="2.5"/><rect x="145" y="22" width="60" height="26" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/><rect x="272" y="65" width="26" height="40" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/><text x="64" y="88" text-anchor="end" font-size="12" font-weight="700" fill="#142A34" style="fill:#142A34">12 V</text><text x="175" y="39" text-anchor="middle" font-size="11" fill="#142A34" style="fill:#142A34">R₁=2Ω</text><text x="306" y="89" font-size="11" fill="#142A34" style="fill:#142A34">R₂=4Ω</text><text x="180" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#007A76" style="fill:#007A76">I = 2 A (horario)</text></svg>`;
  }
  if (kind === "area") {
    return `<svg class="wb-svg" viewBox="0 0 360 170" role="img" aria-label="Área bajo 3x al cuadrado de 0 a 2"><rect width="360" height="170" rx="10" fill="#F1F8F7"/><line x1="50" y1="140" x2="320" y2="140" stroke="#64748B"/><line x1="50" y1="140" x2="50" y2="20" stroke="#64748B"/><path d="M50,140 Q150,136 250,30 L250,140 Z" fill="rgba(0,139,135,0.22)" stroke="none"/><path d="M50,140 Q150,136 250,30" fill="none" stroke="#007A76" stroke-width="2.5"/><text x="195" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#007A76" style="fill:#007A76">Área = 8</text><text x="250" y="156" text-anchor="middle" font-size="11" fill="#142A34" style="fill:#142A34">x=2</text></svg>`;
  }
  return `<svg class="wb-svg" viewBox="0 0 360 170" role="img" aria-label="Gráfica cartesiana y recta tangente"><rect width="360" height="170" rx="10" fill="#F1F8F7"/><line x1="30" y1="140" x2="330" y2="140" stroke="#64748B"/><line x1="180" y1="14" x2="180" y2="155" stroke="#64748B"/><path d="M70,28 Q180,235 290,28" fill="none" stroke="#007A76" stroke-width="2.5"/><line x1="150" y1="142" x2="290" y2="42" stroke="#D97706" stroke-width="2" stroke-dasharray="5 4"/><circle cx="225" cy="88" r="4.5" fill="#0284C7"/><text x="234" y="84" font-size="11" font-weight="700" fill="#142A34" style="fill:#142A34">P</text></svg>`;
}

export function checkWhiteboardStep(prevExpr, nextExpr) {
  const res = verifyAlgebraicEquivalence(nextExpr, prevExpr);
  return {
    ok: res.ok,
    message: res.ok
      ? "Paso válido: la expresión sigue siendo algebraicamente equivalente al paso anterior."
      : `Paso no equivalente: ${res.feedback}`,
    method: res.method,
  };
}
