import {
  catalog,
  lessons,
  courseLessons,
  allSeriesProblems,
} from "./content.js?v=14.0.0";
import {
  currentCourse,
  courseBy,
  courseResources,
  courseList,
  groups,
  resourceList,
  formulaList,
} from "./portal.js?v=14.0.0";
import {
  academicPlans,
  getCareerBySlug,
  getPlanById,
  getPlansForCareer,
} from "./plans-data.js?v=14.0.0";
import {
  buildCareerItinerary,
  getCareerContext,
  PEDAGOGICAL_PREREQUISITES,
} from "./career-routes-v11.js?v=14.0.0";
import { escapeHTML as esc } from "./rendering.js?v=14.0.0";
import { icon, badge } from "./visuals.js?v=14.0.0";
import { rank, streak, divisions, roman } from "./progress.js?v=14.0.0";
import {
  PILOT_COURSE_ID,
  buildSubjectSchema,
  getAreaStyle,
} from "./schema-v11.js?v=14.0.0";
import {
  getDailyStatus,
  getReviewQueue,
  getSeriesStats,
  getCourseProgress,
  recommendNextAction,
} from "./study-engine-v11.js?v=14.0.0";
import {
  quetzalGuide,
  dailyGoalCard,
  expeditionMap,
  planComparatorView,
} from "./components-v11.js?v=14.0.0";
import { curriculumGraphView } from "./ui/views-v12.js?v=14.0.0";
import { q01Mascot } from "./ui/mascot-q01.js?v=14.0.0";

const act = (text, action, extra = "", cls = "secondary") =>
  `<button type="button" class="btn ${cls}" data-action="${action}" ${extra}>${text}</button>`;

export const titleBlock = (kicker, title, description = "") =>
  `<header class="product-heading"><span class="eyebrow">${kicker}</span><h1>${title}</h1>${description ? `<p>${description}</p>` : ""}</header>`;

const onward = (href, number, title, description, ic = "arrow") =>
  `<a class="action-row" href="#${href}"><span class="row-index">${number}</span><span><strong>${title}</strong><small>${description}</small></span>${icon(ic)}</a>`;

export const derivativeSections = [
  {
    title: "2.1 · La derivada y sus interpretaciones",
    ids: ["idea", "rules", "chain", "implicit", "parametric", "higher"],
    note: "Incluye ampliaciones didácticas: cuatro pasos, derivación implícita y paramétrica.",
  },
  { title: "2.2 · Regla de L’Hôpital", ids: ["lhopital"] },
  {
    title: "2.3 · Tangente, normal y razones relacionadas",
    ids: ["tangent", "shadow", "cone"],
  },
  {
    title: "2.4 · Variación y optimización",
    ids: ["theorems", "analysis", "extrema", "optimization"],
    note: "Rolle se incluye como caso particular y apoyo al Teorema del Valor Medio.",
  },
];

const SCOPE_LABELS = {
  "dcb-covered": ["Cubierta en DCB", "available"],
  "dcb-partial": ["Práctica relacionada", "partial"],
  "dcb-pending": ["DCB · pendiente", "pending"],
  "out-of-dcb": ["Fuera del catálogo DCB", "out"],
};

export function homeV9(s, session, seriesResume) {
  const stateWithResume =
    seriesResume && !seriesResume.finished && !s.series?.[seriesResume.id]
      ? {
          ...s,
          series: { ...(s.series || {}), [seriesResume.id]: seriesResume },
        }
      : s;
  const rec = recommendNextAction(stateWithResume, session);
  const r = rank(s.xp);
  const dailyStatus = getDailyStatus(s);
  const streakDays = streak(s.days);
  const reviewCount = getReviewQueue(s).length;
  const seriesStats = getSeriesStats(stateWithResume);
  const activeCourse = currentCourse(s);
  const activeProg = getCourseProgress(activeCourse.id, s);
  const plan = getPlanById(s.workspace.plan);
  const career = getCareerBySlug(s.workspace.career || plan?.careerSlug || "");
  const activeSeriesCount = allSeriesProblems.filter(
    (p) => p.subjectId === activeCourse.id,
  ).length;
  const stateBadge =
    rec.homeState === "recovered"
      ? "Sesión recuperada"
      : rec.homeState === "partial"
        ? "En progreso"
        : "Inicio";

  const heroCta = rec.action
    ? act(`${esc(rec.ctaLabel)} ${icon("arrow")}`, rec.action, "", "primary")
    : `<a class="btn primary" href="${esc(rec.href)}">${esc(rec.ctaLabel)} ${icon("arrow")}</a>`;

  return `<section class="v13-launchpad" data-home-state="${esc(rec.homeState)}">
    <div class="v13-lp-copy">
      <div class="folio-heading">
        <span class="state-chip state-${esc(rec.homeState)}">${esc(stateBadge.toUpperCase())} · QUETZAL V14</span>
        <span>${career ? esc(career.short) : "15 carreras FI-UNAM"}</span>
      </div>
      <h1>Aprende ingeniería<br><span class="v13-accent-text">viéndolo funcionar.</span></h1>
      <p>Experimenta primero, entiende la intuición después y domina la fórmula con Q-01.</p>
      <div class="hero-cta-row">
        ${heroCta}
        <a class="btn secondary v13-exam-btn" href="#exam-tomorrow">${icon("clock")} Examen mañana</a>
        <a class="btn secondary" href="#from-zero">Desde cero</a>
      </div>
    </div>
    <div class="v13-lp-stage" aria-label="Q-01 protagonista de Quetzal Academy">
      <div class="v13-orbit-ring" aria-hidden="true"></div>
      <div class="v13-orbit-ring v13-orbit-2" aria-hidden="true"></div>
      ${q01Mascot({ mood: rec.homeState === "recovered" ? "recovery" : rec.homeState === "partial" ? "happy" : "experimenting", size: 124 })}
      <div class="v13-stage-pill">${esc(rec.title)}</div>
    </div>
  </section>

  <section class="v13-power-strip" aria-label="Modos de aprendizaje principales">
    <a class="v13-power-tile p-exam" href="#exam-tomorrow">
      <span class="p-badge">URGENTE</span>
      <strong>Examen mañana</strong>
      <small>Plan realista de 30 min a 3 días</small>
    </a>
    <a class="v13-power-tile p-zero" href="#from-zero">
      <span class="p-badge">BASES</span>
      <strong>Modo Desde cero</strong>
      <small>9 módulos + detector de lagunas</small>
    </a>
    <a class="v13-power-tile p-labs" href="#labs">
      <span class="p-badge">VISUAL</span>
      <strong>47 laboratorios</strong>
      <small>Cálculo, 3D, EDO, fluidos y óptica</small>
    </a>
    <a class="v13-power-tile p-series" href="#series">
      <span class="p-badge">100% DCB</span>
      <strong>${seriesStats.total} series guiadas</strong>
      <small>38/38 materias · ${seriesStats.completed} listas</small>
    </a>
  </section>

  <section class="v14-quick-hub" aria-label="Módulos inteligentes V14">
    <a class="v14-hub-tile" href="#exam-center">
      <span class="v14-hub-badge">V14 · NUEVO</span>
      <strong>Centro de Exámenes FI</strong>
      <small>617 exámenes DCB, 14 fases y examen real</small>
    </a>
    <a class="v14-hub-tile" href="#whiteboard">
      <span class="v14-hub-badge">INTERACTIVO</span>
      <strong>Pizarra científica</strong>
      <small>Pasos algebraicos, DCL y gráficas</small>
    </a>
    <a class="v14-hub-tile" href="#intelligence">
      <span class="v14-hub-badge">ADAPTATIVO</span>
      <strong>Inteligencia académica</strong>
      <small>7 niveles de dominio y errores reales</small>
    </a>
    <a class="v14-hub-tile" href="#generator">
      <span class="v14-hub-badge">INFINITO</span>
      <strong>Generador paramétrico</strong>
      <small>16 familias verificadas con SI</small>
    </a>
    <a class="v14-hub-tile" href="#tutor">
      <span class="v14-hub-badge">Q-01</span>
      <strong>Tutor Q-01 contextual</strong>
      <small>9 acciones + Ollama opcional</small>
    </a>
  </section>

  <div class="home-v10-grid">
    <section class="next-study paper home-hero-v10" data-home-state="${esc(rec.homeState)}">
      <div class="folio-heading">
        <span class="state-chip state-${esc(rec.homeState)}">${esc(rec.kicker)}</span>
        <span>${esc(rec.meta)}</span>
      </div>
      <div class="study-track">${esc(rec.track)}</div>
      <h2>${esc(rec.title)}</h2>
      <p>${esc(rec.description)}</p>
      ${rec.whyRecommended ? `<div class="why-chip">${icon("spark")} <span>${esc(rec.whyRecommended)}</span></div>` : ""}
      <div class="hero-cta-row">
        ${heroCta}
        <button type="button" class="btn secondary" data-action="diagnostic" data-id="${esc(activeCourse.id)}">Diagnóstico breve</button>
        <a class="text-link" href="#subjects">${career ? `Ver ${esc(career.short)}` : "15 carreras FI-UNAM"}</a>
      </div>
    </section>

    <a href="#profile" class="flight-panel flight-panel-v10" aria-label="Ver perfil y rango ${esc(r.name)}">
      <div class="folio-heading">
        <span>TU VUELO</span>
        <span>${String(r.index + 1).padStart(2, "0")} / 25</span>
      </div>
      <div class="flight-emblem">${badge(s.xp, "hero-badge")}</div>
      <div class="flight-caption">
        <h2>${esc(r.name)}</h2>
        <strong>${s.xp.toLocaleString("es-MX")} <small>XP</small></strong>
      </div>
      <div class="progress-track" role="progressbar" aria-label="Progreso al siguiente rango" aria-valuenow="${Math.round(100 * r.ratio)}" aria-valuemin="0" aria-valuemax="100">
        <i style="width:${(r.ratio * 100).toFixed(1)}%"></i>
      </div>
      <p>${r.next ? `${r.next - s.xp} XP para ${divisions[Math.floor((r.index + 1) / 5)]} ${roman[(r.index + 1) % 5]}` : "Ónice V · Máximo emblema alcanzado"}</p>
    </a>
  </div>

  ${quetzalGuide({
    tone: rec.guideTone,
    kicker: "GUÍA QUETZAL",
    message: rec.guideMessage,
    detail: rec.guideDetail,
  })}

  <div class="home-mid-grid">
    ${dailyGoalCard({ dailyStatus, streakDays })}
    <section class="pilot-expedition-card" style="--area-accent:${esc(getAreaStyle(activeCourse.group).accent)}">
      <div class="folio-heading">
        <span>${career ? `${esc(career.short.toUpperCase())} · ` : ""}MATERIA ACTIVA</span>
        <span>${activeProg.completedLessons}/${activeProg.totalLessons} lecciones</span>
      </div>
      <h3>${esc(activeCourse.title)}</h3>
      <p>${activeProg.totalQuestions} retos verificables en tres niveles de profundidad${activeSeriesCount ? ` y ${activeSeriesCount} ${activeSeriesCount === 1 ? "serie guiada" : "series guiadas"}` : ""}.</p>
      <div class="progress-track" role="progressbar" aria-label="Progreso en ${esc(activeCourse.title)}" aria-valuenow="${Math.round(100 * activeProg.ratio)}" aria-valuemin="0" aria-valuemax="100">
        <i style="width:${Math.min(100, activeProg.ratio * 100).toFixed(1)}%"></i>
      </div>
      <div class="pilot-card-actions">
        <a class="btn secondary" href="#course/${esc(activeCourse.id)}/learn">Abrir mapa ${icon("arrow")}</a>
        <a class="text-link" href="#series">Series (${seriesStats.completed}/${seriesStats.total})</a>
      </div>
    </section>
  </div>

  <section class="study-actions">
    <div class="section-title"><h2>¿Qué quieres hacer hoy?</h2></div>
    ${onward("series", "01", "Resolver una serie paso a paso", `${seriesStats.total} problemas originales en 38/38 materias · ${seriesStats.completed} completados.`)}
    ${onward("practice", "02", "Practicar, diagnosticar o simular examen", "Diagnóstico conceptual, simulacro cronometrado y repaso espaciado.", "clock")}
    ${onward("tools", "03", "Herramientas de estudio", "Formulario, calculadora científica, laboratorios y biblioteca DCB.", "equal")}
  </section>

  <div class="home-bottom-v10">
    <button type="button" class="quick-link-card" data-action="review">
      ${icon("refresh")}
      <span>
        <strong>Mi repaso espaciado</strong>
        <small>${reviewCount ? `${reviewCount} ${reviewCount === 1 ? "reto listo" : "retos listos"} para recuperar` : "Se alimenta de tu práctica y errores"}</small>
      </span>
      ${icon("arrow")}
    </button>
    <a class="quick-link-card" href="#subjects">
      ${icon("route")}
      <span>
        <strong>${career ? esc(career.name) : "15 carreras y 28 planes"}</strong>
        <small>${plan ? `Plan ${esc(plan.plan)} · Semestre ${s.workspace.semester || 1} (${plan.semesterCount} sem.)` : "Compara planes y filtra tu semestre"}</small>
      </span>
      ${icon("arrow")}
    </a>
    <a class="quick-link-card" href="#profile">
      ${icon("award")}
      <span>
        <strong>Tu perfil y emblemas</strong>
        <small>${esc(r.name)} · Tema, meta diaria y respaldo</small>
      </span>
      ${icon("arrow")}
    </a>
  </div>`;
}

export function subjectsV9(s, view = "plan", planFilter = "all", dagNodeId = null) {
  const existingPlan = getPlanById(s.workspace.plan);
  const careerSlug = s.workspace.career || existingPlan?.careerSlug || "";
  const career = getCareerBySlug(careerSlug);
  const careerPlans = career ? getPlansForCareer(career.slug) : [];
  const p =
    existingPlan && (!career || existingPlan.careerSlug === career.slug)
      ? existingPlan
      : careerPlans[0] || null;
  const maxSem = p?.semesterCount || 10;
  const semNumber = Math.min(Math.max(1, s.workspace.semester || 1), maxSem);
  const sem = p?.semesters.find((x) => x.number === semNumber);
  const selected = s.workspace.myCourses || [];
  const itinerary = career && p ? buildCareerItinerary(career.slug, p.id) : null;
  const ctx = career ? getCareerContext(career.slug) : null;

  const filterCourses = (list) => {
    if (planFilter === "all") return list;
    if (planFilter === "dcb-covered")
      return list.filter((c) => c.dcbScope === "dcb-covered" || c.courseId);
    if (planFilter === "dcb-partial")
      return list.filter((c) => c.dcbScope === "dcb-partial");
    if (planFilter === "out-of-dcb")
      return list.filter(
        (c) => c.dcbScope === "out-of-dcb" || c.dcbScope === "dcb-pending",
      );
    return list;
  };

  const renderPlanBody = () => {
    if (!career || !p) {
      return `<div class="empty-state plan-empty">
        ${icon("route")}
        <h2>Elige tu ingeniería (15/15 FI-UNAM).</h2>
        <p>Consulta planes oficiales verificados (2026, 2023, 2021 y 2016), créditos, seriación y materias DCB por semestre. Ninguna equivalencia se inventa.</p>
        <div class="hero-cta-row" style="justify-content:center;margin-top:18px">
          <button type="button" class="btn primary" data-action="open-onboarding">Configurar carrera y meta ${icon("arrow")}</button>
        </div>
      </div>`;
    }

    const rawCourses = sem?.courses || [];
    const shownCourses = filterCourses(rawCourses);
    const pendingInfo = (academicPlans.pending || []).filter(
      (x) => x.careerSlug === career.slug || x.career === career.name,
    );
    const prereqTitle = (code) => {
      for (const sm of p.semesters) {
        const hit = sm.courses.find((cx) => cx.code === code);
        if (hit) return `${code} · ${hit.title}`;
      }
      return `Clave ${code}`;
    };

    return `<div class="plan-meta">
        <span class="verified-label">${icon("check")} Plan ${esc(p.plan)} · ${p.semesterCount} semestres · ${esc(p.sourceKind === "pdf-visual-check-v9" ? "Cotejo visual PDF V9" : "JSON oficial FI-UNAM")}</span>
        <a class="text-link" href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">Ver fuente oficial ${icon("arrow")}</a>
      </div>
      <div class="plan-kpi-strip" role="list" aria-label="Resumen del plan">
        <div class="plan-kpi" role="listitem"><strong>${p.semesterCount}</strong><span>Semestres oficiales</span></div>
        <div class="plan-kpi" role="listitem"><strong>${p.totalCredits}</strong><span>Créditos totales</span></div>
        <div class="plan-kpi" role="listitem"><strong>${p.basicCredits ?? "N/D"}</strong><span>Créditos CB</span></div>
        <div class="plan-kpi" role="listitem"><strong>${(p.officialPrerequisites || []).length}</strong><span>Seriaciones oficiales</span></div>
      </div>
      ${
        pendingInfo.length
          ? `<div class="scope-note" style="margin-bottom:14px"><strong>Cohortes con Fuente pendiente:</strong> ${pendingInfo.map((x) => `Plan ${esc(x.plan)} (<a class="text-link" href="${esc(x.sourceUrl)}" target="_blank" rel="noopener">enlace oficial</a>)`).join(" · ")}.</div>`
          : ""
      }
      <div class="semester-tabs" role="group" aria-label="Semestre">${p.semesters
        .map(
          (x) =>
            `<button type="button" data-action="semester" data-id="${x.number}" aria-pressed="${x.number === semNumber}">${x.number}<span>º</span></button>`,
        )
        .join("")}</div>
      <div class="filter-pills-row" role="group" aria-label="Filtrar asignaturas del semestre">${[
        ["all", `Todas (${rawCourses.length})`],
        [
          "dcb-covered",
          `Cubiertas en DCB (${rawCourses.filter((c) => c.dcbScope === "dcb-covered" || c.courseId).length})`,
        ],
        [
          "dcb-partial",
          `Relacionadas (${rawCourses.filter((c) => c.dcbScope === "dcb-partial").length})`,
        ],
        [
          "out-of-dcb",
          `Fuera / pendiente (${rawCourses.filter((c) => c.dcbScope === "out-of-dcb" || c.dcbScope === "dcb-pending").length})`,
        ],
      ]
        .map(
          ([fid, label]) =>
            `<button type="button" class="filter-pill" data-action="plan-filter" data-id="${fid}" aria-pressed="${planFilter === fid}">${label}</button>`,
        )
        .join("")}</div>
      <div class="section-title"><h2>Semestre ${sem?.number || 1}</h2><span>${shownCourses.length} ${shownCourses.length === 1 ? "asignatura" : "asignaturas"}</span></div>
      <div class="plan-courses">${
        shownCourses.length
          ? shownCourses
              .map((c) => {
                const cp = c.courseId ? getCourseProgress(c.courseId, s) : null;
                const area = c.courseId
                  ? getAreaStyle(courseBy(c.courseId)?.group)
                  : null;
                const [scopeText, scopeCls] = SCOPE_LABELS[c.dcbScope] || [
                  c.courseId ? "Disponible" : "Pendiente",
                  c.courseId ? "available" : "pending",
                ];
                const htHp =
                  c.ht !== undefined && c.hp !== undefined
                    ? ` · ${c.ht}T / ${c.hp}P`
                    : "";
                const prereqs = c.officialPrereqs || [];
                const related = (c.relatedCourseIds || []).filter(
                  (rid) => rid !== c.courseId && courseBy(rid),
                );
                return `<article class="plan-course ${c.courseId ? "is-mapped" : "unmapped"}" ${area ? `style="--area-accent:${area.accent}"` : ""}>
                  ${
                    c.courseId
                      ? `<button type="button" class="course-pin" data-action="my-course" data-id="${esc(c.courseId)}" aria-label="${selected.includes(c.courseId) ? "Quitar de" : "Añadir a"} mis materias: ${esc(c.title)}" aria-pressed="${selected.includes(c.courseId)}">${icon(selected.includes(c.courseId) ? "check" : "plus")}</button>`
                      : `<span class="course-pin">${icon("book")}</span>`
                  }
                  <div class="plan-course-body">
                    <div class="plan-course-head">
                      ${
                        c.courseId
                          ? `<a href="#course/${esc(c.courseId)}/learn"><h3>${esc(c.title)}</h3></a>`
                          : `<h3>${esc(c.title)}</h3>`
                      }
                      <span class="availability-pill ${scopeCls}">${esc(scopeText)}</span>
                    </div>
                    <p>${c.code ? `Clave ${esc(c.code)} · ` : ""}${c.credits !== undefined ? `${esc(c.credits)} cr.${htHp} · ` : ""}${c.requirement ? `${esc(c.requirement)} · ` : ""}${c.courseId ? `${cp.completedLessons}/${cp.totalLessons} lecciones completadas` : esc(c.mappingNote || "Sin equivalencia directa en el catálogo DCB local")}</p>
                    ${
                      prereqs.length
                        ? `<div class="course-chip-row"><span class="meta-chip official">Seriación oficial: ${prereqs.map((pr) => esc(prereqTitle(pr.code || pr))).join(", ")}</span></div>`
                        : ""
                    }
                    ${
                      related.length
                        ? `<div class="course-chip-row">${related.map((rid) => `<a class="meta-chip related" href="#course/${esc(rid)}/learn">Práctica relacionada: ${esc(courseBy(rid)?.title || rid)} ${icon("arrow")}</a>`).join("")}</div>`
                        : ""
                    }
                  </div>
                  ${c.courseId ? `<a href="#course/${esc(c.courseId)}/learn" class="text-link" aria-label="Abrir ${esc(c.title)}">${icon("arrow")}</a>` : ""}
                </article>`;
              })
              .join("")
          : `<div class="empty-state"><h3>Sin asignaturas en este filtro.</h3><p>Prueba seleccionar “Todas” o cambia de semestre.</p></div>`
      }</div>
      ${
        itinerary && ctx
          ? `<section class="career-route-card paper" style="--area-accent:${esc(ctx.accent)}">
              <div class="folio-heading">
                <span>RUTA DCB · ${esc(career.name.toUpperCase())} (${esc(career.division)})</span>
                <span>${itinerary.coveredCount} cubiertas · ${itinerary.partialCount} relacionadas</span>
              </div>
              <h2>${esc(ctx.tagline)}</h2>
              <p>${esc(career.focus)}</p>
              <div class="career-apps-grid">${ctx.applications
                .map(
                  (app) => `<article class="career-app-item">
                    <span class="eyebrow">${esc(courseBy(app.courseId)?.title || app.courseId)}</span>
                    <h3>${esc(app.title)}</h3>
                    <p>${esc(app.context)}</p>
                    <a class="text-link" href="#course/${esc(app.courseId)}/learn">Abrir materia ${icon("arrow")}</a>
                  </article>`,
                )
                .join("")}</div>
            </section>`
          : ""
      }
      <p class="scope-note">La distribución corresponde exclusivamente al plan seleccionado. Créditos UNAM verificados con la fórmula 2 × HT + HP cuando la fuente publica horas.</p>
      <details class="plan-notes"><summary>Notas y alcance del plan ${esc(p.plan)}</summary>${(Array.isArray(p.notes) ? p.notes : typeof p.notes === "string" ? [p.notes] : p.notes && typeof p.notes === "object" ? Object.values(p.notes).flat().filter((x) => typeof x === "string") : []).map((n) => `<p>${esc(n)}</p>`).join("")}<p>Consulta la seriación oficial y los requisitos de permanencia directamente en la fuente institucional enlazada.</p></details>`;
  };

  return `${titleBlock(
    "Tus materias · 15 carreras FI-UNAM",
    "Un lugar para cada idea.",
    "Consulta los 28 planes oficiales verificados, compara planes sin equivalencias inventadas o explora las 38 asignaturas DCB.",
  )}
  <div class="segment" role="group" aria-label="Organización de materias">${[
    ["plan", "Mi carrera y plan"],
    ["graph", "Grafo de seriación"],
    ["compare", "Comparar planes"],
    ["area", "Catálogo DCB"],
  ]
    .map(
      ([id, n]) =>
        `<button type="button" data-action="subject-view" data-id="${id}" aria-pressed="${view === id}">${n}</button>`,
    )
    .join("")}</div>
  ${
    view === "graph"
      ? curriculumGraphView(p?.id || "", s, dagNodeId)
      : view === "compare"
        ? planComparatorView(s)
      : view === "plan"
        ? `<section class="plan-selector">
            <div class="plan-select-grid">
              <div>
                <label for="career-select">Licenciatura FI-UNAM (15/15)</label>
                <select id="career-select">
                  <option value="">Selecciona tu carrera</option>
                  ${academicPlans.careers
                    .map(
                      (c) =>
                        `<option value="${esc(c.slug)}" ${c.slug === careerSlug ? "selected" : ""}>${esc(c.name)} (${esc(c.division)})</option>`,
                    )
                    .join("")}
                </select>
              </div>
              <div>
                <label for="academic-plan">Plan de estudios</label>
                <select id="academic-plan" ${!career ? "disabled" : ""}>
                  ${
                    career
                      ? careerPlans
                          .map(
                            (pl) =>
                              `<option value="${esc(pl.id)}" ${pl.id === p?.id ? "selected" : ""}>Plan ${esc(pl.plan)} · ${pl.semesterCount} sem. (${pl.totalCredits} cr.)</option>`,
                          )
                          .join("")
                      : `<option value="">Elige primero una carrera</option>`
                  }
                </select>
              </div>
            </div>
            ${renderPlanBody()}
            <details class="coverage-panel"><summary>Estado de fuentes y cohortes pendientes (${(academicPlans.pending || []).length})</summary><p>Enlazamos directamente los PDFs oficiales de cohortes cuya transcripción estructurada aún está en proceso. No se inventan equivalencias entre planes.</p><ul>${(academicPlans.pending || []).map((x) => `<li><strong>${esc(x.career)} · Plan ${esc(x.plan || "")}</strong>: ${esc(x.reason)} ${x.sourceUrl ? `<a class="text-link" href="${esc(x.sourceUrl)}" target="_blank" rel="noopener">Fuente</a>` : ""}</li>`).join("")}</ul></details>
          </section>`
        : `${selected.length ? `<section class="my-subjects"><h2>Las que estás cursando</h2>${selected.map((id) => onward("course/" + id + "/learn", "•", esc(courseBy(id)?.title || id), "Volver a mi materia")).join("")}</section>` : ""}<div class="catalog-toolbar"><label class="search-field">${icon("book")}<input type="search" data-search="courses" placeholder="Álgebra, cálculo, física, química…" aria-label="Buscar asignatura"></label><div class="catalog-filters" role="group" aria-label="Área académica"><button type="button" data-action="filter-courses" data-id="all" aria-pressed="true">Todas</button>${Object.entries(
            groups,
          )
            .map(
              ([id, [, t]]) =>
                `<button type="button" data-action="filter-courses" data-id="${id}" aria-pressed="false">${t}</button>`,
            )
            .join("")}</div></div><div id="course-results">${courseList(s)}</div>`
  }`;
}

export function practiceV9(s) {
  const c = currentCourse(s),
    ls = courseLessons(c.id),
    count = ls.reduce((n, l) => n + l.questions.length, 0),
    reviewCount = getReviewQueue(s).length,
    seriesStats = getSeriesStats(s),
    seriesSubjects = new Set(allSeriesProblems.map((p) => p.subjectId)).size,
    diag = s.workspace.diagnostic?.[c.id];
  return `${titleBlock(
    "Practicar",
    "Las ideas se afianzan<br>cuando las intentas.",
    "Combina series guiadas en 15 materias, diagnóstico conceptual, simulacros cronometrados y repaso espaciado.",
  )}
  <div class="practice-focus-grid">
    <a class="practice-highlight paper" href="#series">
      <span class="eyebrow">SERIES GUIADAS · ${seriesSubjects} MATERIAS</span>
      <h2>Paso a paso con 4 modalidades</h2>
      <p>${seriesStats.total} problemas originales equivalentes con pista, modo desde cero, intento propio o solución completa sin XP.</p>
      <div class="highlight-foot">
        <span>${seriesStats.completed}/${seriesStats.total} completados</span>
        <span class="text-link">Abrir series ${icon("arrow")}</span>
      </div>
    </a>
    <button type="button" class="practice-highlight review-highlight" data-action="review">
      <span class="eyebrow">REPASO ESPACIADO REAL</span>
      <h2>${reviewCount ? `${reviewCount} ${reviewCount === 1 ? "reto listo" : "retos listos"} hoy` : "Al día por ahora"}</h2>
      <p>${reviewCount ? "Recupera preguntas con error reciente o intervalo vencido (18 competencias parametrizadas)." : "Cada error entra al instante y cada acierto vuelve en intervalos de 1, 3, 7 y 14 días."}</p>
      <div class="highlight-foot">
        <span>${reviewCount ? "Prioridad alta" : "Sin vencidos"}</span>
        <span class="text-link">${reviewCount ? "Iniciar repaso" : "Ver cómo funciona"} ${icon("arrow")}</span>
      </div>
    </button>
  </div>
  <label class="subject-label" for="practice-subject">Materia de trabajo</label>
  <select id="practice-subject">${catalog.courses.map((x) => `<option value="${x.id}" ${x.id === c.id ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</select>
  <div class="practice-destinations">
    ${onward("exam-center", "V14", "Centro de Exámenes FI", "617 exámenes reales DCB enlazados, 14 fases, examen real e importación editable", "shield")}
    ${onward("generator", "GEN", "Generador dinámico paramétrico", "16 familias originales en 8 áreas con verificación algebraica, SI y residuos", "spark")}
    ${onward("exam-tomorrow", "00", "Modo Examen Mañana", "Plan intensivo priorizado (30 min a 3 días) basado en competencias demostradas", "clock")}
    ${onward("from-zero", "00B", "Modo Desde Cero", "9 fundamentos preuniversitarios con detector automático de lagunas", "spark")}
    ${onward("series", "01", "Series de ejercicios paso a paso", `${allSeriesProblems.length} problemas originales en ${seriesSubjects} materias DCB`)}
    <button type="button" class="action-row" data-action="diagnostic" data-id="${esc(c.id)}"><span class="row-index">02</span><span><strong>Diagnóstico conceptual</strong><small>${diag ? `Último resultado: ${diag.score}/${diag.total} · actualiza tus prioridades` : `5 retos rápidos de ${esc(c.title)} para ubicar tus puntos de partida`}</small></span>${icon("spark")}</button>
    ${onward("course/" + c.id + "/practice", "03", "Práctica por tema", `${count} retos originales de ${esc(c.title)}`)}
    <button type="button" class="action-row" data-action="exam-intro"><span class="row-index">04</span><span><strong>${s.exam ? "Continuar simulacro" : "Simulacro cronometrado"}</strong><small>Preguntas intercaladas · resultados al entregar</small></span>${icon("clock")}</button>
    ${onward("course/" + c.id + "/exams", "05", "Exámenes anteriores", "Documentos históricos enlazados a su fuente oficial")}
    <button type="button" class="action-row" data-action="review"><span class="row-index">06</span><span><strong>Repasar mis dificultades</strong><small>${reviewCount ? `${reviewCount} retos listos para recuperar` : "Errores previos y recuperación espaciada"}</small></span>${icon("refresh")}</button>
  </div>
  <p class="scope-note">Los simulacros y problemas interactivos son originales de Quetzal Academy. Los exámenes históricos conservan su autoría y se abren en la fuente institucional.</p>`;
}

export function toolsV9() {
  return `${titleBlock(
    "Herramientas",
    "Tu mesa de trabajo.",
    "Lo que necesitas para entender, explorar y comprobar sin perder tu avance en lecciones o series.",
  )}
  <div class="tools-grid">
    <a class="tool-feature" href="#formulas">
      <span class="tool-number">01</span>${icon("equal")}
      <h2>Formulario</h2>
      <p>Relaciones, condiciones y ejemplos.<br>Entiende cuándo usar cada fórmula.</p>
      <span class="text-link">Consultar ${icon("arrow")}</span>
    </a>
    <a class="tool-feature paper" href="#calc">
      <span class="tool-number">02</span>${icon("calc")}
      <h2>Calculadora<br>científica</h2>
      <p>Grados, radianes, memoria e historial.<br>Sin conexión.</p>
      <span class="text-link">Calcular ${icon("arrow")}</span>
    </a>
    <a class="tool-feature" href="#labs">
      <span class="tool-number">03</span>${icon("lab")}
      <h2>Laboratorio</h2>
      <p>Mueve una variable.<br>Descubre lo que cambia.</p>
      <span class="text-link">Explorar ${icon("arrow")}</span>
    </a>
  </div>
  ${onward("library", "04", "Biblioteca de fuentes", "Programas, series, apuntes y documentos oficiales DCB.", "book")}
  ${onward("whiteboard", "05", "Pizarra científica interactiva", "Pasos verificables, cancelaciones, DCL y gráficas vectoriales.", "spark")}
  ${onward("intelligence", "06", "Dashboard de inteligencia académica", "Mapa de dominio basado en evidencia, prerrequisitos y plan de estudio.", "route")}
  ${onward("tutor", "07", "Tutor académico Q-01", "9 acciones contextuales deterministas con Ollama opcional.", "user")}`;
}

export function courseV9(s, id, tab = "learn", labRender) {
  const c = courseBy(id);
  if (!c) return subjectsV9(s, "area");
  const schema = buildSubjectSchema(id, s);
  const cp = getCourseProgress(id, s);
  const ls = courseLessons(id),
    count = ls.reduce((n, l) => n + l.questions.length, 0),
    rs = courseResources(id),
    isCDI = id === PILOT_COURSE_ID,
    labs = [
      ...new Set([
        ...ls.map((l) => l.viz).filter(Boolean),
        ...(["calculo-diferencial-integral", "calculo-geometria"].includes(id)
          ? ["limit", "composition"]
          : id === "algebra-lineal"
            ? ["matrix"]
            : ["fisica", "mecanica", "cinematica-dinamica"].includes(id)
              ? ["motion"]
              : id === "electricidad-magnetismo"
                ? ["circuit"]
                : id === "calculo-integral"
                  ? ["revolution"]
                  : []),
      ]),
    ],
    series = allSeriesProblems.filter((p) => p.subjectId === id),
    careerSlug = s.workspace.career || getPlanById(s.workspace.plan)?.careerSlug || "",
    career = getCareerBySlug(careerSlug),
    careerApp = careerSlug
      ? getCareerContext(careerSlug)?.applications.find((a) => a.courseId === id)
      : null,
    pedPrereqs = (PEDAGOGICAL_PREREQUISITES[id] || [])
      .map((pid) => courseBy(pid))
      .filter(Boolean),
    tabs = [
      ["learn", "Aprender"],
      ["practice", "Practicar"],
      ["series", `Series${series.length ? ` (${series.length})` : ""}`],
      ["exams", "Exámenes"],
      ["formulas", "Formulario"],
      ["labs", "Laboratorio"],
    ];

  let body = "";
  if (["learn", "practice"].includes(tab)) {
    const header = isCDI
      ? `<div class="course-unit-heading"><span class="eyebrow">Programa oficial cotejado · Tema 2 y complementos</span><h2>Derivada y sus aplicaciones</h2><p>Apartados 2.1–2.4 preservados y ampliados con Temas 1, 3 y 4. Todo se puede abrir libremente.</p></div>`
      : `<div class="course-unit-heading"><span class="eyebrow">${schema.units.length} ${schema.units.length === 1 ? "unidad temática" : "unidades temáticas"} · Guías de 3 niveles</span><h2>Explora el recorrido de ${esc(c.title)}</h2><p>Cada lección incluye explicación Desde cero, Normal y Al examen, seis ayudas contextuales y retos verificables.</p></div>`;
    const prereqPanel = pedPrereqs.length
      ? `<div class="prereq-strip"><strong>Prerrequisitos didácticos sugeridos (no oficiales):</strong> ${pedPrereqs.map((pc) => `<a class="meta-chip related" href="#course/${esc(pc.id)}/learn">${esc(pc.title)}</a>`).join(" ")}</div>`
      : "";
    body = header + prereqPanel + expeditionMap({ courseSchema: schema, tab, state: s });
  } else if (tab === "series") {
    body = series.length
      ? `<section class="series-feature paper"><span class="eyebrow">SERIES GUIADAS ORIGINALES · ${esc(c.title.toUpperCase())}</span><h2>${series.length} ${series.length === 1 ? "problema paso a paso" : "problemas paso a paso"}</h2><p>Resuelve con pista, desde cero, por tu cuenta o consulta la solución completa sin XP.</p><div class="series-problem-list" style="margin-top:16px">${series
          .map((p) => {
            const pr = s.series?.[p.id];
            return `<a class="series-problem" href="#series/${esc(p.id)}"><span class="problem-number">${String(p.number).padStart(2, "0")}</span><span><small>${esc(p.topic)}</small><h3>${esc(p.title)}</h3><p>${esc(p.source.reference)}</p><span class="problem-status">${pr?.finished ? "✓ Completada" : pr && pr.mode !== "solution" ? `En curso · paso ${pr.step + 1} de ${p.steps.length}` : `${p.steps.length} pasos · 4 modalidades`}</span></span>${icon("arrow")}</a>`;
          })
          .join("")}</div></section><h2 class="section-spaced">Series oficiales enlazadas</h2>${resourceList(
          s,
          rs.filter((r) => r.type === "series"),
        )}`
      : `<div class="coverage-panel"><h2>Series oficiales de esta materia</h2><p>Disponibles como documentos en su fuente. La resolución participativa para esta asignatura específica se incorporará en lotes posteriores.</p></div>${resourceList(
          s,
          rs.filter((r) => r.type === "series"),
        )}`;
  } else if (tab === "exams") {
    body = `<section class="series-feature paper"><span class="eyebrow">SIMULACRO ORIGINAL</span><h2>Entrena sin anticipar la respuesta.</h2><p>${Math.min(10, count)} preguntas · ${Math.ceil(Math.min(10, count) * 1.5)} minutos · revisión al terminar.</p>${act(s.exam ? "Continuar simulacro" : "Preparar simulacro", "exam-intro", "", "primary")}</section><h2 class="section-spaced">Exámenes históricos · fuente oficial</h2><p class="scope-note">No se reproducen ni se atribuyen los simulacros a la UNAM. Los documentos históricos no han sido revisados problema por problema por Quetzal Academy.</p>${resourceList(
      s,
      rs.filter((r) => r.type === "exam"),
    )}`;
  } else if (tab === "formulas") body = formulaList(s, "", id);
  else if (tab === "labs")
    body = labs.length
      ? `<div class="lab-course-grid">${labs.map((v) => `<section class="lab-card">${labRender(v, {}, true)}${act("Abrir laboratorio", "lab", `data-id="${v}"`, "text-btn")}</section>`).join("")}</div>`
      : '<div class="empty-state"><h2>Laboratorio en desarrollo.</h2><p>Esta materia conserva sus lecciones y ejercicios; todavía no tiene una simulación específica.</p></div>';

  return `<a href="#subjects" class="text-link back-link">${icon("back")} Materias</a>
  <header class="course-heading course-heading-v10" style="--area-accent:${esc(schema.area.accent)};--area-soft:${esc(schema.area.soft)}">
    <div class="course-heading-top">
      <span class="area-badge">${esc(schema.area.label)}${careerApp ? ` · Clave en ${esc(career.short)}` : ""}</span>
      <a class="text-link" href="${esc(c.programUrl || c.sourceUrl)}" target="_blank" rel="noopener">Programa oficial ${icon("arrow")}</a>
    </div>
    <h1>${esc(c.title)}</h1>
    <p>${ls.length} lecciones · ${count} retos originales · ${cp.completedLessons} completadas (${Math.round(cp.ratio * 100)}%)</p>
    ${careerApp ? `<div class="career-context-chip">${icon("spark")} <span><strong>${esc(careerApp.title)}:</strong> ${esc(careerApp.context)}</span></div>` : ""}
    <div class="progress-track course-track" role="progressbar" aria-label="Avance en ${esc(c.title)}" aria-valuenow="${Math.round(cp.ratio * 100)}" aria-valuemin="0" aria-valuemax="100">
      <i style="width:${(cp.ratio * 100).toFixed(1)}%"></i>
    </div>
    <div class="hero-cta-row" style="margin-top:16px">
      <button type="button" class="btn secondary" data-action="diagnostic" data-id="${esc(id)}">${icon("spark")} Diagnóstico conceptual</button>
      ${series.length ? `<a class="btn secondary" href="#course/${esc(id)}/series">Ver ${series.length} ${series.length === 1 ? "serie" : "series"} ${icon("arrow")}</a>` : ""}
    </div>
  </header>
  <nav class="course-tabs" aria-label="Secciones de la materia">${tabs.map(([key, name]) => `<a href="#course/${id}/${key}" ${key === tab ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</nav>
  ${body}
  <details class="coverage-panel"><summary>Cobertura y correspondencia académica</summary><p>${esc(schema.coverageNote)} ${isCDI ? "La numeración 2.1–2.4 organiza editorialmente los cuatro apartados del Tema 2 del programa adjunto de Cálculo Diferencial e Integral. No se usa como numeración del programa de Cálculo y Geometría Analítica." : ""}</p>${c.topics?.length ? `<ol>${c.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}</details>`;
}
