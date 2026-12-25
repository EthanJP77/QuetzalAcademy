// Repositorio académico estructurado de recursos públicos de la DCB FI-UNAM.
// No inventa documentos, fechas, conteos ni soluciones oficiales.
// Respeta derechos: disponibilidad pública ≠ licencia abierta; solo enlaza fuentes oficiales.
import { catalog } from "../content.js?v=14.0.0";

export const DCB_RIGHTS_NOTICE =
  "Disponibilidad pública no equivale a licencia abierta. Los materiales institucionales se enlazan a su fuente oficial en dcb.ingenieria.unam.mx y no se redistribuyen dentro de Quetzal Academy.";

export const DCB_DOC_TYPE_LABELS = {
  "exam-final": "Examen final",
  "exam-colegiado": "Examen colegiado",
  "exam-parcial": "Examen parcial",
  "exam-extraordinario": "Examen extraordinario",
  series: "Serie de ejercicios",
  formulario: "Formulario",
  "guide-book": "Guía / Apuntes / Libro",
  program: "Programa oficial",
  video: "Video",
  other: "Material complementario",
};

const courseMap = new Map(catalog.courses.map((c) => [c.id, c]));

function classifyDocType(resource) {
  const title = `${resource.title || ""} ${resource.url || ""}`.toLowerCase();
  if (resource.type === "program") return "program";
  if (resource.type === "series") return "series";
  if (resource.type === "formulario") return "formulario";
  if (resource.type === "book") return "guide-book";
  if (resource.type === "video") return "video";
  if (resource.type === "exam") {
    if (/extra|ee_|\bee\b/.test(title)) return "exam-extraordinario";
    if (/parcial|\bep\b|1ep|2ep|3ep|p[123]_/.test(title)) return "exam-parcial";
    if (/coleg/.test(title)) return "exam-colegiado";
    return "exam-final";
  }
  if (/gu[ií]a|problemario|cuadernillo/.test(title)) return "guide-book";
  if (/formulario|f[oó]rmula/.test(title)) return "formulario";
  return "other";
}

function detectSolutionsStatus(resource) {
  const t = `${resource.title || ""} ${resource.url || ""}`.toLowerCase();
  if (/soluci[oó]n|solucionario|resuelto|_sol\b|\bsol\./.test(t)) {
    return "Indicado en título/URL oficial (verificar en fuente)";
  }
  return "No confirmada en índice automático";
}

function estimateDifficulty(resource, docType) {
  if (docType === "exam-extraordinario") return "Alta (estimada)";
  if (docType === "exam-final" || docType === "exam-colegiado") return "Media-alta (estimada)";
  if (docType === "exam-parcial" || docType === "series") return "Media (estimada)";
  if (docType === "formulario" || docType === "program") return "Referencia";
  return "No estimada";
}

let cachedRepo = null;

export function getDcbRepository() {
  if (cachedRepo) return cachedRepo;
  cachedRepo = catalog.resources.map((r) => {
    const primaryCourseId = r.courseIds?.[0] || "general";
    const course = courseMap.get(primaryCourseId);
    const docType = classifyDocType(r);
    return {
      id: r.id,
      title: r.title,
      subjectId: primaryCourseId,
      subjectIds: r.courseIds || [],
      subjectTitle: course?.title || primaryCourseId,
      area: course?.group || "matematicas",
      topic: course?.title || "Ciencias Básicas",
      subtopic: docType === "series" ? "Práctica por unidad" : docType.startsWith("exam") ? "Evaluación histórica" : "Referencia de asignatura",
      docType,
      docTypeLabel: DCB_DOC_TYPE_LABELS[docType] || "Material complementario",
      yearSemester: r.year || null,
      problemCount: null, // No se inventan conteos de PDFs externos no parseados
      estimatedDifficulty: estimateDifficulty(r, docType),
      institution: "DCB · FI-UNAM",
      officialUrl: r.url,
      sourceUrl: r.sourceUrl,
      verificationStatus: r.status || "unverified",
      httpStatus: r.httpStatus ?? null,
      checkedAt: r.checkedAt || catalog.checkedAt || null,
      solutionsStatus: detectSolutionsStatus(r),
      originKind: "official-dcb-link",
      rightsNotice: DCB_RIGHTS_NOTICE,
    };
  });
  return cachedRepo;
}

export function filterDcbRepository({
  subjectId = "all",
  area = "all",
  docType = "all",
  year = "all",
  difficulty = "all",
  query = "",
} = {}) {
  const norm = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const q = norm(query);
  return getDcbRepository().filter((item) => {
    if (subjectId !== "all" && !item.subjectIds.includes(subjectId)) return false;
    if (area !== "all" && item.area !== area) return false;
    if (docType !== "all") {
      if (docType === "exams-all") {
        if (!item.docType.startsWith("exam")) return false;
      } else if (item.docType !== docType) return false;
    }
    if (year !== "all" && item.yearSemester !== year) return false;
    if (difficulty !== "all" && !norm(item.estimatedDifficulty).includes(norm(difficulty))) return false;
    if (q) {
      const hay = norm(`${item.title} ${item.subjectTitle} ${item.docTypeLabel} ${item.yearSemester || ""}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getDcbInventorySummary() {
  const repo = getDcbRepository();
  const byDocType = {};
  const byStatus = {};
  const years = new Set();
  const bySubject = {};
  for (const r of repo) {
    byDocType[r.docType] = (byDocType[r.docType] || 0) + 1;
    byStatus[r.verificationStatus] = (byStatus[r.verificationStatus] || 0) + 1;
    if (r.yearSemester) years.add(r.yearSemester);
    for (const sid of r.subjectIds) {
      bySubject[sid] ??= { total: 0, exams: 0, series: 0, programs: 0 };
      bySubject[sid].total++;
      if (r.docType.startsWith("exam")) bySubject[sid].exams++;
      if (r.docType === "series") bySubject[sid].series++;
      if (r.docType === "program") bySubject[sid].programs++;
    }
  }
  return {
    totalResources: repo.length,
    totalCourses: catalog.courses.length,
    checkedAt: catalog.checkedAt || null,
    examsTotal: repo.filter((r) => r.docType.startsWith("exam")).length,
    seriesTotal: repo.filter((r) => r.docType === "series").length,
    byDocType,
    byStatus,
    yearsAvailable: [...years].sort().reverse(),
    bySubject,
    rightsNotice: DCB_RIGHTS_NOTICE,
  };
}
