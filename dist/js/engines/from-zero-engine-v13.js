// Motor de detección de lagunas y Ruta Desde Cero V13.
// Analiza el progreso REAL del estudiante (sin inventar dominio) y recomienda fundamentos previos.
import { findLesson, allTeachingGuides, catalog } from "../content.js?v=14.0.0";
import { PREUNIV_MODULES, getPreunivModule } from "./preuniv-v13.js?v=14.0.0";

const GROUP_PREUNIV = {
  matematicas: ["algebra_base", "funciones", "despejes"],
  aplicadas: ["algebra_base", "funciones", "despejes", "notacion"],
  fisica: ["despejes", "trigonometria", "unidades", "geometria"],
  quimica: ["fracciones", "despejes", "unidades", "notacion"],
};

export const COURSE_PREUNIV_MAP = Object.fromEntries(
  catalog.courses.map((c) => {
    const t = `${c.id} ${c.title}`.toLowerCase();
    if (/calculo-integral|ecuaciones-diferenciales|matematicas-avanzadas/.test(t)) {
      return [c.id, ["algebra_base", "funciones", "trigonometria", "notacion"]];
    }
    if (/calculo/.test(t)) {
      return [c.id, ["algebra_base", "funciones", "geometria", "trigonometria"]];
    }
    if (/algebra-lineal/.test(t)) {
      return [c.id, ["aritmetica", "despejes", "geometria", "notacion"]];
    }
    if (/algebra/.test(t)) {
      return [c.id, ["aritmetica", "fracciones", "algebra_base", "despejes"]];
    }
    if (/probabilidad|estadistica/.test(t)) {
      return [c.id, ["fracciones", "notacion", "funciones"]];
    }
    if (/mecanica|estatica|cinematica/.test(t)) {
      return [c.id, ["trigonometria", "despejes", "unidades", "geometria"]];
    }
    if (/electric|electromag/.test(t)) {
      return [c.id, ["despejes", "unidades", "fracciones", "trigonometria"]];
    }
    if (/termo|quimica|biologia/.test(t)) {
      return [c.id, ["fracciones", "despejes", "unidades"]];
    }
    return [c.id, GROUP_PREUNIV[c.group] || ["aritmetica", "algebra_base", "despejes"]];
  }),
);

export function getPreunivCompletion(state, modId) {
  const mod = getPreunivModule(modId);
  if (!mod) return { solved: 0, total: 0, done: false };
  const solvedList = Array.isArray(state?.workspace?.preuniv?.[modId])
    ? state.workspace.preuniv[modId]
    : [];
  const validSolved = mod.exercises.filter((e) => solvedList.includes(e.id)).length;
  return {
    solved: validSolved,
    total: mod.exercises.length,
    done: validSolved >= 2, // Demonstrating >=2/3 foundations marks module refreshed
  };
}

export function detectKnowledgeGaps(state, targetId) {
  const lesson = findLesson(targetId);
  const courseId = lesson ? lesson.subjectIds?.[0] : targetId;
  const requiredPreunivIds = COURSE_PREUNIV_MAP[courseId] || ["aritmetica", "algebra_base", "despejes"];

  const missingPreuniv = [];
  const readyPreuniv = [];
  for (const pid of requiredPreunivIds) {
    const mod = getPreunivModule(pid);
    if (!mod) continue;
    const comp = getPreunivCompletion(state, pid);
    if (comp.done) readyPreuniv.push({ ...mod, ...comp });
    else missingPreuniv.push({ ...mod, ...comp });
  }

  const missingPrereqLessons = [];
  const readyPrereqLessons = [];
  if (lesson) {
    const guide = allTeachingGuides[lesson.id];
    for (const prereqId of guide?.prerequisiteLessonIds || []) {
      const pl = findLesson(prereqId);
      if (!pl) continue;
      const done = Boolean(state?.lessons?.[prereqId]);
      if (done) readyPrereqLessons.push({ id: pl.id, title: pl.title });
      else missingPrereqLessons.push({ id: pl.id, title: pl.title });
    }
  }

  const totalChecks = requiredPreunivIds.length + (lesson ? (allTeachingGuides[lesson.id]?.prerequisiteLessonIds || []).length : 0);
  const metChecks = readyPreuniv.length + readyPrereqLessons.length;
  const readinessPct = totalChecks > 0 ? Math.round((100 * metChecks) / totalChecks) : 100;

  let recommendation = "Tienes buenas bases para avanzar directo a la experiencia visual.";
  if (missingPrereqLessons.length > 0 && missingPreuniv.length > 0) {
    recommendation = `Antes de entrar a fondo, conviene repasar «${missingPrereqLessons[0].title}» y el fundamento «${missingPreuniv[0].title}».`;
  } else if (missingPrereqLessons.length > 0) {
    recommendation = `Detectamos una lección previa sin completar: «${missingPrereqLessons[0].title}».`;
  } else if (missingPreuniv.length > 0) {
    recommendation = `Te sugerimos un repaso rápido de «${missingPreuniv[0].title}» (3 retos breves) antes de despegar.`;
  }

  return {
    targetId,
    courseId,
    readinessPct,
    hasGaps: missingPreuniv.length > 0 || missingPrereqLessons.length > 0,
    missingPreuniv,
    readyPreuniv,
    missingPrereqLessons,
    readyPrereqLessons,
    totalModules: PREUNIV_MODULES.length,
    recommendation,
  };
}
