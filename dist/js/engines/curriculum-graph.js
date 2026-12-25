// Motor de grafo de dependencias académicas V12.
// Separa estrictamente la seriación oficial del mapa curricular (aristas sólidas)
// de los prerrequisitos didácticos sugeridos (aristas punteadas, no oficiales).
import { getPlanById } from "../plans-data.js?v=14.0.0";
import { PEDAGOGICAL_PREREQUISITES } from "../career-routes-v11.js?v=14.0.0";
import { getCourseProgress } from "../study-engine-v11.js?v=14.0.0";

export function buildCurriculumGraph(planId, state = null) {
  const plan = getPlanById(planId);
  if (!plan) return null;

  const nodes = [];
  const codeToNode = new Map();
  const courseIdToNodes = new Map();

  for (const sem of plan.semesters) {
    sem.courses.forEach((c, idx) => {
      const nodeId = c.code ? `code-${c.code}` : `s${sem.number}-i${idx}`;
      const prog = c.courseId && state ? getCourseProgress(c.courseId, state) : null;
      const node = {
        nodeId,
        code: c.code || null,
        title: c.title,
        semester: sem.number,
        orderInSemester: idx,
        credits: c.credits ?? 0,
        ht: c.ht,
        hp: c.hp,
        requirement: c.requirement || "obligatoria",
        dcbScope: c.dcbScope || (c.courseId ? "dcb-covered" : "out-of-dcb"),
        courseId: c.courseId || null,
        relatedCourseIds: c.relatedCourseIds || [],
        officialPrereqs: (c.officialPrereqs || []).map((p) => (typeof p === "string" ? p : p.code)).filter(Boolean),
        completedLessons: prog?.completedLessons ?? 0,
        totalLessons: prog?.totalLessons ?? 0,
        masteryRatio: prog?.ratio ?? 0,
        status: prog
          ? prog.ratio >= 1
            ? "completed"
            : prog.completedLessons > 0
              ? "in_progress"
              : "available"
          : c.dcbScope === "dcb-partial"
            ? "partial"
            : "external",
      };
      nodes.push(node);
      if (node.code) codeToNode.set(node.code, node);
      if (node.courseId) {
        if (!courseIdToNodes.has(node.courseId)) courseIdToNodes.set(node.courseId, []);
        courseIdToNodes.get(node.courseId).push(node);
      }
    });
  }

  const edges = [];
  const edgeKeys = new Set();
  const pushEdge = (fromNode, toNode, kind) => {
    if (!fromNode || !toNode || fromNode.nodeId === toNode.nodeId) return;
    const key = `${fromNode.nodeId}->${toNode.nodeId}:${kind}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push({
      id: key,
      from: fromNode.nodeId,
      to: toNode.nodeId,
      fromSemester: fromNode.semester,
      toSemester: toNode.semester,
      kind, // "official" | "pedagogical"
    });
  };

  for (const node of nodes) {
    for (const prereqCode of node.officialPrereqs) {
      const from = codeToNode.get(prereqCode);
      if (from) pushEdge(from, node, "official");
    }
    if (node.courseId && PEDAGOGICAL_PREREQUISITES[node.courseId]) {
      for (const reqCid of PEDAGOGICAL_PREREQUISITES[node.courseId]) {
        for (const from of courseIdToNodes.get(reqCid) || []) {
          // Avoid duplicating an official edge as pedagogical
          if (!edgeKeys.has(`${from.nodeId}->${node.nodeId}:official`)) {
            pushEdge(from, node, "pedagogical");
          }
        }
      }
    }
  }

  const bySemester = plan.semesters.map((sem) => ({
    number: sem.number,
    nodes: nodes.filter((n) => n.semester === sem.number),
  }));

  return {
    planId: plan.id,
    planTitle: plan.title,
    careerSlug: plan.careerSlug,
    semesterCount: plan.semesterCount,
    totalCredits: plan.totalCredits,
    nodes,
    edges,
    bySemester,
    summary: {
      totalNodes: nodes.length,
      dcbNodes: nodes.filter((n) => n.dcbScope !== "out-of-dcb").length,
      officialEdges: edges.filter((e) => e.kind === "official").length,
      pedagogicalEdges: edges.filter((e) => e.kind === "pedagogical").length,
    },
  };
}

export function getCourseDependencies(planId, nodeIdOrCode) {
  const g = buildCurriculumGraph(planId);
  if (!g) return null;
  const node =
    g.nodes.find((n) => n.nodeId === nodeIdOrCode) ||
    g.nodes.find((n) => n.code === nodeIdOrCode) ||
    g.nodes.find((n) => n.courseId === nodeIdOrCode);
  if (!node) return null;

  const nodeById = new Map(g.nodes.map((n) => [n.nodeId, n]));
  const pick = (list) => list.map((id) => nodeById.get(id)).filter(Boolean);

  return {
    node,
    officialPrereqs: pick(g.edges.filter((e) => e.to === node.nodeId && e.kind === "official").map((e) => e.from)),
    officialUnlocks: pick(g.edges.filter((e) => e.from === node.nodeId && e.kind === "official").map((e) => e.to)),
    pedagogicalPrereqs: pick(g.edges.filter((e) => e.to === node.nodeId && e.kind === "pedagogical").map((e) => e.from)),
    pedagogicalUnlocks: pick(g.edges.filter((e) => e.from === node.nodeId && e.kind === "pedagogical").map((e) => e.to)),
  };
}
