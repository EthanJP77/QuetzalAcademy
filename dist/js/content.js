import { teachingGuides } from "./teaching-data.js?v=14.0.0";
import { teachingGuidesV11 } from "./teaching-v11.js?v=14.0.0";
import { seriesProblems } from "./series-data.js?v=14.0.0";
import { seriesProblemsV11 } from "./series-v11.js?v=14.0.0";
import { seriesProblemsV12 } from "./series-v12.js?v=14.0.0";
import { foundations } from "./foundations.js?v=14.0.0";
import { lessons as legacyLessons } from "./legacy-content.js?v=14.0.0";
import { catalog, newUnits } from "./curriculum-data.js?v=14.0.0";
import { v11Lessons } from "./v11-content-data.js?v=14.0.0";

export { catalog, teachingGuides, seriesProblems };
export const allTeachingGuides = { ...teachingGuidesV11, ...teachingGuides };
export const allSeriesProblems = [
  ...seriesProblems,
  ...seriesProblemsV11,
  ...seriesProblemsV12,
];

// Keep old question identifiers so previously earned progress survives expansion.
export const lessons = [
  ...legacyLessons.map((l) => ({
    ...l,
    subjectIds: ["calculo-diferencial-integral", "calculo-geometria"],
    ...foundations[l.id],
  })),
  ...newUnits,
  ...v11Lessons,
];

export const lessonQuestions = lessons.flatMap((l) =>
  l.questions.map((q) => ({ ...q, lesson: l.id })),
);

export const seriesQuestions = allSeriesProblems.flatMap((p) => [
  ...p.steps.map((s, i) => ({
    ...s.question,
    id: "series" + p.id + "-" + (i + 1),
    lesson: p.lessonId,
  })),
  {
    ...p.similar,
    id: "series" + p.id + "-" + (p.steps.length + 1),
    lesson: p.lessonId,
  },
]);

export const challengeQuestions = Object.entries(allTeachingGuides).map(
  ([id, g]) => ({
    ...g.levels.exam.challenge,
    id: "examchallenge" + id + "-1",
    lesson: id,
  }),
);

export const questions = [
  ...lessonQuestions,
  ...seriesQuestions,
  ...challengeQuestions,
];

const unitIndex = new Map(lessons.map((l) => [l.id, l])),
  questionIndex = new Map(questions.map((q) => [q.id, q]));

export const findLesson = (id) => unitIndex.get(id);
export const findQuestion = (id) => questionIndex.get(id);
export const courseLessons = (id) =>
  lessons.filter((l) => l.subjectIds.includes(id));
