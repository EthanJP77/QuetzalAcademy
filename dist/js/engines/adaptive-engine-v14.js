// Motor de aprendizaje adaptativo basado en evidencia — Quetzal Academy V14.
// Distingue 7 niveles reales de dominio. NUNCA confunde XP, tiempo o clics con aprendizaje.
import { catalog, lessons, courseLessons, findLesson } from "../content.js?v=14.0.0";
import { allTeachingGuides } from "../content.js?v=14.0.0";
import { today } from "../progress.js?v=14.0.0";

export const MASTERY_LEVELS = [
  { level: 0, id: "not-studied", label: "Tema no estudiado", short: "Sin iniciar", color: "#94A3B8" },
  { level: 1, id: "recognized", label: "Tema reconocido", short: "Reconocido", color: "#64748B" },
  { level: 2, id: "conceptual", label: "Comprensión conceptual", short: "Conceptual", color: "#0284C7" },
  { level: 3, id: "assisted", label: "Resolución con ayuda", short: "Con ayuda", color: "#D97706" },
  { level: 4, id: "independent", label: "Resolución independiente", short: "Independiente", color: "#008B87" },
  { level: 5, id: "transfer", label: "Transferencia a problemas nuevos", short: "Transferencia", color: "#0D9488" },
  { level: 6, id: "demonstrated", label: "Dominio demostrado", short: "Dominio", color: "#059669" },
];

export const ADAPTIVE_HONESTY_NOTICE =
  "Las estimaciones de preparación reflejan únicamente tu evidencia registrada en esta plataforma. No constituyen una garantía ni predicción oficial de aprobación en un examen.";

export function evaluateLessonMastery(lessonId, state) {
  const l = findLesson(lessonId);
  if (!l) return { level: 0, ...MASTERY_LEVELS[0], accuracy: 0, solved: 0, total: 0, spacedRetained: 0, transferred: false };
  const learning = state?.workspace?.learning?.[lessonId];
  const qs = l.questions || [];
  const total = qs.length;
  let attempts = 0;
  let correct = 0;
  let solved = 0;
  let spacedRetained = 0;
  let needsReviewCount = 0;

  for (const q of qs) {
    const rec = state?.questions?.[q.id];
    if (!rec) continue;
    attempts += rec.attempts || 0;
    correct += rec.correct || 0;
    if (rec.earned) solved++;
    if ((rec.level || 0) >= 2) spacedRetained++;
    if (rec.needsReview) needsReviewCount++;
  }

  const accuracy = attempts > 0 ? Math.round((100 * correct) / attempts) : 0;
  const transferList = Array.isArray(state?.workspace?.v14?.transferSolved)
    ? state.workspace.v14.transferSolved
    : [];
  const transferred = transferList.some((x) => x === lessonId || String(x).startsWith(`${lessonId}:`));
  const lessonCompleted = Boolean(state?.lessons?.[lessonId]);
  const conceptualOk = Boolean(learning && learning.check !== null);
  const readStarted = Boolean(learning && ((learning.read || 0) > 0 || (learning.stage || 0) > 0));

  let level = 0;
  if (solved === total && total > 0 && spacedRetained >= Math.ceil(total * 0.66) && accuracy >= 75 && (transferred || spacedRetained === total)) {
    level = 6; // Dominio demostrado
  } else if (solved >= Math.ceil(total * 0.66) && transferred) {
    level = 5; // Transferencia a problemas nuevos
  } else if (solved === total && total > 0 && accuracy >= 70 && needsReviewCount === 0) {
    level = 4; // Resolución independiente
  } else if (solved > 0 || lessonCompleted) {
    level = 3; // Resolución con ayuda / práctica inicial
  } else if (conceptualOk) {
    level = 2; // Comprensión conceptual
  } else if (readStarted) {
    level = 1; // Tema reconocido
  }

  return {
    lessonId,
    title: l.title,
    ...MASTERY_LEVELS[level],
    accuracy,
    attempts,
    solved,
    total,
    spacedRetained,
    needsReviewCount,
    transferred,
  };
}

export function buildAcademicIntelligence(state, { courseId = null } = {}) {
  const activeCourseId = courseId || state?.workspace?.subject || "calculo-diferencial-integral";
  const activeCourse = catalog.courses.find((c) => c.id === activeCourseId) || catalog.courses[0];
  const levelDistribution = MASTERY_LEVELS.map((m) => ({ ...m, count: 0 }));
  const evaluatedAll = lessons.map((l) => {
    const ev = evaluateLessonMastery(l.id, state);
    levelDistribution[ev.level].count++;
    return ev;
  });

  // Mapa de fortalezas y debilidades por área académica
  const areaBuckets = new Map();
  for (const c of catalog.courses) {
    areaBuckets.set(c.group, areaBuckets.get(c.group) || { area: c.group, sumLevel: 0, maxLevel: 0, lessonsCount: 0, studiedCount: 0 });
  }
  const seenInArea = new Set();
  for (const c of catalog.courses) {
    const b = areaBuckets.get(c.group);
    for (const l of courseLessons(c.id)) {
      const k = `${c.group}:${l.id}`;
      if (seenInArea.has(k)) continue;
      seenInArea.add(k);
      const ev = evaluatedAll.find((x) => x.lessonId === l.id);
      b.sumLevel += ev.level;
      b.maxLevel += 6;
      b.lessonsCount++;
      if (ev.level > 0) b.studiedCount++;
    }
  }
  const AREA_NAMES = {
    matematicas: "Matemáticas",
    aplicadas: "Ciencias aplicadas",
    fisica: "Física",
    quimica: "Química y biología",
  };
  const areaMap = [...areaBuckets.values()].map((b) => ({
    ...b,
    label: AREA_NAMES[b.area] || b.area,
    masteryPct: b.maxLevel > 0 ? Math.round((100 * b.sumLevel) / b.maxLevel) : 0,
  }));

  // Dominio por tema en la materia activa
  const activeLessons = courseLessons(activeCourse.id).map((l) => evaluateLessonMastery(l.id, state));
  const activeMasteryPct = activeLessons.length
    ? Math.round((100 * activeLessons.reduce((acc, x) => acc + x.level, 0)) / (activeLessons.length * 6))
    : 0;

  // Prerrequisitos pendientes de las lecciones no dominadas de la materia activa
  const pendingPrereqsSet = new Set();
  for (const l of courseLessons(activeCourse.id)) {
    const ev = evaluateLessonMastery(l.id, state);
    if (ev.level >= 4) continue;
    const guide = allTeachingGuides[l.id];
    for (const preId of guide?.prerequisiteLessonIds || []) {
      const preEv = evaluateLessonMastery(preId, state);
      if (preEv.level < 3) pendingPrereqsSet.add(preId);
    }
  }
  const pendingPrerequisites = [...pendingPrereqsSet]
    .map((id) => ({ id, title: findLesson(id)?.title || id, level: evaluateLessonMastery(id, state).level }))
    .slice(0, 8);

  // Errores recurrentes (mezcla de v14.errorLog + reactivos con needsReview)
  const errorCounts = {};
  for (const e of state?.workspace?.v14?.errorLog || []) {
    const key = e.category || "conceptual";
    errorCounts[key] = (errorCounts[key] || 0) + 1;
  }
  const needsReviewLessons = new Set();
  for (const [qid, qRec] of Object.entries(state?.questions || {})) {
    if (qRec.needsReview) {
      const lessonPrefix = qid.split("-")[0];
      needsReviewLessons.add(lessonPrefix);
      if ((qRec.attempts || 0) >= 2 && qRec.correct === 0) {
        errorCounts["intentos-fallidos-repetidos"] = (errorCounts["intentos-fallidos-repetidos"] || 0) + 1;
      }
    }
  }
  const recurrentErrors = Object.entries(errorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([category, count]) => ({ category, count }));

  // Evolución histórica real de los últimos 14 días
  const evolution = [];
  const now = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = today(d);
    evolution.push({
      day: key,
      solved: state?.days?.[key]?.solved || 0,
    });
  }

  // Fortalezas y debilidades en la materia activa
  const strengths = activeLessons.filter((x) => x.level >= 4).sort((a, b) => b.level - a.level).slice(0, 5);
  const weaknesses = activeLessons.filter((x) => x.level <= 3).sort((a, b) => a.level - b.level || b.needsReviewCount - a.needsReviewCount).slice(0, 5);

  // Recomendaciones y plan de estudio personalizado
  const recommendations = [];
  if (pendingPrerequisites.length) {
    recommendations.push({
      priority: "alta",
      title: `Reforzar prerrequisito: ${pendingPrerequisites[0].title}`,
      reason: "Asegura la base antes de avanzar a temas dependientes.",
      href: `#lesson/${pendingPrerequisites[0].id}`,
      cta: "Repasar base",
    });
  }
  if (weaknesses.length) {
    recommendations.push({
      priority: "alta",
      title: `Subir dominio en: ${weaknesses[0].title}`,
      reason: `Nivel actual: ${weaknesses[0].label}. Completa práctica + variante paramétrica.`,
      href: `#lesson/${weaknesses[0].lessonId}`,
      cta: "Abrir lección",
    });
  }
  if (recurrentErrors.length) {
    recommendations.push({
      priority: "media",
      title: "Resolver diagnóstico en Centro de Exámenes FI",
      reason: "Se detectaron errores pendientes de recuperación en tu historial.",
      href: "#exam-center",
      cta: "Ir a Recuperación",
    });
  }
  recommendations.push({
    priority: "media",
    title: "Comprobar transferencia con el Generador V14",
    reason: "Resolver variantes nuevas te lleva del nivel Independiente al nivel Transferencia.",
    href: "#generator",
    cta: "Generar ejercicio",
  });

  const studyPlan = weaknesses.slice(0, 4).map((w, idx) => ({
    step: idx + 1,
    lessonId: w.lessonId,
    title: w.title,
    currentLevel: w.label,
    targetAction: w.level === 0 ? "Recorrer idea + ejemplo" : w.level <= 2 ? "Completar práctica guiada" : "Resolver variante en Generador o Centro de Exámenes",
    estimatedMinutes: w.level === 0 ? 15 : 10,
  }));

  return {
    activeCourse: { id: activeCourse.id, title: activeCourse.title, group: activeCourse.group },
    activeMasteryPct,
    examReadinessEstimatePct: activeMasteryPct,
    honestyNotice: ADAPTIVE_HONESTY_NOTICE,
    levelDistribution,
    areaMap,
    activeLessons,
    strengths,
    weaknesses,
    pendingPrerequisites,
    recurrentErrors,
    evolution,
    recommendations,
    studyPlan,
    xpNote: "La experiencia (XP) reconoce constancia; el dominio mostrado arriba se calcula solo con evidencia de aprendizaje.",
  };
}
