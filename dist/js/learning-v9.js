// Microlecciones Visuales V13 en secuencia pedagógica de 10 fases (A–J)
// Compatibles con learningState (stage: 0 | 1 | 2) y pruebas heredadas.
import { findLesson, allTeachingGuides } from "./content.js?v=14.0.0";
import { math, rich, escapeHTML as esc } from "./rendering.js?v=14.0.0";
import { icon } from "./visuals.js?v=14.0.0";
import { getLessonProgress } from "./study-engine-v11.js?v=14.0.0";
import { getLessonSeriesLinks } from "./schema-v11.js?v=14.0.0";
import {
  lessonProgressBar,
  careerTransferCard,
  selfCheckRubricCard,
} from "./components-v11.js?v=14.0.0";
import { q01Coach } from "./ui/mascot-q01.js?v=14.0.0";
import { getLessonVisualSpec } from "./engines/visual-lesson-map-v13.js?v=14.0.0";
import { renderEquationAnatomy } from "./engines/equation-anatomy-v13.js?v=14.0.0";
import { detectKnowledgeGaps } from "./engines/from-zero-engine-v13.js?v=14.0.0";

const btn = (text, action, id, more = "", cls = "secondary") =>
  `<button type="button" class="btn ${cls}" data-action="${action}" data-id="${id}" ${more}>${text}</button>`;

const stages = ["Descubre (A–E)", "Resuelve (F–G)", "Domina (H–J)"];
const PHASES = [
  ["A", "Curiosidad", 0],
  ["B", "Situación", 0],
  ["C", "Experimento", 0],
  ["D", "Intuición", 0],
  ["E", "Fórmula", 0],
  ["F", "Ejemplo", 1],
  ["G", "Acompañado", 1],
  ["H", "Solo", 2],
  ["I", "Examen", 2],
  ["J", "Ingeniería", 2],
];

export function learningState(state, id) {
  return (
    state.workspace.learning?.[id] || { stage: 0, revealed: 1, check: null }
  );
}

export function lessonV9(l, state, renderViz) {
  const visSpec = getLessonVisualSpec(l);
  const diagram = l.id === "chain" ? "composition" : (l.viz || visSpec?.labId || null);
  const guide = allTeachingGuides[l.id];
  const level =
    state.workspace.level === "basic"
      ? "zero"
      : state.workspace.level || "normal";
  const mode = level === "zero" ? "zero" : level === "exam" ? "exam" : "normal";
  const v = learningState(state, l.id);
  const stage = v.stage || 0;
  const lev = guide?.levels[mode];
  const paragraphs = lev?.paragraphs || [
    mode === "zero"
      ? l.basic || l.alternate
      : mode === "exam"
        ? l.why
        : l.idea,
  ];
  const readIndex = Math.min(v.read || 0, paragraphs.length - 1);
  const check = guide?.check;
  const correct = v.check !== null && String(v.check) === String(check?.answer);
  const stepCount = Math.min(v.revealed || 1, l.exampleSteps.length);
  const progress = getLessonProgress(l.id, state);
  const seriesLinks = getLessonSeriesLinks(l.id);
  const gaps = detectKnowledgeGaps(state, l.id);
  const activeEqTerm = Number(v.eqTerm) || 0;

  let content = "";
  if (stage === 0) {
    content = `
    <section class="ml-phase-card ml-spark paper">
      <div class="ml-phase-tag"><span>A</span> Pregunta inicial · B. Situación cotidiana</div>
      <h2>${esc(visSpec?.curiosityQuestion || `¿Por qué importa «${l.title}»?`)}</h2>
      <p class="ml-scene">${icon("spark")} <span>${esc(visSpec?.everydayScene || guide?.opening || l.intro)}</span></p>
    </section>

    ${
      diagram
        ? `<section class="ml-phase-card ml-live-lab paper">
            <div class="ml-phase-tag"><span>C</span> Experimenta antes de memorizar</div>
            ${renderViz(diagram, visSpec?.defaults || {}, false)}
            <div class="ml-lab-foot">
              <small>${esc(visSpec?.challengePrompt || "Mueve los controles para ver cómo responde el fenómeno.")}</small>
              ${btn("Abrir en Laboratorio " + icon("arrow"), "lab", diagram, "", "text-btn")}
            </div>
          </section>`
        : ""
    }

    <article class="learning-paper paper">
      <div class="ml-phase-tag"><span>D</span> Explicación intuitiva</div>
      <h2>${esc(lev?.title || "Ahora ponle palabras sencillas.")}</h2>
      ${
        readIndex > 0
          ? `<details class="previous-explanation"><summary>Volver a lo anterior</summary>${paragraphs
              .slice(0, readIndex)
              .map((p) => `<p>${rich(p)}</p>`)
              .join("")}</details>`
          : ""
      }
      <p>${rich(paragraphs[readIndex])}</p>
      ${
        paragraphs.length > 1
          ? `<div class="reading-pagination"><span>Idea ${readIndex + 1} de ${paragraphs.length}</span>${
              readIndex < paragraphs.length - 1
                ? btn("Seguir con la idea " + icon("arrow"), "lesson-read", l.id, "", "primary")
                : btn("Volver a empezar", "lesson-read-reset", l.id, "", "text-btn")
            }</div>`
          : ""
      }
      ${
        mode === "zero" && guide?.prerequisites?.length
          ? `<details class="vocabulary"><summary>Palabras que vamos a usar</summary><dl>${guide.prerequisites.map((x) => `<dt>${esc(x.word)}</dt><dd>${rich(x.meaning)}${x.exampleTex ? math(x.exampleTex, true) : ""}</dd>`).join("")}</dl></details>`
          : ""
      }
      ${lev?.takeaway && readIndex === paragraphs.length - 1 ? `<div class="takeaway">${rich(lev.takeaway)}</div>` : ""}
      ${lev?.commonError ? `<div class="small-warning"><strong>Un error frecuente</strong><p>${rich(lev.commonError)}</p></div>` : ""}
      ${mode === "exam" ? `<p class="input-note">Procedimiento compacto. Usa “Domina (H–J)” para resolver con menos ayuda.</p>` : ""}
    </article>

    <section class="ml-phase-card ml-formal paper">
      <div class="ml-phase-tag"><span>E</span> Formalización rigurosa interactiva</div>
      ${renderEquationAnatomy(l, activeEqTerm)}
      <details class="conditions"><summary>¿Cuándo vale esta relación?</summary><p>${rich(l.conditions || "Comprueba las hipótesis y el dominio del modelo en el ejemplo.")}</p></details>
    </section>

    ${
      check
        ? `<section class="concept-check"><span class="eyebrow">CHECK RÁPIDO · ANTES DE SEGUIR</span><h3>${rich(check.prompt)}</h3><div class="concept-options">${check.options.map((o, i) => btn(rich(o), "lesson-check", l.id, `data-value="${i}" aria-pressed="${String(v.check) === String(i)}"`, String(v.check) === String(i) ? "selected" : "secondary")).join("")}</div>${v.check !== null ? `<div class="feedback ${correct ? "correct" : "retry"}" role="status"><div><strong>${correct ? "Esa es la idea." : "Veámoslo con calma."}</strong><p>${rich(check.explain)}</p></div></div>` : ""}</section>`
        : ""
    }
    <div class="stage-actions">${btn("Ir al ejemplo paso a paso (F–G) " + icon("arrow"), "lesson-stage", l.id, 'data-value="1"', "primary")}</div>`;
  }

  if (stage === 1) {
    content = `<article class="learning-paper paper">
      <div class="ml-phase-tag"><span>F</span> Ejemplo resuelto paso a paso</div>
      <h2>Hagámoslo juntos.</h2>
      <p>${rich(l.example)}</p>
      <ol class="worked-example">${l.exampleSteps
        .slice(0, stepCount)
        .map(
          ([title, formula], i) =>
            `<li><span class="worked-number">${i + 1}</span><div><h3>${esc(title)}</h3>${math(formula, true)}</div></li>`,
        )
        .join("")}</ol>
      ${
        stepCount < l.exampleSteps.length
          ? btn("Mostrar el siguiente paso", "lesson-step", l.id, "", "primary")
          : `<div class="takeaway">Ya viste el procedimiento completo. Ahora intenta uno acompañado en la fase G.</div>`
      }
    </article>
    <section class="ml-phase-card paper">
      <div class="ml-phase-tag"><span>G</span> Ejercicio acompañado</div>
      ${q01Coach({
        mood: "explaining",
        kicker: "PRÁCTICA CON RED DE SEGURIDAD",
        title: "Resuelve con pistas graduales",
        text: "Si te equivocas, Q-01 te mostrará visualmente por qué y te sugerirá el fundamento exacto.",
        actionHtml: btn("Ejercicio acompañado " + icon("arrow"), "guided", l.id, "", "primary"),
        size: 56,
      })}
    </section>
    <div class="stage-actions stage-actions-split">${btn(icon("back") + " Volver a descubrir (A–E)", "lesson-stage", l.id, 'data-value="0"', "secondary")}${btn("Dominar solo (H–J) " + icon("arrow"), "lesson-stage", l.id, 'data-value="2"', stepCount < l.exampleSteps.length ? "secondary" : "primary")}</div>`;
  }

  if (stage === 2) {
    content = `<article class="learning-paper paper">
      <div class="ml-phase-tag"><span>H</span> Ejercicio independiente</div>
      <h2>Ahora la idea es tuya.</h2>
      <p>Resuelve sin mirar el ejemplo. Cada acierto demuestra dominio real y alimenta tu plan de examen.</p>
      <div class="practice-preview"><span>${l.questions.length} retos</span><span>${progress.solvedQuestions}/${progress.totalQuestions} resueltos</span><span>${mode === "exam" ? "Sin pistas iniciales" : "Ayuda cuando la necesites"}</span><span>Diagnóstico visual</span></div>
      <div class="stage-cta-row">${btn(mode === "zero" ? "Resolver con ayuda" : "Comenzar práctica", mode === "zero" ? "guided" : "practice", l.id, "", "primary")}${btn(icon("back") + " Repasar ejemplo", "lesson-stage", l.id, 'data-value="1"', "text-btn")}</div>
    </article>
    ${selfCheckRubricCard(l.selfCheckRubric)}
    ${
      seriesLinks.length > 0
        ? `<section class="linked-series-panel"><span class="eyebrow">CONECTA CON SERIES GUIADAS</span><h3>Aplica esta idea paso a paso</h3><div class="linked-series-list">${seriesLinks
            .map(
              (sl) =>
                `<a class="linked-series-row" href="#series/${esc(sl.id)}"><span><strong>${esc(sl.title)}</strong><small>${esc(sl.reference)} · ${sl.stepsCount} pasos</small></span>${icon("arrow")}</a>`,
            )
            .join("")}</div></section>`
        : ""
    }
    ${
      guide?.levels.exam.challenge
        ? `<section class="challenge-callout"><div class="ml-phase-tag"><span>I</span> Problema tipo examen</div><h3>Reto de examen</h3><p>${rich(guide.levels.exam.challenge.prompt)}</p>${math(guide.levels.exam.challenge.formula, true)}${btn("Resolver este reto", "lesson-challenge", l.id, "", "secondary")}</section>`
        : ""
    }
    <section class="ml-phase-card ml-transfer-wrap">
      <div class="ml-phase-tag"><span>J</span> Aplicación real en ingeniería</div>
      ${careerTransferCard(l.careerApplications) || `<p>Este principio fundamenta el modelado y diseño en las 15 ingenierías de la FI-UNAM.</p>`}
    </section>`;
  }

  const gapBanner =
    gaps.missingPreuniv.length || gaps.missingPrereqLessons.length
      ? `<div class="gap-inline-banner" role="note">
          <span><strong>¿Sientes que te falta una base?</strong> ${esc(gaps.recommendation)}</span>
          <a class="btn secondary gap-inline-cta" href="${gaps.missingPreuniv[0] ? `#from-zero/${esc(gaps.missingPreuniv[0].id)}` : `#lesson/${esc(gaps.missingPrereqLessons[0].id)}`}">Ir a Desde cero</a>
        </div>`
      : "";

  const hasAside = Boolean(l.figure || guide?.prerequisiteLessonIds?.length || mode === "zero");
  return `<div class="screen-head"><a class="text-link" href="#course/${state.workspace.subject}/learn">${icon("back")} Volver a la materia</a><span>${l.duration} min · ${visSpec?.visualTier === "bespoke-lab" ? "Visual dedicada" : "Visual paramétrica"}</span></div>
  <header class="lesson-heading"><span class="eyebrow">${esc(l.tag)} · Secuencia visual A–J</span><h1>${esc(l.title)}</h1><p>${rich(guide?.opening || l.intro)}</p></header>
  <ol class="ml-phase-strip" aria-label="Secuencia de 10 fases de la microlección">
    ${PHASES.map(([code, label, st]) => `<li class="${stage === st ? "is-current" : stage > st ? "is-done" : ""}"><b>${code}</b><span>${label}</span></li>`).join("")}
  </ol>
  ${lessonProgressBar({
    progress,
    stage,
    readIndex,
    totalParagraphs: paragraphs.length,
    stepCount,
    totalSteps: l.exampleSteps.length,
  })}
  ${gapBanner}
  <div class="level-tabs" role="group" aria-label="Nivel de explicación">${[
    ["zero", "Desde cero"],
    ["normal", "Normal"],
    ["exam", "Al examen"],
  ]
    .map(
      ([id, t]) =>
        `<button type="button" data-action="explanation-level" data-id="${id}" aria-pressed="${mode === id}">${t}</button>`,
    )
    .join("")}</div>
  <nav class="learning-stages" aria-label="Etapas de la lección">${stages.map((t, i) => `<button type="button" data-action="lesson-stage" data-id="${l.id}" data-value="${i}" aria-current="${stage === i ? "step" : "false"}"><span>${i + 1}</span>${t}</button>`).join("")}</nav>
  <div class="learning-layout v9-learning${hasAside ? "" : " single-col"}">
    <div class="reading-column">
      ${content}
      <section class="teacher-help">
        <h3>Pregunta lo que necesites.</h3>
        <div class="help-pills">${[
          ["notUnderstood", "No entendí"],
          ["easier", "Explícamelo más fácil"],
          ["why", "¿Por qué hiciste eso?"],
          ["drawing", "Muéstrame un dibujo"],
          ["anotherExample", "Dame otro ejemplo"],
          ["origin", "¿De dónde salió la fórmula?"],
        ]
          .map(([kind, t]) =>
            btn(t, "teacher-help", l.id, `data-kind="${kind}"`, "secondary"),
          )
          .join("")}</div>
        <div id="teacher-response" role="region" aria-live="polite" aria-label="Explicación adicional"></div>
      </section>
    </div>
    ${
      hasAside
        ? `<aside class="lesson-aside">
          ${l.figure ? `<figure class="learning-figure"><img src="${esc(l.figure)}" alt="${esc(l.figureAlt || l.title)}" loading="lazy"><figcaption>${esc(l.figureAlt || "Modelo de la lección")}</figcaption></figure>` : ""}
          ${
            mode === "zero"
              ? q01Coach({
                  mood: "welcome",
                  kicker: "MODO DESDE CERO ACTIVO",
                  title: "Avanza a tu propio ritmo.",
                  text: "Primero juega con la gráfica; después lee una sola idea por bloque.",
                  size: 50,
                })
              : ""
          }
          ${
            guide?.prerequisiteLessonIds?.length
              ? `<section class="prerequisite-links"><span class="eyebrow">SI TE FALTA UNA PIEZA</span>${guide.prerequisiteLessonIds.map((pid) => `<a href="#lesson/${pid}" class="text-link">Repasar ${esc(findLesson(pid)?.title || pid)} ${icon("arrow")}</a>`).join("")}<a href="#from-zero" class="text-link">Abrir fundamentos preuniversitarios ${icon("arrow")}</a></section>`
              : ""
          }
        </aside>`
        : ""
    }
  </div>`;
}

export function teacherResponse(l, kind, renderViz) {
  const guide = allTeachingGuides[l.id],
    d = guide?.dialogue[kind];
  if (d)
    return `<article class="teacher-response paper"><span class="eyebrow">OTRA PIEZA PARA ENTENDER</span><h3>${esc(d.title)}</h3><p>${rich(d.text)}</p>${d.formula ? math(d.formula, true) : ""}${d.steps ? `<ol class="worked-example">${d.steps.map(([a, b], i) => `<li><span class="worked-number">${i + 1}</span><div><h3>${esc(a)}</h3>${math(b, true)}</div></li>`).join("")}</ol>` : ""}${kind === "drawing" && d.viz ? renderViz(d.viz, {}, false) : ""}</article>`;
  const fallback = {
    notUnderstood: ["Volvamos a la idea.", l.alternate || l.basic],
    easier: ["Un ejemplo más sencillo.", l.simple || l.basic],
    why: ["La razón de este paso.", l.why],
    drawing: ["Mira el modelo.", l.figureAlt || l.idea],
    anotherExample: ["Recorre este ejemplo de nuevo.", l.example],
    origin: ["Las condiciones de la relación.", l.conditions || l.why],
  };
  const [title, text] = fallback[kind];
  return `<article class="teacher-response paper"><h3>${title}</h3><p>${rich(text)}</p>${kind === "drawing" && l.viz ? renderViz(l.viz, {}, false) : kind === "drawing" && l.figure ? `<img class="inline-figure" src="${esc(l.figure)}" alt="${esc(l.figureAlt || l.title)}">` : kind === "origin" ? math(l.formula, true) : kind === "anotherExample" ? l.exampleSteps.map(([a, b]) => `<p>${esc(a)}</p>${math(b, true)}`).join("") : ""}</article>`;
}
