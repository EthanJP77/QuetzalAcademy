import { findQuestion } from "./content.js?v=14.0.0";
const T = String.raw;
export const variedReviewIds = [
  "rules-1",
  "chain-1",
  "tangent-1",
  "optimization-3",
  "shadow-3",
  "cone-2",
];
/** Stable per session. XP stays attached to the original competency identifier. */
export function reviewVariant(id, version = 0) {
  const q = findQuestion(id);
  if (!variedReviewIds.includes(id)) return q;
  const k = (((Math.floor(version) || 0) % 3) + 3) % 3;
  let variant;
  if (id === "rules-1") {
    const a = [3, 4, 5][k],
      b = [2, 7, 3][k];
    variant = {
      formula: T`f(x)=${a}x^3-${b}x+6`,
      answer: `${3 * a}*x^2-${b}`,
      hint: T`La constante aporta cero. En el término cúbico, multiplica el coeficiente por \(3\) y reduce el exponente en uno.`,
      explain: T`La nueva derivada es \(f\prime(x)=${3 * a}x^2-${b}\). La regla se conserva aunque cambien los números.`,
    };
  }
  if (id === "chain-1") {
    const a = [2, 4, 5][k],
      b = [3, 1, 2][k];
    variant = {
      formula: T`y=(${a}x+${b})^2`,
      answer: `${2 * a}*(${a}*x+${b})`,
      hint: T`Deriva el cuadrado y después multiplica por la derivada interior, \(${a}\).`,
      explain: T`\[y\prime=2(${a}x+${b})\cdot${a}.\] Los dos factores tienen funciones distintas: exterior e interior.`,
    };
  }
  if (id === "tangent-1") {
    const a = [1, 3, -2][k];
    variant = {
      formula: T`f(x)=x^2,\quad a=${a}`,
      answer: `${2 * a}*x-(${a * a})`,
      hint: T`El punto de contacto es \((${a},${a * a})\) y la pendiente es \(${2 * a}\).`,
      explain: T`\[y-${a * a}=${2 * a}(x-(${a})).\] La recta pasa por el punto y tiene la misma pendiente que la curva allí.`,
    };
  }
  if (id === "optimization-3") {
    const P = [20, 28, 32][k],
      side = P / 4;
    variant = {
      prompt: T`Una cerca de \(${P}\,\mathrm m\) rodea un rectángulo. ¿Cuál es el área máxima?`,
      formula: T`2x+2y=${P},\quad x,y>0`,
      answer: String(side * side),
      hint: T`Escribe \(A=x(${P / 2}-x)\). Su parábola alcanza el máximo en \(x=${side}\).`,
      explain: T`El cuadrado óptimo tiene lado \(${side}\,\mathrm m\), así que su área es \(${side * side}\,\mathrm m^2\).`,
    };
  }
  if (id === "shadow-3") {
    const speed = [0.6, 1.5, 2.4][k];
    variant = {
      prompt: T`Un poste mide \(5\,\mathrm m\) y una persona \(2\,\mathrm m\). Camina hacia el poste a \(${speed}\,\mathrm{m/s}\). Encuentra \(ds/dt\).`,
      formula: T`s=\frac23d,\quad \frac{dd}{dt}=-${speed}`,
      answer: String((-2 * speed) / 3),
      hint: T`Multiplica la velocidad con signo por \(2/3\).`,
      explain: T`\[\frac{ds}{dt}=-${((2 * speed) / 3).toFixed(1)}\,\mathrm{m/s}.\] La sombra se acorta. La punta de la sombra tiene otra velocidad.`,
    };
  }
  if (id === "cone-2") {
    const h = [1, 3, 4][k],
      Q = [3, 1, 4][k];
    variant = {
      prompt: T`Un cono conserva \(r=h/2\). Entra material a \(${Q}\,\mathrm{m^3/min}\). ¿Cuánto crece la altura cuando \(h=${h}\,\mathrm m\)?`,
      formula: T`V=\frac{\pi h^3}{12}`,
      answer: `${4 * Q}/(${h * h}*pi)`,
      hint: T`Deriva: \(Q=(\pi h^2/4)(dh/dt)\). Sustituye al final.`,
      explain: T`\[\frac{dh}{dt}=\frac{${4 * Q}}{${h * h}\pi}\,\mathrm{m/min}.\] A mayor sección transversal, el mismo caudal eleva menos la altura.`,
    };
  }
  return { ...q, ...variant, variant: true };
}
