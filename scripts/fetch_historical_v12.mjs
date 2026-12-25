import fs from "node:fs";
import path from "node:path";

const cacheDir = "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\73fe55fc-83cf-4d58-bed0-51cafbb86113\\scratch\\fi-cache";
fs.mkdirSync(cacheDir, { recursive: true });

const targets = [
  ["ambiental-2020", "https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=137&sumapa=2020"],
  ["geomatica-2016", "https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=125&sumapa=2016"],
  ["mecatronica-2016", "https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=124&sumapa=2016"],
  ["petrolera-2016", "https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=117&sumapa=2016"],
  ["sistemas_biomedicos-2016", "https://escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=135&sumapa=2016"],
  // Also test JSON endpoint on mapas.ingenieria.unam.mx for 2016 codes 124, 125, 117, 135, 137
  ["json-2016-124", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2016/124.json"],
  ["json-2016-125", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2016/125.json"],
  ["json-2016-117", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2016/117.json"],
  ["json-2016-135", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2016/135.json"],
  ["json-2016-137", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2016/137.json"],
  ["json-2020-137", "https://mapas.ingenieria.unam.mx/assets/json/carrera/2020/137.json"],
];

const results = [];
for (const [key, url] of targets) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    const ct = res.headers.get("content-type") || "";
    const text = await res.text();
    const isJson = ct.includes("json") || text.trim().startsWith("{");
    let hasCourses = false;
    if (isJson && res.ok) {
      try {
        const parsed = JSON.parse(text);
        hasCourses = Boolean(parsed && (parsed.semestres || parsed.asignaturas || parsed.plan || parsed.materias));
      } catch {}
    }
    const ext = isJson ? "json" : "html";
    fs.writeFileSync(path.join(cacheDir, `${key}.${ext}`), text, "utf8");
    results.push({ key, status: res.status, ct, bytes: text.length, isJson, hasCourses, preview: text.slice(0, 140).replace(/\s+/g, " ") });
  } catch (e) {
    results.push({ key, status: 0, error: e.message });
  }
}
console.log(JSON.stringify(results, null, 2));
