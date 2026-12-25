// Q-01 Tutor Académico Inteligente — Quetzal Academy V14.
// Conoce materia, lección, prerrequisitos, progreso, errores recurrentes y dominio.
// Distingue explícitamente funciones deterministas verificadas de un LLM opcional conectado.
import { catalog, findLesson, allTeachingGuides } from "../content.js?v=14.0.0";
import { buildAcademicIntelligence, evaluateLessonMastery } from "./adaptive-engine-v14.js?v=14.0.0";
import { verifyUnified } from "./math-verifier-v14.js?v=14.0.0";
import { generateProblem, PARAMETRIC_FAMILIES } from "./parametric-generator-v14.js?v=14.0.0";
import { retrieveAcademicContext, queryOptionalLLM } from "../core/ai-provider-v14.js?v=14.0.0";

export const Q01_ACTIONS = [
  { id: "from-zero", label: "Explícamelo desde cero", mood: "explaining" },
  { id: "other-way", label: "Explícamelo de otra manera", mood: "pointing" },
  { id: "why-formula", label: "¿Por qué se usa esta fórmula?", mood: "learning" },
  { id: "derivation", label: "¿De dónde sale esta ecuación?", mood: "focus" },
  { id: "simpler-example", label: "Muéstrame un ejemplo más sencillo", mood: "happy" },
  { id: "hint", label: "Dame una pista", mood: "pointing" },
  { id: "check-procedure", label: "Revisa mi procedimiento", mood: "experimenting" },
  { id: "similar-exercise", label: "Genera otro ejercicio parecido", mood: "correct" },
  { id: "engineering-app", label: "Muéstrame una aplicación ingenieril", mood: "welcome" },
];

export function buildTutorContext(state, { lessonId = null, courseId = null } = {}) {
  const activeCourseId = courseId || state?.workspace?.subject || "calculo-diferencial-integral";
  const course = catalog.courses.find((c) => c.id === activeCourseId) || catalog.courses[0];
  const l = findLesson(lessonId) || findLesson(state?.workspace?.learning ? Object.keys(state.workspace.learning)[0] : "idea") || findLesson("idea");
  const guide = allTeachingGuides[l?.id];
  const mastery = l ? evaluateLessonMastery(l.id, state) : null;
  const intel = buildAcademicIntelligence(state, { courseId: course.id });
  return {
    course,
    lesson: l,
    guide,
    mastery,
    prerequisites: (guide?.prerequisiteLessonIds || []).map((id) => ({ id, title: findLesson(id)?.title || id })),
    recurrentErrors: intel.recurrentErrors,
    weaknesses: intel.weaknesses.slice(0, 3),
    strengths: intel.strengths.slice(0, 3),
  };
}

export async function runQ01Action(actionId, state, { lessonId = null, courseId = null, userInput = "", expectedAnswer = null, seed = Date.now() % 997 } = {}) {
  const ctx = buildTutorContext(state, { lessonId, courseId });
  const l = ctx.lesson;
  const g = ctx.guide;
  const v14 = state?.workspace?.v14 || {};
  const provider = v14.aiProvider || "deterministic";
  const rag = retrieveAcademicContext({ subjectId: ctx.course.id, lessonId: l?.id, query: l?.title || "" });

  let title = "";
  let body = "";
  let formulaTex = l?.formula || "";
  let generatedExercise = null;
  let verificationResult = null;
  let mood = Q01_ACTIONS.find((a) => a.id === actionId)?.mood || "explaining";

  switch (actionId) {
    case "from-zero":
      title = `Desde cero: ${l?.title}`;
      body = g?.levels?.zero?.paragraphs?.[0] || l?.basic || l?.idea || "Empecemos por la intuición cotidiana antes de usar símbolos.";
      break;
    case "other-way":
      title = "Otra manera de verlo";
      body = g?.dialogue?.notUnderstood?.text || l?.alternate || l?.simple || "Cambiemos la representación: piensa qué aumenta y qué disminuye cuando mueves la variable principal.";
      formulaTex = g?.dialogue?.notUnderstood?.formula || l?.formula || "";
      break;
    case "why-formula":
      title = "¿Por qué se usa esta fórmula?";
      body = g?.dialogue?.why?.text || l?.why || l?.conditions || "Esta relación modela exactamente la dependencia física o geométrica que aparece en los datos.";
      break;
    case "derivation":
      title = "¿De dónde sale esta ecuación?";
      body = g?.dialogue?.origin?.text || l?.conditions || l?.why || "Parte de los principios fundamentales y simplifica bajo las hipótesis del modelo.";
      formulaTex = g?.dialogue?.origin?.formula || l?.formula || "";
      break;
    case "simpler-example":
      title = "Un ejemplo más sencillo";
      body = g?.dialogue?.easier?.text || l?.simple || l?.example || "Reduzcamos los números a enteros pequeños para observar la regla sin carga algebraica.";
      formulaTex = g?.dialogue?.easier?.formula || "";
      break;
    case "hint":
      title = "Pista focalizada";
      body = l?.questions?.[0]?.hint || "Identifica primero qué magnitud conoces, qué buscas y qué restricción conserva el modelo.";
      if (ctx.recurrentErrors.length) {
        body += ` (Nota de tu historial: cuida errores tipo «${ctx.recurrentErrors[0].category}».)`;
      }
      break;
    case "check-procedure": {
      title = "Revisión de tu procedimiento";
      if (!userInput.trim()) {
        body = "Escribe un resultado con unidad SI, una expresión algebraica o un vector (ej. `2*x`, `500 cm`, `[4, -12]`) para verificarlo con el motor matemático.";
        mood = "pointing";
      } else {
        const spec = expectedAnswer || (l?.questions?.[0] ? l.questions[0] : { kind: "algebra", answer: "2*x" });
        verificationResult = verifyUnified(spec, userInput);
        body = verificationResult.feedback;
        mood = verificationResult.ok ? "correct" : "error";
      }
      break;
    }
    case "similar-exercise": {
      const fam = PARAMETRIC_FAMILIES.find((f) => f.subjectId === ctx.course.id) || PARAMETRIC_FAMILIES[0];
      generatedExercise = generateProblem(fam.id, seed);
      title = `Ejercicio parecido (original): ${generatedExercise.title}`;
      body = `${generatedExercise.prompt} [${generatedExercise.originTag}]`;
      formulaTex = generatedExercise.formulaTex;
      break;
    }
    case "engineering-app":
    default:
      title = "Aplicación en ingeniería FI-UNAM";
      body = `En ${ctx.course.title}, «${l?.title}» conecta directamente con análisis de sistemas reales, diseño de estructuras, control, energía o simulación numérica.`;
      break;
  }

  let llmSupplement = null;
  let usedLLM = false;
  if (provider !== "deterministic" && actionId !== "check-procedure" && actionId !== "similar-exercise") {
    const llm = await queryOptionalLLM({
      provider,
      ollamaUrl: v14.ollamaUrl,
      ollamaModel: v14.ollamaModel,
      systemPrompt: "Eres Q-01, tutor universitario riguroso de Ciencias Básicas FI-UNAM. Responde en español, conciso y sin inventar fuentes oficiales.",
      userPrompt: `Materia: ${ctx.course.title}. Tema: ${l?.title}. Acción: ${actionId}. Contexto local: ${body}. Pregunta extra: ${userInput || "ninguna"}.`,
    });
    if (llm.usedLLM && llm.text) {
      llmSupplement = llm.text;
      usedLLM = true;
    }
  }

  return {
    actionId,
    mood,
    title,
    body,
    formulaTex,
    verificationResult,
    generatedExercise,
    llmSupplement,
    usedLLM,
    engineBadge: usedLLM
      ? `Asistencia LLM conectada (${provider}) + motor determinista verificado`
      : "Motor determinista verificado (Offline · sin IA externa)",
    contextSummary: {
      courseTitle: ctx.course.title,
      lessonTitle: l?.title || "General",
      masteryLabel: ctx.mastery?.label || "Tema no estudiado",
      prerequisitesCount: ctx.prerequisites.length,
      officialReferences: rag.officialReferences,
    },
  };
}
