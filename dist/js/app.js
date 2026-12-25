import {
  V14_VERSION,
} from "./schema-v11.js?v=14.0.0";
import { v12LabCatalog, v12LabRender } from "./ui/labs-v12.js?v=14.0.0";
import { v13LabCatalog, v13LabRender } from "./ui/labs-v13.js?v=14.0.0";
import { v14LabCatalog, v14LabRender } from "./ui/labs-v14.js?v=14.0.0";
import { examCenterView, generatorView } from "./ui/exam-center-ui-v14.js?v=14.0.0";
import { whiteboardView } from "./ui/whiteboard-ui-v14.js?v=14.0.0";
import { intelligenceDashboardView } from "./ui/intelligence-dashboard-v14.js?v=14.0.0";
import { q01TutorView } from "./ui/q01-tutor-ui-v14.js?v=14.0.0";
import {
  FI_EXAM_PROBLEMS,
  getFiProblem,
  buildRealExam,
  gradeRealExam,
  parseImportedDocument,
} from "./engines/exam-center-v14.js?v=14.0.0";
import { verifyUnified } from "./engines/math-verifier-v14.js?v=14.0.0";
import { generateProblem } from "./engines/parametric-generator-v14.js?v=14.0.0";
import {
  WHITEBOARD_PRESETS,
  checkWhiteboardStep,
} from "./engines/whiteboard-v14.js?v=14.0.0";
import { runQ01Action } from "./engines/q01-tutor-v14.js?v=14.0.0";
import { probeOllama } from "./core/ai-provider-v14.js?v=14.0.0";
import { fromZeroHubView, examTomorrowView } from "./ui/views-v13.js?v=14.0.0";
import { PREUNIV_MODULES, getPreunivModule } from "./engines/preuniv-v13.js?v=14.0.0";
import { buildExamDiagnosticPool } from "./engines/exam-tomorrow-engine-v13.js?v=14.0.0";
import { analyzeEquation, renderEquationAnatomy } from "./engines/equation-anatomy-v13.js?v=14.0.0";
import { q01Mascot } from "./ui/mascot-q01.js?v=14.0.0";
import {
  commandPaletteModal,
  renderSearchResults,
  misconceptionCard,
  profileGamificationHub,
} from "./ui/views-v12.js?v=14.0.0";
import { diagnoseMistake } from "./engines/misconception-engine.js?v=14.0.0";
import { globalSearch } from "./engines/search-engine.js?v=14.0.0";
import { safeRender, installGlobalErrorHandlers } from "./core/error-boundary.js?v=14.0.0";
import { probeLocalBackend, localApi } from "./core/sync-client.js?v=14.0.0";
import {
  DAILY_GOAL_OPTIONS,
  resolveTheme,
  getDailyStatus,
  buildDiagnosticPool,
  recordDiagnosticResult,
  recommendNextAction,
  completePracticeSession,
  validateSession,
} from "./study-engine-v11.js?v=14.0.0";
import {
  sessionResultView,
  themeSwitcher,
  onboardingModal,
} from "./components-v11.js?v=14.0.0";
import {
  academicPlans,
  getCareerBySlug,
  getPlanById,
  getPlansForCareer,
} from "./plans-data.js?v=14.0.0";
import {
  reviewVariantV11,
  allVariedReviewIds,
} from "./review-v11.js?v=14.0.0";
import { discovery, discoveryCatalog } from "./discoveries-v9.js?v=14.0.0";
import {
  homeV9,
  subjectsV9,
  practiceV9,
  toolsV9,
  courseV9,
} from "./product-v9.js?v=14.0.0";
import {
  lessonV9,
  teacherResponse,
  learningState,
} from "./learning-v9.js?v=14.0.0";
import {
  seriesCatalog,
  seriesView,
  seriesChooser,
  getSeries,
  newSeriesProgress,
  seriesQuestionId,
} from "./series-v9.js?v=14.0.0";
import {
  currentCourse,
  courseBy,
  formulasPage,
  formulaList,
  libraryPage,
  resourceList,
  filteredResources,
  courseList,
  resourceNotes,
  resetResourceLimit,
  moreResourceLimit,
} from "./portal.js?v=14.0.0";
import { simulation, labCatalog } from "./simulations.js?v=14.0.0";
import { wingField, rankExhibit, ceremony } from "./experience.js?v=14.0.0";
import {
  math,
  rich,
  escapeHTML,
  unitTex,
  keyLabel,
} from "./rendering.js?v=14.0.0";
import {
  catalog,
  lessons,
  questions,
  allSeriesProblems,
  findLesson,
  findQuestion,
  courseLessons,
} from "./content.js?v=14.0.0";
import { parse, evaluate, verify, tex, format } from "./math.js?v=14.0.0";
import {
  initial,
  load,
  save,
  rank,
  threshold,
  divisions,
  roman,
  record,
  today,
  streak,
  validateProgress,
  workspaceDefaults,
} from "./progress.js?v=14.0.0";
import { icon, badge, visualization } from "./visuals.js?v=14.0.0";
let state = load(),
  session = null,
  page = "",
  selectedLab = "derivative",
  viz = {},
  keyboard = false,
  keyTab = "basic",
  cursor = 0,
  calcExpr = "",
  calcResult = "0",
  calcAngle = "RAD",
  calcAns = 0,
  installPrompt = null,
  galleryIndex = null,
  homePoint = 1,
  viewKey = "",
  modalOrigin = null;
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const button = (label, action, cls = "", extra = "") =>
  `<button class="btn ${cls}" data-action="${action}" ${extra}>${label}</button>`;
const navItems = [
  ["home", "home", "Inicio"],
  ["subjects", "book", "Materias"],
  ["practice", "route", "Practicar"],
  ["tools", "calc", "Herramientas"],
  ["profile", "user", "Perfil"],
];
let subjectView = "plan",
  planFilter = "all",
  dagNodeId = null,
  courseFilter = "all",
  onboardingChecked = false,
  backendStatus = { available: false, mode: "local-only" },
  searchTimer = null,
  simTimer = null,
  preunivFeedback = {},
  ecCtx = {
    mode: "catalog",
    problemId: FI_EXAM_PROBLEMS[0].id,
    filters: { subjectId: "all", docType: "exams-all", year: "all", query: "" },
    guidedFeedback: {},
    realExam: null,
    realExamGrade: null,
    importedDoc: null,
    importDraft: "",
  },
  genCtx = {
    familyId: "alg-quadratic",
    seed: 1,
    inputValue: "",
    feedback: null,
    hintLevel: 0,
  },
  wbCtx = {
    presetId: WHITEBOARD_PRESETS[0].id,
    visibleSteps: 2,
    repMode: "symbolic",
    prevExpr: "2*(x+3)-4",
    nextExpr: "2*x+2",
    stepCheck: null,
  },
  tutorCtx = {
    courseId: null,
    lessonId: "idea",
    input: "",
    response: null,
    ollamaProbe: null,
  },
  intelCourseId = null;
function persistSession() {
  try {
    if (session)
      localStorage.setItem("quetzal-practice-v1", JSON.stringify(session));
    else localStorage.removeItem("quetzal-practice-v1");
  } catch {}
}
try {
  const saved = JSON.parse(localStorage.getItem("quetzal-practice-v1"));
  if (validateSession(saved)) {
    session = {
      attempts: 0,
      wrongTotal: 0,
      wrongIds: [],
      firstTryCorrect: 0,
      lessonBonusAwarded: false,
      finished: false,
      ...saved,
    };
  }
} catch {}
function applyMotionPreference() {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.motion = state.workspace?.reducedMotion
      ? "reduce"
      : "auto";
  }
}
const colorSchemeMedia =
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
function applyThemePreference() {
  if (typeof document === "undefined") return;
  const pref = state.workspace?.theme || "light";
  const resolved = resolveTheme(pref, Boolean(colorSchemeMedia?.matches));
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themePref = pref;
  document.documentElement.style.colorScheme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta)
    meta.setAttribute("content", resolved === "dark" ? "#0D1720" : "#007A76");
}
colorSchemeMedia?.addEventListener?.("change", () => {
  if ((state.workspace?.theme || "light") === "system") {
    applyThemePreference();
    render();
  }
});
applyMotionPreference();
applyThemePreference();
const vizRender = (type, v = {}, compact = false) =>
  v14LabCatalog.some((l) => l[0] === type)
    ? v14LabRender(type, v, { compact })
    : v13LabCatalog.some((l) => l[0] === type)
      ? v13LabRender(type, v, { compact })
      : v12LabCatalog.some((l) => l[0] === type)
        ? v12LabRender(type, v)
        : discoveryCatalog.some((l) => l[0] === type)
          ? discovery(type, v)
          : labCatalog.some((l) => l[0] === type)
            ? simulation(type, v)
            : visualization(type, v, compact);
function persist() {
  if (!save(state))
    toast(
      "No se pudo guardar el avance. Exporta un respaldo desde Mi progreso.",
    );
}
function toast(t) {
  $("#toast").textContent = t;
  $("#toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").classList.remove("show"), 3800);
}
let mathTargets = new Set(),
  mathRunning = null;
function typeset(nodes = [$("#main")]) {
  nodes.filter(Boolean).forEach((n) => mathTargets.add(n));
  if (mathRunning) return mathRunning;
  mathRunning = (async () => {
    await window.MathJax?.startup?.promise;
    while (mathTargets.size) {
      const live = [...mathTargets].filter((n) => n.isConnected);
      mathTargets.clear();
      if (live.length && window.MathJax?.typesetPromise)
        await window.MathJax.typesetPromise(live);
    }
  })()
    .catch((e) => console.warn("Render matemático:", e.message))
    .finally(() => {
      mathRunning = null;
      if (mathTargets.size) typeset([]);
    });
  return mathRunning;
}

for (const [id, p] of Object.entries(state.series || {})) {
  const item = getSeries(id);
  if (!item || p.step >= item.steps.length) delete state.series[id];
}
if (state.exam && state.exam.pool.some((id) => !findQuestion(id)))
  state.exam = null;
const solved = () =>
  questions.filter((q) => state.questions[q.id]?.earned).length;
const mastery = (id) => {
  const qs = findLesson(id).questions;
  return Math.round(
    (100 * qs.filter((q) => (state.questions[q.id]?.level || 0) >= 2).length) /
      qs.length,
  );
};
const nextLesson = () =>
  courseLessons(currentCourse(state).id).find((l) => !state.lessons[l.id]) ||
  courseLessons(currentCourse(state).id)[0] ||
  lessons[0];
function navigate(p) {
  keyboard = false;
  if (location.hash.slice(1) === p) render();
  else location.hash = p;
  window.scrollTo({ top: 0, behavior: "instant" });
}
function studyReturn() {
  const p = state.workspace.returnTo;
  if (
    (p === "session" && session && !session.finished) ||
    (p === "exam" && state.exam) ||
    (p?.startsWith("series/") && getSeries(p.split("/")[1])) ||
    (p?.startsWith("lesson/") && findLesson(p.split("/")[1]))
  )
    return p;
  const item = Object.entries(state.series || {}).find(
    ([id, p]) => !p.finished && p.mode !== "solution",
  );
  return item
    ? "series/" + item[0]
    : session && !session.finished
      ? "session"
      : null;
}
function shell(content) {
  const r = rank(state.xp),
    active =
      page.startsWith("lesson") || page.startsWith("course/") || page === "path"
        ? "subjects"
        : page.startsWith("series") ||
            ["session", "exam", "exam-result"].includes(page)
          ? "practice"
          : ["formulas", "calc", "labs", "library"].includes(page)
            ? "tools"
            : page;
  const resumed =
    ["calc", "formulas", "labs", "library", "tools"].includes(page) &&
    studyReturn();
  const daily = getDailyStatus(state);
  const daysStreak = streak(state.days);
  const themePref = state.workspace?.theme || "light";
  const resolvedTheme = resolveTheme(themePref, Boolean(colorSchemeMedia?.matches));
  return `<div class="app-shell-v10"><aside class="sidebar-v10" aria-label="Navegación de estudio"><a class="sidebar-brand" href="#home" aria-label="Quetzal Academy, inicio"><img src="./assets/quetzal-mark.png" alt="Quetzal AAFI"><span><strong>Quetzal</strong><small>Academy · V14</small></span></a><button type="button" class="sidebar-search-btn" data-action="open-search" aria-label="Búsqueda global (Ctrl+K)">${icon("search")}<span>Buscar…</span><kbd>Ctrl+K</kbd></button><nav class="sidebar-nav" aria-label="Navegación principal de escritorio">${navItems.map(([id, ic, n]) => `<a class="nav-link ${active === id ? "active" : ""}" href="#${id}" ${active === id ? 'aria-current="page"' : ""}>${icon(ic)}<span>${n}</span></a>`).join("")}</nav><div class="sidebar-theme-box">${themeSwitcher(themePref)}</div><a class="sidebar-status" href="#profile" aria-label="Rango ${r.name}, ${state.xp} XP, meta ${daily.solved} de ${daily.goal}"><div class="sidebar-rank">${badge(state.xp, "tiny")}<span><strong>${r.name}</strong><small>${state.xp.toLocaleString("es-MX")} XP</small></span></div><div class="progress-track" aria-hidden="true"><i style="width:${(r.ratio * 100).toFixed(1)}%"></i></div><div class="sidebar-mini-metrics"><span>${icon("flame")} ${daysStreak} ${daysStreak === 1 ? "día" : "días"}</span><span>${icon("check")} Hoy ${daily.solved}/${daily.goal}</span></div></a></aside><div class="app-main"><header class="topbar"><a class="brand" href="#home" aria-label="Quetzal Academy, inicio"><img src="./assets/quetzal-mark.png" alt="Quetzal AAFI"><span>Quetzal <span class="brand-sub">Academy</span></span></a><nav class="desktop-nav" aria-label="Navegación principal">${navItems.map(([id, ic, n]) => `<a class="nav-link ${active === id ? "active" : ""}" href="#${id}" ${active === id ? 'aria-current="page"' : ""}>${icon(ic)}<span>${n}</span></a>`).join("")}</nav><div class="topbar-right"><button type="button" class="search-icon-btn" data-action="open-search" aria-label="Buscar tema">${icon("search")}</button>${themeSwitcher(resolvedTheme, true)}<a class="rank-chip" href="#profile" aria-label="${r.name}, ${state.xp} XP">${badge(state.xp, "tiny")}<span>${r.name}<small>${state.xp} XP</small></span></a></div></header><main id="main" tabindex="-1">${resumed ? `<a class="return-study" href="#${resumed}">${icon("back")} Volver a mi ${resumed === "session" ? "práctica" : resumed === "exam" ? "simulacro" : resumed.startsWith("lesson/") ? "lección" : "serie en curso"} <span>Avance guardado</span></a>` : ""}${content}<footer><div class="footer-brand"><img src="./assets/quetzal-mark.png" alt=""><strong>Quetzal AAFI</strong><span>Ingeniería que se comparte.</span></div><p>Iniciativa estudiantil de la Facultad de Ingeniería, UNAM.<br>Proyecto independiente, sin aval institucional.</p><button data-action="about" class="text-btn">Acerca de Quetzal Academy ${icon("arrow")}</button></footer></main></div></div><nav class="bottom-nav" aria-label="Navegación móvil">${navItems.map(([id, ic, n]) => `<a href="#${id}" class="${active === id ? "active" : ""}" ${active === id ? 'aria-current="page"' : ""}>${icon(ic)}<span>${n}</span></a>`).join("")}</nav>`;
}
function home() {
  const entry = Object.entries(state.series || {}).find(
    ([id, p]) => !p.finished && p.mode !== "solution",
  );
  return homeV9(state, session, entry ? { ...entry[1], id: entry[0] } : null);
}
function path() {
  return courseV9(state, currentCourse(state).id, "learn", vizRender);
}
function lesson(id) {
  const l = findLesson(id);
  return l ? lessonV9(l, state, vizRender) : subjectsV9(state, subjectView, planFilter);
}
function currentSeries() {
  return page.startsWith("series/") ? getSeries(page.split("/")[1]) : null;
}
function currentSeriesProgress() {
  return state.series?.[currentSeries()?.id];
}
function seriesCheck() {
  const p = currentSeries(),
    pr = currentSeriesProgress();
  if (!p || !pr || pr.feedback?.ok) return;
  if (!pr.value.trim()) {
    toast("Elige o escribe tu respuesta.");
    return;
  }
  const q = findQuestion(seriesQuestionId(p, pr.step)),
    res = verify(q, pr.value),
    before = rank(state.xp).index;
  pr.feedback = res;
  const gained = record(state, q.id, {
    correct: res.ok,
    hinted:
      pr.hinted || pr.wrong > 0 || pr.viewedSolution || pr.mode === "zero",
  });
  if (res.ok) {
    pr.lastXP = gained;
    pr.xp += gained;
    pr.solved = [...new Set([...pr.solved, pr.step])];
    pr.values[pr.step] = pr.value;
    keyboard = false;
  } else pr.wrong++;
  persist();
  render();
  if (rank(state.xp).index > before) promotion();
  $("#feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const KEYS = {
  basic: [
    "7",
    "8",
    "9",
    "/",
    "(",
    "4",
    "5",
    "6",
    "*",
    ")",
    "1",
    "2",
    "3",
    "-",
    "x",
    "0",
    ".",
    "^",
    "+",
    "⌫",
  ],
  functions: [
    "sin(",
    "cos(",
    "tan(",
    "sqrt(",
    "pi",
    "asin(",
    "acos(",
    "atan(",
    "ln(",
    "log(",
    "exp(",
    "abs(",
    "e",
    "!",
    "%",
  ],
  algebra: [
    "x",
    "y",
    "h",
    "t",
    "^2",
    "^3",
    "(",
    ")",
    "/",
    "*",
    "+",
    "-",
    ".",
    "0",
    "⌫",
  ],
};
function field(id, value, label, locked = false) {
  return `<div class="math-field"><div class="field-label"><label for="${id}">${rich(label)}</label><span>Usa el teclado matemático o escribe directamente.</span></div><input id="${id}" class="math-input" type="text" ${locked ? 'readonly aria-readonly="true"' : ""} autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${keyboard ? "none" : "text"}" value="${esc(value)}" placeholder="Escribe tu respuesta" aria-describedby="${id}-preview"><div id="${id}-preview" class="answer-preview" aria-live="polite">${value ? math(tex(value)) : "Tu expresión aparecerá aquí"}</div><div class="field-tools">${button(`${icon("keyboard")} Teclado matemático`, "keyboard", "text-btn", 'aria-expanded="' + keyboard + '" ' + (locked ? "disabled" : ""))}${button("Teclado del teléfono", "native", "text-btn", locked ? "disabled" : "")}</div><div id="keyboard"></div></div>`;
}
function renderKeyboard() {
  const box = $("#keyboard");
  if (!box) return;
  box.innerHTML = keyboard
    ? `<div class="math-keyboard"><div class="keyboard-head"><span>Teclado · Quetzal Academy</span>${button("Ocultar ↓", "hide-keyboard", "text-btn")}</div><div class="key-tabs" role="group" aria-label="Categorías del teclado">${[
        ["basic", "Básico"],
        ["functions", "Funciones"],
        ["algebra", "Álgebra"],
      ]
        .map(([id, t]) =>
          button(
            t,
            "keytab",
            keyTab === id ? "selected" : "",
            'data-id="' + id + '"',
          ),
        )
        .join(
          "",
        )}</div><div class="key-grid">${KEYS[keyTab].map((k) => button(keyLabel(k), "key", "", 'data-key="' + esc(k) + '" aria-label="Insertar ' + esc(k) + '"')).join("")}</div></div>`
    : "";
  if (keyboard) typeset([box]);
  const f = $(".math-input");
  if (f) f.inputMode = keyboard ? "none" : "text";
  document
    .querySelectorAll('[data-action="keyboard"]')
    .forEach((b) => b.setAttribute("aria-expanded", keyboard));
}

function numericMarkup(value) {
  const n = Number(String(value).replace(/,/g, ""));
  return Number.isFinite(n) ? math(tex(String(n))) : esc(value);
}
function answerMarkup(q, raw) {
  if (raw === "" || raw === undefined) return "Sin respuesta";
  if (q.type === "choice")
    return q.optionMath
      ? math(q.optionMath[Number(raw)])
      : rich(q.options[Number(raw)] || "Sin respuesta");
  return math(tex(String(raw)));
}

function answerUI(q, value = "", locked = false) {
  if (q.type === "choice")
    return `<div class="choices" role="group" aria-label="Opciones de respuesta">${q.options.map((o, i) => `<button class="choice ${String(value) === String(i) ? "selected" : ""}" data-action="choose" data-value="${i}" aria-pressed="${String(value) === String(i)}" ${locked ? "disabled" : ""}><span class="option-letter">${"ABCD"[i]}</span><span>${q.optionMath ? math(q.optionMath[i]) : rich(o)}</span>${String(value) === String(i) ? icon("check") : ""}</button>`).join("")}</div>`;
  if (q.type === "blocks")
    return `<div class="block-builder"><span class="field-label">Construye tocando los bloques. Puedes repetirlos.</span><div class="block-answer" aria-live="polite">${value ? math(tex(value)) : "Tu expresión comienza aquí"}</div><div class="block-tokens">${q.tokens.map((t) => button(keyLabel(t), "block", "", 'data-key="' + esc(t) + '" aria-label="Bloque ' + esc(t) + '" ' + (locked ? "disabled" : ""))).join("")}</div><div class="field-tools">${button("Deshacer", "undo-block", "text-btn", locked ? "disabled" : "")}${button("Limpiar", "clear-block", "text-btn", locked ? "disabled" : "")}</div></div>`;
  return field(
    "answer",
    value,
    q.type === "expr"
      ? "Tu expresión · polinomio en \\(x\\)"
      : "Tu resultado" + (q.unit ? " · \\(" + unitTex(q.unit) + "\\)" : ""),
    locked,
  );
}
function startSession(id, mode = "practice", pool, courseId = null) {
  const l = findLesson(id) || lessons[0];
  session = {
    lesson: l.id,
    courseId: courseId || state.workspace.subject || null,
    mode,
    pool: pool || l.questions.map((q) => q.id),
    index: 0,
    value: "",
    blocks: [],
    feedback: null,
    hinted: false,
    wrong: 0,
    attempts: 0,
    wrongTotal: 0,
    wrongIds: [],
    firstTryCorrect: 0,
    lessonBonusAwarded: false,
    finished: false,
    confidence: "sure",
    xp: 0,
    correct: 0,
  };
  if (mode === "review")
    session.reviewVersions = Object.fromEntries(
      session.pool
        .filter((qid) => allVariedReviewIds.includes(qid))
        .map((qid) => [qid, state.questions[qid]?.correct || 0]),
    );
  persistSession();
  navigate("session");
}
function sessionView() {
  if (!session) return path();
  if (session.finished)
    return sessionResultView({
      session,
      state,
      recommendation: recommendNextAction(state, null),
    });
  const q = currentQuestion(),
    l = findLesson(q.lesson);
  return `<div class="practice-rail">${button(icon("back"), "route", "text-btn", 'aria-label="Volver a mi ruta"')}<div><span>${session.mode === "guided" ? "Desde cero" : session.mode === "review" ? "Repaso" : session.mode === "challenge" ? "Reto de examen" : session.mode === "transfer" ? "Transferencia" : session.mode === "diagnostic" ? "Diagnóstico" : "Práctica"}</span><strong>${session.index + 1} <small>de ${session.pool.length}</small></strong></div><a href="#profile" class="practice-rank" aria-label="${rank(state.xp).name}, ${state.xp} XP">${badge(state.xp, "tiny")}<span>${rank(state.xp).name}<small>${state.xp} XP</small></span></a></div><div class="session-progress"><i style="width:${(100 * session.index) / session.pool.length}%"></i></div><div class="exercise-layout"><section class="exercise-card"><div class="exercise-heading"><span class="eyebrow">${l.title}</span><span class="difficulty">${q.type === "expr" ? "EXPRESIÓN" : q.type === "blocks" ? "CONSTRUYE" : q.type === "number" ? "CALCULA" : "COMPRENDE"}</span></div><h1>${rich(q.prompt)}</h1><div class="question-formula">${math(q.formula, true)}</div>${q.variant ? '<p class="input-note">Nueva versión de una idea que ya practicaste. Cambiaron los datos.</p>' : ""}${q.type === "expr" ? `<p class="input-note">${rich("Se aceptan polinomios equivalentes sobre \\(\\mathbb{R}\\). Usa \\(x\\) y coeficientes racionales; divide solo entre constantes no nulas.")}</p>` : ""}${answerUI(q, session.value, session.feedback?.ok)}${
    !session.feedback?.ok
      ? `<fieldset class="confidence"><legend>Antes de comprobar, ¿cómo te sientes?</legend>${[
          ["sure", "Lo tengo"],
          ["check", "Tengo dudas"],
          ["guess", "Estoy probando"],
        ]
          .map(
            ([v, t]) =>
              `<label><input type="radio" name="confidence" value="${v}" ${session.confidence === v ? "checked" : ""}>${t}</label>`,
          )
          .join("")}</fieldset>`
      : ""
  }<div id="feedback" role="status" aria-live="polite">${session.feedback ? session.feedback.ok ? `<div class="feedback correct">${q01Mascot({ mood: "correct", size: 42 })}<div><strong>Correcto. Vamos bien.</strong><p>${rich(q.explain)}</p><span class="xp-earned">+${session.lastXP} XP</span></div></div>` : misconceptionCard(diagnoseMistake(q, session.value, session.feedback.error), state, q.lesson) : ""}</div><div class="exercise-actions">${session.feedback?.ok ? button(`Continuar ${icon("arrow")}`, "next", "primary") : button(`Comprobar ${icon("check")}`, "check", "primary")} ${button("Dame una pista", "hint", "secondary", session.feedback?.ok ? "disabled" : "")}<a href="#calc" class="text-link exercise-calc">${icon("calc")} Calculadora</a></div><div id="hint-content">${session.hinted ? `<div class="hint-panel"><strong>Una pista para avanzar</strong><p>${rich(q.hint)}</p>${session.mode === "guided" ? "<small>Usar ayuda también es aprender. Volverás a practicar esta idea.</small>" : ""}</div>` : ""}</div></section></div>`;
}
function labPage() {
  const labs = [
    ...v14LabCatalog,
    ...v13LabCatalog,
    ...v12LabCatalog,
    ["derivative", "De secante a tangente", "Cálculo"],
    ["shadow", "Una sombra que cambia", "Cálculo"],
    ["cone", "El cono de cemento", "Cálculo"],
    ["analysis", "El lenguaje de una curva", "Cálculo"],
    ["optimization", "Diseña el área máxima", "Cálculo"],
    ...labCatalog,
    ...discoveryCatalog,
  ];
  return `<div class="page-intro"><span class="eyebrow">OBSERVA. CAMBIA. DESCUBRE. · ${labs.length} SIMULACIONES</span><h1>Laboratorio científico</h1><p>Haz una predicción, mueve un parámetro en tiempo real y comprueba la ecuación y el fenómeno.</p></div><label class="lab-mobile-label" for="lab-choice">¿Qué quieres explorar?</label><select id="lab-choice" class="lab-mobile">${labs.map(([id, n, area]) => `<option value="${id}" ${id === selectedLab ? "selected" : ""}>${area} · ${n}</option>`).join("")}</select><div class="lab-layout"><div class="lab-selector" role="group" aria-label="Visualizaciones">${labs.map(([id, n, area], i) => `<button data-action="lab" data-id="${id}" class="lab-option ${selectedLab === id ? "active" : ""}" aria-pressed="${selectedLab === id}"><span>${String(i + 1).padStart(2, "0")}</span><strong>${n}<small>${area}</small></strong>${icon("arrow")}</button>`).join("")}</div><section class="lab-main"><div class="lab-heading"><span class="tag">LABORATORIO INTERACTIVO</span><div class="lab-toolbar"><button type="button" class="text-btn" data-action="reset-lab">Restablecer</button><span class="lab-count-badge">${labs.length} labs</span></div></div><h2>${labs.find((l) => l[0] === selectedLab)?.[1] || "Explora"}</h2><div id="lab-visual">${vizRender(selectedLab, viz)}</div><div class="prediction"><span class="eyebrow">PIENSA ANTES DE MOVER</span><p>¿Qué magnitud cambia? ¿Cuál se conserva? Explica tu predicción antes de comprobarla con el control.</p></div></section></div>`;
}

function calculator() {
  return `<div class="page-intro"><span class="eyebrow">TU MESA DE TRABAJO</span><h1>Calculadora científica</h1><p>Cálculo numérico real, sin conexión y sin distracciones.</p></div><div class="calculator-layout"><section class="calculator"><div class="calc-top"><strong>Quetzal Academy <span>CIENTÍFICA</span></strong><div>${button("RAD", "angle", calcAngle === "RAD" ? "selected" : "", 'data-id="RAD"')}${button("DEG", "angle", calcAngle === "DEG" ? "selected" : "", 'data-id="DEG"')}</div></div>${field("calc-input", calcExpr, "Expresión")}<div class="calc-result" aria-live="polite">${numericMarkup(calcResult)}</div><div class="calc-memory"><span>${math("M=" + tex(String(state.memory || 0)))}</span>${["MC", "MR", "M+", "MS"].map((k) => button(k, "memory", "text-btn", 'data-key="' + k + '"')).join("")}</div><div class="scientific-keys">${["sin(", "cos(", "tan(", "asin(", "acos(", "atan(", "sqrt(", "^", "log(", "ln(", "pi", "e", "!", "exp(", "ans"].map((k) => button(keyLabel(k), "calc-key", "", 'data-key="' + k + '" aria-label="Insertar ' + esc(k) + '"')).join("")}</div><div class="calc-keypad">${["AC", "(", ")", "⌫", "7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "%", "+"].map((k) => button(keyLabel(k), "calc-key", /[+*/-]/.test(k) ? "operator" : "", 'data-key="' + k + '" aria-label="' + (k === "AC" ? "Limpiar expresión" : k === "⌫" ? "Borrar carácter" : "Insertar " + esc(k)) + '"')).join("")}${button(math("="), "calculate", "equals", 'aria-label="Calcular resultado"')}</div><p class="calc-note">Trigonometría en ${calcAngle === "RAD" ? "radianes" : "grados"}. ${math("10^{-3}")} está disponible mediante notación científica.</p></section><aside class="history-panel"><div class="section-title"><h2>Tu historial</h2><span>${state.history.length} cálculos</span></div><p class="muted">Toca un resultado para reutilizarlo.</p>${
    state.history.length
      ? state.history
          .slice()
          .reverse()
          .slice(0, 20)
          .map(
            (h) =>
              `<button data-action="reuse" data-value="${esc(h.value)}" class="history-entry">${math(tex(h.expr))}<strong>${math(tex(String(Number(h.value.toPrecision(11)))))}</strong><small>${h.angle} ${icon("arrow")}</small></button>`,
          )
          .join("")
      : `<div class="empty-state">${icon("calc")}<h3>Espacio para tus ideas.</h3><p>Tu siguiente cálculo aparecerá aquí.</p></div>`
  }</aside></div>`;
}
function review() {
  const now = Date.now();
  const pool = questions
    .filter(
      (q) =>
        state.questions[q.id]?.needsReview || state.questions[q.id]?.due <= now,
    )
    .sort(
      (a, b) =>
        (state.questions[a.id]?.due || 0) - (state.questions[b.id]?.due || 0),
    )
    .map((q) => q.id);
  if (pool.length) {
    startSession(findQuestion(pool[0]).lesson, "review", pool);
    return;
  }
  openModal(
    `<span class="eyebrow">DALE ESPACIO A LO APRENDIDO</span><h2>Aún no hay repasos pendientes.</h2><p>Los errores entrarán aquí al momento. Las respuestas correctas volverán después de 1, 3, 7 y 14 días, según tu avance.</p>${button("Practicar ahora", "practice", "primary", 'data-id="' + nextLesson().id + '"')}`,
  );
}
function progressPage() {
  const r = rank(state.xp),
    dailyStatus = getDailyStatus(state),
    daily = dailyStatus.solved,
    mastered = questions.filter(
      (q) => (state.questions[q.id]?.level || 0) >= 2,
    ).length,
    ach = [
      ["Primer despegue", "Resuelve tu primer reto.", solved() > 0, "spark"],
      [
        "Constancia",
        "Estudia en 3 días consecutivos.",
        streak(state.days) >= 3,
        "flame",
      ],
      [
        "Mente curiosa",
        "Completa 5 experiencias.",
        Object.keys(state.lessons).length >= 5,
        "book",
      ],
      [
        "Bajo presión",
        "Logra 80% en un simulacro.",
        state.exams.some((e) => e.score / e.total >= 0.8),
        "clock",
      ],
    ];
  return `<div class="page-intro"><span class="eyebrow">Tu perfil / Quetzal Academy V14</span><h1>Tu esfuerzo toma forma.</h1><p>Tu rango reconoce el esfuerzo. Tu dominio refleja lo que puedes recordar, comprender y aplicar.</p></div><section class="profile-rank">${badge(state.xp, "hero-badge")}<div><span class="eyebrow">DIVISIÓN ACTUAL</span><h2>${r.name}</h2><p>${state.xp} XP acumulados</p><div class="progress-track"><i style="width:${r.ratio * 100}%"></i></div><p class="muted">${r.next ? `Próxima recompensa: emblema ${divisions[Math.floor((r.index + 1) / 5)]} ${roman[(r.index + 1) % 5]} a ${r.next} XP.` : "Emblema legendario alcanzado."}</p></div></section><div class="stats-grid">${[
    [solved(), "Retos resueltos"],
    [mastered, "Retos reafirmados"],
    [streak(state.days), "Días de racha"],
    [state.exams.length, "Simulacros"],
  ]
    .map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`)
    .join(
      "",
    )}</div>${profileGamificationHub(state, backendStatus)}<section class="prefs-panel" aria-label="Preferencias de estudio"><h2>Preferencias de estudio</h2><div class="pref-row"><div><strong>Apariencia visual</strong><small>Modo claro por defecto, oscuro de grafito o sincronizado con tu dispositivo.</small></div>${themeSwitcher(state.workspace.theme || "light")}</div><div class="pref-row"><div><strong>Carrera y plan activo</strong><small>${getCareerBySlug(state.workspace.career || getPlanById(state.workspace.plan)?.careerSlug || "")?.name || "Sin carrera seleccionada"} · Semestre ${state.workspace.semester || 1}</small></div><button type="button" class="btn secondary" data-action="open-onboarding">Configurar carrera y meta</button></div><div class="pref-row"><div><strong>Objetivo diario</strong><small>Elige cuántos retos distintos quieres completar cada día.</small></div><div class="goal-switcher" role="group" aria-label="Objetivo diario">${DAILY_GOAL_OPTIONS.map((opt) => `<button type="button" class="goal-pill" data-action="set-daily-goal" data-id="${opt}" aria-pressed="${dailyStatus.goal === opt}">${opt} retos</button>`).join("")}</div></div><div class="pref-row"><div><strong>Reducir animaciones</strong><small>Desactiva transiciones y efectos de celebración en esta sesión y las siguientes.</small></div><button type="button" class="btn secondary" data-action="toggle-motion" aria-pressed="${Boolean(state.workspace.reducedMotion)}">${state.workspace.reducedMotion ? "Activado" : "Desactivado"}</button></div></section><div class="section-title"><h2>25 formas de ir más lejos.</h2><span class="section-note">Explora cada división</span></div>${rankExhibit(galleryIndex ?? r.index, state.xp)}<details class="collection-index"><summary>Ver la colección completa <span>25 emblemas</span></summary><div class="ranks-grid">${divisions.map((d, t) => `<section class="division"><h3>${d}</h3><div>${roman.map((s, k) => `<button class="rank-item ${t * 5 + k <= r.index ? "unlocked" : ""}" data-action="rank-detail" data-id="${t * 5 + k}" aria-label="${d} ${s}, ${threshold(t * 5 + k)} XP">${badge(t * 5 + k, "normal", true)}<span>${s}</span></button>`).join("")}</div></section>`).join("")}</div></details><div class="section-title"><h2>Pequeñas grandes victorias.</h2></div><div class="achievements">${ach.map(([t, d, done, ic]) => `<article class="achievement ${done ? "earned" : ""}">${icon(ic)}<h3>${t}</h3><p>${d}</p><span>${done ? "Conseguido" : "Por descubrir"}</span></article>`).join("")}</div><section class="data-panel"><div><h2>Tu aprendizaje te pertenece.</h2><p>El avance se guarda en este navegador, en este dispositivo. Exporta un respaldo para conservarlo. Sin cuentas, anuncios ni datos enviados a servidores.</p><p class="muted">Hoy: ${Math.min(daily, dailyStatus.goal)} de ${dailyStatus.goal} retos para el desafío diario.</p></div><div>${button(`${icon("download")} Exportar progreso`, "export", "secondary")}${button("Importar respaldo", "import", "secondary")}<input id="import-file" type="file" accept="application/json" hidden>${button("Instalar aplicación", "install", "text-btn")}</div></section>`;
}
function examIntro() {
  if (state.exam) {
    navigate("exam");
    return;
  }
  const c = currentCourse(state),
    count = Math.min(
      10,
      courseLessons(c.id).reduce((n, l) => n + l.questions.length, 0),
    );
  openModal(
    `<span class="eyebrow">SIMULACRO ORIGINAL / ${esc(c.title)}</span><h2>Pon tus ideas<br>a prueba.</h2><div class="exam-rules"><p>${icon("clock")} ${Math.ceil(count * 1.5)} minutos · ${count} preguntas intercaladas</p><p>${icon("shield")} Sin pistas ni respuestas durante el intento</p><p>${icon("refresh")} El tiempo continúa si sales o recargas</p></div><p>Reactivos originales de esta ruta; no reproducen un examen institucional. Tus respuestas se guardan y se revisan al entregar.</p>${button("Comenzar simulacro", "begin-exam", "primary")}`,
  );
}
function beginExam() {
  const ls = courseLessons(currentCourse(state).id),
    pool = [];
  let round = 0;
  while (
    pool.length <
    Math.min(
      10,
      ls.reduce((n, l) => n + l.questions.length, 0),
    )
  ) {
    for (let i = 0; i < ls.length && pool.length < 10; i++) {
      const l = ls[(i + state.exams.length) % ls.length];
      if (round < l.questions.length)
        pool.push(
          l.questions[(round + state.exams.length) % l.questions.length].id,
        );
    }
    round++;
  }
  state.exam = {
    pool,
    answers: {},
    blocks: {},
    index: 0,
    subject: currentCourse(state).id,
    end: Date.now() + Math.ceil(pool.length * 1.5) * 60000,
  };
  persist();
  closeModal();
  navigate("exam");
}

function timerText() {
  const sec = Math.max(
    0,
    Math.ceil(((state.exam?.end || Date.now()) - Date.now()) / 1000),
  );
  return `${Math.floor(sec / 60)
    .toString()
    .padStart(2, "0")}:${(sec % 60).toString().padStart(2, "0")}`;
}
function examView() {
  if (!state.exam)
    return `<div class="empty-state"><h1>Tu próximo reto te espera.</h1>${button("Preparar simulacro", "exam-intro", "primary")}</div>`;
  const e = state.exam,
    q = findQuestion(e.pool[e.index]);
  return `<div class="practice-rail exam-rail">${button(icon("back"), "route", "text-btn", 'aria-label="Salir a mi ruta; el reloj continúa"')}<div><span>Simulacro · ${e.index + 1} de ${e.pool.length}</span><strong class="exam-timer">${icon("clock")} <b id="timer">${timerText()}</b></strong></div><a href="#profile" class="practice-rank" aria-label="${rank(state.xp).name}, ${state.xp} XP">${badge(state.xp, "tiny")}<span>${rank(state.xp).name}<small>${state.xp} XP</small></span></a></div><div class="exam-dots">${e.pool.map((id, i) => `<button data-action="exam-jump" data-id="${i}" class="${e.index === i ? "active" : ""} ${e.answers[id] ? "answered" : ""}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`).join("")}</div><section class="exercise-card exam-question"><span class="eyebrow">${findLesson(q.lesson).title}</span><h1>${rich(q.prompt)}</h1><div class="question-formula">${math(q.formula, true)}</div>${q.type === "expr" ? '<p class="input-note">Escribe un polinomio equivalente, conservando el dominio real.</p>' : ""}${answerUI(q, e.answers[q.id] || "")}<div class="exercise-actions">${button("Anterior", "exam-prev", "secondary", e.index === 0 ? "disabled" : "")}${e.index < e.pool.length - 1 ? button("Siguiente →", "exam-next", "primary") : button("Entregar simulacro", "finish-exam-prompt", "primary")}</div><p class="muted">Tus respuestas se revisarán al terminar. Puedes cambiar de pregunta.</p></section>`;
}
function finishExam() {
  if (!state.exam) return;
  const e = state.exam;
  let score = 0,
    xp = 0;
  const results = e.pool.map((id) => {
    const q = findQuestion(id),
      raw = e.answers[id] || "",
      ok = verify(q, raw).ok;
    if (ok) score++;
    xp += record(state, id, { correct: ok });
    return { id, raw, ok };
  });
  const result = {
    date: new Date().toISOString(),
    score,
    total: e.pool.length,
    results,
    xp,
  };
  state.exams.push(result);
  state.exams = state.exams.slice(-20);
  state.exam = null;
  persist();
  keyboard = false;
  closeModal();
  navigate("exam-result");
}
function examResult() {
  const e = state.exams.at(-1);
  if (!e) return path();
  return `<section class="exam-result"><span class="eyebrow">SIMULACRO TERMINADO</span><h1>Ahora sabes<br>dónde <em>crecer.</em></h1><div class="score-circle"><strong>${Math.round((100 * e.score) / e.total)}<small>%</small></strong><span>${e.score} de ${e.total} respuestas</span></div><p>+${e.xp} XP · Los errores ya están en tu repaso.</p>${button("Repasar mis errores", "review", "primary")}${button("Volver al inicio", "home", "secondary")}</section><div class="results-list">${e.results
    .map((a, i) => {
      const q = findQuestion(a.id),
        correct = q.type === "choice" ? q.options[Number(q.answer)] : q.answer;
      return `<article class="result-item ${a.ok ? "ok" : ""}"><span>${a.ok ? "✓" : "↺"} ${i + 1}</span><div><h3>${rich(q.prompt)}</h3><p>Tu respuesta: ${answerMarkup(q, a.raw)}</p><p>Respuesta: ${q.type === "choice" ? (q.optionMath ? math(q.optionMath[Number(q.answer)]) : rich(correct)) : math(tex(correct))}</p><p>${rich(q.explain)}</p></div></article>`;
    })
    .join("")}</div>`;
}
function render() {
  page = location.hash.slice(1) || "home";
  if (page === "progress") page = "profile";
  if (page !== viewKey) resetResourceLimit();
  if (page === "session" && !session) page = "practice";
  if (page.startsWith("lesson/")) {
    const l = findLesson(page.split("/")[1]);
    if (l && !l.subjectIds.includes(state.workspace.subject)) {
      state.workspace.subject = l.subjectIds[0];
      persist();
    }
  }
  if (page.startsWith("course/")) {
    const c = courseBy(page.split("/")[1]);
    if (c && state.workspace.subject !== c.id) {
      state.workspace.subject = c.id;
      persist();
    }
  }
  window.MathJax?.typesetClear?.();
  let content = safeRender(() =>
    page.startsWith("course/")
      ? courseV9(
          state,
          page.split("/")[1],
          page.split("/")[2] || "learn",
          vizRender,
        )
      : page === "subjects"
        ? subjectsV9(state, subjectView, planFilter, dagNodeId)
      : page === "exam-tomorrow"
        ? examTomorrowView(state)
      : page === "from-zero"
        ? fromZeroHubView(state, null, preunivFeedback)
      : page.startsWith("from-zero/")
        ? fromZeroHubView(state, page.split("/")[1], preunivFeedback)
      : page === "exam-center"
        ? examCenterView(state, ecCtx)
      : page === "generator"
        ? generatorView(state, genCtx)
      : page === "whiteboard"
        ? whiteboardView(state, wbCtx)
      : page === "intelligence"
        ? intelligenceDashboardView(state, intelCourseId)
      : page === "tutor"
        ? q01TutorView(state, tutorCtx)
      : page === "practice"
        ? practiceV9(state)
        : page === "tools"
          ? toolsV9()
          : page === "series"
            ? seriesCatalog(state)
            : page.startsWith("series/")
              ? currentSeries()
                ? seriesView(
                    currentSeries(),
                    currentSeriesProgress(),
                    vizRender,
                    answerUI,
                  )
                : seriesCatalog(state)
              : page === "formulas"
                ? formulasPage(state)
                : page === "library"
                  ? libraryPage(state)
                  : page === "home"
                    ? home()
                    : page === "path"
                      ? path()
                      : page.startsWith("lesson/")
                        ? lesson(page.split("/")[1])
                        : page === "session"
                          ? sessionView()
                          : page === "labs"
                            ? labPage()
                            : page === "calc"
                              ? calculator()
                              : page === "profile"
                                ? progressPage()
                                : page === "exam"
                                  ? examView()
                                  : page === "exam-result"
                                    ? examResult()
                                    : home(),
  );
  const key =
    page +
    (page === "session" && session
      ? "/" + session.index + "/" + Boolean(session.finished)
      : "");
  const changed = key !== viewKey;
  viewKey = key;
  document.body.dataset.view = page;
  $("#app").innerHTML = shell(content);
  $("#main").classList.toggle("entering", changed);
  renderKeyboard();
  typeset();
  document.title = `Quetzal Academy · ${page === "home" ? "Tu espacio para entender" : page === "calc" ? "Calculadora científica" : page === "labs" ? "Laboratorio" : "Tu aprendizaje"}`;
  if (
    !onboardingChecked &&
    page === "home" &&
    !state.workspace.onboardingDone &&
    state.xp === 0 &&
    !Object.keys(state.lessons).length
  ) {
    onboardingChecked = true;
    openModal(onboardingModal(state), { label: "Configura tu ruta de estudio" });
  }
}

function openModal(
  content,
  { celebration = false, label = "Quetzal Academy" } = {},
) {
  if (!$("#modal-root").firstChild) modalOrigin = document.activeElement;
  $("#modal-root").innerHTML =
    `<div class="modal-backdrop ${celebration ? "ceremony-backdrop" : ""}"><section class="modal ${celebration ? "ceremony-modal" : ""}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="modal-close" data-action="close-modal" aria-label="Cerrar">${icon("close")}</button>${content}</section></div>`;
  $("#app").inert = true;
  document.body.classList.add("modal-open");
  $("#modal-root button")?.focus({ preventScroll: true });
  typeset([$("#modal-root")]);
}
function closeModal() {
  if (!$("#modal-root").firstChild) return;
  $("#modal-root").innerHTML = "";
  $("#app").inert = false;
  document.body.classList.remove("modal-open");
  const target = modalOrigin?.isConnected ? modalOrigin : $("#main");
  target?.focus({ preventScroll: true });
  modalOrigin = null;
}
function currentQuestion() {
  if (currentSeries()) {
    const p = currentSeries();
    return findQuestion(seriesQuestionId(p, currentSeriesProgress().step));
  }
  return page === "exam"
    ? findQuestion(state.exam.pool[state.exam.index])
    : session.mode === "review"
      ? reviewVariantV11(
          session.pool[session.index],
          session.reviewVersions?.[session.pool[session.index]] || 0,
        )
      : findQuestion(session.pool[session.index]);
}

function setValue(v) {
  if (currentSeries()) {
    currentSeriesProgress().value = v;
    currentSeriesProgress().feedback = null;
    persist();
  } else if (page === "exam") {
    state.exam.answers[currentQuestion().id] = v;
    persist();
  } else if (session) {
    session.value = v;
    persistSession();
  }
}
function previewInput(f) {
  if (f.id === "calc-input") calcExpr = f.value;
  else setValue(f.value);
  const p = $("#" + f.id + "-preview");
  if (p) {
    window.MathJax?.typesetClear?.([p]);
    p.innerHTML = f.value ? math(tex(f.value)) : "Tu expresión aparecerá aquí";
    typeset([p]);
  }
}
function insert(key) {
  const f = $(".math-input");
  if (!f) return;
  let s = f.selectionStart ?? cursor,
    e = f.selectionEnd ?? s;
  if (key === "⌫") {
    if (s === e) s = Math.max(0, s - 1);
    f.setRangeText("", s, e, "end");
  } else {
    f.setRangeText(key, s, e, "end");
  }
  cursor = f.selectionStart;
  f.focus({ preventScroll: true });
  previewInput(f);
}
function check() {
  if (!session || session.feedback?.ok) return;
  if (!session.value.trim()) {
    toast("Elige o escribe una respuesta para comprobar.");
    return;
  }
  const q = currentQuestion(),
    res = verify(q, session.value),
    before = rank(state.xp).index;
  session.feedback = res;
  session.attempts = (session.attempts || 0) + 1;
  session.wrongIds ??= [];
  const hinted =
    session.hinted || session.wrong > 0 || session.confidence !== "sure";
  const xp = record(state, q.id, {
    correct: res.ok,
    hinted,
    confidence: session.confidence,
  });
  if (res.ok) {
    session.lastXP = xp;
    session.xp += xp;
    session.correct++;
    if (session.wrong === 0)
      session.firstTryCorrect = (session.firstTryCorrect || 0) + 1;
    keyboard = false;
  } else {
    session.wrong++;
    session.wrongTotal = (session.wrongTotal || 0) + 1;
    if (!session.wrongIds.includes(q.id)) session.wrongIds.push(q.id);
    state.workspace.v14 ??= {};
    state.workspace.v14.errorLog ??= [];
    const diag = diagnoseMistake(q, session.value, res.error);
    state.workspace.v14.errorLog.push({
      at: new Date().toISOString(),
      lessonId: q.lesson,
      questionId: q.id,
      category: diag?.category || "procedimiento",
    });
    state.workspace.v14.errorLog = state.workspace.v14.errorLog.slice(-100);
  }
  persist();
  persistSession();
  render();
  if (rank(state.xp).index > before) promotion();
  $("#feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function updateGallery() {
  const root = $("#rank-exhibit");
  if (!root) return;
  const action = document.activeElement?.dataset.action,
    selected = document.activeElement?.dataset.id;
  root.outerHTML = rankExhibit(galleryIndex, state.xp);
  const next = $("#rank-exhibit");
  const candidate = next.querySelector(
    `[data-action="${action}"][data-id="${selected}"]`,
  );
  const target =
    candidate && !candidate.disabled
      ? candidate
      : next.querySelector('.subrank-select [aria-pressed="true"]');
  target?.focus({ preventScroll: true });
}
function promotion() {
  openModal(ceremony(rank(state.xp).index, { xp: state.xp }), {
    celebration: true,
    label: "Has subido de rango",
  });
}
function calculate() {
  try {
    const v = evaluate(calcExpr, {}, calcAngle, calcAns);
    calcResult = format(v);
    calcAns = v;
    state.history.push({ expr: calcExpr, value: v, angle: calcAngle });
    state.history = state.history.slice(-50);
    persist();
    keyboard = false;
    render();
  } catch (e) {
    calcResult = e.message;
    render();
  }
}
function exportProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    }),
    a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Quetzal_Academy_Progreso.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.addEventListener("pointerdown", (e) => {
  if (
    e.target.closest(
      '[data-action="key"],[data-action="calc-key"],[data-action="memory"]',
    )
  )
    e.preventDefault();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b || b.disabled) return;
  const a = b.dataset.action,
    id = b.dataset.id;
  switch (a) {
    case "explanation-level":
      state.workspace.level = id;
      if (page.startsWith("lesson/")) {
        const lid = page.split("/")[1];
        state.workspace.learning ??= {};
        state.workspace.learning[lid] ??= {
          stage: 0,
          revealed: 1,
          check: null,
        };
        state.workspace.learning[lid].stage = 0;
        state.workspace.learning[lid].read = 0;
      }
      persist();
      render();
      break;
    case "set-theme":
      if (["light", "dark", "system"].includes(id)) {
        state.workspace.theme = id;
        applyThemePreference();
        persist();
        render();
        toast(
          id === "dark"
            ? "Modo oscuro activado."
            : id === "system"
              ? "Tema sincronizado con tu dispositivo."
              : "Modo claro activado.",
        );
      }
      break;
    case "open-search":
      openModal(commandPaletteModal(""), { label: "Búsqueda global inteligente" });
      setTimeout(() => $("#global-search-input")?.focus(), 40);
      break;
    case "close-modal-link":
      closeModal();
      break;
    case "search-pick": {
      const pickA = b.dataset.pickAction;
      const pickId = b.dataset.pickId;
      closeModal();
      if (pickA === "select-career") {
        state.workspace.career = pickId;
        const plans = getPlansForCareer(pickId);
        state.workspace.plan = plans[0]?.id || "";
        state.workspace.semester = 1;
        subjectView = "plan";
        planFilter = "all";
        persist();
        navigate("subjects");
      } else if (pickA === "lab") {
        selectedLab = pickId;
        viz = {};
        navigate("labs");
      }
      break;
    }
    case "dag-select":
      dagNodeId = dagNodeId === id ? null : id;
      render();
      break;
    case "eq-term": {
      const termIdx = Number(b.dataset.value) || 0;
      const cur = state.workspace.learning?.[id] || { stage: 0, revealed: 1, check: null };
      state.workspace.learning[id] = { ...cur, eqTerm: termIdx };
      persist();
      const eqBox = b.closest(".eq-anatomy");
      const lessonObj = findLesson(id);
      if (eqBox && lessonObj) {
        const tmp = document.createElement("div");
        tmp.innerHTML = renderEquationAnatomy(lessonObj, termIdx);
        window.MathJax?.typesetClear?.([eqBox]);
        eqBox.replaceWith(tmp.firstElementChild);
        typeset([$(".eq-anatomy")]);
      } else render();
      break;
    }
    case "retry-focus": {
      if (session) {
        session.feedback = null;
        session.value = "";
        session.blocks = [];
        persistSession();
        render();
        $(".math-input, .choice-btn, [data-action='choose']")?.focus?.();
      }
      break;
    }
    case "preuniv-select":
      navigate("from-zero/" + id);
      break;
    case "preuniv-check": {
      const modId = b.dataset.mod;
      const mod = getPreunivModule(modId);
      const ex = mod?.exercises.find((x) => x.id === id);
      if (!mod || !ex) break;
      const raw =
        ex.type === "choice"
          ? String(b.dataset.value ?? "")
          : String($(`#pu-in-${id}`)?.value ?? "").trim();
      const res = verify(ex, raw);
      preunivFeedback[id] = res;
      if (res.ok) {
        state.workspace.preuniv ??= {};
        const prev = Array.isArray(state.workspace.preuniv[modId])
          ? state.workspace.preuniv[modId]
          : [];
        if (!prev.includes(id)) {
          state.workspace.preuniv[modId] = [...prev, id];
          state.xp += 10;
          persist();
          toast("¡Base asegurada! +10 XP");
        }
      }
      render();
      break;
    }
    case "exam-tomorrow-toggle-topic": {
      state.workspace.examPlan ??= {
        careerSlug: state.workspace.career || "computacion",
        courseId: state.workspace.subject || "calculo-diferencial-integral",
        budgetMinutes: 60,
        level: "zero",
        selectedLessonIds: [],
      };
      const cid = state.workspace.examPlan.courseId || state.workspace.subject;
      const allIds = courseLessons(cid).map((l) => l.id);
      let sel = Array.isArray(state.workspace.examPlan.selectedLessonIds) && state.workspace.examPlan.selectedLessonIds.length
        ? [...state.workspace.examPlan.selectedLessonIds]
        : allIds.slice(0, Math.min(6, allIds.length));
      if (sel.includes(id)) {
        if (sel.length > 1) sel = sel.filter((x) => x !== id);
        else toast("Mantén al menos un tema seleccionado.");
      } else {
        sel.push(id);
      }
      state.workspace.examPlan.selectedLessonIds = sel;
      persist();
      render();
      break;
    }
    case "exam-tomorrow-save": {
      const ep = state.workspace.examPlan || {};
      state.workspace.examPlan = {
        careerSlug: $("#et-career")?.value || ep.careerSlug || state.workspace.career || "computacion",
        courseId: $("#et-course")?.value || ep.courseId || state.workspace.subject || "calculo-diferencial-integral",
        budgetMinutes: Number($("#et-budget")?.value || ep.budgetMinutes || 60),
        level: $("#et-level")?.value || ep.level || "zero",
        selectedLessonIds: Array.isArray(ep.selectedLessonIds) ? ep.selectedLessonIds : [],
      };
      persist();
      render();
      toast("Plan Examen Mañana actualizado.");
      break;
    }
    case "exam-tomorrow-diag": {
      const ep = state.workspace.examPlan || {};
      const cid = ep.courseId || state.workspace.subject || "calculo-diferencial-integral";
      const pool = buildExamDiagnosticPool(cid, ep.selectedLessonIds || [], 6);
      if (pool.length) {
        startSession(findQuestion(pool[0]).lesson, "diagnostic", pool);
        if (session) session.courseId = cid;
        persistSession();
      } else toast("No hay reactivos para esos temas.");
      break;
    }
    case "unit-boss": {
      const lessonIds = String(b.dataset.lessons || "").split(",").filter(Boolean);
      const unitIdx = Number(b.dataset.unit || 0);
      const pool = [];
      for (const lid of lessonIds) {
        const ls = findLesson(lid);
        if (ls?.questions?.length) {
          pool.push(ls.questions[ls.questions.length - 1].id);
        }
        if (pool.length >= 5) break;
      }
      if (pool.length) {
        startSession(lessonIds[0], "boss", pool);
        if (session) {
          session.bossId = `${id}::u${unitIdx}`;
          session.courseId = id;
        }
        persistSession();
      } else toast("No hay suficientes retos para este Jefe de unidad.");
      break;
    }
    case "reset-lab":
      viz = {};
      render();
      toast("Parámetros restablecidos.");
      break;
    case "save-onboarding-diag": {
      const cSlug = $("#ob-career")?.value || "";
      const pId = $("#ob-plan")?.value || "";
      const sem = Number($("#ob-semester")?.value || 1);
      const goal = Number($("#ob-goal")?.value || 3);
      const lvl = $("#ob-level")?.value || "normal";
      state.workspace.career = cSlug;
      state.workspace.plan = pId;
      state.workspace.semester = Math.max(1, sem);
      if (DAILY_GOAL_OPTIONS.includes(goal)) state.workspace.dailyGoal = goal;
      if (["zero", "normal", "exam"].includes(lvl)) state.workspace.level = lvl;
      state.workspace.onboardingDone = true;
      onboardingChecked = true;
      persist();
      closeModal();
      const cid = currentCourse(state).id;
      const pool = buildDiagnosticPool(cid, 5);
      if (pool.length) startSession(findQuestion(pool[0]).lesson, "diagnostic", pool, cid);
      else render();
      break;
    }
    case "sync-push":
      (async () => {
        try {
          if (!state.workspace.activeProfileId) {
            const prof = await localApi.createProfile("Estudiante local", state.workspace.career || "");
            state.workspace.activeProfileId = prof.id;
          }
          await localApi.pushProgress(state.workspace.activeProfileId, state);
          persist();
          render();
          toast("Progreso sincronizado con el servidor local.");
        } catch (err) {
          toast("No se pudo sincronizar: " + err.message);
        }
      })();
      break;
    case "sync-pull":
      (async () => {
        try {
          if (!state.workspace.activeProfileId) {
            toast("Primero guarda un perfil o elige uno existente.");
            return;
          }
          const remote = await localApi.pullProgress(state.workspace.activeProfileId);
          if (remote?.progress && validateProgress(remote.progress)) {
            state = { ...initial(), ...remote.progress, workspace: { ...workspaceDefaults(), ...remote.progress.workspace, activeProfileId: state.workspace.activeProfileId } };
            persist();
            applyThemePreference();
            applyMotionPreference();
            render();
            toast("Progreso cargado desde el servidor local.");
          } else toast("El perfil remoto no tiene progreso guardado.");
        } catch (err) {
          toast("Error al cargar: " + err.message);
        }
      })();
      break;
    case "sync-profiles":
      (async () => {
        try {
          const data = await localApi.listProfiles();
          const list = data.profiles || [];
          openModal(`<span class="eyebrow">SERVIDOR LOCAL OPCIONAL</span><h2>Perfiles locales</h2><p>Sin nube ni registro obligatorio. Tus datos viven en <code>server/data/</code>.</p>${list.length ? `<div class="mode-options">${list.map((p) => `<button type="button" class="mode-option" data-action="pick-profile" data-id="${esc(p.id)}"><span class="row-index">${esc(p.name.slice(0,2).toUpperCase())}</span><span><strong>${esc(p.name)}</strong><small>${esc(p.career || "Sin carrera")} · ${esc(p.id)}</small></span>${icon("arrow")}</button>`).join("")}</div>` : `<p class="muted">Aún no hay perfiles guardados en el servidor local.</p>`}<button type="button" class="btn primary" data-action="sync-push">Crear/guardar perfil actual</button>`, { label: "Perfiles locales" });
        } catch (err) {
          toast("Error al consultar perfiles: " + err.message);
        }
      })();
      break;
    case "pick-profile":
      state.workspace.activeProfileId = id;
      persist();
      closeModal();
      render();
      toast("Perfil local vinculado: " + id);
      break;
    case "open-onboarding":
      onboardingChecked = true;
      openModal(onboardingModal(state), { label: "Configura tu ruta de estudio" });
      break;
    case "skip-onboarding":
      state.workspace.onboardingDone = true;
      onboardingChecked = true;
      persist();
      closeModal();
      render();
      break;
    case "save-onboarding": {
      const cSlug = $("#ob-career")?.value || "";
      const pId = $("#ob-plan")?.value || "";
      const sem = Number($("#ob-semester")?.value || 1);
      const goal = Number($("#ob-goal")?.value || 3);
      const lvl = $("#ob-level")?.value || "normal";
      state.workspace.career = cSlug;
      state.workspace.plan = pId;
      state.workspace.semester = Math.max(1, sem);
      if (DAILY_GOAL_OPTIONS.includes(goal)) state.workspace.dailyGoal = goal;
      if (["zero", "normal", "exam"].includes(lvl)) state.workspace.level = lvl;
      state.workspace.onboardingDone = true;
      onboardingChecked = true;
      planFilter = "all";
      persist();
      closeModal();
      render();
      toast("Ruta personalizada guardada en este dispositivo.");
      break;
    }
    case "plan-filter":
      planFilter = id;
      render();
      break;
    case "diagnostic": {
      const cid = id || currentCourse(state).id;
      const pool = buildDiagnosticPool(cid, 5);
      if (pool.length) {
        state.workspace.subject = cid;
        persist();
        closeModal();
        startSession(findQuestion(pool[0]).lesson, "diagnostic", pool, cid);
      } else toast("Esta materia aún no tiene retos para diagnóstico.");
      break;
    }
    case "subject-view":
      subjectView = id;
      render();
      break;
    case "semester":
      state.workspace.semester = Number(id);
      persist();
      render();
      break;
    case "my-course": {
      const list = (state.workspace.myCourses ??= []);
      const i = list.indexOf(id);
      if (i < 0) list.push(id);
      else list.splice(i, 1);
      persist();
      render();
      break;
    }
    case "lesson-stage":
    case "lesson-step":
    case "lesson-check":
    case "lesson-read":
    case "lesson-read-reset": {
      state.workspace.learning ??= {};
      const v = (state.workspace.learning[id] ??= {
        stage: 0,
        revealed: 1,
        check: null,
      });
      if (a === "lesson-stage") v.stage = Number(b.dataset.value);
      if (a === "lesson-step") v.revealed = Math.min(50, v.revealed + 1);
      if (a === "lesson-check") v.check = Number(b.dataset.value);
      if (a === "lesson-read") v.read = Math.min(30, (v.read || 0) + 1);
      if (a === "lesson-read-reset") v.read = 0;
      persist();
      render();
      if (a === "lesson-stage")
        $(".learning-stages")?.scrollIntoView({
          block: "start",
          behavior: "smooth",
        });
      break;
    }
    case "teacher-help": {
      const box = $("#teacher-response");
      window.MathJax?.typesetClear?.([box]);
      box.innerHTML = teacherResponse(
        findLesson(id),
        b.dataset.kind,
        vizRender,
      );
      typeset([box]);
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      break;
    }
    case "lesson-challenge":
      startSession(id, "challenge", ["examchallenge" + id + "-1"]);
      break;
    case "series-start": {
      state.series ??= {};
      const old = state.series[id];
      state.series[id] =
        old && old.mode !== "solution" && b.dataset.mode !== "solution"
          ? { ...old, mode: b.dataset.mode }
          : newSeriesProgress(b.dataset.mode);
      state.series[id].viewedSolution =
        old?.viewedSolution ||
        old?.mode === "solution" ||
        b.dataset.mode === "solution";
      persist();
      closeModal();
      navigate("series/" + id);
      break;
    }
    case "series-modes":
      openModal(seriesChooser(getSeries(id)), {
        label: "Modalidad de resolución",
      });
      break;
    case "series-observe":
      currentSeriesProgress().observation = String(b.dataset.value);
      persist();
      render();
      break;
    case "series-hint":
      currentSeriesProgress().hinted = true;
      persist();
      render();
      break;
    case "series-check":
      seriesCheck();
      break;
    case "series-next": {
      const p = getSeries(id),
        pr = state.series[id];
      if (!pr.feedback?.ok) break;
      pr.step++;
      pr.value = "";
      pr.feedback = null;
      pr.hinted = false;
      pr.wrong = 0;
      pr.finished = pr.step >= p.steps.length;
      if (pr.finished) pr.step = p.steps.length - 1;
      persist();
      render();
      window.scrollTo({ top: 0 });
      if (pr.finished)
        toast("Ejercicio completado. Tu procedimiento queda guardado.");
      break;
    }
    case "series-similar": {
      const p = getSeries(id);
      startSession(p.lessonId, "transfer", [
        seriesQuestionId(p, p.steps.length),
      ]);
      break;
    }

    case "filter-courses":
      courseFilter = id;
      document
        .querySelectorAll('[data-action="filter-courses"]')
        .forEach((x) => x.setAttribute("aria-pressed", x.dataset.id === id));
      $("#course-results").innerHTML = courseList(
        state,
        $('[data-search="courses"]')?.value || "",
        courseFilter,
      );
      break;
    case "star-formula":
    case "star-resource": {
      const key = a === "star-formula" ? "formulaStars" : "resourceStars",
        list = state.workspace[key],
        i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1);
      else list.push(id);
      persist();
      b.setAttribute("aria-pressed", i < 0);
      toast(i < 0 ? "Guardado en tu cuaderno." : "Quitado de guardados.");
      break;
    }
    case "more-resources":
      moreResourceLimit();
      if (page === "library") refreshFilters(true);
      else render();
      break;
    case "print-formulas":
      window.print();
      break;
    case "resource-notes":
      openModal(resourceNotes(state, id), { label: "Notas del documento" });
      break;

    case "set-daily-goal": {
      const g = Number(id);
      if (DAILY_GOAL_OPTIONS.includes(g)) {
        state.workspace.dailyGoal = g;
        persist();
        render();
        toast(`Objetivo diario actualizado a ${g} retos.`);
      }
      break;
    }
    case "toggle-motion":
      state.workspace.reducedMotion = !state.workspace.reducedMotion;
      applyMotionPreference();
      persist();
      render();
      toast(
        state.workspace.reducedMotion
          ? "Animaciones reducidas activadas."
          : "Animaciones restauradas.",
      );
      break;
    case "review-session-errors": {
      const pool = (session?.wrongIds || []).filter((qid) => findQuestion(qid));
      if (pool.length) startSession(findQuestion(pool[0]).lesson, "review", pool);
      else review();
      break;
    }
    case "home":
    case "route":
      if (session?.finished) {
        session = null;
        persistSession();
      }
      closeModal();
      navigate(a === "route" ? "path" : "home");
      break;
    case "learn":
      closeModal();
      navigate("lesson/" + id);
      break;
    case "practice":
    case "guided":
      closeModal();
      startSession(id, a);
      break;
    case "daily": {
      const qs = courseLessons(currentCourse(state).id)
        .flatMap((l) => l.questions)
        .sort(
          (a, b) =>
            (state.questions[a.id]?.earned ? 1 : 0) -
            (state.questions[b.id]?.earned ? 1 : 0),
        )
        .slice(0, 3);
      startSession(
        findQuestion(qs[0].id).lesson,
        "daily",
        qs.map((q) => q.id),
      );
      break;
    }
    case "help": {
      const l = findLesson(id);
      const box = $("#help-content");
      if (!l || !box) break;
      box.innerHTML =
        `<article class="hint-panel"><strong>${b.textContent}</strong><p>${rich(l[b.dataset.kind])}</p></article>`;
      typeset([box]);
      box.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
      break;
    }
    case "exercise-help":
      session.hinted = true;
      openModal(
        `<span class="eyebrow">OTRA MANERA DE VERLO</span><h2>${findLesson(currentQuestion().lesson).title}</h2><p>${rich(findLesson(currentQuestion().lesson).alternate)}</p><p>${rich(currentQuestion().hint)}</p>${button("Quiero intentarlo", "close-modal", "primary")}`,
      );
      break;
    case "choose":
      setValue(b.dataset.value);
      if (page === "session") {
        session.feedback = null;
        persistSession();
      }
      render();
      break;
    case "block":
    case "undo-block":
    case "clear-block": {
      let chunks =
        page === "exam"
          ? (state.exam.blocks[currentQuestion().id] ??= [])
          : session.blocks;
      if (a === "block") chunks.push(b.dataset.key);
      else if (a === "undo-block") chunks.pop();
      else chunks.length = 0;
      setValue(chunks.join(""));
      if (page === "session") {
        session.feedback = null;
        persistSession();
      }
      render();
      break;
    }
    case "check":
      check();
      break;
    case "hint":
      session.hinted = true;
      persistSession();
      render();
      $("#hint-content")?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
      break;
    case "next":
      if (!session.feedback?.ok) break;
      const priorRank = rank(state.xp).index;
      session.index++;
      keyboard = false;
      if (session.index >= session.pool.length) {
        session.index = session.pool.length - 1;
        if (session.mode === "diagnostic") {
          const diagCourse = session.courseId || currentCourse(state).id;
          const weakLessons = (session.wrongIds || [])
            .map((qid) => findQuestion(qid)?.lesson)
            .filter(Boolean);
          recordDiagnosticResult(
            state,
            diagCourse,
            weakLessons,
            session.correct,
            session.pool.length,
          );
        }
        if (session.mode === "boss" && session.bossId) {
          const acc = session.pool.length ? session.correct / session.pool.length : 0;
          if (acc >= 0.75) {
            state.workspace.bossesDefeated ??= [];
            if (!state.workspace.bossesDefeated.includes(session.bossId)) {
              state.workspace.bossesDefeated.push(session.bossId);
              state.xp += 40;
            }
            toast("¡Jefe de unidad superado! +40 XP");
          } else {
            toast("Buen intento. Repasa los errores y vuelve a retar al Jefe.");
          }
        }
        completePracticeSession(state, session);
        persist();
      } else {
        session.value = "";
        session.blocks = [];
        session.feedback = null;
        session.hinted = false;
        session.wrong = 0;
        session.confidence = "sure";
      }
      persistSession();
      render();
      if (rank(state.xp).index > priorRank) promotion();
      window.scrollTo({ top: 0 });
      break;
    case "review":
      review();
      break;
    case "keyboard":
      keyboard = !keyboard;
      renderKeyboard();
      $(".math-input")?.focus({ preventScroll: true });
      break;
    case "hide-keyboard":
      keyboard = false;
      renderKeyboard();
      break;
    case "native":
      keyboard = false;
      renderKeyboard();
      $(".math-input")?.focus({ preventScroll: true });
      break;
    case "keytab":
      keyTab = id;
      keyboard = true;
      renderKeyboard();
      break;
    case "key":
      insert(b.dataset.key);
      break;
    case "lab":
      selectedLab = id;
      keyboard = false;
      if (page === "labs") render();
      else navigate("labs");
      break;
    case "angle":
      calcAngle = id;
      render();
      break;
    case "calc-key":
      if (b.dataset.key === "AC") {
        calcExpr = "";
        calcResult = "0";
        render();
      } else insert(b.dataset.key);
      break;
    case "calculate":
      calculate();
      break;
    case "memory":
      try {
        const k = b.dataset.key;
        if (k === "MC") state.memory = 0;
        else if (k === "MR") {
          insert("(" + String(state.memory || 0) + ")");
          break;
        } else {
          const v = evaluate(
            calcExpr || String(calcAns),
            {},
            calcAngle,
            calcAns,
          );
          state.memory = k === "MS" ? v : (state.memory || 0) + v;
          if (!Number.isFinite(state.memory)) state.memory = 0;
        }
        persist();
        render();
      } catch (err) {
        toast(err.message);
      }
      break;
    case "reuse":
      calcExpr = String(b.dataset.value);
      render();
      break;
    case "exam-intro":
      examIntro();
      break;
    case "begin-exam":
      beginExam();
      break;
    case "exam-prev":
    case "exam-next":
      if (!state.exam) break;
      state.exam.index = Math.max(
        0,
        Math.min(
          state.exam.pool.length - 1,
          state.exam.index + (a === "exam-next" ? 1 : -1),
        ),
      );
      keyboard = false;
      persist();
      render();
      window.scrollTo({ top: 0 });
      break;
    case "exam-jump":
      state.exam.index = Number(id);
      keyboard = false;
      persist();
      render();
      break;
    case "finish-exam-prompt":
      openModal(
        `<h2>¿Terminaste tu recorrido?</h2><p>Respondiste ${Object.values(state.exam.answers).filter(Boolean).length} de ${state.exam.pool.length} preguntas. Al entregar verás tu resultado y las explicaciones.</p>${button("Entregar y ver resultados", "finish-exam", "primary")}${button("Seguir resolviendo", "close-modal", "secondary")}`,
      );
      break;
    case "finish-exam":
      finishExam();
      break;
    case "close-modal":
      closeModal();
      break;
    case "rank-detail":
      galleryIndex = Number(id);
      render();
      $("#rank-exhibit")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      break;
    case "gallery-tier":
      galleryIndex =
        Number(id) * 5 + ((galleryIndex ?? rank(state.xp).index) % 5);
      updateGallery();
      break;
    case "gallery-sub":
      galleryIndex = Number(id);
      updateGallery();
      break;
    case "gallery-step":
      galleryIndex = Math.max(
        0,
        Math.min(24, (galleryIndex ?? rank(state.xp).index) + Number(id)),
      );
      updateGallery();
      break;
    case "rank-preview":
      openModal(ceremony(Number(id), { preview: true }), {
        celebration: true,
        label: "Vista previa de celebración",
      });
      break;
    case "export":
      exportProgress();
      break;
    case "import":
      $("#import-file").click();
      break;
    case "install":
      if (installPrompt) {
        installPrompt.prompt();
        installPrompt = null;
      } else
        openModal(
          `<h2>Lleva Quetzal contigo.</h2><p>En Chrome para Android: abre el menú ⋮ y elige <strong>Instalar aplicación</strong> o <strong>Agregar a la pantalla principal</strong>. La opción depende de tu navegador y del acceso al sitio.</p><p>Con conexión, abre la aplicación y espera a que aparezca “Disponible sin conexión”. El progreso se guarda en este navegador.</p>`,
        );
      break;
    case "about":
      openModal(
        `<span class="eyebrow">INGENIERÍA QUE COMPARTE</span><h2>Quetzal Academy V14</h2><p>Una iniciativa educativa gratuita de Quetzal AAFI, agrupación estudiantil de la Facultad de Ingeniería de la UNAM. Proyecto independiente sin aval institucional.</p><p>${lessons.length} microlecciones con tres niveles, ${allSeriesProblems.length} series paso a paso (38/38 materias DCB), ${questions.length} reactivos verificables, 47 laboratorios interactivos, Centro de Exámenes FI (617 exámenes reales enlazados), generador paramétrico, pizarra científica, tutor Q-01 contextual y ${academicPlans.careers.length} licenciaturas (${academicPlans.plans.length} planes oficiales verificados).</p><p>Versión ${V14_VERSION} · Arquitectura local-first gratuita con IA opcional (Ollama o proveedor de sesión sin credenciales guardadas). Los rangos no son una certificación académica.</p>`,
      );
      break;
    case "ec-mode":
      ecCtx.mode = id;
      render();
      break;
    case "ec-filter-series":
      ecCtx.mode = "catalog";
      ecCtx.filters.docType = "series";
      render();
      break;
    case "ec-check-step": {
      const stepIdx = Number(b.dataset.step);
      const prob = getFiProblem(id);
      const st = prob.guidedSteps[stepIdx];
      const val = ($("#ec-step-in-" + stepIdx)?.value || "").trim();
      const res = verifyUnified(st.spec, val);
      ecCtx.guidedFeedback[`${id}:${stepIdx}`] = {
        ...ecCtx.guidedFeedback[`${id}:${stepIdx}`],
        checked: true,
        ok: res.ok,
        feedback: res.feedback,
      };
      if (!res.ok) {
        state.workspace.v14 ??= {};
        state.workspace.v14.errorLog ??= [];
        state.workspace.v14.errorLog.push({
          at: new Date().toISOString(),
          lessonId: prob.subjectId,
          questionId: `${id}:${stepIdx}`,
          category: "examen-guiado",
        });
        state.workspace.v14.errorLog = state.workspace.v14.errorLog.slice(-100);
        persist();
      }
      render();
      break;
    }
    case "ec-step-hint": {
      const stepIdx = Number(b.dataset.step);
      ecCtx.guidedFeedback[`${id}:${stepIdx}`] = {
        ...ecCtx.guidedFeedback[`${id}:${stepIdx}`],
        showHint: true,
      };
      render();
      break;
    }
    case "ec-start-exam": {
      const count = Number($("#ec-exam-count")?.value || 8);
      const mins = Number($("#ec-exam-min")?.value || 30);
      ecCtx.realExam = buildRealExam({ count, durationMin: mins });
      ecCtx.realExamGrade = null;
      render();
      break;
    }
    case "ec-exam-jump":
      if (ecCtx.realExam) {
        ecCtx.realExam.index = Number(id);
        render();
      }
      break;
    case "ec-exam-prev":
      if (ecCtx.realExam) {
        ecCtx.realExam.index = Math.max(0, ecCtx.realExam.index - 1);
        render();
      }
      break;
    case "ec-exam-next":
      if (ecCtx.realExam) {
        ecCtx.realExam.index = Math.min(ecCtx.realExam.pool.length - 1, ecCtx.realExam.index + 1);
        render();
      }
      break;
    case "ec-exam-answer":
      if (ecCtx.realExam) {
        ecCtx.realExam.answers[id] = b.dataset.value;
        render();
      }
      break;
    case "ec-exam-submit":
      if (ecCtx.realExam) {
        ecCtx.realExamGrade = gradeRealExam(ecCtx.realExam);
        if (ecCtx.realExamGrade.weakLessons?.length) {
          state.workspace.v14 ??= {};
          state.workspace.v14.errorLog ??= [];
          ecCtx.realExamGrade.weakLessons.forEach((lid) => {
            state.workspace.v14.errorLog.push({
              at: new Date().toISOString(),
              lessonId: lid,
              questionId: "real-exam",
              category: "examen-real",
            });
          });
          state.workspace.v14.errorLog = state.workspace.v14.errorLog.slice(-100);
          persist();
        }
        ecCtx.realExam = null;
        render();
      }
      break;
    case "ec-parse-import": {
      const rawText = $("#ec-import-text")?.value || "";
      ecCtx.importDraft = rawText;
      ecCtx.importedDoc = parseImportedDocument({
        filename: ecCtx.importedDoc?.filename || "enunciados.txt",
        mimeType: ecCtx.importedDoc?.mimeType || "text/plain",
        rawText,
      });
      render();
      break;
    }
    case "ec-save-import": {
      if (ecCtx.importedDoc?.ok) {
        state.workspace.v14 ??= {};
        state.workspace.v14.importedExams ??= [];
        state.workspace.v14.importedExams.push({
          id: "imp-" + Date.now(),
          title: ecCtx.importedDoc.filename || "Examen importado",
          count: ecCtx.importedDoc.detectedProblems.length,
          text: ecCtx.importDraft.slice(0, 12000),
          savedAt: new Date().toISOString(),
        });
        state.workspace.v14.importedExams = state.workspace.v14.importedExams.slice(-20);
        persist();
        toast("Documento guardado localmente en este dispositivo.");
        render();
      }
      break;
    }
    case "gen-new-seed":
      genCtx.seed = (genCtx.seed % 997) + 1;
      genCtx.inputValue = "";
      genCtx.feedback = null;
      genCtx.hintLevel = 0;
      render();
      break;
    case "gen-hint": {
      const prob = generateProblem(genCtx.familyId, genCtx.seed);
      genCtx.hintLevel = Math.min(prob.hints.length, (genCtx.hintLevel || 0) + 1);
      genCtx.inputValue = $("#gen-answer")?.value ?? genCtx.inputValue;
      render();
      break;
    }
    case "gen-check": {
      const val = ($("#gen-answer")?.value || "").trim();
      genCtx.inputValue = val;
      const prob = generateProblem(genCtx.familyId, genCtx.seed);
      const res = verifyUnified(prob.verifySpec, val);
      genCtx.feedback = res;
      if (res.ok) {
        state.workspace.v14 ??= {};
        state.workspace.v14.transferSolved ??= [];
        const tag = prob.lessonId || prob.domain || genCtx.familyId;
        if (!state.workspace.v14.transferSolved.includes(tag)) {
          state.workspace.v14.transferSolved.push(tag);
        }
        persist();
      }
      render();
      break;
    }
    case "wb-rep":
      wbCtx.repMode = id;
      render();
      break;
    case "wb-step-prev":
      wbCtx.visibleSteps = Math.max(1, (wbCtx.visibleSteps || 1) - 1);
      render();
      break;
    case "wb-step-next": {
      const preset = WHITEBOARD_PRESETS.find((p) => p.id === wbCtx.presetId) || WHITEBOARD_PRESETS[0];
      wbCtx.visibleSteps = Math.min(preset.steps.length, (wbCtx.visibleSteps || 1) + 1);
      render();
      break;
    }
    case "wb-check-step": {
      wbCtx.prevExpr = $("#wb-prev-expr")?.value || "";
      wbCtx.nextExpr = $("#wb-next-expr")?.value || "";
      wbCtx.stepCheck = checkWhiteboardStep(wbCtx.prevExpr, wbCtx.nextExpr);
      render();
      break;
    }
    case "tutor-run": {
      tutorCtx.input = $("#tutor-input")?.value || "";
      runQ01Action(id, state, {
        courseId: tutorCtx.courseId,
        lessonId: tutorCtx.lessonId,
        userInput: tutorCtx.input,
      }).then((resp) => {
        tutorCtx.response = resp;
        if (page === "tutor") render();
      });
      break;
    }
    case "ai-set-provider":
      state.workspace.v14 ??= {};
      state.workspace.v14.aiProvider = id;
      persist();
      render();
      break;
    case "ai-probe-ollama": {
      const url = $("#ai-ollama-url")?.value || "http://127.0.0.1:11434";
      const model = $("#ai-ollama-model")?.value || "llama3.2";
      state.workspace.v14 ??= {};
      state.workspace.v14.ollamaUrl = url;
      state.workspace.v14.ollamaModel = model;
      persist();
      probeOllama(url).then((res) => {
        tutorCtx.ollamaProbe = res;
        if (page === "tutor") render();
      });
      break;
    }
  }
});
function refreshFilters(keepLimit = false) {
  if (!keepLimit) resetResourceLimit();
  if (page === "formulas") {
    const box = $("#formula-results");
    window.MathJax?.typesetClear?.([box]);
    box.innerHTML = formulaList(
      state,
      $('[data-search="formulas"]').value,
      $("#formula-subject").value,
      $("#formula-stars").checked,
    );
    typeset([box]);
  }
  if (page === "library") {
    $("#resource-results").innerHTML = resourceList(
      state,
      filteredResources(
        {
          query: $('[data-search="resources"]').value,
          subject: $("#resource-subject").value,
          type: $("#resource-type").value,
          stars: $("#resource-stars").checked,
        },
        state,
      ),
    );
  }
}
document.addEventListener("input", (e) => {
  const f = e.target;
  if (f.id === "global-search-input") {
    const box = $("#global-search-results");
    if (box) box.innerHTML = renderSearchResults(globalSearch(f.value, 16));
    return;
  }
  if (f.dataset.discovery) {
    viz[f.dataset.discovery] = Number(f.value);
    const root = f.closest("[data-discovery-model]"),
      temp = document.createElement("div");
    temp.innerHTML = discovery(root.dataset.discoveryModel, viz);
    const fresh = temp.firstElementChild;
    [".math-graph", ".viz-stats", ".viz-caption", ".viz-equation"].forEach(
      (sel) => {
        const old = root.querySelector(sel),
          n = fresh.querySelector(sel);
        if (old && n) {
          window.MathJax?.typesetClear?.([old]);
          old.replaceWith(n);
        }
      },
    );
    root.querySelectorAll("label output").forEach((out, i) => {
      window.MathJax?.typesetClear?.([out]);
      out.innerHTML = fresh.querySelectorAll("label output")[i].innerHTML;
    });
    typeset([root]);
  }
  if (f.dataset.search === "courses")
    $("#course-results").innerHTML = courseList(state, f.value, courseFilter);
  else if (f.dataset.search) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(refreshFilters, 200);
  }
  if (f.dataset.resourceNote) {
    state.workspace.notes[f.dataset.resourceNote] = f.value;
    persist();
    $("#note-status").textContent = "Notas guardadas en este dispositivo.";
  }
  if (f.id === "ec-filter-query") {
    ecCtx.filters.query = f.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      if (page === "exam-center") render();
    }, 200);
    return;
  }
  if (f.id === "ec-exam-text" && ecCtx.realExam) {
    const qid = ecCtx.realExam.pool[ecCtx.realExam.index];
    if (qid) ecCtx.realExam.answers[qid] = f.value;
    return;
  }
  if (f.id === "ec-import-text") {
    ecCtx.importDraft = f.value;
    return;
  }
  if (f.dataset.v14lab) {
    viz[f.dataset.v14lab] = Number(f.value);
    const root = f.closest(".v14-lab");
    if (root) {
      const labId = root.dataset.v14labId;
      const temp = document.createElement("div");
      temp.innerHTML = v14LabRender(labId, viz);
      const fresh = temp.firstElementChild;
      [".math-graph", ".viz-stats", ".viz-equation"].forEach((sel) => {
        const old = root.querySelector(sel),
          n = fresh?.querySelector(sel);
        if (old && n) {
          window.MathJax?.typesetClear?.([old]);
          old.replaceWith(n);
        }
      });
      root.querySelectorAll(".lab-slider span strong").forEach((el, idx) => {
        const nextEl = fresh?.querySelectorAll(".lab-slider span strong")[idx];
        if (nextEl) el.textContent = nextEl.textContent;
      });
      typeset([root]);
    }
    return;
  }
  if (f.dataset.sim) {
    viz[f.dataset.sim] = Number(f.value);
    const root = f.closest("[data-simulation]");
    clearTimeout(simTimer);
    simTimer = setTimeout(() => {
      if (!root.isConnected) return;
      const temp = document.createElement("div");
      const simId = root.dataset.simulation;
      temp.innerHTML = v13LabCatalog.some((l) => l[0] === simId)
        ? v13LabRender(simId, viz)
        : v12LabCatalog.some((l) => l[0] === simId)
          ? v12LabRender(simId, viz)
          : simulation(simId, viz);
      const fresh = temp.firstElementChild;
      [".math-graph", ".viz-stats", ".viz-caption", ".viz-equation"].forEach(
        (sel) => {
          const old = root.querySelector(sel),
            n = fresh.querySelector(sel);
          if (old && n) {
            window.MathJax?.typesetClear?.([old]);
            old.replaceWith(n);
          }
        },
      );
      root.querySelectorAll("label output").forEach((out, i) => {
        window.MathJax?.typesetClear?.([out]);
        out.innerHTML = fresh.querySelectorAll("label output")[i].innerHTML;
      });
      typeset([root]);
    }, 65);
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "ec-filter-subject") {
    ecCtx.filters.subjectId = e.target.value;
    render();
  }
  if (e.target.id === "ec-filter-type") {
    ecCtx.filters.docType = e.target.value;
    render();
  }
  if (e.target.id === "ec-filter-year") {
    ecCtx.filters.year = e.target.value;
    render();
  }
  if (e.target.id === "ec-problem-select") {
    ecCtx.problemId = e.target.value;
    render();
  }
  if (e.target.id === "ec-import-file") {
    const file = e.target.files?.[0];
    if (file) {
      const isText = /\.(txt|md|tex|csv)$/i.test(file.name) || /^text\//.test(file.type);
      const loadText = isText ? file.text() : Promise.resolve("");
      loadText.then((raw) => {
        ecCtx.importDraft = raw;
        ecCtx.importedDoc = parseImportedDocument({
          filename: file.name,
          mimeType: file.type,
          rawText: raw,
        });
        if (page === "exam-center") render();
      });
    }
  }
  if (e.target.id === "gen-family") {
    genCtx.familyId = e.target.value;
    genCtx.seed = 1;
    genCtx.inputValue = "";
    genCtx.feedback = null;
    genCtx.hintLevel = 0;
    render();
  }
  if (e.target.id === "wb-preset") {
    wbCtx.presetId = e.target.value;
    wbCtx.visibleSteps = 2;
    wbCtx.stepCheck = null;
    render();
  }
  if (e.target.id === "intel-course-select") {
    intelCourseId = e.target.value;
    render();
  }
  if (e.target.id === "tutor-course") {
    tutorCtx.courseId = e.target.value;
    render();
  }
  if (e.target.id === "tutor-lesson") {
    tutorCtx.lessonId = e.target.value;
    render();
  }
  if (e.target.id === "lab-choice") {
    selectedLab = e.target.value;
    keyboard = false;
    render();
  }
  if (e.target.id === "career-select") {
    const slug = e.target.value;
    state.workspace.career = slug;
    const plans = slug ? getPlansForCareer(slug) : [];
    state.workspace.plan = plans[0]?.id || "";
    state.workspace.semester = 1;
    planFilter = "all";
    persist();
    render();
  }
  if (e.target.id === "academic-plan") {
    const pl = getPlanById(e.target.value);
    state.workspace.plan = e.target.value;
    if (pl?.careerSlug) state.workspace.career = pl.careerSlug;
    state.workspace.semester = 1;
    planFilter = "all";
    persist();
    render();
  }
  if (e.target.id === "compare-plan-a") {
    state.workspace.comparePlanA = e.target.value;
    persist();
    render();
  }
  if (e.target.id === "compare-plan-b") {
    state.workspace.comparePlanB = e.target.value;
    persist();
    render();
  }
  if (e.target.id === "ob-career") {
    const slug = e.target.value;
    const plans = getPlansForCareer(slug);
    const planSel = $("#ob-plan");
    const semSel = $("#ob-semester");
    if (planSel) {
      planSel.innerHTML = plans
        .map(
          (pl) =>
            `<option value="${esc(pl.id)}">Plan ${esc(pl.plan)} (${pl.semesterCount} sem.)</option>`,
        )
        .join("");
    }
    if (semSel && plans[0]) {
      semSel.innerHTML = Array.from(
        { length: plans[0].semesterCount || 10 },
        (_, i) => i + 1,
      )
        .map((n) => `<option value="${n}">${n}º semestre</option>`)
        .join("");
    }
  }
  if (e.target.id === "ob-plan") {
    const pl = getPlanById(e.target.value);
    const semSel = $("#ob-semester");
    if (semSel && pl) {
      const prev = Math.min(Number(semSel.value || 1), pl.semesterCount || 10);
      semSel.innerHTML = Array.from(
        { length: pl.semesterCount || 10 },
        (_, i) => i + 1,
      )
        .map(
          (n) =>
            `<option value="${n}" ${n === prev ? "selected" : ""}>${n}º semestre</option>`,
        )
        .join("");
    }
  }
  if (e.target.id === "practice-subject") {
    state.workspace.subject = e.target.value;
    persist();
    render();
  }
  if (e.target.id === "et-career" || e.target.id === "et-course" || e.target.id === "et-budget" || e.target.id === "et-level") {
    const prev = state.workspace.examPlan || {};
    const nextCourse = $("#et-course")?.value || prev.courseId || state.workspace.subject;
    state.workspace.examPlan = {
      careerSlug: $("#et-career")?.value || prev.careerSlug || state.workspace.career || "computacion",
      courseId: nextCourse,
      budgetMinutes: Number($("#et-budget")?.value || prev.budgetMinutes || 60),
      level: $("#et-level")?.value || prev.level || "zero",
      selectedLessonIds: e.target.id === "et-course"
        ? courseLessons(nextCourse).slice(0, 6).map((l) => l.id)
        : (prev.selectedLessonIds || []),
    };
    persist();
    render();
  }
  if (e.target.id === "series-subject") {
    state.workspace.seriesSubject = e.target.value;
    state.workspace.seriesTopic = "all";
    persist();
    render();
  }
  if (e.target.id === "series-topic") {
    state.workspace.seriesTopic = e.target.value;
    persist();
    render();
  }
  if (
    [
      "formula-subject",
      "formula-stars",
      "resource-subject",
      "resource-type",
      "resource-stars",
    ].includes(e.target.id)
  )
    refreshFilters();
  if (e.target.dataset.resourceWorked) {
    const id = e.target.dataset.resourceWorked;
    state.workspace.resourceChecked = state.workspace.resourceChecked.filter(
      (x) => x !== id,
    );
    if (e.target.checked) state.workspace.resourceChecked.push(id);
    persist();
  }
});
document.addEventListener("input", (e) => {
  const f = e.target;
  if (f.hasAttribute("data-home-point")) {
    homePoint = Number(f.value);
    const plot = $("#home-plot");
    window.MathJax?.typesetClear?.([plot]);
    plot.innerHTML = visualization(
      "derivative",
      { a: homePoint, h: 0.35 },
      true,
    );
    const slope = $("#home-slope");
    window.MathJax?.typesetClear?.([slope]);
    slope.innerHTML = math(
      "f\\prime(" + homePoint.toFixed(1) + ")=" + (2 * homePoint).toFixed(1),
    );
    typeset([plot, slope]);
  }
  if (f.matches(".math-input")) {
    cursor = f.selectionStart;
    previewInput(f);
  }
  if (f.dataset.viz) {
    if (f.dataset.viz === "h" && Number(f.value) === 0) f.value = ".05";
    viz[f.dataset.viz] = Number(f.value);
    const container = f.closest(".visualization"),
      temp = document.createElement("div");
    temp.innerHTML = visualization(container.dataset.visualization, viz);
    const fresh = temp.firstElementChild;
    [".math-graph", ".viz-stats", ".viz-caption", ".viz-equation"].forEach(
      (sel) => {
        const old = container.querySelector(sel),
          n = fresh.querySelector(sel);
        if (old && n) {
          window.MathJax?.typesetClear?.([old]);
          old.replaceWith(n);
        }
      },
    );
    const label = f.previousElementSibling?.querySelector("output"),
      freshLabel = fresh
        .querySelector(`[data-viz="${f.dataset.viz}"]`)
        ?.previousElementSibling?.querySelector("output");
    if (label && freshLabel) {
      window.MathJax?.typesetClear?.([label]);
      label.innerHTML = freshLabel.innerHTML;
    }
    typeset([container]);
  }
});
document.addEventListener("change", async (e) => {
  if (e.target.name === "confidence" && session) {
    session.confidence = e.target.value;
    persistSession();
  }
  if (e.target.id === "import-file") {
    try {
      const file = e.target.files[0];
      if (!file || file.size > 5e6)
        throw Error("El respaldo debe ocupar menos de 5 MB.");
      const s = JSON.parse(await file.text());
      if (!validateProgress(s))
        throw Error("El archivo no es un respaldo válido de esta versión.");
      for (const [id, q] of Object.entries(s.questions)) {
        if (
          !findQuestion(id) ||
          !Number.isFinite(q.attempts) ||
          !Number.isFinite(q.level) ||
          q.level < 0 ||
          q.level > 4
        )
          throw Error("Datos de preguntas inválidos.");
      }
      for (const [id, p] of Object.entries(s.series || {})) {
        const item = getSeries(id);
        if (!item || p.step >= item.steps.length)
          throw Error("La serie del respaldo no corresponde a esta edición.");
      }
      state = {
        ...initial(),
        ...s,
        workspace: { ...workspaceDefaults(), ...s.workspace },
        exam: null,
        history: s.history
          .filter((h) => Number.isFinite(h.value) && typeof h.expr === "string")
          .slice(-50),
      };
      session = null;
      applyMotionPreference();
      applyThemePreference();
      persistSession();
      persist();
      render();
      toast("Respaldo importado. Tu avance está listo.");
    } catch (err) {
      toast(err.message);
    }
  }
});
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openModal(commandPaletteModal(""), { label: "Búsqueda global inteligente" });
    setTimeout(() => $("#global-search-input")?.focus(), 40);
    return;
  }
  if (e.key === "Escape") closeModal();
  if (e.key === "Enter" && e.target.matches(".math-input")) {
    e.preventDefault();
    if (page === "calc") calculate();
    else if (currentSeries()) seriesCheck();
    else if (page === "session") check();
  }
  if (e.key === "Tab" && $(".modal")) {
    const list = [
        ...$(".modal").querySelectorAll(
          'button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex="0"]',
        ),
      ],
      first = list[0],
      last = list.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});
window.addEventListener("hashchange", () => {
  if (
    page === "session" ||
    page === "exam" ||
    page.startsWith("series/") ||
    page.startsWith("lesson/")
  ) {
    state.workspace.returnTo = page;
    persist();
  }
  keyboard = false;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
});
setInterval(() => {
  if (state.exam) {
    if (state.exam.end <= Date.now()) {
      finishExam();
      toast("El tiempo terminó. Tu simulacro se guardó.");
    } else if ($("#timer")) $("#timer").textContent = timerText();
  }
  if (ecCtx.realExam) {
    const rem = Math.max(0, Math.ceil((ecCtx.realExam.endAt - Date.now()) / 1000));
    if (rem <= 0) {
      ecCtx.realExamGrade = gradeRealExam(ecCtx.realExam);
      ecCtx.realExam = null;
      toast("Tiempo agotado. Tu examen real fue calificado.");
      if (page === "exam-center") render();
    } else if ($("#ec-exam-timer")) {
      const mm = String(Math.floor(rem / 60)).padStart(2, "0");
      const ss = String(rem % 60).padStart(2, "0");
      $("#ec-exam-timer").textContent = `${mm}:${ss}`;
    }
  }
}, 1000);
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .then(async (reg) => {
      await navigator.serviceWorker.ready;
      if (reg.active) toast("Quetzal está disponible sin conexión.");
    })
    .catch(() =>
      toast("El navegador no permitió activar el modo sin conexión."),
    );
installGlobalErrorHandlers((err) => {
  console.warn("[Quetzal V14]", err.message);
});
probeLocalBackend().then((status) => {
  backendStatus = status;
  if (page === "profile") render();
});
render();
