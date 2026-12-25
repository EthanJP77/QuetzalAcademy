import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { initial, record, today } from "../dist/js/progress.js";
import { catalog, allSeriesProblems } from "../dist/js/content.js";
import { Q01_MOODS, q01Mascot } from "../dist/js/ui/mascot-q01.js";
import {
  classifyCognitiveTier,
  diagnoseMistake,
  buildRecoveryRoute,
  computeCognitiveProfile,
} from "../dist/js/engines/misconception-engine.js";
import {
  computeFlexibleStreak,
  getDailyMissions,
  getWeeklyMissions,
  evaluateBadges,
  buildActivityCalendar,
} from "../dist/js/engines/gamification-engine.js";
import { globalSearch } from "../dist/js/engines/search-engine.js";
import {
  buildCurriculumGraph,
  getCourseDependencies,
} from "../dist/js/engines/curriculum-graph.js";
import {
  v12LabCatalog,
  normalCdf,
  v12LabModel,
  v12LabRender,
} from "../dist/js/ui/labs-v12.js";
import { createQuetzalServer } from "../server/index.mjs";

test("V12 mascota Q-01: 13 estados expresivos, SVG válido y soporte reduced-motion", () => {
  assert.equal(Q01_MOODS.length, 13);
  for (const mood of Q01_MOODS) {
    const svg = q01Mascot({ mood, size: 64 });
    assert.match(svg, /<svg/);
    assert.match(svg, new RegExp(`q01-mood-${mood}`));
    assert.doesNotMatch(svg, /\bundefined\b|\bNaN\b/);
  }
  const css = fs.readFileSync(new URL("../dist/v12.css", import.meta.url), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /q01-wrap/);
});

test("V12 motor de errores conceptuales: signo, escala, factor 2, sintaxis, opción y perfil cognitivo", () => {
  const numQ = {
    id: "test-1",
    lesson: "idea",
    type: "number",
    prompt: "Calcula la derivada en x=2.",
    answer: "4",
    hint: "Revisa la regla de la potencia.",
  };
  assert.equal(diagnoseMistake(numQ, "-4").category, "sign");
  assert.equal(diagnoseMistake(numQ, "40").category, "units");
  assert.equal(diagnoseMistake(numQ, "2").category, "factor2");
  assert.equal(diagnoseMistake(numQ, "4", "Paréntesis sin cerrar").category, "syntax");
  assert.equal(diagnoseMistake({ ...numQ, type: "choice" }, "1").category, "conceptual-distractor");
  assert.equal(classifyCognitiveTier({ id: "seriesdemo-1", type: "number" }), "apply");

  const s = initial();
  record(s, "idea-1", { correct: true, now: Date.now() });
  const route = buildRecoveryRoute(s, "rules");
  assert.ok(Array.isArray(route));
  const profile = computeCognitiveProfile(s);
  assert.equal(profile.tiers.length, 3);
  assert.ok(profile.tiers.every((t) => Number.isFinite(t.solvedPct)));
});

test("V12 gamificación: racha flexible con escudo, misiones, 12 insignias y heatmap 84 días", () => {
  const now = new Date("2026-12-24T12:00:00Z");
  const days = {};
  for (let i = 0; i < 5; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    days[today(d)] = { solved: 3, xp: 60 };
  }
  const flex = computeFlexibleStreak(days, now);
  assert.equal(flex.strict, 5);
  assert.equal(flex.shieldsEarned, 1);

  const s = initial();
  s.days = days;
  assert.equal(getDailyMissions(s, now).length, 3);
  assert.ok(getWeeklyMissions(s, now).length >= 3);
  const badges = evaluateBadges(s);
  assert.equal(badges.length, 12);
  const cal = buildActivityCalendar(days, 12, now);
  assert.equal(cal.cells.length, 84);
  assert.equal(cal.activeDays, 5);
  assert.equal(cal.totalSolved, 15);
});

test("V12 búsqueda global sin acentos y grafo curricular oficial vs didáctico", () => {
  const fourier = globalSearch("fourier");
  assert.ok(fourier.length >= 1, "Debe encontrar contenido de Fourier");
  const calculo = globalSearch("calculo diferencial");
  assert.ok(calculo.length >= 1, "Debe tolerar búsqueda sin tildes");

  const g = buildCurriculumGraph("computacion-2026");
  assert.ok(g);
  assert.equal(g.semesterCount, 9);
  assert.ok(g.summary.dcbNodes >= 5);
  assert.ok(g.edges.every((e) => e.kind === "official" || e.kind === "pedagogical"));
  const firstDcb = g.nodes.find((n) => n.courseId);
  const deps = getCourseDependencies("computacion-2026", firstDcb.nodeId);
  assert.ok(deps && deps.node.nodeId === firstDcb.nodeId);
});

test("V12 laboratorios científicos: cálculos exactos en vectores 3D, EDO 2º orden, pH y normal", () => {
  assert.equal(v12LabCatalog.length, 4);

  const v3 = v12LabModel("vectors3d", { v3ax: 1, v3ay: 0, v3bx: 0, v3by: 1 });
  // (1,0,1) x (0,1,0.5) = (-1, -0.5, 1), norm = sqrt(2.25) = 1.5
  assert.ok(Math.abs(v3.cross[0] - -1) < 1e-6);
  assert.ok(Math.abs(v3.cross[1] - -0.5) < 1e-6);
  assert.ok(Math.abs(v3.cross[2] - 1) < 1e-6);
  assert.ok(Math.abs(v3.area - 1.5) < 1e-6);

  assert.equal(v12LabModel("odephase", { odeZeta: 0.3 }).regime, "Subamortiguado");
  assert.equal(v12LabModel("odephase", { odeZeta: 1.0 }).regime, "Crítico");
  assert.equal(v12LabModel("odephase", { odeZeta: 1.5 }).regime, "Sobreamortiguado");

  const phHalf = v12LabModel("phtitration", { titPka: 4.76, titVb: 12.5 });
  assert.ok(Math.abs(phHalf.ph - 4.76) < 0.01, "En media equivalencia pH === pKa");
  const phEq = v12LabModel("phtitration", { titPka: 4.76, titVb: 25.0 });
  assert.ok(phEq.ph > 7, "Equivalencia ácido débil-base fuerte debe ser básica (>7)");

  assert.ok(Math.abs(normalCdf(0) - 0.5) < 1e-5);
  assert.ok(Math.abs(normalCdf(1.96) - 0.975) < 1e-3);

  for (const [id] of v12LabCatalog) {
    const html = v12LabRender(id);
    assert.match(html, /<svg/);
    assert.doesNotMatch(html, /\bNaN\b|\bundefined\b/);
  }
});

test("V12 cobertura de series: 38/38 materias DCB (100%)", () => {
  const covered = new Set(allSeriesProblems.map((p) => p.subjectId));
  assert.equal(catalog.courses.length, 38);
  assert.equal(covered.size, 38);
  assert.ok(allSeriesProblems.length >= 61);
});

test("V12 backend local opcional: ciclo CRUD, validación, respaldo, stats y seguridad", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "quetzal-v12-test-"));
  const server = createQuetzalServer({ dataDir: tmpDir });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const health = await fetch(`${base}/api/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.version, "14.0.0");

    const summary = await fetch(`${base}/api/content/summary`).then((r) => r.json());
    assert.equal(summary.careers, 15);
    assert.equal(summary.seriesSubjects, 38);
    assert.equal(summary.labs, 47);

    const createRes = await fetch(`${base}/api/profiles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Ada Lovelace", career: "computacion" }),
    });
    assert.equal(createRes.status, 201);
    const profile = await createRes.json();
    assert.ok(profile.id);

    const prog = initial();
    prog.xp = 120;
    prog.lessons.idea = true;
    const putRes = await fetch(`${base}/api/profiles/${profile.id}/progress`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prog),
    });
    assert.equal(putRes.status, 200);

    const getProg = await fetch(`${base}/api/profiles/${profile.id}/progress`).then((r) => r.json());
    assert.equal(getProg.progress.xp, 120);
    assert.equal(getProg.progress.lessons.idea, true);

    const stats = await fetch(`${base}/api/profiles/${profile.id}/stats`).then((r) => r.json());
    assert.equal(stats.xp, 120);

    // Invalid payload rejected with 400
    const badRes = await fetch(`${base}/api/profiles/${profile.id}/progress`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: 5, xp: -999 }),
    });
    assert.equal(badRes.status, 400);

    // Backup export + import roundtrip
    const backup = await fetch(`${base}/api/profiles/${profile.id}/backup`).then((r) => r.json());
    assert.equal(backup.version, "14.0.0");
    assert.equal(backup.progress.xp, 120);
    const impRes = await fetch(`${base}/api/profiles/${profile.id}/backup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(backup),
    });
    assert.equal(impRes.status, 200);

    // Path traversal blocked with 403
    const travStatus = await new Promise((resolve, reject) => {
      const req = http.request(
        { hostname: "127.0.0.1", port, path: "/../../package.json", method: "GET" },
        (res) => {
          res.resume();
          resolve(res.statusCode);
        },
      );
      req.on("error", reject);
      req.end();
    });
    assert.ok(travStatus === 403 || travStatus === 404, `Esperado 403/404, recibido ${travStatus}`);

    // Delete profile
    const delRes = await fetch(`${base}/api/profiles/${profile.id}`, { method: "DELETE" });
    assert.equal(delRes.status, 200);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
