import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { initial, validateProgress, workspaceDefaults, record } from "../dist/js/progress.js";
import {
  catalog,
  lessons,
  questions,
  allTeachingGuides,
  allSeriesProblems,
} from "../dist/js/content.js";
import {
  academicPlans,
  getCareerBySlug,
  getPlansForCareer,
  comparePlans,
} from "../dist/js/plans-data.js";
import { buildCareerItinerary, getCareerContext } from "../dist/js/career-routes-v11.js";
import {
  V11_VERSION,
  buildSubjectSchema,
  createProgressSnapshot,
} from "../dist/js/schema-v11.js";
import {
  resolveTheme,
  buildDiagnosticPool,
  recordDiagnosticResult,
  recommendNextAction,
} from "../dist/js/study-engine-v11.js";
import { allVariedReviewIds, reviewVariantV11 } from "../dist/js/review-v11.js";
import { verify } from "../dist/js/math.js";
import {
  onboardingModal,
  planComparatorView,
  themeSwitcher,
} from "../dist/js/components-v11.js";
import { homeV9, subjectsV9, practiceV9, courseV9 } from "../dist/js/product-v9.js";
import { seriesCatalog } from "../dist/js/series-v9.js";

const stubViz = () => "<div>modelo</div>";

test("V11 tema claro por defecto, oscuro opcional y resolución de sistema", () => {
  assert.equal(workspaceDefaults().theme, "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("system", true), "dark");
  assert.match(themeSwitcher("light", false), /Claro/);
  assert.match(themeSwitcher("light", false), /Oscuro/);
  assert.match(themeSwitcher("light", false), /Sistema/);
  assert.match(themeSwitcher("dark", true), /data-id="light"/);
});

test("V11 respaldo: migra V8/V9/V10 y rechaza valores corruptos de tema o diagnóstico", () => {
  const legacy = {
    version: 5,
    xp: 40,
    questions: {},
    lessons: { idea: true },
    days: {},
    history: [],
    exams: [],
    memory: 0,
  };
  assert.equal(validateProgress(legacy), true);

  const badTheme = initial();
  badTheme.workspace.theme = "neon";
  assert.equal(validateProgress(badTheme), false);

  const badDiag = initial();
  badDiag.workspace.diagnostic = { "algebra": { score: -1, total: 5, weakLessons: [] } };
  assert.equal(validateProgress(badDiag), false);

  const good = initial();
  good.workspace.theme = "dark";
  good.workspace.career = "computacion";
  good.workspace.onboardingDone = true;
  good.workspace.diagnostic = {
    "algebra": { score: 3, total: 5, weakLessons: ["determinants"], completedAt: Date.now() },
  };
  assert.equal(validateProgress(good), true);
});

test("V11 planes oficiales: 15 carreras FI-UNAM, 28 planes verificados y 9/10 semestres reales", () => {
  assert.equal(V11_VERSION, "14.0.0");
  assert.equal(academicPlans.careers.length, 15);
  assert.equal(academicPlans.plans.length, 28);
  assert.equal(academicPlans.plans.find((p) => p.id === "computacion-2026").semesterCount, 9);
  assert.equal(academicPlans.plans.find((p) => p.id === "computacion-2023").semesterCount, 10);
  assert.equal(academicPlans.plans.find((p) => p.id === "telecomunicaciones-2026").semesterCount, 9);
  assert.equal(academicPlans.plans.find((p) => p.id === "geomatica-2026").semesterCount, 9);
  for (const c of academicPlans.careers) {
    assert.ok(getCareerBySlug(c.slug));
    assert.ok(getPlansForCareer(c.slug).length >= 1, c.slug);
    assert.ok(getCareerContext(c.slug)?.applications.length >= 2, c.slug);
    const itin = buildCareerItinerary(c.slug);
    assert.ok(itin && itin.dcbCourses.length >= 1, c.slug);
  }
});

test("V11 comparador de planes: solo empareja clave o nombre exacto sin equivalencias inventadas", () => {
  const cmp = comparePlans("computacion-2023", "computacion-2026");
  assert.ok(cmp);
  assert.equal(cmp.summary.semestersA, 10);
  assert.equal(cmp.summary.semestersB, 9);
  // CDI y CyGA NO se deben emparejar como equivalentes
  assert.ok(
    !cmp.exactMatches.some(
      (m) =>
        m.a.courseId === "calculo-geometria" &&
        m.b.courseId === "calculo-diferencial-integral",
    ),
  );
  for (const m of cmp.exactMatches) {
    assert.ok(["clave-exacta", "nombre-exacto"].includes(m.matchType));
  }
});

test("V11 corpus ampliado: >=3x reactivos, 100% guías completas y 18 variantes de repaso", () => {
  assert.ok(lessons.length >= 180);
  assert.ok(allSeriesProblems.length >= 36);
  assert.ok(questions.length >= 1000);
  assert.equal(Object.keys(allTeachingGuides).length, lessons.length);
  assert.equal(allVariedReviewIds.length, 18);
  for (const id of allVariedReviewIds) {
    for (let v = 0; v < 3; v++) {
      const rq = reviewVariantV11(id, v);
      assert.ok(rq, `${id} v${v}`);
      assert.equal(verify(rq, String(rq.answer)).ok, true, `${id} v${v}`);
    }
  }
});

test("V11 diagnóstico conceptual y recomendación explicada", () => {
  const s = initial();
  const pool = buildDiagnosticPool("algebra-lineal", 5);
  assert.ok(pool.length >= 3 && pool.length <= 5);
  s.workspace.subject = "algebra-lineal";
  recordDiagnosticResult(s, "algebra-lineal", ["determinants"], 3, 5, Date.now());
  const rec = recommendNextAction(s, null);
  assert.equal(rec.kind, "diagnostic_focus");
  assert.ok(rec.whyRecommended && rec.whyRecommended.includes("3/5"));
  const snap = createProgressSnapshot(s);
  assert.equal(snap.productVersion, "14.0.0");
  assert.equal(snap.totalCareersInCatalog, 15);
  assert.equal(snap.totalVerifiedPlansInCatalog, 28);
  assert.ok(snap.totalSeriesInCatalog >= 36);
});

test("V11 renderizado sin undefined/NaN en onboarding, comparador, series y las 15 carreras", () => {
  const s = initial();
  const views = [
    onboardingModal(s),
    planComparatorView(s),
    homeV9(s, null, null),
    practiceV9(s),
    seriesCatalog(s),
    subjectsV9(s, "compare"),
    subjectsV9(s, "area"),
  ];
  for (const c of academicPlans.careers) {
    const sc = structuredClone(s);
    sc.workspace.career = c.slug;
    sc.workspace.plan = c.defaultPlanId;
    sc.workspace.semester = 1;
    views.push(subjectsV9(sc, "plan", "all"));
  }
  const cdiSchema = buildSubjectSchema("calculo-diferencial-integral", s);
  assert.ok(cdiSchema.units.length >= 5);
  views.push(courseV9(s, "calculo-diferencial-integral", "learn", stubViz));
  views.push(courseV9(s, "algebra-lineal", "series", stubViz));

  for (const html of views) {
    assert.ok(html.length > 100);
    assert.doesNotMatch(html, /\bundefined\b|\bNaN\b/);
  }
  assert.match(seriesCatalog(s), /id="series-subject"/);
  assert.match(seriesCatalog(s), /id="series-topic"/);
});

test("V11 CSS y manifiesto: blanco claro real y oscuro opcional, SW v11.0.0", () => {
  const css = fs.readFileSync(new URL("../dist/v11.css", import.meta.url), "utf8");
  assert.match(css, /data-theme="dark"/);
  assert.match(css, /#F6FAFB/i);
  assert.match(css, /#007A76/i);
  const manifest = JSON.parse(
    fs.readFileSync(new URL("../dist/manifest.webmanifest", import.meta.url), "utf8"),
  );
  assert.equal(manifest.background_color, "#F6FAFB");
  assert.equal(manifest.theme_color, "#007A76");
});
