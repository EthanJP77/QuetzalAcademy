// Interfaz de la Pizarra Científica Interactiva — Quetzal Academy V14.
import { math, escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";
import {
  WHITEBOARD_PRESETS,
  renderWhiteboardVisual,
} from "../engines/whiteboard-v14.js?v=14.0.0";

export function whiteboardView(state, ctx = {}) {
  const preset = WHITEBOARD_PRESETS.find((p) => p.id === ctx.presetId) || WHITEBOARD_PRESETS[0];
  const visibleSteps = Math.max(1, Math.min(preset.steps.length, ctx.visibleSteps || preset.steps.length));
  const repMode = ctx.repMode || "symbolic"; // symbolic | numeric | visual
  const numVals = preset.numericFn ? preset.numericFn() : {};
  const stepCheck = ctx.stepCheck || null;

  return `<a class="text-link back-link" href="#tools">${icon("back")} Herramientas</a>
  <header class="v14-hero">
    <div>
      <span class="eyebrow">PIZARRA CIENTÍFICA INTERACTIVA · V14.0</span>
      <h1>Entiende qué cambió entre cada paso.</h1>
      <p>Alterna entre representación simbólica, numérica y visual (DCL, gráficas y campos vectoriales), con resaltado de términos y verificación de equivalencia.</p>
    </div>
    ${q01Mascot({ mood: "pointing", size: 78 })}
  </header>

  <section class="v14-card paper">
    <div class="v14-filter-bar">
      <select id="wb-preset" aria-label="Elegir desarrollo">
        ${WHITEBOARD_PRESETS.map((p) => `<option value="${esc(p.id)}" ${p.id === preset.id ? "selected" : ""}>${esc(p.domain)} · ${esc(p.title)}</option>`).join("")}
      </select>
      <div class="v14-seg" role="group" aria-label="Modo de representación">
        <button type="button" class="v14-seg-btn ${repMode === "symbolic" ? "is-active" : ""}" data-action="wb-rep" data-id="symbolic">Simbólica</button>
        <button type="button" class="v14-seg-btn ${repMode === "numeric" ? "is-active" : ""}" data-action="wb-rep" data-id="numeric">Numérica</button>
        <button type="button" class="v14-seg-btn ${repMode === "visual" ? "is-active" : ""}" data-action="wb-rep" data-id="visual">Visual</button>
      </div>
    </div>

    <h2>${esc(preset.title)}</h2>

    ${
      repMode === "visual"
        ? `<div class="v14-wb-visual">${renderWhiteboardVisual(preset.visualKind)}</div>`
        : repMode === "numeric"
          ? `<div class="v14-wb-numeric">
              <span class="eyebrow">${esc(preset.numericLabel)}</span>
              <div class="v14-comp-grid">${Object.entries(numVals).map(([k, v]) => `<div class="v14-comp-chip"><strong>${esc(k)}</strong><span>${esc(String(v))}</span></div>`).join("")}</div>
            </div>`
          : ""
    }

    <div class="v14-wb-steps">
      ${preset.steps
        .slice(0, visibleSteps)
        .map(
          (st, i) => `<article class="v14-wb-step">
            <div class="v14-wb-num">Paso ${i + 1}</div>
            <div class="v14-wb-body">
              <div class="v14-wb-tex">${math(st.tex, true)}</div>
              <div class="v14-wb-meta">
                <span><strong>Qué cambió:</strong> ${esc(st.whatChanged)}</span>
                <span><strong>Por qué es válido:</strong> ${esc(st.whyValid)}</span>
                ${st.cancelled ? `<span class="v14-cancel-chip">Cancelado: ${esc(st.cancelled)}</span>` : ""}
              </div>
            </div>
          </article>`,
        )
        .join("")}
    </div>

    <div class="v14-cta-row">
      <button type="button" class="btn secondary" data-action="wb-step-prev" ${visibleSteps <= 1 ? "disabled" : ""}>Ocultar último paso</button>
      <button type="button" class="btn primary" data-action="wb-step-next" ${visibleSteps >= preset.steps.length ? "disabled" : ""}>Siguiente paso ${icon("arrow")}</button>
    </div>

    <div class="v14-wb-sandbox">
      <h3>Comprueba tu propio paso algebraico</h3>
      <p class="muted">Escribe dos expresiones en x para verificar si el paso algebraico conserva equivalencia.</p>
      <div class="v14-input-row">
        <input type="text" id="wb-prev-expr" class="v14-input" value="${esc(ctx.prevExpr || "2*(x+3)-4")}" placeholder="Expresión anterior (ej. 2*(x+3)-4)" aria-label="Expresión anterior">
        <input type="text" id="wb-next-expr" class="v14-input" value="${esc(ctx.nextExpr || "2*x+2")}" placeholder="Tu siguiente paso (ej. 2*x+2)" aria-label="Siguiente paso">
        <button type="button" class="btn primary" data-action="wb-check-step">Validar paso</button>
      </div>
      ${stepCheck ? `<div class="feedback ${stepCheck.ok ? "correct" : "retry"}" role="status"><div><strong>${stepCheck.ok ? "Transformación válida" : "Revisa la equivalencia"}</strong><p>${esc(stepCheck.message)}</p></div></div>` : ""}
    </div>
  </section>`;
}
