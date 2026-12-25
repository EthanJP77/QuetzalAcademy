// Esquema versionado V11:
// career -> plan/cohort -> semester -> subject -> unit -> competency -> lesson -> activity -> masteryEvidence
import {
  catalog,
  lessons,
  courseLessons,
  findLesson,
  allTeachingGuides,
  allSeriesProblems,
} from "./content.js?v=14.0.0";
import { today } from "./progress.js?v=14.0.0";
import { academicPlans, getCareerBySlug } from "./plans-data.js?v=14.0.0";

export const V14_VERSION = "14.0.0";
export const V13_VERSION = V14_VERSION;
export const V12_VERSION = V14_VERSION;
export const V11_VERSION = V14_VERSION;
export const V10_VERSION = V14_VERSION;
export const STORAGE_KEY = "quetzal-academy-v5";
export const PILOT_COURSE_ID = "calculo-diferencial-integral";

export const DERIVATIVE_SECTIONS = [
  {
    id: "cdi-2-1",
    code: "2.1",
    title: "2.1 · La derivada y sus interpretaciones",
    lessonIds: ["idea", "rules", "chain", "implicit", "parametric", "higher"],
    note: "Incluye ampliaciones didácticas: cuatro pasos, derivación implícita y paramétrica.",
  },
  {
    id: "cdi-2-2",
    code: "2.2",
    title: "2.2 · Regla de L’Hôpital",
    lessonIds: ["lhopital"],
    note: "Diagnóstico de formas indeterminadas y comprobación de hipótesis.",
  },
  {
    id: "cdi-2-3",
    code: "2.3",
    title: "2.3 · Tangente, normal y razones relacionadas",
    lessonIds: ["tangent", "shadow", "cone"],
    note: "Geometría local y razones de cambio con unidades.",
  },
  {
    id: "cdi-2-4",
    code: "2.4",
    title: "2.4 · Variación y optimización",
    lessonIds: ["theorems", "analysis", "extrema", "optimization"],
    note: "Rolle se incluye como caso particular y apoyo al Teorema del Valor Medio.",
  },
];

export const DERIVATIVE_LESSON_IDS = DERIVATIVE_SECTIONS.flatMap(
  (sec) => sec.lessonIds,
);

// Paleta vibrante accesible para el sistema claro/oscuro V11 (sin verde pantano)
export const AREA_STYLES = {
  matematicas: {
    id: "matematicas",
    label: "Matemáticas",
    accent: "#008B87",
    accentDark: "#16BDB3",
    soft: "rgba(0, 139, 135, 0.10)",
    symbol: "∑",
  },
  aplicadas: {
    id: "aplicadas",
    label: "Ciencias aplicadas",
    accent: "#0284C7",
    accentDark: "#38BDF8",
    soft: "rgba(2, 132, 199, 0.10)",
    symbol: "↗",
  },
  fisica: {
    id: "fisica",
    label: "Física",
    accent: "#D97706",
    accentDark: "#FBBF24",
    soft: "rgba(217, 119, 6, 0.11)",
    symbol: "λ",
  },
  quimica: {
    id: "quimica",
    label: "Química y biología",
    accent: "#E04F5F",
    accentDark: "#FB7185",
    soft: "rgba(224, 79, 95, 0.10)",
    symbol: "◌",
  },
};

export const SCHEMAS = {
  career: {
    slug: "string (15 licenciaturas oficiales FI-UNAM)",
    code: "string (clave oficial UNAM)",
    name: "string",
    division: "DIMeI | DICyG | DIE | DICT",
    planIds: "string[]",
  },
  plan: {
    id: "string (ej. civil-2026, computacion-2023)",
    careerSlug: "string",
    plan: "string (año de plan)",
    semesterCount: "number (real: 9 o 10)",
    totalCredits: "number",
    verification: "verified | pending",
    officialPrerequisites: "OfficialPrerequisite[]",
  },
  semester: {
    number: "number",
    courses: "PlanCourse[]",
  },
  subject: {
    id: "string (ID estable del catálogo DCB)",
    title: "string",
    group: "matematicas | aplicadas | fisica | quimica",
    isPilot: "boolean",
    coverageNote: "string",
    programUrl: "string",
    units: "Unit[]",
  },
  unit: {
    id: "string",
    code: "string",
    title: "string",
    note: "string | null",
    lessons: "LessonNode[]",
  },
  competency: {
    id: "string",
    title: "string",
    tag: "string",
    hasExtendedGuide: "boolean",
    prerequisiteIds: "string[]",
  },
  lesson: {
    id: "string (/^[a-z]+$/)",
    subjectIds: "string[]",
    title: "string",
    duration: "number",
    stages: ["La idea", "Un ejemplo", "Tu turno"],
    levels: ["zero", "normal", "exam"],
    seriesLinks: "SeriesLink[]",
    careerApplications: "string[]",
    selfCheckRubric: "string[]",
  },
  activity: {
    id: "string",
    kind: "choice | blocks | expr | number",
    lessonId: "string",
    source: "lesson | series | challenge | diagnostic",
  },
  prerequisite: {
    fromLessonId: "string",
    requiresLessonId: "string",
    kind: "recommended | official",
  },
  masteryEvidence: {
    storageKey: STORAGE_KEY,
    schemaVersion: 5,
    xp: "number",
    dailyGoal: "3 | 5 | 8",
    lessons: "Record<lessonId, boolean>",
    questions: "Record<questionId, QuestionProgress>",
    series: "Record<seriesId, SeriesProgress>",
    diagnostic: "Record<courseId, DiagnosticRecord>",
  },
  progress: {
    storageKey: STORAGE_KEY,
    schemaVersion: 5,
    theme: "light | dark | system",
    xp: "number",
    dailyGoal: "3 | 5 | 8",
  },
};

export function getAreaStyle(groupId) {
  return AREA_STYLES[groupId] || AREA_STYLES.matematicas;
}

export function getLessonSeriesLinks(lessonId) {
  return allSeriesProblems
    .filter((p) => p.lessonId === lessonId)
    .map((p) => ({
      id: p.id,
      number: p.number,
      title: p.title,
      topic: p.topic,
      subjectId: p.subjectId,
      stepsCount: p.steps.length,
      reference: p.source.reference,
    }));
}

function lessonNodeFromData(lesson, state) {
  const qIds = lesson.questions.map((q) => q.id);
  const solvedQuestions = qIds.filter((id) => state?.questions?.[id]?.earned).length;
  const masteredQuestions = qIds.filter((id) => (state?.questions?.[id]?.level || 0) >= 2).length;
  const learning = state?.workspace?.learning?.[lesson.id];
  const completed = Boolean(state?.lessons?.[lesson.id]);
  const started = Boolean(
    learning &&
      ((learning.stage || 0) > 0 ||
        (learning.read || 0) > 0 ||
        (learning.revealed || 1) > 1 ||
        learning.check !== null),
  );
  const status = completed
    ? "completed"
    : started || solvedQuestions > 0
      ? "in_progress"
      : "available";
  const guide = allTeachingGuides[lesson.id];
  return {
    id: lesson.id,
    title: lesson.title,
    tag: lesson.tag,
    program: lesson.program || "",
    duration: lesson.duration,
    hasExtendedGuide: Boolean(guide),
    prerequisiteIds: guide?.prerequisiteLessonIds || [],
    seriesLinks: getLessonSeriesLinks(lesson.id),
    questionCount: qIds.length,
    solvedQuestions,
    masteredQuestions,
    masteryPct: qIds.length ? Math.round((100 * masteredQuestions) / qIds.length) : 0,
    status,
    stage: learning?.stage || 0,
    read: learning?.read || 0,
    revealed: learning?.revealed || 1,
    checkAnswered: learning ? learning.check !== null : false,
    careerApplications: lesson.careerApplications || [],
  };
}

/**
 * Proyecta cualquier asignatura DCB en unidades temáticas reales.
 * En CDI preserva los cuatro apartados cotejados 2.1–2.4 y añade los temas 1, 3 y 4.
 */
export function buildSubjectSchema(courseId, state) {
  const course = catalog.courses.find((c) => c.id === courseId);
  if (!course) return null;
  const ls = courseLessons(course.id);
  const isPilot = course.id === PILOT_COURSE_ID;
  let units = [];
  let extraLessons = [];

  if (isPilot) {
    units = DERIVATIVE_SECTIONS.map((sec) => ({
      id: sec.id,
      code: sec.code,
      title: sec.title,
      note: sec.note || null,
      lessons: sec.lessonIds
        .map((id) => findLesson(id))
        .filter(Boolean)
        .map((l) => lessonNodeFromData(l, state)),
    }));
    const pilotSet = new Set(DERIVATIVE_LESSON_IDS);
    const rest = ls.filter((l) => !pilotSet.has(l.id));
    const grouped = new Map();
    for (const l of rest) {
      const uid = l.unitId || `${course.id}-foundations`;
      const utitle = l.unitTitle || "Fundamentos complementarios";
      if (!grouped.has(uid)) grouped.set(uid, { id: uid, title: utitle, lessons: [] });
      grouped.get(uid).lessons.push(lessonNodeFromData(l, state));
    }
    let idx = 1;
    for (const g of grouped.values()) {
      extraLessons.push(...g.lessons);
      units.push({
        id: g.id,
        code: `T${idx++}`,
        title: g.title,
        note: "Microlecciones complementarias fuera del apartado 2.1–2.4.",
        lessons: g.lessons,
        isExtra: true,
      });
    }
  } else {
    const grouped = new Map();
    for (const l of ls) {
      const uid = l.unitId || `${course.id}-base`;
      const utitle = l.unitTitle || "Núcleo de fundamentos";
      if (!grouped.has(uid)) {
        grouped.set(uid, { id: uid, title: utitle, lessons: [] });
      }
      grouped.get(uid).lessons.push(lessonNodeFromData(l, state));
    }
    let idx = 1;
    for (const g of grouped.values()) {
      units.push({
        id: g.id,
        code: `U${idx++}`,
        title: g.title,
        note: null,
        lessons: g.lessons,
      });
    }
  }

  return {
    id: course.id,
    title: course.title,
    group: course.group,
    area: getAreaStyle(course.group),
    isPilot,
    coverageNote:
      course.coverageNote ||
      "Ruta modular con microlecciones interactivas, guías de tres niveles y práctica verificable. Consulta el programa oficial para el temario completo.",
    programUrl: course.programUrl || course.sourceUrl,
    topics: course.topics || [],
    units,
    extraLessons,
    totalLessons: ls.length,
    totalQuestions: ls.reduce((n, l) => n + l.questions.length, 0),
    seriesCount: allSeriesProblems.filter((p) => p.subjectId === course.id).length,
  };
}

export function createProgressSnapshot(state, now = new Date()) {
  const day = today(now);
  const completedLessons = Object.keys(state?.lessons || {}).filter((id) => state.lessons[id]);
  const masteredQuestions = Object.entries(state?.questions || {})
    .filter(([, q]) => (q?.level || 0) >= 2)
    .map(([id]) => id);
  const career = getCareerBySlug(state?.workspace?.career || "");
  return {
    productVersion: V11_VERSION,
    storageKey: STORAGE_KEY,
    schemaVersion: state?.version || 5,
    exportedAt: now.toISOString(),
    theme: state?.workspace?.theme || "light",
    xp: state?.xp || 0,
    dailyGoal: [3, 5, 8].includes(state?.workspace?.dailyGoal) ? state.workspace.dailyGoal : 3,
    todaySolved: state?.days?.[day]?.solved || 0,
    completedLessons,
    masteredQuestionsCount: masteredQuestions.length,
    activeCareer: career?.slug || "",
    activePlan: state?.workspace?.plan || "",
    activeSemester: state?.workspace?.semester || 1,
    activeSubject: state?.workspace?.subject || PILOT_COURSE_ID,
    totalCareersInCatalog: academicPlans.careers.length,
    totalVerifiedPlansInCatalog: academicPlans.plans.length,
    totalLessonsInCatalog: lessons.length,
    totalSeriesInCatalog: allSeriesProblems.length,
    totalSeriesCompleted: Object.values(state?.series || {}).filter((p) => p?.finished).length,
  };
}
