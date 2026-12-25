import {
  catalog,
  lessons,
  questions,
  courseLessons,
} from "./content.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "./rendering.js?v=14.0.0";
import { icon, badge } from "./visuals.js?v=14.0.0";
import { rank, today } from "./progress.js?v=14.0.0";
import { wingField } from "./experience.js?v=14.0.0";
export const groups = {
  matematicas: ["01", "Matemáticas", "Del lenguaje a las ideas."],
  aplicadas: ["02", "Ciencias aplicadas", "Modelos que resuelven."],
  fisica: ["03", "Física", "Preguntarle al universo."],
  quimica: ["04", "Química y biología", "La materia y la vida."],
};
export const resourceTypes = {
  program: "Programa",
  series: "Serie de ejercicios",
  exam: "Examen pasado",
  formulario: "Formulario",
  book: "Libro / apuntes",
  video: "Video",
  other: "Material de apoyo",
};
export const currentCourse = (s) =>
  catalog.courses.find((c) => c.id === s.workspace.subject) ||
  catalog.courses.find((c) => c.id === "calculo-diferencial-integral") ||
  catalog.courses[0];
export const courseBy = (id) => catalog.courses.find((c) => c.id === id);
export const courseResources = (id) =>
  catalog.resources.filter((r) => r.courseIds.includes(id));
export const normalize = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const link = (url, label, cls = "") =>
  /^https?:\/\//.test(url || "")
    ? `<a href="${esc(url)}" target="_blank" rel="noopener" class="${cls}">${label}${icon("arrow")}</a>`
    : "";
const next = (s, c) =>
  courseLessons(c.id).find((l) => !s.lessons[l.id]) ||
  courseLessons(c.id)[0] ||
  lessons[0];
const unitDone = (s, l) =>
  l.questions.filter((q) => s.questions[q.id]?.earned).length;
export function atlas() {
  return `<div class="knowledge-atlas" aria-hidden="true"><svg viewBox="0 0 600 510"><defs><pattern id="atlasgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-opacity=".07"/></pattern></defs><rect width="600" height="510" fill="url(#atlasgrid)"/><g class="atlas-orbit"><ellipse cx="300" cy="255" rx="220" ry="154"/><ellipse cx="300" cy="255" rx="220" ry="154" transform="rotate(60 300 255)"/><ellipse cx="300" cy="255" rx="220" ry="154" transform="rotate(120 300 255)"/></g><path class="atlas-trace" d="M75 370Q165 370 220 250T520 130"/><g class="atlas-node"><circle cx="80" cy="255" r="6"/><circle cx="410" cy="65" r="6"/><circle cx="410" cy="445" r="6"/><circle cx="150" cy="124" r="4"/></g><image href="./assets/quetzal-mark.png" x="188" y="170" width="224" height="160"/></svg><span class="atlas-label atlas-a">01 / LENGUAJE</span><span class="atlas-label atlas-b">02 / MODELOS</span><span class="atlas-label atlas-c">03 / NATURALEZA</span><div class="atlas-bottom">Ciencias básicas <span>Una misma curiosidad.</span></div></div>`;
}
export function homePage(s, session) {
  const c = currentCourse(s),
    l = next(s, c),
    r = rank(s.xp),
    daily = s.days[today()]?.solved || 0;
  return `<section class="portal-hero"><div class="portal-hero-copy"><span class="eyebrow">Quetzal AAFI / Ciencias básicas</span><h1>Entender.<br><em>Para crear.</em></h1><p>Tu lugar para aprender ingeniería.<br>Una pregunta, una idea, un descubrimiento.</p><div class="hero-actions"><a href="#course/${c.id}/learn" class="btn primary">${s.xp ? "Continuar aprendiendo" : "Explorar mi primera materia"} ${icon("arrow")}</a><a href="#library" class="text-link">Biblioteca DCB</a></div><span class="hero-note">Por estudiantes. Para estudiantes. Siempre gratuita.</span></div>${atlas()}</section><section class="portal-continuation"><div><span class="eyebrow">Tu siguiente paso / ${esc(c.title)}</span><a class="continue-title" href="#${session && !session.finished ? "session" : "lesson/" + l.id}">${session && !session.finished ? "Retomar mi práctica" : esc(l.title)} ${icon("arrow")}</a><span>${session && !session.finished ? `Pregunta ${session.index + 1} de ${session.pool.length}` : `${l.duration} minutos para comprender algo nuevo`}</span></div><a href="#progress" class="continuation-rank">${badge(s.xp, "small")}<span><small>Tu vuelo</small><strong>${r.name}</strong><small>${s.xp} XP · ${r.next ? r.next - s.xp + " al siguiente rango" : "Rango final"}</small><i class="progress-track"><i style="width:${r.ratio * 100}%"></i></i></span></a></section><section class="catalog-section" id="materias"><div class="section-title"><div><span class="eyebrow">Elige tu punto de partida</span><h2>El mapa de tus ideas.</h2></div><span>${catalog.courses.length} asignaturas y variantes</span></div><div class="catalog-toolbar"><label class="search-field">${icon("route")}<input type="search" data-search="courses" placeholder="Busca álgebra, física, química…" aria-label="Buscar asignatura"></label><div class="catalog-filters" role="group" aria-label="Área académica"><button data-action="filter-courses" data-id="all" aria-pressed="true">Todas</button>${Object.entries(
    groups,
  )
    .map(
      ([id, [n, t]]) =>
        `<button data-action="filter-courses" data-id="${id}" aria-pressed="false">${t}</button>`,
    )
    .join(
      "",
    )}</div></div><div id="course-results">${courseList(s)}</div><p class="scope-note">Rutas interactivas de fundamentos seleccionados. Los programas y materiales oficiales se consultan en sus fuentes; la cobertura de esta edición se muestra en cada materia.</p></section><section class="daily-strip"><span class="daily-big">${Math.min(3, daily)}<small>/3</small></span><div><span class="eyebrow">El hábito hace la diferencia</span><h2>Tres ideas cada día.</h2><p>Recupera lo aprendido. Prueba algo nuevo. Gana +30 XP al resolver tres retos distintos.</p></div><button class="btn secondary" data-action="daily">${daily >= 3 ? "Seguir practicando" : "Mi desafío de hoy"} ${icon("arrow")}</button></section><section class="tool-links"><a href="#labs"><span>01 / EXPLORAR</span><h3>El laboratorio.</h3><p>Modifica un modelo y observa lo que cambia.</p>${icon("arrow")}</a><a href="#formulas"><span>02 / CONSULTAR</span><h3>Las relaciones clave.</h3><p>Formularios con condiciones, contexto y ejemplos.</p>${icon("arrow")}</a><a href="#calc"><span>03 / CALCULAR</span><h3>Tu mesa de trabajo.</h3><p>Calculadora científica, memoria e historial.</p>${icon("arrow")}</a></section>`;
}
export function courseList(s, query = "", group = "all") {
  const cs = catalog.courses.filter(
    (c) =>
      (group === "all" || c.group === group) &&
      normalize(c.title).includes(normalize(query)),
  );
  return (
    Object.entries(groups)
      .map(([g, [n, title, subtitle]]) => {
        const list = cs.filter((c) => c.group === g);
        return list.length
          ? `<section class="area-section"><div class="area-heading"><span>${n}</span><h3>${title}</h3><small>${subtitle}</small></div><div class="subject-list">${list
              .map((c) => {
                const ls = courseLessons(c.id),
                  rs = courseResources(c.id),
                  count = ls.reduce((n, l) => n + l.questions.length, 0),
                  done = ls.reduce((n, l) => n + unitDone(s, l), 0);
                return `<a class="subject-row" href="#course/${c.id}/learn"><span class="subject-symbol">${g === "matematicas" ? "∑" : g === "aplicadas" ? "↗" : g === "fisica" ? "λ" : "◌"}</span><span class="subject-name"><strong>${esc(c.title)}</strong><small>${ls.length} lecciones · ${count} retos originales · ${rs.filter((r) => r.status === "ok").length} fuentes accesibles</small><span class="progress-track mini" aria-hidden="true"><i style="width:${count ? Math.round((100 * done) / count) : 0}%"></i></span></span><span class="subject-progress">${done && count ? Math.round((100 * done) / count) + "%" : "Explorar"}</span>${icon("arrow")}</a>`;
              })
              .join("")}</div></section>`
          : "";
      })
      .join("") ||
    '<div class="empty-state"><h3>No aparece esa materia.</h3><p>Prueba otro nombre o cambia el área.</p></div>'
  );
}
export function unitRows(s, ls, practice = false) {
  return `<div class="unit-list">${ls.map((l, i) => `<article class="unit-row"><span class="unit-index">${String(i + 1).padStart(2, "0")}</span><div><span class="eyebrow">${esc(l.tag)} / ${l.duration} min</span><h2><a href="#lesson/${l.id}">${esc(l.title)}</a></h2><p>${rich(l.intro)}</p><small>${unitDone(s, l)} / ${l.questions.length} retos resueltos</small></div><div class="unit-actions"><button data-action="${practice ? "practice" : "learn"}" data-id="${l.id}" class="btn ${practice ? "primary" : "secondary"}">${practice ? "Practicar" : "Aprender"} ${icon("arrow")}</button>${!practice ? `<button class="text-btn" data-action="practice" data-id="${l.id}">Ir a los retos</button>` : ""}</div></article>`).join("")}</div>`;
}
export function coursePage(s, id, tab = "learn") {
  const c = courseBy(id);
  if (!c) return homePage(s);
  const ls = courseLessons(c.id),
    rs = courseResources(c.id),
    count = ls.reduce((n, l) => n + l.questions.length, 0);
  const tabs = [
    ["learn", "Aprender"],
    ["practice", "Practicar"],
    ["series", "Series"],
    ["exams", "Exámenes"],
    ["formulas", "Formulario"],
  ];
  let content = "";
  if (tab === "learn" || tab === "practice")
    content = `<div class="course-section-heading"><div><span class="eyebrow">${tab === "practice" ? "Recuperación activa" : "Ideas antes que procedimientos"}</span><h2>${tab === "practice" ? "Lo entiendes cuando lo intentas." : "Un concepto abre el siguiente."}</h2></div>${tab === "practice" ? '<button class="btn secondary" data-action="exam-intro">Simulacro original ' + icon("clock") + "</button>" : ""}</div>${unitRows(s, ls, tab === "practice")}<div class="coverage-panel"><strong>Alcance de esta ruta</strong><p>${esc(c.coverageNote || "Fundamentos seleccionados; no sustituye el curso completo ni la bibliografía oficial.")} ${ls.length} unidades y ${count} reactivos originales. Las unidades compartidas aparecen en las materias donde son pertinentes.</p>${c.topics?.length ? `<details><summary>Temas que aparecen en el programa consultado</summary><ol>${c.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></details>` : ""}</div>`;
  else if (tab === "formulas")
    content = `<div class="course-section-heading"><h2>Relaciones con sentido.</h2><button class="text-btn" data-action="print-formulas">Imprimir / PDF ${icon("download")}</button></div>${formulaList(s, "", c.id)}`;
  else {
    const type = tab === "exams" ? "exam" : "series",
      filtered = rs.filter((r) => r.type === type);
    content = `<div class="course-section-heading"><div><span class="eyebrow">Documentos de la fuente oficial</span><h2>${tab === "exams" ? "Aprende de otras evaluaciones." : "Una serie, una sesión a la vez."}</h2></div></div><p class="source-explanation">Abre el documento original y conserva tus notas aquí. Estos PDFs mantienen su autoría y no se redistribuyen en la aplicación. La autocorrección corresponde a los retos originales de la pestaña Practicar.</p>${tab === "exams" ? `<div class="exam-original"><strong>Simulacro interactivo de esta materia</strong><span>Reactivos propios · ${Math.min(10, count)} preguntas · resultados al terminar</span><button class="btn primary" data-action="exam-intro">Comenzar ${icon("arrow")}</button></div>` : ""}${resourceList(s, filtered)}`;
  }
  return `<a class="text-link back-link" href="#home">${icon("back")} Todas las materias</a><header class="course-hero"><div><span class="eyebrow">${esc(groups[c.group]?.[1] || "Ciencias básicas")} / DCB</span><h1>${esc(c.title)}</h1><p>${ls.length} unidades de aprendizaje · ${count} retos originales · ${rs.filter((r) => r.status === "ok").length} fuentes accesibles</p></div><div class="course-source">${link(c.programUrl, "Programa oficial", "btn secondary")}${link(c.sourceUrl, "Página de la DCB", "text-link")}</div></header><nav class="course-tabs" aria-label="Secciones de ${esc(c.title)}">${tabs.map(([id, title]) => `<a href="#course/${c.id}/${id}" ${tab === id ? 'aria-current="page"' : ""}>${title}${id === "series" || id === "exams" ? `<small>${rs.filter((r) => r.type === (id === "exams" ? "exam" : "series")).length}</small>` : ""}</a>`).join("")}</nav>${content}`;
}
export function pathPage(s) {
  const c = currentCourse(s);
  return coursePage(s, c.id, "learn");
}
export function formulaList(s, query = "", subject = "all", onlyStars = false) {
  const ls = (subject === "all" ? lessons : courseLessons(subject)).filter(
    (l) =>
      (!onlyStars || s.workspace.formulaStars.includes(l.id)) &&
      normalize(l.title + " " + l.tag + " " + l.program).includes(
        normalize(query),
      ),
  );
  return `<div class="formula-list">${ls
    .slice(0, 24)
    .map(
      (l) =>
        `<article class="formula-entry"><div class="formula-header"><span class="eyebrow">${esc(l.tag)}</span><button data-action="star-formula" data-id="${l.id}" class="star-button" aria-label="Guardar fórmula: ${esc(l.title)}" aria-pressed="${s.workspace.formulaStars.includes(l.id)}">${icon("award")}</button></div><h2>${esc(l.title)}</h2><div class="formula-display">${math(l.formula, true)}</div><p><strong>Cuándo se usa.</strong> ${rich(l.conditions || "Revisa las hipótesis y el dominio explicados en la lección; la relación no se aplica fuera de ellos.")}</p><details class="formula-example"><summary>Ver un ejemplo breve</summary><p>${rich(l.example)}</p>${math(l.exampleSteps.at(-1)[1], true)}</details><a class="text-link" href="#lesson/${l.id}">Entenderla con un ejemplo ${icon("arrow")}</a></article>`,
    )
    .join(
      "",
    )}</div>${ls.length > 24 ? '<p class="scope-note">Se muestran las primeras 24 relaciones. Elige una materia o afina la búsqueda para ver las demás.</p>' : ""}${!ls.length ? '<div class="empty-state"><h2>No encontramos relaciones.</h2><p>Prueba otra búsqueda o quita el filtro de guardados.</p></div>' : ""}`;
}
const subjectSelect = (value = "all", id = "subject-filter") =>
  `<select id="${id}" aria-label="Filtrar por materia"><option value="all">Todas las materias</option>${catalog.courses.map((c) => `<option value="${c.id}" ${value === c.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>`;
export function formulasPage(s) {
  return `<div class="page-intro"><span class="eyebrow">Tu cuaderno de relaciones</span><h1>Formulario</h1><p>Una fórmula sirve cuando sabes qué dice, qué supone y cuándo usarla.</p></div><div class="library-toolbar"><label class="search-field">${icon("book")}<input type="search" data-search="formulas" placeholder="Busca un concepto…" aria-label="Buscar fórmulas"></label>${subjectSelect(s.workspace.subject, "formula-subject")}<label class="check-filter"><input type="checkbox" id="formula-stars"> Solo guardadas</label><button class="text-btn" data-action="print-formulas">Imprimir / PDF</button></div><div id="formula-results">${formulaList(s, "", s.workspace.subject)}</div>`;
}
let resourceLimit = 60;
export function resetResourceLimit() {
  resourceLimit = 60;
}
export function moreResourceLimit() {
  resourceLimit += 60;
}
export function resourceList(s, rs) {
  return `<div class="resource-list">${rs
    .slice(0, resourceLimit)
    .map(
      (r) =>
        `<article class="resource-row ${s.workspace.resourceChecked.includes(r.id) ? "worked" : ""}"><div class="resource-type">${icon(r.type === "exam" ? "clock" : r.type === "program" ? "route" : "book")}<span>${esc(resourceTypes[r.type] || "Material")}</span></div><div class="resource-copy"><h3>${esc(r.title)}</h3><p>${esc(
          catalog.courses
            .filter((c) => r.courseIds.includes(c.id))
            .map((c) => c.title)
            .slice(0, 2)
            .join(" · "),
        )}${r.year ? " · " + esc(r.year) : ""}</p><small class="resource-status ${r.status === "ok" ? "ok" : ""}">${r.status === "ok" ? "Enlace accesible al revisar" : r.status === "unavailable" ? "La fuente no respondió correctamente" : r.status === "external-source-listed" ? "Referencia externa; consulta disponibilidad" : "Enlace encontrado; acceso no confirmado"} · ${esc((r.checkedAt || catalog.checkedAt || "").slice(0, 10))}${s.workspace.resourceChecked.includes(r.id) ? " · Trabajado" : ""}</small></div><div class="resource-actions"><button data-action="star-resource" data-id="${r.id}" class="star-button" aria-label="Guardar recurso: ${esc(r.title)}" aria-pressed="${s.workspace.resourceStars.includes(r.id)}">${icon("award")}</button>${link(r.url, "Abrir fuente", "text-link")}<button data-action="resource-notes" data-id="${r.id}" class="text-btn">Mis notas ${icon("arrow")}</button></div></article>`,
    )
    .join(
      "",
    )}</div>${rs.length > resourceLimit ? `<div class="resource-pagination"><span>${Math.min(resourceLimit, rs.length)} de ${rs.length} referencias</span><button class="btn secondary" data-action="more-resources">Mostrar 60 más ${icon("arrow")}</button></div>` : ""}${!rs.length ? '<div class="empty-state"><h3>No hay documentos con estos filtros.</h3><p>Consulta la página oficial de la materia; la disponibilidad depende de la fuente.</p></div>' : ""}`;
}
export function filteredResources(
  { subject = "all", query = "", type = "all", stars = false },
  s,
) {
  return catalog.resources.filter(
    (r) =>
      (subject === "all" || r.courseIds.includes(subject)) &&
      (type === "all" || r.type === type) &&
      (!stars || s.workspace.resourceStars.includes(r.id)) &&
      normalize(
        r.title +
          " " +
          r.year +
          " " +
          catalog.courses
            .filter((c) => r.courseIds.includes(c.id))
            .map((c) => c.title)
            .join(" "),
      ).includes(normalize(query)),
  );
}
export function libraryPage(s) {
  return `<div class="page-intro"><span class="eyebrow">Archivo de estudio / DCB</span><h1>Biblioteca de fuentes</h1><p>Programas, series y evaluaciones anteriores, reunidos por materia y enlazados a sus autores.</p></div><div class="library-summary"><span><strong>${catalog.courses.length}</strong> asignaturas y variantes</span><span><strong>${catalog.resources.length}</strong> referencias localizadas</span><span><strong>${catalog.resources.filter((r) => r.status === "ok").length}</strong> enlaces accesibles al revisar</span></div><div class="library-toolbar"><label class="search-field">${icon("book")}<input type="search" data-search="resources" placeholder="Tema, documento o año…" aria-label="Buscar documentos"></label>${subjectSelect(s.workspace.subject, "resource-subject")}<select id="resource-type" aria-label="Tipo de documento"><option value="all">Todos los documentos</option>${Object.entries(
    resourceTypes,
  )
    .map(([id, t]) => `<option value="${id}">${t}</option>`)
    .join(
      "",
    )}</select><label class="check-filter"><input type="checkbox" id="resource-stars"> Solo guardados</label></div><div id="resource-results">${resourceList(s, filteredResources({ subject: s.workspace.subject }, s))}</div><div class="coverage-panel"><strong>Procedencia y permisos</strong><p>La disponibilidad de un enlace no acredita licencia de reproducción ni vigencia curricular. Los documentos institucionales se abren en su fuente; no forman parte del paquete sin conexión. No se ha validado matemáticamente cada examen histórico. El catálogo se revisó el ${esc(String(catalog.checkedAt).slice(0, 10))}.</p>${(
    catalog.sourcePages || []
  )
    .slice(0, 4)
    .map((x) =>
      link(
        typeof x === "string" ? x : x.url,
        typeof x === "string" ? "Fuente DCB" : x.title || "Fuente DCB",
        "text-link",
      ),
    )
    .join("")}</div>`;
}
export function resourceNotes(s, id) {
  const r = catalog.resources.find((r) => r.id === id);
  if (!r) return "<h2>Recurso no encontrado</h2>";
  return `<span class="eyebrow">Mi mesa de estudio / ${esc(resourceTypes[r.type])}</span><h2>${esc(r.title)}</h2><p class="source-explanation">Abre el documento y anota el número del problema, tu procedimiento y lo que necesitas repasar. Estas notas se guardan en este navegador y en tu respaldo.</p>${link(r.url, "Abrir documento original", "btn secondary")}<label class="notes-label" for="resource-note">Mis notas y problemas trabajados</label><textarea id="resource-note" data-resource-note="${id}" maxlength="12000" rows="8" placeholder="Problema 3. Datos, idea, procedimiento, dudas…">${esc(s.workspace.notes[id] || "")}</textarea><label class="check-filter"><input type="checkbox" data-resource-worked="${id}" ${s.workspace.resourceChecked.includes(id) ? "checked" : ""}> Lo trabajé (registro personal, sin XP)</label><p class="muted" id="note-status" role="status">Guardado automático al escribir.</p><button class="btn primary" data-action="close-modal">Volver a mi estudio ${icon("check")}</button>`;
}
