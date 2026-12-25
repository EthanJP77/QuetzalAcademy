import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

// 1. Replace ?v=10.0.1 and ?v=9.0.0 inside dist/ (*.js, *.html, *.css, sw.js)
const exts = new Set([".js", ".mjs", ".html", ".css"]);
const changed = [];
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "data" || ent.name === "assets" || ent.name === "vendor") continue;
      walk(full);
    } else if (exts.has(path.extname(ent.name))) {
      let src = fs.readFileSync(full, "utf8");
      const next = src
        .replace(/\?v=10\.0\.1/g, "?v=11.0.0")
        .replace(/\?v=9\.0\.0/g, "?v=11.0.0");
      if (next !== src) {
        fs.writeFileSync(full, next, "utf8");
        changed.push(path.relative(ROOT, full));
      }
    }
  }
}
walk(DIST);

// 2. Patch dist/rangos.html to support Light (default) / Dark via quetzal-academy-v5
const rangosPath = path.join(DIST, "rangos.html");
let rangos = fs.readFileSync(rangosPath, "utf8");
if (!rangos.includes("data-theme-bootstrap")) {
  const themeBootstrap = `<script data-theme-bootstrap>(function(){try{var s=JSON.parse(localStorage.getItem('quetzal-academy-v5')||'{}');var p=(s&&s.workspace&&s.workspace.theme)||'light';var d=p==='dark'||(p==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);var t=d?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme='light';}})();</script>`;
  const lightTokens = `:root,:root[data-theme="light"]{color-scheme:light;font-family:Manrope,Arial,sans-serif;color:#142A34;background:#F6FAFB;--bg:#F6FAFB;--surface:#FFFFFF;--ink:#142A34;--muted:#4A606B;--accent:#007A76;--line:#D6E2E6;--art-bg:radial-gradient(ellipse at 50% 50%,#E4F4F3 0,transparent 68%);--focus:#007A76}:root[data-theme="dark"]{color-scheme:dark;color:#ECF4F5;background:#0D1720;--bg:#0D1720;--surface:#14222E;--ink:#ECF4F5;--muted:#9FB7BE;--accent:#16BDB3;--line:#253A47;--art-bg:radial-gradient(ellipse at 50% 50%,#1B3037 0,transparent 67%);--focus:#5EEAD4}body{margin:0;background:var(--bg);color:var(--ink)}a{color:inherit;text-underline-offset:5px}button{font:inherit}a:focus-visible,button:focus-visible{outline:2px solid var(--focus);outline-offset:6px}.shell{max-width:1480px;margin:auto;padding:32px 48px 72px}.topline{display:flex;justify-content:space-between;gap:24px;font-size:14px;align-items:center}.brand{font-weight:700;letter-spacing:-.4px;text-decoration:none}.back{color:var(--muted);font-size:13px}.intro{padding:72px 0 56px;max-width:880px}.eyebrow{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:var(--accent);font-weight:700}.intro h1{font-size:clamp(42px,6vw,80px);line-height:1.03;font-weight:700;letter-spacing:-.05em;margin:18px 0 24px}.intro p{color:var(--muted);font-size:18px;line-height:1.65;max-width:640px}.intro .motion-note{font-size:12px;max-width:560px;color:var(--muted)}.division{padding:36px 0 56px;border-top:1px solid var(--line)}.division-heading{display:flex;justify-content:space-between;gap:36px;align-items:end;margin-bottom:16px}.division-heading h2{font-size:38px;font-weight:700;letter-spacing:-.04em;margin:9px 0}.division-heading p{font-size:14px;line-height:1.6;color:var(--muted);max-width:380px;margin:0 0 8px}.rank-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px}.rank-item{min-width:0;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 14px 18px}.rank-art{display:flex;align-items:center;justify-content:center;min-height:216px;border-radius:12px;background:var(--art-bg)}.rank-art .crest-svg.hero{width:220px}.rank-meta{display:flex;align-items:center;gap:12px;margin-top:10px}.rank-number{color:var(--muted);font-size:11px;font-variant-numeric:tabular-nums}.rank-item h3{font-size:17px;font-weight:600;margin:8px 0 10px}.rank-item button{color:var(--accent);border:0;background:transparent;font-size:12px;font-weight:600;padding:8px 0;cursor:pointer;display:flex;gap:12px}.rank-item button:hover{color:var(--ink)}.rank-item button:active{transform:translateY(1px)}footer{border-top:1px solid var(--line);padding-top:28px;display:flex;justify-content:space-between;gap:28px;font-size:12px;line-height:1.7;color:var(--muted)}footer p{margin:0;max-width:660px}`;
  rangos = rangos
    .replace('<meta name="theme-color" content="#101f28">', '<meta name="theme-color" content="#007A76">' + themeBootstrap)
    .replace(
      /:root\{color-scheme:dark;font-family:Manrope,Arial,sans-serif;color:#f1f2e9;background:#101f28\}[\s\S]*?footer p\{margin:0;max-width:660px\}/,
      lightTokens,
    )
    .replace("Plumaje · Colección V9", "Plumaje · Colección V11");
  fs.writeFileSync(rangosPath, rangos, "utf8");
  changed.push("dist/rangos.html (theme patch)");
}

// 3. Rebuild dist/sw.js precache manifest from actual dist files
const assetFiles = [
  "./",
  "./index.html",
  "./rangos.html",
  "./manifest.webmanifest",
  "./vendor/mathjax-tex-svg.js",
  "./crests-v9.css?v=11.0.0",
  "./v11.css?v=11.0.0",
];
for (const f of fs.readdirSync(path.join(DIST, "js")).sort()) {
  if (f.endsWith(".js")) assetFiles.push(`./js/${f}?v=11.0.0`);
}
function listAssets(sub) {
  const dir = path.join(DIST, sub);
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = `${sub}/${ent.name}`;
    if (ent.isDirectory()) listAssets(rel);
    else assetFiles.push(`./${rel}`);
  }
}
listAssets("assets");

const swContent = `const CACHE='quetzal-v11.0.0';
const FILES=${JSON.stringify(assetFiles)};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('quetzal-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match('./index.html')));return;}event.respondWith(self.location.hostname==='terminal.local'?fetch(req).catch(()=>caches.match(req)):caches.match(req).then(hit=>hit||fetch(req)));});
`;
fs.writeFileSync(path.join(DIST, "sw.js"), swContent, "utf8");
changed.push("dist/sw.js");

console.log(JSON.stringify({ updatedFiles: changed.length, swFiles: assetFiles.length, changed }, null, 2));
