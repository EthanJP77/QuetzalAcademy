// Router REST API opcional para Quetzal Academy V12 (local-first, sin dependencias).
import { lessons, questions, allSeriesProblems, catalog } from "../dist/js/content.js";
import { academicPlans } from "../dist/js/plans-data.js";
import { getVisualAuditSummary } from "../dist/js/engines/visual-lesson-map-v13.js";
import { PREUNIV_MODULES } from "../dist/js/engines/preuniv-v13.js";
import { getDcbInventorySummary, filterDcbRepository } from "../dist/js/engines/dcb-repository-v14.js";
import { PARAMETRIC_FAMILIES } from "../dist/js/engines/parametric-generator-v14.js";
import { FI_EXAM_PROBLEMS } from "../dist/js/engines/exam-center-v14.js";
import { AI_PROVIDERS, probeOllama } from "../dist/js/core/ai-provider-v14.js";
import { sanitizeId } from "./storage.mjs";

const MAX_BODY_BYTES = 5 * 1024 * 1024; // 5 MB

export function securityHeaders() {
  return {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Cross-Origin-Resource-Policy": "same-origin",
  };
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...securityHeaders(),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Cuerpo demasiado grande (máx. 5 MB)."), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("JSON mal formado."), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

export async function handleApiRequest(req, res, urlPath, storage) {
  const method = req.method || "GET";

  try {
    if (urlPath === "/api/health" && method === "GET") {
      return sendJson(res, 200, {
        ok: true,
        service: "quetzal-academy-local-backend",
        version: "14.0.0",
        profilesCount: storage.listProfiles().length,
      });
    }

    if (urlPath === "/api/content/summary" && method === "GET") {
      return sendJson(res, 200, {
        version: "14.0.0",
        careers: academicPlans.careers.length,
        verifiedPlans: academicPlans.plans.length,
        pendingPlans: academicPlans.pending.length,
        courses: catalog.courses.length,
        lessons: lessons.length,
        series: allSeriesProblems.length,
        seriesSubjects: new Set(allSeriesProblems.map((p) => p.subjectId)).size,
        questions: questions.length,
        labs: 47,
        preunivModules: PREUNIV_MODULES.length,
        parametricFamilies: PARAMETRIC_FAMILIES.length,
        fiExamProblems: FI_EXAM_PROBLEMS.length,
      });
    }

    if (urlPath === "/api/content/visual-audit" && method === "GET") {
      return sendJson(res, 200, {
        version: "14.0.0",
        ...getVisualAuditSummary(),
        preunivModules: PREUNIV_MODULES.length,
      });
    }

    if (urlPath === "/api/content/dcb-catalog" && method === "GET") {
      const fullUrl = new URL(req.url || urlPath, "http://127.0.0.1");
      const summary = getDcbInventorySummary();
      const subjectId = fullUrl.searchParams.get("subjectId") || "all";
      const docType = fullUrl.searchParams.get("docType") || "all";
      const query = fullUrl.searchParams.get("q") || "";
      const items = filterDcbRepository({ subjectId, docType, query }).slice(0, 60);
      return sendJson(res, 200, { version: "14.0.0", summary, items });
    }

    if (urlPath === "/api/content/v14-summary" && method === "GET") {
      return sendJson(res, 200, {
        version: "14.0.0",
        labsTotal: 47,
        parametricFamilies: PARAMETRIC_FAMILIES.length,
        fiExamProblems: FI_EXAM_PROBLEMS.length,
        visualAudit: getVisualAuditSummary(),
        dcbInventory: {
          totalResources: getDcbInventorySummary().totalResources,
          examsTotal: getDcbInventorySummary().examsTotal,
          seriesTotal: getDcbInventorySummary().seriesTotal,
        },
      });
    }

    if (urlPath === "/api/ai/status" && method === "GET") {
      const ollama = await probeOllama();
      return sendJson(res, 200, {
        version: "14.0.0",
        deterministicAvailable: true,
        requiresApiKey: false,
        providers: AI_PROVIDERS,
        ollama,
      });
    }

    if (urlPath === "/api/profiles" && method === "GET") {
      return sendJson(res, 200, { profiles: storage.listProfiles() });
    }

    if (urlPath === "/api/profiles" && method === "POST") {
      const body = await readBody(req);
      const profile = storage.createProfile(body);
      return sendJson(res, 201, profile);
    }

    const mProfile = urlPath.match(/^\/api\/profiles\/([^/]+)$/);
    if (mProfile) {
      const id = sanitizeId(decodeURIComponent(mProfile[1]));
      if (!id) return sendJson(res, 400, { error: "Identificador de perfil inválido." });
      if (method === "GET") {
        const p = storage.getProfile(id);
        return p ? sendJson(res, 200, p) : sendJson(res, 404, { error: "Perfil no encontrado." });
      }
      if (method === "DELETE") {
        return storage.deleteProfile(id)
          ? sendJson(res, 200, { ok: true, deleted: id })
          : sendJson(res, 404, { error: "Perfil no encontrado." });
      }
    }

    const mSub = urlPath.match(/^\/api\/profiles\/([^/]+)\/(progress|stats|backup|exam-plan)$/);
    if (mSub) {
      const id = sanitizeId(decodeURIComponent(mSub[1]));
      const action = mSub[2];
      if (!id) return sendJson(res, 400, { error: "Identificador de perfil inválido." });

      if (action === "progress") {
        if (method === "GET") {
          const progress = storage.getProgress(id);
          return progress
            ? sendJson(res, 200, { profileId: id, progress })
            : sendJson(res, 404, { error: "Perfil no encontrado." });
        }
        if (method === "PUT") {
          const body = await readBody(req);
          const result = storage.saveProgress(id, body);
          return result.ok
            ? sendJson(res, 200, { ok: true, profileId: id, updatedAt: result.updatedAt })
            : sendJson(res, result.status, { error: result.error });
        }
      }

      if (action === "stats" && method === "GET") {
        const stats = storage.getStats(id);
        return stats
          ? sendJson(res, 200, stats)
          : sendJson(res, 404, { error: "Perfil no encontrado." });
      }

      if (action === "exam-plan") {
        if (method === "GET") {
          const progress = storage.getProgress(id);
          return progress
            ? sendJson(res, 200, { profileId: id, examPlan: progress.workspace?.examPlan || null })
            : sendJson(res, 404, { error: "Perfil no encontrado." });
        }
        if (method === "PUT") {
          const body = await readBody(req);
          const progress = storage.getProgress(id);
          if (!progress) return sendJson(res, 404, { error: "Perfil no encontrado." });
          const next = {
            ...progress,
            workspace: {
              ...(progress.workspace || {}),
              examPlan: body?.examPlan ?? body,
            },
          };
          const result = storage.saveProgress(id, next);
          return result.ok
            ? sendJson(res, 200, { ok: true, profileId: id, examPlan: next.workspace.examPlan, updatedAt: result.updatedAt })
            : sendJson(res, result.status, { error: result.error });
        }
      }

      if (action === "backup") {
        if (method === "GET") {
          const profile = storage.getProfile(id);
          const progress = storage.getProgress(id);
          if (!profile || !progress) return sendJson(res, 404, { error: "Perfil no encontrado." });
          return sendJson(res, 200, {
            exportedAt: new Date().toISOString(),
            version: "14.0.0",
            profile,
            progress,
          });
        }
        if (method === "POST") {
          const body = await readBody(req);
          const payload = body?.progress || body;
          const result = storage.saveProgress(id, payload);
          return result.ok
            ? sendJson(res, 200, { ok: true, importedAt: result.updatedAt })
            : sendJson(res, result.status, { error: result.error });
        }
      }
    }

    return sendJson(res, 404, { error: "Endpoint no encontrado." });
  } catch (err) {
    return sendJson(res, err.status || 400, { error: err.message || "Error procesando solicitud." });
  }
}
