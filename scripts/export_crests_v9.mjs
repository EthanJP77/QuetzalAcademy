/** Deterministic, standalone SVG exports and geometry validation. */
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const moduleText=await readFile(path.join(root,'dist/js/crests-v9.js'),'utf8');
const {crest,crestInfo}=await import(`data:text/javascript;base64,${Buffer.from(moduleText).toString('base64')}`);
const out=path.join(root,'dist/assets/ranks');
await mkdir(out,{recursive:true});
const cells=[];const names=[];
const htmlRows=[];
for(let i=0;i<25;i++){
 const info=crestInfo(i),name=`${String(i+1).padStart(2,'0')}-${['bronce','plata','oro','platino','onice'][info.tier]}-${info.sub+1}`;
 const svg=crest(i,{size:'hero',idPrefix:`export-${i}`});
 // Every generated path uses explicit commands and finite coordinates. No eval.
 for(const [,d]of svg.matchAll(/\bd="([^"]+)"/g)){
  if(/NaN|Infinity|undefined/.test(d))throw new Error(`Invalid path in ${name}`);
  const nums=d.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi)?.map(Number)||[];
  if(nums.some(n=>Math.abs(n)>360))throw new Error(`Out-of-bounds path in ${name}`);
 }
 const refs=[...svg.matchAll(/(?:url\(#|aria-labelledby=")([^)"]+)/g)].map(m=>m[1]);
 const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 if(new Set(ids).size!==ids.length||refs.some(id=>!ids.includes(id)))throw new Error(`Bad IDs in ${name}`);
 await writeFile(path.join(out,`${name}.svg`),svg+'\n');
 const x=48+(info.sub*300),y=114+(info.tier*340);
 cells.push(`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="280" height="318" rx="12" fill="#142833"/>${svg.replace('viewBox="0 0 360 340"', 'x="15" y="0" width="250" height="256" viewBox="0 0 360 340"')}<text x="140" y="280" text-anchor="middle" fill="#f1f2e9" font-size="18">${info.name}</text><text x="140" y="301" text-anchor="middle" fill="#91b4aa" font-size="12">Plumaje ${i+1} / 25</text></g>`);
 names.push(name);
 htmlRows.push(`<article class="rank-item" aria-labelledby="name-${i}"><div class="rank-art" data-crest="${i}">${svg}</div><div class="rank-meta"><span class="rank-number">${String(i+1).padStart(2,'0')}</span><h3 id="name-${i}">${info.name}</h3></div><button type="button" data-replay="${i}" aria-label="Repetir ascenso a ${info.name}">Ver ascenso <span aria-hidden="true">↗</span></button></article>`);
}
const gallery=`<svg xmlns="http://www.w3.org/2000/svg" width="1588" height="1848" viewBox="0 0 1588 1848" role="img" aria-labelledby="gallery-title gallery-desc"><title id="gallery-title">Quetzal Academy · Galería de rangos V9</title><desc id="gallery-desc">Veinticinco emblemas originales en cinco divisiones. El quetzal oficial protagoniza cada silueta.</desc><rect width="1588" height="1848" fill="#101f28"/><g font-family="Arial, sans-serif"><text x="48" y="49" fill="#f1f2e9" font-size="28">Quetzal Academy</text><text x="48" y="78" fill="#82c8ae" font-size="16">PLUMAJE · 25 emblemas · Bronce a Ónice</text>${cells.join('')}</g></svg>`;
await writeFile(path.join(out,'gallery.svg'),gallery+'\n');
const descriptions=[
 'El primer vuelo. Cobre cálido, contornos abiertos y un plumaje que comienza a desplegarse.',
 'Mayor precisión. Plumas articuladas, nervaduras finas y una luz de plata que sigue el contorno del ave.',
 'Un vuelo que impone. La corona solar acompaña a alas más amplias y una cola que gana presencia.',
 'Ligereza y claridad. Facetas, órbitas abiertas y pequeños cristales prolongan la geometría del quetzal.',
 'El máximo horizonte. Un manto oscuro, luz de jade y el cenit de Ónice V reconocen un recorrido extraordinario.'
];
const sections=[0,1,2,3,4].map(t=>`<section class="division" aria-labelledby="division-${t}"><div class="division-heading"><div><span class="eyebrow">División ${String(t+1).padStart(2,'0')}</span><h2 id="division-${t}">${crestInfo(t*5).division}</h2></div><p>${descriptions[t]}</p></div><div class="rank-grid">${htmlRows.slice(t*5,t*5+5).join('')}</div></section>`).join('');
const html=`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101f28"><meta name="description" content="Galería de los 25 emblemas de Quetzal Academy: un quetzal que evoluciona con tu aprendizaje."><title>Rangos · Quetzal Academy</title><link rel="stylesheet" href="./crests-v9.css?v=9.0.0"><style>
@font-face{font-family:Manrope;src:url('./assets/fonts/manrope-regular.woff') format('woff');font-display:swap}:root{color-scheme:dark;font-family:Manrope,Arial,sans-serif;color:#f1f2e9;background:#101f28}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-underline-offset:5px}button{font:inherit}a:focus-visible,button:focus-visible{outline:2px solid #a3f3cb;outline-offset:6px}.shell{max-width:1480px;margin:auto;padding:32px 48px 72px}.topline{display:flex;justify-content:space-between;gap:24px;font-size:14px;align-items:center}.brand{font-weight:700;letter-spacing:-.4px;text-decoration:none}.back{color:#a8c0b8;font-size:13px}.intro{padding:88px 0 64px;max-width:880px}.eyebrow{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#82c8ae}.intro h1{font-size:clamp(44px,6vw,84px);line-height:1.03;font-weight:500;letter-spacing:-.06em;margin:20px 0 28px}.intro p{color:#b6cbc4;font-size:18px;line-height:1.65;max-width:640px}.intro .motion-note{font-size:12px;max-width:560px;color:#91aaa1}.division{padding:36px 0 60px;border-top:1px solid #2a414a}.division-heading{display:flex;justify-content:space-between;gap:36px;align-items:end;margin-bottom:16px}.division-heading h2{font-size:40px;font-weight:500;letter-spacing:-.045em;margin:9px 0}.division-heading p{font-size:14px;line-height:1.6;color:#a8c0b8;max-width:380px;margin:0 0 8px}.rank-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px}.rank-item{min-width:0;border-bottom:1px solid #2a414a;padding:0 0 22px}.rank-art{display:flex;align-items:center;justify-content:center;min-height:224px;background:radial-gradient(ellipse at 50% 50%,#1b3037 0,transparent 67%)}.rank-art .crest-svg.hero{width:240px}.rank-meta{display:flex;align-items:center;gap:12px}.rank-number{color:#7d9a91;font-size:11px;font-variant-numeric:tabular-nums}.rank-item h3{font-size:17px;font-weight:500;margin:8px 0 12px}.rank-item button{color:#82c8ae;border:0;background:transparent;font-size:12px;padding:8px 0;cursor:pointer;display:flex;gap:12px}.rank-item button:hover{color:#f1f2e9}.rank-item button:active{transform:translateY(1px)}footer{border-top:1px solid #2a414a;padding-top:28px;display:flex;justify-content:space-between;gap:28px;font-size:12px;line-height:1.7;color:#91aaa1}footer p{margin:0;max-width:660px}@media(max-width:1000px){.shell{padding:24px}.rank-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.rank-art{min-height:220px}.division-heading{align-items:start}.intro{padding:64px 0 48px}}@media(max-width:600px){.shell{padding:24px 20px 48px}.topline{font-size:13px}.intro{padding:62px 0 36px}.intro p{font-size:16px}.division{padding:30px 0 40px}.division-heading{display:block;margin-bottom:12px}.division-heading h2{font-size:34px}.division-heading p{font-size:13px;margin:10px 0 20px}.rank-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px}.rank-art{min-height:170px}.rank-item h3{font-size:15px}.rank-item{padding-bottom:16px}.rank-meta{gap:8px}footer{display:block}footer p+ p{margin-top:18px}}
</style></head><body><a href="#galeria" style="position:absolute;left:-9999px" onfocus="this.style.left='20px'" onblur="this.style.left='-9999px'">Saltar a la galería</a><div class="shell"><header class="topline"><a class="brand" href="./index.html">Quetzal Academy</a><a class="back" href="./index.html">Volver a la aplicación</a></header><main id="galeria"><div class="intro"><span class="eyebrow">Plumaje · Colección V9</span><h1>Tu esfuerzo<br>toma vuelo.</h1><p>Veinticinco emblemas. Cinco divisiones. Un quetzal que transforma su plumaje conforme avanzas en tu aprendizaje.</p><p class="motion-note">Esta galería permite observar la evolución artística. No modifica tu rango ni tu progreso. Las celebraciones respetan tu preferencia de movimiento reducido.</p></div>${sections}</main><footer><p>Una identidad original construida a partir de la geometría del quetzal oficial. Los emblemas reconocen el esfuerzo y el dominio; el aprendizaje es gratuito en todas las divisiones.</p><p>Iniciativa estudiantil de Quetzal AAFI.<br>Sin afirmar aval institucional de la UNAM.</p></footer></div><script type="module">import {crest} from './js/crests-v9.js?v=9.0.0';document.addEventListener('click',event=>{const button=event.target.closest('[data-replay]');if(!button)return;const index=Number(button.dataset.replay),holder=document.querySelector('[data-crest="'+index+'"]');holder.classList.remove('crest-reveal');holder.innerHTML=crest(index,{size:'hero',idPrefix:'replay'});requestAnimationFrame(()=>holder.classList.add('crest-reveal'));});</script></body></html>`;
await writeFile(path.join(root,'dist/rangos.html'),html+'\n');
// A repeated caller-supplied prefix must still never cause a collision.
const repeated=crest(24,{idPrefix:'same'})+crest(24,{idPrefix:'same'});
const ids=[...repeated.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
if(new Set(ids).size!==ids.length)throw new Error('Repeated invocation ID collision');
if(crestInfo(-10).index!==0||crestInfo(99).index!==24||crestInfo(NaN).index!==0)throw new Error('Bad index clamping');
console.log(`Exported ${names.length} standalone emblems + gallery.svg + rangos.html. Geometry, IDs and bounds checks passed.`);
