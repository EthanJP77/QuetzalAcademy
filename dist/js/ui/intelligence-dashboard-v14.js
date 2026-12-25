// Dashboard de Inteligencia Académica — Quetzal Academy V14.
import { catalog } from "../content.js?v=14.0.0";
import { escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";
import { buildAcademicIntelligence } from "../engines/adaptive-engine-v14.js?v=14.0.0";

export function intelligenceDashboardView(state, courseId = null) {
  const intel = buildAcademicIntelligence(state, { courseId });
  const maxDaily = Math.max(1, ...intel.evolution.map((e) => e.solved));

  return `<a class="text-link back-link" href="#home">${icon("back")} Inicio</a>
  <header class="v14-hero">
    <div>
      <span class="eyebrow">INTELIGENCIA ACADÉMICA · BASADA EN EVIDENCIA</span>
      <h1>Tu mapa real de dominio.</h1>
      <p>${esc(intel.xpNote)}</p>
    </div>
    ${q01Mascot({ mood: "learning", size: 80 })}
  </header>

  <section class="v14-card paper">
    <div class="v14-filter-bar">
      <label for="intel-course-select">Asignatura analizada</label>
      <select id="intel-course-select">
        ${catalog.courses.map((c) => `<option value="${esc(c.id)}" ${c.id === intel.activeCourse.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}
      </select>
    </div>
    <div class="v14-kpi-grid">
      <div class="v14-kpi"><strong>${intel.activeMasteryPct}%</strong><span>Dominio demostrado · ${esc(intel.activeCourse.title)}</span></div>
      <div class="v14-kpi"><strong>${intel.strengths.length}</strong><span>Temas en nivel independiente+</span></div>
      <div class="v14-kpi"><strong>${intel.pendingPrerequisites.length}</strong><span>Prerrequisitos por reforzar</span></div>
      <div class="v14-kpi"><strong>${intel.recurrentErrors.reduce((n, x) => n + x.count, 0)}</strong><span>Alertas de error activo</span></div>
    </div>
    <div class="v14-rights-banner">${esc(intel.honestyNotice)}</div>
  </section>

  <div class="v14-dash-grid">
    <section class="v14-card paper">
      <h2>Mapa de fortalezas y debilidades por área</h2>
      <div class="v14-bar-list">
        ${intel.areaMap
          .map(
            (a) => `<div class="v14-bar-row">
              <div class="v14-bar-head"><strong>${esc(a.label)}</strong><span>${a.masteryPct}% · ${a.studiedCount}/${a.lessonsCount} vistas</span></div>
              <div class="progress-track"><i style="width:${a.masteryPct}%"></i></div>
            </div>`,
          )
          .join("")}
      </div>
    </section>

    <section class="v14-card paper">
      <h2>Distribución en los 7 niveles de dominio</h2>
      <div class="v14-level-grid">
        ${intel.levelDistribution
          .map(
            (m) => `<div class="v14-level-chip" style="border-left-color:${m.color}">
              <strong>${m.count}</strong>
              <span>${m.level}. ${esc(m.label)}</span>
            </div>`,
          )
          .join("")}
      </div>
    </section>
  </div>

  <div class="v14-dash-grid">
    <section class="v14-card paper">
      <h2>Evolución real (últimos 14 días)</h2>
      <svg class="v14-evo-svg" viewBox="0 0 360 110" role="img" aria-label="Retos resueltos en los últimos 14 días">
        ${intel.evolution
          .map((d, i) => {
            const h = Math.max(4, Math.round((d.solved / maxDaily) * 80));
            return `<rect x="${12 + i * 24}" y="${92 - h}" width="16" height="${h}" rx="4" fill="${d.solved > 0 ? "#008B87" : "#CBD5E1"}"/>`;
          })
          .join("")}
        <line x1="8" y1="94" x2="352" y2="94" stroke="#94A3B8" stroke-width="1"/>
      </svg>
      <small class="muted">Cada barra muestra retos distintos resueltos en ese día calendario.</small>
    </section>

    <section class="v14-card paper">
      <h2>Errores recurrentes y prerrequisitos</h2>
      ${
        intel.recurrentErrors.length
          ? `<ul class="v14-list">${intel.recurrentErrors.map((e) => `<li><strong>${esc(e.category)}</strong> — ${e.count} registro(s)</li>`).join("")}</ul>`
          : `<p class="muted">Sin errores recurrentes registrados aún.</p>`
      }
      ${
        intel.pendingPrerequisites.length
          ? `<div class="v14-prereq-chips">${intel.pendingPrerequisites.map((p) => `<a class="v14-pill is-warn" href="#lesson/${esc(p.id)}">${esc(p.title)}</a>`).join("")}</div>`
          : `<p class="muted">Todos los prerrequisitos inmediatos están cubiertos.</p>`
      }
    </section>
  </div>

  <section class="v14-card paper">
    <h2>Plan de estudio personalizado</h2>
    <div class="v14-recovery-list">
      ${intel.recommendations
        .map(
          (r) => `<div class="v14-recovery-row">
            <div><span class="v14-pill ${r.priority === "alta" ? "is-warn" : "is-official"}">${esc(r.priority)}</span> <strong>${esc(r.title)}</strong><small class="muted" style="display:block">${esc(r.reason)}</small></div>
            <a class="btn secondary" href="${esc(r.href)}">${esc(r.cta)} ${icon("arrow")}</a>
          </div>`,
        )
        .join("")}
    </div>
  </section>`;
}
