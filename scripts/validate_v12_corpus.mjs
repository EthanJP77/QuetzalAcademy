// Comprehensive V12 corpus & architecture validator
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

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

// 1. Version hygiene: no ?v=(9.0.0|10.0.1|11.0.0) anywhere inside dist/
function scanVersions(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (["data", "assets", "vendor"].includes(ent.name)) continue;
      scanVersions(full);
    } else if (/\.(js|mjs|html|css)$/.test(ent.name)) {
      const txt = fs.readFileSync(full, "utf8");
      if (/\?v=(11\.0\.0|10\.0\.1|9\.0\.0)/.test(txt)) {
        fail(`Stale version query in ${path.relative(ROOT, full)}`);
      }
    }
  }
}
scanVersions(DIST);

// 2. Service worker precache integrity
const swTxt = fs.readFileSync(path.join(DIST, "sw.js"), "utf8");
if (!swTxt.includes("const CACHE='quetzal-v12.0.0';")) fail("sw.js cache is not quetzal-v12.0.0");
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
    "./v12.css?v=12.0.0",
    "./js/core/error-boundary.js?v=12.0.0",
    "./js/core/sync-client.js?v=12.0.0",
    "./js/engines/curriculum-graph.js?v=12.0.0",
    "./js/engines/gamification-engine.js?v=12.0.0",
    "./js/engines/misconception-engine.js?v=12.0.0",
    "./js/engines/search-engine.js?v=12.0.0",
    "./js/ui/labs-v12.js?v=12.0.0",
    "./js/ui/mascot-q01.js?v=12.0.0",
    "./js/ui/views-v12.js?v=12.0.0",
    "./js/series-v12.js?v=12.0.0",
  ]) {
    if (!swFiles.includes(required)) fail(`sw.js missing required V12 entry: ${required}`);
  }
}

// 3. Unique lesson IDs and regex /^[a-z]+$/
const lessonIds = new Set();
const validCourseIds = new Set(catalog.courses.map((c) => c.id));
for (const l of lessons) {
  if (!/^[a-z]+$/.test(l.id)) fail(`Invalid lesson id regex: ${l.id}`);
  if (lessonIds.has(l.id)) fail(`Duplicate lesson id: ${l.id}`);
  lessonIds.add(l.id);
  if (!Array.isArray(l.subjectIds) || !l.subjectIds.length) fail(`Lesson ${l.id} has no subjectIds`);
  for (const sid of l.subjectIds) {
    if (!validCourseIds.has(sid)) fail(`Lesson ${l.id} references invalid courseId ${sid}`);
  }
}

// 4. Series integrity & 38/38 DCB subject coverage
const seriesIds = new Set();
const seriesSubjects = new Set();
for (const s of allSeriesProblems) {
  if (!/^[a-z]+$/.test(s.id)) fail(`Invalid series id regex: ${s.id}`);
  if (seriesIds.has(s.id)) fail(`Duplicate series id: ${s.id}`);
  seriesIds.add(s.id);
  seriesSubjects.add(s.subjectId);
  if (!validCourseIds.has(s.subjectId)) fail(`Series ${s.id} invalid subjectId ${s.subjectId}`);
  if (!lessonIds.has(s.lessonId)) fail(`Series ${s.id} invalid lessonId ${s.lessonId}`);
}
for (const c of catalog.courses) {
  if (!seriesSubjects.has(c.id)) fail(`DCB subject missing guided series: ${c.id}`);
}

// 5. Unique question IDs, regex, and positive/negative verify()
const qIds = new Set();
for (const q of questions) {
  if (!/^[a-z]+-\d+$/.test(q.id)) fail(`Invalid question id regex: ${q.id}`);
  if (qIds.has(q.id)) fail(`Duplicate question id: ${q.id}`);
  qIds.add(q.id);
  if (!lessonIds.has(q.lesson)) fail(`Question ${q.id} references missing lesson ${q.lesson}`);
  if (q.type === "choice") {
    if (!Array.isArray(q.options) || q.options.length < 2) fail(`Choice ${q.id} needs >=2 options`);
    const ok = verify(q, String(q.answer));
    if (!ok.ok) fail(`Choice ${q.id} failed positive verify(${q.answer}): ${ok.error}`);
    const wrongIdx = (Number(q.answer) + 1) % q.options.length;
    if (verify(q, String(wrongIdx)).ok) fail(`Choice ${q.id} accepted wrong option ${wrongIdx}`);
  } else if (q.type === "number") {
    const ok = verify(q, String(q.answer));
    if (!ok.ok) fail(`Number ${q.id} failed positive verify(${q.answer}): ${ok.error}`);
    if (verify(q, "999999").ok) fail(`Number ${q.id} accepted 999999`);
  } else if (q.type === "expr") {
    const ok = verify(q, String(q.answer));
    if (!ok.ok) fail(`Expr ${q.id} failed positive verify(${q.answer}): ${ok.error}`);
    if (verify(q, "999999").ok) fail(`Expr ${q.id} accepted 999999`);
  } else if (q.type === "blocks") {
    const ok = verify(q, String(q.answer));
    if (!ok.ok) fail(`Blocks ${q.id} failed positive verify(${q.answer}): ${ok.error}`);
  }
}

// 6. TeX leak checks outside \(...\) / \[...\]
const stripTex = (str) =>
  String(str || "")
    .replace(/\\\[[\s\S]*?\\\]/g, " ")
    .replace(/\\\([\s\S]*?\\\)/g, " ");
const texLeakPattern = /[²³⁰¹⁴∞πΔ′″]|[a-zA-Z]\^|[a-zA-Z]\(x\)=|\b[a-zA-Z]=[0-9a-zA-Z]|[a-zA-Z]\/[a-zA-Z]/;
const checkText = (where, val) => {
  if (typeof val !== "string") return;
  const outside = stripTex(val);
  const m = outside.match(texLeakPattern);
  if (m) fail(`TeX leak "${m[0]}" at ${where}: ${outside.slice(0, 110)}`);
};
for (const l of lessons) {
  for (const field of ["idea", "example", "why", "alternate", "simple"]) {
    checkText(`lesson:${l.id}.${field}`, l[field]);
  }
  for (const q of l.questions) {
    for (const field of ["prompt", "hint", "explain"]) {
      checkText(`q:${q.id}.${field}`, q[field]);
    }
  }
}
const v12SeriesIds = new Set(seriesProblemsV12.map((s) => s.id));
for (const s of allSeriesProblems) {
  const isV12 = v12SeriesIds.has(s.id);
  if (isV12) {
    checkText(`series:${s.id}.prompt`, s.prompt);
    checkText(`series:${s.id}.interpretation`, s.interpretation);
  }
  for (let i = 0; i < s.steps.length; i++) {
    const st = s.steps[i];
    if (isV12) {
      checkText(`series:${s.id}.step${i}.explanation`, st.explanation);
      checkText(`series:${s.id}.step${i}.why`, st.why);
      checkText(`series:${s.id}.step${i}.q.prompt`, st.question.prompt);
      checkText(`series:${s.id}.step${i}.q.hint`, st.question.hint);
      checkText(`series:${s.id}.step${i}.q.explain`, st.question.explain);
    }
    if (st.question.type === "choice") {
      if (!verify(st.question, String(st.question.answer)).ok) fail(`Series choice ${s.id}#${i} failed verify`);
    } else if (st.question.type === "number" || st.question.type === "expr") {
      if (!verify(st.question, String(st.question.answer)).ok) fail(`Series ${st.question.type} ${s.id}#${i} failed verify`);
      if (verify(st.question, "999999").ok) fail(`Series ${st.question.type} ${s.id}#${i} accepted 999999`);
    }
  }
}

// 7. Teaching guides coverage & 6 distinct dialogues
const guideKeys = ["notUnderstood", "easier", "why", "drawing", "anotherExample", "origin"];
for (const l of lessons) {
  const g = allTeachingGuides[l.id];
  if (!g) { fail(`Missing teaching guide for lesson ${l.id}`); continue; }
  const seen = new Set();
  for (const k of guideKeys) {
    const d = g.dialogue?.[k];
    if (!d || !d.title || !d.text) fail(`Guide ${l.id} missing dialogue.${k}`);
    else if (seen.has(d.text.trim())) fail(`Guide ${l.id} duplicate dialogue text at ${k}`);
    else seen.add(d.text.trim());
  }
  for (const pid of g.prerequisiteLessonIds || []) {
    if (!lessonIds.has(pid)) fail(`Guide ${l.id} references missing prerequisiteLessonId ${pid}`);
  }
}

// 8. Acyclic prerequisiteLessonIds
const visiting = new Set();
const visited = new Set();
function dfs(id) {
  if (visiting.has(id)) { fail(`Cycle in prerequisiteLessonIds involving ${id}`); return; }
  if (visited.has(id)) return;
  visiting.add(id);
  for (const pid of allTeachingGuides[id]?.prerequisiteLessonIds || []) {
    if (lessonIds.has(pid)) dfs(pid);
  }
  visiting.delete(id);
  visited.add(id);
}
for (const id of lessonIds) dfs(id);

// 9. Review variants V11
for (const id of allVariedReviewIds) {
  for (let v = 0; v < 3; v++) {
    const rq = reviewVariantV11(id, v);
    if (!rq) { fail(`reviewVariantV11(${id}, ${v}) returned null`); continue; }
    if (!verify(rq, String(rq.answer)).ok) fail(`reviewVariantV11(${id}, ${v}) failed positive verify(${rq.answer})`);
  }
}

// 10. Official careers & plans integrity
if (academicPlans.careers.length !== 15) fail(`Expected 15 careers, got ${academicPlans.careers.length}`);
if (academicPlans.plans.length < 28) fail(`Expected >=28 plans, got ${academicPlans.plans.length}`);
for (const p of academicPlans.plans) {
  if (p.semesters.length !== p.semesterCount) {
    fail(`Plan ${p.id} semesterCount mismatch: ${p.semesterCount} vs ${p.semesters.length}`);
  }
  for (const s of p.semesters) {
    for (const c of s.courses) {
      if (c.courseId && !validCourseIds.has(c.courseId)) {
        fail(`Plan ${p.id} invalid courseId ${c.courseId}`);
      }
      if (c.ht !== undefined && c.hp !== undefined && c.credits !== undefined) {
        if (2 * c.ht + c.hp !== c.credits) {
          warnings.push(`Credit formula diff in ${p.id} ${c.code}: 2*${c.ht}+${c.hp} vs ${c.credits}`);
        }
      }
    }
  }
}

// 11. Mascot Q-01 (9 moods) & 4 V12 labs finite outputs
if (Q01_MOODS.length !== 9) fail(`Expected 9 Q-01 moods, got ${Q01_MOODS.length}`);
for (const mood of Q01_MOODS) {
  const svg = q01Mascot({ mood });
  if (!svg.includes("<svg") || !svg.includes(`q01-mood-${mood}`)) fail(`Q-01 invalid SVG for mood ${mood}`);
}
if (v12LabCatalog.length !== 4) fail(`Expected 4 V12 labs, got ${v12LabCatalog.length}`);
for (const [id] of v12LabCatalog) {
  const m = v12LabModel(id);
  for (const [k, val] of Object.entries(m)) {
    if (typeof val === "number" && !Number.isFinite(val)) fail(`Lab ${id}.${k} is not finite: ${val}`);
  }
  const html = v12LabRender(id);
  if (!html.includes("<svg") || /\bNaN\b|\bundefined\b/.test(html)) fail(`Lab ${id} render invalid`);
}

const summary = {
  version: "12.0.0",
  lessons: lessons.length,
  courses: catalog.courses.length,
  series: allSeriesProblems.length,
  seriesSubjects: seriesSubjects.size,
  questions: questions.length,
  guides: Object.keys(allTeachingGuides).length,
  reviewVariants: allVariedReviewIds.length,
  careers: academicPlans.careers.length,
  plans: academicPlans.plans.length,
  pendingPlans: academicPlans.pending.length,
  q01Moods: Q01_MOODS.length,
  v12NewLabs: v12LabCatalog.length,
  totalLabs: 29,
  warnings: warnings.length,
  errors: errors.length,
};

console.log(JSON.stringify(summary, null, 2));
if (warnings.length) console.log("WARNINGS (first 10):", warnings.slice(0, 10));
if (errors.length) {
  console.error("ERRORS (first 40):\n" + errors.slice(0, 40).join("\n"));
  process.exit(1);
}
