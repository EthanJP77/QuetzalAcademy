// Arquitectura modular de IA opcional y gratuita — Quetzal Academy V14.
// Funciona 100% offline con tutores deterministas verificados sin API keys.
// Soporta opcionalmente Ollama local (http://127.0.0.1:11434) o un endpoint externo
// cuya clave jamás se almacena en localStorage ni en el repositorio.
import { lessons, allTeachingGuides } from "../content.js?v=14.0.0";
import { filterDcbRepository } from "../engines/dcb-repository-v14.js?v=14.0.0";

export const AI_PROVIDERS = [
  {
    id: "deterministic",
    name: "Motor determinista verificado (Offline)",
    cost: "Gratuito · Local",
    needsKey: false,
    description: "Explica, verifica y genera variantes sin internet ni modelos externos.",
  },
  {
    id: "ollama",
    name: "Ollama local (opcional)",
    cost: "Gratuito · Local",
    needsKey: false,
    description: "Conecta un modelo abierto ejecutándose en tu equipo (p. ej. llama3.2 o qwen2.5-math).",
  },
  {
    id: "external",
    name: "Proveedor externo compatible (opcional)",
    cost: "Opcional · Solo memoria de sesión",
    needsKey: true,
    description: "Compatible con endpoints OpenAI-style. La clave nunca se guarda en disco ni en respaldos.",
  },
];

// Clave de sesión únicamente en memoria (se borra al recargar la página)
let sessionExternalKey = "";
let sessionExternalUrl = "";
let sessionExternalModel = "";

export function setSessionExternalConfig({ url = "", model = "", apiKey = "" } = {}) {
  sessionExternalUrl = String(url || "").trim();
  sessionExternalModel = String(model || "").trim();
  sessionExternalKey = String(apiKey || "").trim();
}

export function getSessionExternalConfigStatus() {
  return {
    configured: Boolean(sessionExternalUrl && sessionExternalModel),
    hasKeyInMemory: Boolean(sessionExternalKey),
    url: sessionExternalUrl,
    model: sessionExternalModel,
  };
}

export function retrieveAcademicContext({ subjectId = "", lessonId = "", query = "" } = {}) {
  const lesson = lessons.find((l) => l.id === lessonId) || null;
  const guide = lesson ? allTeachingGuides[lesson.id] : null;
  const dcbRefs = filterDcbRepository({
    subjectId: subjectId || lesson?.subjectIds?.[0] || "all",
    query,
  }).slice(0, 4);

  return {
    lesson: lesson
      ? { id: lesson.id, title: lesson.title, formula: lesson.formula, conditions: lesson.conditions, idea: lesson.idea }
      : null,
    guideAvailable: Boolean(guide),
    prerequisites: guide?.prerequisiteLessonIds || [],
    officialReferences: dcbRefs.map((r) => ({ title: r.title, type: r.docTypeLabel, url: r.officialUrl })),
  };
}

export async function probeOllama(baseUrl = "http://127.0.0.1:11434") {
  const clean = String(baseUrl || "http://127.0.0.1:11434").replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1400);
  try {
    const res = await fetch(`${clean}/api/tags`, { signal: controller.signal });
    if (!res.ok) return { available: false, models: [], error: `HTTP ${res.status}` };
    const data = await res.json();
    const models = (data.models || []).map((m) => m.name).filter(Boolean);
    return { available: true, models, baseUrl: clean };
  } catch {
    return { available: false, models: [], error: "Ollama no detectado localmente" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Envía una consulta opcional a Ollama o endpoint externo.
 * Si no está disponible o falla, devuelve fallback null para usar respuesta determinista.
 */
export async function queryOptionalLLM({ provider = "deterministic", ollamaUrl = "http://127.0.0.1:11434", ollamaModel = "llama3.2", systemPrompt = "", userPrompt = "" } = {}) {
  if (provider === "deterministic") return { usedLLM: false, text: null, provider: "deterministic" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    if (provider === "ollama") {
      const clean = String(ollamaUrl || "http://127.0.0.1:11434").replace(/\/+$/, "");
      const res = await fetch(`${clean}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: ollamaModel || "llama3.2",
          prompt: `${systemPrompt}\n\nPregunta del estudiante:\n${userPrompt}`,
          stream: false,
        }),
        signal: controller.signal,
      });
      if (!res.ok) return { usedLLM: false, text: null, provider: "deterministic", error: `Ollama respondió HTTP ${res.status}` };
      const data = await res.json();
      return { usedLLM: Boolean(data.response), text: data.response || null, provider: "ollama", model: ollamaModel };
    }

    if (provider === "external" && sessionExternalUrl && sessionExternalModel) {
      const headers = { "Content-Type": "application/json" };
      if (sessionExternalKey) headers.Authorization = `Bearer ${sessionExternalKey}`;
      const res = await fetch(sessionExternalUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: sessionExternalModel,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.2,
        }),
        signal: controller.signal,
      });
      if (!res.ok) return { usedLLM: false, text: null, provider: "deterministic", error: `Proveedor externo respondió HTTP ${res.status}` };
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || null;
      return { usedLLM: Boolean(text), text, provider: "external", model: sessionExternalModel };
    }
  } catch (err) {
    return { usedLLM: false, text: null, provider: "deterministic", error: String(err?.message || "Sin conexión al modelo") };
  } finally {
    clearTimeout(timer);
  }
  return { usedLLM: false, text: null, provider: "deterministic" };
}
