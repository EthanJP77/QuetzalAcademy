// Generador dinámico de ejercicios paramétricos verificados — Quetzal Academy V14.
// 16 familias en 8 dominios (Álgebra, Cálculo, Álgebra Lineal, EDO, Mecánica,
// Probabilidad, Termodinámica y Electromagnetismo). Todos son originales de Quetzal Academy.
import { verifyUnified } from "./math-verifier-v14.js?v=14.0.0";

export const ORIGIN_TAG =
  "Original generado por Quetzal Academy · No es examen oficial UNAM";

function seededRng(seed = 1) {
  let s = (Math.abs(Math.floor(Number(seed) || 1)) * 1664525 + 1013904223) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}
const pickInt = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const r2 = (x) => Number(Number(x).toFixed(4));

export const PARAMETRIC_FAMILIES = [
  // 1. ÁLGEBRA
  {
    id: "alg-quadratic",
    domain: "Álgebra",
    subjectId: "algebra",
    title: "Ecuación cuadrática (conjunto solución)",
    difficulty: "Básica-Media",
    units: "adimensional",
    paramsSchema: [
      { key: "r1", label: "Raíz 1", min: -8, max: 8, step: 1 },
      { key: "r2", label: "Raíz 2", min: -8, max: 8, step: 1 },
    ],
    generate(seed = 1, ov = {}) {
      const rng = seededRng(seed);
      let r1 = ov.r1 ?? pickInt(rng, -6, 6);
      let r2 = ov.r2 ?? pickInt(rng, -6, 6);
      if (r1 === r2) r2 = r1 === 6 ? r1 - 2 : r1 + 2;
      const b = -(r1 + r2);
      const c = r1 * r2;
      const bTex = b === 0 ? "" : b > 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
      const cTex = c === 0 ? "" : c > 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
      const sorted = [r1, r2].sort((a, b) => a - b);
      const verifySpec = { kind: "solution-set", answer: sorted, tol: 1e-3 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { r1, r2 },
        prompt: "Encuentra todas las raíces reales de la ecuación cuadrática. Separa las soluciones con una coma (el orden no importa).",
        formulaTex: `x^2 ${bTex} ${cTex} = 0`,
        verifySpec,
        solutionDisplay: `\\{${sorted[0]},\\, ${sorted[1]}\\}`,
        units: "adimensional",
        steps: [
          { title: "Identifica coeficientes", formula: `a=1,\\quad b=${b},\\quad c=${c}`, note: "Forma estándar ax² + bx + c = 0." },
          { title: "Factoriza o aplica fórmula general", formula: `(x ${r1 >= 0 ? "-" : "+"} ${Math.abs(r1)})(x ${r2 >= 0 ? "-" : "+"} ${Math.abs(r2)}) = 0`, note: "La suma de raíces es -b y su producto es c." },
          { title: "Iguala cada factor a cero", formula: `x_1 = ${sorted[0]},\\quad x_2 = ${sorted[1]}`, note: "Comprueba sustituyendo ambas raíces." },
        ],
        hints: [
          `Busca dos números cuya suma sea ${-b} y cuyo producto sea ${c}.`,
          `El discriminante vale Δ = (${b})² − 4(1)(${c}) = ${b * b - 4 * c}.`,
          `Aplica x = (${-b} ± √${b * b - 4 * c}) / 2.`,
        ],
        commonMistakes: ["Olvidar el doble signo ± de la raíz cuadrada.", "Invertir el signo de -b en la fórmula general."],
        conceptualVariant: "¿Qué cambiaría si Δ < 0? Las raíces pasarían a ser complejas conjugadas.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "alg-system2x2",
    domain: "Álgebra",
    subjectId: "algebra",
    title: "Sistema lineal 2×2 (vector solución)",
    difficulty: "Media",
    units: "adimensional",
    paramsSchema: [
      { key: "x", label: "x real", min: -5, max: 5, step: 1 },
      { key: "y", label: "y real", min: -5, max: 5, step: 1 },
    ],
    generate(seed = 2, ov = {}) {
      const rng = seededRng(seed);
      const x = ov.x ?? pickInt(rng, -4, 4);
      const y = ov.y ?? pickInt(rng, -4, 4);
      const d1 = 2 * x + y;
      const d2 = x - 3 * y;
      const verifySpec = { kind: "vector", answer: [x, y], tol: 1e-3 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { x, y },
        prompt: "Resuelve el sistema lineal y reporta la solución como vector [x, y].",
        formulaTex: `\\begin{cases} 2x + y = ${d1} \\\\ x - 3y = ${d2} \\end{cases}`,
        verifySpec,
        solutionDisplay: `[${x},\\, ${y}]`,
        units: "adimensional",
        steps: [
          { title: "Despeja y de la primera ecuación", formula: `y = ${d1} - 2x`, note: "Sustitución directa evita fracciones." },
          { title: "Sustituye en la segunda ecuación", formula: `x - 3(${d1} - 2x) = ${d2} \\implies 7x = ${d2 + 3 * d1}`, note: "Reúne términos en x." },
          { title: "Obtén x y después y", formula: `x = ${x},\\quad y = ${y}`, note: "Verifica en ambas ecuaciones originales." },
        ],
        hints: [
          `De la ecuación 1: y = ${d1} − 2x.`,
          `Sustituye en la ecuación 2 para obtener una ecuación solo en x.`,
          `El determinante del sistema es 2(−3) − (1)(1) = −7 ≠ 0, así que hay solución única.`,
        ],
        commonMistakes: ["No distribuir el signo negativo al multiplicar −3(−2x).", "Reportar [y, x] en orden invertido."],
        conceptualVariant: "Geométricamente, el sistema encuentra el punto de intersección de dos rectas no paralelas.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 2. CÁLCULO
  {
    id: "calc-tangent",
    domain: "Cálculo",
    subjectId: "calculo-diferencial-integral",
    title: "Pendiente y derivada de un polinomio",
    difficulty: "Media",
    units: "adimensional",
    paramsSchema: [
      { key: "a", label: "Coef. cúbico a", min: 1, max: 5, step: 1 },
      { key: "b", label: "Coef. lineal b", min: -6, max: 6, step: 1 },
    ],
    generate(seed = 3, ov = {}) {
      const rng = seededRng(seed);
      const a = ov.a ?? pickInt(rng, 1, 5);
      const b = ov.b ?? pickInt(rng, -5, 5);
      const expr = `${3 * a}*x^2+${b}`;
      const verifySpec = { kind: "algebra", answer: expr, variable: "x" };
      const bTerm = b === 0 ? "" : b > 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { a, b },
        prompt: "Calcula la derivada f′(x) de la función polinómica (se aceptan expresiones algebraicas equivalentes).",
        formulaTex: `f(x) = ${a}x^3 ${bTerm} + 7`,
        verifySpec,
        solutionDisplay: `f'(x) = ${3 * a}x^2 ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`,
        units: "adimensional",
        steps: [
          { title: "Aplica linealidad", formula: `f'(x) = ${a}(x^3)' + (${b})(x)' + (7)'`, note: "La derivada de una constante es 0." },
          { title: "Regla de la potencia", formula: `f'(x) = ${3 * a}x^2 ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`, note: "Baja el exponente y réstale 1." },
        ],
        hints: [
          "Deriva término por término; la constante +7 aporta 0.",
          `Para ${a}x³ baja el 3 multiplicando: ${3 * a}x².`,
          `La derivada de ${b}x es la constante ${b}.`,
        ],
        commonMistakes: ["Conservar la constante +7 en la derivada.", "Olvidar reducir el exponente de 3 a 2."],
        conceptualVariant: "Evalúa f′(1) para obtener la pendiente de la recta tangente en x = 1.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "calc-def-integral",
    domain: "Cálculo",
    subjectId: "calculo-integral",
    title: "Integral definida de un polinomio",
    difficulty: "Media",
    units: "adimensional",
    paramsSchema: [
      { key: "k", label: "Coeficiente k", min: 1, max: 6, step: 1 },
      { key: "b", label: "Límite superior b", min: 1, max: 5, step: 1 },
    ],
    generate(seed = 4, ov = {}) {
      const rng = seededRng(seed);
      const k = ov.k ?? pickInt(rng, 1, 5);
      const b = ov.b ?? pickInt(rng, 2, 4);
      const ans = r2(k * ((b * b * b) / 3) + 2 * b);
      const verifySpec = { type: "number", answer: String(ans), absoluteTolerance: 1e-2 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { k, b },
        prompt: "Evalúa la integral definida usando el Teorema Fundamental del Cálculo.",
        formulaTex: `\\int_0^{${b}} \\left(${k}x^2 + 2\\right)\\,dx`,
        verifySpec,
        solutionDisplay: `${ans}`,
        units: "adimensional",
        steps: [
          { title: "Encuentra la antiderivada", formula: `F(x) = \\frac{${k}}{3}x^3 + 2x`, note: "Verifica derivando F′(x)." },
          { title: "Evalúa en los límites", formula: `F(${b}) - F(0) = \\frac{${k}(${b}^3)}{3} + 2(${b}) - 0 = ${ans}`, note: "Barrow: F(b) − F(a)." },
        ],
        hints: [
          `La antiderivada de ${k}x² es (${k}/3)x³.`,
          "La antiderivada de 2 es 2x.",
          `Sustituye x = ${b} y resta el valor en x = 0.`,
        ],
        commonMistakes: ["Derivar en lugar de integrar.", "Olvidar dividir entre 3 al integrar x²."],
        conceptualVariant: "Como el integrando es positivo en [0, b], la integral coincide con el área bajo la curva.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 3. ÁLGEBRA LINEAL
  {
    id: "la-det2x2",
    domain: "Álgebra lineal",
    subjectId: "algebra-lineal",
    title: "Determinante de una matriz 2×2",
    difficulty: "Básica",
    units: "adimensional",
    paramsSchema: [
      { key: "a", label: "a", min: -6, max: 6, step: 1 },
      { key: "d", label: "d", min: -6, max: 6, step: 1 },
    ],
    generate(seed = 5, ov = {}) {
      const rng = seededRng(seed);
      const a = ov.a ?? pickInt(rng, -5, 6);
      const b = pickInt(rng, -4, 5);
      const c = pickInt(rng, -4, 5);
      const d = ov.d ?? pickInt(rng, -5, 6);
      const det = a * d - b * c;
      const verifySpec = { type: "number", answer: String(det), absoluteTolerance: 1e-4 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { a, b, c, d },
        prompt: "Calcula el determinante det(A) de la matriz 2×2.",
        formulaTex: `A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`,
        verifySpec,
        solutionDisplay: `\\det(A) = ${det}`,
        units: "adimensional",
        steps: [
          { title: "Diagonal principal menos secundaria", formula: `\\det(A) = (${a})(${d}) - (${b})(${c})`, note: "ad − bc conserva la orientación." },
          { title: "Simplifica", formula: `${a * d} - (${b * c}) = ${det}`, note: det === 0 ? "Matriz singular (no invertible)." : "Matriz invertible." },
        ],
        hints: [
          `Multiplica la diagonal principal: ${a} × ${d} = ${a * d}.`,
          `Multiplica la diagonal secundaria: ${b} × ${c} = ${b * c}.`,
          "Resta: principal − secundaria.",
        ],
        commonMistakes: ["Sumar en vez de restar bc.", "Perder el signo negativo cuando b o c son negativos."],
        conceptualVariant: "El valor absoluto |det(A)| es el factor por el cual A escala las áreas del plano.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "la-dotproj",
    domain: "Álgebra lineal",
    subjectId: "algebra-lineal",
    title: "Producto punto en ℝ³",
    difficulty: "Básica-Media",
    units: "adimensional",
    paramsSchema: [
      { key: "k", label: "Componente z de u", min: -5, max: 5, step: 1 },
    ],
    generate(seed = 6, ov = {}) {
      const rng = seededRng(seed);
      const u = [pickInt(rng, -4, 4), pickInt(rng, -4, 4), ov.k ?? pickInt(rng, -4, 4)];
      const v = [pickInt(rng, -4, 4), pickInt(rng, -4, 4), pickInt(rng, -4, 4)];
      const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const verifySpec = { type: "number", answer: String(dot), absoluteTolerance: 1e-4 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { u, v },
        prompt: "Calcula el producto escalar u · v.",
        formulaTex: `\\mathbf{u} = (${u.join(", ")}),\\qquad \\mathbf{v} = (${v.join(", ")})`,
        verifySpec,
        solutionDisplay: `${dot}`,
        units: "adimensional",
        steps: [
          { title: "Multiplica componente a componente", formula: `(${u[0]})(${v[0]}) + (${u[1]})(${v[1]}) + (${u[2]})(${v[2]})`, note: "El resultado es un escalar." },
          { title: "Suma productos", formula: `${u[0] * v[0]} + (${u[1] * v[1]}) + (${u[2] * v[2]}) = ${dot}`, note: dot === 0 ? "Vectores ortogonales." : dot > 0 ? "Ángulo agudo." : "Ángulo obtuso." },
        ],
        hints: [
          "El producto punto devuelve un número, no un vector.",
          "Suma x₁x₂ + y₁y₂ + z₁z₂.",
          "Cuida los signos al multiplicar dos números negativos.",
        ],
        commonMistakes: ["Confundir producto punto con producto cruz.", "Entregar un vector [x₁x₂, y₁y₂, z₁z₂]."],
        conceptualVariant: "Cuando u · v = 0 y ninguno es nulo, los vectores son perpendiculares.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 4. ECUACIONES DIFERENCIALES
  {
    id: "ode-linear1",
    domain: "Ecuaciones diferenciales",
    subjectId: "ecuaciones-diferenciales",
    title: "EDO separable de 1er orden (verificada por residuo)",
    difficulty: "Media",
    units: "adimensional",
    paramsSchema: [
      { key: "k", label: "Constante k", min: 1, max: 4, step: 1 },
      { key: "y0", label: "Condición y(0)", min: 1, max: 6, step: 1 },
    ],
    generate(seed = 7, ov = {}) {
      const rng = seededRng(seed);
      const k = ov.k ?? pickInt(rng, 1, 3);
      const y0 = ov.y0 ?? pickInt(rng, 1, 5);
      const expr = `${y0}*exp(${k}*x)`;
      const verifySpec = {
        kind: "ode",
        variable: "x",
        residualFn: (_x, y, yp) => yp - k * y,
        initialConditions: [{ x: 0, order: 0, value: y0 }],
        points: [0.1, 0.4, 0.8, 1.2],
        tol: 1e-2,
      };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { k, y0 },
        prompt: "Escribe la solución particular y(x) de la EDO (el motor verifica por residuo y condición inicial). Ejemplo de sintaxis: 3*exp(2*x).",
        formulaTex: `\\frac{dy}{dx} = ${k}y,\\qquad y(0) = ${y0}`,
        verifySpec,
        solutionDisplay: `y(x) = ${y0}e^{${k}x}`,
        units: "adimensional",
        steps: [
          { title: "Separa variables", formula: `\\frac{dy}{y} = ${k}\\,dx`, note: "Suponiendo y > 0." },
          { title: "Integra ambos lados", formula: `\\ln|y| = ${k}x + C \\implies y(x) = C_1 e^{${k}x}`, note: "Exponencializa." },
          { title: "Aplica condición inicial", formula: `y(0) = C_1 = ${y0} \\implies y(x) = ${y0}e^{${k}x}`, note: "Residuo y′ − ky = 0 verificado." },
        ],
        hints: [
          "La única función cuya derivada es k veces ella misma es C·exp(k*x).",
          `Usa y(0) = ${y0} para fijar C.`,
          `Escribe la respuesta como ${y0}*exp(${k}*x).`,
        ],
        commonMistakes: ["Olvidar el factor k dentro de exp(k*x).", "No aplicar la condición inicial y dejar C."],
        conceptualVariant: "Modela crecimiento exponencial (poblaciones, carga térmica o interés continuo).",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "ode-const2",
    domain: "Ecuaciones diferenciales",
    subjectId: "ecuaciones-diferenciales",
    title: "Ecuación característica de EDO 2º orden",
    difficulty: "Media-Alta",
    units: "adimensional",
    paramsSchema: [
      { key: "r1", label: "Raíz r1", min: -5, max: -1, step: 1 },
      { key: "r2", label: "Raíz r2", min: -6, max: -2, step: 1 },
    ],
    generate(seed = 8, ov = {}) {
      const rng = seededRng(seed);
      let r1 = ov.r1 ?? -pickInt(rng, 1, 4);
      let r2 = ov.r2 ?? -pickInt(rng, 2, 5);
      if (r1 === r2) r2 = r1 - 1;
      const b = -(r1 + r2);
      const c = r1 * r2;
      const sorted = [r1, r2].sort((a, b) => a - b);
      const verifySpec = { kind: "solution-set", answer: sorted, tol: 1e-3 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { r1, r2 },
        prompt: "Obtén las raíces características r₁, r₂ (separadas por coma) de la EDO lineal homogénea.",
        formulaTex: `y'' + ${b}y' + ${c}y = 0`,
        verifySpec,
        solutionDisplay: `\\{${sorted[0]},\\, ${sorted[1]}\\}`,
        units: "adimensional",
        steps: [
          { title: "Propón y = e^{rx}", formula: `r^2 + ${b}r + ${c} = 0`, note: "Sustituye y divide entre e^{rx} ≠ 0." },
          { title: "Factoriza el polinomio característico", formula: `(r - (${sorted[0]}))(r - (${sorted[1]})) = 0`, note: "Raíces reales distintas." },
          { title: "Concluye régimen", formula: `r = ${sorted[0]},\\, ${sorted[1]}`, note: "Ambas negativas → sistema sobreamortiguado estable." },
        ],
        hints: [
          `Resuelve r² + ${b}r + ${c} = 0.`,
          "Como ambas raíces son reales negativas, la solución decae sin oscilar.",
          "Separa ambos valores con una coma.",
        ],
        commonMistakes: ["Confundir los signos de las raíces con los de los factores.", "Reportar solo una raíz."],
        conceptualVariant: "Si las raíces fueran complejas conjugadas, la respuesta física sería subamortiguada.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 5. MECÁNICA
  {
    id: "mech-incline",
    domain: "Mecánica",
    subjectId: "cinematica-dinamica",
    title: "Aceleración en plano inclinado con fricción (SI)",
    difficulty: "Media",
    units: "m/s^2",
    paramsSchema: [
      { key: "theta", label: "Ángulo θ (°)", min: 25, max: 55, step: 5 },
      { key: "mu", label: "Coef. fricción μ", min: 0.1, max: 0.35, step: 0.05 },
    ],
    generate(seed = 9, ov = {}) {
      const rng = seededRng(seed);
      const theta = ov.theta ?? pickInt(rng, 28, 50);
      const mu = ov.mu ?? Number((0.1 + 0.05 * pickInt(rng, 0, 4)).toFixed(2));
      const g = 9.81;
      const rad = (theta * Math.PI) / 180;
      const a = Math.max(0, r2(g * (Math.sin(rad) - mu * Math.cos(rad))));
      const verifySpec = { kind: "units", answer: a, unit: "m/s^2", relTol: 0.02, absTol: 0.05 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { theta, mu, g },
        prompt: "Un bloque se suelta sobre una rampa con ángulo θ y fricción cinética μ. Calcula la aceleración (puedes escribir con unidad, p. ej. 3.12 m/s^2).",
        formulaTex: `\\theta = ${theta}^\\circ,\\quad \\mu_k = ${mu},\\quad g = 9.81\\,\\mathrm{m/s^2}`,
        verifySpec,
        solutionDisplay: `${a}\\,\\mathrm{m/s^2}`,
        units: "m/s^2",
        steps: [
          { title: "Eje perpendicular (equilibrio)", formula: `N = mg\\cos(${theta}^\\circ)`, note: "No hay aceleración normal." },
          { title: "Eje paralelo (2ª ley de Newton)", formula: `mg\\sin(${theta}^\\circ) - \\mu_k mg\\cos(${theta}^\\circ) = ma`, note: "La masa m se cancela." },
          { title: "Evalúa en unidades SI", formula: `a = 9.81(\\sin ${theta}^\\circ - ${mu}\\cos ${theta}^\\circ) \\approx ${a}\\,\\mathrm{m/s^2}`, note: "Verifica que a ≥ 0." },
        ],
        hints: [
          "La masa se cancela en la ecuación paralela a la rampa.",
          `Usa a = g(sen(${theta}°) − ${mu}·cos(${theta}°)).`,
          "Comprueba que tu calculadora esté en grados (DEG).",
        ],
        commonMistakes: ["Intercambiar seno y coseno.", "Usar radianes en lugar de grados."],
        conceptualVariant: "El ángulo crítico de deslizamiento satisface tan(θ_c) = μ_s.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "mech-torque",
    domain: "Mecánica",
    subjectId: "estatica",
    title: "Momento (torca) respecto a un apoyo (SI)",
    difficulty: "Básica-Media",
    units: "N*m",
    paramsSchema: [
      { key: "F", label: "Fuerza F (N)", min: 20, max: 200, step: 10 },
      { key: "r", label: "Brazo r (m)", min: 0.5, max: 4.0, step: 0.5 },
    ],
    generate(seed = 10, ov = {}) {
      const rng = seededRng(seed);
      const F = ov.F ?? pickInt(rng, 2, 12) * 20;
      const r = ov.r ?? Number((0.5 * pickInt(rng, 1, 8)).toFixed(1));
      const tau = r2(F * r);
      const verifySpec = { kind: "units", answer: tau, unit: "N*m", relTol: 0.01 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { F, r },
        prompt: "Una fuerza perpendicular F actúa a una distancia r del pivote. Calcula la magnitud del momento en N*m.",
        formulaTex: `F = ${F}\\,\\mathrm{N},\\quad r = ${r}\\,\\mathrm{m},\\quad \\phi = 90^\\circ`,
        verifySpec,
        solutionDisplay: `${tau}\\,\\mathrm{N\\cdot m}`,
        units: "N*m",
        steps: [
          { title: "Definición de momento", formula: `M = r F \\sin\\phi`, note: "Con φ = 90°, sin(90°) = 1." },
          { title: "Cálculo en SI", formula: `M = (${r}\\,\\mathrm{m})(${F}\\,\\mathrm{N}) = ${tau}\\,\\mathrm{N\\cdot m}`, note: "Equivale dimensionalmente a kg·m²/s²." },
        ],
        hints: [
          "Si la fuerza es perpendicular al brazo, M = F · r.",
          "Multiplica la fuerza en newtons por la distancia en metros.",
          "No confundas momento (N·m) con energía (J) aunque compartan base dimensional.",
        ],
        commonMistakes: ["Dividir F entre r.", "Reportar centímetros sin convertir a metros."],
        conceptualVariant: "Para un ángulo φ ≠ 90°, solo la componente perpendicular F·sin(φ) genera torca.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 6. PROBABILIDAD
  {
    id: "prob-binomial",
    domain: "Probabilidad",
    subjectId: "probabilidad",
    title: "Esperanza y varianza binomial",
    difficulty: "Básica",
    units: "adimensional",
    paramsSchema: [
      { key: "n", label: "Ensayos n", min: 5, max: 40, step: 5 },
      { key: "p", label: "Probabilidad p", min: 0.1, max: 0.9, step: 0.1 },
    ],
    generate(seed = 11, ov = {}) {
      const rng = seededRng(seed);
      const n = ov.n ?? pickInt(rng, 2, 8) * 5;
      const p = ov.p ?? Number((0.1 * pickInt(rng, 2, 8)).toFixed(1));
      const mu = r2(n * p);
      const verifySpec = { type: "number", answer: String(mu), absoluteTolerance: 1e-3 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { n, p },
        prompt: "En un lote de n ensayos independientes con probabilidad de éxito p, calcula el valor esperado E[X].",
        formulaTex: `X \\sim \\mathrm{Bin}(n=${n},\\, p=${p})`,
        verifySpec,
        solutionDisplay: `E[X] = ${mu}`,
        units: "adimensional",
        steps: [
          { title: "Fórmula de esperanza binomial", formula: `E[X] = np`, note: "Por linealidad de la esperanza sobre n ensayos de Bernoulli." },
          { title: "Sustitución", formula: `E[X] = (${n})(${p}) = ${mu}`, note: `La varianza es np(1−p) = ${r2(n * p * (1 - p))}.` },
        ],
        hints: [
          "Recuerda que E[X] = n · p.",
          `Multiplica ${n} por ${p}.`,
          "No confundas con la varianza np(1−p).",
        ],
        commonMistakes: ["Usar np(1−p) en lugar de np.", "Multiplicar por (1−p) innecesariamente."],
        conceptualVariant: "Para n grande y np ≥ 5, Bin(n, p) se aproxima a Normal(np, √(np(1−p))).",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "prob-bayes",
    domain: "Probabilidad",
    subjectId: "probabilidad",
    title: "Probabilidad total (base de Bayes)",
    difficulty: "Media",
    units: "adimensional",
    paramsSchema: [
      { key: "pA", label: "P(A)", min: 0.2, max: 0.8, step: 0.1 },
    ],
    generate(seed = 12, ov = {}) {
      const rng = seededRng(seed);
      const pA = ov.pA ?? Number((0.1 * pickInt(rng, 2, 7)).toFixed(1));
      const pB = Number((1 - pA).toFixed(1));
      const pDA = 0.04;
      const pDB = 0.01;
      const total = r2(pA * pDA + pB * pDB);
      const verifySpec = { type: "number", answer: String(total), absoluteTolerance: 5e-4 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { pA, pB, pDA, pDB },
        prompt: "Dos líneas producen el total de piezas: A produce P(A) con tasa defectuosa 0.04 y B produce 1−P(A) con tasa 0.01. Calcula la probabilidad total de defecto P(D).",
        formulaTex: `P(A)=${pA},\\quad P(B)=${pB},\\quad P(D|A)=0.04,\\quad P(D|B)=0.01`,
        verifySpec,
        solutionDisplay: `P(D) = ${total}`,
        units: "adimensional",
        steps: [
          { title: "Ley de probabilidad total", formula: `P(D) = P(A)P(D|A) + P(B)P(D|B)`, note: "A y B forman una partición." },
          { title: "Sustitución", formula: `(${pA})(0.04) + (${pB})(0.01) = ${total}`, note: "Denominador del teorema de Bayes." },
        ],
        hints: [
          "Pondera cada tasa defectuosa por la proporción de producción de su línea.",
          `Calcula ${r2(pA * 0.04)} + ${r2(pB * 0.01)}.`,
          "El resultado debe quedar entre 0.01 y 0.04.",
        ],
        commonMistakes: ["Promediar (0.04 + 0.01)/2 ignorando los pesos P(A) y P(B)."],
        conceptualVariant: "Con P(D) calculado, P(A|D) = P(A)P(D|A)/P(D) actualiza la probabilidad posterior.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 7. TERMODINÁMICA
  {
    id: "thermo-isobaric",
    domain: "Termodinámica",
    subjectId: "termodinamica",
    title: "Trabajo de expansión isobárica (SI)",
    difficulty: "Básica-Media",
    units: "J",
    paramsSchema: [
      { key: "P", label: "Presión P (kPa)", min: 100, max: 500, step: 50 },
      { key: "dV", label: "ΔV (L)", min: 2, max: 10, step: 1 },
    ],
    generate(seed = 13, ov = {}) {
      const rng = seededRng(seed);
      const PkPa = ov.P ?? pickInt(rng, 2, 8) * 50;
      const dVL = ov.dV ?? pickInt(rng, 2, 8);
      const W_J = r2(PkPa * 1000 * (dVL / 1000)); // kPa * L = J
      const verifySpec = { kind: "units", answer: W_J, unit: "J", relTol: 0.01 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { PkPa, dVL },
        prompt: "Un gas se expande a presión constante P aumentando su volumen en ΔV. Calcula el trabajo W realizado por el gas (acepta J o kJ).",
        formulaTex: `P = ${PkPa}\\,\\mathrm{kPa},\\qquad \\Delta V = ${dVL}\\,\\mathrm{L}`,
        verifySpec,
        solutionDisplay: `${W_J}\\,\\mathrm{J} = ${(W_J / 1000).toFixed(3)}\\,\\mathrm{kJ}`,
        units: "J",
        steps: [
          { title: "Convierte al Sistema Internacional", formula: `P = ${PkPa * 1000}\\,\\mathrm{Pa},\\quad \\Delta V = ${dVL / 1000}\\,\\mathrm{m^3}`, note: "1 L = 10⁻³ m³." },
          { title: "Evalúa W = PΔV", formula: `W = ${W_J}\\,\\mathrm{J}`, note: "Área rectangular bajo la línea isobárica en el diagrama P-V." },
        ],
        hints: [
          "Atajo SI exacto: 1 kPa × 1 L = 1 J.",
          `Multiplica ${PkPa} por ${dVL}.`,
          "También puedes responder en kJ dividiendo entre 1000.",
        ],
        commonMistakes: ["Olvidar convertir litros a m³.", "Multiplicar por 1000 dos veces."],
        conceptualVariant: "En una compresión (ΔV < 0), el trabajo realizado por el gas es negativo.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "thermo-carnot",
    domain: "Termodinámica",
    subjectId: "termodinamica",
    title: "Eficiencia máxima de Carnot",
    difficulty: "Básica",
    units: "%",
    paramsSchema: [
      { key: "TH", label: "T_H (K)", min: 500, max: 1200, step: 100 },
      { key: "TC", label: "T_C (K)", min: 250, max: 450, step: 50 },
    ],
    generate(seed = 14, ov = {}) {
      const rng = seededRng(seed);
      const TH = ov.TH ?? pickInt(rng, 6, 10) * 100;
      const TC = ov.TC ?? pickInt(rng, 5, 8) * 50;
      const eta = r2((1 - TC / TH) * 100);
      const verifySpec = { type: "number", answer: String(eta), unit: "%", absoluteTolerance: 0.2 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { TH, TC },
        prompt: "Calcula la eficiencia térmica máxima teórica (en %) de una máquina reversible de Carnot.",
        formulaTex: `T_H = ${TH}\\,\\mathrm{K},\\qquad T_C = ${TC}\\,\\mathrm{K}`,
        verifySpec,
        solutionDisplay: `${eta}\\%`,
        units: "%",
        steps: [
          { title: "Fórmula de Carnot en Kelvin", formula: `\\eta = 1 - \\frac{T_C}{T_H} = 1 - \\frac{${TC}}{${TH}}`, note: "Siempre exige temperaturas absolutas (K)." },
          { title: "Expresa en porcentaje", formula: `\\eta = ${eta}\\%`, note: "Cota superior ideal; máquinas reales tienen menor eficiencia." },
        ],
        hints: [
          "Usa temperaturas absolutas (ya están en Kelvin).",
          `Divide ${TC}/${TH} y réstalo de 1.`,
          "Multiplica el resultado decimal por 100.",
        ],
        commonMistakes: ["Invertir T_H/T_C.", "Usar °C en lugar de K en otros enunciados."],
        conceptualVariant: "Para alcanzar 100% se requeriría T_C = 0 K, imposible por la 3ª ley.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  // 8. ELECTROMAGNETISMO
  {
    id: "em-ohmpower",
    domain: "Electromagnetismo",
    subjectId: "electricidad-magnetismo",
    title: "Potencia eléctrica en resistor (SI)",
    difficulty: "Básica-Media",
    units: "W",
    paramsSchema: [
      { key: "V", label: "Voltaje V (V)", min: 6, max: 24, step: 3 },
      { key: "R", label: "Resistencia R (Ω)", min: 2, max: 12, step: 2 },
    ],
    generate(seed = 15, ov = {}) {
      const rng = seededRng(seed);
      const V = ov.V ?? pickInt(rng, 2, 8) * 3;
      const R = ov.R ?? pickInt(rng, 1, 6) * 2;
      const P = r2((V * V) / R);
      const verifySpec = { kind: "units", answer: P, unit: "W", relTol: 0.01 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { V, R },
        prompt: "Una fuente ideal de voltaje V alimenta un resistor R. Calcula la potencia disipada P (acepta W o mW/kW).",
        formulaTex: `V = ${V}\\,\\mathrm{V},\\qquad R = ${R}\\,\\Omega`,
        verifySpec,
        solutionDisplay: `${P}\\,\\mathrm{W}`,
        units: "W",
        steps: [
          { title: "Ley de Ohm", formula: `I = \\frac{V}{R} = \\frac{${V}}{${R}} = ${r2(V / R)}\\,\\mathrm{A}`, note: "Corriente en amperes." },
          { title: "Potencia disipada", formula: `P = \\frac{V^2}{R} = \\frac{${V * V}}{${R}} = ${P}\\,\\mathrm{W}`, note: "Equivale a VI = I²R." },
        ],
        hints: [
          "Usa P = V² / R.",
          `Eleva ${V} al cuadrado y divide entre ${R}.`,
          "El resultado en SI está en watts (W).",
        ],
        commonMistakes: ["Calcular V/R (corriente) en lugar de potencia.", "Olvidar elevar V al cuadrado."],
        conceptualVariant: "Si conectas otro resistor igual en paralelo, la potencia total de la fuente se duplica.",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
  {
    id: "em-coulomb",
    domain: "Electromagnetismo",
    subjectId: "electricidad-magnetismo",
    title: "Fuerza electrostática de Coulomb (SI)",
    difficulty: "Media",
    units: "N",
    paramsSchema: [
      { key: "q1", label: "q₁ (μC)", min: 1, max: 6, step: 1 },
      { key: "r", label: "Distancia r (m)", min: 0.3, max: 1.5, step: 0.3 },
    ],
    generate(seed = 16, ov = {}) {
      const rng = seededRng(seed);
      const q1uC = ov.q1 ?? pickInt(rng, 1, 5);
      const q2uC = 2;
      const r = ov.r ?? Number((0.3 * pickInt(rng, 1, 4)).toFixed(1));
      const k = 8.98755179e9;
      const F = r2((k * q1uC * 1e-6 * q2uC * 1e-6) / (r * r));
      const verifySpec = { kind: "units", answer: F, unit: "N", relTol: 0.02 };
      return {
        familyId: this.id,
        seed,
        domain: this.domain,
        subjectId: this.subjectId,
        title: this.title,
        difficulty: this.difficulty,
        originTag: ORIGIN_TAG,
        params: { q1uC, q2uC, r },
        prompt: "Calcula la magnitud de la fuerza eléctrica entre q₁ y q₂ separadas una distancia r en el vacío (en newtons, N).",
        formulaTex: `q_1 = ${q1uC}\\,\\mu\\mathrm{C},\\quad q_2 = ${q2uC}\\,\\mu\\mathrm{C},\\quad r = ${r}\\,\\mathrm{m}`,
        verifySpec,
        solutionDisplay: `${F}\\,\\mathrm{N}`,
        units: "N",
        steps: [
          { title: "Convierte microcoulombs a coulombs", formula: `q_1 = ${q1uC}\\times 10^{-6}\\,\\mathrm{C},\\quad q_2 = ${q2uC}\\times 10^{-6}\\,\\mathrm{C}`, note: "1 μC = 10⁻⁶ C." },
          { title: "Ley de Coulomb", formula: `F = k_e \\frac{|q_1 q_2|}{r^2} \\approx ${F}\\,\\mathrm{N}`, note: "k_e ≈ 8.988×10⁹ N·m²/C²." },
        ],
        hints: [
          "No olvides el factor 10⁻⁶ en cada carga (producto 10⁻¹²).",
          "Eleva al cuadrado la distancia r en el denominador.",
          "Usa k_e = 8.99×10⁹ N·m²/C².",
        ],
        commonMistakes: ["Olvidar elevar r al cuadrado.", "Omitir la conversión μC → C."],
        conceptualVariant: "Al duplicar la distancia r, la fuerza cae a la cuarta parte (ley del inverso del cuadrado).",
        verify: (raw) => verifyUnified(verifySpec, raw),
      };
    },
  },
];

export function getParametricFamily(id) {
  return PARAMETRIC_FAMILIES.find((f) => f.id === id) || PARAMETRIC_FAMILIES[0];
}

export function generateProblem(familyId, seed = 1, overrides = {}) {
  return getParametricFamily(familyId).generate(seed, overrides);
}
