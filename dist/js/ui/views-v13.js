// Vistas insignia V13:
// - Modo Desde Cero (9 módulos preuniversitarios + detector de lagunas + mini-visuales + retos verificables)
// - Modo Examen Mañana (planificador intensivo honesto basado en competencias demostradas)
// - Jefe de Unidad (banner integrador dentro de los mapas de expedición)
import { catalog, courseLessons } from "../content.js?v=14.0.0";
import { academicPlans } from "../plans-data.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot, q01Coach } from "./mascot-q01.js?v=14.0.0";
import {
  PREUNIV_MODULES,
  getPreunivModule,
  renderPreunivVisual,
} from "../engines/preuniv-v13.js?v=14.0.0";
import {
  detectKnowledgeGaps,
  getPreunivCompletion,
} from "../engines/from-zero-engine-v13.js?v=14.0.0";
import {
  EXAM_TIME_BUDGETS,
  EXAM_LEVELS,
  generateExamStudyPlan,
} from "../engines/exam-tomorrow-engine-v13.js?v=14.0.0";

export function fromZeroHubView(state, activeModId = null, feedbackMap = {}) {
  const activeCourseId = state?.workspace?.subject || "calculo-diferencial-integral";
  const activeCourse = catalog.courses.find((c) => c.id === activeCourseId) || catalog.courses[0];
  const gaps = detectKnowledgeGaps(state, activeCourse.id);
  const selectedMod = getPreunivModule(activeModId) || gaps.missingPreuniv[0] || PREUNIV_MODULES[0];
  const solvedList = Array.isArray(state?.workspace?.preuniv?.[selectedMod.id])
    ? state.workspace.preuniv[selectedMod.id]
    : [];

  return `<a class="text-link back-link" href="#home">${icon("back")} Inicio</a>
  <header class="v13-studio-hero">
    <div>
      <span class="eyebrow">MODO DESDE CERO · 9 FUNDAMENTOS PREUNIVERSITARIOS</span>
      <h1>Refuerza la pieza que te faltaba.</h1>
      <p>Si una ecuación de ingeniería se siente en chino, casi siempre falta un fundamento breve. Repásalo visualmente en minutos.</p>
    </div>
    ${q01Mascot({ mood: gaps.hasGaps ? "pointing" : "happy", size: 84 })}
  </header>

  <section class="gap-radar paper" aria-label="Detector de conocimientos previos">
    <div class="gap-radar-head">
      <div>
        <span class="eyebrow">RADAR PARA ${esc(activeCourse.title.toUpperCase())}</span>
        <h2>${gaps.hasGaps ? `Preparación base: ${gaps.readinessPct}%` : "Bases listas para despegar (100%)"}</h2>
      </div>
      <span class="gap-badge ${gaps.hasGaps ? "is-warn" : "is-ok"}">${gaps.missingPreuniv.length} por reforzar</span>
    </div>
    <p>${esc(gaps.recommendation)}</p>
    <div class="progress-track"><i style="width:${gaps.readinessPct}%"></i></div>
  </section>

  <div class="pu-grid" role="tablist" aria-label="Módulos preuniversitarios">
    ${PREUNIV_MODULES.map((m) => {
      const comp = getPreunivCompletion(state, m.id);
      const isSelected = m.id === selectedMod.id;
      const isNeeded = gaps.missingPreuniv.some((x) => x.id === m.id);
      return `<button type="button" role="tab" class="pu-tile ${isSelected ? "is-active" : ""} ${comp.done ? "is-done" : ""}" data-action="preuniv-select" data-id="${esc(m.id)}" aria-selected="${isSelected}">
        <div class="pu-tile-top">
          <strong>${esc(m.title)}</strong>
          <span class="pu-status">${comp.done ? "✓" : isNeeded ? "Prioritario" : `${comp.solved}/${comp.total}`}</span>
        </div>
        <small>${esc(m.tagline)}</small>
      </button>`;
    }).join("")}
  </div>

  <article class="pu-module-card paper" id="pu-active-module">
    <div class="pu-module-head">
      <div>
        <span class="eyebrow">MÓDULO ACTIVO · ${esc(selectedMod.title.toUpperCase())}</span>
        <h2>${esc(selectedMod.curiosity)}</h2>
      </div>
      <span class="pu-chip">${solvedList.length}/${selectedMod.exercises.length} resueltos</span>
    </div>

    <div class="pu-visual-wrap">${renderPreunivVisual(selectedMod.visualKind)}</div>

    ${q01Coach({
      mood: "explaining",
      kicker: "INTUICIÓN SIN JERGAS",
      text: selectedMod.intuition,
      size: 52,
    })}

    <div class="pu-rules">
      <h3>Reglas esenciales</h3>
      <div class="pu-rules-grid">${selectedMod.rules.map((r) => `<div class="pu-rule-chip">${math(r, true)}</div>`).join("")}</div>
    </div>

    <div class="pu-worked">
      <h3>Ejemplo paso a paso</h3>
      <p>${rich(selectedMod.worked.prompt)}</p>
      <ol class="worked-example">${selectedMod.worked.steps.map(([label, tex], i) => `<li><span class="worked-number">${i + 1}</span><div><strong>${esc(label)}</strong>${math(tex, true)}</div></li>`).join("")}</ol>
    </div>

    <section class="pu-exercises" aria-label="Retos rápidos del fundamento">
      <h3>Comprueba en 2 minutos</h3>
      ${selectedMod.exercises.map((ex, idx) => {
        const fb = feedbackMap[ex.id];
        const done = solvedList.includes(ex.id);
        return `<div class="pu-ex-row ${done ? "is-done" : ""}">
          <div class="pu-ex-q">
            <span class="eyebrow">RETO ${idx + 1} DE ${selectedMod.exercises.length} ${done ? "· ✓ DOMINADO" : ""}</span>
            <p>${rich(ex.prompt)}</p>
            ${math(ex.formula, true)}
          </div>
          ${
            ex.type === "choice"
              ? `<div class="pu-choice-row">${ex.options.map((opt, oi) => `<button type="button" class="btn secondary" data-action="preuniv-check" data-id="${esc(ex.id)}" data-mod="${esc(selectedMod.id)}" data-value="${oi}">${rich(opt)}</button>`).join("")}</div>`
              : `<div class="pu-input-row">
                  <input type="text" class="pu-answer-input" id="pu-in-${esc(ex.id)}" placeholder="Tu respuesta" inputmode="decimal" aria-label="Respuesta reto ${idx + 1}">
                  <button type="button" class="btn primary" data-action="preuniv-check" data-id="${esc(ex.id)}" data-mod="${esc(selectedMod.id)}">Comprobar</button>
                </div>`
          }
          ${
            fb
              ? `<div class="feedback ${fb.ok ? "correct" : "retry"}" role="status">${q01Mascot({ mood: fb.ok ? "correct" : "error", size: 38 })}<div><strong>${fb.ok ? "¡Base asegurada!" : "Revisa la pista"}</strong><p>${esc(fb.ok ? ex.explain : ex.hint)}</p></div></div>`
              : ""
          }
        </div>`;
      }).join("")}
    </section>
  </article>`;
}

export function examTomorrowView(state) {
  const saved = state?.workspace?.examPlan || {};
  const careerSlug = saved.careerSlug || state?.workspace?.career || academicPlans.careers[0]?.slug || "computacion";
  const courseId = saved.courseId || state?.workspace?.subject || "calculo-diferencial-integral";
  const allCourseLessons = courseLessons(courseId);
  const selectedIds = Array.isArray(saved.selectedLessonIds) && saved.selectedLessonIds.length
    ? saved.selectedLessonIds.filter((id) => allCourseLessons.some((l) => l.id === id))
    : allCourseLessons.slice(0, Math.min(6, allCourseLessons.length)).map((l) => l.id);
  const budgetMinutes = saved.budgetMinutes || 60;
  const level = saved.level || "zero";

  const plan = generateExamStudyPlan({
    careerSlug,
    courseId,
    selectedLessonIds: selectedIds,
    budgetMinutes,
    level,
    state,
  });
  const courseTitle = catalog.courses.find((c) => c.id === courseId)?.title || courseId;

  return `<a class="text-link back-link" href="#home">${icon("back")} Inicio</a>
  <header class="v13-studio-hero v13-exam-hero">
    <div>
      <span class="eyebrow">MODO EXAMEN MAÑANA · PREPARACIÓN INTENSIVA</span>
      <h1>Enfoca cada minuto donde más vale.</h1>
      <p>Elige tu materia, el temario exacto y cuánto tiempo tienes. Construimos un plan realista según las competencias que realmente ya demostraste.</p>
    </div>
    ${q01Mascot({ mood: "exam", size: 84 })}
  </header>

  <section class="exam-setup-panel paper" aria-label="Configurar plan de estudio intensivo">
    <div class="exam-setup-grid">
      <div>
        <label for="et-career">Carrera</label>
        <select id="et-career">${academicPlans.careers.map((c) => `<option value="${esc(c.slug)}" ${c.slug === careerSlug ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
      </div>
      <div>
        <label for="et-course">Materia</label>
        <select id="et-course">${catalog.courses.map((c) => `<option value="${esc(c.id)}" ${c.id === courseId ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
      </div>
      <div>
        <label for="et-budget">Tiempo disponible</label>
        <select id="et-budget">${EXAM_TIME_BUDGETS.map((b) => `<option value="${b.minutes}" ${b.minutes === budgetMinutes ? "selected" : ""}>${esc(b.label)} — ${esc(b.detail)}</option>`).join("")}</select>
      </div>
      <div>
        <label for="et-level">Nivel actual</label>
        <select id="et-level">${EXAM_LEVELS.map((l) => `<option value="${esc(l.id)}" ${l.id === level ? "selected" : ""}>${esc(l.label)} — ${esc(l.detail)}</option>`).join("")}</select>
      </div>
    </div>

    <fieldset class="et-syllabus">
      <legend>Temario del examen (${selectedIds.length}/${allCourseLessons.length} temas seleccionados)</legend>
      <div class="et-topic-grid">${allCourseLessons.map((l) => {
        const checked = selectedIds.includes(l.id);
        return `<label class="et-topic-chip ${checked ? "is-checked" : ""}"><input type="checkbox" data-action="exam-tomorrow-toggle-topic" data-id="${esc(l.id)}" ${checked ? "checked" : ""}><span>${esc(l.title)}</span></label>`;
      }).join("")}</div>
    </fieldset>

    <div class="exam-setup-actions">
      <button type="button" class="btn primary" data-action="exam-tomorrow-diag">Iniciar diagnóstico breve (6 retos) ${icon("arrow")}</button>
      <button type="button" class="btn secondary" data-action="exam-tomorrow-save">Actualizar plan</button>
    </div>
  </section>

  <section class="et-readiness-grid" aria-label="Avance real por competencias">
    <article class="hub-card paper">
      <span class="eyebrow">DOMINIO DEMOSTRADO EN ${esc(courseTitle.toUpperCase())}</span>
      <div class="et-big-stat">
        <strong>${plan.demonstratedReadinessPct}%</strong>
        <span>${plan.solvedQ}/${plan.totalQ} retos resueltos en los temas elegidos</span>
      </div>
      <div class="progress-track"><i style="width:${plan.demonstratedReadinessPct}%"></i></div>
      <p class="honesty-note">${esc(plan.honestyNotice)}</p>
    </article>

    <article class="hub-card paper">
      <span class="eyebrow">TEMAS QUE TODAVÍA NO DOMINAS (${plan.weakTopics.length})</span>
      ${
        plan.weakTopics.length
          ? `<ul class="et-weak-list">${plan.weakTopics.slice(0, 6).map((t) => `<li><a href="#lesson/${esc(t.lessonId)}"><strong>${esc(t.title)}</strong><span>${t.pct}% · ${t.hasError ? "Con error" : "Pendiente"}</span></a></li>`).join("")}</ul>`
          : `<p class="et-all-ok">Demostraste dominio sólido en todos los temas seleccionados. Haz un simulacro final cronometrado.</p>`
      }
    </article>
  </section>

  <section class="et-schedule paper" aria-label="Plan priorizado de tiempo">
    <div class="hub-card-head">
      <div>
        <span class="eyebrow">CRONOGRAMA PRIORIZADO</span>
        <h2>${plan.totalMinutesCheck >= 720 ? "Plan de 3 días (720 min)" : `${plan.totalMinutesCheck} minutos distribuidos`}</h2>
      </div>
      <span class="pu-chip">${EXAM_LEVELS.find((l) => l.id === level)?.label || "Intensivo"}</span>
    </div>
    ${
      plan.dayPlan
        ? `<div class="et-day-strip">${plan.dayPlan.map((d) => `<div class="et-day-card"><strong>${esc(d.day)}</strong><p>${esc(d.focus)}</p></div>`).join("")}</div>`
        : ""
    }
    <ol class="et-blocks">${plan.blocks.map((bl, i) => `<li class="et-block">
      <span class="et-block-min">${bl.minutes}<small>min</small></span>
      <div class="et-block-body">
        <strong>${i + 1}. ${esc(bl.title)}</strong>
        <p>${esc(bl.detail)}</p>
      </div>
      ${
        bl.action
          ? `<button type="button" class="btn secondary" data-action="${esc(bl.action)}" ${bl.actionId ? `data-id="${esc(bl.actionId)}"` : ""}>${esc(bl.cta)}</button>`
          : `<a class="btn secondary" href="${esc(bl.href)}">${esc(bl.cta)}</a>`
      }
    </li>`).join("")}</ol>
  </section>`;
}

export function unitBossBanner(boss) {
  if (!boss) return "";
  return `<div class="unit-boss-card ${boss.defeated ? "is-defeated" : boss.recommendedReady ? "is-ready" : ""}">
    ${q01Mascot({ mood: boss.defeated ? "celebrating" : "boss", size: 52 })}
    <div class="boss-copy">
      <span class="eyebrow">${boss.defeated ? "JEFE DE UNIDAD SUPERADO" : "DESAFÍO INTEGRADOR · JEFE DE UNIDAD"}</span>
      <h4>${esc(boss.unitTitle)}</h4>
      <p>${boss.defeated ? "Ya dominaste el reto integrador de esta unidad. Puedes volver a enfrentarlo para practicar." : `Integra ${boss.totalLessons} lecciones en ${boss.challengeCount} retos sin pistas iniciales.`}</p>
    </div>
    <button type="button" class="btn ${boss.defeated ? "secondary" : "primary"}" data-action="unit-boss" data-id="${esc(boss.courseId)}" data-unit="${boss.unitIndex}" data-lessons="${esc(boss.lessonIds.join(","))}">
      ${boss.defeated ? "Repetir reto" : "Enfrentar jefe"} ${icon("arrow")}
    </button>
  </div>`;
}
