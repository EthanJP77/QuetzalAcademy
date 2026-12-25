# Entrega de Quetzal Academy V10 (`10.0.1`)

Fecha: 24 de diciembre de 2026. Iniciativa estudiantil independiente de Quetzal AAFI para el estudio de las Ciencias Básicas de la Facultad de Ingeniería, UNAM (sin aval institucional).

## 1. Resumen ejecutivo

Quetzal Academy evoluciona de V9 (`9.0.0`) a **V10 (`10.0.1`)** manteniendo intactos los datos académicos, los IDs, la clave de `localStorage` (`quetzal-academy-v5`), los umbrales de XP, el parser matemático seguro, MathJax local, los 25 emblemas vectoriales y el funcionamiento sin backend ni dependencias externas.

Principales mejoras implementadas:
- **Sistema visual original V10 (`dist/v10.css`)**: tinta azul marino (`#091922`), superficies escalonadas, papel cálido editorial (`#f6f2e8` / `#fbf9f3`), jade luminoso (`#63d6ad` / `#baf0d6`), acentos por área académica (`Matemáticas`, `Ciencias aplicadas`, `Física`, `Química y biología`), botones táctiles con respuesta física sobria, barra lateral fija de escritorio (`≥ 1024 px`) con emblema/XP/racha/meta diaria en vivo, navegación móvil compacta sin recorte y suelo tipográfico legible (`≥ 11 px` en barra inferior, `≥ 12 px` en metadatos).
- **Cimientos arquitectónicos escalables (`schema-v10.js`, `study-engine-v10.js`, `components-v10.js`)**:
  - Esquema documentado para materia, unidad, competencia, lección, actividad, prerrequisito y progreso, más proyección serializable (`createProgressSnapshot`) preparada para sincronización opcional en Fase 2.
  - Motor determinista de recomendación (`recommendNextAction`) basado exclusivamente en el historial real (sin azar ni tutoría IA fingida).
  - Guía contextual breve del Quetzal usando el recurso oficial existente (`./assets/quetzal-mark.png`).
- **Recorrido completo funcional (piloto CDI Tema 2 + extensión segura a las vistas existentes)**:
  - **Inicio**: estados diferenciados (`Inicio`, `En progreso`, `Sesión recuperada`), próxima actividad recomendada, guía contextual del Quetzal, **objetivo diario configurable (`3`, `5` u `8` retos)** con anillo SVG y racha real, tarjeta del piloto de derivadas y accesos rápidos.
  - **Materias**: tarjeta destacada de la expedición piloto **Cálculo Diferencial e Integral · Tema 2: Derivadas** (sin mezclar con Cálculo y Geometría Analítica), selector de los 4 planes cotejados (`Aeroespacial 2021/2023`, `Computación 2023`, `Civil 2023`), semestres `1º–10º`, etiquetas explícitas `Disponible` / `Pendiente`, avance real por materia y acceso libre a las 38 asignaturas y variantes.
  - **Mapa de expedición**: riel visual con hitos para los apartados `2.1–2.4` y las 14 lecciones de derivadas, medidor de dominio, estado real (`Completada`, `En curso`, `Siguiente hito`, `Disponible`) y chips de enlace directo a los problemas equivalentes de la Serie 2.
  - **Lección enfocada**: barra de microprogreso continuo (`La idea → Un ejemplo → Tu turno`), conservación de `Desde cero`, `Normal` y `Al examen`, las 6 ayudas específicas con alto contraste, vuelta a etapas anteriores sin perder estado y panel de conexión a la Serie 2 desde `Tu turno`.
  - **Práctica y series**: acceso destacado a la Serie 2 (12 problemas originales paso a paso, `0 XP` por ver solución completa) y al repaso espaciado real con conteo de reactivos vencidos/fallados.
  - **Resultado idempotente**: resumen real de aciertos, intentos, XP ganados y meta de hoy, barra de rango, bloque dedicado para repasar los retos fallados de la sesión, sugerencia determinista del siguiente paso y **persistencia de la sesión finalizada** para que recargar en `#session` conserve el resumen sin duplicar XP.
  - **Perfil**: conservación de rangos, galería de 25 emblemas, logros reales y respaldo exportar/importar, más sección de **Preferencias de estudio** (objetivo diario `3/5/8` e interruptor persistente `Reducir animaciones`).
- **Corrección de bugs detectados en diagnóstico y QA visual**:
  1. `completePracticeSession()` impide que retos sueltos (`challenge` / `transfer`) marquen como completa toda la lección y garantiza idempotencia (`0 XP` extra al recargar).
  2. Corrección de margen izquierdo residual en `header.topbar` (`styles.css` aplicaba `margin: 0 20px` / `17px` en móvil), eliminando el recorte de `Bronce I` en `320 px` y `390 px`.
  3. Corrección de contraste en botones secundarios/ayudas dentro de `.reading-column` y `.exercise-card` (hoja de papel clara vs secciones oscuras explícitas).
  4. Eliminación de la línea residual `:after` en el enlace activo de `aside.sidebar-v10`, ajuste del subrayado de `Explorar materias`, corrección gramatical `"Repasar este reto"` / `"Repasar estos N retos"` y posicionamiento limpio de `#toast`.
  5. Actualización atómica de versión y caché Service Worker a **`10.0.1`** (`quetzal-v10.0.1`).

## 2. Archivos creados y modificados

**Nuevos:**
- `dist/v10.css` — Sistema visual V10, sidebar de escritorio, componentes responsivos, alto contraste y movimiento reducido.
- `dist/js/schema-v10.js` — Esquema documentado, estilos por área académica, vínculos a Serie 2 y `createProgressSnapshot`.
- `dist/js/study-engine-v10.js` — Objetivo diario, cola de repaso, progreso por lección/materia, motor de recomendación, `completePracticeSession` idempotente y `validateSession`.
- `dist/js/components-v10.js` — `quetzalGuide`, `dailyGoalCard`, `expeditionMap`, `lessonProgressBar` y `sessionResultView`.
- `scripts/serve_local.mjs` — Servidor HTTP estático local en Node sin dependencias.
- `scripts/serve_local.ps1` — Alternativa PowerShell con `System.Net.HttpListener`.
- `tests/v10-experience.test.mjs` — 9 pruebas nuevas de lógica, persistencia, unicidad de XP, recomendaciones, vistas y coherencia de versión.
- `docs/DIAGNOSTICO_V10.md` — Diagnóstico inicial de V9.
- `docs/ENTREGA_V10.md` — Este informe.

**Modificados:**
- `dist/js/progress.js` — Campos opcionales retrocompatibles (`dailyGoal`, `reducedMotion`, `seriesTopic`, `returnTo`) y bono diario respecto a la meta configurada (`3`, `5` u `8`; default `3`).
- `dist/js/product-v9.js`, `dist/js/learning-v9.js`, `dist/js/app.js` — Integración de V10 preservando firmas y funcionalidades V9.
- `dist/index.html`, `dist/rangos.html`, `dist/sw.js`, `package.json` y módulos `dist/js/*.js` — Coherencia de versión `10.0.1` y precarga PWA completa.
- `tests/offline-v9.test.mjs` — Actualizado para validar `quetzal-v10.0.1` y limpieza de cachés V8/V9.

## 3. Comandos de arranque y pruebas locales

**Arrancar servidor HTTP local (recomendado con Node 20+):**
```powershell
node scripts/serve_local.mjs
```
Abre `http://127.0.0.1:4173` (no uses `file://`).

**Alternativa en Windows PowerShell sin Node ni Python:**
```powershell
powershell -ExecutionPolicy Bypass -File scripts/serve_local.ps1
```

**Ejecutar suite de pruebas automatizadas:**
```powershell
node --test tests/*.test.mjs
```
*(En este entorno, donde Node no estaba en `PATH`, se descargó temporalmente Node.js LTS `v22.14.0` portátil en el directorio scratch de la sesión sin alterar el sistema operativo.)*

## 4. Resultados de pruebas automatizadas

Comando ejecutado: `node --test tests/*.test.mjs` (Node `v22.14.0`).

- **Línea base V9**: **99/99 aprobadas, 0 fallidas** (321 ms).
- **Suite final V10 (`10.0.1`)**: **108/108 aprobadas, 0 fallidas** (336 ms).
  - Se conservan las **99 pruebas originales** (cálculo seguro, equivalencia polinómica, integridad de 83 lecciones y 339 reactivos, 25 emblemas, 4 mapas curriculares, 14 guías, 12 problemas de serie, 25 laboratorios, variantes de repaso, MathJax/TeX y PWA).
  - **9 pruebas nuevas V10** en `tests/v10-experience.test.mjs`: esquema documentado y separación CDI/CyGA, snapshot serializable, objetivo diario configurable (`3/5/8`), migración de respaldos V8/V9 y rechazo de corruptos, `validateSession`, unicidad e idempotencia de XP (incluyendo `challenge`/`transfer`), motor determinista de recomendaciones, render limpio de componentes/vistas sin `undefined`/`NaN`, y coherencia de versión `10.0.1` sin residuales `?v=9.0.0`.
  - `tests/offline-v9.test.mjs` verifica instalación atómica de `quetzal-v10.0.1`, precarga de `v10.css`, `schema-v10.js`, `study-engine-v10.js`, `components-v10.js`, Manrope y MathJax, servicio offline y eliminación de cachés V8/V9 sin tocar cachés ajenas.

## 5. Validación en navegador y evidencia visual

Se ejecutaron tres pasadas reales en el navegador sobre `http://127.0.0.1:4173`:

1. **Recorrido piloto extremo a extremo (`1440×900`)**:
   - Usuario nuevo (`Inicio`, `0 XP`, `0/3`) → cambio de objetivo diario a `5 retos` → `Materias` → selección de `Ingeniería Aeroespacial · Plan 2023` (semestres `1º–10º`, `Disponible`/`Pendiente`) → expedición `CDI Tema 2` (`2.1–2.4`, 14 lecciones).
   - Lección `#lesson/idea`: cambio `Desde cero` / `Normal` / `Al examen`, comprobación conceptual, ayuda `No entendí`, `Un ejemplo`, `Tu turno`.
   - Práctica: respuesta incorrecta con feedback explicativo → pista → respuesta correcta (`+8 XP`) → `idea-2` bloques (`+20 XP`) → `idea-3` expresión (`+20 XP`) → resultado final (`3/3 aciertos`, `4 intentos`, `+68 XP` incluyendo bono de lección `+20`, `3/5` meta de hoy).
   - **Recarga en pantalla de resultado (`#session`)**: conservó el resumen exacto y total **`68 XP` (0 XP duplicado)**.
   - Retorno a `Inicio` y recarga: persistieron meta `5`, plan `aeroespacial-2023`, `1/14 lecciones` y recomendación `Las reglas que conectan todo`.
2. **Serie → Calculadora → Retorno y preferencias**:
   - `#series/shadowwalk` → `Ver solución completa` (`SIN XP`, XP se mantuvo en `68`) → cambio a `Resolver conmigo` → observación → Paso 1 → clic en `Calculadora` (`2+3*4 = 14`) → clic en `Volver a mi serie en curso` recuperó paso y modalidad.
   - Acceso confirmado a `Inicio`, `Materias`, `Practicar`, `Herramientas` (`Formulario`, `Calculadora`, `Laboratorio`, `Biblioteca`), `Perfil` y materia no piloto `#course/algebra-lineal/learn`.
   - Preferencia `Reducir animaciones` alternó `html[data-motion="reduce"]` y persistió tras recargar.
   - Modal `Acerca de Quetzal Academy` mostró **`Versión 10.0.1`** y se cerró con **`Escape`**.
3. **Verificación responsive y MathJax**:
   - `0` errores `mjx-merror` / `[data-mjx-error]` en todas las rutas inspeccionadas.
   - Tras corregir `header.topbar` en `v10.css` y actualizar a `10.0.1`:
     - **`390×844`**: `.topbar` mide `left: 0, right: 390, width: 390`; `Bronce I` completamente visible sin recorte (`right: 374`).
     - **`320×700`**: `.topbar` mide `left: 0, right: 320, width: 320`; `Bronce I` completamente visible sin recorte (`right: 304`); sin desplazamiento horizontal.
     - **`768×1024` y `1440×900`**: `0 px` de overflow horizontal; sidebar de escritorio limpia sin línea residual en el botón activo.

**Capturas reales guardadas en `screenshots/`:**
- **Antes (V9, `390×844`, `#lesson/idea`)**: [v9-antes-leccion-390.png](../screenshots/v9-antes-leccion-390.png)
- **Después (V10, `1440×900`, `#home` con progreso real y sidebar)**: [v10-despues-inicio-1440.png](../screenshots/v10-despues-inicio-1440.png)
- **Después (V10.0.1, `390×844`, `#lesson/idea` con topbar sin recorte y ayudas de alto contraste)**: [v10-despues-leccion-ayuda-390.png](../screenshots/v10-despues-leccion-ayuda-390.png)

*(Se conservaron intactas las capturas históricas V8/V9 preexistentes en `screenshots/` y `docs/capturas-v9/`.)*

## 6. Limitaciones actuales (declaradas con honestidad)

- **Python no disponible en este entorno**: no se ejecutó `scripts/check_science_content.py` ni `scripts/index_plans_v9.py` (aunque los datos fuente no fueron modificados y las pruebas Node validan integridad matemática y curricular).
- **Sin acceso a `localStorage` ni `getComputedStyle` directo desde `webview_browser`**: la persistencia y recarga idempotente se verificaron por UI/DOM tras `reload()`; los colores finales se confirmaron visualmente y en el CSS activo `v10.css?v=10.0.1`.
- **Android físico no probado**: la instalación nativa PWA, el teclado del sistema operativo y el comportamiento offline real en dispositivo móvil requieren validación física en Android.
- **Accesibilidad**: se cuidaron contraste, foco visible, roles ARIA, navegación por teclado (`Escape`/tabulación en modales) y movimiento reducido manual y del sistema, pero no se realizó una auditoría WCAG certificada ni pruebas con lector de pantalla (TalkBack/NVDA).
- **Cobertura pedagógica**: las 14 lecciones de derivadas y los 12 problemas de la Serie 2 constituyen el recorrido piloto completo; los **69 fundamentos restantes** conservan su estructura V8 y las series guiadas de otras asignaturas siguen pendientes. No existe revisión docente independiente ni evaluación con estudiantes.
- **Sin backend**: el progreso vive exclusivamente en el navegador local (`quetzal-academy-v5`); exportar respaldos sigue siendo esencial.

## 7. Propuesta para Fase 2

1. **Cobertura curricular ampliada**: llevar progresivamente los 69 fundamentos restantes (priorizando Álgebra, Cálculo y Geometría Analítica y Estática) al nivel de las 14 guías paso a paso y añadir series guiadas de otras materias DCB.
2. **Diagnóstico adaptativo por competencia**: aprovechar `schema-v10.js` y `study-engine-v10.js` para sugerir rutas de nivelación según errores recurrentes por subhabilidad.
3. **Mascota propia Q-01**: integrar arte original aprobado cuando esté disponible, sin alterar el logotipo oficial de cabecera ni imitar marcas externas.
4. **Sincronización opcional**: conectar `createProgressSnapshot()` con cuentas/almacenamiento opcional (por ejemplo, respaldo cifrado en la nube) preservando siempre el modo local gratuito sin registro.
5. **Revisión académica y accesibilidad integral**: validación docente de reactivos, pruebas con estudiantes en Android físico y auditoría WCAG con lectores de pantalla.
