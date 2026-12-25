import { allSeriesProblems, catalog } from "./content.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "./rendering.js?v=14.0.0";
import { icon } from "./visuals.js?v=14.0.0";
import { diagnoseMistake } from "./engines/misconception-engine.js?v=14.0.0";
import { q01Mascot } from "./ui/mascot-q01.js?v=14.0.0";

export const seriesQuestionId = (p, i) => "series" + p.id + "-" + (i + 1);
export const getSeries = (id) => allSeriesProblems.find((p) => p.id === id);

export const seriesModes = [
  [
    "guided",
    "Resolver conmigo",
    "Una decisión en cada paso. La solución se construye contigo.",
  ],
  [
    "zero",
    "Explícame desde cero",
    "Primero los conceptos previos. Después el procedimiento.",
  ],
  [
    "solo",
    "Yo lo intento",
    "Resuelve con menos ayuda. Las pistas siguen disponibles.",
  ],
  [
    "solution",
    "Ver solución completa",
    "Desarrollo, resultado y comprobación. Sin XP.",
  ],
];

export function newSeriesProgress(mode) {
  return {
    mode,
    step: 0,
    value: "",
    feedback: null,
    hinted: false,
    wrong: 0,
    finished: false,
    viewedSolution: mode === "solution",
    observation: null,
    solved: [],
    values: {},
    xp: 0,
  };
}

const b = (text, action, id, more = "", cls = "secondary") =>
  `<button class="btn ${cls}" data-action="${action}" data-id="${id}" ${more}>${text}</button>`;

export function seriesCatalog(state) {
  const selSubject = state.workspace.seriesSubject || "all";
  const selTopic = state.workspace.seriesTopic || "all";
  const subjectIds = [...new Set(allSeriesProblems.map((p) => p.subjectId))];
  const subjectTitle = (sid) =>
    catalog.courses.find((c) => c.id === sid)?.title || sid;

  const bySubject = allSeriesProblems.filter(
    (p) => selSubject === "all" || p.subjectId === selSubject,
  );
  const topics = [...new Set(bySubject.map((p) => p.topic))];
  const activeTopic = topics.includes(selTopic) ? selTopic : "all";
  const items = bySubject.filter(
    (p) => activeTopic === "all" || p.topic === activeTopic,
  );

  return `<a class="text-link back-link" href="#practice">${icon("back")} Practicar</a>
  <header class="product-heading">
    <span class="eyebrow">${allSeriesProblems.length} problemas · ${subjectIds.length} materias DCB</span>
    <h1>Series de ejercicios</h1>
    <p>Un problema completo. Cuatro formas distintas de entenderlo y comprobarlo.</p>
  </header>
  <section class="series-intro paper">
    <span class="original-label">${icon("book")} Series originales equivalentes</span>
    <h2>Construye el procedimiento paso a paso</h2>
    <p>Basadas en competencias de las ciencias básicas de la FI-UNAM. Los enunciados y desarrollos son originales de Quetzal Academy; las referencias oficiales se conservan sin reproducir PDFs.</p>
    <div class="series-filter-grid">
      <div>
        <label for="series-subject">Materia</label>
        <select id="series-subject">
          <option value="all" ${selSubject === "all" ? "selected" : ""}>Todas las materias (${allSeriesProblems.length})</option>
          ${subjectIds
            .map(
              (sid) =>
                `<option value="${esc(sid)}" ${sid === selSubject ? "selected" : ""}>${esc(subjectTitle(sid))} (${allSeriesProblems.filter((p) => p.subjectId === sid).length})</option>`,
            )
            .join("")}
        </select>
      </div>
      <div>
        <label for="series-topic">Tema</label>
        <select id="series-topic">
          <option value="all" ${activeTopic === "all" ? "selected" : ""}>Todos los temas (${bySubject.length})</option>
          ${topics
            .map(
              (t) =>
                `<option value="${esc(t)}" ${t === activeTopic ? "selected" : ""}>${esc(t)}</option>`,
            )
            .join("")}
        </select>
      </div>
    </div>
  </section>
  <div class="series-problem-list">${items
    .map((p) => {
      const pr = state.series?.[p.id];
      return `<a class="series-problem" href="#series/${esc(p.id)}"><span class="problem-number">${String(p.number).padStart(2, "0")}</span><span><small>${esc(subjectTitle(p.subjectId))} · ${esc(p.topic)}</small><h2>${esc(p.title)}</h2><p>${esc(p.source.reference)}</p><span class="problem-status">${pr?.finished ? "✓ Resolución completada" : pr && pr.mode !== "solution" ? "En curso · paso " + (pr.step + 1) + " de " + p.steps.length : p.steps.length + " pasos · cuatro modalidades"}</span></span>${icon("arrow")}</a>`;
    })
    .join("")}</div>
  <details class="coverage-panel"><summary>Procedencia y revisión</summary><p>Los problemas institucionales permanecen en su documento original. No se afirma licencia de reproducción ni aval de la UNAM. Todas las series cuentan con comprobaciones automáticas y requieren aún revisión independiente por un profesor.</p></details>
  <a class="text-link" href="#course/${esc(selSubject !== "all" ? selSubject : "calculo-diferencial-integral")}/series">Consultar documentos oficiales ${icon("arrow")}</a>`;
}

export function seriesChooser(p) {
  return `<a class="text-link back-link" href="#series">${icon("back")} Series de ejercicios</a><header class="product-heading"><span class="eyebrow">Ejercicio ${String(p.number).padStart(2, "0")} · Original equivalente</span><h1>${esc(p.title)}</h1><p>${rich(p.prompt)}</p></header><section class="mode-options"><h2>¿Cómo quieres resolverlo?</h2>${seriesModes.map(([id, title, description], i) => b(`<span class="row-index">0${i + 1}</span><span><strong>${title}</strong><small>${description}</small></span>${icon("arrow")}`, "series-start", p.id, `data-mode="${id}"`, "mode-option")).join("")}</section><p class="scope-note">${esc(p.source.reference)} · Referencia de competencia, no reproducción del enunciado oficial.</p>`;
}

const info = (p) =>
  `<details class="problem-context"><summary>Datos, objetivo y conceptos</summary><div class="known-grid">${p.known.map((k) => `<div><span>${esc(k.label)}</span>${math(k.tex, true)}</div>`).join("")}</div><p><strong>Buscamos.</strong> ${rich(p.asked)}</p><p><strong>Necesitas.</strong> ${rich(p.prerequisites.join(" · "))}</p><p><strong>Método.</strong> ${rich(p.method)}</p></details>`;

export function fullSolution(p, renderViz) {
  return `<article class="series-solution paper"><span class="eyebrow">SOLUCIÓN COMPLETA · SIN XP</span><h2>Del modelo al resultado.</h2><p>${rich(p.prompt)}</p>${info(p)}${p.diagram ? renderViz(p.diagram, {}, false) : ""}<ol class="solution-steps">${p.steps.map((s, i) => `<li><span class="worked-number">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${rich(s.explanation)}</p>${math(s.formula, true)}<p class="why-step"><strong>Por qué.</strong> ${rich(s.why)}</p></div></li>`).join("")}</ol>${conclusion(p)}</article>`;
}

const conclusion = (p) =>
  `<section class="series-conclusion"><span class="eyebrow">RESULTADO E INTERPRETACIÓN</span>${math(p.resultTex, true)}<p>${rich(p.interpretation)}</p><h3>Comprobación</h3><p>${rich(p.check.text)}</p>${math(p.check.tex, true)}<details><summary>Errores que conviene evitar</summary><ul>${p.commonMistakes.map((x) => `<li>${rich(x)}</li>`).join("")}</ul></details></section>`;

export function seriesView(p, pr, renderViz, answerUI) {
  if (!pr) return seriesChooser(p);
  const header = `<div class="screen-head"><a class="text-link" href="#series">${icon("back")} Series</a>${b("Cambiar modalidad", "series-modes", p.id, "", "text-btn")}</div><header class="series-heading"><span class="eyebrow">Ejercicio ${String(p.number).padStart(2, "0")} · ${esc(seriesModes.find((x) => x[0] === pr.mode)?.[1])}</span><h1>${esc(p.title)}</h1><span class="original-label">Original equivalente · ${esc(p.source.reference)}</span></header>`;
  if (pr.mode === "solution")
    return (
      header +
      fullSolution(p, renderViz) +
      `<div class="stage-actions">${b("Intentar con ayuda", "series-start", p.id, 'data-mode="guided"', "primary")}</div>`
    );
  if (pr.finished)
    return `${header}<section class="series-complete paper"><span class="eyebrow">SERIE · EJERCICIO COMPLETADO</span><h2>El procedimiento ya tiene sentido.</h2><p>Construiste ${p.steps.length} pasos. +${pr.xp} XP en este recorrido.</p>${conclusion(p)}<div class="exercise-actions">${b("Resolver uno semejante", "series-similar", p.id, "", "primary")}<a href="#series" class="btn secondary">Elegir otro ejercicio ${icon("arrow")}</a></div></section>`;
  const st = p.steps[pr.step],
    q = st.question,
    observing = p.observation && pr.observation === null;
  const diag =
    pr.feedback && !pr.feedback.ok
      ? diagnoseMistake(q, pr.value, pr.feedback.error)
      : null;
  return `${header}<div class="session-progress"><i style="width:${(100 * pr.step) / p.steps.length}%"></i></div><div class="series-layout"><div><section class="problem-statement"><p>${rich(p.prompt)}</p>${info(p)}</section>${pr.mode === "zero" ? `<details class="basic-prerequisites" open><summary>Antes de empezar: lo que significa</summary><p>${rich(p.basicIntro)}</p><p>${rich(p.prerequisites.join(" · "))}</p></details>` : ""}${observing ? `<section class="observation paper"><span class="step-label">PRIMERO, OBSERVA</span>${p.diagram ? renderViz(p.diagram, {}, false) : ""}<h2>${rich(p.observation.prompt)}</h2><div class="concept-options">${p.observation.options.map((x, i) => b(rich(x), "series-observe", p.id, `data-value="${i}"`)).join("")}</div></section>` : `${p.observation && pr.step === 0 ? `<div class="observation-feedback"><strong>${String(pr.observation) === String(p.observation.answer) ? "Eso es: observa cómo cambia" : "Comparemos con el dibujo"}</strong><p>${rich(p.observation.explain)}</p></div>` : ""}<section class="exercise-card series-step"><div class="exercise-heading"><span class="eyebrow">PASO ${pr.step + 1} DE ${p.steps.length}</span><span class="difficulty">${esc(q.unit || "RAZONA")}</span></div><h2>${esc(st.title)}</h2>${pr.mode !== "solo" ? `<p class="step-explanation">${rich(st.explanation)}</p><details class="why-disclosure"><summary>¿Por qué hacemos esto?</summary><p>${rich(st.why)}</p>${math(st.formula, true)}</details>` : ""}<h3 class="step-question">${rich(q.prompt)}</h3>${q.formula ? `<div class="question-formula">${math(q.formula, true)}</div>` : ""}${answerUI(q, pr.value, pr.feedback?.ok)}<div id="feedback" role="status">${pr.feedback ? `<div class="feedback ${pr.feedback.ok ? "correct" : "retry"}">${q01Mascot({ mood: pr.feedback.ok ? "correct" : "error", size: 42 })}<div><strong>${pr.feedback.ok ? "Bien. Este paso está construido." : esc(diag?.headline || "Revisa una pieza.")}</strong><p>${rich(pr.feedback.ok ? q.explain : diag?.explanation || pr.feedback.error || q.hint)}</p>${pr.feedback.ok ? `<span class="xp-earned">+${pr.lastXP || 0} XP</span>` : `<small class="misc-tag">Diagnóstico: ${esc(diag?.category || "concepto")}${diag?.recommendedLessonId ? ` · <a class="text-link" href="#lesson/${esc(diag.recommendedLessonId)}">${esc(diag.recoveryActionLabel || "Repasar base")}</a>` : ""}</small>`}</div></div>` : ""}</div><div class="exercise-actions">${pr.feedback?.ok ? b("Siguiente paso " + icon("arrow"), "series-next", p.id, "", "primary") : b("Comprobar " + icon("check"), "series-check", p.id, "", "primary")}${b("Dame una pista", "series-hint", p.id, pr.feedback?.ok ? "disabled" : "")}<a class="text-link" href="#calc">${icon("calc")} Calculadora</a></div>${pr.hinted ? `<div class="hint-panel"><strong>Una pista para avanzar</strong><p>${rich(q.hint)}</p></div>` : ""}</section>`}</div><aside class="series-aside">${!observing && p.diagram ? `<section class="lab-card"><span class="eyebrow">EL MODELO</span>${renderViz(p.diagram, {}, false)}</section>` : ""}<ol class="series-step-index">${p.steps.map((s, i) => `<li class="${i === pr.step ? "active" : ""} ${i < pr.step ? "done" : ""}"><span>${i < pr.step ? "✓" : i + 1}</span>${esc(s.title)}</li>`).join("")}</ol><p class="scope-note">Tu avance se guarda al responder. Puedes abrir herramientas y volver sin perderlo.</p></aside></div>`;
}
