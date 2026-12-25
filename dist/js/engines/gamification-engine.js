// Motor de gamificación con valor académico V12:
// Misiones diarias y semanales, racha flexible con escudo, 12 insignias de competencia
// y calendario real de actividad (heatmap de 12 semanas = 84 días).
import { today, streak } from "../progress.js?v=14.0.0";
import { catalog, lessons, allSeriesProblems } from "../content.js?v=14.0.0";

function lastNDaysKeys(n, now = new Date()) {
  const keys = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - i);
    keys.push(today(d));
  }
  return keys;
}

export function computeFlexibleStreak(days = {}, now = new Date()) {
  const strict = streak(days, now);
  // Count active days in the last 30 days to determine earned shields (1 per 5 consecutive base days, max 2)
  const shieldsEarned = Math.min(2, Math.floor(strict / 5));

  // Compute flexible streak allowing 1 missed day per earned shield (never invents fake study days)
  let d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let flex = 0;
  let graceUsed = 0;
  let shieldsAvailable = shieldsEarned;
  if (!days[today(d)]) d.setDate(d.getDate() - 1);

  let guard = 0;
  while (guard++ < 365) {
    const key = today(d);
    if (days[key] && (days[key].solved || 0) > 0) {
      flex++;
    } else if (days[key]) {
      flex++;
    } else if (shieldsAvailable > 0 && flex > 0) {
      shieldsAvailable--;
      graceUsed++;
    } else {
      break;
    }
    d.setDate(d.getDate() - 1);
  }

  return {
    strict,
    flexible: Math.max(strict, flex),
    shieldsEarned,
    graceUsed,
    shieldsRemaining: Math.max(0, shieldsEarned - graceUsed),
  };
}

export function getDailyMissions(state, now = new Date()) {
  const key = today(now);
  const solvedToday = state?.days?.[key]?.solved || 0;
  const goal = [3, 5, 8].includes(state?.workspace?.dailyGoal) ? state.workspace.dailyGoal : 3;
  const reviewMasteredToday = Object.values(state?.questions || {}).filter(
    (q) => q.lastReward === key && (q.level || 0) >= 2,
  ).length;
  const seriesInProgressOrDone = Object.values(state?.series || {}).filter(
    (p) => p.finished || (p.solved?.length || 0) > 0,
  ).length;

  return [
    {
      id: "daily-goal",
      title: `Completa ${goal} retos distintos`,
      progress: Math.min(solvedToday, goal),
      target: goal,
      done: solvedToday >= goal,
      rewardLabel: "+30 XP (bono diario)",
    },
    {
      id: "daily-retrieve",
      title: "Reafirma 1 reto con repetición espaciada",
      progress: Math.min(reviewMasteredToday, 1),
      target: 1,
      done: reviewMasteredToday >= 1,
      rewardLabel: "Dominio activo",
    },
    {
      id: "daily-series",
      title: "Avanza al menos 1 paso en una serie guiada",
      progress: Math.min(seriesInProgressOrDone, 1),
      target: 1,
      done: seriesInProgressOrDone >= 1,
      rewardLabel: "Transferencia",
    },
  ];
}

export function getWeeklyMissions(state, now = new Date()) {
  const weekKeys = new Set(lastNDaysKeys(7, now));
  const activeDays = [...weekKeys].filter((k) => (state?.days?.[k]?.solved || 0) > 0).length;
  const solvedWeek = [...weekKeys].reduce((n, k) => n + (state?.days?.[k]?.solved || 0), 0);
  const seriesDone = Object.values(state?.series || {}).filter((p) => p?.finished).length;

  const courseGroup = new Map(catalog.courses.map((c) => [c.id, c.group]));
  const areasTouched = new Set();
  for (const [lid, done] of Object.entries(state?.lessons || {})) {
    if (!done) continue;
    const l = lessons.find((x) => x.id === lid);
    const g = l ? courseGroup.get(l.subjectIds?.[0]) : null;
    if (g) areasTouched.add(g);
  }

  return [
    {
      id: "weekly-days",
      title: "Estudia en 3 días distintos esta semana",
      progress: Math.min(activeDays, 3),
      target: 3,
      done: activeDays >= 3,
      rewardLabel: "Constancia semanal",
    },
    {
      id: "weekly-solved",
      title: "Resuelve 10 retos en los últimos 7 días",
      progress: Math.min(solvedWeek, 10),
      target: 10,
      done: solvedWeek >= 10,
      rewardLabel: "Práctica sostenida",
    },
    {
      id: "weekly-areas",
      title: "Completa lecciones en 2 áreas distintas",
      progress: Math.min(areasTouched.size, 2),
      target: 2,
      done: areasTouched.size >= 2,
      rewardLabel: "Integración DCB",
    },
    {
      id: "weekly-series",
      title: "Termina 1 serie guiada paso a paso",
      progress: Math.min(seriesDone, 1),
      target: 1,
      done: seriesDone >= 1,
      rewardLabel: "Procedimiento completo",
    },
  ];
}

export function evaluateBadges(state, now = new Date()) {
  const solvedCount = Object.values(state?.questions || {}).filter((q) => q.earned).length;
  const masteredCount = Object.values(state?.questions || {}).filter((q) => (q.level || 0) >= 2).length;
  const completedLessons = Object.keys(state?.lessons || {}).filter((id) => state.lessons[id]);
  const seriesDone = Object.values(state?.series || {}).filter((p) => p?.finished).length;
  const diagCount = Object.keys(state?.workspace?.diagnostic || {}).length;
  const s = streak(state?.days || {}, now);

  const courseGroup = new Map(catalog.courses.map((c) => [c.id, c.group]));
  const byGroup = { matematicas: 0, aplicadas: 0, fisica: 0, quimica: 0 };
  for (const lid of completedLessons) {
    const l = lessons.find((x) => x.id === lid);
    const g = l ? courseGroup.get(l.subjectIds?.[0]) : null;
    if (g && byGroup[g] !== undefined) byGroup[g]++;
  }

  return [
    { id: "first-flight", title: "Primer despegue", desc: "Resuelve tu primer reto verificable.", earned: solvedCount >= 1, icon: "spark" },
    { id: "streak-3", title: "Constancia", desc: "Estudia 3 días consecutivos.", earned: s >= 3, icon: "flame" },
    { id: "curious-mind", title: "Mente curiosa", desc: "Completa 5 microlecciones.", earned: completedLessons.length >= 5, icon: "book" },
    { id: "under-pressure", title: "Bajo presión", desc: "Logra 80% o más en un simulacro.", earned: (state?.exams || []).some((e) => e.score / e.total >= 0.8), icon: "clock" },
    { id: "math-explorer", title: "Explorador matemático", desc: "Completa 3 lecciones de Matemáticas.", earned: byGroup.matematicas >= 3, icon: "equal" },
    { id: "model-architect", title: "Arquitecto de modelos", desc: "Completa 2 lecciones de Ciencias aplicadas.", earned: byGroup.aplicadas >= 2, icon: "layers" },
    { id: "exp-physicist", title: "Físico riguroso", desc: "Completa 2 lecciones de Física.", earned: byGroup.fisica >= 2, icon: "orbit" },
    { id: "chem-builder", title: "Químico analítico", desc: "Completa 2 lecciones de Química y biología.", earned: byGroup.quimica >= 2, icon: "lab" },
    { id: "series-master", title: "Constructor de series", desc: "Completa 3 series guiadas sin ver solución.", earned: seriesDone >= 3, icon: "route" },
    { id: "diag-clear", title: "Brújula clara", desc: "Realiza al menos 1 diagnóstico conceptual.", earned: diagCount >= 1, icon: "peak" },
    { id: "active-recall", title: "Memoria firme", desc: "Reafirma 10 retos en nivel de dominio ≥ 2.", earned: masteredCount >= 10, icon: "refresh" },
    { id: "elite-flight", title: "Vuelo de élite", desc: "Acumula 1,000 XP o completa 15 lecciones.", earned: (state?.xp || 0) >= 1000 || completedLessons.length >= 15, icon: "award" },
  ];
}

export function buildActivityCalendar(days = {}, weeks = 12, now = new Date()) {
  const totalDays = weeks * 7;
  const cells = [];
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - i);
    const key = today(d);
    const solved = days[key]?.solved || 0;
    const intensity = solved === 0 ? 0 : solved <= 1 ? 1 : solved <= 3 ? 2 : solved <= 6 ? 3 : 4;
    cells.push({ date: key, solved, intensity });
  }
  return {
    weeks,
    totalDays,
    activeDays: cells.filter((c) => c.solved > 0).length,
    totalSolved: cells.reduce((n, c) => n + c.solved, 0),
    cells,
  };
}

export function getUnitBossSpec(courseId, unitIndex, unitTitle, unitLessons = [], state = {}) {
  const bossId = `${courseId}::u${unitIndex}`;
  const lessonIds = unitLessons.map((l) => l.id);
  const completedCount = lessonIds.filter((id) => state?.lessons?.[id]).length;
  const defeated = Array.isArray(state?.workspace?.bossesDefeated)
    ? state.workspace.bossesDefeated.includes(bossId)
    : false;
  return {
    bossId,
    courseId,
    unitIndex,
    unitTitle,
    lessonIds,
    completedCount,
    totalLessons: lessonIds.length,
    recommendedReady: completedCount >= Math.max(1, Math.floor(lessonIds.length * 0.5)),
    defeated,
    challengeCount: Math.min(5, Math.max(3, lessonIds.length)),
  };
}

export function getUnlockableExperiments(state = {}) {
  const completedLessons = Object.values(state?.lessons || {}).filter(Boolean).length;
  const seriesDone = Object.values(state?.series || {}).filter((p) => p?.finished).length;
  const bosses = Array.isArray(state?.workspace?.bossesDefeated)
    ? state.workspace.bossesDefeated.length
    : 0;
  return [
    { id: "riemann", title: "Sumas de Riemann", requirement: "1 lección completada", unlocked: completedLessons >= 1 },
    { id: "matrix2d", title: "Transformación 2×2", requirement: "2 lecciones completadas", unlocked: completedLessons >= 2 },
    { id: "incline", title: "Plano inclinado y fricción", requirement: "3 lecciones completadas", unlocked: completedLessons >= 3 },
    { id: "dccircuit", title: "Circuito DC Ohm-Kirchhoff", requirement: "1 serie guiada completada", unlocked: seriesDone >= 1 },
    { id: "pvthermo", title: "Diagrama P-V termodinámico", requirement: "1 Jefe de unidad superado", unlocked: bosses >= 1 },
  ];
}
