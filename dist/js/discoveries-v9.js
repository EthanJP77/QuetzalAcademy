import { math, svgMath, rich } from "./rendering.js?v=14.0.0";
const T = String.raw;
export const discoveryCatalog = [
  ["limit", "Acercarse a un límite", "Cálculo"],
  ["composition", "Dos máquinas, una cadena", "Cálculo"],
  ["matrix", "Una matriz que gira vectores", "Álgebra lineal"],
  ["motion", "Altura, velocidad y aceleración", "Física"],
  ["circuit", "Un circuito en serie", "Electricidad"],
  ["revolution", "De una recta a un cono", "Cálculo integral"],
];
const bounded = (v, f, a, b) =>
  Number.isFinite(Number(v)) ? Math.max(a, Math.min(b, Number(v))) : f;
export function discoveryModel(type, v = {}) {
  if (type === "limit") {
    let h = bounded(v.approach, 0.5, -0.9, 0.9);
    if (Math.abs(h) < 0.01) h = 0.01;
    return { h, x: 1 + h, value: 2 + h, limit: 2, error: Math.abs(h) };
  }
  if (type === "composition") {
    const x = bounded(v.chainx, 1, -2, 2),
      u = x * x;
    return {
      x,
      u,
      y: Math.sin(u),
      innerSlope: 2 * x,
      outerSlope: Math.cos(u),
      slope: 2 * x * Math.cos(u),
    };
  }
  if (type === "matrix") {
    const degrees = bounded(v.rotation, 30, -180, 180),
      a = (degrees * Math.PI) / 180,
      x = 2,
      y = 1;
    return {
      degrees,
      a,
      x,
      y,
      X: x * Math.cos(a) - y * Math.sin(a),
      Y: x * Math.sin(a) + y * Math.cos(a),
      det: 1,
      length: Math.sqrt(5),
    };
  }
  if (type === "motion") {
    const t = bounded(v.time, 1, 0, 2.4);
    return {
      t,
      y: 12 * t - (9.81 * t * t) / 2,
      v: 12 - 9.81 * t,
      a: -9.81,
      peakTime: 12 / 9.81,
      peakHeight: 144 / 19.62,
    };
  }
  if (type === "circuit") {
    const R1 = bounded(v.resistanceA, 4, 1, 20),
      R2 = bounded(v.resistanceB, 8, 1, 20),
      V = 12,
      I = V / (R1 + R2);
    return { R1, R2, V, I, V1: I * R1, V2: I * R2, power: V * I };
  }
  if (type === "revolution") {
    const L = bounded(v.length, 2, 0.5, 3),
      r = L;
    return { L, r, volume: (Math.PI * L ** 3) / 3, rate: Math.PI * L ** 2 };
  }
  throw Error("Modelo no disponible");
}
const f = (v, d = 2) => Number(v).toFixed(d),
  eq = (tex, x, y, w = 140) => svgMath(tex, x, y, w),
  curve = (fn, X, Y, a, b, step = 0.04) => {
    let p = "";
    for (let x = a; x <= b + 0.00001; x += step)
      p += (p ? "L" : "M") + f(X(x), 3) + "," + f(Y(fn(x)), 3);
    return p;
  };
let discoverySerial = 0;
const control = (key, label, value, min, max, step) =>
  `<label class="slider-label" for="discovery-${key}-${discoverySerial}"><span>${rich(label)}</span><output>${math(f(value))}</output></label><input id="discovery-${key}-${discoverySerial}" data-discovery="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${label.replace(/\\[()]/g, "")}">`;
const graph = (inside, label) =>
  `<svg class="math-graph" viewBox="0 0 560 300" role="img" aria-label="${label}"><defs><pattern id="dg-${discoverySerial}" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#007A76" stroke-opacity=".07"/></pattern></defs><rect width="560" height="300" fill="#ffffff" rx="8"/><rect width="560" height="300" fill="url(#dg-${discoverySerial})" rx="8"/>${inside}</svg>`;
export function discovery(type, v = {}) {
  discoverySerial++;
  const m = discoveryModel(type, v);
  let body = "",
    controls = "",
    formula = "",
    caption = "",
    facts = [],
    prompt = "";
  if (type === "limit") {
    const X = (x) => 60 + x * 210,
      Y = (y) => 265 - y * 65;
    body = graph(
      `<path d="M35 265H530M60 270V20" stroke="#a1b3a2"/><path d="M${X(0.1)} ${Y(1.1)}L${X(2.1)} ${Y(3.1)}" stroke="#3b7356" stroke-width="3"/><path d="M${X(1)} ${Y(2)}V265M60 ${Y(2)}H${X(1)}" stroke="#ac8b4d" stroke-dasharray="5 5"/><circle cx="${X(1)}" cy="${Y(2)}" r="6" stroke="#3b7356" fill="#ffffff" stroke-width="2"/><circle cx="${X(m.x)}" cy="${Y(m.value)}" r="6" fill="#a16f37"/>${eq("x", 510, 265, 30)}${eq("2", 31, Y(2) - 10, 25)}${eq("1", X(1) - 8, 267, 25)}${eq("f(x)=x+1,\\;x\\ne1", 85, 25, 220)}`,
      `La función se acerca a 2 cuando x se acerca a 1. Punto actual x ${f(m.x)}, valor ${f(m.value)}`,
    );
    controls = control(
      "approach",
      T`Distancia con signo \(h\)`,
      m.h,
      -0.9,
      0.9,
      0.01,
    );
    formula = T`\lim_{x\to1}\frac{x^2-1}{x-1}=2`;
    caption = T`El círculo vacío conserva el punto donde la expresión no está definida. Acercarse a \(x=1\) no requiere asignarle un valor allí. El control omite \(h=0\).`;
    facts = [
      ["Posición", T`x=${f(m.x)}`],
      ["Valor", T`f(x)=${f(m.value)}`],
      ["Error", f(m.error)],
    ];
    prompt =
      "Si te acercas desde la izquierda y desde la derecha, ¿hacia qué valor se mueve el punto?";
  }
  if (type === "composition") {
    body = graph(
      `<path d="M30 110H85M235 110H310M460 110H530" stroke="#718e75" stroke-width="2"/><path d="m77 105 8 5-8 5m225-10 8 5-8 5m212-10 8 5-8 5" fill="none" stroke="#718e75"/><rect x="85" y="55" width="150" height="110" rx="10" fill="#dce5d5" stroke="#8ba889"/><rect x="310" y="55" width="150" height="110" rx="10" fill="#dce5d5" stroke="#8ba889"/>${eq("x=" + f(m.x), 25, 15, 145)}${eq("g(x)=x^2", 103, 75, 115)}${eq("f(u)=\\sin u", 320, 75, 130)}${eq("u=" + f(m.u), 236, 180, 120)}${eq("y=" + f(m.y), 445, 172, 105)}${eq("g\\prime(x)=" + f(m.innerSlope), 78, 215, 160)}${eq("f\\prime(u)=" + f(m.outerSlope), 293, 215, 190)}`,
      `Primera máquina eleva al cuadrado, segunda aplica seno. Pendientes ${f(m.innerSlope)} y ${f(m.outerSlope)}, producto ${f(m.slope)}`,
    );
    controls = control("chainx", T`Entrada \(x\)`, m.x, -2, 2, 0.1);
    formula = T`\frac{d}{dx}\sin(x^2)=\cos(x^2)\cdot2x`;
    caption =
      "La primera máquina modifica la entrada de la segunda. Sus factores de cambio se multiplican. Un factor puede ser negativo o cero.";
    facts = [
      ["Interior", f(m.innerSlope)],
      ["Exterior", f(m.outerSlope)],
      ["Composición", f(m.slope)],
    ];
    prompt =
      "¿Qué ocurre con la derivada de toda la composición cuando uno de los factores vale cero?";
  }
  if (type === "matrix") {
    const X = (x) => 280 + x * 50,
      Y = (y) => 150 - y * 50;
    body = graph(
      `<path d="M35 150H525M280 25V280" stroke="#9ab1a0"/><ellipse cx="280" cy="150" rx="${50 * Math.sqrt(5)}" ry="${50 * Math.sqrt(5)}" fill="none" stroke="#b8c7b6" stroke-dasharray="5 5"/><path d="M280 150L${X(2)} ${Y(1)}" stroke="#a78c55" stroke-width="3"/><path d="M280 150L${X(m.X)} ${Y(m.Y)}" stroke="#376c50" stroke-width="4"/><circle cx="${X(m.X)}" cy="${Y(m.Y)}" r="6" fill="#376c50"/>${eq("\\vec v=(2,1)", 390, 65, 140)}${eq("R\\vec v=(" + f(m.X) + "," + f(m.Y) + ")", 30, 260, 245)}`,
      `Vector original (2,1) y rotado ${f(m.X)},${f(m.Y)}; conserva longitud raíz de 5`,
    );
    controls = control(
      "rotation",
      T`Ángulo \(\theta\), grados`,
      m.degrees,
      -180,
      180,
      5,
    );
    formula = T`R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}`;
    caption =
      "El vector cambia de dirección, pero conserva su longitud. Su extremo permanece en la misma circunferencia; la matriz gira todos los vectores el mismo ángulo.";
    facts = [
      ["Longitud", T`\sqrt5`],
      ["Determinante", "1"],
      ["Ángulo", f(m.degrees, 0) + T`^\circ`],
    ];
    prompt =
      "¿Por qué las coordenadas cambian mientras que la longitud se conserva?";
  }
  if (type === "motion") {
    const X = (t) => 70 + t * 180,
      Y = (y) => 260 - y * 26;
    body = graph(
      `<path d="M45 260H525M70 270V25" stroke="#9bb29e"/><path d="${curve((t) => 12 * t - (9.81 * t * t) / 2, X, Y, 0, 2.4)}" stroke="#3a7153" fill="none" stroke-width="3"/><circle cx="${X(m.t)}" cy="${Y(m.y)}" r="7" fill="#9d7a3e"/><path d="M${X(m.t)} 260V${Y(m.y)}" stroke="#ac8b4d" stroke-dasharray="4 4"/>${eq("y\\;(\\mathrm m)", 10, 14, 105)}${eq("t\\;(\\mathrm s)", 440, 266, 100)}${eq("v=" + f(m.v) + "\\;\\mathrm{m/s}", 96, 40, 220)}`,
      `Altura contra tiempo. A t ${f(m.t)}s, altura ${f(m.y)}m, velocidad ${f(m.v)}m/s`,
    );
    controls = control("time", T`Tiempo \(t\), segundos`, m.t, 0, 2.4, 0.02);
    formula = T`y(t)=12t-\frac{9.81}{2}t^2,\quad v(t)=12-9.81t`;
    caption = T`Es una gráfica de altura contra tiempo, no la trayectoria espacial del objeto. En la cima la velocidad es cero, pero la aceleración sigue siendo \(-9.81\,\mathrm{m/s^2}\). Sin resistencia del aire.`;
    facts = [
      ["Altura", f(m.y) + T`\,\mathrm m`],
      ["Velocidad", f(m.v) + T`\,\mathrm{m/s}`],
      ["Aceleración", T`-9.81\,\mathrm{m/s^2}`],
    ];
    prompt =
      "Localiza la altura máxima. ¿Qué signo tiene la velocidad antes y después de ella?";
  }
  if (type === "circuit") {
    body = graph(
      `<path d="M100 130V65H180M270 65H320M410 65H470V245H100V165" fill="none" stroke="#487157" stroke-width="3"/><path d="M77 130H123M85 150H115M100 150V165" stroke="#30563c" stroke-width="3"/><rect x="180" y="48" width="90" height="34" fill="#d8dfcf" stroke="#527553" stroke-width="2"/><rect x="320" y="48" width="90" height="34" fill="#d8dfcf" stroke="#527553" stroke-width="2"/>${eq("R_1=" + f(m.R1, 0) + "\\,\\Omega", 158, 8, 150)}${eq("R_2=" + f(m.R2, 0) + "\\,\\Omega", 310, 8, 150)}${eq("12\\,\\mathrm V", 15, 177, 90)}${eq("I=" + f(m.I) + "\\,\\mathrm A", 235, 205, 160)}${eq("V_1=" + f(m.V1) + "\\,\\mathrm V", 163, 105, 160)}${eq("V_2=" + f(m.V2) + "\\,\\mathrm V", 319, 105, 160)}<path d="M235 245h35m-8-6 8 6-8 6" fill="none" stroke="#30563c" stroke-width="2"/>`,
      `Dos resistencias en serie. Corriente ${f(m.I)}A, voltajes ${f(m.V1)} y ${f(m.V2)}V suman 12 V`,
    );
    controls =
      control("resistanceA", T`Resistencia \(R_1\), ohms`, m.R1, 1, 20, 1) +
      control("resistanceB", T`Resistencia \(R_2\), ohms`, m.R2, 1, 20, 1);
    formula = T`I=\frac{12}{R_1+R_2},\quad V_1+V_2=12\,\mathrm V`;
    caption =
      "Fuente ideal de 12 V y dos resistencias en serie. La misma corriente pasa por las dos; las caídas de voltaje se suman. Las unidades se conservan en todas las relaciones.";
    facts = [
      ["Corriente", f(m.I) + T`\,\mathrm A`],
      ["Potencia total", f(m.power) + T`\,\mathrm W`],
      ["Voltaje total", T`12\,\mathrm V`],
    ];
    prompt =
      "Aumenta una resistencia: ¿qué pasa con la corriente de todo el circuito?";
  }
  if (type === "revolution") {
    const end = 110 + m.L * 115,
      ry = m.L * 45,
      rx = ry * 0.35;
    body = graph(
      `<path d="M75 150H525" stroke="#a1b6a4" stroke-dasharray="5 5"/><path d="M110 150L${end} ${150 - ry}V${150 + ry}Z" fill="#dae4d4" fill-opacity=".65" stroke="#547f5a" stroke-width="2"/><ellipse cx="${end}" cy="150" rx="${rx}" ry="${ry}" fill="#baceba" fill-opacity=".45" stroke="#547f5a" stroke-width="2"/><path d="M110 150L${end} ${150 - ry}" stroke="#a17c3e" stroke-width="3"/>${eq("y=x", 144, 35, 100)}${eq("L=" + f(m.L), 220, 262, 140)}${eq("r=L", end + 10, 135, 90)}`,
      `El segmento y=x de 0 a ${f(m.L)} gira alrededor del eje x y forma cono con radio y altura ${f(m.L)}`,
    );
    controls = control("length", T`Longitud \(L\)`, m.L, 0.5, 3, 0.05);
    formula = T`V=\pi\int_0^L x^2\,dx=\frac{\pi L^3}{3}`;
    caption = T`Al girar \(y=x\) alrededor del eje horizontal, cada corte tiene radio \(x\). Es un cono de altura y radio \(L\). El dibujo es una proyección; las cantidades corresponden al sólido real.`;
    facts = [
      ["Altura", f(m.L)],
      ["Radio", f(m.r)],
      ["Volumen", f(m.volume)],
    ];
    prompt =
      "Duplica la altura y el radio a la vez. ¿Por qué el volumen se multiplica por ocho?";
  }
  return `<div class="visualization discovery" data-discovery-model="${type}">${body}<div class="viz-controls">${controls}</div><div class="viz-stats">${facts.map(([a, b]) => `<div><small>${a}</small><strong>${math(b)}</strong></div>`).join("")}</div><p class="viz-caption">${rich(caption)}</p><div class="viz-equation">${math(formula, true)}</div><p class="discovery-question"><strong>Piensa.</strong> ${prompt}</p></div>`;
}
