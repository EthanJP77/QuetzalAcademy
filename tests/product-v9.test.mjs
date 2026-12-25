import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  initial,
  validateProgress,
  record,
  load,
} from "../dist/js/progress.js";
import {
  catalog,
  lessons,
  questions,
  findLesson,
  findQuestion,
} from "../dist/js/content.js";
import { academicPlans } from "../dist/js/plans-data.js";
import { teachingGuides } from "../dist/js/teaching-data.js";
import { seriesProblems } from "../dist/js/series-data.js";
import {
  discovery,
  discoveryModel,
  discoveryCatalog,
} from "../dist/js/discoveries-v9.js";
import { reviewVariant, variedReviewIds } from "../dist/js/review-v9.js";
import { verify, evaluate } from "../dist/js/math.js";
import {
  homeV9,
  subjectsV9,
  practiceV9,
  toolsV9,
  courseV9,
} from "../dist/js/product-v9.js";
import { lessonV9, teacherResponse } from "../dist/js/learning-v9.js";
import {
  seriesCatalog,
  seriesView,
  seriesChooser,
  newSeriesProgress,
  seriesQuestionId,
} from "../dist/js/series-v9.js";
import { crest } from "../dist/js/crests-v9.js";
const near = (a, b, tol = 1e-9) =>
  assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const viz = (id, v) =>
  discoveryCatalog.some((l) => l[0] === id)
    ? discovery(id, v)
    : "<div>modelo</div>";
test("V9: cuatro mapas verificados,40 semestres y vínculos sin equivalencias inventadas", () => {
  const v9Ids = ["aeroespacial-2021", "aeroespacial-2023", "computacion-2023", "civil-2023"];
  const v9Plans = academicPlans.plans.filter((p) => v9Ids.includes(p.id));
  assert.equal(v9Plans.length, 4);
  assert.ok(academicPlans.plans.length >= 28);
  assert.equal(
    v9Plans.reduce((n, p) => n + p.semesters.length, 0),
    40,
  );
  for (const p of v9Plans) {
    assert.equal(p.verification, "verified");
    assert.match(p.sourceUrl, /^https:\/\/www\.ingenieria\.unam\.mx\//);
    assert.equal(
      p.semesters.reduce(
        (n, s) => n + s.courses.reduce((n, c) => n + c.credits, 0),
        0,
      ),
      {
        "aeroespacial-2021": 450,
        "aeroespacial-2023": 450,
        "computacion-2023": 438,
        "civil-2023": 449,
      }[p.id],
    );
    for (const s of p.semesters)
      for (const c of s.courses) {
        assert.ok(c.title);
        assert.ok(
          c.courseId === null ||
            catalog.courses.some((x) => x.id === c.courseId),
        );
      }
    assert.ok(
      p.semesters[0].courses.some((c) => c.courseId === "calculo-geometria"),
    );
    assert.ok(
      !p.semesters[0].courses.some(
        (c) => c.courseId === "calculo-diferencial-integral",
      ),
    );
  }
});
test("V9: guías, tres niveles y seis ayudas específicas con claves matemáticas válidas", () => {
  assert.equal(Object.keys(teachingGuides).length, 14);
  assert.deepEqual(
    JSON.parse(
      fs.readFileSync(
        new URL("../dist/data/teaching-v9.json", import.meta.url),
      ),
    ),
    teachingGuides,
  );
  for (const [id, g] of Object.entries(teachingGuides)) {
    assert.ok(findLesson(id));
    for (const level of ["zero", "normal", "exam"]) {
      assert.ok(g.levels[level].title);
      assert.ok(g.levels[level].paragraphs.length >= 3);
    }
    assert.equal(new Set(Object.values(g.dialogue).map((x) => x.text)).size, 6);
    assert.ok(g.prerequisiteLessonIds.every((x) => findLesson(x) && x !== id));
    assert.ok(g.check.options[+g.check.answer]);
    const q = g.levels.exam.challenge;
    assert.ok(verify(q, q.answer).ok, id);
    assert.ok(
      !verify(
        q,
        q.type === "choice"
          ? String((+q.answer + 1) % q.options.length)
          : "999999",
      ).ok,
      id,
    );
  }
});
test("V9: conserva el respaldo V8 y guarda plan, explicación y serie tras recargar", () => {
  const s = initial();
  record(s, "idea-1", { correct: true, now: Date.now() });
  s.xp = 250;
  s.workspace.plan = "aeroespacial-2021";
  s.workspace.semester = 7;
  s.workspace.level = "zero";
  s.workspace.learning.idea = { stage: 1, revealed: 2, read: 1, check: 1 };
  s.series = { shadowwalk: newSeriesProgress("guided") };
  s.series.shadowwalk.value = "4";
  s.series.shadowwalk.step = 2;
  assert.ok(validateProgress(s));
  globalThis.localStorage = { getItem: () => JSON.stringify(s) };
  const migrated = load();
  assert.equal(migrated.xp, 250);
  assert.equal(migrated.workspace.semester, 7);
  assert.equal(migrated.series.shadowwalk.value, "4");
  const old = { ...s };
  delete old.workspace;
  delete old.series;
  globalThis.localStorage = { getItem: () => JSON.stringify(old) };
  assert.equal(load().xp, 250);
  delete globalThis.localStorage;
  for (const mutate of [
    (v) => (v.series.shadowwalk.value = "x".repeat(201)),
    (v) => (v.series.shadowwalk.mode = "unknown"),
    (v) => (v.series.shadowwalk.wrong = "corrupt"),
    (v) => (v.series.shadowwalk.feedback = { ok: "yes" }),
    (v) => (v.workspace.semester = 0),
    (v) => (v.workspace.learning.idea.stage = 99),
  ]) {
    const bad = structuredClone(s);
    mutate(bad);
    assert.ok(!validateProgress(bad));
  }
});
test("V9: cada paso y transferencia tienen ID estable y revisión posterior", () => {
  for (const p of seriesProblems) {
    for (let i = 0; i <= p.steps.length; i++) {
      const q = findQuestion(seriesQuestionId(p, i));
      assert.ok(q, p.id);
      assert.ok(verify(q, q.answer).ok, q.id);
      assert.equal(q.lesson, p.lessonId);
    }
  }
});
test("V9: límites desde dos lados sin cancelar el agujero del dominio", () => {
  for (const h of [-0.8, -0.05, 0.05, 0.8]) {
    const m = discoveryModel("limit", { approach: h });
    near(m.value, (m.x * m.x - 1) / (m.x - 1));
    near(m.error, Math.abs(m.value - 2));
  }
  assert.notEqual(discoveryModel("limit", { approach: 0 }).h, 0);
});
test("V9: cadena contrastada con derivada numérica de la composición", () => {
  for (const x of [-1.7, -0.5, 0, 0.8, 1.7]) {
    const d = 1e-5,
      m = discoveryModel("composition", { chainx: x }),
      derivative = (Math.sin((x + d) ** 2) - Math.sin((x - d) ** 2)) / (2 * d);
    near(m.slope, derivative, 1e-7);
  }
});
test("V9: una matriz de rotación conserva norma y orientación", () => {
  for (const a of [-180, -90, 0, 30, 90, 180]) {
    const m = discoveryModel("matrix", { rotation: a });
    near(m.X * m.X + m.Y * m.Y, 5);
    near(Math.cos(m.a) ** 2 + Math.sin(m.a) ** 2, m.det);
  }
  near(discoveryModel("matrix", { rotation: 90 }).X, -1);
  near(discoveryModel("matrix", { rotation: 90 }).Y, 2);
});
test("V9: movimiento conserva energía, las derivadas y la aceleración en la cima", () => {
  for (const t of [0, 0.3, 1.2, 2.4]) {
    const m = discoveryModel("motion", { time: t });
    near(0.5 * m.v * m.v + 9.81 * m.y, 72);
    const d = 1e-5;
    if (t > 0 && t < 2.4)
      near(
        (discoveryModel("motion", { time: t + d }).y -
          discoveryModel("motion", { time: t - d }).y) /
          (2 * d),
        m.v,
        1e-7,
      );
  }
  const m = discoveryModel("motion", { time: 12 / 9.81 });
  near(m.v, 0);
  near(m.a, -9.81);
});
test("V9: circuito satisface Ohm, Kirchhoff y potencia para ambos extremos", () => {
  for (const A of [1, 4, 20])
    for (const B of [1, 8, 20]) {
      const m = discoveryModel("circuit", { resistanceA: A, resistanceB: B });
      near(m.V1 + m.V2, m.V);
      near(m.I * m.I * (A + B), m.power);
      assert.ok(m.I > 0);
    }
});
test("V9: sólido de revolución coincide con cono y escala cúbica", () => {
  const a = discoveryModel("revolution", { length: 1 }),
    b = discoveryModel("revolution", { length: 2 });
  near(a.volume, (Math.PI * a.r * a.r * a.L) / 3);
  near(b.volume / a.volume, 8);
  near(b.rate, Math.PI * b.r * b.r);
});
test("V9: seis visualizaciones producen geometría finita y controles reales", () => {
  for (const [id] of discoveryCatalog)
    for (const v of [
      {},
      {
        approach: 0,
        chainx: -2,
        rotation: -180,
        time: 0,
        resistanceA: 1,
        resistanceB: 20,
        length: 0.5,
      },
      { chainx: 2, rotation: 180, time: 2.4, length: 3 },
    ]) {
      const s = discovery(id, v);
      assert.match(s, /<svg/);
      assert.match(s, /type="range"/);
      assert.match(s, /data-discovery=/);
      assert.match(s, /viz-equation/);
      assert.doesNotMatch(s, /NaN|Infinity|undefined/);
    }
});
test("V9: variantes de repaso cambian datos, comprueban resultados y mantienen competencia", () => {
  for (const id of variedReviewIds) {
    const variants = [0, 1, 2].map((v) => reviewVariant(id, v));
    assert.equal(new Set(variants.map((q) => q.answer)).size, 3, id);
    for (const q of variants) {
      assert.equal(q.id, id);
      assert.ok(q.variant);
      assert.ok(verify(q, q.answer).ok);
      assert.ok(!verify(q, "999999").ok);
    }
  }
  for (let i = 0; i < 3; i++) {
    const a = [3, 4, 5][i],
      b = [2, 7, 3][i];
    for (const x of [-2, 0.5, 3])
      near(
        evaluate(reviewVariant("rules-1", i).answer, { x }),
        3 * a * x * x - b,
      );
  }
  assert.deepEqual(reviewVariant("idea-1"), findQuestion("idea-1"));
});
test("V9: cinco destinos y vistas completas sin contenido vacío anunciado", () => {
  const s = initial();
  for (const html of [
    homeV9(s, null, null),
    subjectsV9(s, "plan"),
    subjectsV9(s, "area"),
    practiceV9(s),
    toolsV9(),
    seriesCatalog(s),
  ]) {
    assert.ok(html.length > 300);
    assert.doesNotMatch(html, /undefined|NaN/);
  }
  for (const c of catalog.courses)
    for (const tab of [
      "learn",
      "practice",
      "series",
      "exams",
      "formulas",
      "labs",
    ])
      assert.doesNotMatch(courseV9(s, c.id, tab, viz), /undefined|NaN/);
  for (const l of lessons) {
    assert.doesNotMatch(lessonV9(l, s, viz), /undefined|NaN/);
    for (const kind of [
      "notUnderstood",
      "easier",
      "why",
      "drawing",
      "anotherExample",
      "origin",
    ])
      assert.ok(teacherResponse(l, kind, viz).length > 80);
  }
  for (const p of seriesProblems) {
    assert.match(seriesChooser(p), /Resolver conmigo/);
    for (const mode of ["guided", "zero", "solo", "solution"])
      assert.doesNotMatch(
        seriesView(p, newSeriesProgress(mode), viz, () => "<input>"),
        /undefined|NaN/,
      );
  }
});
test("V9: emblemas comparten ave pero tienen25 geometrías diferentes y IDs aislados", () => {
  const svgs = Array.from({ length: 25 }, (_, i) => crest(i));
  const geometry = svgs.map((s) =>
    [...s.matchAll(/d="([MLCQAZ0-9,. -]+)"/g)].map((m) => m[1]).join("|"),
  );
  assert.equal(new Set(geometry).size, 25);
  const ids = svgs.flatMap((s) =>
    [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]),
  );
  assert.equal(new Set(ids).size, ids.length);
  for (const s of svgs) {
    assert.match(s, /class="crest-bird"/);
    assert.doesNotMatch(s, /<image|<script|filter=/);
  }
});
