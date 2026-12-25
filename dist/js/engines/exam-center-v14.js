// Motor del Centro de Exámenes FI — Quetzal Academy V14.
// 10 problemas universitarios completos tipo examen con las 14 fases de "Aprender a resolver",
// pasos interactivos verificados para "Resolución acompañada", modo examen real,
// modo recuperación e importación editable de documentos del estudiante.
import { verifyUnified } from "./math-verifier-v14.js?v=14.0.0";
import { findLesson, findQuestion, questions } from "../content.js?v=14.0.0";

export const LEARN_PHASE_LABELS = [
  "1. Interpretación del enunciado",
  "2. Datos conocidos",
  "3. Incógnitas",
  "4. Diagrama / representación visual",
  "5. Principios y ecuaciones",
  "6. Justificación del método",
  "7. Desarrollo algebraico",
  "8. Sustitución de valores",
  "9. Cálculo",
  "10. Verificación dimensional",
  "11. Interpretación física o matemática",
  "12. Resultado final",
  "13. Errores frecuentes",
  "14. Método alternativo",
];

const mkSvg = (label, body) =>
  `<svg class="ec-diagram" width="360" height="150" viewBox="0 0 360 150" role="img" aria-label="${label}"><rect width="360" height="150" rx="10" fill="#F1F8F7"/>${body}</svg>`;

export const FI_EXAM_PROBLEMS = [
  {
    id: "fi-cdi-opt",
    subjectId: "calculo-diferencial-integral",
    subjectTitle: "Cálculo Diferencial e Integral",
    topic: "Optimización",
    difficulty: "Media-alta",
    durationMin: 12,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Canaleta de área transversal máxima",
    statement:
      "Con una lámina rectangular de 20 cm de ancho se dobla una canaleta de sección rectangular (base x y dos paredes iguales de altura h) sin tapa superior. Determina la base x que maximiza el área transversal A.",
    phases: {
      interpretation: "Se busca la forma rectangular sin tapa que aproveche 20 cm de perímetro (dos alturas y una base) para encerrar el área máxima.",
      data: "Longitud total de lámina doblada: L = 20 cm. Dos paredes laterales iguales de altura h y una base x.",
      unknowns: "Base óptima x (cm), altura h (cm) y área transversal máxima A_max (cm²).",
      diagramSvg: mkSvg("Canaleta rectangular", `<polyline points="90,35 90,115 270,115 270,35" fill="none" stroke="#007A76" stroke-width="5"/><text x="180" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#142A34" style="fill:#142A34">x (base)</text><text x="72" y="80" text-anchor="end" font-size="12" font-weight="700" fill="#142A34" style="fill:#142A34">h</text><text x="288" y="80" text-anchor="start" font-size="12" font-weight="700" fill="#142A34" style="fill:#142A34">h</text><text x="180" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7" style="fill:#0284C7">A = x · h</text>`),
      principles: "A = x·h; restricción 2h + x = 20; criterio de primera y segunda derivada para extremos.",
      justification: "Al expresar A únicamente en función de x sobre (0, 20), obtenemos una parábola cóncava hacia abajo cuyo único punto crítico es máximo absoluto.",
      algebra: "h = (20 − x)/2 ⇒ A(x) = 10x − x²/2 ⇒ A′(x) = 10 − x; A″(x) = −1 < 0.",
      substitution: "A′(x) = 0 ⇒ 10 − x = 0 ⇒ x = 10 cm; h = (20 − 10)/2 = 5 cm.",
      calculation: "A(10) = 10(10) − 100/2 = 50 cm².",
      dimensional: "[x] = cm, [h] = cm ⇒ [A] = cm × cm = cm². Coherente.",
      physical: "Cada lado vertical recibe 5 cm y la base 10 cm (relación 2:1 típica de un rectángulo sin tapa óptimo).",
      resultTex: "x = 10\\,\\mathrm{cm},\\quad h = 5\\,\\mathrm{cm},\\quad A_{\\max} = 50\\,\\mathrm{cm^2}",
      mistakes: ["Incluir tapa superior (2x + 2h = 20).", "Olvidar confirmar con A″ < 0 que es máximo."],
      alternative: "Completar el cuadrado: A(x) = 50 − (x − 10)²/2, evidente máximo en x = 10.",
    },
    guidedSteps: [
      { prompt: "Expresa h en función de x usando 2h + x = 20.", formulaTex: "h(x) = \\text{?}", spec: { kind: "algebra", answer: "(20-x)/2", variable: "x" }, hint: "Despeja h: 2h = 20 − x." },
      { prompt: "¿Cuál es la base x óptima (en cm)?", formulaTex: "A'(x) = 10 - x = 0", spec: { kind: "units", answer: 10, unit: "cm" }, hint: "Iguala 10 − x a 0." },
      { prompt: "Calcula el área máxima en cm².", formulaTex: "A_{\\max} = x \\cdot h", spec: { kind: "units", answer: 50, unit: "cm^2" }, hint: "Multiplica x = 10 cm por h = 5 cm." },
    ],
  },
  {
    id: "fi-alg-roots",
    subjectId: "algebra",
    subjectTitle: "Álgebra",
    topic: "Polinomios y ecuaciones",
    difficulty: "Media",
    durationMin: 8,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Factorización y conjunto solución cúbico",
    statement: "Obtén todas las raíces reales del polinomio P(x) = x³ − 4x² − x + 4.",
    phases: {
      interpretation: "Buscar todos los valores reales x que anulan un polinomio de tercer grado.",
      data: "P(x) = x³ − 4x² − x + 4.",
      unknowns: "Conjunto solución {x₁, x₂, x₃} ⊂ ℝ.",
      diagramSvg: mkSvg("Raíces de cúbica", `<line x1="25" y1="90" x2="335" y2="90" stroke="#64748B" stroke-width="1.5"/><path d="M55,135 Q120,10 180,90 T305,25" fill="none" stroke="#007A76" stroke-width="3"/><circle cx="88" cy="90" r="4.5" fill="#D97706"/><circle cx="152" cy="90" r="4.5" fill="#D97706"/><circle cx="275" cy="90" r="4.5" fill="#D97706"/><text x="88" y="112" text-anchor="middle" font-size="11" fill="#142A34" style="fill:#142A34">−1</text><text x="152" y="112" text-anchor="middle" font-size="11" fill="#142A34" style="fill:#142A34">1</text><text x="275" y="112" text-anchor="middle" font-size="11" fill="#142A34" style="fill:#142A34">4</text>`),
      principles: "Factorización por agrupación y diferencia de cuadrados.",
      justification: "Los coeficientes permiten agrupar en dos bloques que comparten el factor común (x − 4).",
      algebra: "x²(x − 4) − 1(x − 4) = (x − 4)(x² − 1) = (x − 4)(x − 1)(x + 1).",
      substitution: "Igualamos cada factor lineal a 0.",
      calculation: "x = 4, x = 1, x = −1.",
      dimensional: "Ecuación adimensional.",
      physical: "La curva cruza el eje horizontal exactamente en −1, 1 y 4.",
      resultTex: "\\{-1,\\, 1,\\, 4\\}",
      mistakes: ["Dividir entre (x − 4) y perder la raíz x = 4.", "Olvidar la raíz negativa de x² = 1."],
      alternative: "Teorema de raíces racionales (±1, ±2, ±4) con división sintética.",
    },
    guidedSteps: [
      { prompt: "Escribe las 3 raíces reales separadas por comas.", formulaTex: "x^3 - 4x^2 - x + 4 = 0", spec: { kind: "solution-set", answer: [-1, 1, 4] }, hint: "Agrupa como x²(x−4) − (x−4)." },
    ],
  },
  {
    id: "fi-ci-area",
    subjectId: "calculo-integral",
    subjectTitle: "Cálculo Integral",
    topic: "Área entre curvas",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Área encerrada entre y = x y y = x²",
    statement: "Calcula el área de la región acotada por las curvas y = x y y = x² en el primer cuadrante.",
    phases: {
      interpretation: "Encontrar el área positiva limitada entre una recta y una parábola.",
      data: "f(x) = x (superior en [0,1]), g(x) = x² (inferior en [0,1]).",
      unknowns: "Intersecciones y área A.",
      diagramSvg: mkSvg("Área entre curvas", `<line x1="40" y1="125" x2="320" y2="125" stroke="#64748B"/><line x1="60" y1="135" x2="60" y2="20" stroke="#64748B"/><line x1="60" y1="125" x2="260" y2="25" stroke="#0284C7" stroke-width="2.5"/><path d="M60,125 Q160,125 260,25" fill="none" stroke="#007A76" stroke-width="2.5"/><text x="275" y="28" font-size="12" fill="#142A34" style="fill:#142A34">(1,1)</text><text x="160" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#007A76" style="fill:#007A76">A = 1/6</text>`),
      principles: "A = ∫[a,b] (f_sup − f_inf) dx.",
      justification: "Igualamos x² = x para hallar límites de integración exactos: x = 0 y x = 1.",
      algebra: "A = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹.",
      substitution: "(1/2 − 1/3) − (0 − 0).",
      calculation: "3/6 − 2/6 = 1/6 ≈ 0.1667 u².",
      dimensional: "Unidades cuadradas de área (u²).",
      physical: "En [0,1] la recta queda por arriba de x², garantizando área positiva.",
      resultTex: "A = \\frac{1}{6}\\,\\mathrm{u^2}",
      mistakes: ["Invertir el orden y reportar −1/6.", "Usar límites arbitrarios sin resolver x = x²."],
      alternative: "Integrar respecto a y: ∫₀¹ (√y − y) dy = 2/3 − 1/2 = 1/6.",
    },
    guidedSteps: [
      { prompt: "Ingresa las dos abscisas de intersección separadas por coma.", formulaTex: "x^2 = x", spec: { kind: "solution-set", answer: [0, 1] }, hint: "Factoriza x(x−1) = 0." },
      { prompt: "Calcula el área total (puedes escribir 1/6).", formulaTex: "\\int_0^1 (x - x^2)\\,dx", spec: { type: "number", answer: "1/6", absoluteTolerance: 1e-3 }, hint: "1/2 − 1/3." },
    ],
  },
  {
    id: "fi-la-eigen",
    subjectId: "algebra-lineal",
    subjectTitle: "Álgebra Lineal",
    topic: "Valores propios",
    difficulty: "Media-alta",
    durationMin: 12,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Autovalores de una matriz simétrica 2×2",
    statement: "Determina los valores propios (autovalores) de la matriz A = [[4, 1], [1, 4]].",
    phases: {
      interpretation: "Encontrar los escalares λ tales que Av = λv admita vectores propios no nulos.",
      data: "A = [[4, 1], [1, 4]].",
      unknowns: "Conjunto de autovalores {λ₁, λ₂}.",
      diagramSvg: mkSvg("Ejes propios", `<line x1="180" y1="15" x2="180" y2="135" stroke="#CBD5E1"/><line x1="40" y1="75" x2="320" y2="75" stroke="#CBD5E1"/><line x1="100" y1="135" x2="260" y2="15" stroke="#007A76" stroke-width="2.5"/><line x1="120" y1="15" x2="240" y2="135" stroke="#D97706" stroke-width="2.5"/><text x="266" y="26" font-size="11" fill="#007A76" style="fill:#007A76">λ=5</text><text x="246" y="132" font-size="11" fill="#D97706" style="fill:#D97706">λ=3</text>`),
      principles: "det(A − λI) = 0; invariantes tr(A) = Σλ y det(A) = Πλ.",
      justification: "Los vectores v no nulos existen solo cuando A − λI es singular.",
      algebra: "(4 − λ)² − 1 = 0 ⇒ λ² − 8λ + 15 = 0 ⇒ (λ − 3)(λ − 5) = 0.",
      substitution: "Comprobación: tr(A) = 4+4 = 8 = 3+5; det(A) = 16−1 = 15 = 3×5.",
      calculation: "λ₁ = 3, λ₂ = 5.",
      dimensional: "Escalares adimensionales.",
      physical: "Por ser simétrica real, sus autovalores son reales y sus vectores propios son ortogonales.",
      resultTex: "\\lambda \\in \\{3,\\, 5\\}",
      mistakes: ["Escribir det(A + λI) en vez de det(A − λI)."],
      alternative: "Usar directamente suma = traza (8) y producto = determinante (15).",
    },
    guidedSteps: [
      { prompt: "Determina los dos autovalores separados por coma.", formulaTex: "\\det(A - \\lambda I) = 0", spec: { kind: "solution-set", answer: [3, 5] }, hint: "(4−λ)² = 1." },
    ],
  },
  {
    id: "fi-cv-grad",
    subjectId: "calculo-vectorial",
    subjectTitle: "Cálculo Vectorial",
    topic: "Gradiente",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Vector gradiente de un campo escalar",
    statement: "Sea T(x, y) = 2x² + 3y² una temperatura en el plano. Calcula el vector gradiente ∇T en el punto P(1, −2).",
    phases: {
      interpretation: "Encontrar la dirección y magnitud de máximo crecimiento de la temperatura en P.",
      data: "T(x, y) = 2x² + 3y², punto P(1, −2).",
      unknowns: "∇T(1, −2) = [∂T/∂x, ∂T/∂y].",
      diagramSvg: mkSvg("Gradiente y curvas de nivel", `<ellipse cx="180" cy="75" rx="110" ry="50" fill="none" stroke="#008B87" stroke-width="1.8"/><ellipse cx="180" cy="75" rx="70" ry="32" fill="none" stroke="#0284C7" stroke-width="1.8"/><line x1="220" y1="100" x2="265" y2="128" stroke="#D97706" stroke-width="3"/><circle cx="220" cy="100" r="4" fill="#142A34"/><text x="272" y="130" font-size="11" font-weight="700" fill="#D97706" style="fill:#D97706">∇T</text>`),
      principles: "∇T = (∂T/∂x)i + (∂T/∂y)j.",
      justification: "El gradiente es perpendicular a la curva isotérmica y apunta hacia mayor temperatura.",
      algebra: "∂T/∂x = 4x; ∂T/∂y = 6y.",
      substitution: "En (1, −2): ∂T/∂x = 4(1) = 4; ∂T/∂y = 6(−2) = −12.",
      calculation: "∇T(1, −2) = [4, −12].",
      dimensional: "Unidades de temperatura por unidad de longitud (K/m o °C/m).",
      physical: "En P la temperatura crece más rápido alejándose del origen.",
      resultTex: "\\nabla T(1,-2) = (4,\\, -12)",
      mistakes: ["Evaluar el punto antes de derivar.", "Olvidar el signo negativo en y."],
      alternative: "Verificar derivadas direccionales en las direcciones canónicas i y j.",
    },
    guidedSteps: [
      { prompt: "Escribe el vector gradiente [∂T/∂x, ∂T/∂y] en P(1, −2).", formulaTex: "\\nabla T(1,-2)", spec: { kind: "vector", answer: [4, -12] }, hint: "Deriva respecto a x y luego respecto a y." },
    ],
  },
  {
    id: "fi-edo-first",
    subjectId: "ecuaciones-diferenciales",
    subjectTitle: "Ecuaciones Diferenciales",
    topic: "EDO de primer orden",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Enfriamiento exponencial con condición inicial",
    statement: "Resuelve la ecuación diferencial dy/dt = −2y con la condición inicial y(0) = 5.",
    phases: {
      interpretation: "Encontrar la función y(t) cuya tasa de decaimiento es proporcional a su valor actual.",
      data: "dy/dt = −2y, y(0) = 5.",
      unknowns: "Solución particular y(t).",
      diagramSvg: mkSvg("Decaimiento exponencial", `<line x1="40" y1="125" x2="320" y2="125" stroke="#64748B"/><line x1="40" y1="125" x2="40" y2="20" stroke="#64748B"/><path d="M40,30 Q100,105 310,122" fill="none" stroke="#007A76" stroke-width="3"/><text x="48" y="34" font-size="12" fill="#142A34" style="fill:#142A34">y(0)=5</text>`),
      principles: "Separación de variables o factor integrante.",
      justification: "Es una EDO lineal homogénea con coeficientes constantes.",
      algebra: "dy/y = −2 dt ⇒ ln|y| = −2t + C ⇒ y(t) = C₁ e^{−2t}.",
      substitution: "y(0) = C₁ e⁰ = 5 ⇒ C₁ = 5.",
      calculation: "y(t) = 5 e^{−2t}.",
      dimensional: "t en s (o adimensional); el exponente −2t es adimensional.",
      physical: "La constante de tiempo es τ = 1/2 = 0.5.",
      resultTex: "y(t) = 5e^{-2t}",
      mistakes: ["Poner signo positivo +2t.", "Dejar la constante C sin aplicar y(0)=5."],
      alternative: "Transformada de Laplace: sY − 5 = −2Y ⇒ Y(s) = 5/(s+2).",
    },
    guidedSteps: [
      { prompt: "Escribe y(t) (sintaxis: 5*exp(-2*t)).", formulaTex: "y'(t) + 2y(t) = 0,\\; y(0)=5", spec: { kind: "ode", variable: "t", residualFn: (_t, y, yp) => yp + 2 * y, initialConditions: [{ x: 0, order: 0, value: 5 }], points: [0.1, 0.5, 1.0], tol: 1e-2 }, hint: "Forma general C·exp(−2*t)." },
    ],
  },
  {
    id: "fi-mec-incline",
    subjectId: "cinematica-dinamica",
    subjectTitle: "Cinemática y Dinámica",
    topic: "Leyes de Newton",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Bloque en rampa de 30° sin fricción",
    statement: "Un bloque de 4 kg se suelta desde el reposo en una rampa lisa inclinada 30°. Calcula su aceleración en m/s² (g = 9.81 m/s²).",
    phases: {
      interpretation: "Solo actúa la componente del peso paralela a la rampa (fricción nula).",
      data: "m = 4 kg, θ = 30°, μ = 0, g = 9.81 m/s².",
      unknowns: "Aceleración a (m/s²).",
      diagramSvg: mkSvg("DCL plano liso", `<polygon points="60,120 290,120 290,35" fill="#E2EFEF" stroke="#007A76" stroke-width="2"/><rect x="165" y="55" width="38" height="24" transform="rotate(-20 184 67)" fill="#0284C7"/><line x1="184" y1="67" x2="184" y2="115" stroke="#E04F5F" stroke-width="2.5"/><text x="192" y="106" font-size="11" fill="#E04F5F" style="fill:#E04F5F">mg</text>`),
      principles: "ΣF_x = m·a; sin(30°) = 0.5.",
      justification: "La normal cancela mg·cos(30°); solo acelera mg·sin(30°).",
      algebra: "a = g·sin(θ).",
      substitution: "a = 9.81 × sin(30°) = 9.81 × 0.5.",
      calculation: "a = 4.905 m/s².",
      dimensional: "[g] = m/s², [sin θ] = 1 ⇒ [a] = m/s².",
      physical: "En plano liso la aceleración no depende de la masa del bloque.",
      resultTex: "a = 4.905\\,\\mathrm{m/s^2}",
      mistakes: ["Multiplicar por la masa al final.", "Usar cos(30°) en lugar de sin(30°)."],
      alternative: "Conservación de energía en un desplazamiento d: v² = 2gd·sin(30°) ⇒ a = g·sin(30°).",
    },
    guidedSteps: [
      { prompt: "Calcula la aceleración (puedes incluir unidad m/s^2).", formulaTex: "a = g\\sin(30^\\circ)", spec: { kind: "units", answer: 4.905, unit: "m/s^2", relTol: 0.01 }, hint: "9.81 × 0.5." },
    ],
  },
  {
    id: "fi-em-circuit",
    subjectId: "electricidad-magnetismo",
    subjectTitle: "Electricidad y Magnetismo",
    topic: "Circuitos DC",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Divisor de corriente en paralelo",
    statement: "Dos resistores R₁ = 6 Ω y R₂ = 6 Ω se conectan en paralelo a una batería de 12 V. Obtén la resistencia equivalente y la corriente total.",
    phases: {
      interpretation: "Ambos resistores comparten el mismo voltaje de 12 V.",
      data: "V = 12 V, R₁ = 6 Ω, R₂ = 6 Ω.",
      unknowns: "R_eq (Ω) e I_total (A).",
      diagramSvg: mkSvg("Circuito en paralelo", `<rect x="70" y="30" width="220" height="90" fill="none" stroke="#007A76" stroke-width="2.5"/><line x1="180" y1="30" x2="180" y2="120" stroke="#0284C7" stroke-width="2.5"/><rect x="166" y="55" width="28" height="40" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/><rect x="276" y="55" width="28" height="40" fill="#FFFFFF" stroke="#007A76" stroke-width="2"/><text x="60" y="80" text-anchor="end" font-size="11" fill="#142A34" style="fill:#142A34">12V</text><text x="160" y="79" text-anchor="end" font-size="10" fill="#142A34" style="fill:#142A34">6Ω</text><text x="310" y="79" font-size="10" fill="#142A34" style="fill:#142A34">6Ω</text>`),
      principles: "1/R_eq = 1/R₁ + 1/R₂; Ley de Ohm I = V/R_eq.",
      justification: "Dos ramas idénticas ofrecen el doble de caminos para la carga.",
      algebra: "R_eq = (R₁R₂)/(R₁+R₂) = 36/12.",
      substitution: "R_eq = 3 Ω; I = 12 V / 3 Ω.",
      calculation: "I_total = 4 A (2 A por cada rama).",
      dimensional: "V/Ω = A. Verificado.",
      physical: "La resistencia equivalente siempre es menor que la rama menor.",
      resultTex: "R_{eq} = 3\\,\\Omega,\\quad I_{tot} = 4\\,\\mathrm{A}",
      mistakes: ["Sumar 6 + 6 = 12 Ω como si fuera serie."],
      alternative: "Por Kirchhoff: I₁ = 2 A, I₂ = 2 A ⇒ I_tot = I₁ + I₂ = 4 A.",
    },
    guidedSteps: [
      { prompt: "¿Cuánto vale R_eq en Ω?", formulaTex: "R_{eq} = (R_1 \\parallel R_2)", spec: { kind: "units", answer: 3, unit: "ohm" }, hint: "1/6 + 1/6 = 2/6." },
      { prompt: "¿Cuál es la corriente total en A?", formulaTex: "I_{tot} = V / R_{eq}", spec: { kind: "units", answer: 4, unit: "A" }, hint: "12 / 3." },
    ],
  },
  {
    id: "fi-thermo-pv",
    subjectId: "termodinamica",
    subjectTitle: "Termodinámica",
    topic: "Primera Ley y trabajo P-V",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Trabajo de expansión isobárica",
    statement: "Un gas se expande a presión constante de 200 kPa desde 2 L hasta 7 L. Determina el trabajo realizado por el gas en joules (o kilojoules).",
    phases: {
      interpretation: "Proceso isobárico con ΔV = 5 L.",
      data: "P = 200 kPa, V₁ = 2 L, V₂ = 7 L.",
      unknowns: "W (J o kJ).",
      diagramSvg: mkSvg("Proceso isobárico", `<line x1="50" y1="125" x2="320" y2="125" stroke="#64748B"/><line x1="50" y1="125" x2="50" y2="20" stroke="#64748B"/><rect x="95" y="55" width="160" height="70" fill="rgba(0,139,135,0.22)" stroke="#007A76" stroke-width="2"/><text x="175" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="#142A34" style="fill:#142A34">W = 1000 J</text>`),
      principles: "W = ∫ P dV = P·(V₂ − V₁).",
      justification: "A presión constante la integral se reduce al área de un rectángulo.",
      algebra: "ΔV = 7 − 2 = 5 L = 0.005 m³; P = 200 000 Pa.",
      substitution: "W = 200 000 Pa × 0.005 m³.",
      calculation: "W = 1000 J = 1 kJ.",
      dimensional: "Pa·m³ = (N/m²)·m³ = N·m = J.",
      physical: "W > 0 porque el sistema se expande y entrega energía mecánica.",
      resultTex: "W = 1000\\,\\mathrm{J} = 1\\,\\mathrm{kJ}",
      mistakes: ["Omitir la conversión de L a m³."],
      alternative: "Regla rápida: 1 kPa·L = 1 J.",
    },
    guidedSteps: [
      { prompt: "Ingresa el trabajo realizado (ej. 1000 J o 1 kJ).", formulaTex: "W = P\\Delta V", spec: { kind: "units", answer: 1000, unit: "J" }, hint: "200 kPa × 5 L = 1000 J." },
    ],
  },
  {
    id: "fi-prob-bayes",
    subjectId: "probabilidad",
    subjectTitle: "Probabilidad",
    topic: "Teorema de Bayes",
    difficulty: "Media",
    durationMin: 10,
    originTag: "Original tipo examen FI · Verificado por Quetzal Academy",
    title: "Diagnóstico de sensor en planta",
    statement: "La máquina A produce 60% de las piezas (2% defectuosas) y la máquina B el 40% (5% defectuosas). Si se elige una pieza al azar, calcula la probabilidad total de que sea defectuosa.",
    phases: {
      interpretation: "Aplicar ley de probabilidad total sobre una partición binaria {A, B}.",
      data: "P(A)=0.6, P(B)=0.4, P(D|A)=0.02, P(D|B)=0.05.",
      unknowns: "P(D).",
      diagramSvg: mkSvg("Árbol de probabilidad", `<line x1="40" y1="75" x2="150" y2="40" stroke="#007A76" stroke-width="2"/><line x1="40" y1="75" x2="150" y2="110" stroke="#0284C7" stroke-width="2"/><text x="160" y="44" font-size="11" fill="#142A34" style="fill:#142A34">A (0.6) → D (0.02)</text><text x="160" y="114" font-size="11" fill="#142A34" style="fill:#142A34">B (0.4) → D (0.05)</text>`),
      principles: "P(D) = P(A)P(D|A) + P(B)P(D|B).",
      justification: "A y B son mutuamente excluyentes y cubren 100% de la producción.",
      algebra: "P(D) = 0.6(0.02) + 0.4(0.05).",
      substitution: "0.012 + 0.020.",
      calculation: "P(D) = 0.032 (3.2%).",
      dimensional: "Adimensional en [0, 1].",
      physical: "Aunque B produce menos piezas, aporta más defectos (0.020 vs 0.012).",
      resultTex: "P(D) = 0.032",
      mistakes: ["Promediar 0.02 y 0.05 sin ponderar."],
      alternative: "Pensar en 1000 piezas: 600×0.02 = 12 defectos de A; 400×0.05 = 20 de B; total 32/1000.",
    },
    guidedSteps: [
      { prompt: "Escribe P(D) en forma decimal.", formulaTex: "P(D) = P(A)P(D|A)+P(B)P(D|B)", spec: { type: "number", answer: "0.032", absoluteTolerance: 5e-4 }, hint: "0.012 + 0.020." },
    ],
  },
];

export function getFiProblem(id) {
  return FI_EXAM_PROBLEMS.find((p) => p.id === id) || FI_EXAM_PROBLEMS[0];
}

export function buildRealExam({ subjectId = "all", count = 6, minutes = 20, durationMin = null } = {}) {
  const mins = Number(durationMin ?? minutes) || 20;
  const pool = questions
    .filter((q) => {
      if (subjectId === "all") return true;
      return q.id.startsWith(subjectId.slice(0, 4)) || q.lesson === subjectId;
    })
    .slice(0, Math.max(count * 3, 20));
  const selected = (pool.length >= count ? pool : questions).slice(0, count);
  return {
    id: `realexam-${Date.now()}`,
    subjectId,
    durationMin: mins,
    startedAt: Date.now(),
    endAt: Date.now() + mins * 60000,
    pool: selected.map((q) => q.id),
    answers: {},
    index: 0,
    finished: false,
  };
}

export function gradeRealExam(examState) {
  const results = (examState.pool || []).map((id) => {
    const q = findQuestion(id);
    if (!q) return { id, ok: false, lesson: "unknown" };
    const raw = examState.answers?.[id] || "";
    const check = verifyUnified(q, raw);
    return { id, lesson: q.lesson, ok: Boolean(check.ok), raw, expected: q.answer, feedback: check.feedback };
  });
  const score = results.filter((r) => r.ok).length;
  const byCompetency = {};
  for (const r of results) {
    byCompetency[r.lesson] ??= { total: 0, correct: 0 };
    byCompetency[r.lesson].total++;
    if (r.ok) byCompetency[r.lesson].correct++;
  }
  return {
    score,
    total: results.length,
    pct: results.length ? Math.round((100 * score) / results.length) : 0,
    results,
    byCompetency,
    weakLessons: Object.entries(byCompetency).filter(([, v]) => v.correct < v.total).map(([k]) => k),
  };
}

export function buildRecoveryActivities(state, weakLessonIds = []) {
  const ids = weakLessonIds.length
    ? weakLessonIds
    : [...new Set(Object.entries(state?.questions || {}).filter(([, q]) => q.needsReview).map(([id]) => id.split("-")[0]))];
  return ids.slice(0, 6).map((lid) => ({
    lessonId: lid,
    title: `Recuperar fundamentos de ${findLesson(lid)?.title || lid}`,
    href: `#lesson/${lid}`,
    actionLabel: "Estudiar y practicar",
  }));
}

/**
 * Procesa texto/LaTeX importado por el estudiante (o metadatos de archivo PDF/imagen).
 * NUNCA inventa texto ilegible ni soluciones no verificadas.
 */
export function parseImportedDocument({ filename = "documento.txt", rawText = "", mimeType = "text/plain" } = {}) {
  const isImage = mimeType.startsWith("image/");
  const isPdf = mimeType === "application/pdf" || /\.pdf$/i.test(filename);
  const text = String(rawText || "").trim();

  if (!text) {
    return {
      ok: false,
      filename,
      mimeType,
      requiresManualTranscription: true,
      notice: isImage
        ? "Imagen recibida. El reconocimiento óptico (OCR) no se ejecuta automáticamente en modo offline sin modelo externo; transcribe o pega el enunciado abajo para editarlo y verificarlo."
        : isPdf
          ? "PDF recibido. Si es un PDF escaneado o con ecuaciones vectoriales, pega el texto extraído aquí abajo antes de procesarlo. Quetzal Academy no inventa contenido ilegible."
          : "No se detectó texto. Pega los enunciados de tus problemas.",
      detectedProblems: [],
    };
  }

  // Separa bloques numerados como "1.", "2)", "Problema 1:"
  const chunks = text
    .split(/(?=(?:^|\n)\s*(?:Problema\s+\d+[:.)]?|\d+[\).]\s))/i)
    .map((c) => c.trim())
    .filter((c) => c.length >= 6);

  const detectedProblems = (chunks.length ? chunks : [text]).map((chunk, i) => ({
    index: i + 1,
    text: chunk,
    hasEquationHint: /[=^√∫∑∂]|\\[a-z]+/.test(chunk),
    verified: false,
  }));

  return {
    ok: true,
    filename,
    mimeType,
    requiresManualTranscription: false,
    notice: "Revisa y edita símbolos, exponentes, matrices y ecuaciones antes de guardar o resolver. Ninguna solución se genera sin verificación.",
    detectedProblems,
  };
}
