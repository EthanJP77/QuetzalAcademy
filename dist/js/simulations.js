import { math, rich, svgMath } from "./rendering.js?v=14.0.0";
const T = String.raw,
  F = (x, d = 2) => Number(x).toFixed(d),
  pi = Math.PI;
export const labCatalog = [
  ["complex", "El plano complejo", "Álgebra"],
  ["linear", "Transformar el plano", "Álgebra lineal"],
  ["integral", "Sumar áreas pequeñas", "Cálculo integral"],
  ["field", "Un campo y su gradiente", "Cálculo vectorial"],
  ["oscillator", "El ritmo de un resorte", "Ecuaciones diferenciales"],
  ["forces", "Equilibrio de momentos", "Estática"],
  ["wave", "Dos ondas, una interferencia", "Ondas"],
  ["electric", "La fuerza eléctrica", "Electricidad"],
  ["thermo", "Un gas bajo presión", "Termodinámica"],
  ["binomial", "Azar que se puede medir", "Probabilidad"],
  ["numerical", "Acercarse a una raíz", "Métodos numéricos"],
  ["molecule", "Contar antes de reaccionar", "Química"],
  ["measurement", "Medir con incertidumbre", "Física experimental"],
  ["spectrum", "Saltos entre niveles", "Física moderna"],
];
export function model(type, v = {}) {
  switch (type) {
    case "complex": {
      const r = v.radius ?? 2,
        a = ((v.angle ?? 45) * pi) / 180;
      return { r, a, re: r * Math.cos(a), im: r * Math.sin(a) };
    }
    case "linear": {
      const a = v.stretch ?? 1.4,
        b = v.shear ?? 0.5;
      return {
        a,
        b,
        det: a,
        points: [
          [0, 0],
          [a, 0],
          [a + b, 1],
          [b, 1],
        ],
      };
    }
    case "integral": {
      const n = Math.round(v.rectangles ?? 6),
        dx = 2 / n;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += (i * dx) ** 2 * dx;
      return { n, dx, sum, exact: 8 / 3 };
    }
    case "field": {
      const x = v.fx ?? 1,
        y = v.fy ?? 0.8;
      return { x, y, z: x * x + y * y, gx: 2 * x, gy: 2 * y };
    }
    case "oscillator": {
      const t = v.time ?? 0.5,
        k = v.spring ?? 4,
        m = 1,
        A = 1.5,
        w = Math.sqrt(k / m);
      return {
        t,
        k,
        m,
        A,
        w,
        x: A * Math.cos(w * t),
        velocity: -A * w * Math.sin(w * t),
        energy: (k * A * A) / 2,
      };
    }
    case "forces": {
      const x = v.arm ?? 2,
        F = 120,
        L = 6;
      return {
        x,
        F,
        L,
        left: (F * (L - x)) / L,
        right: (F * x) / L,
        moment: F * x,
      };
    }
    case "wave": {
      const phase = v.phase ?? 0;
      return { phase, amplitude: 2 * Math.abs(Math.cos(phase / 2)) };
    }
    case "electric": {
      const r = v.distance ?? 0.5,
        q1 = 2e-6,
        q2 = 3e-6,
        k = 8.99e9;
      return { r, q1, q2, force: (k * q1 * q2) / (r * r) };
    }
    case "thermo": {
      const V = (v.volume ?? 20) / 1000,
        T = 300,
        n = 1,
        R = 8.314462618;
      return {
        V,
        T,
        n,
        R,
        p: (n * R * T) / V,
        work: n * R * T * Math.log(V / 0.02),
      };
    }
    case "binomial": {
      const p = v.chance ?? 0.5,
        n = 8,
        C = (n, k) => {
          let x = 1;
          for (let i = 1; i <= k; i++) x = (x * (n - i + 1)) / i;
          return x;
        };
      return {
        p,
        n,
        mean: n * p,
        variance: n * p * (1 - p),
        bars: Array.from(
          { length: n + 1 },
          (_, k) => C(n, k) * p ** k * (1 - p) ** (n - k),
        ),
      };
    }
    case "numerical": {
      const steps = Math.round(v.iterations ?? 2),
        values = [2];
      for (let i = 0; i < steps; i++)
        values.push((values.at(-1) + 2 / values.at(-1)) / 2);
      return {
        steps,
        values,
        x: values.at(-1),
        error: Math.abs(values.at(-1) - Math.SQRT2),
      };
    }
    case "molecule": {
      const hydrogen = Math.round(v.hydrogen ?? 6),
        oxygen = 3,
        water = Math.min(Math.floor(hydrogen / 2), oxygen) * 2;
      return {
        hydrogen,
        oxygen,
        water,
        leftH: hydrogen - water,
        leftO: oxygen - water / 2,
      };
    }
    case "measurement": {
      const count = Math.round(v.measurements ?? 4),
        data = [9.8, 10.2, 9.9, 10.1, 10.3, 9.7, 10, 10.05].slice(0, count),
        mean = data.reduce((a, b) => a + b, 0) / count,
        s = Math.sqrt(
          data.reduce((a, b) => a + (b - mean) ** 2, 0) / (count - 1),
        );
      return { count, data, mean, s, se: s / Math.sqrt(count) };
    }
    case "spectrum": {
      const n = Math.round(v.level ?? 3),
        energy = 13.6 * (1 / 4 - 1 / (n * n)),
        wavelength = 1239.841984 / energy;
      return { n, energy, wavelength };
    }
    default:
      return null;
  }
}
const colors = ["#2f715d", "#bd934f", "#6486a4"];
const poly = (points, color = colors[0], width = 2) =>
  `<path d="${points.map(([x, y], i) => (i ? "L" : "M") + x + "," + y).join("")}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const axes = () => '<path d="M35 130H525M280 18V242" class="axis"/>';
let simulationSerial = 0;
function graph(body, label) {
  return `<svg class="math-graph simulation-graph" viewBox="0 0 560 270" role="img" aria-label="${label}"><defs><pattern id="sim-grid-${simulationSerial}" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#244c43" stroke-opacity=".07"/></pattern></defs><rect width="560" height="270" fill="url(#sim-grid-${simulationSerial})"/>${body}</svg>`;
}
const control = (key, label, value, min, max, step) =>
  `<label class="slider-label" for="sim-${key}-${simulationSerial}"><span>${rich(label)}</span><output>${math(F(value))}</output></label><input id="sim-${key}-${simulationSerial}" aria-label="${label.replace(/\\[()]/g, "")}" data-sim="${key}" type="range" value="${value}" min="${min}" max="${max}" step="${step}">`;
const stats = (values) =>
  `<div class="viz-stats">${values.map(([l, n]) => `<div><small>${rich(l)}</small><strong>${math(n)}</strong></div>`).join("")}</div>`;
export function simulation(type, v = {}) {
  simulationSerial++;
  const m = model(type, v);
  if (!m) return "";
  let body = "",
    controls = "",
    facts = [],
    caption = "",
    formula = "";
  if (type === "complex") {
    const X = (x) => 280 + x * 55,
      Y = (y) => 135 - y * 45;
    body =
      axes() +
      poly([
        [280, 135],
        [X(m.re), Y(m.im)],
      ]) +
      `<path d="M${X(m.re)} 135V${Y(m.im)}H280" stroke="#bd934f" fill="none" stroke-dasharray="4 5"/><circle cx="${X(m.re)}" cy="${Y(m.im)}" r="6" fill="#2f715d"/>` +
      svgMath("z", X(m.re) + 8, Y(m.im) - 30, 40) +
      svgMath(T`\operatorname{Re}`, 477, 138, 65) +
      svgMath(T`\operatorname{Im}`, 289, 14, 65);
    controls =
      control("radius", T`Módulo \(r\)`, m.r, 0.5, 3, 0.1) +
      control("angle", T`Ángulo en grados`, v.angle ?? 45, -180, 180, 5);
    facts = [
      ["Parte real", F(m.re)],
      ["Parte imaginaria", F(m.im)],
      ["Módulo", F(m.r)],
    ];
    caption = T`Un complejo es un punto y también una flecha. El ángulo se mide desde el eje real; las proyecciones dan sus dos componentes.`;
    formula = T`z=r(\cos\theta+i\sin\theta)`;
  }
  if (type === "linear") {
    const X = (x) => 130 + x * 105,
      Y = (y) => 210 - y * 105;
    body =
      `<path d="M45 210H525M130 25V245" class="axis"/><path d="M130 210h105V105H130Z" fill="#6486a418" stroke="#6486a4" stroke-dasharray="5 5"/><polygon points="${m.points.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" fill="#2f715d22" stroke="#2f715d" stroke-width="2"/>` +
      svgMath(T`T(\mathbf e_1)`, X(m.a) - 40, 215, 135) +
      svgMath(T`T(\mathbf e_2)`, X(m.b) - 35, 67, 135);
    controls =
      control("stretch", "Escala horizontal", m.a, 0.3, 2.5, 0.1) +
      control("shear", "Cizallamiento", m.b, -0.5, 1, 0.1);
    facts = [
      ["Área original", "1"],
      ["Área transformada", F(m.det)],
      ["Determinante", F(m.det)],
    ];
    caption =
      "El cuadrado punteado tiene área uno. La transformación convierte sus lados en las columnas de la matriz; el determinante mide el factor de área.";
    formula = T`T=\begin{pmatrix}${F(m.a)}&${F(m.b)}\\0&1\end{pmatrix},\quad\det T=${F(m.det)}`;
  }
  if (type === "integral") {
    const X = (x) => 65 + 210 * x,
      Y = (y) => 230 - y * 48;
    body =
      `<path d="M45 230H525M65 20V245" class="axis"/>` +
      Array.from(
        { length: m.n },
        (_, i) =>
          `<rect x="${X(i * m.dx)}" y="${Y((i * m.dx) ** 2)}" width="${210 * m.dx}" height="${(i * m.dx) ** 2 * 48}" fill="#2f715d28" stroke="#2f715d" stroke-width=".8"/>`,
      ).join("") +
      poly(
        Array.from({ length: 61 }, (_, i) => [X(i / 30), Y((i / 30) ** 2)]),
      ) +
      svgMath("f(x)=x^2", 85, 20, 150);
    controls = control("rectangles", "Número de rectángulos", m.n, 2, 36, 1);
    facts = [
      ["Suma izquierda", F(m.sum, 4)],
      ["Integral exacta", T`\frac83`],
      ["Error", F(m.exact - m.sum, 4)],
    ];
    caption =
      "Cada rectángulo usa la altura del extremo izquierdo. Como la curva crece, esta suma queda por debajo del área exacta. Aumenta el número de divisiones.";
    formula = T`\sum_{i=0}^{n-1}(i\Delta x)^2\Delta x\longrightarrow\int_0^2x^2\,dx=\frac83`;
  }
  if (type === "field") {
    const X = (x) => 280 + x * 85,
      Y = (y) => 135 - y * 58;
    body =
      axes() +
      [0.5, 1, 1.5, 2]
        .map(
          (r) =>
            `<ellipse cx="280" cy="135" rx="${r * 85}" ry="${r * 58}" fill="none" stroke="#2f715d" stroke-opacity=".3"/>`,
        )
        .join("") +
      poly(
        [
          [X(m.x), Y(m.y)],
          [X(m.x + m.gx * 0.25), Y(m.y + m.gy * 0.25)],
        ],
        colors[1],
        3,
      ) +
      `<circle cx="${X(m.x)}" cy="${Y(m.y)}" r="5" fill="#2f715d"/>` +
      svgMath(
        T`\nabla f`,
        X(m.x + m.gx * 0.25) + 5,
        Y(m.y + m.gy * 0.25) - 15,
        75,
      );
    controls =
      control("fx", T`Coordenada \(x\)`, m.x, -1.4, 1.4, 0.1) +
      control("fy", T`Coordenada \(y\)`, m.y, -1, 1, 0.1);
    facts = [
      [T`\(f(x,y)\)`, F(m.z)],
      ["Gradiente", T`(${F(m.gx)},${F(m.gy)})`],
      ["Magnitud", F(Math.hypot(m.gx, m.gy))],
    ];
    caption =
      "Las elipses representan curvas de nivel circulares vistas en una escala de ejes distinta. La flecha apunta al aumento más rápido y está dibujada a un cuarto de escala.";
    formula = T`f=x^2+y^2,\qquad\nabla f=(2x,2y)`;
  }
  if (type === "oscillator") {
    const bx = 280 + m.x * 95;
    body =
      `<path d="M55 70V220M55 190H520" class="axis"/>` +
      poly(
        Array.from({ length: 25 }, (_, i) => [
          55 + ((bx - 85) * i) / 24,
          133 + (i === 0 || i === 24 ? 0 : i % 2 ? 14 : -14),
        ]),
      ) +
      `<rect x="${bx - 30}" y="103" width="60" height="60" rx="4" fill="#2f715d25" stroke="#2f715d" stroke-width="2"/><path d="M280 70V210" stroke="#bd934f" stroke-dasharray="4 5"/>` +
      svgMath(T`x=${F(m.x)}\,\mathrm m`, 210, 220, 220);
    controls =
      control("time", T`Tiempo \(t\), en segundos`, m.t, 0, 6, 0.05) +
      control("spring", T`Rigidez \(k\), en N/m`, m.k, 1, 9, 0.5);
    facts = [
      ["Velocidad", F(m.velocity) + T`\,\mathrm{m/s}`],
      ["Frecuencia angular", F(m.w) + T`\,\mathrm{rad/s}`],
      ["Energía", F(m.energy) + T`\,\mathrm J`],
    ];
    caption = T`Modelo ideal sin rozamiento: masa de \(1\,\mathrm{kg}\), amplitud de \(1.5\,\mathrm m\). Cambiar el tiempo recorre la oscilación; cambiar la rigidez modifica su frecuencia.`;
    formula = T`x=A\cos(\omega t),\quad\omega=\sqrt{k/m},\quad E=\frac12kA^2`;
  }
  if (type === "forces") {
    const x = 70 + m.x * 70;
    body =
      '<path d="M70 155H490" stroke="#2f715d" stroke-width="9"/><path d="m55 190 15-27 15 27Zm420 0 15-27 15 27Z" fill="#bd934f22" stroke="#bd934f"/>' +
      poly(
        [
          [x, 40],
          [x, 140],
        ],
        colors[1],
        3,
      ) +
      `<path d="m${x - 7} 130 7 10 7-10" stroke="#bd934f" fill="none"/>` +
      svgMath(T`120\,\mathrm N`, x - 42, 7, 120) +
      svgMath(T`R_A=${F(m.left, 0)}\,\mathrm N`, 20, 208, 210) +
      svgMath(T`R_B=${F(m.right, 0)}\,\mathrm N`, 355, 208, 200);
    controls = control(
      "arm",
      T`Posición de la carga, en metros`,
      m.x,
      0.2,
      5.8,
      0.1,
    );
    facts = [
      ["Reacción izquierda", F(m.left) + T`\,\mathrm N`],
      ["Reacción derecha", F(m.right) + T`\,\mathrm N`],
      ["Momento respecto de A", F(m.moment) + T`\,\mathrm{N\,m}`],
    ];
    caption =
      "Una viga ideal de seis metros, sin peso propio, sostiene una carga vertical. Al moverla hacia un apoyo, ese apoyo asume una mayor parte de la carga.";
    formula = T`R_A+R_B=120,\qquad6R_B=120x`;
  }
  if (type === "wave") {
    body =
      '<path d="M25 138H535" class="axis"/>' +
      [0, 1, 2]
        .map((i) =>
          poly(
            Array.from({ length: 141 }, (_, j) => {
              const x = (j / 140) * 4 * pi,
                y =
                  i === 0
                    ? Math.sin(x)
                    : i === 1
                      ? Math.sin(x + m.phase)
                      : Math.sin(x) + Math.sin(x + m.phase);
              return [25 + (j / 140) * 510, 135 - y * (i === 2 ? 45 : 25)];
            }),
            colors[i],
            i === 2 ? 3 : 1.2,
          ),
        )
        .join("") +
      svgMath(T`y_1+y_2`, 425, 12, 120);
    controls = control(
      "phase",
      T`Desfase \(\phi\), en radianes`,
      m.phase,
      0,
      2 * pi,
      0.05,
    );
    facts = [
      ["Amplitud resultante", F(m.amplitude)],
      ["Desfase", F(m.phase) + T`\,\mathrm{rad}`],
      ["Amplitud de cada onda", "1"],
    ];
    caption =
      "Las dos ondas tienen igual frecuencia y amplitud. Verde y ocre son las ondas individuales; azul es su suma. Un desfase de media vuelta produce cancelación.";
    formula = T`\sin x+\sin(x+\phi)=2\cos\frac\phi2\sin\left(x+\frac\phi2\right)`;
  }
  if (type === "electric") {
    const cx = 155 + m.r * 270;
    body =
      `<path d="M60 205H515" class="axis"/><circle cx="110" cy="120" r="27" fill="#bd934f22" stroke="#bd934f"/><circle cx="${cx}" cy="120" r="27" fill="#2f715d22" stroke="#2f715d"/>` +
      svgMath("+", 95, 99, 35) +
      svgMath("+", cx - 15, 99, 35) +
      poly(
        [
          [cx + 32, 120],
          [Math.min(530, cx + 70), 120],
        ],
        colors[0],
        3,
      ) +
      svgMath(T`2\,\mu\mathrm C`, 65, 156, 110) +
      svgMath(T`3\,\mu\mathrm C`, cx - 40, 156, 110);
    controls = control(
      "distance",
      T`Distancia \(r\), en metros`,
      m.r,
      0.2,
      1.1,
      0.05,
    );
    facts = [
      ["Fuerza de repulsión", F(m.force, 4) + T`\,\mathrm N`],
      ["Distancia", F(m.r) + T`\,\mathrm m`],
      ["Medio", T`\text{vacío}`],
    ];
    caption =
      "Dos cargas puntuales positivas se repelen. Duplicar la distancia divide la fuerza entre cuatro. El dibujo representa las posiciones; la longitud de la flecha es indicativa.";
    formula = T`F=k\frac{|q_1q_2|}{r^2},\qquad k=8.99\times10^9\,\mathrm{N\,m^2/C^2}`;
  }
  if (type === "thermo") {
    const w = m.V * 8500;
    body =
      `<path d="M65 50V220H${75 + w}" fill="none" stroke="#405a54" stroke-width="4"/><rect x="65" y="50" width="${w}" height="170" fill="#2f715d13"/><path d="M${65 + w} 50V220" stroke="#bd934f" stroke-width="10"/>` +
      Array.from(
        { length: 24 },
        (_, i) =>
          `<circle cx="${80 + ((i * 37) % Math.max(1, w - 30))}" cy="${70 + ((i * 41) % 130)}" r="3" fill="#2f715d"/>`,
      ).join("") +
      svgMath(T`T=300\,\mathrm K`, 205, 230, 200);
    controls = control("volume", "Volumen, en litros", m.V * 1000, 10, 45, 1);
    facts = [
      ["Presión", F(m.p / 1000) + T`\,\mathrm{kPa}`],
      ["Cantidad", T`1\,\mathrm{mol}`],
      ["Trabajo desde 20 L", F(m.work) + T`\,\mathrm J`],
    ];
    caption =
      "Expansión isotérmica reversible de un gas ideal. El volumen crece proporcionalmente al ancho; la temperatura permanece constante. Trabajo positivo significa trabajo realizado por el gas.";
    formula = T`p=\frac{nRT}{V},\qquad W=nRT\ln\frac{V}{V_0}`;
  }
  if (type === "binomial") {
    body =
      '<path d="M35 230H525M35 18V230" class="axis"/>' +
      m.bars
        .map(
          (p, k) =>
            `<rect x="${53 + k * 52}" y="${230 - p * 270}" width="34" height="${p * 270}" fill="#2f715d" opacity=".75"/>` +
            svgMath(String(k), 53 + k * 52, 235, 35),
        )
        .join("");
    controls = control(
      "chance",
      T`Probabilidad de éxito \(p\)`,
      m.p,
      0,
      1,
      0.05,
    );
    facts = [
      ["Ensayos", "8"],
      ["Valor esperado", F(m.mean)],
      ["Varianza", F(m.variance)],
    ];
    caption =
      "Ocho ensayos independientes con la misma probabilidad de éxito. Cada barra indica la probabilidad de obtener exactamente ese número de éxitos; todas juntas suman uno.";
    formula = T`P(X=k)=\binom8k p^k(1-p)^{8-k}`;
  }
  if (type === "numerical") {
    const X = (x) => 65 + x * 190,
      Y = (y) => 225 - y * 43;
    body =
      '<path d="M35 225H525M65 18V245" class="axis"/>' +
      poly(
        Array.from({ length: 61 }, (_, i) => [X(i / 25), Y((i / 25) ** 2 - 2)]),
      ) +
      m.values
        .map(
          (x, i) =>
            `<circle cx="${X(x)}" cy="${Y(0)}" r="${7 - i * 0.6}" fill="${i === m.steps ? "#bd934f" : "#2f715d"}" opacity=".8"/>`,
        )
        .join("") +
      svgMath("f(x)=x^2-2", 65, 5, 190);
    controls = control("iterations", "Iteraciones de Newton", m.steps, 0, 5, 1);
    facts = [
      ["Aproximación", F(m.x, 10)],
      [
        "Error absoluto",
        m.error.toExponential(2).replace("e", T`\times10^{`) + "}",
      ],
      ["Inicio", "2"],
    ];
    caption =
      "Se comienza en dos y se usa la tangente para encontrar una aproximación mejor. Cada paso se calcula a partir del anterior; el control muestra cuántos pasos ejecutaste.";
    formula = T`x_{n+1}=\frac12\left(x_n+\frac2{x_n}\right)`;
  }
  if (type === "molecule") {
    const pair = (x, y, c) =>
      `<circle cx="${x - 6}" cy="${y}" r="9" fill="${c}"/><circle cx="${x + 6}" cy="${y}" r="9" fill="${c}"/>`;
    body =
      Array.from({ length: m.hydrogen }, (_, i) =>
        pair(65 + (i % 3) * 55, 60 + Math.floor(i / 3) * 42, "#6486a4"),
      ).join("") +
      Array.from({ length: 3 }, (_, i) =>
        pair(290 + i * 65, 60, "#bd934f"),
      ).join("") +
      Array.from({ length: m.water }, (_, i) => {
        const x = 90 + i * 65;
        return `<circle cx="${x}" cy="215" r="13" fill="#bd934f"/><circle cx="${x - 14}" cy="202" r="8" fill="#6486a4"/><circle cx="${x + 14}" cy="202" r="8" fill="#6486a4"/>`;
      }).join("") +
      svgMath(T`\mathrm{H_2}`, 100, 12, 70) +
      svgMath(T`\mathrm{O_2}`, 350, 12, 70) +
      svgMath(T`\text{agua formada}`, 200, 150, 190);
    controls = control(
      "hydrogen",
      "Moléculas iniciales de hidrógeno",
      m.hydrogen,
      0,
      9,
      1,
    );
    facts = [
      ["Agua formada", String(m.water)],
      ["Hidrógeno sobrante", String(m.leftH)],
      ["Oxígeno sobrante", String(m.leftO)],
    ];
    caption =
      "Un modelo de conteo por moléculas completas: dos moléculas de hidrógeno reaccionan con una de oxígeno para formar dos de agua. No simula una reacción real ni su velocidad.";
    formula = T`2\mathrm{H_2}+\mathrm{O_2}\longrightarrow2\mathrm{H_2O}`;
  }
  if (type === "measurement") {
    const Y = (x) => 230 - (x - 9.5) * 220;
    body =
      `<path d="M35 230H525M45 20V230" class="axis"/><path d="M45 ${Y(m.mean)}H525" stroke="#bd934f" stroke-dasharray="5 5"/>` +
      m.data
        .map(
          (x, i) =>
            `<circle cx="${75 + i * 58}" cy="${Y(x)}" r="6" fill="#2f715d"/>`,
        )
        .join("") +
      svgMath(T`\bar x`, 482, Y(m.mean) - 35, 45);
    controls = control(
      "measurements",
      "Número de mediciones",
      m.count,
      2,
      8,
      1,
    );
    facts = [
      ["Media", F(m.mean, 4) + T`\,\mathrm{cm}`],
      ["Desviación muestral", F(m.s, 4) + T`\,\mathrm{cm}`],
      ["Error estándar", F(m.se, 4) + T`\,\mathrm{cm}`],
    ];
    caption =
      "Mediciones de ejemplo en centímetros. El error estándar estima la variabilidad de la media bajo mediciones independientes; no incluye errores sistemáticos ni es una incertidumbre total.";
    formula = T`\bar x=\frac1n\sum x_i,\quad s=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}},\quad s_{\bar x}=\frac{s}{\sqrt n}`;
  }
  if (type === "spectrum") {
    const Y = (n) => 235 - (-13.6 / n ** 2 + 3.5) * 58;
    body =
      [2, 3, 4, 5, 6]
        .map(
          (n) =>
            `<path d="M90 ${Y(n)}H475" stroke="${n === m.n ? "#bd934f" : "#2f715d"}" stroke-width="${n === m.n ? 3 : 1}"/>` +
            svgMath("n=" + n, 35, Y(n) - 18, 55),
        )
        .join("") +
      poly(
        [
          [300, Y(m.n) + 3],
          [300, Y(2) - 4],
        ],
        colors[1],
        3,
      ) +
      svgMath(T`\Delta E=${F(m.energy)}\,\mathrm{eV}`, 320, 120, 210);
    controls = control("level", "Nivel inicial", m.n, 3, 6, 1);
    facts = [
      ["Nivel final", "2"],
      ["Energía del fotón", F(m.energy, 4) + T`\,\mathrm{eV}`],
      ["Longitud de onda", F(m.wavelength, 1) + T`\,\mathrm{nm}`],
    ];
    caption =
      "Hidrógeno ideal, transición de emisión hacia el segundo nivel (serie de Balmer). La separación vertical representa la energía; los niveles altos se acercan entre sí.";
    formula = T`E_n=-\frac{13.6}{n^2}\,\mathrm{eV},\quad\lambda=\frac{hc}{E_i-E_f}`;
  }
  return `<div class="visualization" data-simulation="${type}">${graph(body, labCatalog.find((l) => l[0] === type)?.[1] || type)}<div class="viz-controls">${controls}</div>${stats(facts)}<p class="viz-caption">${rich(caption)}</p><div class="viz-equation">${math(formula, true)}</div></div>`;
}
