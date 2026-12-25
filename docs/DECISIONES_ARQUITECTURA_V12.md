# Decisiones de Arquitectura · Quetzal Academy V12 (`12.0.0`)

Este documento registra las decisiones arquitectónicas clave (ADR), la separación de capas, el contrato del backend local opcional y los controles de seguridad y resiliencia de Quetzal Academy V12.

## 1. Diagrama de arquitectura

```mermaid
flowchart TD
    UI["Presentación (dist/js/ui/*, components-v11.js, product-v9.js, v12.css)"]
    Core["Core & Resiliencia (error-boundary.js, sync-client.js, progress.js)"]
    Engines["Motores de Dominio (curriculum-graph, misconception, gamification, search, study-engine-v11)"]
    Data["Catálogos Locales (content.js, plans-data.js, series-v12.js, teaching-v11.js)"]
    Storage["Persistencia Local (localStorage: quetzal-academy-v5 + SW quetzal-v12.0.0)"]
    Backend["Backend Local Opcional (server/index.mjs + api.mjs + storage.mjs)"]
    Disk["Archivos JSON Atómicos (server/data/profiles.json & progress/*.json)"]

    UI --> Core
    UI --> Engines
    Engines --> Data
    Core --> Storage
    Core -. "Opcional (probe /api/health)" .-> Backend
    Backend --> Disk
    Backend --> Data
```

## 2. Registros de Decisiones Arquitectónicas (ADR)

### ADR-01: Arquitectura local-first con backend Node.js opcional y cero dependencias
- **Decisión:** Mantener `dist/` 100 % funcional como aplicación estática/PWA sin conexión y añadir un backend local opcional en `server/index.mjs` construido únicamente con módulos nativos de Node.js (`http`, `fs`, `path`, `crypto`).
- **Motivo:** Garantizar ejecución gratuita, auditable, sin cuentas obligatorias, sin APIs de pago ni pasos de compilación (`npm install` innecesario).
- **Consecuencia:** En despliegue estático, `sync-client.js` detecta silenciosamente la ausencia de `/api/health` (timeout de `1200 ms`) y opera en modo `local-only` sin errores de consola.

### ADR-02: Separación modular en `core/`, `engines/` y `ui/`
- **Decisión:** Introducir tres subdirectorios claros bajo `dist/js/`:
  - `core/`: `error-boundary.js` (render seguro y manejadores globales) y `sync-client.js` (cliente HTTP local con timeout).
  - `engines/`: `curriculum-graph.js`, `misconception-engine.js`, `gamification-engine.js` y `search-engine.js`.
  - `ui/`: `mascot-q01.js`, `labs-v12.js` y `views-v12.js`.
- **Motivo:** Permitir pruebas unitarias aisladas en Node sin DOM, evitar acoplamiento circular y preparar evolución futura preservando compatibilidad con los módulos V9/V10/V11.

### ADR-03: Persistencia atómica JSON y compatibilidad estricta `quetzal-academy-v5`
- **Decisión:** Conservar la clave `localStorage` `quetzal-academy-v5` (`version: 5`) con campos opcionales validados (`activeProfileId`, `recoveryQueue`, `diagnosticDone`). En el backend, toda escritura usa archivo temporal `.tmp` con bytes aleatorios seguido de `fs.renameSync`.
- **Motivo:** Evitar corrupción parcial ante cierres inesperados y asegurar que los respaldos V8/V9/V10/V11 migren sin pérdida de progreso.

### ADR-04: Validación compartida de dominio y no duplicación
- **Decisión:** El backend reutiliza directamente `validateProgress` e `initial` desde `dist/js/progress.js`, y expone el resumen real del corpus importando `dist/js/content.js` y `dist/js/plans-data.js`.
- **Motivo:** Impedir divergencia entre las reglas de integridad del cliente y las del servidor local.

### ADR-05: Estrategia del Service Worker (`quetzal-v12.0.0`)
- **Decisión:** Precargar de forma atómica los 96 recursos de `dist/` (incluyendo `v12.css`, `core/`, `engines/`, `ui/`, fuentes Manrope locales y MathJax local). En `localhost`/`127.0.0.1`/`terminal.local` usar estrategia *network-first* con respaldo de caché; en producción usar *cache-first* offline.
- **Motivo:** Evitar que una caché vieja enmascare cambios durante el desarrollo local, manteniendo operación 100 % sin conexión en uso real y eliminando cachés anteriores `quetzal-*` sin tocar cachés ajenas.

### ADR-06: Separación explícita entre seriación oficial y didáctica
- **Decisión:** `curriculum-graph.js` distingue mediante `kind: "official"` (aristas sólidas provenientes de los JSON oficiales verificados de la FI-UNAM) y `kind: "pedagogical"` (aristas punteadas no oficiales). Además, `CDI` y `CyGA` nunca se fusionan ni se declaran equivalentes.

## 3. API REST del backend local opcional (`server/api.mjs`)

| Método | Ruta | Descripción | Validación / Respuesta |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Estado del servicio y conteo de perfiles | `200 { ok, service, version, profilesCount }` |
| `GET` | `/api/content/summary` | Resumen en vivo del corpus (carreras, planes, series, reactivos, labs) | `200 JSON` |
| `GET` | `/api/profiles` | Lista perfiles locales registrados | `200 { profiles }` |
| `POST` | `/api/profiles` | Crea perfil local (`name` >= 2 chars, máx. 100 perfiles) | `201 profile` / `400` |
| `GET` | `/api/profiles/:id` | Obtiene metadatos de un perfil | `200` / `400` / `404` |
| `DELETE` | `/api/profiles/:id` | Elimina perfil y su archivo de progreso | `200` / `400` / `404` |
| `GET` | `/api/profiles/:id/progress` | Descarga progreso validado del perfil | `200 { profileId, progress }` |
| `PUT` | `/api/profiles/:id/progress` | Guarda progreso validado por `validateProgress` | `200` / `400` / `404` / `413` |
| `GET` | `/api/profiles/:id/stats` | Estadísticas derivadas del progreso real | `200 { xp, solved, mastered, ... }` |
| `GET` | `/api/profiles/:id/backup` | Exporta respaldo JSON completo versionado (`12.0.0`) | `200 backup` |
| `POST` | `/api/profiles/:id/backup` | Importa respaldo validado (acepta `{ progress }` o progreso directo) | `200` / `400` / `413` |

## 4. Seguridad e higiene de entradas

- **Cabeceras HTTP en todas las respuestas:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Cross-Origin-Resource-Policy: same-origin`, `Cache-Control: no-store`.
- **Protección contra *path traversal*:** Normalización y verificación `filePath.startsWith(rootDir + path.sep)` (responde `403`).
- **Sanitización de IDs:** Expresión regular estricta `/^[a-z0-9_-]{2,40}$/` en `sanitizeId()`.
- **Límite de cuerpo:** Máximo `5 MB` (`413`) y manejo estricto de JSON mal formado (`400`).
- **Límite de ejecución:** El servidor escucha por defecto en `127.0.0.1` (`HOST` configurable) y `server/data/` está excluido en `.gitignore`.
- **Cálculo seguro en cliente:** El evaluador matemático (`math.js`) usa analizador propio sin `eval` ni `new Function`.
