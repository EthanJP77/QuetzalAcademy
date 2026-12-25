# Informe Técnico de Entrega · Quetzal Academy V11 (`11.0.0`)

Fecha: **2026-12-24**. Iniciativa educativa gratuita e independiente de **Quetzal AAFI** para estudiar Ciencias Básicas de la **FI-UNAM**, sin backend, sin dependencias de ejecución nuevas, sin analítica y con soporte offline PWA (`quetzal-v11.0.0`).

## 1. Métricas reales (V10 → V11)

| Indicador | V10 (`10.0.1`) | V11 (`11.0.0`) | Cambio |
| --- | ---: | ---: | --- |
| Licenciaturas FI-UNAM con ruta oficial | 4 | **15 / 15** | Cobertura completa de oferta |
| Planes curriculares verificados | 4 | **28** (4 V9 + 15 Plan 2026 + 9 Plan 2016) | **7×** |
| Cohortes PDF listadas como *Fuente pendiente* | — | **17** | Enlazadas a fuente oficial |
| Asignaturas / variantes DCB | 38 | **38** | Preservadas 100% |
| Referencias DCB preservadas | 1,016 | **1,016** | Preservadas 100% |
| Microlecciones interactivas | 83 | **189** | **+106 lecciones (2.28×)** |
| Guías completas (3 niveles + 6 ayudas distintas) | 14 | **189 / 189 (100%)** | **13.5×** |
| Series guiadas paso a paso (4 modalidades) | 12 | **39** (en **16** materias) | **3.25×** |
| Reactivos totales verificables | 339 | **1,021** | **3.01×** |
| Competencias de repaso parametrizadas | 6 | **18** (4 áreas) | **3×** |
| Laboratorios interactivos | 25 | **25** | Preservados 100% |
| Rangos y emblemas vectoriales propios | 25 | **25** | Preservados 100% |
| Pruebas automatizadas (`node --test`) | 108/108 | **116/116** | `0` fallos |

## 2. Principales cambios implementados

1. **Rediseño integral claro/oscuro (`dist/v11.css`, `dist/index.html`, `dist/rangos.html`, `dist/manifest.webmanifest`)**
   - Nuevo sistema claro blanco/niebla (`#FFFFFF` / `#F6FAFB`) + turquesa Quetzal accesible (`#007A76` / `#16BDB3`) por defecto, con modo oscuro de grafito (`#0D1720`) y opción `Sistema` persistida sin destello al recargar.
   - Tipografía local Manrope, controles táctiles, chips por área, navegación lateral en escritorio (`>= 1024px`) y barra superior compacta + bottom-nav en móvil.
   - Correcciones post-QA en `dist/v11.css`: `box-sizing: border-box`, `.skip` accesible oculto hasta foco, tamaños estrictos de `.icon`/`.badge`, curvas `.math-graph .curve` con `fill: none`, espaciado de `.reading-pagination` y `.viz-stats`, y compactación responsiva para `320`, `390` y `768` px.
   - `dist/js/math.js`: multiplicación entre literales numéricos formateada como `\cdot` (`2+3*4` → `2+3\cdot 4`) manteniendo `2\,x`.
2. **Investigación curricular oficial FI-UNAM (15/15 carreras)**
   - Datos estructurados en `dist/data/plans-v11.json`, `dist/js/plans-data.js` y rutas contextuales en `dist/js/career-routes-v11.js`.
   - Documentación de fuentes en [FUENTES_CURRICULARES_V11.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/FUENTES_CURRICULARES_V11.md) y cobertura generada automáticamente en [COBERTURA_CURRICULAR_V11.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/COBERTURA_CURRICULAR_V11.md).
   - Comparador de planes (`comparePlans`) basado estrictamente en clave exacta o nombre normalizado exacto (sin equivalencias inventadas ni confusión entre *Cálculo Diferencial e Integral* y *Cálculo y Geometría Analítica*).
   - Respeta semestres reales oficiales (`9` semestres en Computación, Telecomunicaciones y Geomática 2026 vs `10` en 2023/2016) y créditos UNAM (`2 × HT + HP`).
3. **Expansión pedagógica y motor de estudio**
   - 106 nuevas microlecciones en `scripts/v11_batches/{matematicas,aplicadas,fisica,quimica}.mjs`, ensambladas en `dist/js/v11-content-data.js` y `dist/js/teaching-v11.js`.
   - 27 nuevas series guiadas en `dist/js/series-v11.js` con filtros por **Materia** y **Tema** en `#series`.
   - 18 competencias de repaso con variantes parametrizadas en `dist/js/review-v11.js`.
   - Onboarding editable y saltable, **diagnóstico conceptual** por materia (`buildDiagnosticPool` + `recordDiagnosticResult`), recomendaciones explicadas (`whyRecommended`), transferencia a ingeniería y rúbrica de autoevaluación (sin XP) en lecciones.
   - Compatibilidad total de `localStorage` (`quetzal-academy-v5`, `schemaVersion: 5`) y respaldos V8/V9/V10.
   - `dist/sw.js`: caché offline `quetzal-v11.0.0` (85 archivos verificados) con estrategia *network-first* en `127.0.0.1` / `localhost` para evitar caché obsoleto durante pruebas locales.

## 3. Verificaciones ejecutadas y resultados reales

- **Validador de corpus (`scripts/validate_v11_corpus.mjs`)**:
  - `lessons: 189`, `series: 39`, `seriesSubjects: 16`, `questions: 1021`, `guides: 189`, `reviewVariants: 18`, `careers: 15`, `plans: 28`, `pendingPlans: 17`, **`warnings: 0`, `errors: 0`**.
- **Verificación numérica de ciencias (`scripts/check_science_content.py`)**:
  - **`PASS: 32 independent numerical science results; original givens and SI conversions.`**
- **Suite automatizada (`node --test tests/*.test.mjs`)**:
  - **`116 / 116 PASS` (`0` fallos, `0` omitidos)**.
  - Incluye `tests/v11-platform.test.mjs` (detectó y permitió corregir un bug real en `product-v9.js` cuando `p.notes` en JSON oficiales 2026 es objeto y no arreglo).
- **Verificación en navegador real (`http://127.0.0.1:4175`)**:
  - **0 errores de consola**, **0 `mjx-merror`** en todo el recorrido.
  - Onboarding (Computación 2026 → 9 semestres), `#home` (Claro y Oscuro desde sidebar), `#subjects` (5 carreras probadas + Comparador + Catálogo DCB 38 materias), `#course/algebra-lineal/learn`, `#lesson/determinants` (3 niveles + 6 ayudas + rúbrica), `#series/eigenpair`, `#practice` / `#session` (diagnóstico), `#calc` (`2+3*4` → vista previa `2 + 3 ⋅ 4`, resultado `14`), `#labs` (parábola turquesa con `fill: none`), `#formulas`, `#library` y `rangos.html` (herencia de tema claro).
  - **Desbordamiento horizontal `0px`** verificado en `1440×900`, `1024×768`, `768×1024`, `390×844` y `320×700` en `#home`, `#subjects` y `#lesson/determinants`.
  - Nota: se aplicaron dos ajustes menores de espaciado post-captura en `dist/v11.css` (`.viz-stats` y `.reading-pagination`).

## 4. Capturas verificadas (`screenshots/v11/`)

- Escritorio Claro (`1440×900`): [home-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/home-1440-light.png)
- Escritorio Oscuro (`1440×900`): [home-1440-dark.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/home-1440-dark.png)
- Mi carrera y plan (`1440×900`): [subjects-plan-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/subjects-plan-1440-light.png)
- Comparador de planes (`1440×900`): [compare-plans-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/compare-plans-1440-light.png)
- Expedición de materia (`1440×900`): [course-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/course-1440-light.png)
- Lección enfocada (`1440×900`): [lesson-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/lesson-1440-light.png)
- Serie no-CDI (`1440×900`): [series-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/series-1440-light.png)
- Calculadora (`1440×900`): [calc-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/calc-1440-light.png)
- Laboratorio (`1440×900`): [labs-1440-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/labs-1440-light.png)
- Galería de rangos (`1440×900`): [rangos-1440.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/rangos-1440.png)
- Tablet (`768×1024`): [home-768-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/home-768-light.png)
- Móvil (`390×844`): [home-390-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/home-390-light.png)
- Móvil estrecho (`320×700`): [home-320-light.png](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/screenshots/v11/home-320-light.png)

## 5. Comandos reproducibles (ejecución local)

```powershell
# Servir localmente (sin abrir por file://)
node scripts/serve_local.mjs
# (Si el puerto 4173 está ocupado: $env:PORT='4174'; node scripts/serve_local.mjs)

# Validación de corpus, ciencias y suite completa
node scripts/validate_v11_corpus.mjs
python -X utf8 scripts/check_science_content.py
node --test tests/*.test.mjs

# Regenerar cobertura documental desde dist/
node scripts/generate_coverage_v11.mjs
```

## 6. Limitaciones honestas y próximos lotes

- **17 cohortes históricas pendientes** (principalmente PDFs 2023 y algunos 2016/2020) permanecen enlazadas como *Fuente pendiente* hasta su transcripción y cotejo visual.
- **Revisión docente independiente**: las 189 lecciones, 39 series y 1,021 reactivos están verificados algorítmicamente (`verify()` y pruebas automatizadas), pero no sustituyen ni afirman revisión por profesores de la FI-UNAM ni aval institucional.
- **Cobertura de series guiadas**: actualmente 16 de las 38 asignaturas cuentan con series interactivas paso a paso; el siguiente lote puede priorizar Ecuaciones Diferenciales avanzadas, Química Orgánica, Geofísica y Biofísica.
- **Pruebas en hardware real**: no se ejecutó QA en dispositivos físicos Android/iOS ni en lector de pantalla real.
- **Documentación relacionada**: [DESIGN_SYSTEM_V11.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/DESIGN_SYSTEM_V11.md) · [FUENTES_CURRICULARES_V11.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/FUENTES_CURRICULARES_V11.md) · [COBERTURA_CURRICULAR_V11.md](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/docs/COBERTURA_CURRICULAR_V11.md).
