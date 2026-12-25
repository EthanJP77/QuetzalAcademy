// Comprehensive V13 corpus, visual-learning, preuniv & exam-tomorrow validator
import fs from "node:fs";
import path from "node:path";
import {
  catalog,
  lessons,
  questions,
  allTeachingGuides,
  allSeriesProblems,
} from "../dist/js/content.js";
import { academicPlans } from "../dist/js/plans-data.js";
import { verify } from "../dist/js/math.js";
import { seriesProblemsV12 } from "../dist/js/series-v12.js";
import { allVariedReviewIds, reviewVariantV11 } from "../dist/js/review-v11.js";
import { Q01_MOODS, q01Mascot } from "../dist/js/ui/mascot-q01.js";
import { v12LabCatalog, v12LabModel, v12LabRender } from "../dist/js/ui/labs-v12.js";
import { v13LabCatalog, v13LabModel, v13LabRender } from "../dist/js/ui/labs-v13.js";
import { getLessonVisualSpec, getVisualAuditSummary } from "../dist/js/engines/visual-lesson-map-v13.js";
import { analyzeEquation, renderEquationAnatomy } from "../dist/js/engines/equation-anatomy-v13.js";
import { PREUNIV_MODULES, renderPreunivVisual } from "../dist/js/engines/preuniv-v13.js";
import { generateExamStudyPlan, EXAM_TIME_BUDGETS } from "../dist/js/engines/exam-tomorrow-engine-v13.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

// 1. Version hygiene: zero stale ?v=(9.0.0|10.0.1|11.0.0|12.0.0) in dist/
function scanVersions(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (["data", "assets", "vendor"].includes(ent.name)) continue;
      scanVersions(full);
    } else if (/\.(js|mjs|html|css)$/.test(ent.name)) {
      const txt = fs.readFileSync(full, "utf8");
      if (/\?v=(12\.0\.0|11\.0\.0|10\.0\.1|9\.0\.0)/.test(txt)) {
        fail(`Stale version query in ${path.relative(ROOT, full)}`);
      }
    }
  }
}
scanVersions(DIST);

// 2. Service worker precache integrity
const swTxt = fs.readFileSync(path.join(DIST, "sw.js"), "utf8");
if (!swTxt.includes("const CACHE='quetzal-v13.0.0';")) fail("sw.js cache is not quetzal-v13.0.0");
const mFiles = swTxt.match(/const FILES=(\[.*?\]);/);
if (!mFiles) fail("sw.js FILES array missing");
else {
  const swFiles = JSON.parse(mFiles[1]);
  for (const rel of swFiles) {
    if (rel === "./") continue;
    const clean = rel.replace(/^\.\//, "").split("?")[0];
    if (!fs.existsSync(path.join(DIST, clean))) fail(`sw.js missing file on disk: ${clean}`);
  }
  for (const required of [
    "./v13.css?v=13.0.0",
    "./js/ui/labs-v13.js?v=13.0.0",
    "./js/ui/views-v13.js?v=13.0.0",
    "./js/engines/equation-anatomy-v13.js?v=13.0.0",
    "./js/engines/visual-lesson-map-v13.js?v=13.0.0",
    "./js/engines/preuniv-v13.js?v=13.0.0",
    "./js/engines/from-zero-engine-v13.js?v=13.0.0",
    "./js/engines/exam-tomorrow-engine-v13.js?v=13.0.0",
  ]) {
    if (!swFiles.includes(required)) fail(`sw.js missing required V13 entry: ${required}`);
  }
}

// 3. Unique lesson IDs, regex, visual mapping, and equation anatomy
const lessonIds = new Set();
const validCourseIds = new Set(catalog.courses.map((c) => c.id));
for (const l of lessons) {
  if (!/^[a-z]+$/.test(l.id)) fail(`Invalid lesson id regex: ${l.id}`);
  if (lessonIds.has(l.id)) fail(`Duplicate lesson id: ${l.id}`);
  lessonIds.add(l.id);
  const spec = getLessonVisualSpec(l);
  if (!spec || !spec.labId || !spec.curiosityQuestion) fail(`Missing visual spec for lesson ${l.id}`);
  const tokens = analyzeEquation(l);
  if (!Array.isArray(tokens) || tokens.length < 2) fail(`Equation anatomy <2 tokens for ${l.id}`);
  const eqHtml = renderEquationAnatomy(l);
  if (/\bundefined\b|\bNaN\b/.test(eqHtml)) fail(`Equation anatomy invalid HTML for ${l.id}`);
}

// 4. Series coverage 38/38 DCB
const seriesIds = new Set();
const seriesSubjects = new Set();
const v12SeriesIds = new Set(seriesProblemsV12.map((s) => s.id));
const stripTex = (str) => String(str || "").replace(/\\\[[\s\S]*?\\\]/g, " ").replace(/\\\([\s\S]*?\\\)/g, " ");
const texLeakPattern = /[²³⁰¹⁴∞πΔ′″]|[a-zA-Z]\^|[a-zA-Z]\(x\)=|\b[a-zA-Z]=[0-9a-zA-Z]|[a-zA-Z]\/[a-zA-Z]/;

for (const s of allSeriesProblems) {
  if (!/^[a-z]+$/.test(s.id)) fail(`Invalid series id regex: ${s.id}`);
  if (seriesIds.has(s.id)) fail(`Duplicate series id: ${s.id}`);
  seriesIds.add(s.id);
  seriesSubjects.add(s.subjectId);
  if (!validCourseIds.has(s.subjectId)) fail(`Series ${s.id} invalid subjectId ${s.subjectId}`);
  if (!lessonIds.has(s.lessonId)) fail(`Series ${s.id} invalid lessonId ${s.lessonId}`);
  if (v12SeriesIds.has(s.id)) {
    for (const [label, txt] of [["prompt", s.prompt], ["interpretation", s.interpretation]]) {
      const m = stripTex(txt).match(texLeakPattern);
      if (m) fail(`TeX leak "${m[0]}" at series:${s.id}.${label}`);
    }
  }
}
for (const c of catalog.courses) {
  if (!seriesSubjects.has(c.id)) fail(`DCB subject missing guided series: ${c.id}`);
}

// 5. All questions verified
const qIds = new Set();
for (const q of questions) {
  if (!/^[a-z]+-\d+$/.test(q.id)) fail(`Invalid question id regex: ${q.id}`);
  if (qIds.has(q.id)) fail(`Duplicate question id: ${q.id}`);
  qIds.add(q.id);
  if (!verify(q, String(q.answer)).ok) fail(`Question ${q.id} failed positive verify`);
  if (q.type === "choice") {
    const wrongIdx = (Number(q.answer) + 1) % q.options.length;
    if (verify(q, String(wrongIdx)).ok) fail(`Choice ${q.id} accepted wrong option`);
  } else if (q.type === "number" || q.type === "expr") {
    if (verify(q, "999999").ok) fail(`${q.type} ${q.id} accepted 999999`);
  }
}

// 6. All 9 pre-university modules verified
if (PREUNIV_MODULES.length !== 9) fail(`Expected 9 preuniv modules, got ${PREUNIV_MODULES.length}`);
for (const mod of PREUNIV_MODULES) {
  const svg = renderPreunivVisual(mod.visualKind);
  if (!svg.includes("<svg") || /\bNaN\b|\bundefined\b/.test(svg)) fail(`Preuniv visual invalid for ${mod.id}`);
  if (mod.exercises.length !== 3) fail(`Preuniv ${mod.id} expected 3 exercises, got ${mod.exercises.length}`);
  for (const ex of mod.exercises) {
    if (!verify(ex, String(ex.answer)).ok) fail(`Preuniv exercise ${ex.id} failed positive verify`);
    if (ex.type === "choice") {
      const wrongIdx = (Number(ex.answer) + 1) % ex.options.length;
      if (verify(ex, String(wrongIdx)).ok) fail(`Preuniv choice ${ex.id} accepted wrong option`);
    } else if (verify(ex, "999999").ok) fail(`Preuniv number ${ex.id} accepted 999999`);
  }
}

// 7. Q-01 (13 moods) & V12 + V13 labs (4 + 8 = 12 new -> 37 total)
if (Q01_MOODS.length !== 13) fail(`Expected 13 Q-01 moods, got ${Q01_MOODS.length}`);
for (const mood of Q01_MOODS) {
  const svg = q01Mascot({ mood });
  if (!svg.includes("<svg") || !svg.includes(`q01-mood-${mood}`)) fail(`Q-01 invalid SVG for ${mood}`);
}
for (const [id] of [...v12LabCatalog, ...v13LabCatalog]) {
  const isV13 = v13LabCatalog.some((x) => x[0] === id);
  const m = isV13 ? v13LabModel(id) : v12LabModel(id);
  for (const [k, val] of Object.entries(m)) {
    if (typeof val === "number" && !Number.isFinite(val)) fail(`Lab ${id}.${k} not finite: ${val}`);
  }
  const html = isV13 ? v13LabRender(id) : v12LabRender(id);
  if (!html.includes("<svg") || /\bNaN\b|\bundefined\b/.test(html)) fail(`Lab ${id} render invalid`);
}

// 8. Exam Tomorrow planner time budgets
for (const b of EXAM_TIME_BUDGETS) {
  const plan = generateExamStudyPlan({ budgetMinutes: b.minutes, level: "zero" });
  if (plan.totalMinutesCheck !== b.minutes) fail(`Exam plan minutes mismatch for ${b.minutes}: ${plan.totalMinutesCheck}`);
}

const audit = getVisualAuditSummary();
const summary = {
  version: "13.0.0",
  lessons: lessons.length,
  visualBespoke: audit.bespokeCount,
  visualMapped: audit.mappedCount,
  courses: catalog.courses.length,
  series: allSeriesProblems.length,
  seriesSubjects: seriesSubjects.size,
  questions: questions.length,
  guides: Object.keys(allTeachingGuides).length,
  reviewVariants: allVariedReviewIds.length,
  preunivModules: PREUNIV_MODULES.length,
  careers: academicPlans.careers.length,
  plans: academicPlans.plans.length,
  pendingPlans: academicPlans.pending.length,
  q01Moods: Q01_MOODS.length,
  v13NewLabs: v13LabCatalog.length,
  totalLabs: 37,
  warnings: warnings.length,
  errors: errors.length,
};

console.log(JSON.stringify(summary, null, 2));
if (warnings.length) console.log("WARNINGS:", warnings.slice(0, 10));
if (errors.length) {
  console.error("ERRORS (first 40):\n" + errors.slice(0, 40).join("\n"));
  process.exit(1);
}
