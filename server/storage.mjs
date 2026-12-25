// Persistencia atómica JSON local para el backend opcional de Quetzal Academy V12.
// Nunca sube datos a internet ni expone archivos fuera de server/data/.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { validateProgress, initial } from "../dist/js/progress.js";

const ID_RE = /^[a-z0-9_-]{2,40}$/;

export function sanitizeId(raw) {
  const s = String(raw || "").trim().toLowerCase();
  return ID_RE.test(s) ? s : null;
}

export function createStorage(dataDir) {
  const root = path.resolve(dataDir);
  const profilesFile = path.join(root, "profiles.json");
  const progressDir = path.join(root, "progress");
  fs.mkdirSync(progressDir, { recursive: true });

  const atomicWrite = (target, obj) => {
    const tmp = `${target}.${crypto.randomBytes(6).toString("hex")}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), "utf8");
    fs.renameSync(tmp, target);
  };

  const readJson = (file, fallback) => {
    try {
      return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      return fallback;
    }
  };

  const progressPath = (id) => path.join(progressDir, `${id}.json`);

  return {
    root,
    listProfiles() {
      const data = readJson(profilesFile, { profiles: [] });
      return Array.isArray(data.profiles) ? data.profiles : [];
    },
    createProfile({ name, career = "" }) {
      const cleanName = String(name || "").trim().slice(0, 60);
      if (cleanName.length < 2) throw new Error("El nombre debe tener al menos 2 caracteres.");
      const cleanCareer = String(career || "").trim().slice(0, 60);
      const id = `p-${crypto.randomBytes(5).toString("hex")}`;
      const list = this.listProfiles();
      if (list.length >= 100) throw new Error("Límite máximo de 100 perfiles locales alcanzado.");
      const profile = {
        id,
        name: cleanName,
        career: cleanCareer,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      list.push(profile);
      atomicWrite(profilesFile, { profiles: list });
      atomicWrite(progressPath(id), initial());
      return profile;
    },
    getProfile(id) {
      const clean = sanitizeId(id);
      if (!clean) return null;
      return this.listProfiles().find((p) => p.id === clean) || null;
    },
    deleteProfile(id) {
      const clean = sanitizeId(id);
      if (!clean) return false;
      const list = this.listProfiles();
      const next = list.filter((p) => p.id !== clean);
      if (next.length === list.length) return false;
      atomicWrite(profilesFile, { profiles: next });
      try {
        fs.unlinkSync(progressPath(clean));
      } catch {}
      return true;
    },
    getProgress(id) {
      const clean = sanitizeId(id);
      if (!clean || !this.getProfile(clean)) return null;
      const p = readJson(progressPath(clean), initial());
      return validateProgress(p) ? p : initial();
    },
    saveProgress(id, payload) {
      const clean = sanitizeId(id);
      if (!clean || !this.getProfile(clean)) return { ok: false, status: 404, error: "Perfil no encontrado." };
      if (!validateProgress(payload)) return { ok: false, status: 400, error: "Estructura de progreso inválida." };
      atomicWrite(progressPath(clean), payload);
      const list = this.listProfiles().map((p) =>
        p.id === clean ? { ...p, updatedAt: new Date().toISOString(), career: payload.workspace?.career || p.career } : p,
      );
      atomicWrite(profilesFile, { profiles: list });
      return { ok: true, status: 200, updatedAt: new Date().toISOString() };
    },
    getStats(id) {
      const prog = this.getProgress(id);
      if (!prog) return null;
      const solved = Object.values(prog.questions || {}).filter((q) => q.earned).length;
      const mastered = Object.values(prog.questions || {}).filter((q) => (q.level || 0) >= 2).length;
      const completedLessons = Object.values(prog.lessons || {}).filter(Boolean).length;
      const completedSeries = Object.values(prog.series || {}).filter((s) => s?.finished).length;
      const activeDays = Object.values(prog.days || {}).filter((d) => (d?.solved || 0) > 0).length;
      return {
        profileId: id,
        xp: prog.xp || 0,
        solved,
        mastered,
        completedLessons,
        completedSeries,
        activeDays,
        examsCount: (prog.exams || []).length,
      };
    },
  };
}
