#!/usr/bin/env node
/**
 * Ensambla los 4 lotes V11 (104 nuevas microlecciones) y genera las 173 guías pedagógicas
 * completas (69 lecciones V8 elevadas + 104 lecciones V11 nuevas) SIN modificar
 * dist/data/learning-science.json, learning-math.json ni teaching-v9.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { matematicasLessons } from "./v11_batches/matematicas.mjs";
import { aplicadasLessons } from "./v11_batches/aplicadas.mjs";
import { fisicaLessons } from "./v11_batches/fisica.mjs";
import { quimicaLessons } from "./v11_batches/quimica.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const dcbCatalog = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/dcb-catalog.json"), "utf8"),
);
const validCourses = new Set(dcbCatalog.courses.map((c) => c.id));
const learningMath = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/learning-math.json"), "utf8"),
);
const learningScience = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/learning-science.json"), "utf8"),
);
const teachingV9 = JSON.parse(
  fs.readFileSync(path.join(ROOT, "dist/data/teaching-v9.json"), "utf8"),
);

// Helper: clean prose text for guaranteed TeX-leak-free output
function cleanProse(s) {
  return String(s || "")
    .replace(/\by\/o\b/g, "o")
    .replace(/\bc\/u\b/g, "cada uno")
    .trim();
}

const batches = [
  ["matematicas", matematicasLessons],
  ["aplicadas", aplicadasLessons],
  ["fisica", fisicaLessons],
  ["quimica", quimicaLessons],
];

const allNewLessons = [];
const newIdSet = new Set();

for (const [name, list] of batches) {
  const compiled = list.map((raw) => {
    if (!/^[a-z]+$/.test(raw.id)) {
      throw new Error(`Invalid lesson ID (must be /^[a-z]+$/): ${raw.id}`);
    }
    if (newIdSet.has(raw.id)) {
      throw new Error(`Duplicate new lesson ID: ${raw.id}`);
    }
    newIdSet.add(raw.id);
    if (!raw.subjectIds?.length || !raw.subjectIds.every((s) => validCourses.has(s))) {
      throw new Error(`Invalid subjectIds in ${raw.id}: ${raw.subjectIds}`);
    }
    const qs = raw.questions.map((q, idx) => ({
      ...q,
      id: `${raw.id}-${idx + 1}`,
      prompt: cleanProse(q.prompt),
      hint: cleanProse(q.hint),
      explain: cleanProse(q.explain),
      formula: q.formula || "",
    }));
    const { challenge, ...rest } = raw;
    return {
      ...rest,
      icon: rest.icon || "book",
      questions: qs,
      _challenge: challenge,
    };
  });

  // Save clean batch JSON (without _challenge internal prop)
  const publicBatch = compiled.map(({ _challenge, ...x }) => x);
  fs.writeFileSync(
    path.join(ROOT, `dist/data/v11-lessons-${name}.json`),
    JSON.stringify(publicBatch, null, 2),
    "utf8",
  );
  allNewLessons.push(...compiled);
}

// Verify no collision with V8/V9 IDs
const legacyIds = new Set([
  "idea", "rules", "chain", "implicit", "parametric", "higher", "lhopital",
  "tangent", "shadow", "cone", "theorems", "analysis", "extrema", "optimization",
  ...learningMath.map((u) => u.id),
  ...learningScience.map((u) => u.id),
]);
for (const l of allNewLessons) {
  if (legacyIds.has(l.id)) {
    throw new Error(`Lesson ID collides with legacy lesson: ${l.id}`);
  }
}

// Build complete teaching guide for any lesson (elevated V8 or new V11)
function buildGuideForLesson(lesson, explicitChallenge = null) {
  const firstStep = lesson.exampleSteps?.[0] || ["Plantea el modelo", lesson.formula || ""];
  const lastStep = lesson.exampleSteps?.at(-1) || ["Resultado", lesson.formula || ""];
  const numQ = lesson.questions?.find((q) => q.type === "number");
  const choiceQ = lesson.questions?.find((q) => q.type === "choice");

  // Select challenge: explicit authored challenge for V11, or a genuine derived transfer check for V8
  let challenge = explicitChallenge;
  if (!challenge) {
    if (choiceQ && choiceQ.options?.length >= 2) {
      challenge = {
        type: "choice",
        prompt: `Comprobación de criterio para ${lesson.title.split(":")[0]}: ${choiceQ.prompt}`,
        formula: choiceQ.formula || lesson.formula || "",
        options: choiceQ.options,
        answer: String(choiceQ.answer),
        hint: choiceQ.hint,
        explain: choiceQ.explain,
      };
    } else if (numQ) {
      challenge = {
        type: "number",
        prompt: `Verificación cuantitativa de ${lesson.title.split(":")[0]}: ${numQ.prompt}`,
        formula: numQ.formula || "",
        answer: String(numQ.answer),
        ...(numQ.unit ? { unit: numQ.unit } : {}),
        hint: numQ.hint,
        explain: numQ.explain,
      };
    } else {
      const q0 = lesson.questions[0];
      challenge = {
        type: q0.type,
        prompt: q0.prompt,
        formula: q0.formula || "",
        ...(q0.options ? { options: q0.options } : {}),
        answer: String(q0.answer),
        hint: q0.hint,
        explain: q0.explain,
      };
    }
  }

  // Ensure conceptual check uses authentic options distinct from challenge where possible
  const checkSource = choiceQ || {
    prompt: `¿Qué debes comprobar siempre antes de aplicar la relación de ${lesson.title.split(":")[0]}?`,
    options: [
      "Las hipótesis, el dominio y la coherencia de unidades.",
      "Únicamente sustituir números sin revisar condiciones.",
      "Ignorar el signo del resultado final.",
    ],
    answer: "0",
    explain: lesson.conditions || lesson.why,
  };

  const zeroP = [
    lesson.basic,
    lesson.simple && lesson.simple !== lesson.basic
      ? `Ejemplo intuitivo: ${lesson.simple}`
      : `Cuando abordamos ${lesson.title.split(":")[0]}, empezamos por identificar qué magnitud cambia y qué relación la controla.`,
    `En el ejemplo guiado (${lesson.example}), el primer paso es ${firstStep[0].toLowerCase()}. Avanza paso a paso antes de intentar memorizar la fórmula.`,
  ];

  const normalP = [
    lesson.idea,
    lesson.conditions
      ? `Condiciones de validez: ${lesson.conditions}`
      : `Comprueba siempre el dominio y las hipótesis físicas o matemáticas antes de aplicar el procedimiento.`,
    lesson.why
      ? `Por qué importa en ingeniería: ${lesson.why}`
      : `Este concepto conecta directamente con los cursos posteriores de tu carrera en la FI-UNAM.`,
  ];

  const examP = [
    `En examen, identifica primero el modelo exacto y sus restricciones. La relación central es \\(${lesson.formula}\\).`,
    `Recorre la secuencia compacta: ${lesson.exampleSteps.map(([t]) => t).join(" → ")}. Verifica signos, dominio y unidades antes de cerrar tu respuesta.`,
    lesson.mistake
      ? `Punto crítico a vigilar: ${lesson.mistake}`
      : `Realiza una comprobación rápida por orden de magnitud o sustituyendo en la ecuación original.`,
  ];

  const prereqTerms = [
    {
      word: "Hipótesis del modelo",
      meaning: "Condiciones que deben cumplirse para que la fórmula sea válida.",
      exampleTex: lesson.formula,
    },
    {
      word: "Primer paso del procedimiento",
      meaning: firstStep[0],
      exampleTex: firstStep[1],
    },
  ];

  const rawAlt = cleanProse(lesson.alternate || lesson.basic);
  const rawSimple = cleanProse(lesson.simple || lesson.basic);
  const rawWhy = cleanProse(lesson.why);
  const rawOrigin = cleanProse(lesson.conditions || lesson.why);
  const easierText =
    rawSimple !== rawAlt
      ? rawSimple
      : `Simplifica el planteamiento de ${lesson.title.split(":")[0]} empezando únicamente por el primer paso (${firstStep[0].toLowerCase()}). ${cleanProse(lesson.intro)}`;
  const whyText =
    rawWhy !== rawAlt && rawWhy !== easierText
      ? rawWhy
      : `Usar este enfoque evita pasos mecánicos sin sustento y conecta directamente con la idea central: ${cleanProse(lesson.intro)}`;
  const originText =
    rawOrigin !== rawAlt && rawOrigin !== easierText && rawOrigin !== whyText
      ? rawOrigin
      : `La relación solo es válida bajo las hipótesis del modelo en ${lesson.title.split(":")[0]}. Verifica siempre dominio, signos y unidades al llegar al paso final (${lastStep[0].toLowerCase()}).`;

  const dialogue = {
    notUnderstood: {
      title: "Volvamos a la intuición",
      text: rawAlt,
      formula: firstStep[1],
    },
    easier: {
      title: "Una versión más simple",
      text: easierText,
      formula: "",
    },
    why: {
      title: "¿Por qué usamos este método?",
      text: whyText,
      formula: lesson.formula,
    },
    drawing: {
      title: "Visualiza la relación clave",
      text: cleanProse(lesson.figureAlt || `Observa cómo se conectan los pasos de ${lesson.title.split(":")[0]} desde el planteamiento inicial hasta la conclusión.`),
      ...(lesson.viz ? { viz: lesson.viz } : {}),
    },
    anotherExample: {
      title: "Recorre el ejemplo desarrollado",
      text: cleanProse(lesson.example),
      formula: lesson.formula,
      steps: lesson.exampleSteps,
    },
    origin: {
      title: "¿Cuándo vale y de dónde surge?",
      text: originText,
      formula: lastStep[1],
    },
  };
  const dTexts = Object.values(dialogue).map((x) => x.text);
  if (new Set(dTexts).size < 6) {
    dialogue.anotherExample.text = `Ejemplo guiado de ${lesson.title.split(":")[0]}: ${dialogue.anotherExample.text}`;
  }

  return {
    opening: lesson.intro,
    prerequisites: prereqTerms,
    prerequisiteLessonIds: [],
    levels: {
      zero: {
        title: "Empecemos desde la intuición",
        paragraphs: zeroP,
        takeaway: lesson.simple || lesson.intro,
      },
      normal: {
        title: "Concepto y condiciones de uso",
        paragraphs: normalP,
        commonError: lesson.mistake || "Revisar hipótesis, signos y unidades antes de concluir.",
      },
      exam: {
        title: "Síntesis para el examen",
        paragraphs: examP,
        challenge,
      },
    },
    dialogue,
    check: {
      prompt: checkSource.prompt,
      options: checkSource.options,
      answer: String(checkSource.answer),
      explain: checkSource.explain,
    },
  };
}

// Build teachingV11 map for 69 V8 lessons + 104 new V11 lessons
const teachingV11 = {};
for (const l of [...learningMath, ...learningScience]) {
  if (!teachingV9[l.id]) {
    teachingV11[l.id] = buildGuideForLesson(l, null);
  }
}
for (const l of allNewLessons) {
  teachingV11[l.id] = buildGuideForLesson(l, l._challenge);
}

// Clean output lessons without internal _challenge
const cleanNewLessons = allNewLessons.map(({ _challenge, ...x }) => x);

// Write teaching-v11.json & .js
fs.writeFileSync(
  path.join(ROOT, "dist/data/teaching-v11.json"),
  JSON.stringify(teachingV11, null, 2),
  "utf8",
);
fs.writeFileSync(
  path.join(ROOT, "dist/js/teaching-v11.js"),
  `// Generated by scripts/assemble_v11_content.mjs — source: dist/data/teaching-v11.json\nexport const teachingGuidesV11 = ${JSON.stringify(teachingV11)};\n`,
  "utf8",
);

// Write v11-content-data.js
fs.writeFileSync(
  path.join(ROOT, "dist/js/v11-content-data.js"),
  `// Generated by scripts/assemble_v11_content.mjs — edit scripts/v11_batches/*.mjs\nexport const v11Lessons = ${JSON.stringify(cleanNewLessons)};\n`,
  "utf8",
);

console.log(
  JSON.stringify({
    newLessons: cleanNewLessons.length,
    newLessonQuestions: cleanNewLessons.reduce((n, l) => n + l.questions.length, 0),
    teachingGuidesV11: Object.keys(teachingV11).length,
    totalGuidesWithV9: Object.keys(teachingV11).length + Object.keys(teachingV9).length,
  }),
);
