import { tex } from "./math.js?v=14.0.0";
// Authored mathematical copy uses explicit TeX delimiters. Nothing is inferred
// from prose, and every non-mathematical fragment is HTML-escaped.
export const escapeHTML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function math(source, display = false) {
  return `<span class="math ${display ? "math-block display" : "math-inline"}">${display ? "\\[" : "\\("}${escapeHTML(source)}${display ? "\\]" : "\\)"}</span>`;
}
export function rich(source) {
  const text = String(source ?? "");
  const re = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
  let html = "",
    at = 0,
    m;
  while ((m = re.exec(text))) {
    html += escapeHTML(text.slice(at, m.index));
    html += math(m[1] ?? m[2], m[1] !== undefined);
    at = re.lastIndex;
  }
  return html + escapeHTML(text.slice(at));
}
export function svgMath(source, x, y, width = 130, height = 40) {
  return `<foreignObject x="${x}" y="${y}" width="${width}" height="${height}"><div xmlns="http://www.w3.org/1999/xhtml" class="svg-math">${math(source)}</div></foreignObject>`;
}
export function unitTex(unit) {
  const symbols = {
    "²": "^2",
    "³": "^3",
    "⁻": "-",
    "·": "\\,",
    Ω: "\\Omega",
    "°": "{}^\\circ",
    μ: "\\mu",
    µ: "\\mu",
    "%": "\\%",
    " ": "\\,",
  };
  return String(unit)
    .split(/([²³⁻·Ω°μµ% ])/)
    .map(
      (x) =>
        symbols[x] ?? "\\mathrm{" + x.replace(/[^a-zA-Z0-9/(). -]/g, "") + "}",
    )
    .join("")
    .replace(/\\mathrm\{\}/g, "");
}

export function keyLabel(key) {
  const map = {
    ".": ".",
    "/": "\\frac{\\square}{\\square}",
    "*": "\\times",
    "-": "-",
    "+": "+",
    "%": "\\%",
    "^": "x^n",
    "^2": "x^2",
    "^3": "x^3",
    "(": "(",
    ")": ")",
    "sin(": "\\sin",
    "cos(": "\\cos",
    "tan(": "\\tan",
    "asin(": "\\sin^{-1}",
    "acos(": "\\cos^{-1}",
    "atan(": "\\tan^{-1}",
    "sqrt(": "\\sqrt{\\phantom{x}}",
    "ln(": "\\ln",
    "log(": "\\log",
    "exp(": "e^x",
    "abs(": "|x|",
    pi: "\\pi",
    ans: "\\mathrm{Ans}",
    "!": "!",
  };
  if (key === "AC" || key === "⌫") return escapeHTML(key);
  return math(map[key] ?? tex(key));
}
