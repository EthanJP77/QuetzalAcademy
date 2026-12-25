// Generates docs/COBERTURA_CURRICULAR_V12.md directly from live dist/ data
import fs from "node:fs";
import path from "node:path";
import {
  catalog,
  lessons,
  questions,
  lessonQuestions,
  seriesQuestions,
  challengeQuestions,
  allTeachingGuides,
  allSeriesProblems,
} from "../dist/js/content.js";
import { academicPlans } from "../dist/js/plans-data.js";
import { buildCurriculumGraph } from "../dist/js/engines/curriculum-graph.js";

const seriesBySubject = new Map();
for (const s of allSeriesProblems) {
  seriesBySubject.set(s.subjectId, (seriesBySubject.get(s.subjectId) || 0) + 1);
}

const totalSeriesSubjects = seriesBySubject.size;
const totalSteps = allSeriesProblems.reduce((n, s) => n + s.steps.length, 0);

const careerRows = academicPlans.careers.map((c) => {
  const plans = academicPlans.plans.filter((p) => p.careerSlug === c.slug);
  const def = plans.find((p) => p.id === c.defaultPlanId) || plans[0];
  const graph = def ? buildCurriculumGraph(def.id) : null;
  const planList = plans.map((p) => `${p.plan} (${p.semesterCount} sem.)`).join(", ");
  return `| ${c.name} | ${c.division} | ${planList} | ${graph ? graph.summary.dcbNodes : 0} | ${graph ? graph.summary.officialEdges : 0} | ${graph ? graph.summary.pedagogicalEdges : 0} |`;
});

const subjectRows = catalog.courses.map((c) => {
  const lCount = lessons.filter((l) => l.subjectIds.includes(c.id)).length;
  const sCount = seriesBySubject.get(c.id) || 0;
  return `| ${c.title} | \`${c.id}\` | ${c.group} | ${lCount} | ${sCount} |`;
});

const pendingRows = academicPlans.pending.map(
  (p) => `| ${p.career || p.careerSlug} | ${p.plan} | ${p.status} | ${p.reason || "Fuente oficial sin datos estructurados descargables"} |`,
);

const doc = `# Cobertura Curricular y Académica · Quetzal Academy V12

Generado automáticamente desde \`dist/\` mediante \`scripts/generate_coverage_v12.mjs\`.

## 1. Resumen comparativo V11 → V12

| Indicador | V11 (11.0.0) | V12 (12.0.0) |
| --- | ---: | ---: |
| Carreras FI-UNAM | 15 | ${academicPlans.careers.length} |
| Planes oficiales verificados | 28 | ${academicPlans.plans.length} |
| Cohortes históricas pendientes (no inventadas) | 17 | ${academicPlans.pending.length} |
| Asignaturas DCB catalogadas | 38 | ${catalog.courses.length} |
| Asignaturas DCB con serie guiada | 16 (42 %) | **${totalSeriesSubjects} (${Math.round((100 * totalSeriesSubjects) / catalog.courses.length)} %)** |
| Lecciones | 189 | ${lessons.length} |
| Guías docentes completas (6 diálogos) | 189 | ${Object.keys(allTeachingGuides).length} |
| Series guiadas paso a paso | 39 | **${allSeriesProblems.length}** (${totalSteps} pasos) |
| Reactivos verificados | 1,021 | **${questions.length}** (${lessonQuestions.length} en lecciones + ${seriesQuestions.length} en series + ${challengeQuestions.length} en retos de examen) |
| Laboratorios interactivos | 25 | **29** (+4: vectores 3D, oscilador EDO, titulación pH, normal) |
| Grafo de dependencias académicas | No | Sí (aristas sólidas oficiales vs punteadas didácticas) |
| Mascota Q-01 expresiva | No | Sí (9 estados SVG originales) |

## 2. Cobertura de las 15 carreras FI-UNAM (plan predeterminado en grafo)

| Carrera | División | Planes verificados | Nodos DCB | Aristas oficiales | Aristas didácticas |
| --- | --- | --- | ---: | ---: | ---: |
${careerRows.join("\n")}

## 3. Cobertura de las 38 asignaturas DCB (100 % con serie guiada)

| Asignatura | ID | Área | Lecciones | Series guiadas |
| --- | --- | --- | ---: | ---: |
${subjectRows.join("\n")}

## 4. Auditoría de las 17 cohortes históricas pendientes

Las siguientes cohortes permanecen marcadas honestamente como **Fuente pendiente** sin inventar claves, créditos ni prerrequisitos. Durante V12 se ejecutó \`scripts/fetch_historical_v12.mjs\`, comprobando empíricamente que:

- \`escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=...\` devuelve únicamente un *shell* JavaScript de 14,775 bytes (sin datos curriculares incrustados).
- \`mapas.ingenieria.unam.mx/assets/json/carrera/2016/{124,125,117,135,137}.json\` y \`2020/137.json\` devuelven el HTML *fallback* SPA de 24,123 bytes (sin JSON oficial publicado).

| Carrera | Cohorte | Estado | Detalle |
| --- | --- | --- | --- |
${pendingRows.join("\n")}

> **Nota de rigor e independencia:** Quetzal Academy es un proyecto independiente y gratuito de Quetzal AAFI. No reproduce PDFs oficiales ni declara aval de la UNAM. Cálculo Diferencial e Integral (CDI) y Cálculo y Geometría Analítica (CyGA) se mantienen estrictamente separados sin equivalencias inventadas. Todos los reactivos y series originales requieren revisión docente independiente adicional antes de uso acreditable.
`;

fs.mkdirSync(path.join(process.cwd(), "docs"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), "docs", "COBERTURA_CURRICULAR_V12.md"), doc, "utf8");
console.log(JSON.stringify({ generated: "docs/COBERTURA_CURRICULAR_V12.md", totalSeriesSubjects, totalSeries: allSeriesProblems.length, totalSteps, questions: questions.length }));
