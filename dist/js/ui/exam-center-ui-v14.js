// Interfaz del Centro de Exámenes FI y Generador Paramétrico — Quetzal Academy V14.
import { catalog, allSeriesProblems, findLesson, findQuestion } from "../content.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";
import {
  DCB_DOC_TYPE_LABELS,
  DCB_RIGHTS_NOTICE,
  filterDcbRepository,
  getDcbInventorySummary,
} from "../engines/dcb-repository-v14.js?v=14.0.0";
import {
  LEARN_PHASE_LABELS,
  FI_EXAM_PROBLEMS,
  getFiProblem,
  buildRecoveryActivities,
} from "../engines/exam-center-v14.js?v=14.0.0";
import {
  PARAMETRIC_FAMILIES,
  generateProblem,
  ORIGIN_TAG,
} from "../engines/parametric-generator-v14.js?v=14.0.0";

const MODES = [
  ["catalog", "Catálogo DCB"],
  ["learn", "Aprender (14 pasos)"],
  ["guided", "Resolución acompañada"],
  ["exam", "Examen real"],
  ["recovery", "Recuperación"],
  ["series", "Series"],
  ["import", "Importar mi examen"],
];

export function examCenterView(state, ctx = {}) {
  const mode = ctx.mode || "catalog";
  const problem = getFiProblem(ctx.problemId || FI_EXAM_PROBLEMS[0].id);
  const inv = getDcbInventorySummary();

  let body = "";
  if (mode === "catalog") {
    const f = ctx.filters || {};
    const list = filterDcbRepository({
      subjectId: f.subjectId || "all",
      docType: f.docType || "exams-all",
      year: f.year || "all",
      query: f.query || "",
    });
    const shown = list.slice(0, 40);
    body = `<section class="v14-card paper">
      <div class="v14-filter-bar">
        <select id="ec-filter-subject" aria-label="Filtrar por materia">
          <option value="all">Todas las materias (${inv.totalResources})</option>
          ${catalog.courses.map((c) => `<option value="${esc(c.id)}" ${f.subjectId === c.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}
        </select>
        <select id="ec-filter-type" aria-label="Tipo de documento">
          <option value="exams-all" ${(f.docType || "exams-all") === "exams-all" ? "selected" : ""}>Todos los exámenes (${inv.examsTotal})</option>
          <option value="all" ${f.docType === "all" ? "selected" : ""}>Todos los recursos (${inv.totalResources})</option>
          ${Object.entries(DCB_DOC_TYPE_LABELS).map(([k, v]) => `<option value="${k}" ${f.docType === k ? "selected" : ""}>${esc(v)}</option>`).join("")}
        </select>
        <select id="ec-filter-year" aria-label="Año o semestre">
          <option value="all">Cualquier semestre</option>
          ${inv.yearsAvailable.slice(0, 24).map((y) => `<option value="${esc(y)}" ${f.year === y ? "selected" : ""}>${esc(y)}</option>`).join("")}
        </select>
        <input type="search" id="ec-filter-query" value="${esc(f.query || "")}" placeholder="Buscar archivo o tema…" aria-label="Buscar en catálogo DCB">
      </div>
      <div class="v14-rights-banner">
        <strong>Transparencia y derechos:</strong> ${esc(DCB_RIGHTS_NOTICE)}
      </div>
      <div class="v14-repo-summary">
        Mostrando <strong>${shown.length}</strong> de <strong>${list.length}</strong> recursos reales localizados (índice base: ${esc(inv.checkedAt || "2026-10-22")}).
      </div>
      <div class="v14-doc-grid">
        ${shown
          .map(
            (r) => `<article class="v14-doc-card">
              <div class="v14-doc-top">
                <span class="v14-pill is-official">${esc(r.docTypeLabel)}</span>
                ${r.yearSemester ? `<span class="v14-pill">${esc(r.yearSemester)}</span>` : ""}
                <span class="v14-pill ${r.verificationStatus === "ok" ? "is-ok" : "is-warn"}">${r.verificationStatus === "ok" ? "HTTP " + (r.httpStatus || 200) : esc(r.verificationStatus)}</span>
              </div>
              <h3>${esc(r.title)}</h3>
              <p class="v14-doc-meta">${esc(r.subjectTitle)} · ${esc(r.institution)} · Dificultad: ${esc(r.estimatedDifficulty)}</p>
              <small class="v14-doc-sol">Soluciones: ${esc(r.solutionsStatus)}</small>
              <div class="v14-doc-actions">
                <a class="btn secondary" href="${esc(r.officialUrl)}" target="_blank" rel="noopener">Abrir fuente oficial ${icon("arrow")}</a>
              </div>
            </article>`,
          )
          .join("") || '<p class="muted">Sin documentos con esos filtros. Ajusta tu búsqueda.</p>'}
      </div>
    </section>`;
  } else if (mode === "learn") {
    const p = problem.phases;
    const phaseEntries = [
      p.interpretation,
      p.data,
      p.unknowns,
      p.diagramSvg,
      p.principles,
      p.justification,
      p.algebra,
      p.substitution,
      p.calculation,
      p.dimensional,
      p.physical,
      math(p.resultTex, true),
      `<ul>${p.mistakes.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`,
      p.alternative,
    ];
    body = `<section class="v14-card paper">
      <div class="v14-problem-picker">
        <label for="ec-problem-select">Problema tipo examen FI (10 completos, 14 fases)</label>
        <select id="ec-problem-select">${FI_EXAM_PROBLEMS.map((x) => `<option value="${esc(x.id)}" ${x.id === problem.id ? "selected" : ""}>${esc(x.subjectTitle)} · ${esc(x.title)} (${x.durationMin} min)</option>`).join("")}</select>
      </div>
      <div class="v14-origin-tag">${esc(problem.originTag)}</div>
      <h2>${esc(problem.title)}</h2>
      <p class="v14-statement">${esc(problem.statement)}</p>
      <div class="v14-14-phases">
        ${LEARN_PHASE_LABELS.map((label, idx) => {
          const isRawHtml = idx === 3 || idx === 11 || idx === 12;
          return `<div class="v14-phase-row">
            <span class="v14-phase-label">${esc(label)}</span>
            <div class="v14-phase-body">${isRawHtml ? phaseEntries[idx] : esc(phaseEntries[idx])}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="v14-cta-row">
        <button type="button" class="btn primary" data-action="ec-mode" data-id="guided">Intentar en resolución acompañada ${icon("arrow")}</button>
        <a class="btn secondary" href="#whiteboard">Abrir pizarra científica</a>
      </div>
    </section>`;
  } else if (mode === "guided") {
    const fbMap = ctx.guidedFeedback || {};
    body = `<section class="v14-card paper">
      <div class="v14-problem-picker">
        <label for="ec-problem-select">Resolución acompañada paso a paso</label>
        <select id="ec-problem-select">${FI_EXAM_PROBLEMS.map((x) => `<option value="${esc(x.id)}" ${x.id === problem.id ? "selected" : ""}>${esc(x.subjectTitle)} · ${esc(x.title)}</option>`).join("")}</select>
      </div>
      <div class="v14-origin-tag">${esc(problem.originTag)}</div>
      <h2>${esc(problem.title)}</h2>
      <p class="v14-statement">${esc(problem.statement)}</p>
      <div class="v14-guided-steps">
        ${problem.guidedSteps
          .map((st, idx) => {
            const key = `${problem.id}:${idx}`;
            const fb = fbMap[key];
            return `<div class="v14-step-card ${fb?.ok ? "is-ok" : ""}">
              <span class="eyebrow">PASO ${idx + 1} DE ${problem.guidedSteps.length}</span>
              <h3>${esc(st.prompt)}</h3>
              ${math(st.formulaTex, true)}
              <div class="v14-input-row">
                <input type="text" id="ec-step-in-${idx}" class="v14-input" placeholder="Escribe ecuación, vector o valor con unidad SI" aria-label="Paso ${idx + 1}">
                <button type="button" class="btn primary" data-action="ec-check-step" data-id="${esc(problem.id)}" data-step="${idx}">Verificar</button>
                <button type="button" class="btn secondary" data-action="ec-step-hint" data-id="${esc(problem.id)}" data-step="${idx}">Pista</button>
              </div>
              ${fb?.showHint ? `<div class="v14-hint"><strong>Pista progresiva:</strong> ${esc(st.hint)}</div>` : ""}
              ${fb?.checked ? `<div class="feedback ${fb.ok ? "correct" : "retry"}" role="status"><div><strong>${fb.ok ? "Paso verificado" : "Revisa y corrige sin reiniciar"}</strong><p>${esc(fb.feedback)}</p></div></div>` : ""}
            </div>`;
          })
          .join("")}
      </div>
    </section>`;
  } else if (mode === "exam") {
    const ex = ctx.realExam;
    const grade = ctx.realExamGrade;
    if (grade) {
      body = `<section class="v14-card paper">
        <span class="eyebrow">RESULTADO · MODO EXAMEN REAL</span>
        <h2>Calificación: ${grade.score}/${grade.total} (${grade.pct}%)</h2>
        <div class="v14-comp-grid">
          ${Object.entries(grade.byCompetency)
            .map(
              ([lid, v]) => `<div class="v14-comp-chip"><strong>${esc(findLesson(lid)?.title || lid)}</strong><span>${v.correct}/${v.total}</span></div>`,
            )
            .join("")}
        </div>
        <div class="v14-results-list">
          ${grade.results
            .map((r, i) => {
              const q = findQuestion(r.id);
              const lessonTitle = findLesson(r.lesson)?.title || r.lesson;
              const userText =
                r.raw === "" || r.raw === undefined
                  ? "Sin respuesta"
                  : q?.type === "choice" && q.options?.[Number(r.raw)]
                    ? q.options[Number(r.raw)]
                    : String(r.raw);
              return `<div class="v14-res-row ${r.ok ? "is-ok" : "is-bad"}"><strong>${r.ok ? "✓" : "✕"} Reactivo ${i + 1} (${esc(lessonTitle)})</strong><span>Tu respuesta: ${rich(userText)} · ${esc(r.feedback)}</span></div>`;
            })
            .join("")}
        </div>
        <div class="v14-cta-row">
          <button type="button" class="btn primary" data-action="ec-mode" data-id="recovery">Ir a Modo Recuperación</button>
          <button type="button" class="btn secondary" data-action="ec-start-exam">Nuevo examen real</button>
        </div>
      </section>`;
    } else if (!ex) {
      body = `<section class="v14-card paper">
        <span class="eyebrow">SIMULACIÓN REALISTA SIN PISTAS</span>
        <h2>Configura tu examen real</h2>
        <p>Temporizador configurable, navegación libre entre problemas, guardado automático y calificación con desglose por competencias al finalizar.</p>
        <div class="v14-filter-bar">
          <select id="ec-exam-count" aria-label="Número de reactivos">
            <option value="5">5 reactivos (rápido)</option>
            <option value="8" selected>8 reactivos (estándar)</option>
            <option value="12">12 reactivos (completo)</option>
          </select>
          <select id="ec-exam-min" aria-label="Duración en minutos">
            <option value="15">15 minutos</option>
            <option value="30" selected>30 minutos</option>
            <option value="60">60 minutos</option>
          </select>
        </div>
        <button type="button" class="btn primary" data-action="ec-start-exam">Iniciar examen real ${icon("arrow")}</button>
      </section>`;
    } else {
      const q = findQuestion(ex.pool[ex.index]);
      const remSec = Math.max(0, Math.ceil((ex.endAt - Date.now()) / 1000));
      const mm = String(Math.floor(remSec / 60)).padStart(2, "0");
      const ss = String(remSec % 60).padStart(2, "0");
      body = `<section class="v14-card paper">
        <div class="v14-exam-head">
          <span>Pregunta ${ex.index + 1} de ${ex.pool.length} · Sin pistas</span>
          <strong class="v14-timer" id="ec-exam-timer">${mm}:${ss}</strong>
        </div>
        <div class="exam-dots">
          ${ex.pool.map((qid, i) => `<button type="button" class="${i === ex.index ? "active" : ""} ${ex.answers[qid] ? "answered" : ""}" data-action="ec-exam-jump" data-id="${i}">${i + 1}</button>`).join("")}
        </div>
        ${
          q
            ? `<h3>${rich(q.prompt)}</h3>
               ${q.formula ? math(q.formula, true) : ""}
               ${
                 q.type === "choice"
                   ? `<div class="pu-choice-row">${q.options.map((o, oi) => `<button type="button" class="btn ${String(ex.answers[q.id]) === String(oi) ? "primary" : "secondary"}" data-action="ec-exam-answer" data-id="${esc(q.id)}" data-value="${oi}">${rich(o)}</button>`).join("")}</div>`
                   : `<input type="text" id="ec-exam-text" class="v14-input" value="${esc(ex.answers[q.id] || "")}" placeholder="Escribe tu respuesta" aria-label="Respuesta de examen">`
               }`
            : "<p>Reactivo no disponible.</p>"
        }
        <div class="v14-cta-row">
          <button type="button" class="btn secondary" data-action="ec-exam-prev" ${ex.index === 0 ? "disabled" : ""}>Anterior</button>
          ${ex.index < ex.pool.length - 1 ? `<button type="button" class="btn primary" data-action="ec-exam-next">Siguiente ${icon("arrow")}</button>` : ""}
          <button type="button" class="btn primary" data-action="ec-exam-submit">Entregar y calificar</button>
        </div>
      </section>`;
    }
  } else if (mode === "recovery") {
    const acts = buildRecoveryActivities(state, ctx.realExamGrade?.weakLessons || []);
    body = `<section class="v14-card paper">
      <span class="eyebrow">MODO RECUPERACIÓN</span>
      <h2>Corrige las bases detrás de tus errores</h2>
      <p>Estas actividades priorizan las competencias donde tuviste fallos en exámenes o práctica reciente.</p>
      ${
        acts.length
          ? `<div class="v14-recovery-list">${acts.map((a) => `<div class="v14-recovery-row"><strong>${esc(a.title)}</strong><a class="btn secondary" href="${esc(a.href)}">${esc(a.actionLabel)} ${icon("arrow")}</a></div>`).join("")}</div>`
          : `<p class="muted">No hay errores pendientes registrados. Haz un examen real o resuelve una variante en el <a class="text-link" href="#generator">Generador V14</a>.</p>`
      }
    </section>`;
  } else if (mode === "series") {
    body = `<section class="v14-card paper">
      <span class="eyebrow">MODO SERIES · 61 GUIADAS + ${inv.seriesTotal} OFICIALES DCB</span>
      <h2>Series completas con seguimiento</h2>
      <p>Elige una serie guiada original paso a paso (38/38 materias cubiertas) o consulta las series oficiales en PDF de la DCB.</p>
      <div class="v14-cta-row">
        <a class="btn primary" href="#series">Abrir las 61 series guiadas ${icon("arrow")}</a>
        <button type="button" class="btn secondary" data-action="ec-filter-series">Ver las ${inv.seriesTotal} series oficiales DCB</button>
      </div>
      <div class="v14-doc-grid">
        ${allSeriesProblems.slice(0, 6).map((s) => `<article class="v14-doc-card"><h3>${esc(s.title)}</h3><p class="v14-doc-meta">${esc(s.topic)} · ${s.steps.length} pasos</p><a class="text-link" href="#series/${esc(s.id)}">Resolver paso a paso ${icon("arrow")}</a></article>`).join("")}
      </div>
    </section>`;
  } else if (mode === "import") {
    const imp = ctx.importedDoc;
    const savedList = state?.workspace?.v14?.importedExams || [];
    body = `<section class="v14-card paper">
      <span class="eyebrow">IMPORTAR MI EXAMEN · VISTA EDITABLE</span>
      <h2>Carga tus propios PDF, imágenes o enunciados</h2>
      <p>Quetzal Academy no redistribuye exámenes protegidos ni inventa texto ilegible. Cuando importas un archivo, puedes revisar y editar símbolos, exponentes y ecuaciones antes de guardarlo en tu dispositivo.</p>
      <div class="v14-import-controls">
        <label class="btn secondary" for="ec-import-file">Seleccionar PDF, imagen o .txt</label>
        <input type="file" id="ec-import-file" accept=".txt,.md,.tex,.pdf,image/*" hidden>
        <span class="muted">${imp?.filename ? `Archivo: ${esc(imp.filename)}` : "O pega directamente tus enunciados abajo"}</span>
      </div>
      <label class="notes-label" for="ec-import-text">Texto editable de los problemas (admite LaTeX)</label>
      <textarea id="ec-import-text" class="v14-textarea" rows="6" placeholder="1. Calcula la integral de 3x^2 desde 0 hasta 2.&#10;2. Encuentra los autovalores de A = [[4,1],[1,4]].">${esc(ctx.importDraft || "")}</textarea>
      <div class="v14-cta-row">
        <button type="button" class="btn primary" data-action="ec-parse-import">Procesar y previsualizar</button>
        ${imp?.ok ? `<button type="button" class="btn secondary" data-action="ec-save-import">Guardar en mi lista local</button>` : ""}
      </div>
      ${imp?.notice ? `<div class="v14-rights-banner">${esc(imp.notice)}</div>` : ""}
      ${
        imp?.detectedProblems?.length
          ? `<div class="v14-detected-list">${imp.detectedProblems.map((dp) => `<div class="v14-detected-item"><strong>Problema ${dp.index}</strong> ${dp.hasEquationHint ? `<span class="v14-pill is-ok">Ecuación detectada</span>` : ""}<p>${rich(dp.text)}</p></div>`).join("")}</div>`
          : ""
      }
      ${
        savedList.length
          ? `<div class="v14-saved-imports"><h3>Documentos guardados localmente (${savedList.length})</h3><ul>${savedList.map((d) => `<li><strong>${esc(d.title)}</strong> · ${d.count} problema(s)</li>`).join("")}</ul></div>`
          : ""
      }
    </section>`;
  }

  return `<a class="text-link back-link" href="#home">${icon("back")} Inicio</a>
  <header class="v14-hero">
    <div>
      <span class="eyebrow">CENTRO DE EXÁMENES FI · V14.0</span>
      <h1>Prepárate con rigor universitario.</h1>
      <p>${inv.examsTotal} exámenes reales enlazados de la DCB, ${inv.seriesTotal} series oficiales, 10 problemas desarrollados en 14 fases, examen real cronometrado e importación editable.</p>
    </div>
    ${q01Mascot({ mood: mode === "exam" ? "exam" : mode === "recovery" ? "recovery" : "learning", size: 80 })}
  </header>
  <nav class="v14-tabs" role="tablist" aria-label="Modalidades del Centro de Exámenes">
    ${MODES.map(([id, label]) => `<button type="button" role="tab" class="v14-tab ${mode === id ? "is-active" : ""}" data-action="ec-mode" data-id="${id}" aria-selected="${mode === id}">${esc(label)}</button>`).join("")}
  </nav>
  ${body}`;
}

export function generatorView(state, ctx = {}) {
  const familyId = ctx.familyId || PARAMETRIC_FAMILIES[0].id;
  const seed = Number.isInteger(ctx.seed) ? ctx.seed : 1;
  const prob = generateProblem(familyId, seed, ctx.overrides || {});
  const fb = ctx.feedback || null;
  const hintLevel = ctx.hintLevel || 0;

  return `<a class="text-link back-link" href="#practice">${icon("back")} Practicar</a>
  <header class="v14-hero">
    <div>
      <span class="eyebrow">GENERADOR DINÁMICO V14 · 16 FAMILIAS PARAMÉTRICAS</span>
      <h1>Practica variantes infinitas verificadas.</h1>
      <p>Álgebra, Cálculo, Álgebra Lineal, EDO, Mecánica, Probabilidad, Termodinámica y Electromagnetismo con verificación algebraica, SI y de residuos.</p>
    </div>
    ${q01Mascot({ mood: "experimenting", size: 78 })}
  </header>

  <section class="v14-card paper">
    <div class="v14-filter-bar">
      <select id="gen-family" aria-label="Familia paramétrica">
        ${PARAMETRIC_FAMILIES.map((f) => `<option value="${esc(f.id)}" ${f.id === familyId ? "selected" : ""}>${esc(f.domain)} · ${esc(f.title)}</option>`).join("")}
      </select>
      <button type="button" class="btn secondary" data-action="gen-new-seed">${icon("refresh")} Nueva variante</button>
    </div>
    <div class="v14-origin-tag">${esc(ORIGIN_TAG)}</div>
    <div class="v14-gen-meta">
      <span class="v14-pill is-official">${esc(prob.domain)}</span>
      <span class="v14-pill">Dificultad: ${esc(prob.difficulty)}</span>
      <span class="v14-pill">Unidad: ${esc(prob.units)}</span>
      <span class="v14-pill">Semilla #${prob.seed}</span>
    </div>
    <h2>${esc(prob.title)}</h2>
    <p class="v14-statement">${esc(prob.prompt)}</p>
    <div class="v14-formula-box">${math(prob.formulaTex, true)}</div>
    <div class="v14-input-row">
      <input type="text" id="gen-answer" class="v14-input" value="${esc(ctx.inputValue || "")}" placeholder="Tu respuesta (admite unidades SI, [x,y], raíces con coma o expr.)" aria-label="Respuesta del ejercicio generado">
      <button type="button" class="btn primary" data-action="gen-check">Verificar</button>
      <button type="button" class="btn secondary" data-action="gen-hint">Pista (${hintLevel}/${prob.hints.length})</button>
    </div>
    ${hintLevel > 0 ? `<div class="v14-hint"><strong>Pistas:</strong><ol>${prob.hints.slice(0, hintLevel).map((h) => `<li>${esc(h)}</li>`).join("")}</ol></div>` : ""}
    ${
      fb
        ? `<div class="feedback ${fb.ok ? "correct" : "retry"}" role="status"><div><strong>${fb.ok ? "¡Correcto! Evidencia de transferencia registrada." : "Revisa el procedimiento"}</strong><p>${esc(fb.feedback)}</p></div></div>`
        : ""
    }
    <details class="v14-details">
      <summary>Ver procedimiento verificado y solución</summary>
      <ol class="worked-example">${prob.steps.map((st, i) => `<li><span class="worked-number">${i + 1}</span><div><strong>${esc(st.title)}</strong>${math(st.formula, true)}<small>${esc(st.note)}</small></div></li>`).join("")}</ol>
      <div class="v14-formula-box"><strong>Solución:</strong> ${math(prob.solutionDisplay, true)}</div>
      <p><strong>Errores frecuentes:</strong> ${esc(prob.commonMistakes.join(" · "))}</p>
      <p><strong>Variante conceptual:</strong> ${esc(prob.conceptualVariant)}</p>
    </details>
  </section>`;
}
