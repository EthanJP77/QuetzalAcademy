import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const script = fs.readFileSync(
  new URL("../dist/sw.js", import.meta.url),
  "utf8",
);
function harness() {
  const events = {},
    stores = new Map(),
    origin = "https://qa.quetzal.test",
    calls = { fetch: 0, claim: 0, skip: 0 };
  const absolute = (x) =>
    new URL(typeof x === "string" ? x : x.url, origin + "/").href;
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      return {
        async addAll(files) {
          files.forEach((p) =>
            stores.get(name).set(absolute(p), { cached: p }),
          );
        },
      };
    },
    async keys() {
      return [...stores.keys()];
    },
    async delete(k) {
      return stores.delete(k);
    },
    async match(req) {
      for (const store of stores.values())
        if (store.has(absolute(req))) return store.get(absolute(req));
    },
  };
  const self = {
    location: { origin, hostname: "qa.quetzal.test" },
    addEventListener: (name, fn) => (events[name] = fn),
    async skipWaiting() {
      calls.skip++;
    },
    clients: {
      async claim() {
        calls.claim++;
      },
    },
  };
  vm.runInNewContext(script, {
    self,
    caches,
    URL,
    fetch: async () => {
      calls.fetch++;
      throw Error("Network offline");
    },
  });
  return {
    events,
    stores,
    calls,
    async lifecycle(name) {
      let p;
      events[name]({ waitUntil: (x) => (p = x) });
      await p;
    },
    async request(path, mode = "cors", method = "GET") {
      let p;
      events.fetch({
        request: { url: absolute(path), mode, method },
        respondWith: (x) => (p = x),
      });
      return p ? await p : null;
    },
  };
}
test("PWA V13: instalación atómica y actualización conservan cachés ajenas al proyecto", async () => {
  const h = harness();
  h.stores.set("quetzal-v13.0.0", new Map());
  h.stores.set("quetzal-v12.0.0", new Map());
  h.stores.set("quetzal-v11.0.0", new Map());
  h.stores.set("quetzal-v10.0.1", new Map());
  h.stores.set("quetzal-v9.0.0", new Map());
  h.stores.set("quetzal-v8.0.2", new Map());
  h.stores.set("otra-aplicacion", new Map());
  await h.lifecycle("install");
  assert.equal(h.calls.skip, 1);
  const current = [...h.stores.keys()].find((x) => x.startsWith("quetzal-v14"));
  assert.ok(current);
  const cache = h.stores.get(current);
  assert.ok([...cache.keys()].some((x) => x.endsWith("review-v11.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("schema-v11.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("study-engine-v11.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("components-v11.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("v13.css?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("v14.css?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("labs-v13.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("labs-v14.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("math-verifier-v14.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("exam-center-v14.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("views-v13.js?v=14.0.0")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("manrope-regular.woff")));
  assert.ok([...cache.keys()].some((x) => x.endsWith("mathjax-tex-svg.js")));
  await h.lifecycle("activate");
  assert.ok(!h.stores.has("quetzal-v13.0.0"));
  assert.ok(!h.stores.has("quetzal-v12.0.0"));
  assert.ok(!h.stores.has("quetzal-v11.0.0"));
  assert.ok(!h.stores.has("quetzal-v10.0.1"));
  assert.ok(!h.stores.has("quetzal-v9.0.0"));
  assert.ok(!h.stores.has("quetzal-v8.0.2"));
  assert.ok(h.stores.has("otra-aplicacion"));
  assert.equal(h.calls.claim, 1);
});
test("PWA V14: sin red sirve navegación, código, fuente y MathJax desde la misma versión", async () => {
  const h = harness();
  await h.lifecycle("install");
  assert.deepEqual(await h.request("/ruta/no-cargada", "navigate"), {
    cached: "./index.html",
  });
  for (const path of [
    "./js/series-v9.js?v=14.0.0",
    "./js/study-engine-v11.js?v=14.0.0",
    "./v14.css?v=14.0.0",
    "./assets/fonts/manrope-regular.woff",
    "./vendor/mathjax-tex-svg.js",
  ]) {
    const response = await h.request(path);
    assert.equal(response.cached, path);
  }
  assert.equal(
    h.calls.fetch,
    1,
    "Solo la navegación intentó red; las dependencias se resolvieron en caché.",
  );
  assert.equal(
    await h.request("https://dcb.ingenieria.unam.mx/material.pdf"),
    null,
    "No intercepta ni promete material externo.",
  );
  assert.equal(await h.request("/", "cors", "POST"), null);
});
