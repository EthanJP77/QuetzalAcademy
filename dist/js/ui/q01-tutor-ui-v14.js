// Interfaz del Tutor Académico Inteligente Q-01 — Quetzal Academy V14.
import { catalog, lessons } from "../content.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "../rendering.js?v=14.0.0";
import { icon } from "../visuals.js?v=14.0.0";
import { q01Mascot } from "./mascot-q01.js?v=14.0.0";
import { AI_PROVIDERS } from "../core/ai-provider-v14.js?v=14.0.0";
import { Q01_ACTIONS, buildTutorContext } from "../engines/q01-tutor-v14.js?v=14.0.0";

export function q01TutorView(state, ctx = {}) {
  const tctx = buildTutorContext(state, { lessonId: ctx.lessonId, courseId: ctx.courseId });
  const resp = ctx.response || null;
  const v14 = state?.workspace?.v14 || {};
  const activeProvider = v14.aiProvider || "deterministic";
  const ollamaProbe = ctx.ollamaProbe || null;

  return `<a class="text-link back-link" href="#home">${icon("back")} Inicio</a>
  <header class="v14-hero">
    <div>
      <span class="eyebrow">Q-01 · TUTOR ACADÉMICO CONTEXTUAL</span>
      <h1>Tu guía de estudio basada en evidencia.</h1>
      <p>Q-01 conoce tu materia, tus prerrequisitos y tus errores recientes. Distingue siempre entre respuestas deterministas verificadas y un modelo de lenguaje opcional conectado.</p>
    </div>
    ${q01Mascot({ mood: resp?.mood || "explaining", size: 86 })}
  </header>

  <section class="v14-card paper">
    <div class="v14-filter-bar">
      <select id="tutor-course" aria-label="Materia actual">
        ${catalog.courses.map((c) => `<option value="${esc(c.id)}" ${c.id === tctx.course.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}
      </select>
      <select id="tutor-lesson" aria-label="Lección actual">
        ${lessons.slice(0, 60).map((l) => `<option value="${esc(l.id)}" ${l.id === tctx.lesson?.id ? "selected" : ""}>${esc(l.title)}</option>`).join("")}
      </select>
    </div>

    <div class="v14-gen-meta">
      <span class="v14-pill is-official">${esc(tctx.course.title)}</span>
      <span class="v14-pill">Dominio: ${esc(tctx.mastery?.label || "Sin iniciar")}</span>
      <span class="v14-pill">Prerrequisitos: ${tctx.prerequisites.length}</span>
    </div>

    <label class="notes-label" for="tutor-input">Escribe tu procedimiento, duda o respuesta a revisar (opcional)</label>
    <input type="text" id="tutor-input" class="v14-input" value="${esc(ctx.input || "")}" placeholder="Ej. 2*x, 500 cm, [4, -12], o una pregunta breve…" aria-label="Procedimiento o pregunta para Q-01">

    <div class="v14-action-grid">
      ${Q01_ACTIONS.map((a) => `<button type="button" class="btn secondary" data-action="tutor-run" data-id="${esc(a.id)}">${esc(a.label)}</button>`).join("")}
    </div>

    ${
      resp
        ? `<article class="v14-tutor-response">
            <div class="v14-tutor-head">
              ${q01Mascot({ mood: resp.mood, size: 46 })}
              <div>
                <span class="v14-pill ${resp.usedLLM ? "is-official" : "is-ok"}">${esc(resp.engineBadge)}</span>
                <h2>${esc(resp.title)}</h2>
              </div>
            </div>
            <p>${rich(resp.body)}</p>
            ${resp.formulaTex ? `<div class="v14-formula-box">${math(resp.formulaTex, true)}</div>` : ""}
            ${resp.llmSupplement ? `<div class="v14-llm-box"><span class="eyebrow">COMPLEMENTO DE MODELO DE LENGUAJE OPCIONAL</span><p>${esc(resp.llmSupplement)}</p></div>` : ""}
            ${
              resp.contextSummary?.officialReferences?.length
                ? `<div class="v14-refs"><small><strong>Fuentes oficiales DCB relacionadas:</strong> ${resp.contextSummary.officialReferences.map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>`).join(" · ")}</small></div>`
                : ""
            }
          </article>`
        : ""
    }
  </section>

  <section class="v14-card paper">
    <h2>IA opcional y gratuita (sin API keys obligatorias)</h2>
    <p class="muted">La plataforma funciona 100% offline en modo determinista. Ninguna clave se almacena en el navegador ni en el repositorio.</p>
    <div class="v14-provider-grid">
      ${AI_PROVIDERS.map(
        (p) => `<button type="button" class="v14-provider-card ${activeProvider === p.id ? "is-active" : ""}" data-action="ai-set-provider" data-id="${p.id}">
          <strong>${esc(p.name)}</strong>
          <small>${esc(p.cost)}</small>
          <p>${esc(p.description)}</p>
        </button>`,
      ).join("")}
    </div>
    ${
      activeProvider === "ollama"
        ? `<div class="v14-input-row" style="margin-top:12px">
            <input type="text" id="ai-ollama-url" class="v14-input" value="${esc(v14.ollamaUrl || "http://127.0.0.1:11434")}" aria-label="URL de Ollama local">
            <input type="text" id="ai-ollama-model" class="v14-input" value="${esc(v14.ollamaModel || "llama3.2")}" aria-label="Modelo Ollama">
            <button type="button" class="btn secondary" data-action="ai-probe-ollama">Probar Ollama</button>
          </div>
          ${ollamaProbe ? `<small class="muted">${ollamaProbe.available ? `Conectado (${ollamaProbe.models.join(", ") || "sin modelos listados"})` : `No detectado (${esc(ollamaProbe.error || "offline")}). Se mantiene el tutor determinista.`}</small>` : ""}`
        : ""
    }
  </section>`;
}
