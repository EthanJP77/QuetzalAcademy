// Motor pedagógico V12: niveles cognitivos (Recordar/Comprender/Aplicar),
// diagnóstico heurístico de errores conceptuales y rutas de recuperación.
import {
  lessons,
  questions,
  findLesson,
  allTeachingGuides,
  catalog,
} from "../content.js?v=14.0.0";
import { evaluate } from "../math.js?v=14.0.0";
import { escapeHTML as esc } from "../rendering.js?v=14.0.0";

export const COGNITIVE_TIERS = {
  recall: { id: "recall", label: "Recordar", description: "Identificar definiciones, signos y relaciones base." },
  understand: { id: "understand", label: "Comprender", description: "Interpretar significados, condiciones y representaciones." },
  apply: { id: "apply", label: "Aplicar", description: "Resolver modelos, series guiadas y retos de ingeniería." },
};

export function classifyCognitiveTier(q) {
  if (!q) return "understand";
  const id = String(q.id || "");
  if (id.startsWith("series") || id.startsWith("examchallenge")) return "apply";
  if (q.type === "expr" || q.type === "blocks") return "apply";
  if (q.type === "number") return "apply";
  const p = String(q.prompt || "").toLowerCase();
  if (/¿cuál es la fórmula|¿qué condición|¿cómo se llama|en qué electrodo|qué unidades|cuántos electrones caben/.test(p)) {
    return "recall";
  }
  return "understand";
}

export function diagnoseMistake(q, rawAnswer, errorMsg = "") {
  const lesson = q ? findLesson(q.lesson) : null;
  const guide = lesson ? allTeachingGuides[lesson.id] : null;
  const prereqId = guide?.prerequisiteLessonIds?.[0] || null;
  const prereqLesson = prereqId ? findLesson(prereqId) : null;
  const raw = String(rawAnswer ?? "").trim();

  let category = "concept";
  let headline = "Revisemos la idea central";
  let explanation = q?.hint || "Compara los datos del enunciado con las hipótesis de la fórmula.";

  if (errorMsg) {
    if (/divisi[oó]n entre cero|dominio|ra[ií]z/i.test(errorMsg)) {
      category = "domain";
      headline = "Cuidado con el dominio matemático";
      explanation = errorMsg + " Comprueba que el denominador no sea cero y que las raíces sean reales.";
    } else {
      category = "syntax";
      headline = "Revisa la notación de tu expresión";
      explanation = errorMsg + " Usa paréntesis claros y operadores explícitos (por ejemplo 2*x o x^2).";
    }
  } else if (q?.type === "number" && raw) {
    try {
      const got = evaluate(raw);
      const want = evaluate(q.answer);
      if (Number.isFinite(got) && Number.isFinite(want) && want !== 0) {
        if (Math.abs(got + want) <= Math.max(1e-6, Math.abs(want) * 1e-3)) {
          category = "sign";
          headline = "Error de signo detectado";
          explanation = "Tu magnitud coincide, pero el signo está invertido. Revisa la convención de dirección, resta o derivada.";
        } else {
          const ratio = Math.abs(got / want);
          if ([10, 100, 1000, 0.1, 0.01, 0.001].some((f) => Math.abs(ratio - f) / f < 0.02)) {
            category = "units";
            headline = "Posible error de escala o unidades";
            explanation = "Tu resultado difiere por una potencia de diez. Verifica prefijos (mili, kilo, micro) o porcentajes.";
          } else if (Math.abs(ratio - 2) < 0.02 || Math.abs(ratio - 0.5) < 0.02) {
            category = "factor2";
            headline = "Revisa un factor de dos";
            explanation = "Parece faltar o sobrar un factor 1/2 o 2 (muy común en energía cinética, área de triángulo o promedio).";
          } else {
            category = "calculation";
            headline = "Revisa el planteamiento numérico";
            explanation = q.hint || "Sustituye paso a paso y valida las operaciones intermedias.";
          }
        }
      }
    } catch {
      category = "syntax";
      headline = "Expresión no evaluable";
      explanation = "Revisa paréntesis y formato numérico antes de comprobar.";
    }
  } else if (q?.type === "choice") {
    category = "conceptual-distractor";
    headline = "Distractor conceptual detectado";
    explanation = q.hint || "Contrasta cada opción con la condición o principio que aplica a este caso.";
  }

  const preunivMap = {
    sign: { id: "aritmetica", label: "Aritmética y signos" },
    factor2: { id: "despejes", label: "Despejes y ecuaciones" },
    units: { id: "unidades", label: "Unidades y conversiones" },
    syntax: { id: "notacion", label: "Notación matemática" },
    domain: { id: "funciones", label: "Funciones y dominio" },
    calculation: { id: "fracciones", label: "Fracciones y razones" },
    "conceptual-distractor": { id: "funciones", label: "Funciones y dominio" },
    concept: { id: "algebra_base", label: "Álgebra y factorización" },
  };
  const preunivLink = preunivMap[category] || preunivMap.concept;
  const whyNotWorking =
    category === "sign"
      ? `Ingresaste «${raw || "sin valor"}», pero su dirección es opuesta al resultado físico/matemático esperado.`
      : category === "units"
        ? `Tu valor «${raw || "sin valor"}» difiere por un factor de 10ⁿ (posible prefijo o porcentaje sin convertir).`
        : category === "factor2"
          ? `Tu respuesta «${raw || "sin valor"}» tiene la estructura correcta pero difiere por un factor de 2 o 1/2.`
          : category === "domain"
            ? `Tu expresión evalúa fuera del dominio válido en reales (denominador nulo o raíz negativa).`
            : category === "syntax"
              ? `No fue posible interpretar «${raw || "tu entrada"}» con seguridad; revisa paréntesis y operadores.`
              : q?.type === "choice"
                ? "La opción elegida confunde un rasgo superficial con el principio que realmente gobierna el problema."
                : `Tu resultado «${raw || "sin valor"}» aún no satisface la relación del enunciado.`;

  return {
    category,
    headline,
    explanation,
    whyNotWorking,
    preunivLink,
    rawAnswer: raw,
    recommendedLessonId: prereqLesson ? prereqLesson.id : lesson?.id || null,
    recommendedLessonTitle: prereqLesson ? prereqLesson.title : lesson?.title || null,
    recoveryActionLabel: prereqLesson
      ? `Repasar base: ${prereqLesson.title}`
      : lesson
        ? `Revisar idea: ${lesson.title}`
        : "Volver a la lección",
    mascotMood: "error",
  };
}

export function renderVisualErrorSvg(diagnosis) {
  if (!diagnosis) return "";
  const cat = diagnosis.category;
  const wrap = (inner, label) =>
    `<svg class="misc-error-svg" viewBox="0 0 360 92" role="img" aria-label="${esc(label)}"><rect width="360" height="92" rx="10" fill="#FFFBEB" stroke="#FCD34D"/>${inner}</svg>`;

  if (cat === "sign") {
    return wrap(
      `<line x1="36" y1="54" x2="324" y2="54" stroke="#64748B" stroke-width="2"/>
       <line x1="180" y1="44" x2="180" y2="64" stroke="#142A34" stroke-width="2"/>
       <text x="180" y="78" text-anchor="middle" font-size="11" fill="#142A34">0</text>
       <line x1="180" y1="42" x2="86" y2="42" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
       <polygon points="86,42 98,35 98,49" fill="#D97706"/>
       <text x="115" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">Tu signo</text>
       <line x1="180" y1="62" x2="274" y2="62" stroke="#007A76" stroke-width="4" stroke-linecap="round"/>
       <polygon points="274,62 262,55 262,69" fill="#007A76"/>
       <text x="245" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#007A76">Sentido correcto</text>`,
      "Comparación visual de signos opuestos en la recta numérica",
    );
  }
  if (cat === "units") {
    return wrap(
      `<rect x="44" y="28" width="24" height="22" rx="4" fill="#D97706" fill-opacity="0.7"/>
       <text x="180" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">×10ⁿ de diferencia (revisa k, m, μ, %)</text>
       <rect x="44" y="58" width="272" height="18" rx="4" fill="#14B8A6" fill-opacity="0.65"/>`,
      "Comparación visual de escala por potencias de diez",
    );
  }
  if (cat === "factor2") {
    return wrap(
      `<rect x="44" y="24" width="120" height="22" rx="4" fill="#D97706" fill-opacity="0.7"/>
       <text x="174" y="40" font-size="11" font-weight="700" fill="#92400E">1× (factor 2 o 1/2)</text>
       <rect x="44" y="54" width="240" height="22" rx="4" fill="#14B8A6" fill-opacity="0.65"/>
       <text x="294" y="70" font-size="11" font-weight="700" fill="#007A76">2×</text>`,
      "Comparación visual de factor de dos",
    );
  }
  return wrap(
    `<path d="M40 66 Q120 18 180 46 T320 26" fill="none" stroke="#007A76" stroke-width="2.6"/>
     <line x1="120" y1="66" x2="120" y2="34" stroke="#D97706" stroke-dasharray="4 3" stroke-width="2"/>
     <line x1="100" y1="42" x2="152" y2="20" stroke="#0284C7" stroke-width="2.2"/>
     <text x="228" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#142A34">Compara principio vs intuición rápida</text>`,
    "Esquema visual del error conceptual detectado",
  );
}

export function buildRecoveryRoute(state, lessonId) {
  const lesson = findLesson(lessonId);
  if (!lesson) return [];
  const guide = allTeachingGuides[lesson.id];
  const steps = [];
  for (const pid of (guide?.prerequisiteLessonIds || []).slice(0, 1)) {
    const pl = findLesson(pid);
    if (pl && !state?.lessons?.[pid]) {
      steps.push({
        kind: "prereq",
        lessonId: pl.id,
        title: pl.title,
        reason: "Refuerza la pieza previa antes de reintentar.",
        href: `#lesson/${pl.id}`,
      });
    }
  }
  steps.push({
    kind: "concept",
    lessonId: lesson.id,
    title: lesson.title,
    reason: "Relee la idea clave en modo Desde cero.",
    href: `#lesson/${lesson.id}`,
  });
  steps.push({
    kind: "retry",
    lessonId: lesson.id,
    title: `Reintentar retos de ${lesson.title}`,
    reason: "Consolida con recuperación activa sin penalización.",
    action: "practice",
  });
  return steps;
}

export function computeCognitiveProfile(state) {
  const buckets = {
    recall: { total: 0, solved: 0, mastered: 0 },
    understand: { total: 0, solved: 0, mastered: 0 },
    apply: { total: 0, solved: 0, mastered: 0 },
  };
  for (const q of questions) {
    const tier = classifyCognitiveTier(q);
    buckets[tier].total++;
    const entry = state?.questions?.[q.id];
    if (entry?.earned) buckets[tier].solved++;
    if ((entry?.level || 0) >= 2) buckets[tier].mastered++;
  }

  const courseGroup = new Map(catalog.courses.map((c) => [c.id, c.group]));
  const areaBuckets = {
    matematicas: { label: "Matemáticas", total: 0, completed: 0 },
    aplicadas: { label: "Ciencias aplicadas", total: 0, completed: 0 },
    fisica: { label: "Física", total: 0, completed: 0 },
    quimica: { label: "Química y biología", total: 0, completed: 0 },
  };
  for (const l of lessons) {
    const g = courseGroup.get(l.subjectIds?.[0]) || "matematicas";
    if (!areaBuckets[g]) continue;
    areaBuckets[g].total++;
    if (state?.lessons?.[l.id]) areaBuckets[g].completed++;
  }

  const toPct = (a, b) => (b > 0 ? Math.round((100 * a) / b) : 0);
  return {
    tiers: Object.entries(buckets).map(([id, b]) => ({
      id,
      ...COGNITIVE_TIERS[id],
      ...b,
      solvedPct: toPct(b.solved, b.total),
      masteredPct: toPct(b.mastered, b.total),
    })),
    areas: Object.entries(areaBuckets).map(([id, a]) => ({
      id,
      ...a,
      pct: toPct(a.completed, a.total),
    })),
  };
}
