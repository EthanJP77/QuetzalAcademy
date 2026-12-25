// Componentes reutilizables V11: Guía Quetzal, meta diaria, mapa de expedición,
// onboarding saltable, comparador de planes, transferencia contextual y rúbrica honesta.
import { escapeHTML as esc } from "./rendering.js?v=14.0.0";
import { icon, badge } from "./visuals.js?v=14.0.0";
import { rank, divisions, roman } from "./progress.js?v=14.0.0";
import { wingField } from "./experience.js?v=14.0.0";
import { academicPlans, getPlansForCareer, comparePlans } from "./plans-data.js?v=14.0.0";
import {
  DAILY_GOAL_OPTIONS,
  THEME_OPTIONS,
  getDailyStatus,
} from "./study-engine-v11.js?v=14.0.0";
import { q01Mascot } from "./ui/mascot-q01.js?v=14.0.0";
import { getUnitBossSpec } from "./engines/gamification-engine.js?v=14.0.0";
import { unitBossBanner } from "./ui/views-v13.js?v=14.0.0";

export function themeSwitcher(currentPref = "light", compact = false) {
  if (compact) {
    const next = currentPref === "dark" ? "light" : "dark";
    const label = currentPref === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    return `<button type="button" class="theme-icon-btn" data-action="set-theme" data-id="${next}" aria-label="${label}" title="${label}">${
      currentPref === "dark"
        ? icon("sun")
        : `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`
    }</button>`;
  }
  return `<div class="theme-switcher" role="group" aria-label="Tema visual">${THEME_OPTIONS.map(
    ([id, label]) =>
      `<button type="button" data-action="set-theme" data-id="${id}" aria-pressed="${currentPref === id}">${label}</button>`,
  ).join("")}</div>`;
}

export function quetzalGuide({
  tone = "welcome",
  kicker = "Q-01 · GUÍA QUETZAL",
  message = "",
  detail = "",
  actionHtml = "",
  mood = null,
} = {}) {
  const toneMood =
    mood ||
    (tone === "recovered"
      ? "recovery"
      : tone === "review"
        ? "explaining"
        : tone === "partial"
          ? "happy"
          : tone === "error"
            ? "error"
            : tone === "celebrating"
              ? "celebrating"
              : "welcome");
  return `<aside class="quetzal-guide tone-${esc(tone)}" aria-label="${esc(kicker)}">
    <div class="quetzal-guide-mark">
      ${q01Mascot({ mood: toneMood, size: 52 })}
    </div>
    <div class="quetzal-guide-body">
      <span class="eyebrow">${esc(kicker)}</span>
      <p class="quetzal-guide-msg">${esc(message)}</p>
      ${detail ? `<small class="quetzal-guide-detail">${esc(detail)}</small>` : ""}
    </div>
    ${actionHtml ? `<div class="quetzal-guide-action">${actionHtml}</div>` : ""}
  </aside>`;
}

export function dailyGoalCard({ dailyStatus, streakDays = 0 }) {
  const { solved, goal, remaining, ratio, completed, rewardEarned } = dailyStatus;
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.min(1, ratio));
  return `<section class="daily-goal-card ${completed ? "goal-done" : ""}" aria-label="Objetivo diario de estudio">
    <div class="goal-ring-wrap">
      <svg class="goal-ring" viewBox="0 0 84 84" width="84" height="84" aria-hidden="true">
        <circle class="goal-ring-bg" cx="42" cy="42" r="${r}" />
        <circle class="goal-ring-fill" cx="42" cy="42" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" />
      </svg>
      <div class="goal-ring-label">
        <strong>${solved}</strong>
        <small>/${goal}</small>
      </div>
    </div>
    <div class="goal-copy">
      <div class="goal-head">
        <span class="eyebrow">${completed ? "META CUMPLIDA HOY" : "OBJETIVO DIARIO"}</span>
        <span class="streak-pill" title="Días consecutivos estudiando">${icon("flame")} ${streakDays} ${streakDays === 1 ? "día" : "días"}</span>
      </div>
      <h3>${completed ? "Ritmo constante." : `Te faltan ${remaining} ${remaining === 1 ? "reto" : "retos"}.`}</h3>
      <p>${
        completed
          ? rewardEarned
            ? "Bono diario de +30 XP reconocido. Puedes seguir avanzando o descansar."
            : "Meta alcanzada hoy. Tu constancia suma."
          : "Resuelve retos distintos hoy para desbloquear +30 XP."
      }</p>
      <div class="goal-switcher" role="group" aria-label="Cambiar objetivo diario">
        <span class="goal-switcher-label">Meta:</span>
        ${DAILY_GOAL_OPTIONS.map(
          (opt) =>
            `<button type="button" class="goal-pill" data-action="set-daily-goal" data-id="${opt}" aria-pressed="${goal === opt}">${opt} retos</button>`,
        ).join("")}
      </div>
    </div>
  </section>`;
}

export function expeditionMap({ courseSchema, tab = "learn", state = null }) {
  const accent = courseSchema.area.accent;
  const renderUnit = (unit, unitIdx, isExtra = false) => {
    const done = unit.lessons.filter((l) => l.status === "completed").length;
    const total = unit.lessons.length;
    let markedNext = false;
    const nodes = unit.lessons
      .map((l, i) => {
        const isNext = !markedNext && l.status !== "completed";
        if (isNext) markedNext = true;
        const statusLabel =
          l.status === "completed"
            ? "Completada"
            : l.status === "in_progress"
              ? "En curso"
              : isNext
                ? "Siguiente hito"
                : "Disponible";
        const statusCls =
          l.status === "completed"
            ? "is-done"
            : l.status === "in_progress"
              ? "is-progress"
              : isNext
                ? "is-next"
                : "is-open";
        const seriesBadge =
          l.seriesLinks.length > 0
            ? `<a class="node-series-chip" href="#series/${esc(l.seriesLinks[0].id)}" aria-label="Serie guiada: ${esc(l.seriesLinks[0].title)}">${icon("route")} ${l.seriesLinks.length === 1 ? "1 serie" : `${l.seriesLinks.length} series`}</a>`
            : "";
        return `<article class="expedition-node ${statusCls}">
          <div class="node-rail" aria-hidden="true">
            <span class="node-marker">${l.status === "completed" ? icon("check") : String(i + 1).padStart(2, "0")}</span>
          </div>
          <div class="node-card">
            <div class="node-top">
              <span class="node-status-badge ${statusCls}">${statusLabel}</span>
              <span class="node-meta">${l.duration} min · ${l.solvedQuestions}/${l.questionCount} retos${l.hasExtendedGuide ? " · 3 niveles" : ""}</span>
            </div>
            <h3><a href="#lesson/${esc(l.id)}">${esc(l.title)}</a></h3>
            <div class="node-progress-row">
              <div class="progress-track mini" role="progressbar" aria-label="Dominio de ${esc(l.title)}" aria-valuenow="${l.masteryPct}" aria-valuemin="0" aria-valuemax="100">
                <i style="width:${l.masteryPct}%"></i>
              </div>
              <small>${l.masteryPct}% reafirmado</small>
            </div>
            <div class="node-actions">
              ${
                tab === "practice"
                  ? `<button type="button" class="btn secondary node-cta" data-action="practice" data-id="${esc(l.id)}">Practicar ${icon("arrow")}</button>`
                  : `<a class="btn ${isNext ? "primary" : "secondary"} node-cta" href="#lesson/${esc(l.id)}">${l.status === "completed" ? "Repasar lección" : l.status === "in_progress" ? "Continuar" : "Abrir lección"} ${icon("arrow")}</a>`
              }
              ${seriesBadge}
            </div>
          </div>
        </article>`;
      })
      .join("");

    const head = `<div class="unit-head">
      <div>
        <span class="unit-code" style="--area-accent:${esc(accent)}">${esc(unit.code)}</span>
        <h3>${esc(unit.title)}</h3>
      </div>
      <span class="unit-counter">${done}/${total}</span>
    </div>
    ${unit.note ? `<p class="scope-note unit-note">${esc(unit.note)}</p>` : ""}`;

    if (isExtra) {
      return `<details class="coverage-panel extra-unit">
        <summary>${esc(unit.title)} (${done}/${total})</summary>
        <div class="expedition-list" style="margin-top:12px">${nodes}</div>
      </details>`;
    }
    const bossHtml =
      !isExtra && unit.lessons.length >= 2 && state
        ? unitBossBanner(
            getUnitBossSpec(
              courseSchema.courseId || courseSchema.id,
              unitIdx,
              unit.title,
              unit.lessons,
              state,
            ),
          )
        : "";
    return `<section class="expedition-unit" style="--area-accent:${esc(accent)}">
      ${head}
      <div class="expedition-list">${nodes}</div>
      ${bossHtml}
    </section>`;
  };

  return `<div class="expedition-map">${courseSchema.units.map((u, i) => renderUnit(u, i, Boolean(u.isExtra))).join("")}</div>`;
}

export function lessonProgressBar({ progress, stage, readIndex, totalParagraphs, stepCount, totalSteps }) {
  const detail =
    stage === 0
      ? `Idea ${readIndex + 1} de ${totalParagraphs}`
      : stage === 1
        ? `Paso ${stepCount} de ${totalSteps} del ejemplo`
        : `${progress.solvedQuestions} de ${progress.totalQuestions} retos resueltos`;
  return `<div class="lesson-progress-strip">
    <div class="lesson-progress-meta">
      <span><strong>${esc(progress.stageLabel)}</strong> · ${esc(detail)}</span>
      <span>${progress.microProgress}%</span>
    </div>
    <div class="progress-track" role="progressbar" aria-label="Progreso en la lección" aria-valuenow="${progress.microProgress}" aria-valuemin="0" aria-valuemax="100">
      <i style="width:${progress.microProgress}%"></i>
    </div>
  </div>`;
}

export function careerTransferCard(applications = []) {
  if (!applications.length) return "";
  return `<section class="career-transfer-card" aria-label="Transferencia a tu carrera">
    <span class="eyebrow">TRANSFERENCIA A INGENIERÍA</span>
    <h3>¿Dónde aparece esta idea?</h3>
    <ul>${applications.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
  </section>`;
}

export function selfCheckRubricCard(rubric = []) {
  if (!rubric.length) return "";
  return `<section class="rubric-card" aria-label="Autoevaluación del procedimiento">
    <span class="eyebrow">RÚBRICA DE AUTOEVALUACIÓN (SIN XP)</span>
    <h3>Revisa tu procedimiento completo</h3>
    <ul class="rubric-list">${rubric.map((r) => `<li><label><input type="checkbox"> <span>${esc(r)}</span></label></li>`).join("")}</ul>
  </section>`;
}

export function onboardingModal(state) {
  const careerSlug = state.workspace.career || academicPlans.careers[0]?.slug || "computacion";
  const careerPlans = getPlansForCareer(careerSlug);
  const planId = careerPlans.some((p) => p.id === state.workspace.plan)
    ? state.workspace.plan
    : careerPlans[0]?.id || "";
  const selectedPlan = careerPlans.find((p) => p.id === planId);
  const maxSem = selectedPlan?.semesterCount || 10;
  const sem = Math.min(state.workspace.semester || 1, maxSem);
  const goal = state.workspace.dailyGoal || 3;
  const level = state.workspace.level || "normal";
  return `<div class="onboarding-card">
    <div class="ob-hero">
      ${q01Mascot({ mood: "welcome", size: 68 })}
      <div>
        <span class="eyebrow">HOLA, SOY Q-01 · QUETZAL ACADEMY V13</span>
        <h2>Personaliza tu ruta en 20 segundos</h2>
        <p>Sin cuentas obligatorias ni pagos. Puedes cambiar esto cuando quieras.</p>
      </div>
    </div>
    <div class="onboarding-grid">
      <div>
        <label for="ob-career"><strong>1. Tu carrera (15 FI-UNAM)</strong></label>
        <select id="ob-career">${academicPlans.careers.map((c) => `<option value="${esc(c.slug)}" ${c.slug === careerSlug ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
      </div>
      <div>
        <label for="ob-plan"><strong>Plan de estudios</strong></label>
        <select id="ob-plan">${careerPlans.map((p) => `<option value="${esc(p.id)}" ${p.id === planId ? "selected" : ""}>Plan ${esc(p.plan)} (${p.semesterCount} sem.)</option>`).join("")}</select>
      </div>
      <div>
        <label for="ob-semester"><strong>Semestre actual</strong></label>
        <select id="ob-semester">${Array.from({ length: maxSem }, (_, i) => i + 1).map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>${n}º semestre</option>`).join("")}</select>
      </div>
      <div>
        <label for="ob-goal"><strong>2. Meta diaria</strong></label>
        <select id="ob-goal">${DAILY_GOAL_OPTIONS.map((g) => `<option value="${g}" ${g === goal ? "selected" : ""}>${g} retos al día</option>`).join("")}</select>
      </div>
    </div>
    <div>
      <label for="ob-level"><strong>3. Ritmo de explicación</strong></label>
      <select id="ob-level">
        <option value="zero" ${level === "zero" || level === "basic" ? "selected" : ""}>Desde cero (más intuición y vocabulario)</option>
        <option value="normal" ${level === "normal" ? "selected" : ""}>Normal (equilibrio entre idea y rigor)</option>
        <option value="exam" ${level === "exam" ? "selected" : ""}>Al examen (síntesis y retos)</option>
      </select>
    </div>
    <div class="onboarding-actions">
      <button type="button" class="text-btn" data-action="skip-onboarding">Omitir por ahora</button>
      <div class="ob-cta-group">
        <button type="button" class="btn secondary" data-action="save-onboarding-diag">Diagnóstico rápido</button>
        <button type="button" class="btn primary" data-action="save-onboarding">Empezar mi ruta ${icon("arrow")}</button>
      </div>
    </div>
  </div>`;
}

export function planComparatorView(state) {
  const defaultA = state.workspace.comparePlanA || "computacion-2023";
  const defaultB = state.workspace.comparePlanB || "computacion-2026";
  const cmp = comparePlans(defaultA, defaultB);
  const options = (sel) =>
    academicPlans.plans
      .map((p) => `<option value="${esc(p.id)}" ${p.id === sel ? "selected" : ""}>${esc(p.title)} (${p.semesterCount} sem. · ${p.totalCredits} cr.)</option>`)
      .join("");

  return `<section class="comparator-panel" aria-label="Comparador de planes oficiales">
    <span class="eyebrow">COMPARACIÓN SIN EQUIVALENCIAS INVENTADAS</span>
    <h2>Compara dos planes oficiales</h2>
    <p>Solo se emparejan asignaturas con <strong>clave exacta</strong> o <strong>nombre normalizado exacto</strong>. Ninguna equivalencia se deduce automáticamente.</p>
    <div class="comparator-grid">
      <div>
        <label for="compare-plan-a"><strong>Plan A</strong></label>
        <select id="compare-plan-a">${options(defaultA)}</select>
      </div>
      <div>
        <label for="compare-plan-b"><strong>Plan B</strong></label>
        <select id="compare-plan-b">${options(defaultB)}</select>
      </div>
    </div>
    ${
      cmp
        ? `<div class="plan-kpi-strip">
            <div class="plan-kpi"><strong>${cmp.summary.semestersA} vs ${cmp.summary.semestersB}</strong><span>Semestres (A vs B)</span></div>
            <div class="plan-kpi"><strong>${cmp.summary.creditsA} vs ${cmp.summary.creditsB}</strong><span>Créditos totales</span></div>
            <div class="plan-kpi"><strong>${cmp.summary.matchedCount}</strong><span>Coincidencias exactas</span></div>
            <div class="plan-kpi"><strong>${cmp.summary.onlyACount} / ${cmp.summary.onlyBCount}</strong><span>Solo en A / Solo en B</span></div>
          </div>
          <div class="compare-table-wrap">
            <table class="compare-table">
              <thead><tr><th>Asignatura</th><th>Plan A (sem · cr)</th><th>Plan B (sem · cr)</th><th>Criterio</th></tr></thead>
              <tbody>${cmp.exactMatches
                .slice(0, 24)
                .map(
                  (m) => `<tr>
                    <td><strong>${esc(m.a.title)}</strong></td>
                    <td>S${m.a.semester} · ${m.a.credits} cr.</td>
                    <td>S${m.b.semester} · ${m.b.credits} cr. ${m.semesterChanged ? `<span class="availability-pill partial">Cambió sem.</span>` : ""}</td>
                    <td>${m.matchType === "clave-exacta" ? "Clave exacta" : "Nombre exacto"}</td>
                  </tr>`,
                )
                .join("")}</tbody>
            </table>
          </div>
          <details class="coverage-panel"><summary>Ver diferencias no emparejadas (${cmp.summary.onlyACount} solo en A · ${cmp.summary.onlyBCount} solo en B)</summary>
            <div class="comparator-grid" style="margin-top:12px">
              <div><h3>Solo en ${esc(cmp.planA.title)}</h3><ul>${cmp.onlyA.slice(0, 25).map((x) => `<li>S${x.semester}: ${esc(x.title)} (${x.credits} cr.)</li>`).join("")}</ul></div>
              <div><h3>Solo en ${esc(cmp.planB.title)}</h3><ul>${cmp.onlyB.slice(0, 25).map((x) => `<li>S${x.semester}: ${esc(x.title)} (${x.credits} cr.)</li>`).join("")}</ul></div>
            </div>
          </details>`
        : ""
    }
  </section>`;
}

export function sessionResultView({ session, state, recommendation }) {
  const total = session.pool.length;
  const correct = session.correct;
  const attempts = Math.max(correct, session.attempts || correct);
  const wrongIds = (session.wrongIds || []).filter(Boolean);
  const pct = total ? Math.round((100 * correct) / total) : 0;
  const r = rank(state.xp);
  const daily = getDailyStatus(state);
  const hadErrors = wrongIds.length > 0;
  const isDiagnostic = session.mode === "diagnostic";
  const nextHref = recommendation?.href;
  const nextAction = recommendation?.action;

  return `<section class="result-v10">
    <div class="result-hero paper">
      <div class="result-seal">${wingField("celebration")}${q01Mascot({ mood: hadErrors ? "recovery" : "celebrating", size: 78 })}${badge(state.xp, "hero-badge")}</div>
      <span class="eyebrow">${isDiagnostic ? "DIAGNÓSTICO COMPLETADO" : hadErrors ? "SESIÓN COMPLETADA · CON REPASO" : "SESIÓN COMPLETADA"}</span>
      <h1>${isDiagnostic ? "Tu mapa de partida<br>está listo." : hadErrors ? "Cada error ya tiene<br>una pista clara." : "Buen cierre.<br>La idea es tuya."}</h1>
      <p>${
        isDiagnostic
          ? `Acertaste ${correct} de ${total} conceptos. Guardamos las áreas prioritarias para ajustar tu siguiente recomendación.`
          : hadErrors
            ? `Resolviste ${correct} de ${total} retos en ${attempts} ${attempts === 1 ? "intento" : "intentos"}. Los que costaron más ya están guardados en tu repaso.`
            : `Completaste ${correct} de ${total} retos con claridad. Tu progreso y XP ya quedaron guardados en este dispositivo.`
      }</p>

      <div class="result-metrics" role="list" aria-label="Resumen real de la sesión">
        <div role="listitem"><strong>${correct}/${total}</strong><span>Aciertos (${pct}%)</span></div>
        <div role="listitem"><strong>${attempts}</strong><span>Intentos</span></div>
        <div role="listitem"><strong>+${session.xp}</strong><span>XP ganados</span></div>
        <div role="listitem"><strong>${daily.solved}/${daily.goal}</strong><span>Meta de hoy</span></div>
      </div>

      <div class="result-rank-bar">
        <div><span>${esc(r.name)}</span><strong>${state.xp.toLocaleString("es-MX")} XP</strong></div>
        <div class="progress-track" role="progressbar" aria-label="Progreso al siguiente rango" aria-valuenow="${Math.round(100 * r.ratio)}" aria-valuemin="0" aria-valuemax="100">
          <i style="width:${(r.ratio * 100).toFixed(1)}%"></i>
        </div>
        <small>${
          r.next
            ? `${r.next - state.xp} XP para ${divisions[Math.floor((r.index + 1) / 5)]} ${roman[(r.index + 1) % 5]}`
            : "Ónice V · Rango máximo alcanzado"
        }</small>
      </div>

      <div class="result-actions">
        ${
          nextAction
            ? `<button type="button" class="btn primary" data-action="${esc(nextAction)}">${esc(recommendation.ctaLabel)} ${icon("arrow")}</button>`
            : nextHref
              ? `<a class="btn primary" href="${esc(nextHref)}">${esc(recommendation.ctaLabel)} ${icon("arrow")}</a>`
              : `<button type="button" class="btn primary" data-action="home">Volver al inicio ${icon("arrow")}</button>`
        }
        <button type="button" class="btn secondary" data-action="home">Ir a Inicio</button>
      </div>
      <p class="result-safe-note">Recargar esta pantalla conserva tu resumen sin duplicar XP.</p>
    </div>

    ${
      hadErrors
        ? `<section class="result-review-box">
            <div class="result-review-copy">
              <span class="eyebrow">REFORZAR DIFICULTADES</span>
              <h2>${wrongIds.length === 1 ? "1 reto pidió un segundo intento" : `${wrongIds.length} retos pidieron un segundo intento`}</h2>
              <p>Se programaron en tu repaso espaciado. Puedes volver a intentarlos ahora mismo para consolidar el procedimiento.</p>
            </div>
            <button type="button" class="btn secondary" data-action="review-session-errors">${icon("refresh")} ${wrongIds.length === 1 ? "Repasar este reto" : `Repasar estos ${wrongIds.length} retos`}</button>
          </section>`
        : ""
    }

    ${
      recommendation
        ? quetzalGuide({
            tone: hadErrors ? "review" : "partial",
            kicker: "SIGUIENTE PASO SUGERIDO",
            message: recommendation.title,
            detail: recommendation.whyRecommended || recommendation.description,
          })
        : ""
    }
  </section>`;
}
