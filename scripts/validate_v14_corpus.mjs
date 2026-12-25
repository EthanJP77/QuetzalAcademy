// Validador integral de corpus y arquitectura — Quetzal Academy V14.0.0.
import fs from "node:fs";
import path from "node:path";
import { catalog, lessons, questions, allSeriesProblems, allTeachingGuides } from "../dist/js/content.js?v=14.0.0";
import { academicPlans } from "../dist/js/plans-data.js?v=14.0.0";
import { PREUNIV_MODULES } from "../dist/js/engines/preuniv-v13.js?v=14.0.0";
import { Q01_MOODS } from "../dist/js/ui/mascot-q01.js?v=14.0.0";
import { v12LabCatalog } from "../dist/js/ui/labs-v12.js?v=14.0.0";
import { v13LabCatalog } from "../dist/js/ui/labs-v13.js?v=14.0.0";
import { v14LabCatalog, v14LabRender } from "../dist/js/ui/labs-v14.js?v=14.0.0";
import { labCatalog } from "../dist/js/simulations.js?v=14.0.0";
import { discoveryCatalog } from "../dist/js/discoveries-v9.js?v=14.0.0";
import { getVisualAuditSummary } from "../dist/js/engines/visual-lesson-map-v13.js?v=14.0.0";
import { getDcbInventorySummary, getDcbRepository } from "../dist/js/engines/dcb-repository-v14.js?v=14.0.0";
import { FI_EXAM_PROBLEMS, LEARN_PHASE_LABELS } from "../dist/js/engines/exam-center-v14.js?v=14.0.0";
import { PARAMETRIC_FAMILIES, generateProblem } from "../dist/js/engines/parametric-generator-v14.js?v=14.0.0";
import { WHITEBOARD_PRESETS, renderWhiteboardVisual } from "../dist/js/engines/whiteboard-v14.js?v=14.0.0";
import { Q01_ACTIONS } from "../dist/js/engines/q01-tutor-v14.js?v=14.0.0";
import { verifyUnified } from "../dist/js/engines/math-verifier-v14.js?v=14.0.0";

const errors = [];
const warnings = [];
const check = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// Conservación obligatoria V13 -> V14
check(academicPlans.careers.length === 15, `Esperadas 15 carreras, halladas ${academicPlans.careers.length}`);
check(academicPlans.plans.length === 28, `Esperados 28 planes verificados, hallados ${academicPlans.plans.length}`);
check(catalog.courses.length === 38, `Esperadas 38 asignaturas DCB, halladas ${catalog.courses.length}`);
check(lessons.length === 189, `Esperadas 189 lecciones, halladas ${lessons.length}`);
check(questions.length === 1175, `Esperados 1,175 reactivos, hallados ${questions.length}`);
check(allSeriesProblems.length === 61, `Esperadas 61 series guiadas, halladas ${allSeriesProblems.length}`);
check(Object.keys(allTeachingGuides).length === 189, "Guías pedagógicas incompletas");
check(PREUNIV_MODULES.length === 9, `Esperados 9 módulos preuniv, hallados ${PREUNIV_MODULES.length}`);
check(Q01_MOODS.length === 13, `Esperados 13 moods Q-01, hallados ${Q01_MOODS.length}`);

// Laboratorios totales: 5 base + labCatalog + discoveryCatalog + v12 + v13 + v14 = 47
const totalLabs = 5 + labCatalog.length + discoveryCatalog.length + v12LabCatalog.length + v13LabCatalog.length + v14LabCatalog.length;
check(v14LabCatalog.length === 10, `Esperados 10 nuevos labs V14, hallados ${v14LabCatalog.length}`);
check(totalLabs === 47, `Esperados 47 laboratorios totales, hallados ${totalLabs}`);

for (const [id] of v14LabCatalog) {
  const html = v14LabRender(id);
  check(html.includes("<svg"), `Lab V14 ${id} sin SVG`);
  check(!/<foreignObject/i.test(html), `Lab V14 ${id} usa <foreignObject> prohibido`);
  check(!/\bNaN\b|\bundefined\b/.test(html), `Lab V14 ${id} contiene NaN/undefined`);
}

// Repositorio DCB real
const inv = getDcbInventorySummary();
const repo = getDcbRepository();
check(repo.length === inv.totalResources && inv.totalResources >= 1000, `Catálogo DCB incompleto: ${repo.length}`);
check(inv.examsTotal === 617, `Esperados 617 exámenes reales DCB, hallados ${inv.examsTotal}`);
check(inv.seriesTotal === 112, `Esperadas 112 series reales DCB, halladas ${inv.seriesTotal}`);

// Centro de Exámenes FI
check(FI_EXAM_PROBLEMS.length === 10, `Esperados 10 problemas FI completos, hallados ${FI_EXAM_PROBLEMS.length}`);
check(LEARN_PHASE_LABELS.length === 14, `Esperadas 14 fases pedagógicas, halladas ${LEARN_PHASE_LABELS.length}`);
for (const p of FI_EXAM_PROBLEMS) {
  check(p.guidedSteps.length >= 1, `Problema ${p.id} requiere >=1 paso guiado`);
  for (const [idx, st] of p.guidedSteps.entries()) {
    const spec = st.spec;
    check(Boolean(spec), `Problema ${p.id} paso ${idx} sin spec`);
    if (!spec || spec.kind === "ode-residual") continue;
    let sample = "";
    if (spec.kind === "matrix" || spec.kind === "vector") sample = JSON.stringify(spec.answer);
    else if ((spec.kind === "set" || spec.kind === "solution-set") && Array.isArray(spec.answer)) sample = spec.answer.join(", ");
    else if (spec.kind === "units") sample = `${spec.answer} ${spec.unit || ""}`.trim();
    else sample = String(spec.expected ?? spec.answer ?? "");
    if (sample) {
      const vr = verifyUnified(spec, sample);
      check(vr.ok, `Problema ${p.id} paso ${idx} no autoverifica '${sample}': ${vr.feedback}`);
    }
  }
}

// Generador paramétrico V14: 16 familias, 8 dominios, 3 semillas verificadas
const domains = new Set(PARAMETRIC_FAMILIES.map((f) => f.domain));
check(PARAMETRIC_FAMILIES.length === 16, `Esperadas 16 familias paramétricas, halladas ${PARAMETRIC_FAMILIES.length}`);
check(domains.size === 8, `Esperados 8 dominios, hallados ${domains.size}`);
for (const fam of PARAMETRIC_FAMILIES) {
  for (const seed of [1, 7, 23]) {
    const gp = generateProblem(fam.id, seed);
    check(gp.originTag.includes("Quetzal Academy"), `Familia ${fam.id} sin etiqueta de origen original`);
    const spec = gp.verifySpec;
    check(Boolean(spec), `Gen ${fam.id} seed ${seed} sin verifySpec`);
    if (!spec || spec.kind === "ode-residual") continue;
    const rawAns = spec.expected ?? spec.answer;
    if (rawAns !== undefined) {
      let sample = "";
      if (spec.kind === "matrix" || spec.kind === "vector") sample = JSON.stringify(rawAns);
      else if ((spec.kind === "set" || spec.kind === "solution-set") && Array.isArray(rawAns)) sample = rawAns.join(", ");
      else if (spec.kind === "units") sample = `${rawAns} ${spec.unit || ""}`.trim();
      else sample = String(rawAns);
      const vr = verifyUnified(spec, sample);
      check(vr.ok, `Gen ${fam.id} seed ${seed} no autoverifica '${sample}': ${vr.feedback}`);
    }
  }
}

// Pizarra científica
check(WHITEBOARD_PRESETS.length === 8, `Esperados 8 presets de pizarra, hallados ${WHITEBOARD_PRESETS.length}`);
for (const wp of WHITEBOARD_PRESETS) {
  const svg = renderWhiteboardVisual(wp.visualKind);
  check(svg.includes("<svg"), `Pizarra ${wp.id} sin SVG`);
  check(!/<foreignObject/i.test(svg), `Pizarra ${wp.id} usa <foreignObject>`);
}

// Tutor Q-01
check(Q01_ACTIONS.length === 9, `Esperadas 9 acciones Q-01, halladas ${Q01_ACTIONS.length}`);

// Verificar backup V13 y que SW contenga v14.css
const sw = fs.readFileSync(path.resolve("dist/sw.js"), "utf8");
check(sw.includes("quetzal-v14.0.0"), "sw.js no usa cache quetzal-v14.0.0");
check(sw.includes("v14.css?v=14.0.0"), "sw.js no cachea v14.css?v=14.0.0");
if (!fs.existsSync(path.resolve("scratch/Quetzal_Academy_V13_0_0_checkpoint.zip"))) {
  warnings.push("Backup V13 no encontrado en scratch/Quetzal_Academy_V13_0_0_checkpoint.zip");
}

const visual = getVisualAuditSummary();
const report = {
  version: "14.0.0",
  errors: errors.length,
  warnings: warnings.length,
  errorList: errors,
  warningList: warnings,
  counts: {
    careers: academicPlans.careers.length,
    verifiedPlans: academicPlans.plans.length,
    courses: catalog.courses.length,
    lessons: lessons.length,
    questions: questions.length,
    series: allSeriesProblems.length,
    preunivModules: PREUNIV_MODULES.length,
    q01Moods: Q01_MOODS.length,
    totalLabs,
    v14NewLabs: v14LabCatalog.length,
    bespokeLessons: visual.bespokeCount,
    mappedLessons: visual.mappedCount,
    dcbResources: inv.totalResources,
    dcbExams: inv.examsTotal,
    dcbSeries: inv.seriesTotal,
    fiExamProblems: FI_EXAM_PROBLEMS.length,
    parametricFamilies: PARAMETRIC_FAMILIES.length,
    parametricDomains: domains.size,
    whiteboardPresets: WHITEBOARD_PRESETS.length,
    q01Actions: Q01_ACTIONS.length,
  },
};
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
