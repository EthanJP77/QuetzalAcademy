# Auditoría Integral V11 → Plan de Excelencia V12 (`12.0.0`)

Fecha: **2026-12-24** · Respaldo previo verificado: `Quetzal_Academy_V11_0_0_checkpoint.zip` (en directorio de trabajo aislado, sin alterar `Quetzal_Academy_V10_0_1_checkpoint.zip`).

## 1. Diagnóstico de la base V11 (`11.0.0`)

| Dimensión | Estado real en V11 | Deficiencia detectada | Acción V12 |
| --- | --- | --- | --- |
| **Arquitectura frontend** | `dist/js/app.js` (~1,800 líneas) concentra estado, ruteo, modales, calculadora, teclado, series, eventos y sincronización | Alto acoplamiento; dificulta pruebas aisladas de dominio y evolución | Refactorizar en capas modulares: `core/` (`error-boundary.js`, `sync-client.js`), `engines/` (`curriculum-graph.js`, `misconception-engine.js`, `gamification-engine.js`, `search-engine.js`) y `ui/` (`mascot-q01.js`, `labs-v12.js`) |
| **Backend local / sync** | Solo almacenamiento en `localStorage` del navegador | Sin opción multiperfil local, API de estadísticas ni sincronización controlada | Backend local opcional **Node.js sin dependencias** (`server/index.mjs`, `server/api.mjs`, `server/storage.mjs`) conservando modo offline 100% funcional sin registro obligatorio |
| **Cobertura de series guiadas** | 39 series en 16 de 38 asignaturas DCB | **22 asignaturas** sin ninguna serie interactiva paso a paso | Añadir **22 series originales** (+154 reactivos verificados) para cubrir **38 / 38 asignaturas DCB (100%)** |
| **Cohortes curriculares** | 15/15 carreras, 28 planes verificados, 17 cohortes pendientes | Sin visualización de grafo de seriación ni verificación de los 5 enlaces `escolar.ingenieria.unam.mx` | Inspeccionar fuentes históricas alcanzables (sin inventar datos) e implementar **Grafo de Dependencias Académicas** interactivo (`curriculum-graph.js`) separando seriación oficial vs sugerida |
| **Mascota y personalidad** | Uso estático de `./assets/quetzal-mark.png` | Sin expresiones dinámicas asociadas a estados de aprendizaje | Diseñar mascota robótica aviar original **Q-01** (`dist/js/ui/mascot-q01.js`) con **9 estados expresivos y microanimaciones** (respetando movimiento reducido) |
| **Motor pedagógico** | 189 lecciones con 3 niveles y 6 ayudas, diagnóstico breve | No clasifica demanda cognitiva ni diagnostica el error cometido para generar ruta de recuperación | Implementar `misconception-engine.js` con niveles cognitivos (*Recordar / Comprender / Aplicar*), diagnóstico automático de errores y rutas de recuperación de 1–3 pasos |
| **Laboratorios científicos** | 25 visualizaciones (algunas V9 con lienzo `#efefe4`) | Faltan simulaciones 3D de vectores, oscilador amortiguado ODE, curva de titulación ácido-base y distribución normal interactiva | Unificar estética de lienzo en V12 y añadir **4 nuevos laboratorios científicos verificados** (**29 laboratorios totales**) |
| **Gamificación** | 25 rangos, XP, meta diaria y racha rígida | Faltan misiones diarias/semanales, escudo de racha flexible, insignias por competencia y calendario de actividad | Implementar `gamification-engine.js`: misiones con valor académico real, racha flexible con escudo ganado cada 5 días, 12 insignias de competencia y mapa de calor de 84 días |
| **UX / Navegación** | Búsqueda solo por pestaña (materias/fórmulas/biblioteca) | Sin búsqueda global instantánea ni onboarding guiado en pasos | Implementar **Paleta de Comandos / Búsqueda Global** (`Ctrl+K` o `/`), onboarding interactivo de 3 pasos con Q-01 y manejo centralizado de errores (`error-boundary.js`) |
| **QA y accesibilidad** | 116 pruebas unitarias, 5 viewports (`320–1440px`) | Faltan pruebas en `1366px` y `1920px`, pruebas HTTP reales del backend y E2E completo | Ejecutar QA visual en **6 viewports (`320, 390, 768, 1024, 1366, 1920px`)** en Claro y Oscuro + pruebas unitarias, de integración y backend en vivo |

## 2. Conservación obligatoria

Se preservan íntegramente:
- 83 contenidos originales, 339 reactivos heredados y todos los IDs estables.
- Archivos base `dist/data/learning-science.json`, `dist/data/learning-math.json`, `dist/data/teaching-v9.json`, `dist/data/series-v9.json`, `dist/js/teaching-data.js`, `dist/js/series-data.js`.
- Clave `localStorage` `quetzal-academy-v5` (`schemaVersion: 5`) y compatibilidad de respaldos V8/V9/V10/V11.
- 25 rangos/emblemas vectoriales propios, umbrales de XP (`120i + 8i²`), calculadora segura, notas y retorno contextual.
- Independencia institucional (sin aval UNAM ni redistribución de PDFs protegidos) y respeto absoluto a otros proyectos del usuario.

## 3. Indicadores medibles de calidad objetivo (V12)

1. **Cobertura de series DCB**: `38 / 38` asignaturas (`61` series guiadas, `>= 1,175` reactivos verificados).
2. **Laboratorios científicos**: `29` simulaciones verificadas (`0` `NaN`/`Infinity`, lienzo consistente en claro/oscuro).
3. **Mascota Q-01**: `9` expresiones vectoriales originales, respetando `prefers-reduced-motion` y `data-motion="reduce"`.
4. **Integridad de corpus y ciencias**: `0` errores y `0` advertencias en `validate_v12_corpus.mjs`; `32/32` PASS en `check_science_content.py`.
5. **Pruebas automatizadas**: `100%` PASS en unitarias + integración + API HTTP del backend opcional.
6. **QA visual en navegador real**: `0` errores de consola, `0` `mjx-merror` y `0px` de desbordamiento horizontal en **`320, 390, 768, 1024, 1366 y 1920 px`** (Light y Dark).
