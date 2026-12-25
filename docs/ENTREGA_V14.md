# Entrega Oficial — Quetzal Academy V14.0.0 (`Quetzal Intelligence`)

> **Proyecto:** Quetzal Academy (iniciativa educativa gratuita, independiente y offline de Quetzal AAFI, Facultad de Ingeniería, UNAM).  
> **Versión:** `14.0.0` (actualización directa sobre `13.0.0`).  
> **Estado de pruebas:** `validate_v14_corpus.mjs` (`errors: 0, warnings: 0`) · `node --test tests/*.test.mjs` (**`139/139 PASS`**, `565.6 ms`).

---

## 1. Inventario de los 12 entregables obligatorios

| # | Entregable | Ubicación / Evidencia | Estado |
| :-: | :--- | :--- | :--- |
| 1 | Quetzal Academy V14.0.0 funcional | [dist/](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/dist) y [server/index.mjs](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/server/index.mjs) (`http://127.0.0.1:4173`) | Completo |
| 2 | Respaldo recuperable de V13 | [Quetzal_Academy_V13_0_0_checkpoint.zip](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/scratch/Quetzal_Academy_V13_0_0_checkpoint.zip) (`3,698,594` bytes) | Completo |
| 3 | Catálogo estructurado de recursos oficiales DCB | [CATALOGO_DCB_V14.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/CATALOGO_DCB_V14.md) y [dcb-repository-v14.js](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/dist/js/engines/dcb-repository-v14.js) | Completo |
| 4 | Inventario de exámenes y series realmente localizados | `1,016` recursos (`617` exámenes, `112` series) + [VERIFICACION_DCB_V14.json](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/VERIFICACION_DCB_V14.json) (`23/23` HTTP live OK) | Completo |
| 5 | Matriz de cobertura académica | [MATRIZ_COBERTURA_V14.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/MATRIZ_COBERTURA_V14.md) | Completo |
| 6 | Inventario de funcionalidades implementadas | Sección 2 de este informe | Completo |
| 7 | Resultados reales de pruebas | Sección 5 (`139/139 PASS`, `errors: 0, warnings: 0`) | Completo |
| 8 | Capturas reales de pantalla | [v14-home-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v14/v14-home-1440-light.png) · [v14-whiteboard-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v14/v14-whiteboard-1440-light.png) | Completo |
| 9 | Documentación de la arquitectura | Sección 3 de este informe | Completo |
| 10 | Instrucciones de ejecución local | Sección 4 de este informe | Completo |
| 11 | Informe comparativo V13 contra V14 | Sección 2 de este informe | Completo |
| 12 | Registro explícito de limitaciones y pendientes | Sección 6 de este informe | Completo |

---

## 2. Comparativa V13.0.0 vs V14.0.0 y nuevas funcionalidades

| Área | V13.0.0 | V14.0.0 |
| :--- | :--- | :--- |
| Conservación obligatoria | 15 carreras, 28 planes verificados, 17 pendientes, 38 materias, 189 lecciones, 1,175 reactivos, 61 series, 9 módulos preuniversitarios, 13 moods Q-01 | **100% preservado** sin pérdida ni simplificación |
| Laboratorios interactivos | 37 totales (`28` lecciones `bespoke-lab`, `161` `mapped-parametric`) | **47 totales** (`+10` nuevos labs V14; **`60` lecciones `bespoke-lab`**, `129` `mapped-parametric`) |
| Centro de Exámenes FI (`#exam-center`) | Inexistente | **7 pestañas / 6 modalidades**: Catálogo DCB (`617` exámenes, `112` series), Aprender (`10` problemas completos en **14 fases**), Resolución acompañada, Examen real cronometrado, Modo recuperación, Series e Importación editable de documentos |
| Tutor académico Q-01 (`#tutor`) | Diálogos básicos integrados | **9 acciones contextuales** con materia, lección, prerrequisitos y errores recurrentes, **badge determinista explícito** y conector opcional a Ollama / proveedor de sesión |
| Pizarra científica (`#whiteboard`) | Inexistente | **8 desarrollos paso a paso**, vistas Simbólica / Numérica / Visual (DCL, gráficas, vectores, circuitos SVG nativos) y validador de equivalencia algebraica |
| Motor de verificación matemática | Evaluador numérico/polinómico básico | Equivalencia algebraica, **unidades SI con análisis dimensional**, vectores, matrices, conjuntos de soluciones y **residuos de EDO** (sin `eval`) |
| Motor adaptativo e inteligencia (`#intelligence`) | Recomendación y racha básica | **7 niveles de dominio basados en evidencia** (sin confundir XP con dominio), mapa de 4 áreas, prerrequisitos pendientes, evolución de 14 días, errores recurrentes y aviso de honestidad |
| Generador dinámico (`#generator`) | Inexistente | **16 familias paramétricas** en **8 dominios** (Álgebra, Cálculo, Álgebra Lineal, EDO, Mecánica, Probabilidad, Termodinámica y Electromagnetismo) con etiqueta original |
| IA opcional gratuita | Inexistente | Arquitectura modular offline-first (`deterministic` por defecto, `ollama` local opcional, `external` solo en memoria de sesión; `progress.js` rechaza persistir `apiKey`) |
| Backend local opcional (`server/api.mjs`) | Endpoints de V12–V13 | `+3` endpoints: `GET /api/content/dcb-catalog`, `GET /api/content/v14-summary`, `GET /api/ai/status` |
| Búsqueda global (`Ctrl+K`) | Indexaba V12–V13 | Incluye los `10` nuevos laboratorios V14 y los `5` nuevos módulos (`#exam-center`, `#generator`, `#whiteboard`, `#intelligence`, `#tutor`) |
| Caché offline (`dist/sw.js`) | `quetzal-v13.0.0` | `quetzal-v14.0.0` con **`118` recursos verificados** en disco (`v14.css` y los 13 nuevos módulos JS V14) |

---

## 3. Arquitectura de módulos V14

```text
dist/
├── v14.css                              (Estilos claro blanco/turquesa + oscuro + responsive 320–1440 px)
├── sw.js                                (Caché quetzal-v14.0.0, 118 activos verificados)
└── js/
    ├── core/
    │   └── ai-provider-v14.js           (Arquitectura modular IA opcional: determinista / Ollama / sesión)
    ├── engines/
    │   ├── math-verifier-v14.js         (Álgebra, SI, vectores, matrices, conjuntos, residuos EDO)
    │   ├── dcb-repository-v14.js        (Índice real de 1,016 recursos DCB con filtros y aviso de derechos)
    │   ├── adaptive-engine-v14.js       (7 niveles de dominio basado en evidencia + dashboard)
    │   ├── parametric-generator-v14.js  (16 familias paramétricas en 8 dominios)
    │   ├── exam-center-v14.js           (10 problemas 14 fases, examen real, recuperación e importación)
    │   ├── whiteboard-v14.js            (8 presets, SVG nativo sin <foreignObject>, validador de paso)
    │   ├── q01-tutor-v14.js             (9 acciones contextuales con badge determinista explícito)
    │   └── visual-lesson-map-v13.js     (Actualizado a 47 labs: 60 bespoke / 129 mapped)
    ├── ui/
    │   ├── labs-v14.js                  (10 nuevos laboratorios científicos dedicados)
    │   ├── exam-center-ui-v14.js        (Vistas #exam-center y #generator)
    │   ├── whiteboard-ui-v14.js         (Vista #whiteboard)
    │   ├── intelligence-dashboard-v14.js (Vista #intelligence)
    │   └── q01-tutor-ui-v14.js          (Vista #tutor)
    ├── product-v9.js                    (Hub rápido .v14-quick-hub en #home + enlaces en práctica/herramientas)
    ├── progress.js                      (Compatible quetzal-academy-v5 + workspace.v14; rechaza apiKey)
    └── app.js                           (Rutas V14, 47 labs, handlers, temporizador examen real, errorLog)
server/
├── index.mjs                            (Servidor estático + API local V14 en 127.0.0.1:4173)
└── api.mjs                              (Endpoints V14: dcb-catalog, v14-summary, ai/status)
```

- **Seguridad y persistencia:** Se conserva íntegramente `localStorage` bajo la clave `quetzal-academy-v5` (`version: 5`). El bloque opcional `workspace.v14` guarda únicamente `transferSolved`, `importedExams`, `errorLog`, `labPredictions`, `aiProvider`, `ollamaUrl` y `ollamaModel`, y **rechaza activamente** cualquier respaldo que contenga la propiedad `apiKey`.

---

## 4. Instrucciones de ejecución local

Requisitos: Node.js `>= 20` (sin dependencias externas ni `npm install`).

```powershell
# Arrancar servidor local completo (frontend + API opcional) en http://127.0.0.1:4173
node server/index.mjs

# Ejecutar validador integral de corpus V14
node scripts/validate_v14_corpus.mjs

# Ejecutar suite completa de pruebas unitarias e integración
node --test tests/*.test.mjs

# Re-verificar muestra de enlaces oficiales DCB en vivo
node scripts/verify_dcb_links_v14.mjs
```

---

## 5. Resultados reales de verificación y pruebas

### A. Validador de corpus (`scripts/validate_v14_corpus.mjs`)
- **Resultado:** `errors: 0`, `warnings: 0` (`version: "14.0.0"`).
- **Conteos verificados:** `15` carreras, `28` planes verificados, `38` cursos, `189` lecciones, `1,175` reactivos, `61` series, `9` módulos preuniversitarios, `13` moods Q-01, `47` laboratorios (`+10` V14), `60` lecciones `bespoke-lab`, `129` `mapped-parametric`, `1,016` recursos DCB (`617` exámenes, `112` series), `10` problemas FI, `16` familias paramétricas (`8` dominios), `8` presets de pizarra, `9` acciones Q-01.

### B. Suite automatizada (`node --test tests/*.test.mjs`)
- **Resultado:** **`139/139 PASS`**, `0` fallos, `0` omitidas (`565.59 ms`).
- **Desglose:** 130 pruebas heredadas de V9–V13 (compatibilidad, Math, offline SW, esquemas, 15 carreras, 38/38 series, labs V12–V13, backend API) + 9 nuevas pruebas integrales en [v14-intelligence.test.mjs](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/tests/v14-intelligence.test.mjs).

### C. QA real en navegador (`http://127.0.0.1:4173`)
- **Primera corrida:** detectó 3 defectos reales:
  1. `\cancel{...}` en la pizarra intentaba cargar `/vendor/input/tex/extensions/enclose.js` (ausente en el bundle offline de MathJax), causando 1 error de consola y fórmulas sin renderizar.
  2. El desglose de `Examen real` mostraba IDs internos (`idea`/`rules`) e índice numérico de opción en lugar de títulos legibles y texto de la opción.
  3. Quedaba un badge residual `QUETZAL V13` en la portada.
- **Segunda corrida (tras correcciones):**
  - **Errores de consola:** **`0`**.
  - **Peticiones fallidas:** **`0 / 50`** (`enclose.js` ya no se solicita).
  - **`mjx-merror`:** **`0`** en todas las vistas (`#home`, `#exam-center`, `#whiteboard`, `#intelligence`, `#generator`, `#tutor`, `#labs`).
  - **`<foreignObject>`:** **`0`** en SVGs de `#whiteboard` y `.v14-lab`.
  - **Overflow horizontal en `#home`:** sin overflow en `320`, `390`, `768` y `1440` px.
  - **Capturas verificadas:** [v14-home-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v14/v14-home-1440-light.png) y [v14-whiteboard-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v14/v14-whiteboard-1440-light.png).

---

## 6. Limitaciones explícitas y pendientes

1. **Derechos e importación de PDF/imágenes:** Quetzal Academy no redistribuye PDFs oficiales ni ejecuta OCR local sobre PDFs escaneados o imágenes binarias. Al importar `.pdf` o imagen, muestra una vista editable vacía con aviso honesto para evitar inventar contenido ilegible; la lectura automática directa opera sobre `.txt`, `.md`, `.tex` y `.csv`.
2. **Enlace institucional no verificado masivamente:** Se verificaron en vivo `23/23` URLs representativas (`docs/VERIFICACION_DCB_V14.json`). Del índice base de `1,016` recursos, `4` permanecen `unverified` y `6` como `external-source-listed`.
3. **Asignaturas con cobertura documental mínima:** 5 materias especializadas (`sistemas-quimicos`, `quimica-ciencias-tierra`, `quimica-inorganica`, `biologia`, `quimica-organica`) cuentan únicamente con su programa oficial enlazado en el catálogo base.
4. **Planes históricos pendientes:** `17` planes históricos antiguos siguen marcados explícitamente en `academicPlans.pending` sin equivalencias inventadas.
5. **Simulaciones dedicadas:** Se avanzó de `28` a `60` lecciones con laboratorio dedicado (`bespoke-lab`); `129` lecciones siguen empleando simulaciones mapeadas compartidas (`mapped-parametric`) candidatas a especialización en futuras versiones.
6. **Revisión docente:** El contenido original de Quetzal Academy, incluidos los 10 problemas tipo examen FI y las 16 familias paramétricas, está verificado algorítmicamente pero **pendiente de revisión docente formal**.
7. **Barra de navegación inferior en subvistas con ancho intermedio:** En la re-verificación de `#whiteboard` / `#exam-center` el viewport efectivo del subagente fue de ancho intermedio (`~1000 px`), por debajo del breakpoint de barra lateral de escritorio de `v11.css`, mostrando el header compacto y la barra inferior sin superposición ni overflow; conviene revisar visualmente si se desea ajustar el breakpoint en futuras iteraciones.
8. **IA externa:** La integración con Ollama (`http://127.0.0.1:11434`) y proveedores OpenAI-style está diseñada e implementada sin claves en disco, pero requiere que el estudiante levante su propio servidor Ollama local; sin él, la aplicación conserva intacto el motor determinista verificado.
