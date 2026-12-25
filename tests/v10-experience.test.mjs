import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  initial,
  validateProgress,
  record,
  load,
  today,
} from "../dist/js/progress.js?v=10.0.1";
import {
  catalog,
  findLesson,
} from "../dist/js/content.js?v=10.0.1";
import {
  V10_VERSION,
  STORAGE_KEY,
  PILOT_COURSE_ID,
  DERIVATIVE_LESSON_IDS,
  AREA_STYLES,
  SCHEMAS,
  buildSubjectSchema,
  getLessonSeriesLinks,
  createProgressSnapshot,
} from "../dist/js/schema-v10.js?v=10.0.1";
import {
  DAILY_GOAL_OPTIONS,
  getDailyGoal,
  getDailyStatus,
  getReviewQueue,
  getLessonProgress,
  getCourseProgress,
  recommendNextAction,
  completePracticeSession,
  validateSession,
} from "../dist/js/study-engine-v10.js?v=10.0.1";
import {
  quetzalGuide,
  dailyGoalCard,
  expeditionMap,
  lessonProgressBar,
  sessionResultView,
} from "../dist/js/components-v10.js?v=10.0.1";
import {
  homeV9,
  subjectsV9,
  practiceV9,
  toolsV9,
  courseV9,
} from "../dist/js/product-v9.js?v=10.0.1";
import { lessonV9 } from "../dist/js/learning-v9.js?v=10.0.1";
import { newSeriesProgress } from "../dist/js/series-v9.js?v=10.0.1";

const stubViz = () => "<div>modelo</div>";

test("V10 esquema: documentado, 38 materias, piloto CDI 2.1-2.4 y sin equivalencias inventadas", () => {
  assert.equal(V10_VERSION, "14.0.0");
  assert.equal(STORAGE_KEY, "quetzal-academy-v5");
  assert.equal(DERIVATIVE_LESSON_IDS.length, 14);
  for (const key of ["subject", "unit", "competency", "lesson", "activity", "prerequisite", "progress"]) {
    assert.ok(SCHEMAS[key], `Falta esquema ${key}`);
  }
  for (const area of ["matematicas", "aplicadas", "fisica", "quimica"]) {
    assert.ok(AREA_STYLES[area]?.accent, `Falta color de área ${area}`);
  }
  const s = initial();
  const cdi = buildSubjectSchema(PILOT_COURSE_ID, s);
  assert.ok(cdi.isPilot);
  assert.equal(cdi.units.filter((u) => !u.isExtra).length, 4);
  assert.equal(
    cdi.units.filter((u) => !u.isExtra).reduce((n, u) => n + u.lessons.length, 0),
    14,
  );
  // Cálculo y Geometría Analítica NO debe marcarse como el piloto CDI Tema 2
  const cyga = buildSubjectSchema("calculo-geometria", s);
  assert.equal(cyga.isPilot, false);
  assert.ok(cyga.totalLessons >= 2);
  // Las 38 materias se proyectan sin errores
  for (const c of catalog.courses) {
    const schema = buildSubjectSchema(c.id, s);
    assert.ok(schema && schema.totalLessons >= 2, c.id);
  }
  // Vínculos con la Serie 2
  assert.ok(getLessonSeriesLinks("shadow").length >= 1);
  assert.ok(getLessonSeriesLinks("optimization").length >= 1);
  assert.ok(getLessonSeriesLinks("cone").length >= 1);
});

test("V10 snapshot: proyección serializable lista para sincronización futura", () => {
  const s = initial();
  record(s, "idea-1", { correct: true, now: Date.now() });
  s.lessons.idea = true;
  s.workspace.dailyGoal = 5;
  s.workspace.plan = "computacion-2023";
  s.workspace.semester = 3;
  const snap = createProgressSnapshot(s);
  assert.equal(snap.productVersion, "14.0.0");
  assert.equal(snap.storageKey, "quetzal-academy-v5");
  assert.equal(snap.dailyGoal, 5);
  assert.equal(snap.activePlan, "computacion-2023");
  assert.equal(snap.activeSemester, 3);
  assert.deepEqual(snap.completedLessons, ["idea"]);
  assert.equal(JSON.parse(JSON.stringify(snap)).dailyGoal, 5);
});

test("V10 objetivo diario configurable: 3, 5 y 8 retos + bono único al cumplir meta", () => {
  assert.deepEqual(DAILY_GOAL_OPTIONS, [3, 5, 8]);
  const s = initial();
  assert.equal(getDailyGoal(s), 3);
  s.workspace.dailyGoal = 5;
  assert.equal(getDailyGoal(s), 5);
  const now = Date.parse("2026-12-24T12:00:00Z");
  const baseXp1 = record(s, "idea-1", { correct: true, now });
  const baseXp2 = record(s, "idea-2", { correct: true, now });
  const baseXp3 = record(s, "idea-3", { correct: true, now });
  assert.equal(baseXp1, 20);
  assert.equal(baseXp2, 20);
  assert.equal(baseXp3, 20, "Con meta 5, el 3er reto no entrega aún el bono diario.");
  assert.equal(getDailyStatus(s, new Date(now)).completed, false);
  assert.equal(getDailyStatus(s, new Date(now)).remaining, 2);

  record(s, "rules-1", { correct: true, now });
  const fifthXp = record(s, "rules-2", { correct: true, now });
  assert.equal(fifthXp, 50, "Al completar 5 retos distintos otorga 20 + 30 XP de bono.");
  assert.equal(getDailyStatus(s, new Date(now)).completed, true);
  assert.equal(getDailyStatus(s, new Date(now)).rewardEarned, true);

  // Un 6to reto no vuelve a otorgar el bono diario
  const sixthXp = record(s, "rules-3", { correct: true, now });
  assert.equal(sixthXp, 20);
});

test("V10 persistencia: respaldos V8/V9 sin campos V10 migran y valores corruptos se rechazan", () => {
  const s = initial();
  s.workspace.dailyGoal = 8;
  s.workspace.reducedMotion = true;
  s.workspace.seriesTopic = "Optimización";
  s.workspace.returnTo = "series/shadowwalk";
  assert.ok(validateProgress(s));

  globalThis.localStorage = { getItem: () => JSON.stringify(s) };
  const loaded = load();
  assert.equal(loaded.workspace.dailyGoal, 8);
  assert.equal(loaded.workspace.reducedMotion, true);

  // Respaldo V9 sin campos nuevos
  const v9 = structuredClone(s);
  delete v9.workspace.dailyGoal;
  delete v9.workspace.reducedMotion;
  delete v9.workspace.seriesTopic;
  assert.ok(validateProgress(v9));
  globalThis.localStorage = { getItem: () => JSON.stringify(v9) };
  const migrated = load();
  assert.equal(migrated.workspace.dailyGoal, 3);
  assert.equal(migrated.workspace.reducedMotion, false);
  delete globalThis.localStorage;

  for (const mutate of [
    (x) => (x.workspace.dailyGoal = 4),
    (x) => (x.workspace.dailyGoal = "5"),
    (x) => (x.workspace.reducedMotion = "yes"),
    (x) => (x.workspace.seriesTopic = "a".repeat(101)),
    (x) => (x.workspace.returnTo = "r".repeat(121)),
  ]) {
    const bad = structuredClone(s);
    mutate(bad);
    assert.equal(validateProgress(bad), false);
  }
});

test("V10 sesión persistente: valida activas, finalizadas y rechaza corruptas", () => {
  const active = {
    lesson: "idea",
    mode: "practice",
    pool: ["idea-1", "idea-2", "idea-3"],
    index: 1,
    value: "x",
    blocks: [],
    xp: 20,
    correct: 1,
    attempts: 2,
    wrongTotal: 1,
    wrongIds: ["idea-1"],
    lessonBonusAwarded: false,
    finished: false,
  };
  assert.equal(validateSession(active), true);

  const finished = {
    ...active,
    index: 2,
    correct: 3,
    attempts: 4,
    lessonBonusAwarded: true,
    finished: true,
  };
  assert.equal(validateSession(finished), true);

  assert.equal(validateSession({ ...active, index: 3, finished: false }), false);
  assert.equal(validateSession({ ...active, pool: ["no-existe"] }), false);
  assert.equal(validateSession({ ...active, lesson: "no-existe" }), false);
  assert.equal(validateSession({ ...active, xp: -5 }), false);
  assert.equal(validateSession({ ...active, attempts: "uno" }), false);
  assert.equal(validateSession({ ...active, lessonBonusAwarded: "true" }), false);
});

test("V10 unicidad de XP: completar lección es idempotente y challenge/transfer no completan lección", () => {
  const s = initial();
  const sess = {
    lesson: "idea",
    mode: "practice",
    pool: ["idea-1", "idea-2", "idea-3"],
    index: 2,
    value: "",
    blocks: [],
    xp: 48,
    correct: 3,
    attempts: 4,
    wrongTotal: 1,
    wrongIds: ["idea-1"],
    lessonBonusAwarded: false,
    finished: false,
  };
  const bonus1 = completePracticeSession(s, sess);
  assert.equal(bonus1, 20);
  assert.equal(s.lessons.idea, true);
  assert.equal(s.xp, 20);
  assert.equal(sess.xp, 68);
  assert.equal(sess.finished, true);
  assert.equal(sess.lessonBonusAwarded, true);

  // Recarga o segunda llamada no duplica XP
  const bonus2 = completePracticeSession(s, sess);
  assert.equal(bonus2, 0);
  assert.equal(s.xp, 20);
  assert.equal(sess.xp, 68);

  // Reto de examen ("challenge") y transferencia ("transfer") NO marcan completa la lección
  const s2 = initial();
  const challenge = {
    lesson: "rules",
    mode: "challenge",
    pool: ["examchallengerules-1"],
    index: 0,
    xp: 20,
    correct: 1,
    finished: false,
  };
  assert.equal(completePracticeSession(s2, challenge), 0);
  assert.equal(Boolean(s2.lessons.rules), false);

  const transfer = {
    lesson: "shadow",
    mode: "transfer",
    pool: ["seriesshadowwalk-7"],
    index: 0,
    xp: 20,
    correct: 1,
    finished: false,
  };
  assert.equal(completePracticeSession(s2, transfer), 0);
  assert.equal(Boolean(s2.lessons.shadow), false);
});

test("V10 recomendaciones deterministas: initial, partial, recovered y repaso prioritario", () => {
  // 1. Estado inicial
  const s0 = initial();
  const r0 = recommendNextAction(s0, null);
  assert.equal(r0.homeState, "initial");
  assert.equal(r0.kind, "next_lesson");
  assert.equal(r0.href, "#lesson/idea");

  // 2. Sesión recuperada tiene máxima prioridad
  const activeSess = {
    lesson: "rules",
    mode: "practice",
    pool: ["rules-1", "rules-2"],
    index: 0,
    finished: false,
  };
  const rSess = recommendNextAction(s0, activeSess);
  assert.equal(rSess.homeState, "recovered");
  assert.equal(rSess.kind, "resume_session");
  assert.equal(rSess.href, "#session");

  // 3. Serie en curso tiene prioridad sobre lección nueva
  const sSer = initial();
  sSer.series = { shadowwalk: newSeriesProgress("guided") };
  const rSer = recommendNextAction(sSer, null);
  assert.equal(rSer.homeState, "recovered");
  assert.equal(rSer.kind, "resume_series");
  assert.equal(rSer.href, "#series/shadowwalk");

  // 4. Lección iniciada sin completar → estado parcial
  const sPart = initial();
  sPart.workspace.learning.chain = { stage: 1, revealed: 2, read: 2, check: 1 };
  const rPart = recommendNextAction(sPart, null);
  assert.equal(rPart.homeState, "partial");
  assert.equal(rPart.kind, "resume_lesson");
  assert.equal(rPart.href, "#lesson/chain");

  // 5. Repaso prioritario con >= 3 reactivos vencidos/con error
  const sRev = initial();
  const now = Date.now();
  record(sRev, "idea-1", { correct: false, now });
  record(sRev, "idea-2", { correct: false, now });
  record(sRev, "idea-3", { correct: false, now });
  assert.equal(getReviewQueue(sRev, now).length, 3);
  const rRev = recommendNextAction(sRev, null, now);
  assert.equal(rRev.kind, "spaced_review");
  assert.equal(rRev.action, "review");

  // 6. Progreso de lección y curso
  sRev.lessons.idea = true;
  const lp = getLessonProgress("idea", sRev);
  assert.equal(lp.status, "completed");
  assert.equal(lp.microProgress, 100);
  const cp = getCourseProgress(PILOT_COURSE_ID, sRev);
  assert.equal(cp.completedLessons, 1);
});

test("V10 componentes y vistas: sin undefined/NaN en estados inicial, parcial, recuperado y resultado", () => {
  const s = initial();
  s.workspace.plan = "aeroespacial-2023";
  s.workspace.semester = 1;
  s.workspace.myCourses = ["algebra", "calculo-geometria"];

  const htmls = [
    homeV9(s, null, null),
    homeV9(s, null, { ...newSeriesProgress("guided"), id: "shadowwalk" }),
    subjectsV9(s, "plan"),
    subjectsV9(s, "area"),
    practiceV9(s),
    toolsV9(),
    courseV9(s, PILOT_COURSE_ID, "learn", stubViz),
    courseV9(s, "algebra-lineal", "learn", stubViz),
    lessonV9(findLesson("shadow"), s, stubViz),
    quetzalGuide({ tone: "welcome", message: "Listo para empezar", detail: "Paso 1" }),
    dailyGoalCard({ dailyStatus: getDailyStatus(s), streakDays: 2 }),
    expeditionMap({ courseSchema: buildSubjectSchema(PILOT_COURSE_ID, s), tab: "learn" }),
    lessonProgressBar({
      progress: getLessonProgress("idea", s),
      stage: 0,
      readIndex: 0,
      totalParagraphs: 3,
      stepCount: 1,
      totalSteps: 4,
    }),
    sessionResultView({
      session: {
        lesson: "idea",
        mode: "practice",
        pool: ["idea-1", "idea-2", "idea-3"],
        correct: 3,
        attempts: 4,
        wrongIds: ["idea-1"],
        xp: 68,
        finished: true,
      },
      state: s,
      recommendation: recommendNextAction(s, null),
    }),
    sessionResultView({
      session: {
        lesson: "idea",
        mode: "practice",
        pool: ["idea-1", "idea-2", "idea-3"],
        correct: 3,
        attempts: 3,
        wrongIds: [],
        xp: 80,
        finished: true,
      },
      state: s,
      recommendation: recommendNextAction(s, null),
    }),
  ];

  for (const h of htmls) {
    assert.ok(h.length > 100);
    assert.doesNotMatch(h, /\bundefined\b|\bNaN\b/);
  }
  const sStage2 = structuredClone(s);
  sStage2.workspace.learning.shadow = { stage: 2, revealed: 1, read: 0, check: null };
  assert.match(lessonV9(findLesson("shadow"), sStage2, stubViz), /CONECTA CON SERIES GUIADAS/);
  assert.match(subjectsV9(s, "plan"), /Cubierta en DCB|Disponible/);
  assert.match(subjectsV9(s, "plan"), /Fuera del catálogo DCB|Pendiente/);
});

test("V12 coherencia de versión: sin referencias residuales a ?v=9.0.0, ?v=10.0.1 ni ?v=11.0.0 en dist/", () => {
  const walk = (dir) => {
    const out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = new URL(`${ent.name}${ent.isDirectory() ? "/" : ""}`, dir);
      if (ent.isDirectory()) {
        if (["data", "assets", "vendor"].includes(ent.name)) continue;
        out.push(...walk(full));
      } else if (/\.(js|mjs|html|css)$/.test(ent.name)) {
        out.push(full);
      }
    }
    return out;
  };
  const files = [
    new URL("../dist/index.html", import.meta.url),
    new URL("../dist/rangos.html", import.meta.url),
    new URL("../dist/sw.js", import.meta.url),
    ...walk(new URL("../dist/js/", import.meta.url)),
  ];
  for (const url of files) {
    const text = fs.readFileSync(url, "utf8");
    assert.doesNotMatch(text, /\?v=(9\.0\.0|10\.0\.1|11\.0\.0|12\.0\.0|13\.0\.0)/, `Quedó versión antigua en ${url.pathname}`);
  }
  const indexHtml = fs.readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
  assert.match(indexHtml, /v14\.css\?v=14\.0\.0/);
  const sw = fs.readFileSync(new URL("../dist/sw.js", import.meta.url), "utf8");
  assert.match(sw, /quetzal-v14\.0\.0/);
  assert.match(sw, /v14\.css\?v=14\.0\.0/);
  assert.match(sw, /study-engine-v11\.js\?v=14\.0\.0/);
  assert.match(sw, /schema-v11\.js\?v=14\.0\.0/);
  assert.match(sw, /components-v11\.js\?v=14\.0\.0/);
});
