# Diagnóstico técnico y de experiencia · Quetzal Academy V10

Fecha: 24 de diciembre de 2026. Base auditada: Quetzal Academy V9 (`9.0.0`).

## 1. Estado inicial verificado

- **Runtime local**: `node` y `python` no estaban disponibles en `PATH` (los ejecutables de `WindowsApps\python*.exe` son alias vacíos de 0 bytes). Se instaló temporalmente Node.js LTS `v22.14.0` portátil en el directorio scratch para ejecutar las pruebas y el servidor local sin modificar el sistema operativo. Se añadieron `scripts/serve_local.mjs` (Node sin dependencias) y `scripts/serve_local.ps1` (alternativa PowerShell con `HttpListener`).
- **Suite automatizada V9**: `node --test tests/*.test.mjs` ejecutó **99 pruebas** en 321 ms con resultado **99 aprobadas, 0 fallidas**.
- **Activos preservados**:
  - 83 lecciones (`legacy-content.js` + `curriculum-data.js`).
  - 339 reactivos únicos (241 de lección + 84 de serie + 14 retos de examen).
  - 25 laboratorios interactivos (5 base + 14 en `simulations.js` + 6 en `discoveries-v9.js`).
  - 25 emblemas SVG únicos (`crests-v9.js`).
  - 4 mapas curriculares cotejados: Aeroespacial 2021/2023, Computación 2023 y Civil 2023 (40 semestres, 227 ubicaciones, 51 enlaces DCB).
  - 1,016 referencias institucionales enlazadas.
  - MathJax local SVG (`vendor/mathjax-tex-svg.js`) y Manrope local (`assets/fonts/`).

## 2. Hallazgos concretos en V9

### A. Integridad de XP y persistencia de sesiones (`dist/js/app.js`)
1. **Riesgo de completar una lección desde retos sueltos**: En `app.js` (caso `next`, líneas 1148–1156), cualquier sesión que no fuera `review` o `daily` marcaba `state.lessons[session.lesson] = true` y sumaba `+20 XP`. Esto permitía que un único reto de examen (`mode: "challenge"`) o transferencia (`mode: "transfer"`) marcara completa toda la lección de tres reactivos.
2. **Pérdida del resumen al recargar**: `persistSession()` borraba `quetzal-practice-v1` en cuanto `session.finished` pasaba a `true`. Al recargar en la pantalla de resultado (`#session`), la aplicación redirigía a `#practice` y el estudiante perdía su resumen real de aciertos, intentos y errores.
3. **Ausencia de métricas de intentos/errores por sesión**: El objeto `session` solo acumulaba `wrong` de la pregunta actual y lo reiniciaba en `next`, por lo que la pantalla final no podía reportar intentos totales ni ofrecer un botón directo para repasar exactamente los reactivos fallados.
4. **Enlaces internos heredados**: En `practice-rail` y `exam-rail`, el enlace del emblema seguía apuntando a `#progress` (alias redirigido) en lugar de `#profile`.

### B. Experiencia de aprendizaje diaria y gamificación (`product-v9.js`, `learning-v9.js`)
1. **Inicio estático para objetivo diario**: El objetivo estaba fijado en `3` retos sin opción de configuración ni anillo de progreso visual. No distinguía claramente los tres estados esperados por la misión (inicial, progreso parcial y sesión recuperada).
2. **Mapa curricular plano en la materia piloto**: `courseV9` listaba las 14 lecciones de derivadas (`2.1–2.4`) como filas simples, sin conexión visible con los 12 problemas originales equivalentes de la Serie 2, ni riel visual de expedición, ni indicador de dominio (`masteryPct`), ni guía contextual del Quetzal.
3. **Microprogreso ausente en la lección enfocada**: En `lessonV9`, las etapas `La idea → Un ejemplo → Tu turno` eran pestañas sin barra continua de progreso real ni enlace directo a la serie vinculada desde la etapa final.
4. **Navegación de escritorio sin panel lateral**: En pantallas `≥ 1024px`, la barra superior concentraba todo y dejaba desaprovechado el ancho de escritorio en lugar de ofrecer un panel lateral de estudio con estado vivo (emblema, XP, racha y progreso diario) y un área central de anchura legible.

### C. Legibilidad y tipografía (`dist/product-v9.css`)
- En móvil (`max-width: 800px` y `max-width: 360px`), múltiples metadatos, subtítulos, etiquetas de barra inferior y notas descendían a `7px–10px`, dificultando la lectura y el toque cómodo.
- Se requiere un suelo tipográfico mínimo de `11px` en barra inferior y `12px` en metadatos/etiquetas, manteniendo el cuerpo entre `14px` y `16px`.

### D. Escalabilidad y acoplamiento
- El motor de recomendación, el progreso por lección/materia, el esquema de unidades/competencias y las tarjetas reutilizables estaban mezclados en funciones largas dentro de `product-v9.js` y `app.js`.
- Las consultas de versión `?v=9.0.0` están repartidas en 15 archivos (`index.html`, `rangos.html`, `sw.js` y 12 módulos en `dist/js/`), exigiendo actualización atómica para evitar módulos mezclados en caché.

## 3. Dependencias y riesgos

| Área | Detalle | Mitigación V10 |
| --- | --- | --- |
| Clave `localStorage` | `quetzal-academy-v5` con `version: 5` | Se conserva intacta; nuevos campos (`dailyGoal`, `reducedMotion`, `seriesTopic`, `returnTo`) son opcionales y retrocompatibles con respaldos V8/V9. |
| Contrato de `record()` | `tests/core.test.mjs` espera bono `+30 XP` al 3er reto distinto | `dailyGoal` por defecto es `3` y solo acepta `[3, 5, 8]`. |
| Firma de módulos V9 | Las pruebas existentes importan `homeV9`, `subjectsV9`, `practiceV9`, `toolsV9`, `courseV9`, `lessonV9`, `teacherResponse` | Se preservan todas las firmas y exportaciones. |
| Separación CDI vs CyGA | Nunca presentar Tema 2 de CDI como Cálculo y Geometría Analítica | Se etiqueta explícitamente en Inicio, Materias, Mapa piloto y Lecciones. |
| Service Worker y caché | `CACHE` y `?v=` deben coincidir en todos los archivos | Actualización coordinada a `10.0.0` y prueba en `tests/offline-v9.test.mjs`. |
| Entorno sin Python | `scripts/check_science_content.py` no puede ejecutarse aquí | Se documenta honestamente; las pruebas Node de integridad cubren matemáticas y datos. |

## 4. Plan de acción inmediato

1. Crear módulos puros `dist/js/schema-v10.js`, `dist/js/study-engine-v10.js` y `dist/js/components-v10.js`.
2. Extender `dist/js/progress.js` de forma retrocompatible (`dailyGoal`, `reducedMotion`).
3. Evolucionar `product-v9.js`, `learning-v9.js` y `app.js` integrando el sistema visual V10, sidebar de escritorio, guía Quetzal contextual, objetivo diario configurable, mapa de expedición para las 14 lecciones de derivadas y pantalla de resultado idempotente con repaso de errores.
4. Añadir `dist/v10.css`, actualizar versión/caché a `10.0.0`, ampliar la suite de pruebas con `tests/v10-experience.test.mjs` y verificar visualmente en navegador (320/390/768/1440 px).
