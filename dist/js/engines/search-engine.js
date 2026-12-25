// Motor de búsqueda global instantánea V14 (normalizado sin acentos).
// Indexa 15 carreras, 38 materias, 189 lecciones, 61 series, 47 laboratorios y módulos V14.
import { catalog, lessons, allSeriesProblems } from "../content.js?v=14.0.0";
import { academicPlans } from "../plans-data.js?v=14.0.0";
import { labCatalog } from "../simulations.js?v=14.0.0";
import { discoveryCatalog } from "../discoveries-v9.js?v=14.0.0";
import { v12LabCatalog } from "../ui/labs-v12.js?v=14.0.0";
import { v13LabCatalog } from "../ui/labs-v13.js?v=14.0.0";
import { v14LabCatalog } from "../ui/labs-v14.js?v=14.0.0";
import { PREUNIV_MODULES } from "./preuniv-v13.js?v=14.0.0";

const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const BASE_LABS = [
  ["derivative", "De secante a tangente", "Cálculo"],
  ["shadow", "Una sombra que cambia", "Cálculo"],
  ["cone", "El cono de cemento", "Cálculo"],
  ["analysis", "El lenguaje de una curva", "Cálculo"],
  ["optimization", "Diseña el área máxima", "Cálculo"],
];

let cachedIndex = null;
function getIndex() {
  if (cachedIndex) return cachedIndex;
  const items = [];
  for (const c of academicPlans.careers) {
    items.push({
      kind: "career",
      kindLabel: "Carrera",
      id: c.slug,
      title: c.name,
      subtitle: `${c.division} · ${c.totalVerifiedPlans} ${c.totalVerifiedPlans === 1 ? "plan verificado" : "planes verificados"}`,
      href: `#subjects`,
      action: "select-career",
      actionId: c.slug,
      searchText: norm(`${c.name} ${c.short} ${c.division} ${c.focus}`),
    });
  }
  for (const c of catalog.courses) {
    items.push({
      kind: "course",
      kindLabel: "Materia",
      id: c.id,
      title: c.title,
      subtitle: `Asignatura DCB · ${c.group}`,
      href: `#course/${c.id}/learn`,
      searchText: norm(`${c.title} ${c.id} ${c.group}`),
    });
  }
  for (const l of lessons) {
    items.push({
      kind: "lesson",
      kindLabel: "Lección",
      id: l.id,
      title: l.title,
      subtitle: `${l.tag} · ${l.duration} min`,
      href: `#lesson/${l.id}`,
      searchText: norm(`${l.title} ${l.tag} ${l.program || ""} ${l.intro || ""}`),
    });
  }
  for (const p of allSeriesProblems) {
    items.push({
      kind: "series",
      kindLabel: "Serie",
      id: p.id,
      title: p.title,
      subtitle: `${p.topic} · ${p.steps.length} pasos`,
      href: `#series/${p.id}`,
      searchText: norm(`${p.title} ${p.topic} ${p.subjectId}`),
    });
  }
  for (const [id, title, area] of [...BASE_LABS, ...labCatalog, ...discoveryCatalog, ...v12LabCatalog, ...v13LabCatalog, ...v14LabCatalog]) {
    items.push({
      kind: "lab",
      kindLabel: "Laboratorio",
      id,
      title,
      subtitle: `Simulación interactiva · ${area}`,
      href: `#labs`,
      action: "lab",
      actionId: id,
      searchText: norm(`${title} ${area} ${id} laboratorio simulacion`),
    });
  }
  for (const m of PREUNIV_MODULES) {
    items.push({
      kind: "lesson",
      kindLabel: "Desde cero",
      id: m.id,
      title: m.title,
      subtitle: `Fundamento preuniversitario · ${m.tagline}`,
      href: `#from-zero/${m.id}`,
      searchText: norm(`${m.title} ${m.tagline} desde cero base preuniversitario`),
    });
  }
  items.push(
    {
      kind: "series",
      kindLabel: "Intensivo",
      id: "exam-tomorrow",
      title: "Modo Examen Mañana",
      subtitle: "Plan priorizado de 30 min a varios días según tu dominio real",
      href: "#exam-tomorrow",
      searchText: norm("examen manana intensivo simulacro preparacion plan urgente"),
    },
    {
      kind: "series",
      kindLabel: "V14",
      id: "exam-center",
      title: "Centro de Exámenes FI",
      subtitle: "617 exámenes reales DCB, 14 fases, examen real e importación editable",
      href: "#exam-center",
      searchText: norm("centro examenes fi dcb reales importacion recuperacion series"),
    },
    {
      kind: "lesson",
      kindLabel: "V14",
      id: "generator",
      title: "Generador paramétrico V14",
      subtitle: "16 familias originales en 8 áreas con verificación SI y residuos",
      href: "#generator",
      searchText: norm("generador parametrico ejercicios infinitos variantes"),
    },
    {
      kind: "lesson",
      kindLabel: "V14",
      id: "whiteboard",
      title: "Pizarra científica interactiva",
      subtitle: "Pasos verificables, cancelaciones, DCL y gráficas",
      href: "#whiteboard",
      searchText: norm("pizarra cientifica pasos dcl cancelacion algebraica"),
    },
    {
      kind: "lesson",
      kindLabel: "V14",
      id: "intelligence",
      title: "Dashboard de inteligencia académica",
      subtitle: "7 niveles de dominio, errores recurrentes y plan personalizado",
      href: "#intelligence",
      searchText: norm("inteligencia academica dominio dashboard fortalezas debilidades"),
    },
    {
      kind: "lesson",
      kindLabel: "V14",
      id: "tutor",
      title: "Tutor Q-01 contextual",
      subtitle: "9 acciones deterministas + conexión opcional a Ollama",
      href: "#tutor",
      searchText: norm("tutor q01 ollama ia inteligencia artificial pista ayuda"),
    },
  );
  cachedIndex = items;
  return items;
}

export function globalSearch(query, limit = 16) {
  const q = norm(query);
  const index = getIndex();
  if (!q) {
    return [
      ...index.filter((x) => x.kind === "career").slice(0, 3),
      ...index.filter((x) => x.kind === "lab").slice(0, 4),
      ...index.filter((x) => x.kind === "lesson").slice(0, 4),
      ...index.filter((x) => x.kind === "series").slice(0, 3),
    ];
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of index) {
    const tNorm = norm(item.title);
    let score = 0;
    if (tNorm === q) score += 100;
    else if (tNorm.startsWith(q)) score += 60;
    else if (tNorm.includes(q)) score += 35;

    let allMatch = true;
    for (const tk of tokens) {
      if (tNorm.includes(tk)) score += 18;
      else if (item.searchText.includes(tk)) score += 8;
      else {
        allMatch = false;
        break;
      }
    }
    if (allMatch && score > 0) scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((x) => x.item);
}
