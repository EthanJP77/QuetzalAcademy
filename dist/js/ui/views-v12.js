// Componentes y vistas avanzadas V12:
// - Paleta de búsqueda global instantánea (Ctrl+K)
// - Grafo interactivo de dependencias académicas (seriación oficial vs didáctica)
// - Diagnóstico de error conceptual con Q-01 y ruta de recuperación
// - Hub de gamificación y perfil (misiones, escudo de racha, heatmap 84d, 12 insignias, perfiles cognitivos y sync local opcional)
import { escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";
import {
  buildCurriculumGraph,
  getCourseDependencies,
} from "../engines/curriculum-graph.js?v=14.0.0";
import {
  computeFlexibleStreak,
  getDailyMissions,
  getWeeklyMissions,
  evaluateBadges,
  buildActivityCalendar,
} from "../engines/gamification-engine.js?v=14.0.0";
import {
  computeCognitiveProfile,
  buildRecoveryRoute,
  renderVisualErrorSvg,
} from "../engines/misconception-engine.js?v=14.0.0";
import { globalSearch } from "../engines/search-engine.js?v=14.0.0";

export function commandPaletteModal(query = "") {
  const results = globalSearch(query, 16);
  return `<div class="cmd-palette" role="search" aria-label="Búsqueda global inteligente">
    <div class="cmd-header">
      ${q01Mascot({ mood: "learning", size: 38 })}
      <div>
        <span class="eyebrow">BÚSQUEDA GLOBAL · CTRL+K</span>
        <h2>Encuentra cualquier tema en un instante</h2>
      </div>
    </div>
    <div class="cmd-input-wrap">
      ${icon("book")}
      <input id="global-search-input" type="search" value="${esc(query)}" placeholder="Carrera, materia, derivada, Fourier, pH, 3D, serie…" autocomplete="off" aria-label="Buscar en Quetzal Academy">
    </div>
    <div id="global-search-results" class="cmd-results" role="list">${renderSearchResults(results)}</div>
  </div>`;
}

export function renderSearchResults(results) {
  if (!results.length) {
    return `<div class="empty-state compact-empty">${q01Mascot({ mood: "error", size: 48 })}<h3>Sin coincidencias</h3><p>Prueba otra palabra clave (por ejemplo: matriz, Kirchhoff, integral, aeroespacial).</p></div>`;
  }
  return results
    .map((r) => {
      const attrs =
        r.action
          ? `data-action="search-pick" data-pick-action="${esc(r.action)}" data-pick-id="${esc(r.actionId)}"`
          : `href="${esc(r.href)}" data-action="close-modal-link"`;
      const tag = r.action ? "button" : "a";
      return `<${tag} ${tag === "button" ? 'type="button"' : ""} class="cmd-result-item" role="listitem" ${attrs}>
        <span class="cmd-kind cmd-kind-${esc(r.kind)}">${esc(r.kindLabel)}</span>
        <span class="cmd-copy"><strong>${esc(r.title)}</strong><small>${esc(r.subtitle)}</small></span>
        ${icon("arrow")}
      </${tag}>`;
    })
    .join("");
}

export function curriculumGraphView(planId, state, selectedNodeId = null) {
  const g = buildCurriculumGraph(planId, state);
  if (!g) {
    return `<div class="empty-state">${q01Mascot({ mood: "welcome", size: 64 })}<h2>Selecciona primero una carrera y un plan</h2><p>El grafo interactivo mostrará la seriación oficial y los prerrequisitos didácticos sugeridos por semestre.</p><button type="button" class="btn primary" data-action="open-onboarding">Configurar carrera ${icon("arrow")}</button></div>`;
  }

  const sel = selectedNodeId ? getCourseDependencies(planId, selectedNodeId) : null;
  const activeId = sel?.node.nodeId || null;
  const reqOfficialIds = new Set((sel?.officialPrereqs || []).map((n) => n.nodeId));
  const unlockOfficialIds = new Set((sel?.officialUnlocks || []).map((n) => n.nodeId));
  const reqPedIds = new Set((sel?.pedagogicalPrereqs || []).map((n) => n.nodeId));

  return `<section class="dag-panel" aria-label="Grafo de dependencias académicas">
    <div class="dag-head">
      <div>
        <span class="eyebrow">GRAFO DE DEPENDENCIAS · ${esc(g.planTitle.toUpperCase())}</span>
        <h2>${g.semesterCount} semestres · ${g.summary.dcbNodes} asignaturas DCB</h2>
      </div>
      <div class="dag-legend">
        <span><i class="dot dot-official"></i> Seriación oficial (${g.summary.officialEdges})</span>
        <span><i class="dot dot-pedagogical"></i> Didáctica sugerida (${g.summary.pedagogicalEdges})</span>
        <span><i class="dot dot-done"></i> Completada</span>
      </div>
    </div>
    <p class="scope-note">Toca cualquier asignatura para resaltar sus requisitos oficiales (del mapa FI-UNAM) y sugerencias didácticas (no oficiales).</p>
    <div class="dag-columns" role="region" aria-label="Columnas de semestres">
      ${g.bySemester
        .map(
          (sem) => `<div class="dag-col">
            <div class="dag-col-title">${sem.number}º sem.</div>
            ${sem.nodes
              .map((n) => {
                const cls = [
                  "dag-node",
                  `scope-${n.dcbScope}`,
                  n.status === "completed" ? "is-done" : "",
                  n.nodeId === activeId ? "is-selected" : "",
                  reqOfficialIds.has(n.nodeId) ? "is-req-official" : "",
                  unlockOfficialIds.has(n.nodeId) ? "is-unlock" : "",
                  reqPedIds.has(n.nodeId) ? "is-req-ped" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return `<button type="button" class="${cls}" data-action="dag-select" data-id="${esc(n.nodeId)}" aria-pressed="${n.nodeId === activeId}">
                  <strong>${esc(n.title)}</strong>
                  <small>${n.code ? `${esc(n.code)} · ` : ""}${n.credits} cr.</small>
                </button>`;
              })
              .join("")}
          </div>`,
        )
        .join("")}
    </div>
    ${
      sel
        ? `<aside class="dag-detail paper" aria-live="polite">
            <div class="dag-detail-head">
              <div>
                <span class="eyebrow">SEMESTRE ${sel.node.semester} · ${sel.node.code ? `CLAVE ${esc(sel.node.code)}` : "SIN CLAVE"}</span>
                <h3>${esc(sel.node.title)}</h3>
              </div>
              ${sel.node.courseId ? `<a class="btn primary node-cta" href="#course/${esc(sel.node.courseId)}/learn">Abrir materia ${icon("arrow")}</a>` : ""}
            </div>
            <div class="dag-dep-grid">
              <div><strong>Requiere (oficial):</strong> ${sel.officialPrereqs.length ? sel.officialPrereqs.map((x) => esc(x.title)).join(", ") : "Ninguna registrada en el JSON oficial"}</div>
              <div><strong>Habilita (oficial):</strong> ${sel.officialUnlocks.length ? sel.officialUnlocks.map((x) => esc(x.title)).join(", ") : "Sin dependientes directos"}</div>
              <div><strong>Base didáctica sugerida (no oficial):</strong> ${sel.pedagogicalPrereqs.length ? sel.pedagogicalPrereqs.map((x) => esc(x.title)).join(", ") : "—"}</div>
            </div>
          </aside>`
        : ""
    }
  </section>`;
}

export function misconceptionCard(diagnosis, state, lessonId) {
  if (!diagnosis) return "";
  const route = buildRecoveryRoute(state, lessonId);
  const errorSvg = renderVisualErrorSvg(diagnosis);
  const preunivPill = diagnosis.preunivLink
    ? `<a class="recovery-pill recovery-pill-base" href="#from-zero/${esc(diagnosis.preunivLink.id)}">Base: ${esc(diagnosis.preunivLink.label)}</a>`
    : "";
  return `<div class="misconception-card" role="region" aria-label="Diagnóstico de error y recuperación">
    <div class="misc-top">
      ${q01Mascot({ mood: "error", size: 54 })}
      <div>
        <span class="eyebrow">DIAGNÓSTICO CONCEPTUAL · ${esc(diagnosis.category.toUpperCase())}</span>
        <strong>${esc(diagnosis.headline)}</strong>
        ${diagnosis.whyNotWorking ? `<p class="misc-why"><strong>Por qué no funciona:</strong> ${esc(diagnosis.whyNotWorking)}</p>` : ""}
        <p>${esc(diagnosis.explanation)}</p>
      </div>
    </div>
    ${errorSvg ? `<div class="misc-visual">${errorSvg}</div>` : ""}
    <div class="misc-actions-row">
      <button type="button" class="btn secondary misc-retry-btn" data-action="retry-focus">Reintentar ahora</button>
      ${preunivPill}
    </div>
    ${
      route.length
        ? `<div class="recovery-route">
            <span class="recovery-label">Ruta de recuperación sugerida:</span>
            <div class="recovery-steps">${route
              .map((st, idx) =>
                st.action
                  ? `<button type="button" class="recovery-pill" data-action="${esc(st.action)}" data-id="${esc(st.lessonId)}">${idx + 1}. ${esc(st.title)}</button>`
                  : `<a class="recovery-pill" href="${esc(st.href)}">${idx + 1}. ${esc(st.title)}</a>`,
              )
              .join("")}</div>
          </div>`
        : ""
    }
  </div>`;
}

export function profileGamificationHub(state, backendStatus = null) {
  const flex = computeFlexibleStreak(state.days);
  const daily = getDailyMissions(state);
  const weekly = getWeeklyMissions(state);
  const badges = evaluateBadges(state);
  const calendar = buildActivityCalendar(state.days, 12);
  const cog = computeCognitiveProfile(state);

  return `
  <section class="v12-hub-grid" aria-label="Misiones y racha flexible">
    <article class="hub-card paper">
      <div class="hub-card-head">
        <span class="eyebrow">RACHA FLEXIBLE</span>
        <span class="shield-pill">${icon("shield")} ${flex.shieldsRemaining} ${flex.shieldsRemaining === 1 ? "escudo" : "escudos"}</span>
      </div>
      <div class="flex-streak-row">
        <strong>${flex.flexible}</strong>
        <span>días de ritmo<small>Racha estricta: ${flex.strict} · 1 escudo por cada 5 días seguidos</small></span>
      </div>
      <h3 class="sub-head">Misiones diarias</h3>
      <ul class="mission-list">${daily
        .map(
          (m) => `<li class="${m.done ? "is-done" : ""}">
            <div class="mission-top"><strong>${esc(m.title)}</strong><span>${m.progress}/${m.target}</span></div>
            <div class="progress-track mini"><i style="width:${Math.min(100, (100 * m.progress) / Math.max(1, m.target))}%"></i></div>
            <small>${m.done ? "✓ Completada" : esc(m.rewardLabel)}</small>
          </li>`,
        )
        .join("")}</ul>
    </article>

    <article class="hub-card paper">
      <div class="hub-card-head">
        <span class="eyebrow">RETOS SEMANALES</span>
        <span>${weekly.filter((m) => m.done).length}/${weekly.length} logrados</span>
      </div>
      <ul class="mission-list">${weekly
        .map(
          (m) => `<li class="${m.done ? "is-done" : ""}">
            <div class="mission-top"><strong>${esc(m.title)}</strong><span>${m.progress}/${m.target}</span></div>
            <div class="progress-track mini"><i style="width:${Math.min(100, (100 * m.progress) / Math.max(1, m.target))}%"></i></div>
            <small>${m.done ? "✓ Completado" : esc(m.rewardLabel)}</small>
          </li>`,
        )
        .join("")}</ul>
    </article>
  </section>

  <section class="hub-card paper heatmap-section" aria-label="Calendario de actividad de 12 semanas">
    <div class="hub-card-head">
      <div>
        <span class="eyebrow">CALENDARIO DE ACTIVIDAD (84 DÍAS)</span>
        <h2>${calendar.totalSolved} retos en ${calendar.activeDays} días activos</h2>
      </div>
      <div class="heatmap-legend" aria-hidden="true">Menos <i class="hm-0"></i><i class="hm-1"></i><i class="hm-2"></i><i class="hm-3"></i><i class="hm-4"></i> Más</div>
    </div>
    <div class="heatmap-grid" role="img" aria-label="Mapa de calor de los últimos 84 días con ${calendar.activeDays} días activos">${calendar.cells
      .map(
        (c) =>
          `<span class="hm-cell hm-${c.intensity}" title="${esc(c.date)}: ${c.solved} ${c.solved === 1 ? "reto" : "retos"}"></span>`,
      )
      .join("")}</div>
  </section>

  <section class="hub-card paper cognitive-section" aria-label="Perfil cognitivo y dominio por área">
    <div class="hub-card-head">
      <div>
        <span class="eyebrow">DOMINIO POR NIVEL COGNITIVO</span>
        <h2>Recordar, comprender y aplicar</h2>
      </div>
      ${q01Mascot({ mood: "learning", size: 46 })}
    </div>
    <div class="cognitive-grid">
      ${cog.tiers
        .map(
          (t) => `<div class="cog-tile">
            <div class="cog-top"><strong>${esc(t.label)}</strong><span>${t.solvedPct}%</span></div>
            <small>${esc(t.description)}</small>
            <div class="progress-track mini"><i style="width:${t.solvedPct}%"></i></div>
            <small class="cog-meta">${t.solved}/${t.total} resueltos · ${t.mastered} reafirmados</small>
          </div>`,
        )
        .join("")}
    </div>
    <div class="area-mastery-grid">
      ${cog.areas
        .map(
          (a) => `<div class="area-mastery-row">
            <span><strong>${esc(a.label)}</strong> <small>${a.completed}/${a.total} lecciones</small></span>
            <div class="progress-track mini"><i style="width:${a.pct}%"></i></div>
            <strong>${a.pct}%</strong>
          </div>`,
        )
        .join("")}
    </div>
  </section>

  <section class="badges-section" aria-label="Colección de insignias por competencia">
    <div class="section-title"><h2>Insignias por competencia</h2><span>${badges.filter((b) => b.earned).length}/${badges.length} conseguidas</span></div>
    <div class="badges-grid-v12">${badges
      .map(
        (b) => `<article class="badge-card-v12 ${b.earned ? "earned" : ""}">
          <span class="badge-icon-v12">${icon(b.icon)}</span>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.desc)}</p>
          <span class="badge-state">${b.earned ? "Conseguida" : "En camino"}</span>
        </article>`,
      )
      .join("")}</div>
  </section>

  <section class="sync-panel paper" aria-label="Sincronización y perfiles locales opcionales">
    <div class="hub-card-head">
      <div>
        <span class="eyebrow">ARQUITECTURA LOCAL-FIRST</span>
        <h2>${backendStatus?.available ? "Servidor local conectado" : "Modo 100% local (sin servidor)"}</h2>
      </div>
      <span class="sync-dot ${backendStatus?.available ? "is-on" : ""}">${backendStatus?.available ? "API activa" : "Offline"}</span>
    </div>
    ${
      backendStatus?.available
        ? `<p>El servidor local opcional (<code>server/index.mjs</code>) está activo. Puedes crear un perfil local opcional y sincronizar tu progreso sin cuentas externas ni nube.</p>
           <div class="sync-controls">
             <button type="button" class="btn secondary" data-action="sync-push">${icon("upload")} Guardar en servidor local</button>
             <button type="button" class="btn secondary" data-action="sync-pull">${icon("download")} Cargar desde servidor</button>
             <button type="button" class="btn secondary" data-action="sync-profiles">Gestionar perfiles</button>
           </div>
           ${state.workspace?.activeProfileId ? `<small class="muted">Perfil sincronizado activo: <code>${esc(state.workspace.activeProfileId)}</code></small>` : `<small class="muted">Sin perfil seleccionado: al pulsar Guardar se usará tu perfil local predeterminado.</small>`}`
        : `<p>Estás usando Quetzal Academy en modo estático sin servidor. Tu progreso vive exclusivamente en este navegador. Si deseas perfiles locales o API de respaldo, ejecuta <code>npm start</code>.</p>`
    }
  </section>`;
}
