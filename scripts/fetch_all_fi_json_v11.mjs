#!/usr/bin/env node
/**
 * Descarga controlada de los JSON públicos oficiales de mapas.ingenieria.unam.mx
 * para las 15 licenciaturas de la FI-UNAM (planes 2016/2020/2021, 2023 y 2026).
 * Caché fuera de dist/ — no redistribuye PDFs ni recursos externos.
 */
import fs from "node:fs";
import path from "node:path";

const CACHE_DIR =
  "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\73fe55fc-83cf-4d58-bed0-51cafbb86113\\scratch\\fi-cache\\plans";
fs.mkdirSync(CACHE_DIR, { recursive: true });

const CAREERS = [
  { code: "107", slug: "civil", name: "Ingeniería Civil", prevYear: "2016" },
  { code: "108", slug: "minas", name: "Ingeniería de Minas y Metalurgia", prevYear: "2016" },
  { code: "109", slug: "electrica", name: "Ingeniería Eléctrica Electrónica", prevYear: "2016" },
  { code: "110", slug: "computacion", name: "Ingeniería en Computación", prevYear: "2016" },
  { code: "111", slug: "telecomunicaciones", name: "Ingeniería en Telecomunicaciones", prevYear: "2016" },
  { code: "112", slug: "geofisica", name: "Ingeniería Geofísica", prevYear: "2016" },
  { code: "113", slug: "geologica", name: "Ingeniería Geológica", prevYear: "2016" },
  { code: "114", slug: "industrial", name: "Ingeniería Industrial", prevYear: "2016" },
  { code: "115", slug: "mecanica", name: "Ingeniería Mecánica", prevYear: "2016" },
  { code: "117", slug: "petrolera", name: "Ingeniería Petrolera", prevYear: "2016" },
  { code: "124", slug: "mecatronica", name: "Ingeniería Mecatrónica", prevYear: "2016" },
  { code: "125", slug: "geomatica", name: "Ingeniería Geomática", prevYear: "2016" },
  { code: "135", slug: "sistemas_biomedicos", name: "Ingeniería en Sistemas Biomédicos", prevYear: "2016" },
  { code: "137", slug: "ambiental", name: "Ingeniería Ambiental", prevYear: "2020" },
  { code: "139", slug: "aeroespacial", name: "Ingeniería Aeroespacial", prevYear: "2021" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = [];

async function tryFetch(url, saveAs) {
  const dest = path.join(CACHE_DIR, saveAs);
  if (fs.existsSync(dest)) {
    const entry = { url, saveAs, status: 200, cached: true, checkedAt: "2026-12-24" };
    log.push(entry);
    return entry;
  }
  await sleep(300);
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "QuetzalAcademy-CurriculumResearch/11.0 (independent academic index)",
      },
    });
    clearTimeout(timer);
    const ct = res.headers.get("content-type") || "";
    const text = await res.text();
    const ok = res.ok && /json/i.test(ct) && text.trim().startsWith("{");
    const entry = {
      url,
      finalUrl: res.url,
      saveAs,
      status: res.status,
      contentType: ct,
      bytes: text.length,
      validJson: ok,
      cached: false,
      checkedAt: "2026-12-24",
    };
    if (ok) fs.writeFileSync(dest, text, "utf8");
    log.push(entry);
    return entry;
  } catch (err) {
    const entry = { url, saveAs, status: 0, error: String(err.message || err), validJson: false, checkedAt: "2026-12-24" };
    log.push(entry);
    return entry;
  }
}

async function main() {
  for (const c of CAREERS) {
    // Plan 2026 (endpoint mapa-2026)
    const r26 = await tryFetch(
      `https://mapas.ingenieria.unam.mx/assets/json/mapa-2026/2026/${c.code}.json`,
      `${c.code}-2026.json`,
    );
    // Plan 2023 (endpoint carrera)
    const r23 = await tryFetch(
      `https://mapas.ingenieria.unam.mx/assets/json/carrera/2023/${c.code}.json`,
      `${c.code}-2023.json`,
    );
    // Fallback Plan 2023 en mapa-2026 si no estaba en carrera/
    const r23b = !r23.validJson && !r23.cached
      ? await tryFetch(
          `https://mapas.ingenieria.unam.mx/assets/json/mapa-2026/2023/${c.code}.json`,
          `${c.code}-2023.json`,
        )
      : null;
    // Plan previo (2016/2020/2021)
    const rPrev = await tryFetch(
      `https://mapas.ingenieria.unam.mx/assets/json/carrera/${c.prevYear}/${c.code}.json`,
      `${c.code}-${c.prevYear}.json`,
    );
    console.log(
      `${c.code} ${c.slug.padEnd(20)} | 2026:${r26.status}${r26.validJson || r26.cached ? "✓" : "✗"} | 2023:${(r23b || r23).status}${r23.validJson || r23.cached || r23b?.validJson ? "✓" : "✗"} | ${c.prevYear}:${rPrev.status}${rPrev.validJson || rPrev.cached ? "✓" : "✗"}`,
    );
  }
  fs.writeFileSync(path.join(CACHE_DIR, "plans-fetch-log.json"), JSON.stringify(log, null, 2));
}

main();
