// Small, bounded expression grammar. No eval, Function or numeric sampling.
const FUNCS = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "sqrt",
  "abs",
  "log",
  "ln",
  "exp",
]);
export function parse(source) {
  let s = String(source ?? "")
    .trim()
    .replace(/,/g, ".")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[−–]/g, "-")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt")
    .replace(/sen/gi, "sin")
    .replace(/\s+/g, "");
  if (!s || s.length > 200)
    throw Error("Escribe una expresión de hasta 200 caracteres.");
  let raw = [],
    i = 0;
  while (i < s.length) {
    let m = s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);
    if (m) {
      raw.push({ t: "num", v: m[0] });
      i += m[0].length;
      continue;
    }
    m = s
      .slice(i)
      .match(
        /^(?:asin|acos|atan|sqrt|sin|cos|tan|abs|log|ln|exp|ans|pi|[a-z])/i,
      );
    if (m) {
      raw.push({ t: "name", v: m[0].toLowerCase() });
      i += m[0].length;
      continue;
    }
    if ("+-*/^()!%".includes(s[i])) {
      raw.push({ t: s[i], v: s[i++] });
      continue;
    }
    throw Error(
      "Símbolo no admitido. Usa números, funciones y operadores matemáticos.",
    );
  }
  let ts = [];
  for (let k = 0; k < raw.length; k++) {
    const a = raw[k],
      b = raw[k - 1];
    if (
      b &&
      ["num", "name", ")", "!", "%"].includes(b.t) &&
      !FUNCS.has(b.v) &&
      ["num", "name", "("].includes(a.t)
    )
      ts.push({ t: "*" });
    ts.push(a);
  }
  let p = 0,
    depth = 0;
  function read(min = 0) {
    if (++depth > 40) throw Error("Demasiados paréntesis.");
    const t = ts[p++];
    if (!t) throw Error("Completa la expresión.");
    let n;
    if (t.t === "num") n = { t: "num", v: t.v };
    else if (t.t === "+" || t.t === "-") n = { t: "neg", a: read(25), v: t.t };
    else if (t.t === "(") {
      n = read();
      if (ts[p++]?.t !== ")") throw Error("Falta cerrar un paréntesis.");
    } else if (t.t === "name") {
      if (FUNCS.has(t.v)) {
        if (ts[p++]?.t !== "(")
          throw Error("Usa paréntesis después de la función.");
        n = { t: "fn", v: t.v, a: read() };
        if (ts[p++]?.t !== ")") throw Error("Falta cerrar un paréntesis.");
      } else n = { t: "var", v: t.v };
    } else throw Error("Revisa el orden de los operadores.");
    while (p < ts.length) {
      const op = ts[p].t;
      if (op === "!" || op === "%") {
        if (min > 45) break;
        p++;
        n = { t: "post", v: op, a: n };
        continue;
      }
      const bp = {
        "+": [10, 11],
        "-": [10, 11],
        "*": [20, 21],
        "/": [20, 21],
        "^": [30, 30],
      }[op];
      if (!bp || bp[0] < min) break;
      p++;
      n = { t: "op", v: op, a: n, b: read(bp[1]) };
    }
    depth--;
    return n;
  }
  const ast = read();
  if (p !== ts.length)
    throw Error("Hay un paréntesis u operador fuera de lugar.");
  return ast;
}
export function evaluate(source, vars = {}, angle = "RAD", ans = 0) {
  const ast = typeof source === "string" ? parse(source) : source;
  const rad = (x) => (angle === "DEG" ? (x * Math.PI) / 180 : x);
  const deg = (x) => (angle === "DEG" ? (x * 180) / Math.PI : x);
  function ev(n) {
    if (n.t === "num") return Number(n.v);
    if (n.t === "var") {
      if (n.v === "pi") return Math.PI;
      if (n.v === "e") return Math.E;
      if (n.v === "ans") return ans;
      if (Object.hasOwn(vars, n.v)) return Number(vars[n.v]);
      throw Error("Variable no disponible: " + n.v);
    }
    if (n.t === "neg") return (n.v === "-" ? -1 : 1) * ev(n.a);
    if (n.t === "post") {
      let a = ev(n.a);
      if (n.v === "%") return a / 100;
      if (a < 0 || a > 170 || !Number.isInteger(a))
        throw Error("El factorial requiere un entero de 0 a 170.");
      let v = 1;
      for (let j = 2; j <= a; j++) v *= j;
      return v;
    }
    if (n.t === "fn") {
      let a = ev(n.a);
      if (n.v === "tan" && Math.abs(Math.cos(rad(a))) < 1e-14)
        throw Error("La tangente no está definida en ese ángulo.");
      return {
        sin: (x) => Math.sin(rad(x)),
        cos: (x) => Math.cos(rad(x)),
        tan: (x) => Math.tan(rad(x)),
        asin: (x) => deg(Math.asin(x)),
        acos: (x) => deg(Math.acos(x)),
        atan: (x) => deg(Math.atan(x)),
        sqrt: Math.sqrt,
        abs: Math.abs,
        log: Math.log10,
        ln: Math.log,
        exp: Math.exp,
      }[n.v](a);
    }
    const a = ev(n.a),
      b = ev(n.b);
    if (n.v === "/") {
      if (b === 0) throw Error("No se puede dividir entre cero.");
      return a / b;
    }
    if (n.v === "^" && Math.abs(b) > 1000)
      throw Error("Exponente fuera del rango de la calculadora.");
    return n.v === "+"
      ? a + b
      : n.v === "-"
        ? a - b
        : n.v === "*"
          ? a * b
          : Math.pow(a, b);
  }
  const v = ev(ast);
  if (!Number.isFinite(v))
    throw Error(
      "La expresión está fuera de su dominio real o del rango numérico.",
    );
  return v;
}
const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1n;
};
function frac(a, b = 1n) {
  if (!b) throw Error("División entre cero.");
  if (b < 0n) {
    a = -a;
    b = -b;
  }
  const g = gcd(a, b);
  return [a / g, b / g];
}
const add = (a, b) => frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mul = (a, b) => frac(a[0] * b[0], a[1] * b[1]);
function decimal(s) {
  const [mant, exp = "0"] = s.toLowerCase().split("e");
  if (Math.abs(Number(exp)) > 30)
    throw Error("Número demasiado grande para la verificación exacta.");
  const d = (mant.split(".")[1] || "").length - Number(exp),
    v = BigInt(mant.replace(".", ""));
  return d >= 0 ? frac(v, 10n ** BigInt(d)) : frac(v * 10n ** BigInt(-d));
}
// Polynomial ring Q[x]. Variable denominators are deliberately rejected so that
// expressions with removable holes cannot silently change the domain R.
export function polynomial(source, variable = "x") {
  const ast = parse(source);
  const sum = (a, b, sign = 1) => {
    const c = [...a];
    for (let j = 0; j < b.length; j++)
      c[j] = add(c[j] || [0n, 1n], [b[j][0] * BigInt(sign), b[j][1]]);
    return c;
  };
  const product = (a, b) => {
    if (a.length + b.length > 26) throw Error("Grado máximo admitido: 24.");
    let c = Array.from({ length: a.length + b.length - 1 }, () => [0n, 1n]);
    a.forEach((x, i) =>
      b.forEach((y, j) => (c[i + j] = add(c[i + j], mul(x, y)))),
    );
    return c;
  };
  function pol(n) {
    if (n.t === "num") return [decimal(n.v)];
    if (n.t === "var" && n.v === variable)
      return [
        [0n, 1n],
        [1n, 1n],
      ];
    if (n.t === "neg")
      return pol(n.a).map((x) => [x[0] * (n.v === "-" ? -1n : 1n), x[1]]);
    if (n.t !== "op")
      throw Error(
        "En esta respuesta usa un polinomio en " +
          variable +
          ", con coeficientes numéricos.",
      );
    const a = pol(n.a),
      b = pol(n.b);
    if (n.v === "+") return sum(a, b);
    if (n.v === "-") return sum(a, b, -1);
    if (n.v === "*") return product(a, b);
    if (n.v === "/") {
      if (b.length !== 1 || !b[0][0])
        throw Error(
          "Divide solo entre constantes distintas de cero; conserva el dominio real.",
        );
      return a.map((x) => mul(x, frac(b[0][1], b[0][0])));
    }
    if (b.length !== 1 || b[0][1] !== 1n || b[0][0] < 0n || b[0][0] > 12n)
      throw Error("Usa potencias enteras entre 0 y 12.");
    let v = [[1n, 1n]];
    for (let k = 0n; k < b[0][0]; k++) v = product(v, a);
    return v;
  }
  const c = pol(ast);
  while (c.length > 1 && c.at(-1)[0] === 0n) c.pop();
  return c.map((x) => x.join("/")).join(";");
}
export function verify(question, raw) {
  if (
    question.type === "number" &&
    question.unit === "%" &&
    /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)\s*%\s*$/.test(raw)
  )
    raw = raw.replace("%", "");
  try {
    if (question.type === "choice")
      return { ok: String(raw) === String(question.answer) };
    if (question.type === "blocks") return { ok: raw === question.answer };
    if (question.type === "expr")
      return {
        ok:
          polynomial(raw, question.variable || "x") ===
          polynomial(question.answer, question.variable || "x"),
      };
    const got = evaluate(raw),
      want = evaluate(question.answer);
    return {
      ok:
        Math.abs(got - want) <=
        Math.max(
          question.absoluteTolerance ??
            (want === 0 ? 1e-10 : Math.abs(want) * 1e-8),
          Math.abs(want) * (question.relativeTolerance ?? 0.0001),
        ),
    };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
export function tex(source) {
  try {
    const ast = parse(source);
    function t(n) {
      if (n.t === "num") {
        const v = n.v.split(/[eE]/);
        return v.length === 2 ? `${v[0]}\\times 10^{${v[1]}}` : n.v;
      }
      if (n.t === "var")
        return n.v === "pi" ? "\\pi" : n.v === "ans" ? "\\mathrm{Ans}" : n.v;
      if (n.t === "neg")
        return (
          n.v +
          (n.a.t === "op" && ["+", "-"].includes(n.a.v)
            ? `\\left(${t(n.a)}\\right)`
            : t(n.a))
        );
      if (n.t === "post")
        return `${n.a.t === "op" ? `\\left(${t(n.a)}\\right)` : t(n.a)}${n.v === "%" ? "\\%" : "!"}`;
      if (n.t === "fn")
        return n.v === "sqrt"
          ? `\\sqrt{${t(n.a)}}`
          : n.v === "abs"
            ? `\\left|${t(n.a)}\\right|`
            : `\\operatorname{${n.v}}\\left(${t(n.a)}\\right)`;
      const a = t(n.a),
        b = t(n.b),
        wrap = (x) =>
          (x.t === "op" && ["+", "-"].includes(x.v)) || x.t === "neg"
            ? `\\left(${t(x)}\\right)`
            : t(x);
      return n.v === "/"
        ? `\\frac{${a}}{${b}}`
        : n.v === "^"
          ? `{${wrap(n.a)}}^{${b}}`
          : n.v === "*"
            ? `${wrap(n.a)}${
                n.b.t === "num" ||
                (n.b.t === "op" && n.b.v === "^" && n.b.a.t === "num")
                  ? "\\cdot "
                  : "\\,"
              }${wrap(n.b)}`
            : `${a}${n.v}${n.v === "-" ? wrap(n.b) : b}`;
    }
    return t(ast);
  } catch {
    return "\\text{Completa la expresión…}";
  }
}
export const format = (v) =>
  Number(v.toPrecision(11)).toLocaleString("es-MX", {
    maximumSignificantDigits: 11,
  });
