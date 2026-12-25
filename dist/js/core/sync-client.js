// Cliente opcional para el backend local Node.js (server/index.mjs).
// En despliegue estático o sin conexión, opera silenciosamente en modo "local-only".
const TIMEOUT_MS = 1200;

async function reqJson(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...opts,
      headers: {
        "Content-Type": "application/json",
        ...(opts.headers || {}),
      },
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(txt || `HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function probeLocalBackend() {
  if (typeof fetch !== "function") return { available: false, mode: "local-only" };
  try {
    const info = await reqJson("/api/health");
    if (info && info.ok) return { available: true, mode: "local-backend", info };
  } catch {}
  return { available: false, mode: "local-only" };
}

export const localApi = {
  listProfiles: () => reqJson("/api/profiles"),
  createProfile: (name, career = "") =>
    reqJson("/api/profiles", { method: "POST", body: JSON.stringify({ name, career }) }),
  deleteProfile: (id) => reqJson(`/api/profiles/${encodeURIComponent(id)}`, { method: "DELETE" }),
  pullProgress: (id) => reqJson(`/api/profiles/${encodeURIComponent(id)}/progress`),
  pushProgress: (id, state) =>
    reqJson(`/api/profiles/${encodeURIComponent(id)}/progress`, {
      method: "PUT",
      body: JSON.stringify(state),
    }),
  getStats: (id) => reqJson(`/api/profiles/${encodeURIComponent(id)}/stats`),
  contentSummary: () => reqJson("/api/content/summary"),
};
