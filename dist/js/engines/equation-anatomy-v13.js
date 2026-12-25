// Anatomía visual interactiva de ecuaciones V13:
// Descompone la fórmula central de cada lección en piezas tocables con significado físico/geométrico,
// rol y efecto al aumentar cada variable (sin usar texto decorativo).
import { math, escapeHTML as esc } from "../rendering.js?v=14.0.0";

const CURATED = {
  idea: [
    { symbol: "f'(a)", role: "Resultado", meaning: "Pendiente instantánea de la curva justo en x = a.", effect: "Si es positiva, la función sube; si es negativa, baja.", color: "teal" },
    { symbol: "\\lim_{h\\to 0}", role: "Operador", meaning: "Acerca el segundo punto hacia a sin dejar h = 0.", effect: "Convierte la recta secante en recta tangente.", color: "blue" },
    { symbol: "f(a+h)-f(a)", role: "Cambio vertical", meaning: "Diferencia de altura entre dos puntos cercanos.", effect: "Si crece más rápido que h, la pendiente aumenta.", color: "amber" },
    { symbol: "h", role: "Paso horizontal", meaning: "Separación en el eje x entre los dos puntos.", effect: "Entre más pequeño, mejor aproximación local.", color: "violet" },
  ],
  accumulation: [
    { symbol: "\\int_a^b", role: "Acumulador", meaning: "Suma infinitas contribuciones muy finas desde a hasta b.", effect: "Ampliar [a, b] suma más área si f(x) > 0.", color: "teal" },
    { symbol: "f(x)", role: "Altura local", meaning: "Valor de la función (o tasa instantánea) en cada punto x.", effect: "Si f(x) cambia de signo, las áreas se compensan.", color: "blue" },
    { symbol: "dx", role: "Ancho diferencial", meaning: "Base infinitesimal de cada rectángulo de Riemann.", effect: "Indica respecto a qué variable se acumula.", color: "amber" },
  ],
  lineartransform: [
    { symbol: "A", role: "Matriz", meaning: "Sus columnas indican a dónde viajan los vectores base i y j.", effect: "Su determinante escala el área por |det(A)|.", color: "teal" },
    { symbol: "\\mathbf{x}", role: "Vector entrada", meaning: "Punto o dirección original antes de transformar.", effect: "Se combina linealmente según sus coordenadas.", color: "blue" },
    { symbol: "\\det(A)", role: "Factor de área", meaning: "Razón entre el área transformada y el cuadrado unitario.", effect: "Si es 0, el plano colapsa; si es negativo, invierte orientación.", color: "rose" },
  ],
  harmonicode: [
    { symbol: "y''", role: "Aceleración", meaning: "Curvatura o aceleración de la respuesta del sistema.", effect: "Se opone al desplazamiento en osciladores estables.", color: "rose" },
    { symbol: "2\\zeta\\omega_0 y'", role: "Amortiguamiento", meaning: "Disipación de energía (fricción o resistencia).", effect: "Subir ζ elimina oscilaciones y frena más rápido.", color: "amber" },
    { symbol: "\\omega_0^2 y", role: "Restauración", meaning: "Fuerza elástica que regresa el sistema al equilibrio.", effect: "Subir ω₀ hace las oscilaciones más rápidas.", color: "teal" },
  ],
  moments: [
    { symbol: "\\tau", role: "Momento (torca)", meaning: "Tendencia neta de giro alrededor del eje elegido.", effect: "Aumenta al alejar la fuerza del pivote.", color: "teal" },
    { symbol: "r", role: "Brazo", meaning: "Distancia desde el eje de rotación hasta la fuerza.", effect: "Duplicar r duplica el momento si θ no cambia.", color: "blue" },
    { symbol: "F\\sin\\theta", role: "Componente eficaz", meaning: "Parte de la fuerza perpendicular al brazo.", effect: "Es máxima en θ = 90° y cero si apunta al eje.", color: "amber" },
  ],
  gasideal: [
    { symbol: "P", role: "Presión", meaning: "Choques moleculares por unidad de área en las paredes.", effect: "A T y n constantes, es inversamente proporcional a V.", color: "rose" },
    { symbol: "V", role: "Volumen", meaning: "Espacio disponible para el gas (en m³ o L).", effect: "Reducir V aumenta la presión en compresión isotérmica.", color: "blue" },
    { symbol: "nR", role: "Cantidad y escala", meaning: "Moles de gas multiplicados por la constante universal R.", effect: "Duplicar moles duplica el producto PV a igual T.", color: "teal" },
    { symbol: "T", role: "Temperatura absoluta", meaning: "Medida en kelvin (K), proporcional a la energía cinética.", effect: "Nunca uses °C directamente en esta ecuación.", color: "amber" },
  ],
  binomial: [
    { symbol: "\\binom{n}{k}", role: "Combinaciones", meaning: "Formas distintas de ubicar exactamente k éxitos en n ensayos.", effect: "Es máximo cerca de k = n/2.", color: "violet" },
    { symbol: "p^k", role: "Éxitos", meaning: "Probabilidad conjunta de lograr k aciertos independientes.", effect: "Si p aumenta, la distribución se desplaza a la derecha.", color: "teal" },
    { symbol: "(1-p)^{n-k}", role: "Fracasos", meaning: "Probabilidad conjunta de los n - k intentos restantes.", effect: "Se complementa con p^k para sumar probabilidad total 1.", color: "amber" },
  ],
  estequiometria: [
    { symbol: "n = m/M", role: "Moles", meaning: "Convierte gramos de laboratorio en conteo químico comparable.", effect: "Siempre balancea e iguala proporciones en moles.", color: "teal" },
    { symbol: "\\text{Coef.}", role: "Razón molar", meaning: "Relación entera fijada por la ecuación balanceada.", effect: "Determina el reactivo limitante al dividir n / coef.", color: "blue" },
  ],
};

const SYMBOL_GLOSS = [
  [/\\frac/, "\\frac{a}{b}", "Cociente", "Compara una magnitud respecto a otra; revisa que el denominador no sea cero.", "blue"],
  [/\\int/, "\\int", "Integral", "Acumula el área o efecto total a lo largo del intervalo.", "teal"],
  [/\\sum/, "\\sum", "Sumatoria", "Suma ordenada de términos discretos desde el índice inicial al final.", "violet"],
  [/\\lim/, "\\lim", "Límite", "Evalúa el valor al que se acerca la función al aproximarse al punto.", "blue"],
  [/\\nabla/, "\\nabla", "Gradiente", "Señala la dirección de máximo crecimiento en el espacio.", "rose"],
  [/\\partial/, "\\partial", "Derivada parcial", "Mide cómo cambia la función variando una sola variable a la vez.", "teal"],
  [/\\sin|\\cos|\\tan/, "\\sin,\\cos", "Trigonometría", "Proyectan ángulos en componentes verticales y horizontales.", "amber"],
  [/\\sqrt/, "\\sqrt{\\cdot}", "Raíz cuadrada", "Invierte el cuadrado; en reales exige radicando no negativo.", "violet"],
  [/\\Delta/, "\\Delta", "Cambio", "Diferencia entre el valor final y el inicial de una magnitud.", "amber"],
  [/\\pi/, "\\pi", "Constante π", "Razón universal entre circunferencia y diámetro (≈ 3.1416).", "teal"],
  [/\\det/, "\\det", "Determinante", "Factor de escala de área/volumen de una transformación lineal.", "rose"],
  [/\\sigma/, "\\sigma", "Desviación / esfuerzo", "Mide dispersión estadística o intensidad física según contexto.", "amber"],
  [/\\mu/, "\\mu", "Media / coef.", "Valor esperado promedio o coeficiente físico del material.", "blue"],
  [/\\lambda/, "\\lambda", "Longitud / eigenvalor", "Escala espacial de una onda o factor propio de una matriz.", "violet"],
  [/\\theta/, "\\theta", "Ángulo", "Orientación geométrica; cuida usar radianes en cálculo y derivadas.", "amber"],
  [/e\^|\\exp/, "e^x", "Exponencial", "Crecimiento o decaimiento cuya tasa es proporcional a su propio valor.", "rose"],
  [/\\ln|\\log/, "\\ln / \\log", "Logaritmo", "Convierte productos en sumas y mide escalas de orden de magnitud.", "teal"],
  [/\\mathbf|\\vec/, "\\vec{v}", "Vector", "Magnitud con dirección y sentido en el plano o espacio.", "blue"],
  [/\\mathrm\{[A-Za-z]+\}/, "\\mathrm{SI}", "Unidades", "Revisa coherencia dimensional en ambos lados de la igualdad.", "teal"],
  [/=/, "=", "Igualdad", "Equilibrio o relación exacta que se conserva al operar ambos lados.", "violet"],
];

const COLORS = ["teal", "blue", "amber", "violet", "rose"];

export function analyzeEquation(lesson) {
  if (!lesson) return [];
  if (CURATED[lesson.id]) return CURATED[lesson.id];

  const f = String(lesson.formula || "");
  const tokens = [];
  const used = new Set();

  for (const [re, sym, role, meaning, color] of SYMBOL_GLOSS) {
    if (tokens.length >= 4) break;
    if (re.test(f) && !used.has(sym)) {
      used.add(sym);
      tokens.push({
        symbol: sym,
        role,
        meaning,
        effect: "Explora cómo cambia este término moviendo los controles de la simulación.",
        color,
      });
    }
  }

  // Always ensure at least 2 useful interactive pieces
  if (tokens.length < 2) {
    const parts = f.split("=").map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      tokens.push(
        {
          symbol: parts[0].slice(0, 28),
          role: "Magnitud buscada",
          meaning: "Expresión o variable del lado izquierdo que queremos interpretar o calcular.",
          effect: "Cambia directamente cuando varían las entradas del lado derecho.",
          color: COLORS[0],
        },
        {
          symbol: parts.slice(1).join("=").slice(0, 32),
          role: "Modelo / relación",
          meaning: "Combinación matemática de variables, parámetros y constantes que determina el resultado.",
          effect: "Comprueba sus hipótesis y unidades antes de sustituir números.",
          color: COLORS[1],
        },
      );
    } else {
      tokens.push(
        {
          symbol: f.slice(0, 32) || "f(x)",
          role: "Expresión clave",
          meaning: `Núcleo simbólico de «${lesson.title}».`,
          effect: "Identifica qué magnitud es constante y cuál varía en el problema.",
          color: COLORS[0],
        },
        {
          symbol: "\\text{Hipótesis}",
          role: "Dominio y validez",
          meaning: lesson.conditions || "Verifica el dominio, signos y unidades compatibles.",
          effect: "Fuera de sus hipótesis, la fórmula puede dar resultados engañosos.",
          color: COLORS[2],
        },
      );
    }
  }
  return tokens;
}

export function renderEquationAnatomy(lesson, activeIndex = 0) {
  const tokens = analyzeEquation(lesson);
  if (!tokens.length) return "";
  const idx = Math.max(0, Math.min(tokens.length - 1, Number(activeIndex) || 0));
  const active = tokens[idx];

  return `<section class="eq-anatomy" data-lesson-id="${esc(lesson.id)}" aria-label="Anatomía interactiva de la ecuación">
    <div class="eq-anatomy-head">
      <span class="eyebrow">ANATOMÍA DE LA ECUACIÓN · TOCA UNA PIEZA</span>
      <span class="eq-anatomy-count">${tokens.length} partes</span>
    </div>
    <div class="eq-anatomy-main">${math(lesson.formula, true)}</div>
    <div class="eq-anatomy-chips" role="tablist" aria-label="Componentes de la fórmula">
      ${tokens
        .map(
          (t, i) => `<button type="button" role="tab" class="eq-chip eq-${esc(t.color)} ${i === idx ? "is-active" : ""}" data-action="eq-term" data-id="${esc(lesson.id)}" data-value="${i}" aria-selected="${i === idx}">
            <span class="eq-chip-sym">${math(t.symbol)}</span>
            <small>${esc(t.role)}</small>
          </button>`,
        )
        .join("")}
    </div>
    <div class="eq-anatomy-detail eq-border-${esc(active.color)}" role="tabpanel" aria-live="polite">
      <strong>${esc(active.role)}:</strong> ${esc(active.meaning)}
      <p><small><strong>Efecto al cambiarlo:</strong> ${esc(active.effect)}</small></p>
    </div>
  </section>`;
}
