import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { initial, validateProgress } from "../dist/js/progress.js";
import { lessons, findLesson } from "../dist/js/content.js";
import { verify } from "../dist/js/math.js";
import { Q01_MOODS, q01Mascot, q01Coach } from "../dist/js/ui/mascot-q01.js";
import { v13LabCatalog, v13LabModel, v13LabRender } from "../dist/js/ui/labs-v13.js";
import { analyzeEquation, renderEquationAnatomy } from "../dist/js/engines/equation-anatomy-v13.js";
import { getLessonVisualSpec, getVisualAuditSummary } from "../dist/js/engines/visual-lesson-map-v13.js";
import { PREUNIV_MODULES, renderPreunivVisual } from "../dist/js/engines/preuniv-v13.js";
import { detectKnowledgeGaps } from "../dist/js/engines/from-zero-engine-v13.js";
import {
  EXAM_TIME_BUDGETS,
  HONESTY_NOTICE,
  buildExamDiagnosticPool,
  generateExamStudyPlan,
} from "../dist/js/engines/exam-tomorrow-engine-v13.js";
import { diagnoseMistake, renderVisualErrorSvg } from "../dist/js/engines/misconception-engine.js";
import { getUnitBossSpec, getUnlockableExperiments } from "../dist/js/engines/gamification-engine.js";
import { lessonV9 } from "../dist/js/learning-v9.js";
import { fromZeroHubView, examTomorrowView } from "../dist/js/ui/views-v13.js";
import { createQuetzalServer } from "../server/index.mjs";

const stubViz = (id) => `<div class="visualization" data-simulation="${id}"><svg></svg></div>`;

test("V13 laboratorios insignia: 8 simulaciones con matemáticas exactas y SVG limpio", () => {
  assert.equal(v13LabCatalog.length, 8);

  // Riemann: integral of x^2 + 0.5 on [0, 2] = 8/3 + 1 = 3.6667
  const rie = v13LabModel("riemann", { rieN: 24, rieB: 2, rieMethod: 1, rieFn: 0 });
  assert.ok(Math.abs(rie.exact - (8 / 3 + 1)) < 1e-6);
  assert.ok(rie.err < 0.01);

  // Limits: f(x) = x + 2 for x != 2
  const lim = v13LabModel("limits", { limDx: 0.2, limEps: 0.5 });
  assert.ok(Math.abs(lim.fx - 4.2) < 1e-6);
  assert.equal(lim.insideBand, 1);

  // Matrix2D: det([[2,0],[0,2]]) = 4, orientation flip when det < 0
  assert.ok(Math.abs(v13LabModel("matrix2d", { matA: 2, matB: 0, matC: 0, matD: 2 }).det - 4) < 1e-6);
  assert.equal(v13LabModel("matrix2d", { matA: -1, matB: 0, matC: 0, matD: 1 }).flips, 1);

  // Incline: static equilibrium when tan(theta) <= mu
  const incStatic = v13LabModel("incline", { incTheta: 15, incMu: 0.5, incM: 5 });
  assert.equal(incStatic.slides, 0);
  assert.equal(incStatic.accel, 0);
  const incSlide = v13LabModel("incline", { incTheta: 45, incMu: 0.1, incM: 5 });
  assert.equal(incSlide.slides, 1);
  assert.ok(incSlide.accel > 5);

  // DC circuit: series vs parallel
  const ser = v13LabModel("dccircuit", { dcMode: 0, dcV: 12, dcR1: 4, dcR2: 8 });
  assert.equal(ser.Req, 12);
  assert.equal(ser.Itot, 1);
  const par = v13LabModel("dccircuit", { dcMode: 1, dcV: 12, dcR1: 6, dcR2: 6 });
  assert.equal(par.Req, 3);
  assert.equal(par.Itot, 4);

  // VSEPR: tetrahedral 109.5 vs bent H2O 104.5
  assert.equal(v13LabModel("vsepr", { vsDomains: 4, vsLone: 0 }).angle, 109.5);
  assert.equal(v13LabModel("vsepr", { vsDomains: 4, vsLone: 2 }).angle, 104.5);

  // Monte Carlo / Binomial: mu = n*p
  const mc = v13LabModel("montecarlo", { mcN: 20, mcP: 0.4 });
  assert.ok(Math.abs(mc.mu - 8) < 1e-6);

  // PV thermo: isobaric work >= isothermal work on expansion
  const pv = v13LabModel("pvthermo", { pvT: 300, pvV1: 2, pvV2: 6 });
  assert.ok(pv.Wisob > pv.Wisoth && pv.Wisoth > 0);

  for (const [id] of v13LabCatalog) {
    const html = v13LabRender(id);
    assert.match(html, /<svg/);
    assert.doesNotMatch(html, /<foreignObject/i, `Lab ${id} no debe emitir <foreignObject>`);
    assert.doesNotMatch(html, /\bNaN\b|\bundefined\b/);
  }
});

test("V13 cobertura visual 189/189 y anatomía de ecuaciones", () => {
  const audit = getVisualAuditSummary();
  assert.equal(audit.totalLessons, 189);
  assert.equal(audit.bespokeCount + audit.mappedCount, 189);
  assert.ok(audit.bespokeCount >= 25);
  for (const l of lessons) {
    assert.ok(getLessonVisualSpec(l)?.labId);
    assert.ok(analyzeEquation(l).length >= 2);
    assert.doesNotMatch(renderEquationAnatomy(l), /\bundefined\b|\bNaN\b/);
  }
});

test("V13 Modo Desde Cero: 9 módulos preuniversitarios verificables y detector de lagunas", () => {
  assert.equal(PREUNIV_MODULES.length, 9);
  for (const mod of PREUNIV_MODULES) {
    assert.match(renderPreunivVisual(mod.visualKind), /<svg/);
    for (const ex of mod.exercises) {
      assert.equal(verify(ex, String(ex.answer)).ok, true, ex.id);
    }
  }
  const s = initial();
  const gaps = detectKnowledgeGaps(s, "accumulation");
  assert.equal(gaps.hasGaps, true);
  assert.ok(gaps.missingPreuniv.length >= 2);
  assert.match(fromZeroHubView(s), /MODO DESDE CERO/);
});

test("V13 Modo Examen Mañana: presupuestos exactos, honestidad y diagnóstico por temario", () => {
  const s = initial();
  for (const b of EXAM_TIME_BUDGETS) {
    const plan = generateExamStudyPlan({
      careerSlug: "computacion",
      courseId: "calculo-diferencial-integral",
      budgetMinutes: b.minutes,
      level: "zero",
      state: s,
    });
    assert.equal(plan.totalMinutesCheck, b.minutes);
    assert.equal(plan.honestyNotice, HONESTY_NOTICE);
    assert.equal(plan.demonstratedReadinessPct, 0);
    assert.ok(plan.weakTopics.length >= 1);
  }
  const pool = buildExamDiagnosticPool("calculo-diferencial-integral", ["idea", "rules"], 4);
  assert.ok(pool.length >= 2 && pool.length <= 4);
  assert.match(examTomorrowView(s), /No garantiza aprobar el examen/);
});

test("V13 Q-01 protagonista (13 moods), error visual SVG, jefes de unidad y microlección A–J", () => {
  assert.equal(Q01_MOODS.length, 13);
  for (const mood of Q01_MOODS) {
    assert.match(q01Mascot({ mood }), new RegExp(`q01-mood-${mood}`));
  }
  assert.match(q01Coach({ mood: "pointing", title: "Mira esto", text: "Clave." }), /q01-coach-pointing/);

  const diag = diagnoseMistake({ id: "t-1", lesson: "idea", type: "number", answer: "5", hint: "Revisa signo." }, "-5");
  assert.equal(diag.category, "sign");
  assert.ok(diag.whyNotWorking.includes("-5"));
  assert.ok(diag.preunivLink?.id);
  assert.match(renderVisualErrorSvg(diag), /<svg/);

  const s = initial();
  const boss = getUnitBossSpec("calculo-diferencial-integral", 0, "Unidad 2.1", [{ id: "idea" }, { id: "rules" }], s);
  assert.equal(boss.bossId, "calculo-diferencial-integral::u0");
  assert.equal(getUnlockableExperiments(s).length, 5);

  const lHtml = lessonV9(findLesson("idea"), s, stubViz);
  assert.match(lHtml, /Pregunta inicial/);
  assert.match(lHtml, /Experimenta antes de memorizar/);
  assert.match(lHtml, /ANATOMÍA DE LA ECUACIÓN/);
  assert.doesNotMatch(lHtml, /\bundefined\b|\bNaN\b/);
});

test("V13 persistencia: acepta campos nuevos y rechaza corruptos", () => {
  const s = initial();
  s.workspace.examPlan = {
    careerSlug: "computacion",
    courseId: "calculo-diferencial-integral",
    budgetMinutes: 120,
    level: "zero",
    selectedLessonIds: ["idea", "rules"],
  };
  s.workspace.preuniv = { aritmetica: ["puarit-1", "puarit-2"] };
  s.workspace.bossesDefeated = ["calculo-diferencial-integral::u0"];
  assert.equal(validateProgress(s), true);

  const badBudget = structuredClone(s);
  badBudget.workspace.examPlan.budgetMinutes = 999;
  assert.equal(validateProgress(badBudget), false);
});

test("V13 backend API: /api/content/visual-audit y /api/profiles/:id/exam-plan", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "quetzal-v13-api-"));
  const server = createQuetzalServer({ dataDir: tmpDir });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  try {
    const audit = await fetch(`${base}/api/content/visual-audit`).then((r) => r.json());
    assert.equal(audit.version, "14.0.0");
    assert.equal(audit.totalLessons, 189);
    assert.equal(audit.totalLabsCatalog, 47);
    assert.equal(audit.preunivModules, 9);

    const prof = await fetch(`${base}/api/profiles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Emmy Noether", career: "computacion" }),
    }).then((r) => r.json());

    const ep = {
      careerSlug: "computacion",
      courseId: "algebra-lineal",
      budgetMinutes: 60,
      level: "zero",
      selectedLessonIds: ["lineartransform"],
    };
    const putRes = await fetch(`${base}/api/profiles/${prof.id}/exam-plan`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ep),
    });
    assert.equal(putRes.status, 200);

    const getRes = await fetch(`${base}/api/profiles/${prof.id}/exam-plan`).then((r) => r.json());
    assert.equal(getRes.examPlan.budgetMinutes, 60);
    assert.equal(getRes.examPlan.courseId, "algebra-lineal");
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
