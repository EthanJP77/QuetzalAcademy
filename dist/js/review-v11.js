// Variantes parametrizadas de repaso V11: amplía las 6 competencias V9 a 18 competencias
// distribuidas en Matemáticas, Ciencias Aplicadas, Física y Química.
// Cada respuesta se calcula analíticamente desde los parámetros de la versión.
import { findQuestion } from "./content.js?v=14.0.0";
import { variedReviewIds as v9Ids, reviewVariant as v9Variant } from "./review-v9.js?v=14.0.0";

const T = String.raw;

export const v11VariedReviewIds = [
  "determinants-1",
  "complexplane-2",
  "accumulation-2",
  "ftc-1",
  "gradient-2",
  "linearode-2",
  "newtonroot-2",
  "moments-2",
  "workenergy-2",
  "circuitos-2",
  "carnot-2",
  "molarity-1",
];

export const allVariedReviewIds = [...v9Ids, ...v11VariedReviewIds];

export function reviewVariantV11(id, version = 0) {
  if (v9Ids.includes(id)) return v9Variant(id, version);
  const q = findQuestion(id);
  if (!q || !v11VariedReviewIds.includes(id)) return q;
  const k = (((Math.floor(version) || 0) % 3) + 3) % 3;
  let variant = null;

  if (id === "determinants-1") {
    const a = [3, 5, 2][k], b = [2, 1, 4][k], c = [1, 3, 1][k], d = [4, 2, 7][k];
    const det = a * d - b * c;
    variant = {
      prompt: "Calcula el determinante de la matriz dada.",
      formula: T`\begin{vmatrix}${a} & ${b} \\ ${c} & ${d}\end{vmatrix}`,
      answer: String(det),
      hint: "Resta el producto de la diagonal secundaria al de la principal.",
      explain: T`\(${a}\cdot${d}-${b}\cdot${c}=${det}\).`,
    };
  } else if (id === "complexplane-2") {
    const [re, im, mod] = [[3, -4, 5], [8, 15, 17], [6, -8, 10]][k];
    variant = {
      prompt: "Calcula el módulo del complejo.",
      formula: T`z=${re}${im >= 0 ? "+" : ""}${im}i`,
      answer: String(mod),
      hint: "Aplica Pitágoras con las dos componentes reales.",
      explain: T`\(|z|=\sqrt{(${re})^2+(${im})^2}=${mod}\).`,
    };
  } else if (id === "accumulation-2") {
    const b = [2, 3, 4][k];
    variant = {
      prompt: T`Evalúa la integral definida \(\int_0^{${b}} 3x^2\,dx\).`,
      formula: T`\int_0^{${b}} 3x^2\,dx`,
      answer: String(b * b * b),
      hint: T`Una antiderivada es \(x^3\).`,
      explain: T`\(${b}^3-0=${b * b * b}\).`,
    };
  } else if (id === "ftc-1") {
    const a = [2, 4, 3][k], c = [1, 2, 5][k];
    variant = {
      prompt: "Evalúa la integral definida.",
      formula: T`\int_0^{${a}} (${c}+2x)\,dx`,
      answer: String(c * a + a * a),
      hint: T`Una antiderivada es \(${c}x+x^2\).`,
      explain: T`\(${c}(${a})+${a}^2=${c * a + a * a}\).`,
    };
  } else if (id === "gradient-2") {
    const x = [3, 4, 5][k];
    variant = {
      prompt: T`Para \(f(x,y)=x^2+y^2\), calcula la componente horizontal del gradiente en \((${x},1)\).`,
      formula: T`f_x(${x},1)`,
      answer: String(2 * x),
      hint: "Deriva respecto a la primera variable.",
      explain: T`\(f_x=2x\Rightarrow f_x(${x},1)=${2 * x}\).`,
    };
  } else if (id === "linearode-2") {
    const p = [2, 4, 5][k], r = [10, 20, 30][k];
    variant = {
      prompt: T`Calcula el valor de equilibrio estacionario de \(y\prime+${p}y=${r}\).`,
      formula: T`${p}y=${r}`,
      answer: String(r / p),
      hint: "Iguala la derivada a cero y despeja.",
      explain: T`\(y_{\text{eq}}=${r}/${p}=${r / p}\).`,
    };
  } else if (id === "newtonroot-2") {
    const [x0, c] = [[2, 3], [3, 7], [4, 14]][k];
    const x1 = x0 - (x0 * x0 - c) / (2 * x0);
    variant = {
      prompt: T`Da un paso de Newton para \(f(x)=x^2-${c}\) partiendo de \(x_0=${x0}\).`,
      formula: T`x_1=x_0-\frac{x_0^2-${c}}{2x_0}`,
      answer: String(x1),
      hint: "Divide el valor de la función entre la derivada en el punto inicial.",
      explain: T`\(x_1=${x0}-\frac{${x0 * x0 - c}}{${2 * x0}}=${x1}\).`,
    };
  } else if (id === "moments-2") {
    const F = [12, 15, 20][k], d = [3, 4, 5][k];
    variant = {
      prompt: T`Calcula la magnitud del momento de una fuerza de \(${F}\,\mathrm{N}\) con brazo perpendicular de \(${d}\,\mathrm{m}\).`,
      formula: T`M=Fd`,
      answer: String(F * d),
      hint: "Multiplica fuerza por brazo perpendicular.",
      explain: T`\(${F}\cdot${d}=${F * d}\,\mathrm{N\cdot m}\).`,
    };
  } else if (id === "workenergy-2") {
    const m = [2, 4, 6][k], v = [5, 3, 4][k];
    variant = {
      prompt: T`Calcula la energía cinética de una masa de \(${m}\,\mathrm{kg}\) a \(${v}\,\mathrm{m/s}\).`,
      formula: T`K=\frac{1}{2}mv^2`,
      answer: String(0.5 * m * v * v),
      hint: "Eleva la rapidez al cuadrado antes de multiplicar por la mitad de la masa.",
      explain: T`\(\frac12(${m})(${v}^2)=${0.5 * m * v * v}\,\mathrm{J}\).`,
    };
  } else if (id === "circuitos-2") {
    const V = [12, 18, 24][k], R = [3, 6, 4][k];
    variant = {
      prompt: T`Calcula la corriente eléctrica si \(V=${V}\,\mathrm{V}\) y \(R=${R}\,\Omega\).`,
      formula: T`I=\frac{V}{R}`,
      answer: String(V / R),
      hint: "Aplica la ley de Ohm.",
      explain: T`\(${V}/${R}=${V / R}\,\mathrm{A}\).`,
    };
  } else if (id === "carnot-2") {
    const [TH, TC] = [[500, 300], [800, 200], [600, 450]][k];
    const eff = ((TH - TC) / TH) * 100;
    variant = {
      prompt: T`Calcula la eficiencia porcentual de Carnot entre \(${TH}\,\mathrm{K}\) y \(${TC}\,\mathrm{K}\).`,
      formula: T`\eta=\left(1-\frac{${TC}}{${TH}}\right)\times100`,
      answer: String(eff),
      hint: "Divide la temperatura fría entre la caliente en kelvin.",
      explain: T`\(\eta=${eff}\%\).`,
    };
  } else if (id === "molarity-1") {
    const n = [1, 3, 1.5][k], V = [2, 6, 3][k];
    variant = {
      prompt: T`Calcula la molaridad de \(${n}\,\mathrm{mol}\) en \(${V}\,\mathrm{L}\) de disolución.`,
      formula: T`M=\frac{n}{V}`,
      answer: String(n / V),
      hint: "Divide los moles entre el volumen en litros.",
      explain: T`\(M=${n}/${V}=${n / V}\,\mathrm{M}\).`,
    };
  }

  return variant ? { ...q, ...variant, variant: true } : q;
}
