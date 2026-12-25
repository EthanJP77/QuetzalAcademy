import fs from "node:fs";
import { catalog, lessons, questions } from "../dist/js/content.js";
import { teachingGuides } from "../dist/js/teaching-data.js";
import { seriesProblems } from "../dist/js/series-data.js";
import { math } from "../dist/js/rendering.js";
const expressions = new Set();
function walk(x, key = "") {
  if (typeof x === "string") {
    if (["formula", "tex", "resultTex", "exampleTex"].includes(key))
      expressions.add(x);
    for (const re of [/\\\(([\s\S]*?)\\\)/g, /\\\[([\s\S]*?)\\\]/g])
      for (const m of x.matchAll(re)) expressions.add(m[1]);
  } else if (Array.isArray(x)) {
    if (key === "exampleSteps" || key === "steps")
      for (const row of x)
        if (Array.isArray(row) && typeof row[1] === "string")
          expressions.add(row[1]);
    x.forEach((v) => walk(v));
  } else if (x && typeof x === "object")
    for (const [k, v] of Object.entries(x)) walk(v, k);
}
walk({ lessons, questions, teachingGuides, seriesProblems });
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>QA matemático V9</title><script>window.MathJax={tex:{inlineMath:[['\\\\(','\\\\)']],displayMath:[['\\\\[','\\\\]']]},svg:{fontCache:'local'},options:{enableMenu:false},startup:{typeset:false}};</script><script defer src="./vendor/mathjax-tex-svg.js"></script><style>body{font:14px Arial;background:#f1f0e5;color:#173b2b;margin:25px}section{border-bottom:1px solid #ccc;padding:15px;max-width:900px;overflow:auto}#status{position:sticky;top:0;background:#153b2b;color:white;padding:20px}</style><h1>Corpus matemático de Quetzal Academy V9</h1><p id="status" role="status">Preparando ${expressions.size} expresiones…</p><main>${[...expressions].map((t, i) => `<section data-index="${i}">${math(t, true)}</section>`).join("")}</main><script>window.addEventListener('load',async()=>{await MathJax.startup.promise;await MathJax.typesetPromise([document.querySelector('main')]);const errors=document.querySelectorAll('mjx-merror,[data-mjx-error]');document.querySelector('#status').textContent='Finalizado: '+document.querySelectorAll('mjx-container').length+' expresiones · '+errors.length+' errores de TeX';document.title='QA V9 · '+errors.length+' errores';});</script></html>`;
fs.writeFileSync("dist/__math-qa.html", html);
let harness = fs
  .readFileSync("tests/mobile-harness.html", "utf8")
  .replaceAll("?v=8.0.2", "?v=9.0.0")
  .replace("<option>768</option>", "<option>412</option><option>768</option>")
  .replace(
    '<option value="formulas">',
    '<option value="subjects">Materias</option><option value="practice">Practicar</option><option value="series">Series</option><option value="tools">Herramientas</option><option value="formulas">',
  )
  .replace(
    "import {lessons,catalog}",
    "import {seriesProblems} from './js/series-data.js?v=9.0.0';import {lessons,catalog}",
  )
  .replace(
    "['Materias',catalog",
    "['Series interactivas',seriesProblems.map(p=>['series/'+p.id,p.title])],['Materias',catalog",
  );
fs.writeFileSync("dist/__qa.html", harness);
console.log(
  "Prepared mobile harness and " +
    expressions.size +
    " unique TeX expressions. Remove dist/__qa.html and dist/__math-qa.html before publication.",
);
