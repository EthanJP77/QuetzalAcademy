// Motor de preparación intensiva «Modo Examen Mañana» V13.
// Calcula preparación REAL con base en competencias demostradas (no clics) y nunca garantiza aprobar.
import { courseLessons, findLesson, allSeriesProblems } from "../content.js?v=14.0.0";
import { COURSE_PREUNIV_MAP, getPreunivCompletion } from "./from-zero-engine-v13.js?v=14.0.0";
import { getPreunivModule } from "./preuniv-v13.js?v=14.0.0";

export const EXAM_TIME_BUDGETS = [
  { minutes: 30, label: "30 min", detail: "Rescate rápido de alto impacto" },
  { minutes: 60, label: "1 hora", detail: "Enfoque guiado + simulacro breve" },
  { minutes: 120, label: "2 horas", detail: "Bases + visuales + problemas tipo examen" },
  { minutes: 240, label: "4 horas", detail: "Preparación intensiva completa" },
  { minutes: 720, label: "Varios días", detail: "Plan distribuido en 3 días (4 h/día)" },
];

export const EXAM_LEVELS = [
  { id: "zero", label: "Desde cero", detail: "Prioriza fundamentos y comprensión visual" },
  { id: "intermediate", label: "Intermedio", detail: "Equilibra teoría, práctica guiada y simulacro" },
  { id: "quick", label: "Repaso rápido", detail: "Directo a problemas tipo examen y errores" },
];

export const HONESTY_NOTICE =
  "Este plan prioriza tu tiempo según las competencias demostradas hasta ahora. No garantiza aprobar el examen.";

export function buildExamDiagnosticPool(courseId, selectedLessonIds = [], maxQuestions = 6) {
  const courseList = courseLessons(courseId);
  const chosen = selectedLessonIds.length
    ? courseList.filter((l) => selectedLessonIds.includes(l.id))
    : courseList.slice(0, 6);
  const pool = [];
  for (const l of chosen) {
    if (l.questions?.[0]) pool.push(l.questions[0].id);
    if (pool.length >= maxQuestions) break;
  }
  if (pool.length < maxQuestions) {
    for (const l of chosen) {
      for (const q of l.questions?.slice(1) || []) {
        if (!pool.includes(q.id)) pool.push(q.id);
        if (pool.length >= maxQuestions) break;
      }
      if (pool.length >= maxQuestions) break;
    }
  }
  return pool;
}

function allocateMinutes(total, weights) {
  const keys = Object.keys(weights);
  const sumW = keys.reduce((n, k) => n + weights[k], 0) || 1;
  const raw = keys.map((k) => ({ k, exact: (total * weights[k]) / sumW }));
  const result = {};
  let used = 0;
  for (const r of raw) {
    result[r.k] = Math.floor(r.exact);
    used += result[r.k];
  }
  // Distribute rounding remainder strictly so sum === total
  let rem = total - used;
  raw.sort((a, b) => (b.exact - Math.floor(b.exact)) - (a.exact - Math.floor(a.exact)));
  let i = 0;
  while (rem > 0) {
    result[raw[i % raw.length].k]++;
    rem--;
    i++;
  }
  return result;
}

export function generateExamStudyPlan({
  careerSlug = "",
  courseId = "calculo-diferencial-integral",
  selectedLessonIds = [],
  budgetMinutes = 60,
  level = "intermediate",
  state = {},
} = {}) {
  const validBudget = EXAM_TIME_BUDGETS.some((b) => b.minutes === Number(budgetMinutes))
    ? Number(budgetMinutes)
    : 60;
  const validLevel = EXAM_LEVELS.some((l) => l.id === level) ? level : "intermediate";
  const allLessons = courseLessons(courseId);
  const activeLessons = selectedLessonIds.length
    ? allLessons.filter((l) => selectedLessonIds.includes(l.id))
    : allLessons.slice(0, 6);

  const topicStats = activeLessons.map((l) => {
    const qs = l.questions || [];
    const total = qs.length;
    const solved = qs.filter((q) => state?.questions?.[q.id]?.earned).length;
    const mastered = qs.filter((q) => (state?.questions?.[q.id]?.level || 0) >= 2).length;
    const hasError = qs.some((q) => state?.questions?.[q.id]?.needsReview);
    const pct = total > 0 ? Math.round((100 * solved) / total) : 0;
    const status =
      mastered >= Math.max(1, Math.ceil(total * 0.6)) && !hasError
        ? "mastered"
        : solved > 0 && !hasError
          ? "partial"
          : "weak";
    return {
      lessonId: l.id,
      title: l.title,
      solved,
      mastered,
      total,
      pct,
      hasError,
      status,
    };
  });

  const masteredTopics = topicStats.filter((t) => t.status === "mastered");
  const weakTopics = topicStats.filter((t) => t.status !== "mastered");
  const totalQ = topicStats.reduce((n, t) => n + t.total, 0);
  const solvedQ = topicStats.reduce((n, t) => n + t.solved, 0);
  const demonstratedReadinessPct = totalQ > 0 ? Math.round((100 * solvedQ) / totalQ) : 0;

  const missingPreuniv = (COURSE_PREUNIV_MAP[courseId] || [])
    .map((pid) => ({ mod: getPreunivModule(pid), comp: getPreunivCompletion(state, pid) }))
    .filter((x) => x.mod && !x.comp.done)
    .map((x) => x.mod);

  const weights =
    validLevel === "zero"
      ? { foundations: 0.22, visual: 0.22, guided: 0.20, examProblems: 0.16, mock: 0.10, errors: 0.10 }
      : validLevel === "quick"
        ? { foundations: 0.05, visual: 0.10, guided: 0.15, examProblems: 0.30, mock: 0.25, errors: 0.15 }
        : { foundations: 0.12, visual: 0.18, guided: 0.20, examProblems: 0.22, mock: 0.16, errors: 0.12 };

  const mins = allocateMinutes(validBudget, weights);
  const firstWeak = weakTopics[0] || topicStats[0] || null;
  const linkedSeries = allSeriesProblems.find((p) => p.subjectId === courseId);

  const blocks = [
    {
      id: "foundations",
      title: "Fundamentos indispensables",
      minutes: mins.foundations,
      detail: missingPreuniv.length
        ? `Refuerza ${missingPreuniv.slice(0, 2).map((m) => m.title).join(" y ")} antes de despejar.`
        : "Repaso exprés de signos, despejes y unidades clave.",
      href: missingPreuniv.length ? `#from-zero/${missingPreuniv[0].id}` : "#from-zero",
      cta: "Abrir bases",
    },
    {
      id: "visual",
      title: "Explicaciones visuales clave",
      minutes: mins.visual,
      detail: firstWeak
        ? `Activa el simulador en vivo de «${firstWeak.title}» y su anatomía de ecuación.`
        : "Recorre las simulaciones centrales del temario.",
      href: firstWeak ? `#lesson/${firstWeak.lessonId}` : "#labs",
      cta: "Ver visual",
    },
    {
      id: "guided",
      title: "Ejercicios guiados paso a paso",
      minutes: mins.guided,
      detail: linkedSeries
        ? `Resuelve la serie guiada «${linkedSeries.title}».`
        : "Practica ejemplos acompañados con pistas graduales.",
      href: linkedSeries ? `#series/${linkedSeries.id}` : "#series",
      cta: "Ir a serie",
    },
    {
      id: "examProblems",
      title: "Problemas tipo examen",
      minutes: mins.examProblems,
      detail: `Enfócate en ${weakTopics.slice(0, 2).map((t) => t.title).join(", ") || "los retos integradores"}.`,
      action: firstWeak ? "lesson-challenge" : null,
      actionId: firstWeak?.lessonId || null,
      href: firstWeak ? `#lesson/${firstWeak.lessonId}` : "#practice",
      cta: "Reto examen",
    },
    {
      id: "mock",
      title: "Simulacro cronometrado",
      minutes: mins.mock,
      detail: "Evalúate sin pistas para medir tu dominio real bajo reloj.",
      action: "exam-intro",
      cta: "Abrir simulacro",
    },
    {
      id: "errors",
      title: "Corrección visual de errores",
      minutes: mins.errors,
      detail: "Revisa los reactivos fallados con diagnóstico conceptual y diagrama.",
      action: "review",
      cta: "Corregir errores",
    },
  ];

  const isMultiDay = validBudget >= 720;
  const dayPlan = isMultiDay
    ? [
        { day: "Día 1 (4 h)", focus: "Fundamentos + explicaciones visuales de temas débiles." },
        { day: "Día 2 (4 h)", focus: "Series guiadas paso a paso + problemas tipo examen." },
        { day: "Día 3 (4 h)", focus: "Simulacros cronometrados + corrección de errores." },
      ]
    : null;

  return {
    careerSlug,
    courseId,
    selectedLessonIds: activeLessons.map((l) => l.id),
    budgetMinutes: validBudget,
    level: validLevel,
    totalMinutesCheck: blocks.reduce((n, b) => n + b.minutes, 0),
    demonstratedReadinessPct,
    solvedQ,
    totalQ,
    masteredTopics,
    weakTopics,
    topicStats,
    missingPreuniv,
    blocks,
    dayPlan,
    honestyNotice: HONESTY_NOTICE,
  };
}
