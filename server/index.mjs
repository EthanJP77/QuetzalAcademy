// Servidor unificado opcional Quetzal Academy V12 (estáticos dist/ + REST API local /api/*).
// Cero dependencias externas. 100% local-first.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createStorage } from "./storage.mjs";
import { handleApiRequest, securityHeaders } from "./api.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..", "dist");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

export function createQuetzalServer({
  dataDir = path.resolve(__dirname, "data"),
} = {}) {
  const storage = createStorage(dataDir);

  return http.createServer(async (req, res) => {
    const rawPath = (req.url || "/").split("?")[0];
    let urlPath;
    try {
      urlPath = decodeURIComponent(rawPath);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders() });
      res.end("URL inválida");
      return;
    }

    if (urlPath.startsWith("/api/")) {
      await handleApiRequest(req, res, urlPath, storage);
      return;
    }

    if (urlPath === "/favicon.ico") {
      res.writeHead(204);
      res.end();
      return;
    }

    const normalized = path.normalize(urlPath === "/" ? "/index.html" : urlPath);
    const filePath = path.resolve(rootDir, "." + path.sep + normalized.replace(/^[/\\]+/, ""));

    if (!filePath.startsWith(rootDir + path.sep) && filePath !== rootDir) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders() });
      res.end("Acceso denegado");
      return;
    }

    fs.stat(filePath, (statErr, stats) => {
      if (statErr || !stats.isFile()) {
        const indexFile = path.join(rootDir, "index.html");
        if (req.headers.accept?.includes("text/html") && fs.existsSync(indexFile)) {
          res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            ...securityHeaders(),
          });
          fs.createReadStream(indexFile).pipe(res);
          return;
        }
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders() });
        res.end("No encontrado");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-store",
        ...securityHeaders(),
      });
      fs.createReadStream(filePath).pipe(res);
    });
  });
}

// Start when run directly as CLI
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT) || 4173;
  const host = process.env.HOST || "127.0.0.1";
  const server = createQuetzalServer();
  server.listen(port, host, () => {
    console.log(`Quetzal Academy V14 (local-first + API) en http://${host}:${port}`);
    console.log("Presiona Ctrl+C para detener el servidor.");
  });
}
