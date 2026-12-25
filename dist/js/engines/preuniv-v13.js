// 9 módulos de fundamentos preuniversitarios para el Modo Desde Cero (V13).
// Todos los ejercicios son originales, verificables con math.js verify() y sin fugas TeX.
import { escapeHTML as esc } from "../rendering.js?v=14.0.0";

const T = String.raw;

const num = (id, prompt, formula, answer, hint, explain) => ({
  id,
  type: "number",
  prompt,
  formula,
  answer: String(answer),
  hint,
  explain,
});

const ch = (id, prompt, formula, options, answer, hint, explain) => ({
  id,
  type: "choice",
  prompt,
  formula,
  options,
  answer: String(answer),
  hint,
  explain,
});

export const PREUNIV_MODULES = [
  {
    id: "aritmetica",
    title: "Aritmética y signos",
    tagline: "Jerarquía de operaciones, negativos y potencias sin tropiezos.",
    curiosity: "¿Por qué -3² y (-3)² dan resultados con signo opuesto?",
    visualKind: "numberline",
    intuition: "Piensa en la jerarquía como un acuerdo para leer una receta en orden: primero paréntesis, luego potencias, después multiplicaciones/divisiones y al final sumas/restas. El signo menos fuera del paréntesis se aplica al final.",
    rules: [
      T`-3^2 = -(3\cdot 3) = -9`,
      T`(-3)^2 = (-3)(-3) = +9`,
      T`a(b+c) = ab + ac`,
    ],
    worked: {
      prompt: T`Evalúa \(2 + 3\cdot(-4)^2 - 10\).`,
      steps: [
        ["Paréntesis y potencia", T`(-4)^2 = 16`],
        ["Multiplicación", T`3\cdot 16 = 48`],
        ["Sumas y restas", T`2 + 48 - 10 = 40`],
      ],
    },
    exercises: [
      num("puarit-1", "Calcula el resultado respetando la jerarquía de operaciones.", T`4 + 3\cdot 5`, 19, "Multiplica primero tres por cinco.", "Tres por cinco es quince; más cuatro es diecinueve."),
      num("puarit-2", "Calcula con cuidado el signo de la potencia.", T`-2^2 + 10`, 6, "La potencia afecta solo al dos, no al signo menos.", "Menos cuatro más diez es seis."),
      num("puarit-3", "Evalúa la expresión con paréntesis.", T`(-3)^2 - 5`, 4, "Multiplica menos tres por menos tres primero.", "Nueve menos cinco es cuatro."),
    ],
  },
  {
    id: "fracciones",
    title: "Fracciones y razones",
    tagline: "Suma, producto, simplificación y porcentajes claros.",
    curiosity: "¿Por qué sumar un medio más un tercio no da dos quintos?",
    visualKind: "fractionbar",
    intuition: "Solo puedes sumar pedazos del mismo tamaño. Buscar el denominador común es cortar ambas barras en rebanadas iguales antes de contarlas juntas.",
    rules: [
      T`\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}`,
      T`\frac{a}{b}\cdot\frac{c}{d} = \frac{ac}{bd}`,
      T`\frac{a}{b}\div\frac{c}{d} = \frac{ad}{bc}`,
    ],
    worked: {
      prompt: T`Suma \(\frac{1}{2} + \frac{1}{3}\).`,
      steps: [
        ["Denominador común", T`\mathrm{mcm}(2,3) = 6`],
        ["Reescribir en sextos", T`\frac{3}{6} + \frac{2}{6}`],
        ["Sumar numeradores", T`\frac{5}{6}`],
      ],
    },
    exercises: [
      num("pufrac-1", "Calcula el valor decimal exacto de la suma.", T`\frac{1}{2} + \frac{1}{4}`, 0.75, "Convierte un medio a cuartos.", "Dos cuartos más un cuarto son tres cuartos (0.75)."),
      num("pufrac-2", "Calcula el quince por ciento de doscientos.", T`0.15 \cdot 200`, 30, "Diez por ciento es veinte y cinco por ciento es diez.", "Veinte más diez son treinta."),
      ch("pufrac-3", "¿Cuál es el resultado de dividir tres entre un medio?", T`3 \div \frac{1}{2}`, ["6", "1.5", "3"], 0, "Pregunta cuántas mitades caben en tres enteros.", "En cada entero caben dos mitades; en tres caben seis."),
    ],
  },
  {
    id: "algebra_base",
    title: "Álgebra y factorización",
    tagline: "Productos notables, términos semejantes y simplificación segura.",
    curiosity: "¿Por qué el cuadrado de una suma siempre tiene un término extra en medio?",
    visualKind: "area-square",
    intuition: "Un cuadrado de lado (a + b) contiene dos cuadrados (a² y b²) más dos rectángulos iguales de área ab. Por eso nunca puedes omitir el doble producto.",
    rules: [
      T`(a+b)^2 = a^2 + 2ab + b^2`,
      T`a^2 - b^2 = (a-b)(a+b)`,
      T`x^m \cdot x^n = x^{m+n}`,
    ],
    worked: {
      prompt: T`Factoriza \(x^2 - 9\).`,
      steps: [
        ["Reconocer diferencia de cuadrados", T`x^2 - 3^2`],
        ["Aplicar binomios conjugados", T`(x-3)(x+3)`],
      ],
    },
    exercises: [
      num("pualg-1", "Si x vale cuatro, ¿cuánto vale el binomio al cuadrado?", T`(x+1)^2,\quad x=4`, 25, "Sustituye cuatro y eleva cinco al cuadrado.", "Cinco al cuadrado es veinticinco."),
      ch("pualg-2", "¿Cuál es la factorización correcta de la diferencia de cuadrados?", T`x^2 - 16`, ["(x-4)(x+4)", "(x-4)²", "(x-8)(x+2)"], 0, "Busca dos raíces opuestas.", "Binomios conjugados dan x² - 16."),
      num("pualg-3", "¿Qué exponente queda al simplificar el producto de potencias?", T`x^3 \cdot x^4 = x^{?}`, 7, "Con la misma base, los exponentes se suman.", "Tres más cuatro es siete."),
    ],
  },
  {
    id: "despejes",
    title: "Despejes y ecuaciones",
    tagline: "Aísla cualquier variable con operaciones inversas equilibradas.",
    curiosity: "¿Cómo desarmar una fórmula física sin memorizar tres versiones distintas?",
    visualKind: "balance",
    intuition: "Una ecuación es una balanza en equilibrio. Para dejar sola a la incógnita, deshaz las operaciones en orden inverso haciendo exactamente lo mismo en ambos platillos.",
    rules: [
      T`ax + b = c \implies x = \frac{c-b}{a}`,
      T`v = \frac{d}{t} \implies t = \frac{d}{v}`,
    ],
    worked: {
      prompt: T`Despeja \(x\) en \(3x - 7 = 8\).`,
      steps: [
        ["Sumar siete en ambos lados", T`3x = 15`],
        ["Dividir entre tres", T`x = 5`],
      ],
    },
    exercises: [
      num("pudes-1", "Encuentra el valor de x que mantiene el equilibrio.", T`2x + 5 = 17`, 6, "Resta cinco y luego divide entre dos.", "Dos equis es doce, así que equis es seis."),
      num("pudes-2", "En la relación velocidad-distancia-tiempo, halla el tiempo.", T`d = v\cdot t,\quad d=120,\; v=30`, 4, "Divide la distancia entre la velocidad.", "Ciento veinte entre treinta es cuatro."),
      num("pudes-3", "Despeja el valor de y.", T`\frac{y}{4} - 1 = 2`, 12, "Suma uno primero y luego multiplica por cuatro.", "Tres por cuatro es doce."),
    ],
  },
  {
    id: "trigonometria",
    title: "Trigonometría y ángulo",
    tagline: "Seno, coseno, tangente, triángulo rectángulo y radianes.",
    curiosity: "¿Por qué en cálculo casi siempre se usan radianes en vez de grados?",
    visualKind: "unitcircle",
    intuition: "En el círculo de radio 1, el coseno es tu sombra horizontal y el seno es tu altura vertical. El radián mide directamente la longitud del arco recorrido sobre ese círculo.",
    rules: [
      T`\sin^2\theta + \cos^2\theta = 1`,
      T`\pi\;\mathrm{rad} = 180^\circ`,
      T`\tan\theta = \frac{\sin\theta}{\cos\theta}`,
    ],
    worked: {
      prompt: T`Convierte \(60^\circ\) a radianes.`,
      steps: [
        ["Multiplicar por el factor", T`60^\circ \cdot \frac{\pi}{180^\circ}`],
        ["Simplificar", T`\frac{\pi}{3}\;\mathrm{rad}`],
      ],
    },
    exercises: [
      num("putrig-1", "¿Cuánto vale el seno de treinta grados?", T`\sin(30^\circ)`, 0.5, "En un triángulo 30-60-90 el cateto opuesto es la mitad de la hipotenusa.", "Vale cero punto cinco."),
      num("putrig-2", "¿A cuántos grados equivale pi medios radianes?", T`\frac{\pi}{2}\;\mathrm{rad}`, 90, "Si pi es ciento ochenta grados, toma la mitad.", "Noventa grados."),
      num("putrig-3", "Si los catetos valen tres y cuatro, halla la hipotenusa.", T`c=\sqrt{3^2+4^2}`, 5, "Usa el teorema de Pitágoras.", "Raíz de veinticinco es cinco."),
    ],
  },
  {
    id: "geometria",
    title: "Geometría analítica básica",
    tagline: "Pendiente, distancia entre puntos, rectas y áreas clave.",
    curiosity: "¿Cómo saber si dos rampas tienen la misma inclinación sin medir el ángulo?",
    visualKind: "slope-triangle",
    intuition: "La pendiente divide lo que subes entre lo que avanzas horizontalmente. Una recta completa queda fijada con solo un punto y esa inclinación.",
    rules: [
      T`m = \frac{y_2 - y_1}{x_2 - x_1}`,
      T`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}`,
      T`y = mx + b`,
    ],
    worked: {
      prompt: T`Halla la pendiente entre \((1,2)\) y \((4,8)\).`,
      steps: [
        ["Restar coordenadas", T`m = \frac{8-2}{4-1} = \frac{6}{3}`],
        ["Simplificar", T`m = 2`],
      ],
    },
    exercises: [
      num("pugeo-1", "Calcula la pendiente de la recta que pasa por (0,1) y (2,5).", T`m=\frac{5-1}{2-0}`, 2, "Divide el cambio vertical entre el horizontal.", "Cuatro entre dos es dos."),
      num("pugeo-2", "Calcula el área de un triángulo de base diez y altura seis.", T`A=\frac{b\cdot h}{2}`, 30, "No olvides dividir entre dos.", "Sesenta entre dos es treinta."),
      num("pugeo-3", "Calcula la distancia entre (0,0) y (6,8).", T`d=\sqrt{6^2+8^2}`, 10, "Aplica Pitágoras con seis y ocho.", "Raíz de cien es diez."),
    ],
  },
  {
    id: "funciones",
    title: "Funciones y dominio",
    tagline: "Entradas, salidas, restricciones y lectura rápida de gráficas.",
    curiosity: "¿Por qué una función no puede tener dos alturas distintas para la misma x?",
    visualKind: "function-machine",
    intuition: "Una función es una máquina predecible: cada entrada x válida produce exactamente una salida f(x). El dominio son las entradas que no rompen la máquina (sin dividir entre cero ni raíces negativas en reales).",
    rules: [
      T`\frac{1}{x} \implies x \ne 0`,
      T`\sqrt{x} \implies x \ge 0`,
      T`\ln(x) \implies x > 0`,
    ],
    worked: {
      prompt: T`Halla el dominio de \(f(x)=\sqrt{x-3}\).`,
      steps: [
        ["Exigir radicando no negativo", T`x - 3 \ge 0`],
        ["Despejar", T`x \ge 3`],
      ],
    },
    exercises: [
      num("pufun-1", "Evalúa la función en x igual a tres.", T`f(x)=x^2+2,\quad f(3)`, 11, "Eleva tres al cuadrado y suma dos.", "Nueve más dos es once."),
      ch("pufun-2", "¿Qué valor de x queda prohibido en el dominio de esta fracción?", T`f(x)=\frac{5}{x-4}`, ["x = 4", "x = 0", "x = 5"], 0, "Iguala el denominador a cero.", "En x igual a cuatro se divide entre cero."),
      num("pufun-3", "Si f(x)=2x-1 y g(x)=x+3, halla el valor de g(f(2)).", T`g(f(2))`, 6, "Primero calcula f(2) y mete ese resultado en g.", "f(2) es tres; g(3) es seis."),
    ],
  },
  {
    id: "notacion",
    title: "Notación matemática",
    tagline: "Lee sumatorias, intervalos, desigualdades y vectores sin intimidarte.",
    curiosity: "¿Por qué los libros condensan una suma de cien términos en un solo símbolo?",
    visualKind: "sigma-blocks",
    intuition: "Los símbolos matemáticos son atajos taquigráficos. La sigma grande significa «repite y suma»; el intervalo [a, b] incluye sus extremos y (a, b) los excluye.",
    rules: [
      T`\sum_{k=1}^{4} k = 1 + 2 + 3 + 4 = 10`,
      T`x \in [a, b) \iff a \le x < b`,
      T`\forall x \text{ = «para todo x»}`,
    ],
    worked: {
      prompt: T`Desarrolla \(\sum_{k=1}^{3} 2k\).`,
      steps: [
        ["Sustituir k = 1, 2, 3", T`2(1) + 2(2) + 2(3)`],
        ["Sumar", T`2 + 4 + 6 = 12`],
      ],
    },
    exercises: [
      num("punot-1", "Calcula el valor exacto de la sumatoria.", T`\sum_{k=1}^{4} k`, 10, "Suma uno más dos más tres más cuatro.", "Diez."),
      ch("punot-2", "¿Qué significa el intervalo semiabierto [2, 5)?", T`x\in[2,5)`, ["Incluye el 2 y excluye el 5", "Excluye el 2 e incluye el 5", "Incluye ambos extremos"], 0, "Corchete incluye; paréntesis excluye.", "El dos sí pertenece y el cinco no."),
      num("punot-3", "Evalúa la suma de cuadrados desde k igual a uno hasta tres.", T`\sum_{k=1}^{3} k^2`, 14, "Suma uno, cuatro y nueve.", "Catorce."),
    ],
  },
  {
    id: "unidades",
    title: "Unidades y conversiones",
    tagline: "Prefijos SI, potencias de diez y análisis dimensional antes de calcular.",
    curiosity: "¿Por qué mezclar milímetros con metros arruina incluso una fórmula perfecta?",
    visualKind: "scale-ladder",
    intuition: "Convertir unidades es multiplicar por un «uno disfrazado» (por ejemplo, 1 km / 1000 m = 1) hasta que se cancelen las unidades antiguas y sobreviva la buscada.",
    rules: [
      T`1\,\mathrm{km} = 10^3\,\mathrm{m},\quad 1\,\mathrm{cm} = 10^{-2}\,\mathrm{m}`,
      T`1\,\mathrm{mA} = 10^{-3}\,\mathrm{A},\quad 1\,\mathrm{kW} = 10^3\,\mathrm{W}`,
    ],
    worked: {
      prompt: T`Convierte \(2.5\,\mathrm{km}\) a metros.`,
      steps: [
        ["Multiplicar por el factor unitario", T`2.5\,\mathrm{km}\cdot\frac{1000\,\mathrm{m}}{1\,\mathrm{km}}`],
        ["Resultado", T`2500\,\mathrm{m}`],
      ],
    },
    exercises: [
      num("puuni-1", "Convierte tres punto cinco kilómetros a metros.", T`3.5\,\mathrm{km}\to\mathrm{m}`, 3500, "Multiplica por mil.", "Tres mil quinientos metros."),
      num("puuni-2", "Convierte quinientos mililitros a litros.", T`500\,\mathrm{mL}\to\mathrm{L}`, 0.5, "Divide entre mil.", "Cero punto cinco litros."),
      num("puuni-3", "Convierte dos horas a minutos.", T`2\,\mathrm{h}\to\mathrm{min}`, 120, "Sesenta minutos por hora.", "Ciento veinte minutos."),
    ],
  },
];

export const getPreunivModule = (id) => PREUNIV_MODULES.find((m) => m.id === id) || null;

export function renderPreunivVisual(kind) {
  const wrap = (inner, label) =>
    `<svg class="pu-mini-svg" viewBox="0 0 360 110" role="img" aria-label="${esc(label)}"><rect width="360" height="110" rx="12" fill="#F5FBFB" stroke="#D6E2E6"/>${inner}</svg>`;

  if (kind === "numberline") {
    return wrap(
      `<line x1="28" y1="62" x2="332" y2="62" stroke="#142A34" stroke-width="2"/>
       ${[-3,-2,-1,0,1,2,3].map((n) => {
         const x = 180 + n * 42;
         return `<line x1="${x}" y1="56" x2="${x}" y2="68" stroke="#142A34" stroke-width="1.6"/>
           <text x="${x}" y="86" text-anchor="middle" font-size="11" fill="#4A606B">${n}</text>`;
       }).join("")}
       <circle cx="54" cy="62" r="6" fill="#E04F5F"/>
       <circle cx="306" cy="62" r="6" fill="#007A76"/>
       <text x="54" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#E04F5F">-3</text>
       <text x="306" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#007A76">+3</text>`,
      "Recta numérica con números negativos y positivos",
    );
  }
  if (kind === "fractionbar") {
    return wrap(
      `<rect x="30" y="24" width="150" height="26" rx="4" fill="#14B8A6" fill-opacity="0.35" stroke="#007A76"/>
       <rect x="180" y="24" width="150" height="26" rx="4" fill="#E7F0F3" stroke="#94A3B8"/>
       <text x="105" y="41" text-anchor="middle" font-size="12" font-weight="700" fill="#142A34">1/2 = 3/6</text>
       <rect x="30" y="64" width="100" height="26" rx="4" fill="#0284C7" fill-opacity="0.3" stroke="#0284C7"/>
       <rect x="130" y="64" width="200" height="26" rx="4" fill="#E7F0F3" stroke="#94A3B8"/>
       <text x="80" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#142A34">1/3 = 2/6</text>`,
      "Comparación visual de barras fraccionarias",
    );
  }
  if (kind === "area-square") {
    return wrap(
      `<rect x="118" y="16" width="52" height="52" fill="#14B8A6" fill-opacity="0.35" stroke="#007A76"/>
       <rect x="170" y="16" width="32" height="52" fill="#FEF3C7" stroke="#D97706"/>
       <rect x="118" y="68" width="52" height="32" fill="#FEF3C7" stroke="#D97706"/>
       <rect x="170" y="68" width="32" height="32" fill="#DBEAFE" stroke="#0284C7"/>
       <text x="144" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#142A34">a²</text>
       <text x="186" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">ab</text>
       <text x="144" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">ab</text>
       <text x="186" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#1E40AF">b²</text>
       <text x="278" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#007A76">(a+b)² = a² + 2ab + b²</text>`,
      "Modelo geométrico del binomio al cuadrado",
    );
  }
  if (kind === "balance") {
    return wrap(
      `<line x1="70" y1="62" x2="290" y2="62" stroke="#142A34" stroke-width="4" stroke-linecap="round"/>
       <polygon points="180,62 162,92 198,92" fill="#007A76"/>
       <rect x="78" y="34" width="68" height="24" rx="6" fill="#14B8A6" fill-opacity="0.3" stroke="#007A76"/>
       <rect x="214" y="34" width="68" height="24" rx="6" fill="#DBEAFE" stroke="#0284C7"/>
       <text x="112" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#142A34">3x - 7</text>
       <text x="248" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#142A34">8</text>`,
      "Balanza de equilibrio representando una ecuación",
    );
  }
  if (kind === "unitcircle") {
    return wrap(
      `<line x1="60" y1="55" x2="200" y2="55" stroke="#94A3B8" stroke-width="1.4"/>
       <line x1="130" y1="12" x2="130" y2="98" stroke="#94A3B8" stroke-width="1.4"/>
       <circle cx="130" cy="55" r="36" fill="none" stroke="#007A76" stroke-width="2"/>
       <line x1="130" y1="55" x2="161" y2="37" stroke="#0284C7" stroke-width="2.5"/>
       <line x1="161" y1="55" x2="161" y2="37" stroke="#E04F5F" stroke-width="2.5"/>
       <line x1="130" y1="55" x2="161" y2="55" stroke="#D97706" stroke-width="2.5"/>
       <circle cx="161" cy="37" r="4" fill="#0284C7"/>
       <text x="268" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#E04F5F">sen θ = altura</text>
       <text x="268" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#D97706">cos θ = base</text>
       <text x="268" y="82" text-anchor="middle" font-size="10" fill="#4A606B">radio = 1</text>`,
      "Círculo unitario mostrando seno y coseno",
    );
  }
  if (kind === "slope-triangle") {
    return wrap(
      `<line x1="48" y1="88" x2="230" y2="20" stroke="#007A76" stroke-width="3"/>
       <line x1="88" y1="73" x2="190" y2="73" stroke="#0284C7" stroke-dasharray="4 3" stroke-width="2"/>
       <line x1="190" y1="73" x2="190" y2="35" stroke="#E04F5F" stroke-dasharray="4 3" stroke-width="2"/>
       <text x="139" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">Δx = 3</text>
       <text x="218" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#E04F5F">Δy = 6</text>
       <text x="296" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#007A76">m = Δy/Δx = 2</text>`,
      "Triángulo de pendiente sobre una recta",
    );
  }
  if (kind === "function-machine") {
    return wrap(
      `<rect x="130" y="28" width="100" height="54" rx="12" fill="#142A34" stroke="#2DD4CB" stroke-width="2"/>
       <text x="180" y="59" text-anchor="middle" font-size="14" font-weight="800" fill="#2DD4CB">f(x)=x²+2</text>
       <line x1="56" y1="55" x2="124" y2="55" stroke="#0284C7" stroke-width="3"/>
       <line x1="236" y1="55" x2="304" y2="55" stroke="#007A76" stroke-width="3"/>
       <text x="54" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">x = 3</text>
       <text x="304" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#007A76">11</text>`,
      "Máquina de función transformando entrada en salida única",
    );
  }
  if (kind === "sigma-blocks") {
    return wrap(
      `${[1,2,3,4].map((k, i) => {
        const x = 44 + i * 54, h = k * 14;
        return `<rect x="${x}" y="${86 - h}" width="38" height="${h}" rx="5" fill="#14B8A6" fill-opacity="${0.25 + k * 0.16}" stroke="#007A76"/>
          <text x="${x + 19}" y="102" text-anchor="middle" font-size="10" fill="#4A606B">k=${k}</text>`;
      }).join("")}
       <text x="302" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#142A34">Σ k = 10</text>`,
      "Bloques visuales de una sumatoria discreta",
    );
  }
  // scale-ladder (unidades)
  return wrap(
    `${[["km","×10³"],["m","1"],["cm","10⁻²"],["mm","10⁻³"]].map(([u, f], i) => {
      const x = 36 + i * 78;
      return `<rect x="${x}" y="${22 + i * 14}" width="62" height="28" rx="6" fill="${i === 1 ? "#007A76" : "#E6F4F3"}" stroke="#007A76"/>
        <text x="${x + 31}" y="${40 + i * 14}" text-anchor="middle" font-size="11" font-weight="700" fill="${i === 1 ? "#FFFFFF" : "#142A34"}">${u} (${f})</text>`;
    }).join("")}`,
    "Escalera de prefijos del Sistema Internacional",
  );
}
