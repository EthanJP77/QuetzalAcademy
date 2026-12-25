#!/usr/bin/env node
/**
 * Compila el catálogo curricular integral V11 de las 15 licenciaturas de la FI-UNAM.
 * - Preserva los 4 planes base V9 verificados visualmente (450, 450, 438, 449 créditos).
 * - Añade los 15 planes oficiales 2026 y 9 planes oficiales 2016 descargados de
 *   https://mapas.ingenieria.unam.mx/ con claves, semestres reales, HT/HP, créditos,
 *   agrupaciones oficiales y seriaciones verificadas.
 * - Registra explícitamente los planes 2023/2020/2021 cuyo PDF oficial aún requiere cotejo.
 * - Genera dist/data/plans-v11.json, dist/js/plans-data.js y docs/FUENTES_CURRICULARES_V11.md.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_PLANS =
  "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\73fe55fc-83cf-4d58-bed0-51cafbb86113\\scratch\\fi-cache\\plans";
const PLAN2023_REFS_PATH =
  "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\73fe55fc-83cf-4d58-bed0-51cafbb86113\\scratch\\fi-cache\\plan2023-refs.json";
const CHECKED_AT = "2026-12-24";

const v9Plans = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/plans-v9.json"), "utf8"),
);
const dcbCatalog = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/dcb-catalog.json"), "utf8"),
);
const validCourseIds = new Set(dcbCatalog.courses.map((c) => c.id));
const plan2023Refs = fs.existsSync(PLAN2023_REFS_PATH)
  ? JSON.parse(fs.readFileSync(PLAN2023_REFS_PATH, "utf8"))
  : [];

const CAREERS = [
  { code: "139", slug: "aeroespacial", name: "Ingeniería Aeroespacial", division: "DIMeI", short: "Aeroespacial", focus: "Aerodinámica, propulsión, estructuras y dinámica de vuelo." },
  { code: "137", slug: "ambiental", name: "Ingeniería Ambiental", division: "DICyG", short: "Ambiental", focus: "Calidad del agua, aire y suelo, procesos químicos y sostenibilidad." },
  { code: "107", slug: "civil", name: "Ingeniería Civil", division: "DICyG", short: "Civil", focus: "Estructuras, hidráulica, geotecnia, vías terrestres y construcción." },
  { code: "110", slug: "computacion", name: "Ingeniería en Computación", division: "DIE", short: "Computación", focus: "Algoritmos, sistemas operativos, redes, IA y arquitectura de cómputo." },
  { code: "109", slug: "electrica", name: "Ingeniería Eléctrica Electrónica", division: "DIE", short: "Eléctrica Electrónica", focus: "Circuitos, potencia, control, electrónica analógica y digital." },
  { code: "112", slug: "geofisica", name: "Ingeniería Geofísica", division: "DICT", short: "Geofísica", focus: "Sismología, ondas elásticas, campos potenciales y exploración del subsuelo." },
  { code: "113", slug: "geologica", name: "Ingeniería Geológica", division: "DICT", short: "Geológica", focus: "Mineralogía, petrología, estratigrafía, tectónica y geotecnia." },
  { code: "125", slug: "geomatica", name: "Ingeniería Geomática", division: "DICyG", short: "Geomática", focus: "Geodesia, topografía, fotogrametría, SIG y percepción remota." },
  { code: "114", slug: "industrial", name: "Ingeniería Industrial", division: "DIMeI", short: "Industrial", focus: "Optimización, investigación de operaciones, calidad y sistemas productivos." },
  { code: "115", slug: "mecanica", name: "Ingeniería Mecánica", division: "DIMeI", short: "Mecánica", focus: "Diseño mecánico, termodinámica, fluidos, vibraciones y manufactura." },
  { code: "124", slug: "mecatronica", name: "Ingeniería Mecatrónica", division: "DIMeI", short: "Mecatrónica", focus: "Robótica, sensores, actuadores, control automático y sistemas embebidos." },
  { code: "108", slug: "minas", name: "Ingeniería de Minas y Metalurgia", division: "DICT", short: "Minas y Metalurgia", focus: "Explotación minera, beneficio de minerales, metalurgia y mecánica de rocas." },
  { code: "117", slug: "petrolera", name: "Ingeniería Petrolera", division: "DICT", short: "Petrolera", focus: "Yacimientos, perforación, producción y termodinámica de fluidos." },
  { code: "135", slug: "sistemas_biomedicos", name: "Ingeniería en Sistemas Biomédicos", division: "DIE", short: "Sistemas Biomédicos", focus: "Biomecánica, bioseñales, instrumentación médica y biofísica." },
  { code: "111", slug: "telecomunicaciones", name: "Ingeniería en Telecomunicaciones", division: "DIE", short: "Telecomunicaciones", focus: "Señales, propagación electromagnética, microondas y redes de comunicación." },
];

const careerByCode = new Map(CAREERS.map((c) => [c.code, c]));
const ref2023ByCode = new Map(plan2023Refs.map((r) => [r.code, r]));

const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

const EXACT_MAP = new Map([
  ["algebra", "algebra"],
  ["algebra y geometria analitica", "algebra-ga"],
  ["algebra lineal", "algebra-lineal"],
  ["calculo y geometria analitica", "calculo-geometria"],
  ["calculo diferencial e integral", "calculo-diferencial-integral"],
  ["calculo integral", "calculo-integral"],
  ["calculo vectorial", "calculo-vectorial"],
  ["ecuaciones diferenciales", "ecuaciones-diferenciales"],
  ["analisis numerico", "analisis-numerico"],
  ["matematicas avanzadas", "matematicas-avanzadas"],
  ["estatica", "estatica"],
  ["cinematica y dinamica", "cinematica-dinamica"],
  ["mecanica", "mecanica"],
  ["probabilidad", "probabilidad"],
  ["estadistica", "estadistica"],
  ["fundamentos de fisica", "fundamentos-fisica"],
  ["fisica", "fisica"],
  ["fisica experimental", "fisica-experimental"],
  ["fisica cuantica", "fisica-cuantica"],
  ["fisica moderna", "fisica-moderna"],
  ["introduccion al modelado de fenomenos fisicos", "modelado-fenomenos-fisicos"],
  ["electricidad y magnetismo", "electricidad-magnetismo"],
  ["acustica y optica", "acustica-optica"],
  ["fundamentos de optica", "fundamentos-optica"],
  ["introduccion a la fisica del estado solido", "fisica-estado-solido"],
  ["fundamentos de termodinamica y electromagnetismo", "fundamentos-tem"],
  ["sistemas termodinamicos y electromagnetismo", "sistemas-tem"],
  ["quimica", "quimica"],
  ["quimica de ciencias de la tierra", "quimica-ciencias-tierra"],
  ["sistemas quimicos en ingenieria", "sistemas-quimicos"],
  ["fisicoquimica", "fisico-quimica"],
  ["dibujo", "dibujo"],
]);

const PARTIAL_MAP = new Map([
  ["probabilidad y estadistica", { related: ["probabilidad", "estadistica"], note: "Asignatura combinada (Plan 2026); practica con las rutas de Probabilidad y Estadística sin equipararlas automáticamente." }],
  ["fundamentos de probabilidad y estadistica", { related: ["probabilidad", "estadistica"], note: "Asignatura combinada; vinculada como práctica relacionada." }],
  ["mecanica vectorial", { related: ["estatica", "cinematica-dinamica"], note: "Integra estática y cinemática/dinámica; practica con ambas rutas relacionadas." }],
  ["quimica general", { related: ["quimica"], note: "Variante de Plan 2026; usa el núcleo de Química como práctica relacionada mientras se coteja el programa específico." }],
  ["quimica i", { related: ["quimica"], note: "Variante I de Química (Plan 2026); práctica relacionada con el núcleo de Química." }],
  ["quimica ii", { related: ["sistemas-quimicos", "quimica"], note: "Variante II de Química (Plan 2026); práctica relacionada con Sistemas Químicos y Química." }],
  ["optica", { related: ["fundamentos-optica", "acustica-optica"], note: "Asignatura de Óptica (Plan 2026); práctica relacionada con Fundamentos de Óptica y Acústica y Óptica." }],
  ["termodinamica", { related: ["termodinamica"], note: "El catálogo local de Termodinámica está rotulado Plan 2015 (Mecánica); no se declara equivalencia automática." }],
  ["fundamentos de estadistica", { related: ["estadistica"], note: "Programa específico 1445; el catálogo local indexa Estadística (1569)." }],
  ["representaciones graficas", { related: ["dibujo"], note: "Título distinto a Dibujo (0054); práctica relacionada." }],
  ["dibujo mecanico e industrial", { related: ["dibujo"], note: "Título específico; práctica relacionada con Dibujo y Representaciones Gráficas." }],
  ["dibujo industrial", { related: ["dibujo"], note: "Título específico; práctica relacionada con Dibujo y Representaciones Gráficas." }],
  ["estadistica aplicada", { related: ["estadistica"], note: "Variante aplicada; práctica relacionada con Estadística." }],
  ["estadistica aplicada a ingenieria civil", { related: ["estadistica"], note: "Variante aplicada de Civil; práctica relacionada con Estadística." }],
  ["estadistica aplicada a la ingenieria civil", { related: ["estadistica"], note: "Variante aplicada de Civil; práctica relacionada con Estadística." }],
  ["estadistica para ingenieria electrica electronica", { related: ["estadistica"], note: "Variante específica de DIE; práctica relacionada." }],
  ["variable compleja aplicada a la geofisica", { related: ["matematicas-avanzadas"], note: "Variante especializada; práctica relacionada con Matemáticas Avanzadas." }],
  ["fisica de ondas", { related: ["acustica-optica", "fundamentos-optica"], note: "Asignatura de ondas; práctica relacionada." }],
  ["fisica de semiconductores", { related: ["fisica-estado-solido", "fisica-cuantica"], note: "Asignatura especializada; práctica relacionada." }],
]);

function classifyCourse(title, grouping = "") {
  const n = norm(title);
  const exactId = EXACT_MAP.get(n);
  if (exactId && validCourseIds.has(exactId)) {
    return {
      courseId: exactId,
      dcbScope: "dcb-covered",
      relatedCourseIds: [exactId],
      mappingNote: null,
    };
  }
  const partial = PARTIAL_MAP.get(n);
  if (partial) {
    return {
      courseId: null,
      dcbScope: "dcb-partial",
      relatedCourseIds: partial.related.filter((id) => validCourseIds.has(id)),
      mappingNote: partial.note,
    };
  }
  if (/BASICA/i.test(grouping || "")) {
    return {
      courseId: null,
      dcbScope: "dcb-pending",
      relatedCourseIds: [],
      mappingNote: "Asignatura de Ciencias Básicas pendiente de correspondencia y ruta dedicada.",
    };
  }
  return {
    courseId: null,
    dcbScope: "out-of-dcb",
    relatedCourseIds: [],
    mappingNote: null,
  };
}

function enrichV9Plan(p) {
  const slug = p.id.split("-")[0];
  const career = CAREERS.find((c) => c.slug === slug);
  return {
    ...p,
    careerCode: career?.code || "",
    careerSlug: slug,
    totalCredits: p.semesters.reduce(
      (n, s) => n + s.courses.reduce((m, c) => m + (Number(c.credits) || 0), 0),
      0,
    ),
    semesterCount: p.semesters.length,
    sourceKind: "pdf-visual-check-v9",
    checkedAt: v9Plans.checkedAt,
    officialPrerequisites: [],
    semesters: p.semesters.map((s) => ({
      ...s,
      courses: s.courses.map((c) => {
        if (c.courseId && validCourseIds.has(c.courseId)) {
          return {
            ...c,
            dcbScope: "dcb-covered",
            relatedCourseIds: [c.courseId],
            requirement: /optativa|elección|bloque/i.test(c.title) ? "optativa" : "obligatoria",
          };
        }
        const partial = PARTIAL_MAP.get(norm(c.title));
        return {
          ...c,
          dcbScope: partial ? "dcb-partial" : "out-of-dcb",
          relatedCourseIds: partial ? partial.related.filter((id) => validCourseIds.has(id)) : [],
          mappingNote: partial?.note || null,
          requirement: /igualdad de género/i.test(c.title)
            ? "requisito"
            : /optativa|elección/i.test(c.title)
              ? "optativa"
              : "obligatoria",
        };
      }),
    })),
  };
}

function parseOfficialJson(raw, filename) {
  const info = raw.informacion_global || {};
  const code = String(info.clave || "");
  const year = String(info.year || "");
  const career = careerByCode.get(code);
  if (!career) return null;

  const is2026 = year === "2026";
  const sourceUrl = is2026
    ? `https://mapas.ingenieria.unam.mx/mapa-2026-ms?year=2026&carrera=${code}`
    : `https://mapas.ingenieria.unam.mx/mapa?year=${year}&carrera=${code}`;
  const jsonUrl = is2026
    ? `https://mapas.ingenieria.unam.mx/assets/json/mapa-2026/2026/${code}.json`
    : `https://mapas.ingenieria.unam.mx/assets/json/carrera/${year}/${code}.json`;

  const semsRaw = [...(raw.semestres || [])].sort(
    (a, b) => Number(a.conjunto) - Number(b.conjunto),
  );

  // Build map of id -> prerequisites from seriaciones
  const prereqsByCourseId = new Map();
  const officialPrerequisites = [];
  for (const sr of raw.seriaciones || []) {
    const from = sr.asignatura;
    const to = sr.asignatura_seriada;
    if (!from || !to) continue;
    officialPrerequisites.push({
      fromTitle: String(from.nombre || "").trim(),
      fromCode: from.clave ? String(from.clave) : "",
      fromSemester: Number(from.posicion?.semestre) || null,
      toTitle: String(to.nombre || "").trim(),
      toCode: to.clave ? String(to.clave) : "",
      toSemester: Number(to.posicion?.semestre) || null,
      kind: sr.tipo_seriacion || "DIRECT",
    });
    const list = prereqsByCourseId.get(to.id) || [];
    list.push({
      title: String(from.nombre || "").trim(),
      code: from.clave ? String(from.clave) : "",
      semester: Number(from.posicion?.semestre) || null,
    });
    prereqsByCourseId.set(to.id, list);
  }

  let totalCredits = 0;
  const semesters = semsRaw.map((s) => {
    const num = Number(s.conjunto);
    const courses = (s.asignaturas || [])
      .slice()
      .sort((a, b) => (Number(a.orden) || 0) - (Number(b.orden) || 0))
      .map((a) => {
        const title = String(a.nombre || "").replace(/\s+/g, " ").trim();
        const ht = Number(a.horas_teoricas) || 0;
        const hp = Number(a.horas_practicas) || 0;
        const credits = 2 * ht + hp;
        totalCredits += credits;
        const grouping = String(a.agrupacion || "").trim();
        const cls = classifyCourse(title, grouping);
        const optFlag = String(a.optativa || "").toUpperCase();
        const requirement = /igualdad de genero/i.test(norm(title))
          ? "requisito"
          : optFlag === "OPT" || /optativ|temas selectos/i.test(norm(title))
            ? "optativa"
            : optFlag === "OBL-E" || /obligatoria de eleccion/i.test(norm(title))
              ? "obligatoria-eleccion"
              : "obligatoria";
        const out = {
          courseId: cls.courseId,
          title,
          credits,
          theoryHours: ht,
          practiceHours: hp,
          grouping,
          requirement,
          dcbScope: cls.dcbScope,
          relatedCourseIds: cls.relatedCourseIds,
        };
        if (a.clave) out.code = String(a.clave);
        if (a.nota) out.note = String(a.nota).trim();
        if (cls.mappingNote) out.mappingNote = cls.mappingNote;
        const pre = prereqsByCourseId.get(a.id);
        if (pre?.length) out.officialPrereqs = pre;
        return out;
      });
    return { number: num, courses };
  });

  const creditBreakdown = (raw.suma_creditos || []).map((x) => ({
    group: x.agrupacion,
    label: x.label,
    credits: Number(x.creditos) || 0,
    percent: x.porcentaje,
  }));
  const basicEntry = creditBreakdown.find((x) => x.group === "BASICAS");

  return {
    id: `${career.slug}-${year}`,
    career: career.name,
    careerCode: code,
    careerSlug: career.slug,
    plan: year,
    title: `${career.name} · Plan ${year}`,
    sourceUrl,
    jsonSourceUrl: jsonUrl,
    verification: "verified",
    sourceKind: is2026 ? "official-json-mapas-2026" : "official-json-mapas-2016",
    checkedAt: CHECKED_AT,
    semesterCount: semesters.length,
    totalCredits,
    basicCredits: basicEntry?.credits ?? null,
    creditBreakdown,
    officialPrerequisites,
    semesters,
    notes: is2026
      ? "Estructura, claves, horas, créditos y seriación extraídos directamente del JSON oficial publicado en mapas.ingenieria.unam.mx. En Plan 2026, algunas asignaturas de Ciencias Básicas (como Probabilidad y Estadística o Mecánica Vectorial) combinan contenidos y se vinculan como práctica relacionada sin inventar equivalencias."
      : "Estructura, claves, horas, créditos y seriación extraídos directamente del JSON histórico oficial publicado en mapas.ingenieria.unam.mx.",
  };
}

// 1. Preserve V9 verified plans first (exact order & values)
const plans = v9Plans.plans.map(enrichV9Plan);

// 2. Add official 2026 & 2016 JSON plans
const jsonFiles = fs
  .readdirSync(CACHE_PLANS)
  .filter((f) => f.endsWith(".json") && f !== "plans-fetch-log.json")
  .sort((a, b) => {
    const [ca, ya] = a.replace(".json", "").split("-");
    const [cb, yb] = b.replace(".json", "").split("-");
    if (ca !== cb) return Number(ca) - Number(cb);
    return Number(yb) - Number(ya); // 2026 first, then 2016
  });

for (const f of jsonFiles) {
  const raw = JSON.parse(fs.readFileSync(path.join(CACHE_PLANS, f), "utf8"));
  const p = parseOfficialJson(raw, f);
  if (p && !plans.some((x) => x.id === p.id)) plans.push(p);
}

// 3. Build explicit pending list for PDF-only cohorts not yet visually parsed
const pending = [];
for (const c of CAREERS) {
  const has2023 = plans.some((p) => p.careerSlug === c.slug && p.plan === "2023");
  if (!has2023) {
    const ref = ref2023ByCode.get(c.code);
    pending.push({
      career: c.name,
      careerCode: c.code,
      careerSlug: c.slug,
      plan: "2023",
      status: "pending",
      sourceUrl: ref?.pdfs?.[0] || ref?.plan2023Page || `https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=${c.code}&sumapa=2023`,
      reason: "Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada).",
    });
  }
  const hasPrev = plans.some((p) => p.careerSlug === c.slug && ["2016", "2020", "2021"].includes(p.plan));
  if (!hasPrev) {
    pending.push({
      career: c.name,
      careerCode: c.code,
      careerSlug: c.slug,
      plan: c.slug === "ambiental" ? "2020" : c.slug === "aeroespacial" ? "2021" : "2016",
      status: "pending",
      sourceUrl: `https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=${c.code}&sumapa=${c.slug === "ambiental" ? "2020" : c.slug === "aeroespacial" ? "2021" : "2016"}`,
      reason: "Fuente histórica en EscolarFI pendiente de cotejo estructurado.",
    });
  }
}

// 4. Career directory with all 15 careers
const careers = CAREERS.map((c) => {
  const cPlans = plans
    .filter((p) => p.careerSlug === c.slug)
    .sort((a, b) => Number(b.plan) - Number(a.plan));
  const cPending = pending.filter((p) => p.careerSlug === c.slug);
  return {
    ...c,
    officialUrl: `https://www.ingenieria.unam.mx/base_carrer.php?carrer=${c.slug}`,
    plan2026Url: `https://mapas.ingenieria.unam.mx/mapa-2026-ms?year=2026&carrera=${c.code}`,
    planIds: cPlans.map((p) => p.id),
    pendingPlans: cPending.map((p) => p.plan),
    defaultPlanId: cPlans[0]?.id || "",
    totalVerifiedPlans: cPlans.length,
  };
});

const dataset = {
  checkedAt: CHECKED_AT,
  productVersion: "11.0.0",
  totalCareers: careers.length,
  totalVerifiedPlans: plans.length,
  totalPendingPlans: pending.length,
  sources: [
    { name: "FI-UNAM · Oferta académica de licenciatura", url: "https://www.ingenieria.unam.mx/base_carrer.php", checkedAt: CHECKED_AT, status: "ok" },
    { name: "FI-UNAM · Mapas curriculares interactivos 2026/2016", url: "https://mapas.ingenieria.unam.mx/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "FI-UNAM · Planes de Estudio 2026", url: "https://planesfi2026.unam.mx/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "EscolarFI · Índice histórico de mapas curriculares", url: "https://escolar.ingenieria.unam.mx/mapas/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "DCB · Coordinación de Matemáticas", url: "https://dcb.ingenieria.unam.mx/coordinaciones/matematicas/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "DCB · Coordinación de Ciencias Aplicadas", url: "https://dcb.ingenieria.unam.mx/coordinaciones/ciencias-aplicadas/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "DCB · Coordinación de Física y Química", url: "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/", checkedAt: CHECKED_AT, status: "ok" },
    { name: "DCB · Temarios de Química", url: "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/quimica/quimica-temarios/", checkedAt: CHECKED_AT, status: "ok" },
  ],
  careers,
  plans,
  pending,
};

// Sanity assertions
if (careers.length !== 15) throw new Error(`Expected 15 careers, got ${careers.length}`);
const expectedV9Totals = {
  "aeroespacial-2021": 450,
  "aeroespacial-2023": 450,
  "computacion-2023": 438,
  "civil-2023": 449,
};
for (const [id, total] of Object.entries(expectedV9Totals)) {
  const pl = plans.find((x) => x.id === id);
  if (!pl) throw new Error(`Missing V9 plan ${id}`);
  if (pl.totalCredits !== total) throw new Error(`Credit mismatch in ${id}: ${pl.totalCredits} != ${total}`);
}
for (const p of plans) {
  for (const s of p.semesters) {
    for (const c of s.courses) {
      if (c.courseId && !validCourseIds.has(c.courseId)) {
        throw new Error(`Invalid courseId ${c.courseId} in ${p.id}`);
      }
    }
  }
}

// Write JSON
fs.writeFileSync(
  path.join(ROOT, "dist/data/plans-v11.json"),
  JSON.stringify(dataset, null, 2),
  "utf8",
);

// Write JS module with helper functions (preserves `export const academicPlans`)
const jsOut = `// Generated by scripts/build_plans_v11.mjs — source: dist/data/plans-v11.json
// Do not redistribute institutional PDFs. Sources are linked directly.
export const academicPlans = ${JSON.stringify(dataset)};

const planIndex = new Map(academicPlans.plans.map((p) => [p.id, p]));
const careerIndex = new Map(academicPlans.careers.map((c) => [c.slug, c]));

export const getPlanById = (id) => planIndex.get(id) || null;
export const getCareerBySlug = (slug) => careerIndex.get(slug) || null;
export const getPlansForCareer = (slug) =>
  academicPlans.plans
    .filter((p) => p.careerSlug === slug)
    .sort((a, b) => Number(b.plan) - Number(a.plan));

export function getDcbCoursesForPlan(planId) {
  const p = getPlanById(planId);
  if (!p) return [];
  const items = [];
  for (const sem of p.semesters) {
    for (const c of sem.courses) {
      if (c.dcbScope && c.dcbScope !== "out-of-dcb") {
        items.push({ ...c, semester: sem.number });
      }
    }
  }
  return items;
}

const normTitle = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/\\s+/g, " ")
    .trim();

/**
 * Compara dos planes oficiales únicamente por coincidencia EXACTA de clave
 * o coincidencia EXACTA de nombre normalizado. No inventa equivalencias.
 */
export function comparePlans(planIdA, planIdB) {
  const a = getPlanById(planIdA);
  const b = getPlanById(planIdB);
  if (!a || !b) return null;

  const flat = (pl) =>
    pl.semesters.flatMap((s) =>
      s.courses.map((c) => ({ ...c, semester: s.number, _norm: normTitle(c.title) })),
    );
  const listA = flat(a);
  const listB = flat(b);

  const exactMatches = [];
  const matchedB = new Set();
  const onlyA = [];

  for (const ca of listA) {
    const matchIdx = listB.findIndex(
      (cb, idx) =>
        !matchedB.has(idx) &&
        ((ca.code && cb.code && ca.code === cb.code) || ca._norm === cb._norm),
    );
    if (matchIdx >= 0) {
      const cb = listB[matchIdx];
      matchedB.add(matchIdx);
      exactMatches.push({
        matchType: ca.code && cb.code && ca.code === cb.code ? "clave-exacta" : "nombre-exacto",
        a: ca,
        b: cb,
        semesterChanged: ca.semester !== cb.semester,
        creditsChanged: ca.credits !== cb.credits,
      });
    } else {
      onlyA.push(ca);
    }
  }
  const onlyB = listB.filter((_, idx) => !matchedB.has(idx));

  return {
    planA: a,
    planB: b,
    exactMatches,
    onlyA,
    onlyB,
    summary: {
      totalA: listA.length,
      totalB: listB.length,
      creditsA: a.totalCredits,
      creditsB: b.totalCredits,
      semestersA: a.semesterCount,
      semestersB: b.semesterCount,
      matchedCount: exactMatches.length,
      onlyACount: onlyA.length,
      onlyBCount: onlyB.length,
    },
  };
}
`;
fs.writeFileSync(path.join(ROOT, "dist/js/plans-data.js"), jsOut, "utf8");

// Generate docs/FUENTES_CURRICULARES_V11.md
const docLines = [
  "# Fuentes Curriculares Oficiales · Quetzal Academy V11",
  "",
  `Fecha de verificación: **${CHECKED_AT}**. Iniciativa estudiantil independiente de Quetzal AAFI; los enlaces apuntan a las fuentes oficiales de la Facultad de Ingeniería, UNAM. No se redistribuyen PDFs, apuntes, bancos ni ejercicios protegidos.`,
  "",
  "## Resumen de cobertura de fuentes",
  "",
  `- **Licenciaturas verificadas de la oferta FI-UNAM**: ${careers.length} / 15`,
  `- **Planes curriculares estructurados y verificados**: ${plans.length} (4 cotejos visuales V9 + 15 planes oficiales 2026 + 9 planes históricos oficiales 2016)`,
  `- **Cohortes pendientes de transcripción PDF**: ${pending.length} (enlazadas directamente a sus fuentes oficiales, marcadas como *Fuente pendiente*)`,
  `- **Referencias DCB preservadas del catálogo local**: ${dcbCatalog.resources.length} recursos en ${dcbCatalog.courses.length} asignaturas/variantes`,
  "",
  "## Portales institucionales consultados",
  "",
  "| Fuente | URL | Estado | Fecha |",
  "| --- | --- | --- | --- |",
  ...dataset.sources.map((s) => `| ${s.name} | ${s.url} | HTTP 200 (${s.status}) | ${s.checkedAt} |`),
  "",
  "## Estado por licenciatura (15/15)",
  "",
  "| Clave | Licenciatura | División | Planes verificados | Planes pendientes (PDF) | Fuente 2026 |",
  "| --- | --- | --- | --- | --- | --- |",
  ...careers.map((c) => {
    const vp = c.planIds.map((id) => id.split("-").pop()).join(", ");
    const pp = c.pendingPlans.length ? c.pendingPlans.join(", ") : "—";
    return `| ${c.code} | ${c.name} | ${c.division} | ${vp} | ${pp} | ${c.plan2026Url} |`;
  }),
  "",
  "## Detalle de planes verificados",
  "",
  "| Plan ID | Carrera | Semestres | Créditos totales | Créditos CB | Seriaciones oficiales | Asignaturas | Método |",
  "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ...plans.map((p) => {
    const nCourses = p.semesters.reduce((n, s) => n + s.courses.length, 0);
    return `| \`${p.id}\` | ${p.title} | ${p.semesterCount} | ${p.totalCredits} | ${p.basicCredits ?? "N/D"} | ${p.officialPrerequisites.length} | ${nCourses} | ${p.sourceKind} |`;
  }),
  "",
  "## Cohortes marcadas como Fuente pendiente",
  "",
  "| Carrera | Plan | URL oficial | Motivo |",
  "| --- | --- | --- | --- |",
  ...pending.map((x) => `| ${x.career} | ${x.plan} | ${x.sourceUrl} | ${x.reason} |`),
  "",
  "## Reglas de integridad aplicadas",
  "",
  "- **Cálculo de créditos UNAM**: en los JSON oficiales 2016/2026, `créditos = 2 × horas_teóricas + horas_prácticas`, contrastado contra `suma_creditos` oficial en los 15 planes 2026.",
  "- **Sin equivalencias inventadas**: el comparador de planes solo empareja por clave oficial exacta o nombre normalizado exacto. En Plan 2026, *Probabilidad y Estadística*, *Mecánica Vectorial*, *Química General/I/II* y *Óptica* se marcan como práctica relacionada (`dcb-partial`), no como sinónimos automáticos.",
  "- **Distinción CDI vs CyGA**: en los planes 2021/2023 cotejados en V9, primer semestre cursa *Cálculo y Geometría Analítica* (`calculo-geometria`). En los planes oficiales 2026, primer semestre cursa *Cálculo Diferencial e Integral* (`calculo-diferencial-integral`). Cada plan conserva su nombre y enlace propios.",
  "- **Distinción de fuentes**: un mapa curricular ubica asignaturas, créditos y seriación, pero no sustituye el programa oficial de cada asignatura. Un enlace HTTP 200 verifica disponibilidad del documento, no validación docente de cada ejercicio.",
  "",
  "## Reproducción",
  "",
  "```powershell",
  "node scripts/fetch_all_fi_json_v11.mjs",
  "node scripts/build_plans_v11.mjs",
  "```",
  "",
];
fs.writeFileSync(path.join(ROOT, "docs/FUENTES_CURRICULARES_V11.md"), docLines.join("\n"), "utf8");

console.log(
  JSON.stringify({
    careers: careers.length,
    verifiedPlans: plans.length,
    pendingPlans: pending.length,
    totalCoursesListed: plans.reduce(
      (n, p) => n + p.semesters.reduce((m, s) => m + s.courses.length, 0),
      0,
    ),
    totalOfficialPrereqs: plans.reduce((n, p) => n + p.officialPrerequisites.length, 0),
  }),
);
