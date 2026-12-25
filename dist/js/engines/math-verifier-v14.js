// Motor de verificación matemática rigurosa — Quetzal Academy V14.
// Reutiliza el parser seguro de math.js (sin eval ni new Function).
// Soporta equivalencia algebraica con restricciones de dominio, unidades SI,
// vectores, matrices, conjuntos de soluciones y residuos de ecuaciones diferenciales.
import { parse, evaluate, polynomial, verify as legacyVerify } from "../math.js?v=14.0.0";

// Dimensiones base SI: [L (m), M (kg), T (s), I (A), Θ (K), N (mol)]
const UNIT_DEFS = {
  // Longitud
  m: { factor: 1, dim: [1, 0, 0, 0, 0, 0] },
  cm: { factor: 0.01, dim: [1, 0, 0, 0, 0, 0] },
  mm: { factor: 0.001, dim: [1, 0, 0, 0, 0, 0] },
  km: { factor: 1000, dim: [1, 0, 0, 0, 0, 0] },
  // Tiempo
  s: { factor: 1, dim: [0, 0, 1, 0, 0, 0] },
  ms: { factor: 0.001, dim: [0, 0, 1, 0, 0, 0] },
  min: { factor: 60, dim: [0, 0, 1, 0, 0, 0] },
  h: { factor: 3600, dim: [0, 0, 1, 0, 0, 0] },
  // Masa
  kg: { factor: 1, dim: [0, 1, 0, 0, 0, 0] },
  g: { factor: 0.001, dim: [0, 1, 0, 0, 0, 0] },
  // Fuerza
  N: { factor: 1, dim: [1, 1, -2, 0, 0, 0] },
  kN: { factor: 1000, dim: [1, 1, -2, 0, 0, 0] },
  // Energía / trabajo
  J: { factor: 1, dim: [2, 1, -2, 0, 0, 0] },
  kJ: { factor: 1000, dim: [2, 1, -2, 0, 0, 0] },
  MJ: { factor: 1e6, dim: [2, 1, -2, 0, 0, 0] },
  // Potencia
  W: { factor: 1, dim: [2, 1, -3, 0, 0, 0] },
  kW: { factor: 1000, dim: [2, 1, -3, 0, 0, 0] },
  mW: { factor: 0.001, dim: [2, 1, -3, 0, 0, 0] },
  // Presión
  Pa: { factor: 1, dim: [-1, 1, -2, 0, 0, 0] },
  kPa: { factor: 1000, dim: [-1, 1, -2, 0, 0, 0] },
  MPa: { factor: 1e6, dim: [-1, 1, -2, 0, 0, 0] },
  // Electricidad y magnetismo
  V: { factor: 1, dim: [2, 1, -3, -1, 0, 0] },
  mV: { factor: 0.001, dim: [2, 1, -3, -1, 0, 0] },
  kV: { factor: 1000, dim: [2, 1, -3, -1, 0, 0] },
  A: { factor: 1, dim: [0, 0, 0, 1, 0, 0] },
  mA: { factor: 0.001, dim: [0, 0, 0, 1, 0, 0] },
  ohm: { factor: 1, dim: [2, 1, -3, -2, 0, 0] },
  kohm: { factor: 1000, dim: [2, 1, -3, -2, 0, 0] },
  C: { factor: 1, dim: [0, 0, 1, 1, 0, 0] },
  F: { factor: 1, dim: [-2, -1, 4, 2, 0, 0] },
  T: { factor: 1, dim: [0, 1, -2, -1, 0, 0] },
  // Frecuencia / ángulo / temp / cantidad
  Hz: { factor: 1, dim: [0, 0, -1, 0, 0, 0] },
  rad: { factor: 1, dim: [0, 0, 0, 0, 0, 0] },
  deg: { factor: Math.PI / 180, dim: [0, 0, 0, 0, 0, 0] },
  K: { factor: 1, dim: [0, 0, 0, 0, 1, 0] },
  mol: { factor: 1, dim: [0, 0, 0, 0, 0, 1] },
  // Compuestas comunes
  "m/s": { factor: 1, dim: [1, 0, -1, 0, 0, 0] },
  "km/h": { factor: 1 / 3.6, dim: [1, 0, -1, 0, 0, 0] },
  "m/s^2": { factor: 1, dim: [1, 0, -2, 0, 0, 0] },
  "N*m": { factor: 1, dim: [2, 1, -2, 0, 0, 0] },
  "m^2": { factor: 1, dim: [2, 0, 0, 0, 0, 0] },
  "cm^2": { factor: 1e-4, dim: [2, 0, 0, 0, 0, 0] },
  "m^3": { factor: 1, dim: [3, 0, 0, 0, 0, 0] },
  "L": { factor: 1e-3, dim: [3, 0, 0, 0, 0, 0] },
  "kg/m^3": { factor: 1, dim: [-3, 1, 0, 0, 0, 0] },
  "rad/s": { factor: 1, dim: [0, 0, -1, 0, 0, 0] },
  "rad/s^2": { factor: 1, dim: [0, 0, -2, 0, 0, 0] },
  "%": { factor: 1, dim: [0, 0, 0, 0, 0, 0] },
};

function normalizeUnitString(rawUnit) {
  return String(rawUnit ?? "")
    .trim()
    .replace(/Ω/g, "ohm")
    .replace(/ω/g, "ohm")
    .replace(/kΩ/g, "kohm")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/[·×]/g, "*")
    .replace(/\s+/g, "")
    .replace(/°/g, "deg");
}

function dimsEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function parseUnitSpec(unitStr) {
  const norm = normalizeUnitString(unitStr);
  if (!norm) return { unit: "", factor: 1, dim: [0, 0, 0, 0, 0, 0] };
  if (Object.hasOwn(UNIT_DEFS, norm)) return { unit: norm, ...UNIT_DEFS[norm] };

  // Fallback compuesto simple: a/b o a*b con exponente entero opcional
  const parts = norm.split("/");
  if (parts.length > 2) return null;
  let factor = 1;
  const dim = [0, 0, 0, 0, 0, 0];

  const applySide = (side, sign) => {
    if (!side) return false;
    const tokens = side.split("*");
    for (const tok of tokens) {
      const m = tok.match(/^([a-zA-Z%]+)(?:\^([+-]?\d+))?$/);
      if (!m) return false;
      const base = m[1];
      const exp = m[2] ? Number(m[2]) : 1;
      if (!Object.hasOwn(UNIT_DEFS, base) || !Number.isInteger(exp) || Math.abs(exp) > 6) return false;
      const def = UNIT_DEFS[base];
      factor *= Math.pow(def.factor, sign * exp);
      for (let i = 0; i < 6; i++) dim[i] += sign * exp * def.dim[i];
    }
    return true;
  };

  if (!applySide(parts[0], 1)) return null;
  if (parts.length === 2 && !applySide(parts[1], -1)) return null;
  return { unit: norm, factor, dim };
}

export function parseQuantityWithUnit(input) {
  const text = String(input ?? "").trim().replace(/,/g, ".");
  if (!text) return null;
  // Permite número/expresión seguido de espacio y unidad opcional (p. ej. "500 cm", "2.5 kN", "9.81 m/s^2")
  const m = text.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:\s*\/\s*[+-]?\d+(?:\.\d*)?)?)\s*([a-zA-ZΩωμ°%²³·×*/^0-9-]*)$/);
  if (!m) {
    // Intenta evaluar como expresión pura sin unidad
    try {
      const val = evaluate(text);
      return { value: val, unit: "", unitSpec: { unit: "", factor: 1, dim: [0, 0, 0, 0, 0, 0] }, siValue: val };
    } catch {
      return null;
    }
  }
  let value;
  try {
    value = evaluate(m[1]);
  } catch {
    return null;
  }
  const unitRaw = m[2] || "";
  const unitSpec = parseUnitSpec(unitRaw);
  if (!unitSpec) return { value, unit: unitRaw, unitSpec: null, siValue: NaN, invalidUnit: true };
  return { value, unit: unitSpec.unit, unitSpec, siValue: value * unitSpec.factor };
}

export function verifyWithUnits(raw, expectedValue, expectedUnit = "", { relTol = 0.005, absTol = 1e-6, requireUnit = false } = {}) {
  const expSpec = parseUnitSpec(expectedUnit);
  if (!expSpec) {
    return { ok: false, method: "units", dimensionalOk: false, feedback: `Unidad esperada no reconocida: ${expectedUnit}` };
  }
  const parsed = parseQuantityWithUnit(raw);
  if (!parsed || !Number.isFinite(parsed.value)) {
    return { ok: false, method: "units", dimensionalOk: false, feedback: "No se pudo interpretar el valor numérico y su unidad." };
  }
  if (parsed.invalidUnit) {
    return { ok: false, method: "units", dimensionalOk: false, feedback: `Unidad no reconocida: «${parsed.unit}». Usa unidades del Sistema Internacional.` };
  }
  const expSI = Number(expectedValue) * expSpec.factor;
  if (!parsed.unit && requireUnit && expectedUnit) {
    return { ok: false, method: "units", dimensionalOk: false, feedback: `Falta indicar la unidad (se espera dimensión compatible con ${expectedUnit}).` };
  }
  if (parsed.unit && !dimsEqual(parsed.unitSpec.dim, expSpec.dim)) {
    return {
      ok: false,
      method: "units",
      dimensionalOk: false,
      normalized: `${parsed.value} ${parsed.unit}`,
      feedback: `Incompatibilidad dimensional: «${parsed.unit}» no tiene la misma dimensión física que «${expectedUnit || "adimensional"}».`,
    };
  }
  const gotSI = parsed.unit ? parsed.siValue : parsed.value * expSpec.factor;
  const tol = Math.max(absTol * expSpec.factor, Math.abs(expSI) * relTol);
  const ok = Math.abs(gotSI - expSI) <= tol;
  return {
    ok,
    method: "units-si",
    dimensionalOk: true,
    normalized: `${parsed.value} ${parsed.unit || expectedUnit}`.trim(),
    siGot: gotSI,
    siExpected: expSI,
    expectedDisplay: `${expectedValue} ${expectedUnit}`.trim(),
    feedback: ok
      ? parsed.unit && normalizeUnitString(parsed.unit) !== normalizeUnitString(expectedUnit)
        ? `Correcto por conversión SI: ${parsed.value} ${parsed.unit} equivale al valor esperado en ${expectedUnit}.`
        : "Valor numérico y dimensión SI correctos."
      : `La dimensión es correcta, pero la magnitud no coincide (esperado ≈ ${expectedValue} ${expectedUnit}).`,
  };
}

function hasRestrictedDivision(ast, variable = "x") {
  let found = false;
  const containsVar = (n) => {
    if (!n) return false;
    if (n.t === "var" && n.v === variable) return true;
    return containsVar(n.a) || containsVar(n.b);
  };
  const walk = (n) => {
    if (!n || found) return;
    if (n.t === "op" && n.v === "/" && containsVar(n.b)) found = true;
    walk(n.a);
    walk(n.b);
  };
  walk(ast);
  return found;
}

export function verifyAlgebraicEquivalence(raw, expected, { variable = "x", domainRestrictions = [], points = [-2.3, -1.1, -0.4, 0.3, 0.85, 1.7, 2.9], tol = 1e-6 } = {}) {
  try {
    // 1. Equivalencia polinómica exacta en Q[x] si ambas son polinomios puros
    const pRaw = polynomial(raw, variable);
    const pExp = polynomial(expected, variable);
    const ok = pRaw === pExp;
    return {
      ok,
      method: "exact-polynomial",
      dimensionalOk: true,
      expectedDisplay: expected,
      feedback: ok ? "Equivalencia algebraica exacta verificada en los reales." : "Los coeficientes polinómicos no coinciden.",
    };
  } catch {
    // 2. Fallback para expresiones racionales / trascendentes con revisión de dominio
    let astRaw, astExp;
    try {
      astRaw = parse(raw);
      astExp = parse(expected);
    } catch (err) {
      return { ok: false, method: "syntax", dimensionalOk: true, feedback: err.message };
    }
    // Verifica explícitamente que no se haya introducido un hueco de dominio en puntos restringidos
    if (hasRestrictedDivision(astRaw, variable) !== hasRestrictedDivision(astExp, variable)) {
      for (const x0 of domainRestrictions) {
        let rawUndef = false;
        let expUndef = false;
        try { evaluate(astRaw, { [variable]: x0 }); } catch { rawUndef = true; }
        try { evaluate(astExp, { [variable]: x0 }); } catch { expUndef = true; }
        if (rawUndef !== expUndef) {
          return {
            ok: false,
            method: "domain-check",
            dimensionalOk: true,
            feedback: `La expresión altera el dominio en ${variable} = ${x0}. No canceles factores que producen huecos removibles sin declarar la restricción.`,
          };
        }
      }
    }
    // También evalúa puntos restringidos si no hay división
    let validSamples = 0;
    for (const x of points) {
      if (domainRestrictions.some((r) => Math.abs(x - r) < 1e-9)) continue;
      let a, b;
      try {
        a = evaluate(astRaw, { [variable]: x });
        b = evaluate(astExp, { [variable]: x });
      } catch {
        continue;
      }
      if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
      validSamples++;
      if (Math.abs(a - b) > Math.max(tol, Math.abs(b) * tol)) {
        return {
          ok: false,
          method: "symbolic-numeric-multi-point",
          dimensionalOk: true,
          feedback: `Las expresiones difieren al evaluar en ${variable} = ${x}.`,
        };
      }
    }
    if (validSamples < 3) {
      return { ok: false, method: "domain-check", dimensionalOk: true, feedback: "No hubo suficientes puntos válidos en el dominio para comprobar equivalencia." };
    }
    return {
      ok: true,
      method: "symbolic-numeric-multi-point",
      dimensionalOk: true,
      expectedDisplay: expected,
      feedback: "Equivalencia verificada en múltiples puntos del dominio válido.",
    };
  }
}

export function parseVector(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  // Formato i, j, k: p. ej. "2i - 3j + k" o "1.5i + 0j"
  if (/[ijk]/i.test(s) && !/[[\]()]/.test(s)) {
    let x = 0, y = 0, z = 0;
    const cleaned = s.replace(/\s+/g, "").replace(/-/g, "+-");
    const terms = cleaned.split("+").filter(Boolean);
    for (const t of terms) {
      const m = t.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)?)([ijk])$/i);
      if (!m) return null;
      const coef = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
      if (!Number.isFinite(coef)) return null;
      const axis = m[2].toLowerCase();
      if (axis === "i") x += coef;
      if (axis === "j") y += coef;
      if (axis === "k") z += coef;
    }
    return s.toLowerCase().includes("k") ? [x, y, z] : [x, y];
  }
  const inner = s.replace(/^[[(<]\s*/, "").replace(/\s*[\])>]$/, "");
  const parts = inner.split(/[,;\s]+/).filter(Boolean);
  if (parts.length < 2) return null;
  const nums = [];
  for (const p of parts) {
    try { nums.push(evaluate(p)); } catch { return null; }
  }
  return nums;
}

export function verifyVector(raw, expectedArr, tol = 1e-3) {
  const got = parseVector(raw);
  if (!got) return { ok: false, method: "vector", feedback: "Formato de vector no válido. Usa [a,b] o [a,b,c] o ai+bj+ck." };
  if (got.length !== expectedArr.length) {
    return { ok: false, method: "vector", feedback: `Dimensión distinta: enviaste ${got.length} componentes y se esperan ${expectedArr.length}.` };
  }
  const ok = expectedArr.every((v, i) => Math.abs(got[i] - v) <= Math.max(tol, Math.abs(v) * tol));
  return {
    ok,
    method: "vector",
    normalized: `[${got.join(", ")}]`,
    expectedDisplay: `[${expectedArr.join(", ")}]`,
    feedback: ok ? "Componentes vectoriales correctas." : "Revisa magnitud o signo en alguna componente del vector.",
  };
}

export function parseMatrix(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  // Formato [[1,2],[3,4]] o "1,2;3,4"
  try {
    if (s.startsWith("[[") && s.endsWith("]]")) {
      const inner = s.slice(2, -2);
      const rows = inner.split(/\]\s*,\s*\[/);
      return rows.map((r) => r.split(",").map((c) => evaluate(c.trim())));
    }
    const rows = s.split(";").map((r) => r.trim()).filter(Boolean);
    if (rows.length < 2) return null;
    const mat = rows.map((r) => r.split(/[, ]+/).filter(Boolean).map((c) => evaluate(c)));
    const cols = mat[0].length;
    if (!mat.every((r) => r.length === cols)) return null;
    return mat;
  } catch {
    return null;
  }
}

export function verifyMatrix(raw, expected2D, tol = 1e-3) {
  const got = parseMatrix(raw);
  if (!got) return { ok: false, method: "matrix", feedback: "Formato de matriz no válido. Usa [[a,b],[c,d]] o filas separadas por «;»." };
  if (got.length !== expected2D.length || got[0].length !== expected2D[0].length) {
    return { ok: false, method: "matrix", feedback: `Dimensión de matriz incorrecta: se esperaba ${expected2D.length}×${expected2D[0].length}.` };
  }
  const ok = expected2D.every((row, i) => row.every((v, j) => Math.abs(got[i][j] - v) <= Math.max(tol, Math.abs(v) * tol)));
  return {
    ok,
    method: "matrix",
    expectedDisplay: JSON.stringify(expected2D),
    feedback: ok ? "Entradas matriciales verificadas." : "Al menos una entrada de la matriz no coincide.",
  };
}

export function verifySolutionSet(raw, expectedArr, tol = 1e-3) {
  const cleaned = String(raw ?? "").trim().replace(/^\{|\}$/g, "");
  if (!cleaned) return { ok: false, method: "solution-set", feedback: "Escribe todas las soluciones separadas por comas (p. ej. -2, 3)." };
  const parts = cleaned.split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
  let got;
  try {
    got = parts.map((p) => evaluate(p.replace(/^[a-z]\s*=\s*/i, "")));
  } catch {
    return { ok: false, method: "solution-set", feedback: "No se pudieron evaluar todas las raíces enviadas." };
  }
  const expSorted = [...expectedArr].sort((a, b) => a - b);
  const gotSorted = [...got].sort((a, b) => a - b);
  if (gotSorted.length !== expSorted.length) {
    return {
      ok: false,
      method: "solution-set",
      feedback: `Se esperaban ${expSorted.length} ${expSorted.length === 1 ? "solución" : "soluciones"} y enviaste ${gotSorted.length}.`,
    };
  }
  const ok = expSorted.every((v, i) => Math.abs(gotSorted[i] - v) <= Math.max(tol, Math.abs(v) * tol));
  return {
    ok,
    method: "solution-set",
    normalized: `{${gotSorted.join(", ")}}`,
    expectedDisplay: `{${expSorted.join(", ")}}`,
    feedback: ok ? "Conjunto solución completo y correcto (independiente del orden)." : "Alguna raíz del conjunto no coincide.",
  };
}

export function verifyODEResidual(exprStr, { residualFn, variable = "x", points = [0.2, 0.7, 1.3, 1.9], initialConditions = [], tol = 1e-3 } = {}) {
  let ast;
  try {
    ast = parse(String(exprStr ?? "").replace(/^[a-z]\([a-z]\)\s*=\s*/i, "").replace(/^[a-z]\s*=\s*/i, ""));
  } catch (err) {
    return { ok: false, method: "ode-residual", residual: Infinity, feedback: err.message };
  }
  const y = (x) => evaluate(ast, { [variable]: x });
  const h = 1e-3;
  const yp = (x) => (-y(x + 2 * h) + 8 * y(x + h) - 8 * y(x - h) + y(x - 2 * h)) / (12 * h);
  const ypp = (x) => (-y(x + 2 * h) + 16 * y(x + h) - 30 * y(x) + 16 * y(x - h) - y(x - 2 * h)) / (12 * h * h);

  let maxRes = 0;
  try {
    for (const x of points) {
      const res = Math.abs(residualFn(x, y(x), yp(x), ypp(x)));
      if (!Number.isFinite(res)) return { ok: false, method: "ode-residual", residual: Infinity, feedback: "La solución se indefine en algún punto del dominio." };
      if (res > maxRes) maxRes = res;
    }
    for (const ic of initialConditions) {
      const got = ic.order === 1 ? yp(ic.x) : y(ic.x);
      if (Math.abs(got - ic.value) > tol * 5) {
        return {
          ok: false,
          method: "ode-ic",
          residual: maxRes,
          feedback: `No satisface la condición inicial: en ${variable}=${ic.x} dio ${got.toFixed(4)} y se espera ${ic.value}.`,
        };
      }
    }
  } catch (err) {
    return { ok: false, method: "ode-residual", residual: Infinity, feedback: `Error al evaluar la EDO: ${err.message}` };
  }

  const ok = maxRes <= tol;
  return {
    ok,
    method: "ode-residual",
    residual: maxRes,
    feedback: ok
      ? `Solución verificada por residuo de EDO (máx. residuo ${maxRes.toExponential(2)}) y condiciones iniciales.`
      : `La función propuesta no anula la ecuación diferencial (residuo máximo ${maxRes.toExponential(2)}).`,
  };
}

export function verifyUnified(spec, raw) {
  if (!spec) return { ok: false, method: "unknown", feedback: "Especificación de verificación vacía." };
  if (spec.kind === "units") {
    return verifyWithUnits(raw, spec.answer, spec.unit || "", {
      relTol: spec.relTol ?? 0.005,
      absTol: spec.absTol ?? 1e-6,
      requireUnit: spec.requireUnit ?? false,
    });
  }
  if (spec.kind === "algebra") {
    return verifyAlgebraicEquivalence(raw, spec.answer, {
      variable: spec.variable || "x",
      domainRestrictions: spec.domainRestrictions || [],
    });
  }
  if (spec.kind === "vector") return verifyVector(raw, spec.answer, spec.tol ?? 1e-3);
  if (spec.kind === "matrix") return verifyMatrix(raw, spec.answer, spec.tol ?? 1e-3);
  if (spec.kind === "solution-set") return verifySolutionSet(raw, spec.answer, spec.tol ?? 1e-3);
  if (spec.kind === "ode") return verifyODEResidual(raw, spec);
  const base = legacyVerify(spec, raw);
  return {
    ...base,
    method: spec.type || "legacy",
    feedback: base.ok ? "Respuesta verificada correctamente." : base.error || "Revisa el procedimiento y vuelve a intentarlo.",
  };
}
