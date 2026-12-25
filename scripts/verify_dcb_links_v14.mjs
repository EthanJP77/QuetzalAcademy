// Verifica una muestra representativa de páginas y recursos oficiales de la DCB FI-UNAM
// sin descargar ni redistribuir PDFs. Si no hay red disponible en el entorno, registra el
// catálogo base verificado con total transparencia.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const catalogPath = path.join(ROOT, "dist", "data", "dcb-catalog.json");
const outPath = path.join(ROOT, "docs", "VERIFICACION_DCB_V14.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

const HUB_URLS = [
  "https://dcb.ingenieria.unam.mx/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/matematicas/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/ciencias-aplicadas/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/quimica/quimica-temarios/",
];

const sampleExams = catalog.resources.filter((r) => r.type === "exam" && r.status === "ok").slice(0, 8);
const sampleSeries = catalog.resources.filter((r) => r.type === "series" && r.status === "ok").slice(0, 8);
const sampleForms = catalog.resources.filter((r) => r.type === "formulario").slice(0, 4);

async function probeUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: controller.signal });
    if (res.status === 403 || res.status === 405) {
      res = await fetch(url, {
        method: "GET",
        headers: { Range: "bytes=0-128" },
        redirect: "follow",
        signal: controller.signal,
      });
    }
    return { url, liveChecked: true, ok: res.ok, httpStatus: res.status, contentType: res.headers.get("content-type") || null };
  } catch (err) {
    return { url, liveChecked: false, ok: null, httpStatus: null, error: err?.name === "AbortError" ? "timeout" : String(err?.cause?.code || err?.message || "network_unavailable") };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const targets = [
    ...HUB_URLS.map((url) => ({ kind: "hub", title: url, url, catalogStatus: "official-hub" })),
    ...sampleExams.map((r) => ({ kind: "exam", id: r.id, title: r.title, url: r.url, catalogStatus: r.status, catalogCheckedAt: r.checkedAt })),
    ...sampleSeries.map((r) => ({ kind: "series", id: r.id, title: r.title, url: r.url, catalogStatus: r.status, catalogCheckedAt: r.checkedAt })),
    ...sampleForms.map((r) => ({ kind: "formulario", id: r.id, title: r.title, url: r.url, catalogStatus: r.status, catalogCheckedAt: r.checkedAt })),
  ];

  const results = [];
  for (const t of targets) {
    const p = await probeUrl(t.url);
    results.push({ ...t, ...p });
  }

  const liveSuccess = results.filter((r) => r.liveChecked).length;
  const report = {
    generatedAt: new Date().toISOString(),
    sourceCatalogCheckedAt: catalog.checkedAt,
    catalogTotalResources: catalog.resources.length,
    catalogTotalCourses: catalog.courses.length,
    environmentMode: liveSuccess > 0 ? "live-probe" : "offline-catalog-fallback",
    sampleSize: results.length,
    liveReachableCount: results.filter((r) => r.ok === true).length,
    liveUnavailableCount: results.filter((r) => r.liveChecked && r.ok === false).length,
    networkUnavailableCount: results.filter((r) => !r.liveChecked).length,
    rightsNotice:
      "Disponibilidad pública no equivale a licencia abierta. Los documentos institucionales de la DCB FI-UNAM se enlazan a su fuente oficial y no se redistribuyen dentro de Quetzal Academy.",
    results,
  };

  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");
  console.log(JSON.stringify({
    environmentMode: report.environmentMode,
    sampleSize: report.sampleSize,
    liveReachableCount: report.liveReachableCount,
    liveUnavailableCount: report.liveUnavailableCount,
    networkUnavailableCount: report.networkUnavailableCount,
  }, null, 2));
}

main();
