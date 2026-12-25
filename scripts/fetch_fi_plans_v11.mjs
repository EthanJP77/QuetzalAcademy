#!/usr/bin/env node
/**
 * Consulta controlada de fuentes públicas oficiales de la FI-UNAM y DCB.
 * - Solo consulta dominios institucionales *.unam.mx permitidos.
 * - Límite de tasa: <= 2 req/s (mínimo 550 ms entre solicitudes).
 * - Caché local fuera de dist/ (nunca redistribuye PDFs ni materiales externos).
 * - Genera audit-log.json con URL exacta, fecha, HTTP status, MIME y errores.
 */
import fs from "node:fs";
import path from "node:path";

const CACHE_DIR =
  process.env.FI_CACHE_DIR ||
  "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\73fe55fc-83cf-4d58-bed0-51cafbb86113\\scratch\\fi-cache";
const ALLOWED_HOSTS = new Set([
  "www.ingenieria.unam.mx",
  "ingenieria.unam.mx",
  "escolar.ingenieria.unam.mx",
  "escolarfi.ingenieria.unam.mx",
  "mapas.ingenieria.unam.mx",
  "planesfi2026.unam.mx",
  "www.planesfi2026.unam.mx",
  "dcb.ingenieria.unam.mx",
]);

const SEED_URLS = [
  "https://www.ingenieria.unam.mx/base_carrer.php",
  "https://www.ingenieria.unam.mx/",
  "https://escolar.ingenieria.unam.mx/mapas/",
  "https://escolarfi.ingenieria.unam.mx/mapa_curricular.html",
  "https://mapas.ingenieria.unam.mx/",
  "https://planesfi2026.unam.mx/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/matematicas/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/ciencias-aplicadas/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/",
  "https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/quimica/quimica-temarios/",
];

const CAREER_SLUGS = [
  "aeroespacial",
  "ambiental",
  "civil",
  "computacion",
  "electrica",
  "electrica_electronica",
  "geofisica",
  "geologica",
  "geomatica",
  "industrial",
  "mecanica",
  "mecatronica",
  "minas",
  "minas_metalurgia",
  "petrolera",
  "biomedicos",
  "sistemas_biomedicos",
  "telecomunicaciones",
];

fs.mkdirSync(CACHE_DIR, { recursive: true });
const auditPath = path.join(CACHE_DIR, "audit-log.json");
const audit = fs.existsSync(auditPath)
  ? JSON.parse(fs.readFileSync(auditPath, "utf8"))
  : { checkedAt: "2026-12-24", entries: [] };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const safeName = (url) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .slice(0, 140);

let lastReq = 0;
async function fetchAllowed(url, label = "seed") {
  const parsed = new URL(url);
  if (!ALLOWED_HOSTS.has(parsed.hostname)) {
    throw new Error(`Host not allowed: ${parsed.hostname}`);
  }
  const cacheFile = path.join(CACHE_DIR, safeName(url) + ".body");
  const metaFile = path.join(CACHE_DIR, safeName(url) + ".meta.json");
  if (fs.existsSync(cacheFile) && fs.existsSync(metaFile)) {
    const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));
    return { ...meta, body: fs.readFileSync(cacheFile, "utf8"), cached: true };
  }
  const wait = Math.max(0, 550 - (Date.now() - lastReq));
  if (wait) await sleep(wait);
  lastReq = Date.now();

  const entry = {
    label,
    url,
    checkedAt: "2026-12-24",
    status: 0,
    finalUrl: url,
    contentType: "",
    bytes: 0,
    error: null,
  };
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "QuetzalAcademy-CurriculumResearch/11.0 (independent academic index)",
      },
    });
    clearTimeout(timer);
    entry.status = res.status;
    entry.finalUrl = res.url;
    entry.contentType = res.headers.get("content-type") || "";
    const buf = Buffer.from(await res.arrayBuffer());
    entry.bytes = buf.length;
    if (res.ok && buf.length < 4 * 1024 * 1024) {
      fs.writeFileSync(cacheFile, buf);
      fs.writeFileSync(metaFile, JSON.stringify(entry, null, 2));
    }
    audit.entries.push(entry);
    const text = res.ok && /text|json|xml|javascript/i.test(entry.contentType)
      ? buf.toString("utf8")
      : "";
    return { ...entry, body: text, cached: false };
  } catch (err) {
    entry.error = String(err.message || err);
    audit.entries.push(entry);
    return { ...entry, body: "", cached: false };
  }
}

function extractLinks(html, baseUrl) {
  const out = new Set();
  const re = /(?:href|src)=["']([^"'#]+)["']/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      const abs = new URL(m[1].trim(), baseUrl).href;
      if (ALLOWED_HOSTS.has(new URL(abs).hostname)) out.add(abs);
    } catch {}
  }
  return [...out];
}

async function main() {
  const mode = process.argv[2] || "seeds";
  if (mode === "seeds") {
    const summary = [];
    const discoveredLinks = new Set();
    for (const url of SEED_URLS) {
      const r = await fetchAllowed(url, "seed");
      summary.push({
        url,
        status: r.status,
        finalUrl: r.finalUrl,
        contentType: r.contentType,
        bytes: r.bytes,
        error: r.error,
        cached: r.cached,
      });
      if (r.body && /html|javascript/i.test(r.contentType)) {
        for (const l of extractLinks(r.body, r.finalUrl || url)) {
          if (
            /mapa|plan|licenciatura|carrera|api|json|\.js|programa|seriacion/i.test(l)
          ) {
            discoveredLinks.add(l);
          }
        }
      }
      console.log(`${r.status || "ERR"} ${r.bytes}B ${r.contentType.split(";")[0]} ${url}${r.error ? " -> " + r.error : ""}`);
    }
    fs.writeFileSync(
      path.join(CACHE_DIR, "discovered-links.json"),
      JSON.stringify([...discoveredLinks].sort(), null, 2),
    );
    console.log(`Discovered ${discoveredLinks.size} relevant links.`);
  } else if (mode === "careers") {
    for (const slug of CAREER_SLUGS) {
      const url = `https://www.ingenieria.unam.mx/programas_academicos/licenciatura/${slug}.php`;
      const r = await fetchAllowed(url, `career:${slug}`);
      console.log(`${r.status || "ERR"} ${r.bytes}B ${url}`);
    }
  } else if (mode === "url") {
    const targets = process.argv.slice(3);
    for (const url of targets) {
      const r = await fetchAllowed(url, "custom");
      console.log(`${r.status || "ERR"} ${r.bytes}B ${r.contentType.split(";")[0]} ${url}${r.error ? " -> " + r.error : ""}`);
    }
  }
  fs.writeFileSync(auditPath, JSON.stringify(audit, null, 2));
}

main();
