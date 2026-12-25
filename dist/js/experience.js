import { badge, icon } from "./visuals.js?v=14.0.0";
import { rank, threshold, divisions, roman } from "./progress.js?v=14.0.0";

// Original line work: the paired, rising strokes echo the official quetzal's
// wing angles. The supplied mark itself is never distorted or reconstructed.
export function wingField(kind = "stage") {
  const feathers = Array.from({ length: 6 }, (_, i) => {
    const y = 215 + i * 13,
      tip = 34 + i * 17;
    return `<g class="wing-pair" style="--order:${i}"><path d="M276 ${y}  ${tip} ${65 + i * 23}  ${tip + 23} ${101 + i * 23}  254 ${y + 22}"/><path d="M324 ${y}  ${600 - tip} ${65 + i * 23}  ${577 - tip} ${101 + i * 23}  346 ${y + 22}"/></g>`;
  }).join("");
  return `<svg class="wing-field ${kind}" viewBox="0 0 600 430" fill="none" aria-hidden="true"><g class="field-guides"><path d="M300 30V405M25 215H575"/><circle cx="300" cy="215" r="155"/><circle cx="300" cy="215" r="118"/><path d="m289 21 11 9 11-9M289 408l11-9 11 9"/></g><g class="field-feathers">${feathers}</g></svg>`;
}

export const rankName = (i) =>
  divisions[Math.floor(i / 5)] + " " + roman[i % 5];
const tierNotes = [
  "Cobre cálido, alas abiertas y primeras plumas. Cada avance añade una pieza al vuelo.",
  "Plumaje articulado y reflejos de plata. Las alas se afinan y la cola gana presencia.",
  "Alas doradas, cresta elevada y nuevas plumas. Una composición que celebra tu constancia.",
  "Cristales, ojos luminosos y un plumaje de luz fría. La geometría se vuelve más compleja.",
  "Obsidiana, jade luminoso y una cola monumental. En Ónice V, el quetzal alcanza su máxima expansión.",
];

export function rankExhibit(index, xp) {
  const i = Math.max(0, Math.min(24, index)),
    t = Math.floor(i / 5),
    current = rank(xp);
  return `<section class="rank-exhibit" id="rank-exhibit" aria-label="Galería de emblemas"><div class="exhibit-heading"><span class="eyebrow">Colección Quetzal / 25 emblemas</span><span>${String(i + 1).padStart(2, "0")} / 25</span></div><div class="division-tabs" role="group" aria-label="División del emblema">${divisions.map((name, k) => `<button data-action="gallery-tier" data-id="${k}" aria-pressed="${k === t}">${name}</button>`).join("")}</div><div class="exhibit-body"><div class="emblem-stage tier-${t}">${wingField()}<div class="stage-emblem">${badge(i, "exhibit-badge", true)}</div><span class="stage-coordinate">QUETZAL / ${String(i + 1).padStart(2, "0")}</span></div><div class="exhibit-copy"><span class="eyebrow">${i === current.index ? "Tu emblema actual" : i < current.index ? "Emblema alcanzado" : "Por descubrir"}</span><h2>${rankName(i)}</h2><p>${tierNotes[t]}</p><div class="subrank-select" role="group" aria-label="Subrango">${roman.map((n, k) => `<button data-action="gallery-sub" data-id="${t * 5 + k}" aria-pressed="${k === i % 5}" aria-label="Ver ${divisions[t]} ${n}">${n}</button>`).join("")}</div><div class="exhibit-threshold"><span>${threshold(i).toLocaleString("es-MX")} XP</span><span>para alcanzar este emblema</span></div><button class="btn secondary preview-ceremony" data-action="rank-preview" data-id="${i}">${icon("spark")} Ver celebración</button><small class="preview-note">Vista previa. No modifica tu progreso.</small></div></div><div class="exhibit-navigation"><button class="text-btn" data-action="gallery-step" data-id="-1" aria-label="Emblema anterior" ${i === 0 ? "disabled" : ""}>${icon("back")} Anterior</button><span>Un mismo quetzal. Veinticinco formas de avanzar.</span><button class="text-btn" data-action="gallery-step" data-id="1" aria-label="Emblema siguiente" ${i === 24 ? "disabled" : ""}>Siguiente ${icon("arrow")}</button></div></section>`;
}

export function ceremony(index, { preview = false, xp = 0 } = {}) {
  const i = Math.max(0, Math.min(24, index)),
    t = Math.floor(i / 5);
  const particles = Array.from(
    { length: 12 },
    (_, k) =>
      `<i style="--angle:${k * 30}deg;--delay:${(k % 3) * 55}ms;--reach:${112 + (k % 3) * 24}px"></i>`,
  ).join("");
  return `<div class="ceremony crest-reveal ${i % 5 === 0 ? "division-promotion" : "subrank-promotion"} tier-${t}"><span class="ceremony-kicker">${preview ? "Vista previa / Celebración" : "Nuevo emblema / Quetzal Academy"}</span><div class="ceremony-stage">${wingField("celebration")}<div class="ceremony-particles" aria-hidden="true">${particles}</div><div class="ceremony-emblem">${badge(i, "ceremony-badge", true)}</div></div><div class="ceremony-copy"><span class="eyebrow">${preview ? "Así se celebra tu avance" : i % 5 === 0 ? "Nueva división" : "Nuevo subrango"}</span><h2>${rankName(i)}</h2><p>${preview ? "Cada nuevo emblema reconoce lo que vas construyendo." : "Una nueva marca de tu esfuerzo y constancia."}</p><span class="ceremony-xp">${preview ? threshold(i).toLocaleString("es-MX") + " XP para alcanzarlo" : xp.toLocaleString("es-MX") + " XP acumulados"}</span><button class="btn primary" data-action="close-modal">${preview ? "Volver a la colección" : "Continuar aprendiendo"} ${icon("arrow")}</button>${preview ? "<small>Esta vista previa no otorga XP.</small>" : ""}</div></div>`;
}
