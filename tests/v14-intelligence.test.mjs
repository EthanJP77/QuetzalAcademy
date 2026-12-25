import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { initial, validateProgress } from "../dist/js/progress.js?v=14.0.0";
import {
  verifyAlgebraicEquivalence,
  verifyWithUnits,
  verifyVector,
  verifyMatrix,
  verifySolutionSet,
  verifyODEResidual,
} from "../dist/js/engines/math-verifier-v14.js?v=14.0.0";
import {
  DCB_RIGHTS_NOTICE,
  getDcbInventorySummary,
  filterDcbRepository,
} from "../dist/js/engines/dcb-repository-v14.js?v=14.0.0";
import {
  MASTERY_LEVELS,
  evaluateLessonMastery,
  buildAcademicIntelligence,
} from "../dist/js/engines/adaptive-engine-v14.js?v=14.0.0";
import {
  PARAMETRIC_FAMILIES,
  generateProblem,
  ORIGIN_TAG,
} from "../dist/js/engines/parametric-generator-v14.js?v=14.0.0";
import {
  LEARN_PHASE_LABELS,
  FI_EXAM_PROBLEMS,
  buildRealExam,
  gradeRealExam,
  buildRecoveryActivities,
  parseImportedDocument,
} from "../dist/js/engines/exam-center-v14.js?v=14.0.0";
import {
  WHITEBOARD_PRESETS,
  renderWhiteboardVisual,
  checkWhiteboardStep,
} from "../dist/js/engines/whiteboard-v14.js?v=14.0.0";
import { Q01_ACTIONS, runQ01Action } from "../dist/js/engines/q01-tutor-v14.js?v=14.0.0";
import {
  AI_PROVIDERS,
  setSessionExternalConfig,
  getSessionExternalConfigStatus,
} from "../dist/js/core/ai-provider-v14.js?v=14.0.0";
import { v14LabCatalog, v14LabModel, v14LabRender } from "../dist/js/ui/labs-v14.js?v=14.0.0";
import { examCenterView, generatorView } from "../dist/js/ui/exam-center-ui-v14.js?v=14.0.0";
import { whiteboardView } from "../dist/js/ui/whiteboard-ui-v14.js?v=14.0.0";
import { intelligenceDashboardView } from "../dist/js/ui/intelligence-dashboard-v14.js?v=14.0.0";
import { q01TutorView } from "../dist/js/ui/q01-tutor-ui-v14.js?v=14.0.0";
import { createQuetzalServer } from "../server/index.mjs";

test("V14 motor matemático: equivalencia algebraica, SI, vectores, matrices, conjuntos y residuos EDO", () => {
  // Equivalencia algebraica con distinta sintaxis
  assert.equal(verifyAlgebraicEquivalence("2*(x+3)-4", "2*x+2").ok, true);
  assert.equal(verifyAlgebraicEquivalence("x^2-1", "(x-1)*(x+1)").ok, true);
  assert.equal(verifyAlgebraicEquivalence("x^2+1", "x^2+2").ok, false);

  // Unidades SI equivalentes y rechazo dimensional
  assert.equal(verifyWithUnits("500 cm", 5, "m").ok, true);
  assert.equal(verifyWithUnits("2 kN", 2000, "N").ok, true);
  assert.equal(verifyWithUnits("5 kg", 5, "m").ok, false);

  // Vectores y matrices
  assert.equal(verifyVector("[4, -12]", [4, -12]).ok, true);
  assert.equal(verifyVector("(4, -10)", [4, -12]).ok, false);
  assert.equal(verifyMatrix("[[1, 0], [0, 1]]", [[1, 0], [0, 1]]).ok, true);
  assert.equal(verifyMatrix("[[1, 2], [0, 1]]", [[1, 0], [0, 1]]).ok, false);

  // Conjuntos de soluciones (orden independiente)
  assert.equal(verifySolutionSet("3, -1", [-1, 3]).ok, true);
  assert.equal(verifySolutionSet("3, 2", [-1, 3]).ok, false);

  // Residuo de EDO: y'' + 4y = 0 -> cos(2*x) es solución, sin(x) no
  const odeSpec = { residualFn: (_x, y, _yp, ypp) => ypp + 4 * y };
  assert.equal(verifyODEResidual("cos(2*x)", odeSpec).ok, true);
  assert.equal(verifyODEResidual("sin(x)", odeSpec).ok, false);
});

test("V14 repositorio DCB: conteos reales, filtros y aviso de derechos", () => {
  const inv = getDcbInventorySummary();
  assert.equal(inv.examsTotal, 617);
  assert.equal(inv.seriesTotal, 112);
  assert.ok(inv.totalResources >= 1000);
  assert.match(DCB_RIGHTS_NOTICE, /no equivale a licencia abierta/i);

  const seriesOnly = filterDcbRepository({ docType: "series" });
  assert.equal(seriesOnly.length, 112);
  const finals = filterDcbRepository({ docType: "exam-final" });
  assert.ok(finals.length > 0);
});

test("V14 aprendizaje adaptativo: 7 niveles reales, sin confundir XP con dominio", () => {
  assert.equal(MASTERY_LEVELS.length, 7);
  const s = initial();
  s.xp = 9999; // XP alto sin evidencia NO debe marcar dominio
  const m0 = evaluateLessonMastery("idea", s);
  assert.equal(m0.level, 0);

  const intel = buildAcademicIntelligence(s);
  assert.equal(intel.activeMasteryPct, 0);
  assert.match(intel.honestyNotice, /no constituyen una garantía/i);
  assert.ok(intel.xpNote.includes("XP"));
});

test("V14 generador paramétrico: 16 familias en 8 dominios con etiqueta original", () => {
  assert.equal(PARAMETRIC_FAMILIES.length, 16);
  assert.equal(new Set(PARAMETRIC_FAMILIES.map((f) => f.domain)).size, 8);
  assert.match(ORIGIN_TAG, /Quetzal Academy/i);
  const p1 = generateProblem("alg-quadratic", 1);
  const p2 = generateProblem("alg-quadratic", 7);
  assert.notEqual(p1.formulaTex, p2.formulaTex);
  assert.equal(p1.hints.length >= 2, true);
});

test("V14 Centro de Exámenes FI: 10 problemas (14 fases), examen real, recuperación e importación editable", () => {
  assert.equal(LEARN_PHASE_LABELS.length, 14);
  assert.equal(FI_EXAM_PROBLEMS.length, 10);

  const exam = buildRealExam({ count: 5, durationMin: 15 });
  assert.equal(exam.pool.length, 5);
  const grade = gradeRealExam(exam);
  assert.equal(grade.total, 5);
  assert.equal(grade.score, 0);

  const s = initial();
  const rec = buildRecoveryActivities(s, grade.weakLessons);
  assert.ok(rec.length >= 1);

  const txtImport = parseImportedDocument({
    filename: "parcial.txt",
    mimeType: "text/plain",
    rawText: "1. Calcula la integral de x^2.\n2. Encuentra los autovalores de [[2,0],[0,3]].",
  });
  assert.equal(txtImport.ok, true);
  assert.equal(txtImport.detectedProblems.length, 2);

  const pdfEmpty = parseImportedDocument({
    filename: "escaneado.pdf",
    mimeType: "application/pdf",
    rawText: "",
  });
  assert.equal(pdfEmpty.ok, false);
  assert.match(pdfEmpty.notice, /no inventa|edita|pega/i);
});

test("V14 Pizarra científica y Tutor Q-01: 8 presets, 9 acciones y badge determinista explícito", async () => {
  assert.equal(WHITEBOARD_PRESETS.length, 8);
  for (const p of WHITEBOARD_PRESETS) {
    const svg = renderWhiteboardVisual(p.visualKind);
    assert.match(svg, /<svg/);
    assert.doesNotMatch(svg, /<foreignObject/i);
  }
  assert.equal(checkWhiteboardStep("2*(x+3)-4", "2*x+2").ok, true);
  assert.equal(checkWhiteboardStep("2*(x+3)-4", "2*x+6").ok, false);

  assert.equal(Q01_ACTIONS.length, 9);
  const s = initial();
  for (const a of Q01_ACTIONS) {
    const resp = await runQ01Action(a.id, s, { lessonId: "idea", userInput: "2*x" });
    assert.equal(resp.usedLLM, false);
    assert.match(resp.engineBadge, /determinista/i);
  }

  assert.ok(AI_PROVIDERS.some((p) => p.id === "ollama"));
  setSessionExternalConfig({ url: "https://example.invalid", model: "demo", apiKey: "secret-temp" });
  const status = getSessionExternalConfigStatus();
  assert.equal(status.hasKeyInMemory, true);
  assert.ok(!("apiKey" in status));
  setSessionExternalConfig({ url: "", model: "", apiKey: "" });
});

test("V14 laboratorios dedicados: 10 nuevos labs con ecuaciones reales y cero <foreignObject>", () => {
  assert.equal(v14LabCatalog.length, 10);
  // Verificaciones independientes de física y cálculo
  const rd = v14LabModel("rotdynamics", { rdTau: 10, rdM: 2, rdR: 0.5, rdShape: 0 });
  // I disco = 0.5 * 2 * 0.25 = 0.25 kg·m² -> alpha = 10 / 0.25 = 40 rad/s²
  assert.ok(Math.abs(rd.alpha - 40) < 1e-6);

  const ht = v14LabModel("heattransfer", { htK: 2, htA: 1, htL: 0.5, htDT: 25 });
  // A = 1 m² -> qDot = 2 * 1 * 25 / 0.5 = 100 W
  assert.ok(Math.abs(ht.qDot - 100) < 1e-6);

  const ck = v14LabModel("chemkin", { ckA0: 2, ckK: Math.LN2, ckT: 1 });
  // t1/2 = 1 s -> [A](1) = 1.0 M
  assert.ok(Math.abs(ck.halfLife - 1) < 1e-6);
  assert.ok(Math.abs(ck.conc - 1) < 1e-6);

  for (const [id] of v14LabCatalog) {
    const html = v14LabRender(id);
    assert.match(html, /<svg/);
    assert.doesNotMatch(html, /<foreignObject/i);
    assert.doesNotMatch(html, /\bNaN\b|\bundefined\b/);
  }
});

test("V14 vistas UI y seguridad de persistencia (prohíbe apiKey en localStorage)", () => {
  const s = initial();
  assert.equal(validateProgress(s), true);
  const bad = structuredClone(s);
  bad.workspace.v14 = { ...bad.workspace.v14, apiKey: "sk-forbidden" };
  assert.equal(validateProgress(bad), false);

  const views = [
    examCenterView(s, { mode: "catalog" }),
    examCenterView(s, { mode: "learn" }),
    examCenterView(s, { mode: "guided" }),
    examCenterView(s, { mode: "exam" }),
    examCenterView(s, { mode: "recovery" }),
    examCenterView(s, { mode: "series" }),
    examCenterView(s, { mode: "import" }),
    generatorView(s, {}),
    whiteboardView(s, {}),
    intelligenceDashboardView(s),
    q01TutorView(s, {}),
  ];
  for (const v of views) {
    assert.ok(v.length > 100);
    assert.doesNotMatch(v, /\bNaN\b|\bundefined\b/);
  }
});

test("V14 backend API: /api/content/dcb-catalog, /api/content/v14-summary y /api/ai/status", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "quetzal-v14-api-"));
  const server = createQuetzalServer({ dataDir: tmpDir });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  try {
    const dcb = await fetch(`${base}/api/content/dcb-catalog`).then((r) => r.json());
    assert.equal(dcb.summary.examsTotal, 617);
    assert.equal(dcb.summary.seriesTotal, 112);

    const v14s = await fetch(`${base}/api/content/v14-summary`).then((r) => r.json());
    assert.equal(v14s.version, "14.0.0");
    assert.equal(v14s.parametricFamilies, 16);
    assert.equal(v14s.fiExamProblems, 10);

    const ai = await fetch(`${base}/api/ai/status`).then((r) => r.json());
    assert.ok(Array.isArray(ai.providers));
    assert.equal(ai.requiresApiKey, false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
