// Motor pedagógico V11: objetivo diario, diagnóstico conceptual por materia,
// progreso real, recomendación determinista explicada y tema claro/oscuro/sistema.
import {
  courseLessons,
  findLesson,
  findQuestion,
  questions,
  allTeachingGuides,
  allSeriesProblems,
} from "./content.js?v=14.0.0";
import { currentCourse } from "./portal.js?v=14.0.0";
import { today } from "./progress.js?v=14.0.0";
import { getCareerBySlug, getPlanById } from "./plans-data.js?v=14.0.0";
import {
  PILOT_COURSE_ID,
  DERIVATIVE_LESSON_IDS,
  getLessonSeriesLinks,
} from "./schema-v11.js?v=14.0.0";

export const DAILY_GOAL_OPTIONS = [3, 5, 8];
export const THEME_OPTIONS = [
  ["light", "Claro"],
  ["dark", "Oscuro"],
  ["system", "Sistema"],
];
const STAGE_LABELS = ["La idea", "Un ejemplo", "Tu turno"];

export function resolveTheme(pref = "light", systemDark = false) {
  if (pref === "dark") return "dark";
  if (pref === "system") return systemDark ? "dark" : "light";
  return "light";
}

export function getDailyGoal(state) {
  const g = state?.workspace?.dailyGoal;
  return DAILY_GOAL_OPTIONS.includes(g) ? g : 3;
}

export function getDailyStatus(state, now = new Date()) {
  const key = today(now);
  const entry = state?.days?.[key];
  const solved = entry?.solved || 0;
  const goal = getDailyGoal(state);
  const remaining = Math.max(0, goal - solved);
  const ratio = Math.min(1, goal > 0 ? solved / goal : 0);
  return {
    day: key,
    solved,
    goal,
    remaining,
    ratio,
    completed: solved >= goal,
    rewardEarned: Boolean(entry?.reward),
  };
}

export function getReviewQueue(state, now = Date.now()) {
  return questions
    .filter((q) => {
      const entry = state?.questions?.[q.id];
      return entry && (entry.needsReview || entry.due <= now);
    })
    .sort(
      (a, b) =>
        (state.questions[a.id]?.due || 0) - (state.questions[b.id]?.due || 0),
    )
    .map((q) => q.id);
}

export function getSeriesStats(state, courseId = null) {
  const list = courseId
    ? allSeriesProblems.filter((p) => p.subjectId === courseId)
    : allSeriesProblems;
  const total = list.length;
  let completed = 0;
  let inProgress = null;
  for (const p of list) {
    const pr = state?.series?.[p.id];
    if (!pr) continue;
    if (pr.finished) completed++;
    else if (pr.mode !== "solution" && !inProgress)
      inProgress = {
        ...pr,
        id: p.id,
        title: p.title,
        subjectId: p.subjectId,
        totalSteps: p.steps.length,
      };
  }
  return { total, completed, inProgress };
}

/**
 * Construye un diagnóstico conceptual breve (3 a 5 reactivos) muestreando
 * lecciones distintas de la asignatura solicitada.
 */
export function buildDiagnosticPool(courseId, maxItems = 5) {
  const ls = courseLessons(courseId);
  if (!ls.length) return [];
  const chosen = [];
  const step = Math.max(1, Math.floor(ls.length / maxItems));
  for (let i = 0; i < ls.length && chosen.length < maxItems; i += step) {
    const l = ls[i];
    const q = l.questions.find((x) => x.type === "choice") || l.questions[0];
    if (q) chosen.push(q.id);
  }
  for (const l of ls) {
    if (chosen.length >= Math.min(maxItems, ls.length)) break;
    const q = l.questions[0];
    if (q && !chosen.includes(q.id)) chosen.push(q.id);
  }
  return chosen;
}

export function recordDiagnosticResult(state, courseId, wrongLessonIds = [], score = 0, total = 0, now = Date.now()) {
  state.workspace ??= {};
  state.workspace.diagnostic ??= {};
  state.workspace.diagnostic[courseId] = {
    score,
    total,
    weakLessons: [...new Set(wrongLessonIds)].slice(0, 10),
    completedAt: now,
  };
}

export function getLessonProgress(lessonId, state) {
  const l = findLesson(lessonId);
  if (!l) return null;
  const learning = state?.workspace?.learning?.[lessonId] || {
    stage: 0,
    revealed: 1,
    read: 0,
    check: null,
  };
  const totalQuestions = l.questions.length;
  const solvedQuestions = l.questions.filter((q) => state?.questions?.[q.id]?.earned).length;
  const masteredQuestions = l.questions.filter((q) => (state?.questions?.[q.id]?.level || 0) >= 2).length;
  const completed = Boolean(state?.lessons?.[lessonId]);
  const stage = Math.max(0, Math.min(2, learning.stage || 0));
  const started = Boolean(
    (learning.stage || 0) > 0 ||
      (learning.read || 0) > 0 ||
      (learning.revealed || 1) > 1 ||
      learning.check !== null,
  );
  const status = completed
    ? "completed"
    : started || solvedQuestions > 0
      ? "in_progress"
      : "available";

  const guide = allTeachingGuides[lessonId];
  const modeRaw = state?.workspace?.level || "normal";
  const mode =
    modeRaw === "basic" || modeRaw === "zero"
      ? "zero"
      : modeRaw === "exam"
        ? "exam"
        : "normal";
  const totalParagraphs = guide?.levels?.[mode]?.paragraphs?.length || 1;
  const readIndex = Math.min(learning.read || 0, totalParagraphs - 1);
  const stepCount = Math.min(learning.revealed || 1, l.exampleSteps.length);

  let microProgress = 0;
  if (completed) {
    microProgress = 100;
  } else if (stage === 0) {
    const readShare = (readIndex + 1) / Math.max(1, totalParagraphs);
    const checkBonus = learning.check !== null ? 0.15 : 0;
    microProgress = Math.round(Math.min(33, (readShare * 0.85 + checkBonus) * 33));
  } else if (stage === 1) {
    const stepShare = stepCount / Math.max(1, l.exampleSteps.length);
    microProgress = Math.round(33 + stepShare * 33);
  } else {
    const qShare = totalQuestions ? solvedQuestions / totalQuestions : 0;
    microProgress = Math.round(66 + qShare * 34);
  }

  return {
    lessonId,
    status,
    completed,
    started,
    stage,
    stageLabel: STAGE_LABELS[stage],
    readIndex,
    totalParagraphs,
    stepCount,
    totalSteps: l.exampleSteps.length,
    checkAnswered: learning.check !== null,
    solvedQuestions,
    totalQuestions,
    masteredQuestions,
    masteryPct: totalQuestions ? Math.round((100 * masteredQuestions) / totalQuestions) : 0,
    microProgress,
    hasExtendedGuide: Boolean(guide),
    seriesLinks: getLessonSeriesLinks(lessonId),
  };
}

export function getCourseProgress(courseId, state) {
  const ls = courseLessons(courseId);
  const totalLessons = ls.length;
  let completedLessons = 0;
  let inProgressLessons = 0;
  let totalQuestions = 0;
  let solvedQuestions = 0;
  let masteredQuestions = 0;

  for (const l of ls) {
    const lp = getLessonProgress(l.id, state);
    if (!lp) continue;
    if (lp.status === "completed") completedLessons++;
    else if (lp.status === "in_progress") inProgressLessons++;
    totalQuestions += lp.totalQuestions;
    solvedQuestions += lp.solvedQuestions;
    masteredQuestions += lp.masteredQuestions;
  }

  return {
    courseId,
    isPilot: courseId === PILOT_COURSE_ID,
    totalLessons,
    completedLessons,
    inProgressLessons,
    totalQuestions,
    solvedQuestions,
    masteredQuestions,
    ratio: totalLessons ? completedLessons / totalLessons : 0,
  };
}

export function recommendNextAction(state, session, now = Date.now()) {
  const course = currentCourse(state);
  const courseLs = courseLessons(course.id);
  const orderedLessons =
    course.id === PILOT_COURSE_ID
      ? [
          ...DERIVATIVE_LESSON_IDS.map((id) => findLesson(id)).filter(Boolean),
          ...courseLs.filter((l) => !DERIVATIVE_LESSON_IDS.includes(l.id)),
        ]
      : courseLs;

  const seriesStats = getSeriesStats(state);
  const reviewQueue = getReviewQueue(state, now);
  const career = getCareerBySlug(state?.workspace?.career || "");
  const plan = getPlanById(state?.workspace?.plan || "");
  const hasAnyProgress =
    (state?.xp || 0) > 0 ||
    Object.keys(state?.lessons || {}).some((id) => state.lessons[id]) ||
    Object.keys(state?.questions || {}).length > 0 ||
    Object.keys(state?.workspace?.learning || {}).some((id) => {
      const l = state.workspace.learning[id];
      return l && ((l.stage || 0) > 0 || (l.read || 0) > 0 || (l.revealed || 1) > 1 || l.check !== null);
    }) ||
    Object.keys(state?.series || {}).length > 0;

  // 1. Sesión activa sin terminar
  if (session && !session.finished) {
    const lesson = findLesson(session.lesson);
    return {
      homeState: "recovered",
      kind: "resume_session",
      kicker: "SESIÓN RECUPERADA",
      meta: `Reto ${session.index + 1} de ${session.pool.length}`,
      track: course.title,
      title: lesson ? lesson.title : "Retoma tu práctica",
      description: "Conservamos tus respuestas y el paso exacto donde te quedaste.",
      whyRecommended: "Tienes una práctica en curso en este dispositivo.",
      ctaLabel: "Continuar práctica",
      href: "#session",
      action: null,
      guideTone: "recovered",
      guideMessage: "Buen regreso. Todo tu avance de esta sesión sigue guardado.",
      guideDetail: "Termina los retos pendientes para registrar tu resultado.",
    };
  }

  // 2. Serie interactiva en curso
  if (seriesStats.inProgress) {
    const sr = seriesStats.inProgress;
    return {
      homeState: "recovered",
      kind: "resume_series",
      kicker: "SERIE EN CURSO",
      meta: `Paso ${sr.step + 1} de ${sr.totalSteps}`,
      track: "Serie paso a paso",
      title: sr.title,
      description: "Tu procedimiento y tus comprobaciones siguen listos para continuar.",
      whyRecommended: "Iniciaste esta serie guiada sin finalizar el último paso.",
      ctaLabel: "Continuar la serie",
      href: `#series/${sr.id}`,
      action: null,
      guideTone: "recovered",
      guideMessage: "Retomamos la serie paso a paso donde la dejaste, sin perder tus cálculos.",
      guideDetail: "Puedes abrir la calculadora en cualquier paso y volver.",
    };
  }

  // 3. Lección iniciada sin completar
  const startedLesson =
    orderedLessons.find((l) => getLessonProgress(l.id, state)?.status === "in_progress") ||
    Object.keys(state?.workspace?.learning || {})
      .map((id) => findLesson(id))
      .find((l) => l && getLessonProgress(l.id, state)?.status === "in_progress");

  if (startedLesson) {
    const lp = getLessonProgress(startedLesson.id, state);
    return {
      homeState: "partial",
      kind: "resume_lesson",
      kicker: "CONTINUAR LECCIÓN",
      meta: `${lp.microProgress}% · ${lp.stageLabel}`,
      track: course.title,
      title: startedLesson.title,
      description: `Te quedaste en “${lp.stageLabel}”. Retoma justo ahí sin perder tu lectura ni tus ayudas.`,
      whyRecommended: `Tienes ${lp.microProgress}% avanzado en esta lección (${lp.solvedQuestions}/${lp.totalQuestions} retos).`,
      ctaLabel: "Seguir en esta lección",
      href: `#lesson/${startedLesson.id}`,
      action: null,
      guideTone: "partial",
      guideMessage: `Ya avanzaste en “${startedLesson.title}”. Completar “Tu turno” consolida la idea.`,
      guideDetail: `Progreso actual: ${lp.solvedQuestions} de ${lp.totalQuestions} retos resueltos.`,
    };
  }

  // 4. Debilidad detectada por diagnóstico conceptual
  const diag = state?.workspace?.diagnostic?.[course.id];
  if (diag?.weakLessons?.length) {
    const weakId = diag.weakLessons.find((id) => !state?.lessons?.[id] && findLesson(id));
    if (weakId) {
      const wl = findLesson(weakId);
      return {
        homeState: "partial",
        kind: "diagnostic_focus",
        kicker: "DIAGNÓSTICO · REFUERZO",
        meta: `${wl.duration} min · Prioridad`,
        track: course.title,
        title: wl.title,
        description: "Tu diagnóstico señaló este concepto como oportunidad clave de refuerzo.",
        whyRecommended: `En el diagnóstico de ${course.title} (${diag.score}/${diag.total}) hubo error en este tema.`,
        ctaLabel: "Reforzar concepto",
        href: `#lesson/${wl.id}`,
        action: null,
        guideTone: "review",
        guideMessage: `Conviene reforzar “${wl.title}” antes de avanzar a temas más exigentes.`,
        guideDetail: "Se incluye explicación desde cero, ejemplo guiado y práctica.",
      };
    }
  }

  // 5. Repaso espaciado prioritario
  if (reviewQueue.length >= 3) {
    return {
      homeState: hasAnyProgress ? "partial" : "initial",
      kind: "spaced_review",
      kicker: "REPASO PRIORITARIO",
      meta: `${reviewQueue.length} retos listos`,
      track: "Repetición espaciada",
      title: "Recupera tus ideas clave",
      description: "Tienes retos con error reciente o intervalo cumplido. Repasarlos hoy refuerza la memoria a largo plazo.",
      whyRecommended: `Tu historial registra ${reviewQueue.length} reactivos pendientes o vencidos.`,
      ctaLabel: "Iniciar repaso",
      href: null,
      action: "review",
      guideTone: "review",
      guideMessage: `Tienes ${reviewQueue.length} retos programados para repaso según tu historial.`,
      guideDetail: "Primero intentas sin ver la solución; las pistas siguen disponibles.",
    };
  }

  // 6. Siguiente lección pendiente en la materia activa
  const nextPending = orderedLessons.find((l) => !state?.lessons?.[l.id]);
  if (nextPending) {
    const careerHint = career && plan
      ? `Alineado con ${career.short} · Plan ${plan.plan}, Semestre ${state.workspace.semester || 1}.`
      : `Primera lección pendiente dentro de ${course.title}.`;
    return {
      homeState: hasAnyProgress ? "partial" : "initial",
      kind: "next_lesson",
      kicker: hasAnyProgress ? "SIGUIENTE HITO" : "TU PRIMERA LECCIÓN",
      meta: `${nextPending.duration} min · ${nextPending.questions.length} retos`,
      track: course.id === PILOT_COURSE_ID ? "CDI · Derivada y sus aplicaciones" : course.title,
      title: nextPending.title,
      description: hasAnyProgress
        ? "Primero la idea, después un ejemplo guiado y al final tu turno para comprobarla."
        : "Empieza con una lección breve: Idea → Ejemplo → Tu turno. Sin vidas ni bloqueos.",
      whyRecommended: careerHint,
      ctaLabel: hasAnyProgress ? "Comenzar hito" : "Empezar mi recorrido",
      href: `#lesson/${nextPending.id}`,
      action: null,
      guideTone: hasAnyProgress ? "partial" : "welcome",
      guideMessage: hasAnyProgress
        ? `Tu siguiente paso natural es “${nextPending.title}”.`
        : "Bienvenido. Explora las 15 carreras de la FI-UNAM o empieza directamente con una lección breve.",
      guideDetail: hasAnyProgress
        ? "Todas las lecciones incluyen tres niveles de profundidad y seis ayudas."
        : "189 microlecciones, 39 series paso a paso y 28 planes oficiales listos sin conexión.",
    };
  }

  // 7. Siguiente serie pendiente
  const pendingSeries = allSeriesProblems.find(
    (p) => p.subjectId === course.id && !state?.series?.[p.id]?.finished,
  ) || allSeriesProblems.find((p) => !state?.series?.[p.id]?.finished);

  if (pendingSeries) {
    return {
      homeState: "partial",
      kind: "next_series",
      kicker: "TRANSFERENCIA · SERIE GUIADA",
      meta: `${pendingSeries.steps.length} pasos`,
      track: pendingSeries.topic,
      title: pendingSeries.title,
      description: "Ya completaste las lecciones base. Ahora aplica el procedimiento paso a paso.",
      whyRecommended: "Lleva los conceptos aprendidos a un problema completo de ingeniería.",
      ctaLabel: "Resolver serie",
      href: `#series/${pendingSeries.id}`,
      action: null,
      guideTone: "partial",
      guideMessage: "Excelente avance en lecciones. Una serie guiada consolida el procedimiento completo.",
      guideDetail: `${seriesStats.completed} de ${seriesStats.total} series completadas.`,
    };
  }

  const fallbackLesson = orderedLessons[0] || findLesson("idea");
  return {
    homeState: "partial",
    kind: "reinforce",
    kicker: "CONSOLIDAR",
    meta: `${fallbackLesson.duration} min`,
    track: course.title,
    title: fallbackLesson.title,
    description: "Completaste los hitos de esta materia. Repasa o explora otra asignatura.",
    whyRecommended: "Completaste el contenido base de la materia activa.",
    ctaLabel: "Repasar lección",
    href: `#lesson/${fallbackLesson.id}`,
    action: null,
    guideTone: "partial",
    guideMessage: "Gran constancia. Puedes explorar otra materia de tu carrera o practicar simulacros.",
    guideDetail: "El repaso espaciado mantiene firmes los conceptos todo el semestre.",
  };
}

export function completePracticeSession(state, session, now = Date.now()) {
  if (!session) return 0;
  session.finished = true;
  if (!session.completedAt) session.completedAt = now;
  if (session.lessonBonusAwarded) return 0;

  let bonus = 0;
  const completesLesson =
    ["practice", "guided"].includes(session.mode) &&
    session.correct > 0 &&
    !state.lessons[session.lesson];

  if (completesLesson) {
    state.lessons[session.lesson] = true;
    bonus = 20;
    state.xp += bonus;
    session.xp = (session.xp || 0) + bonus;
    session.lessonBonusAwarded = true;
  } else {
    session.lessonBonusAwarded = true;
  }
  return bonus;
}

export function validateSession(saved) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return false;
  if (
    !Array.isArray(saved.pool) ||
    saved.pool.length < 1 ||
    saved.pool.length > 300 ||
    !saved.pool.every((id) => Boolean(findQuestion(id)))
  )
    return false;
  if (!findLesson(saved.lesson)) return false;
  if (!Number.isInteger(saved.index) || saved.index < 0 || saved.index > saved.pool.length)
    return false;
  if (!saved.finished && saved.index >= saved.pool.length) return false;
  if (typeof saved.value !== "string" || saved.value.length > 200) return false;
  if (!Array.isArray(saved.blocks) || !saved.blocks.every((x) => typeof x === "string"))
    return false;
  if (!Number.isFinite(saved.xp) || saved.xp < 0) return false;
  if (!Number.isInteger(saved.correct) || saved.correct < 0 || saved.correct > saved.pool.length)
    return false;
  if (saved.attempts !== undefined && (!Number.isInteger(saved.attempts) || saved.attempts < 0))
    return false;
  if (saved.wrongTotal !== undefined && (!Number.isInteger(saved.wrongTotal) || saved.wrongTotal < 0))
    return false;
  if (saved.wrongIds !== undefined && (!Array.isArray(saved.wrongIds) || !saved.wrongIds.every((id) => typeof id === "string")))
    return false;
  if (saved.lessonBonusAwarded !== undefined && typeof saved.lessonBonusAwarded !== "boolean")
    return false;
  return true;
}
