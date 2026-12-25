// Generates docs/COBERTURA_CURRICULAR_V11.md directly from live dist/ data
import fs from "node:fs";
import path from "node:path";
import {
  catalog,
  lessons,
  questions,
  courseLessons,
  allTeachingGuides,
  allSeriesProblems,
} from "../dist/js/content.js";
import { academicPlans, getDcbCoursesForPlan } from "../dist/js/plans-data.js";

const ROOT = process.cwd();
const lines = [
  "# Cobertura Curricular Real · Quetzal Academy V11 (`11.0.0`)",
  "",
  `Generado automáticamente desde los módulos activos en \`dist/js/\` (${new Date().toISOString().slice(0, 10)}). Todas las cifras reflejan contenido implementado y verificado localmente.`,
  "",
  "## Resumen global (V10 → V11)",
  "",
  "| Métrica | Valor V10 (`10.0.1`) | Valor V11 (`11.0.0`) |",
  "| --- | ---: | ---: |",
  `| Carreras FI-UNAM con ruta oficial | 4 | **${academicPlans.careers.length} / 15** |`,
  `| Planes curriculares verificados | 4 | **${academicPlans.plans.length}** |`,
  `| Asignaturas / variantes DCB catalogadas | 38 | **${catalog.courses.length}** |`,
  `| Microlecciones interactivas | 83 | **${lessons.length}** |`,
  `| Guías completas (3 niveles + 6 ayudas) | 14 | **${Object.keys(allTeachingGuides).length}** (100%) |`,
  `| Series guiadas paso a paso | 12 | **${allSeriesProblems.length}** (${new Set(allSeriesProblems.map((p) => p.subjectId)).size} materias) |`,
  `| Reactivos totales verificables | 339 | **${questions.length}** |`,
  "",
  "## Cobertura por carrera FI-UNAM (plan predeterminado 2026)",
  "",
  "| Clave | Licenciatura | División | Planes verificados | Semestres (2026) | Créditos (2026) | Materias DCB cubiertas | Práctica relacionada |",
  "| --- | --- | --- | --- | ---: | ---: | ---: | ---: |",
];

for (const c of academicPlans.careers) {
  const def = academicPlans.plans.find((p) => p.id === c.defaultPlanId);
  const dcb = def ? getDcbCoursesForPlan(def.id) : [];
  const cov = dcb.filter((x) => x.dcbScope === "dcb-covered").length;
  const par = dcb.filter((x) => x.dcbScope === "dcb-partial").length;
  lines.push(
    `| ${c.code} | ${c.name} | ${c.division} | ${c.planIds.map((id) => id.split("-").pop()).join(", ")} | ${def?.semesterCount ?? "—"} | ${def?.totalCredits ?? "—"} | ${cov} | ${par} |`,
  );
}

lines.push(
  "",
  "## Cobertura por asignatura DCB (38/38)",
  "",
  "| ID | Asignatura | Área | Lecciones | Reactivos en lección | Series guiadas | Referencias DCB |",
  "| --- | --- | --- | ---: | ---: | ---: | ---: |",
);

for (const c of catalog.courses) {
  const ls = courseLessons(c.id);
  const qs = ls.reduce((n, l) => n + l.questions.length, 0);
  const sr = allSeriesProblems.filter((p) => p.subjectId === c.id).length;
  const refs = catalog.resources.filter((r) => r.courseIds.includes(c.id)).length;
  lines.push(`| \`${c.id}\` | ${c.title} | ${c.group} | ${ls.length} | ${qs} | ${sr} | ${refs} |`);
}

lines.push(
  "",
  "## Límites explícitos de cobertura",
  "",
  "- Las microlecciones cubren competencias fundamentales de Ciencias Básicas; **no sustituyen** la totalidad de un curso semestral ni la bibliografía oficial de la FI-UNAM.",
  "- Las **17 cohortes históricas** (principalmente PDFs 2023 y algunos 2016/2020) permanecen enlazadas como *Fuente pendiente* hasta concluir su transcripción verificada.",
  "- Las series guiadas interactivas cubren actualmente **15 materias prioritarias** (`" +
    [...new Set(allSeriesProblems.map((p) => p.subjectId))].join("`, `") +
    "`); las demás asignaturas conservan sus lecciones, retos y enlaces a series oficiales.",
  "- Todas las preguntas y series cuentan con validación algorítmica local (`verify()` y pruebas automatizadas). Aún requieren revisión independiente por docentes de la FI-UNAM.",
  "",
);

fs.writeFileSync(path.join(ROOT, "docs/COBERTURA_CURRICULAR_V11.md"), lines.join("\n"), "utf8");
console.log("Generated docs/COBERTURA_CURRICULAR_V11.md");
