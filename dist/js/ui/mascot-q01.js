// Mascota robótica aviar original Q-01 de Quetzal AAFI.
// Inspirada en la geometría facetada de quetzal-mark.png (no imita mascotas ajenas).
// Incluye 9 estados expresivos con microanimaciones respetando movimiento reducido.
import { escapeHTML as esc } from "../rendering.js?v=14.0.0";

export const Q01_MOODS = [
  "welcome",
  "learning",
  "focus",
  "happy",
  "correct",
  "error",
  "explaining",
  "celebrating",
  "recovery",
  "pointing",
  "experimenting",
  "boss",
  "exam",
];

const MOOD_META = {
  welcome: {
    label: "Q-01 te da la bienvenida",
    accent: "#14B8A6",
    core: "#2DD4CB",
    eyeStyle: "open",
    wingRotate: 0,
    crestTilt: 0,
  },
  learning: {
    label: "Q-01 está aprendiendo contigo",
    accent: "#0284C7",
    core: "#38BDF8",
    eyeStyle: "attentive",
    wingRotate: -4,
    crestTilt: -5,
  },
  focus: {
    label: "Q-01 está concentrado",
    accent: "#007A76",
    core: "#14B8A6",
    eyeStyle: "focus",
    wingRotate: -8,
    crestTilt: -3,
  },
  happy: {
    label: "Q-01 está contento por tu avance",
    accent: "#10B981",
    core: "#34D399",
    eyeStyle: "smile",
    wingRotate: 8,
    crestTilt: 4,
  },
  correct: {
    label: "Q-01 confirma tu respuesta correcta",
    accent: "#059669",
    core: "#34D399",
    eyeStyle: "spark",
    wingRotate: 12,
    crestTilt: 6,
  },
  error: {
    label: "Q-01 te ayuda a revisar el error",
    accent: "#D97706",
    core: "#FBBF24",
    eyeStyle: "curious",
    wingRotate: -5,
    crestTilt: -10,
  },
  explaining: {
    label: "Q-01 explica el concepto",
    accent: "#6366F1",
    core: "#818CF8",
    eyeStyle: "open",
    wingRotate: 5,
    crestTilt: 3,
  },
  celebrating: {
    label: "Q-01 celebra tu logro",
    accent: "#0EA5E9",
    core: "#2DD4CB",
    eyeStyle: "spark",
    wingRotate: 18,
    crestTilt: 10,
  },
  recovery: {
    label: "Q-01 retomó tu sesión guardada",
    accent: "#0D9488",
    core: "#5EEAD4",
    eyeStyle: "smile",
    wingRotate: 4,
    crestTilt: 2,
  },
  pointing: {
    label: "Q-01 señala una pieza clave",
    accent: "#0284C7",
    core: "#38BDF8",
    eyeStyle: "attentive",
    wingRotate: 14,
    crestTilt: 8,
    overlay: "pointer",
  },
  experimenting: {
    label: "Q-01 experimenta contigo",
    accent: "#00A89D",
    core: "#2DD4CB",
    eyeStyle: "spark",
    wingRotate: 10,
    crestTilt: -6,
    overlay: "probe",
  },
  boss: {
    label: "Q-01 te prepara para el Jefe de unidad",
    accent: "#7C3AED",
    core: "#C4B5FD",
    eyeStyle: "focus",
    wingRotate: 16,
    crestTilt: 0,
    overlay: "aura",
  },
  exam: {
    label: "Q-01 enfocado en tu preparación para el examen",
    accent: "#EA580C",
    core: "#FDBA74",
    eyeStyle: "focus",
    wingRotate: -6,
    crestTilt: 3,
    overlay: "timer",
  },
};

function renderEyes(style, coreColor) {
  if (style === "smile") {
    return `<path d="M40 41 Q45 36 50 41" stroke="${coreColor}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M58 41 Q63 36 68 41" stroke="${coreColor}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  }
  if (style === "spark") {
    return `<polygon points="45,35 47,39 51,40 47,42 45,46 43,42 39,40 43,39" fill="${coreColor}"/>
      <polygon points="63,35 65,39 69,40 65,42 63,46 61,42 57,40 61,39" fill="${coreColor}"/>`;
  }
  if (style === "focus") {
    return `<rect x="39" y="38.5" width="11" height="4" rx="2" fill="${coreColor}"/>
      <rect x="58" y="38.5" width="11" height="4" rx="2" fill="${coreColor}"/>`;
  }
  if (style === "curious") {
    return `<circle cx="45" cy="40" r="3.6" fill="${coreColor}"/>
      <rect x="58.5" y="38.5" width="9.5" height="3.2" rx="1.6" fill="${coreColor}"/>`;
  }
  if (style === "attentive") {
    return `<circle cx="46" cy="40" r="3.4" fill="${coreColor}"/>
      <circle cx="64" cy="40" r="3.4" fill="${coreColor}"/>`;
  }
  return `<rect x="40" y="37" width="9" height="6" rx="3" fill="${coreColor}"/>
    <rect x="59" y="37" width="9" height="6" rx="3" fill="${coreColor}"/>`;
}

let q01Counter = 0;

function renderMoodOverlay(overlay, core, accent) {
  if (overlay === "pointer") {
    return `<line x1="92" y1="45" x2="106" y2="33" stroke="${core}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="105" cy="34" r="3" fill="${core}" class="q01-beacon"/>`;
  }
  if (overlay === "probe") {
    return `<circle cx="54" cy="54" r="46" fill="none" stroke="${core}" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.55"/>
      <circle cx="96" cy="24" r="4" fill="${core}" opacity="0.9"/>
      <circle cx="14" cy="78" r="2.8" fill="${accent}" opacity="0.85"/>`;
  }
  if (overlay === "aura") {
    return `<polygon points="54,2 96,26 96,82 54,106 12,82 12,26" fill="none" stroke="${core}" stroke-width="1.8" opacity="0.55"/>`;
  }
  if (overlay === "timer") {
    return `<circle cx="54" cy="54" r="47" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="14 8" opacity="0.5"/>`;
  }
  return "";
}

export function q01Mascot({ mood = "welcome", size = 56, label = "" } = {}) {
  const m = Q01_MOODS.includes(mood) ? mood : "welcome";
  const cfg = MOOD_META[m];
  q01Counter = (q01Counter + 1) % 100000;
  const uid = `q01-${m}-${q01Counter}`;
  const aria = label || cfg.label;
  return `<span class="q01-wrap q01-mood-${m}" style="width:${size}px;height:${size}px" role="img" aria-label="${esc(aria)}">
    <svg class="q01-svg" viewBox="0 0 108 108" width="${size}" height="${size}" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E3A47"/>
          <stop offset="100%" stop-color="#0D1E27"/>
        </linearGradient>
        <linearGradient id="${uid}-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${cfg.core}"/>
          <stop offset="100%" stop-color="${cfg.accent}"/>
        </linearGradient>
      </defs>
      ${renderMoodOverlay(cfg.overlay, cfg.core, cfg.accent)}
      <!-- Sombra de flotación -->
      <ellipse class="q01-shadow" cx="54" cy="98" rx="22" ry="4" fill="#0D1E27" opacity="0.14"/>
      <g class="q01-body-group">
        <!-- Cresta / antena geométrica -->
        <g transform="rotate(${cfg.crestTilt} 54 24)">
          <polygon points="54,6 47,22 54,19" fill="${cfg.core}"/>
          <polygon points="54,10 61,23 54,20" fill="${cfg.accent}" opacity="0.88"/>
          <circle cx="54" cy="6" r="2.6" fill="${cfg.core}" class="q01-beacon"/>
        </g>
        <!-- Plumas cola robótica -->
        <polygon points="48,79 44,94 51,89" fill="${cfg.accent}" opacity="0.9"/>
        <polygon points="60,79 64,94 57,89" fill="${cfg.accent}" opacity="0.9"/>
        <polygon points="54,80 51,95 57,95" fill="${cfg.core}"/>
        <!-- Ala izquierda -->
        <g class="q01-wing-left" transform="rotate(${-cfg.wingRotate} 34 58)">
          <polygon points="34,50 8,40 16,58 34,67" fill="url(#${uid}-wing)"/>
          <polygon points="32,57 14,60 22,70 35,69" fill="${cfg.accent}" opacity="0.72"/>
        </g>
        <!-- Ala derecha -->
        <g class="q01-wing-right" transform="rotate(${cfg.wingRotate} 74 58)">
          <polygon points="74,50 100,40 92,58 74,67" fill="url(#${uid}-wing)"/>
          <polygon points="76,57 94,60 86,70 73,69" fill="${cfg.accent}" opacity="0.72"/>
        </g>
        <!-- Torso facetado -->
        <polygon points="34,51 54,47 74,51 67,80 54,86 41,80" fill="url(#${uid}-shell)" stroke="${cfg.core}" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- Núcleo energético -->
        <polygon class="q01-core" points="54,58 61,65 54,73 47,65" fill="${cfg.core}"/>
        <polygon points="54,61 57.5,65 54,69 50.5,65" fill="#FFFFFF" opacity="0.85"/>
        <!-- Cabeza / casco geométrico -->
        <polygon points="32,33 44,21 64,21 76,33 73,50 54,54 35,50" fill="url(#${uid}-shell)" stroke="${cfg.core}" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- Visor holográfico -->
        <rect x="35" y="31" width="38" height="17" rx="8" fill="#07131A" stroke="${cfg.accent}" stroke-width="1.2"/>
        ${renderEyes(cfg.eyeStyle, cfg.core)}
        <!-- Pico geométrico -->
        <polygon points="50,47 58,47 54,54" fill="${cfg.core}"/>
      </g>
    </svg>
  </span>`;
}

export function q01Coach({
  mood = "pointing",
  kicker = "Q-01 TE GUÍA",
  title = "",
  text = "",
  hint = "",
  actionHtml = "",
  size = 64,
} = {}) {
  const m = Q01_MOODS.includes(mood) ? mood : "pointing";
  return `<aside class="q01-coach q01-coach-${m}" aria-label="${esc(title || kicker)}">
    <div class="q01-coach-avatar">${q01Mascot({ mood: m, size })}</div>
    <div class="q01-coach-body">
      <span class="eyebrow">${esc(kicker)}</span>
      ${title ? `<strong>${esc(title)}</strong>` : ""}
      ${text ? `<p>${esc(text)}</p>` : ""}
      ${hint ? `<small class="q01-coach-hint">${esc(hint)}</small>` : ""}
    </div>
    ${actionHtml ? `<div class="q01-coach-action">${actionHtml}</div>` : ""}
  </aside>`;
}
