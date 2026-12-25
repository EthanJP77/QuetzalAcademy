import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

// 1. Replace ?v=11.0.0 / ?v=10.0.1 / ?v=9.0.0 inside dist/
const exts = new Set([".js", ".mjs", ".html", ".css"]);
const changed = [];
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (["data", "assets", "vendor"].includes(ent.name)) continue;
      walk(full);
    } else if (exts.has(path.extname(ent.name))) {
      const src = fs.readFileSync(full, "utf8");
      const next = src
        .replace(/\?v=11\.0\.0/g, "?v=12.0.0")
        .replace(/\?v=10\.0\.1/g, "?v=12.0.0")
        .replace(/\?v=9\.0\.0/g, "?v=12.0.0");
      if (next !== src) {
        fs.writeFileSync(full, next, "utf8");
        changed.push(path.relative(ROOT, full));
      }
    }
  }
}
walk(DIST);

// 2. Patch rangos.html label
const rangosPath = path.join(DIST, "rangos.html");
let rangos = fs.readFileSync(rangosPath, "utf8");
if (rangos.includes("Colección V11")) {
  rangos = rangos.replace("Colección V11", "Colección V12");
  fs.writeFileSync(rangosPath, rangos, "utf8");
}

// 3. Rebuild dist/sw.js with ALL js modules (recursive: core/, engines/, ui/) + v12.css
const files = [
  "./",
  "./index.html",
  "./rangos.html",
  "./manifest.webmanifest",
  "./vendor/mathjax-tex-svg.js",
  "./crests-v9.css?v=12.0.0",
  "./v11.css?v=12.0.0",
  "./v12.css?v=12.0.0",
];
function listJs(dir, prefix) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) listJs(full, `${prefix}/${ent.name}`);
    else if (ent.name.endsWith(".js")) files.push(`${prefix}/${ent.name}?v=12.0.0`);
  }
}
listJs(path.join(DIST, "js"), "./js");

function listAssets(sub) {
  const dir = path.join(DIST, sub);
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = `${sub}/${ent.name}`;
    if (ent.isDirectory()) listAssets(rel);
    else files.push(`./${rel}`);
  }
}
listAssets("assets");

const sw = `const CACHE='quetzal-v12.0.0';
const FILES=${JSON.stringify(files)};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('quetzal-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match('./index.html')));return;}const isLocal=self.location.hostname==='terminal.local'||self.location.hostname==='127.0.0.1'||self.location.hostname==='localhost';event.respondWith(isLocal?fetch(req).catch(()=>caches.match(req)):caches.match(req).then(hit=>hit||fetch(req)));});
`;
fs.writeFileSync(path.join(DIST, "sw.js"), sw, "utf8");
console.log(JSON.stringify({ updated: changed.length, swFiles: files.length }));
