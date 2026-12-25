export const divisions = ["Bronce", "Plata", "Oro", "Platino", "Ónice"];
export const roman = ["I", "II", "III", "IV", "V"];
export const threshold = (i) => 120 * i + 8 * i * i;
export function rank(xp) {
  let i = 0;
  while (i < 24 && xp >= threshold(i + 1)) i++;
  return {
    index: i,
    tier: Math.floor(i / 5),
    sub: i % 5,
    name: divisions[Math.floor(i / 5)] + " " + roman[i % 5],
    floor: threshold(i),
    next: i === 24 ? null : threshold(i + 1),
    ratio:
      i === 24 ? 1 : (xp - threshold(i)) / (threshold(i + 1) - threshold(i)),
  };
}
export const today = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export const workspaceDefaults = () => ({
  subject: "calculo-diferencial-integral",
  level: "normal",
  formulaStars: [],
  resourceStars: [],
  resourceChecked: [],
  notes: {},
  plan: "",
  semester: 1,
  myCourses: [],
  learning: {},
  dailyGoal: 3,
  reducedMotion: false,
  seriesTopic: "all",
  seriesSubject: "all",
  theme: "light",
  onboardingDone: false,
  career: "",
  diagnostic: {},
  comparePlanA: "",
  comparePlanB: "",
  activeProfileId: "",
  recoveryQueue: [],
  diagnosticDone: false,
  examPlan: null,
  preuniv: {},
  bossesDefeated: [],
  unlockedExperiments: [],
  v14: {
    transferSolved: [],
    importedExams: [],
    errorLog: [],
    labPredictions: {},
    aiProvider: "deterministic",
    ollamaUrl: "http://127.0.0.1:11434",
    ollamaModel: "llama3.2",
  },
});
export function initial() {
  return {
    version: 5,
    xp: 0,
    questions: {},
    lessons: {},
    days: {},
    history: [],
    exam: null,
    exams: [],
    memory: 0,
    workspace: workspaceDefaults(),
  };
}
export function streak(days, now = new Date()) {
  let d = new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    n = 0;
  if (!days[today(d)]) d.setDate(d.getDate() - 1);
  while (days[today(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
export function record(
  state,
  id,
  { correct, hinted = false, confidence = "sure", now = Date.now() },
) {
  const day = today(new Date(now));
  const q = state.questions[id] || {
    attempts: 0,
    correct: 0,
    level: 0,
    earned: false,
    lastReward: null,
  };
  q.attempts++;
  let xp = 0;
  if (correct) {
    q.correct++;
    const first = !q.earned,
      due = (q.due || 0) <= now;
    if (first) {
      xp = hinted ? 8 : 20;
      q.earned = true;
    } else if (due && q.lastReward !== day) xp = 4;
    if (hinted) q.level = Math.max(1, q.level);
    else if (first || due) q.level = Math.min(4, q.level + 1);
    if (first || due) q.due = now + [0, 1, 3, 7, 14][q.level] * 86400000;
    q.lastReward = day;
    q.needsReview = false;
  } else {
    q.level = 0;
    q.due = now;
    q.needsReview = true;
  }
  q.confidence = confidence;
  state.questions[id] = q;
  state.days[day] ??= { solved: 0, reward: false, ids: [] };
  state.days[day].ids ??= [];
  if (correct && !state.days[day].ids.includes(id)) {
    state.days[day].ids.push(id);
    state.days[day].solved = state.days[day].ids.length;
    const goal = [3, 5, 8].includes(state.workspace?.dailyGoal)
      ? state.workspace.dailyGoal
      : 3;
    if (state.days[day].solved >= goal && !state.days[day].reward) {
      xp += 30;
      state.days[day].reward = true;
    }
  }
  state.xp += xp;
  return xp;
}
export function save(state) {
  try {
    localStorage.setItem("quetzal-academy-v5", JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
export function validateProgress(s) {
  const object = (v) => v && typeof v === "object" && !Array.isArray(v);
  if (
    !object(s) ||
    s.version !== 5 ||
    !Number.isFinite(s.xp) ||
    s.xp < 0 ||
    s.xp > 1e7 ||
    !object(s.questions) ||
    !object(s.days) ||
    !object(s.lessons) ||
    !Array.isArray(s.history) ||
    !Array.isArray(s.exams) ||
    !Number.isFinite(s.memory)
  )
    return false;
  if (
    !Object.entries(s.questions).every(
      ([id, q]) =>
        /^[a-z]+-\d+$/.test(id) &&
        object(q) &&
        Number.isInteger(q.attempts) &&
        q.attempts >= 0 &&
        Number.isInteger(q.correct) &&
        q.correct >= 0 &&
        Number.isInteger(q.level) &&
        q.level >= 0 &&
        q.level <= 4 &&
        Number.isFinite(q.due) &&
        typeof q.earned === "boolean",
    )
  )
    return false;
  if (
    !Object.entries(s.days).every(
      ([d, v]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(d) &&
        object(v) &&
        Number.isInteger(v.solved) &&
        v.solved >= 0 &&
        typeof v.reward === "boolean" &&
        (!v.ids || Array.isArray(v.ids)),
    )
  )
    return false;
  if (
    !s.history.every(
      (h) =>
        object(h) &&
        typeof h.expr === "string" &&
        h.expr.length <= 200 &&
        Number.isFinite(h.value) &&
        ["RAD", "DEG"].includes(h.angle),
    )
  )
    return false;
  if (
    !s.exams.every(
      (e) =>
        object(e) &&
        Number.isInteger(e.score) &&
        Number.isInteger(e.total) &&
        e.score >= 0 &&
        e.score <= e.total &&
        e.total > 0 &&
        Array.isArray(e.results) &&
        e.results.length === e.total &&
        e.results.every(
          (r) =>
            object(r) &&
            typeof r.id === "string" &&
            typeof r.raw === "string" &&
            typeof r.ok === "boolean",
        ),
    )
  )
    return false;
  if (
    s.exam &&
    (!object(s.exam) ||
      !Array.isArray(s.exam.pool) ||
      s.exam.pool.length < 1 ||
      s.exam.pool.length > 20 ||
      !object(s.exam.answers) ||
      !object(s.exam.blocks) ||
      !Number.isInteger(s.exam.index) ||
      s.exam.index < 0 ||
      s.exam.index >= s.exam.pool.length ||
      !Number.isFinite(s.exam.end))
  )
    return false;
  if (s.workspace) {
    const w = s.workspace;
    if (
      !object(w) ||
      typeof w.subject !== "string" ||
      w.subject.length > 100 ||
      !["normal", "basic", "zero", "exam"].includes(w.level) ||
      !["formulaStars", "resourceStars", "resourceChecked"].every(
        (k) =>
          Array.isArray(w[k]) &&
          w[k].length <= 2000 &&
          w[k].every((x) => typeof x === "string" && /^[a-zA-Z0-9-]+$/.test(x)),
      ) ||
      !object(w.notes) ||
      Object.keys(w.notes).length > 2000 ||
      !Object.entries(w.notes).every(
        ([k, v]) =>
          /^[a-zA-Z0-9-]+$/.test(k) &&
          typeof v === "string" &&
          v.length <= 12000,
      )
    )
      return false;
  }
  if (s.workspace) {
    const w = s.workspace;
    if (
      w.plan !== undefined &&
      (typeof w.plan !== "string" || w.plan.length > 100)
    )
      return false;
    if (
      w.semester !== undefined &&
      (!Number.isInteger(w.semester) || w.semester < 1 || w.semester > 15)
    )
      return false;
    if (
      w.myCourses !== undefined &&
      (!Array.isArray(w.myCourses) ||
        w.myCourses.length > 100 ||
        !w.myCourses.every((x) => typeof x === "string" && /^[a-z-]+$/.test(x)))
    )
      return false;
    if (
      w.dailyGoal !== undefined &&
      ![3, 5, 8].includes(w.dailyGoal)
    )
      return false;
    if (
      w.reducedMotion !== undefined &&
      typeof w.reducedMotion !== "boolean"
    )
      return false;
    if (
      w.seriesTopic !== undefined &&
      (typeof w.seriesTopic !== "string" || w.seriesTopic.length > 100)
    )
      return false;
    if (
      w.seriesSubject !== undefined &&
      (typeof w.seriesSubject !== "string" || w.seriesSubject.length > 100)
    )
      return false;
    if (
      w.theme !== undefined &&
      !["light", "dark", "system"].includes(w.theme)
    )
      return false;
    if (
      w.onboardingDone !== undefined &&
      typeof w.onboardingDone !== "boolean"
    )
      return false;
    if (
      w.career !== undefined &&
      (typeof w.career !== "string" || w.career.length > 60)
    )
      return false;
    if (
      w.comparePlanA !== undefined &&
      (typeof w.comparePlanA !== "string" || w.comparePlanA.length > 100)
    )
      return false;
    if (
      w.comparePlanB !== undefined &&
      (typeof w.comparePlanB !== "string" || w.comparePlanB.length > 100)
    )
      return false;
    if (
      w.activeProfileId !== undefined &&
      (typeof w.activeProfileId !== "string" || w.activeProfileId.length > 60)
    )
      return false;
    if (
      w.recoveryQueue !== undefined &&
      (!Array.isArray(w.recoveryQueue) ||
        w.recoveryQueue.length > 20 ||
        !w.recoveryQueue.every((x) => typeof x === "string" && /^[a-z]+$/.test(x)))
    )
      return false;
    if (
      w.diagnosticDone !== undefined &&
      typeof w.diagnosticDone !== "boolean"
    )
      return false;
    if (
      w.diagnostic !== undefined &&
      (!object(w.diagnostic) ||
        Object.keys(w.diagnostic).length > 80 ||
        !Object.entries(w.diagnostic).every(
          ([k, d]) =>
            /^[a-z0-9-]+$/.test(k) &&
            object(d) &&
            Number.isInteger(d.score) &&
            d.score >= 0 &&
            Number.isInteger(d.total) &&
            d.total >= 0 &&
            Array.isArray(d.weakLessons) &&
            d.weakLessons.every((x) => typeof x === "string" && /^[a-z]+$/.test(x)),
        ))
    )
      return false;
    if (
      w.returnTo !== undefined &&
      w.returnTo !== null &&
      (typeof w.returnTo !== "string" || w.returnTo.length > 120)
    )
      return false;
    if (
      w.learning !== undefined &&
      (!object(w.learning) ||
        Object.keys(w.learning).length > 1000 ||
        !Object.entries(w.learning).every(
          ([id, v]) =>
            /^[a-z]+$/.test(id) &&
            object(v) &&
            Number.isInteger(v.stage) &&
            v.stage >= 0 &&
            v.stage <= 2 &&
            Number.isInteger(v.revealed) &&
            v.revealed >= 1 &&
            v.revealed <= 50 &&
            (v.read === undefined ||
              (Number.isInteger(v.read) && v.read >= 0 && v.read <= 30)) &&
            (v.check === null ||
              (Number.isInteger(v.check) && v.check >= 0 && v.check <= 8)) &&
            (v.eqTerm === undefined ||
              (Number.isInteger(v.eqTerm) && v.eqTerm >= 0 && v.eqTerm <= 20)),
        ))
    )
      return false;
    if (
      w.preuniv !== undefined &&
      (!object(w.preuniv) ||
        Object.keys(w.preuniv).length > 30 ||
        !Object.entries(w.preuniv).every(
          ([k, arr]) =>
            /^[a-z0-9_]+$/.test(k) &&
            Array.isArray(arr) &&
            arr.length <= 20 &&
            arr.every((x) => typeof x === "string" && /^[a-z0-9-]+$/.test(x)),
        ))
    )
      return false;
    if (
      w.bossesDefeated !== undefined &&
      (!Array.isArray(w.bossesDefeated) ||
        w.bossesDefeated.length > 200 ||
        !w.bossesDefeated.every((x) => typeof x === "string" && x.length <= 80))
    )
      return false;
    if (
      w.unlockedExperiments !== undefined &&
      (!Array.isArray(w.unlockedExperiments) ||
        w.unlockedExperiments.length > 100 ||
        !w.unlockedExperiments.every((x) => typeof x === "string" && x.length <= 60))
    )
      return false;
    if (w.examPlan !== undefined && w.examPlan !== null) {
      const ep = w.examPlan;
      if (
        !object(ep) ||
        (ep.careerSlug !== undefined && typeof ep.careerSlug !== "string") ||
        (ep.courseId !== undefined && typeof ep.courseId !== "string") ||
        (ep.budgetMinutes !== undefined && ![30, 60, 120, 240, 720].includes(ep.budgetMinutes)) ||
        (ep.level !== undefined && !["zero", "intermediate", "quick"].includes(ep.level)) ||
        (ep.selectedLessonIds !== undefined &&
          (!Array.isArray(ep.selectedLessonIds) ||
            ep.selectedLessonIds.length > 60 ||
            !ep.selectedLessonIds.every((x) => typeof x === "string" && /^[a-z]+$/.test(x))))
      )
        return false;
    }
    if (w.v14 !== undefined && w.v14 !== null) {
      const v14 = w.v14;
      if (
        !object(v14) ||
        (v14.aiProvider !== undefined && !["deterministic", "ollama", "external"].includes(v14.aiProvider)) ||
        (v14.ollamaUrl !== undefined && (typeof v14.ollamaUrl !== "string" || v14.ollamaUrl.length > 200)) ||
        (v14.ollamaModel !== undefined && (typeof v14.ollamaModel !== "string" || v14.ollamaModel.length > 80)) ||
        (v14.transferSolved !== undefined && (!Array.isArray(v14.transferSolved) || v14.transferSolved.length > 500)) ||
        (v14.importedExams !== undefined && (!Array.isArray(v14.importedExams) || v14.importedExams.length > 100)) ||
        (v14.errorLog !== undefined && (!Array.isArray(v14.errorLog) || v14.errorLog.length > 500)) ||
        (v14.labPredictions !== undefined && !object(v14.labPredictions)) ||
        Object.hasOwn(v14, "apiKey")
      )
        return false;
    }
  }
  if (
    s.series !== undefined &&
    (!object(s.series) ||
      Object.keys(s.series).length > 500 ||
      !Object.entries(s.series).every(
        ([id, p]) =>
          /^[a-z]+$/.test(id) &&
          object(p) &&
          ["guided", "zero", "solo", "solution"].includes(p.mode) &&
          Number.isInteger(p.step) &&
          p.step >= 0 &&
          p.step <= 30 &&
          typeof p.value === "string" &&
          p.value.length <= 200 &&
          typeof p.finished === "boolean" &&
          typeof p.viewedSolution === "boolean" &&
          typeof p.hinted === "boolean" &&
          Number.isInteger(p.wrong) &&
          p.wrong >= 0 &&
          p.wrong <= 100000 &&
          (p.feedback === null ||
            (object(p.feedback) &&
              typeof p.feedback.ok === "boolean" &&
              (p.feedback.error === undefined ||
                (typeof p.feedback.error === "string" &&
                  p.feedback.error.length <= 500)))) &&
          (p.observation === null ||
            (typeof p.observation === "string" &&
              /^[0-8]$/.test(p.observation))) &&
          (p.lastXP === undefined ||
            (Number.isFinite(p.lastXP) && p.lastXP >= 0 && p.lastXP <= 100)) &&
          Array.isArray(p.solved) &&
          p.solved.every((x) => Number.isInteger(x) && x >= 0 && x <= 30) &&
          object(p.values) &&
          Object.values(p.values).every(
            (x) => typeof x === "string" && x.length <= 200,
          ) &&
          Number.isFinite(p.xp) &&
          p.xp >= 0 &&
          p.xp <= 100000,
      ))
  )
    return false;
  return true;
}
export function load() {
  try {
    const s = JSON.parse(localStorage.getItem("quetzal-academy-v5"));
    if (validateProgress(s))
      return {
        ...initial(),
        ...s,
        workspace: { ...workspaceDefaults(), ...s.workspace },
      };
  } catch {}
  return initial();
}
