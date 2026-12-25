# Entrega Técnica · Quetzal Academy V12 (`12.0.0`)

Transformación integral de **Quetzal Academy** a la versión **12.0.0**: diseño claro blanco/turquesa refinado (con oscuro grafito/turquesa opcional), mascota robótica aviar original **Q-01**, cobertura de **38/38 asignaturas DCB con series guiadas paso a paso**, grafo interactivo de dependencias académicas, diagnóstico de errores conceptuales con rutas de recuperación, búsqueda global (`Ctrl+K`), gamificación con valor académico, **29 laboratorios interactivos**, arquitectura modular (`core/`, `engines/`, `ui/`) y backend local opcional sin dependencias.

## 1. Comparativa verificada V11 → V12

| Indicador | V11 (`11.0.0`) | V12 (`12.0.0`) |
| --- | ---: | ---: |
| Carreras FI-UNAM | 15 | **15** |
| Planes oficiales verificados | 28 | **28** |
| Cohortes históricas pendientes (no inventadas) | 17 | **17** (auditadas empíricamente) |
| Asignaturas DCB catalogadas | 38 | **38** |
| Asignaturas DCB con serie guiada | 16 (42 %) | **38 (100 %)** |
| Lecciones | 189 | **189** |
| Guías docentes completas (6 diálogos) | 189 | **189** |
| Series guiadas paso a paso | 39 | **61** (+22 nuevas, 366 pasos) |
| Reactivos verificados | 1,021 | **1,175** |
| Laboratorios interactivos | 25 | **29** (+4: vectores 3D, EDO 2º orden, pH, normal) |
| Mascota Q-01 expresiva | No | **Sí** (9 estados SVG originales, *reduced-motion*) |
| Grafo de dependencias académicas | No | **Sí** (seriación oficial vs didáctica) |
| Búsqueda global (`Ctrl+K`) | No | **Sí** (sin acentos sobre todo el corpus) |
| Diagnóstico de errores conceptuales | No | **Sí** (signo, escala, factor 2, dominio, sintaxis, distractor) |
| Gamificación extendida | Rangos + meta diaria | **25 rangos + racha flexible/escudo + misiones + heatmap 84 días + 12 insignias** |
| Backend local opcional | No | **Sí** (`server/index.mjs`, REST `/api/*`, 0 dependencias) |
| Pruebas automatizadas | 116 / 116 PASS | **123 / 123 PASS** |
| Recursos en Service Worker | `quetzal-v11.0.0` | **`quetzal-v12.0.0` (96 archivos)** |

## 2. Resultados reales de verificación

- **Verificación independiente de ciencias (`scripts/check_science_content.py`):** `PASS: 32 independent numerical science results; original givens and SI conversions.`
- **Validador de corpus y arquitectura (`scripts/validate_v12_corpus.mjs`):** `errors: 0`, `warnings: 0` (`189` lecciones, `38/38` materias con serie, `61` series, `1,175` reactivos únicos con `verify()` positivo y negativo, `0` fugas TeX en series V12, `0` ciclos en prerrequisitos, `9` estados Q-01, `4` laboratorios V12 finitos, `96` entradas en `dist/sw.js`, `0` versiones antiguas residuales `?v=9.0.0|10.0.1|11.0.0`).
- **Suite de pruebas (`node --test tests/*.test.mjs`):** **`123/123 PASS`**, `0` fallos (`445.7 ms`), incluyendo pruebas HTTP en vivo del backend local opcional (CRUD de perfiles, persistencia atómica, `stats`, validación `400`, exportación/importación de respaldo y bloqueo *path traversal*).
- **Generador de cobertura (`scripts/generate_coverage_v12.mjs`):** [COBERTURA_CURRICULAR_V12.md](COBERTURA_CURRICULAR_V12.md) generado con `0` cadenas `undefined`.
- **QA real en navegador (`http://127.0.0.1:4176/`):**
  - Flujo E2E completo verificado: Onboarding con Q-01 → Ingeniería en Computación (Plan 2026, 9 sem., 1º sem.) → Diagnóstico rápido → error deliberado (**Q-01 `error` + tarjeta `DIAGNÓSTICO CONCEPTUAL` + rutas de recuperación**) → respuesta correcta (`+8 XP`, **Q-01 `correct`**) → `#home` Claro y Oscuro → Búsqueda global `Ctrl+K` (`Fourier`, `pH`) → Grafo de seriación (`Cálculo Diferencial e Integral`) → 4 laboratorios nuevos (`vectors3d`, `odephase`, `phtitration`, `normaldist` con movimiento de controles en vivo) → `#profile` (racha flexible + escudo, misiones, heatmap 84 días, dominio cognitivo, 12 insignias y sincronización exitosa con `"Servidor local conectado"`).
  - **`0` errores de consola**, **`0` elementos `<mjx-merror>`**, **`0 px` de desborde horizontal** en `1920x1080`, `1366x768`, `1024x768`, `768x1024`, `390x844` (Claro y Oscuro) y `320x700`.
  - **Pulido visual aplicado y re-verificado:** se eliminó el subrayado de `.brand` en móvil (`390x844`), se amplió el espaciado entre `"Meta:"` y `"3 retos"` en `OBJETIVO DIARIO` (`14 px` libres en `1920x1080`), y se compactó `#toast` en pantallas `<= 600 px`.

## 3. Capturas verificadas (`screenshots/v12/`)

- Onboarding Q-01 (`1440x900`): [onboarding-q01.png](../screenshots/v12/onboarding-q01.png)
- Diagnóstico conceptual y recuperación (`1440x900`): [misconception-recovery-1440.png](../screenshots/v12/misconception-recovery-1440.png)
- Inicio Claro (`1440x900`): [home-1440-light.png](../screenshots/v12/home-1440-light.png)
- Inicio Oscuro (`1440x900`): [home-1440-dark.png](../screenshots/v12/home-1440-dark.png)
- Búsqueda global `Ctrl+K` (`1440x900`): [search-ctrlk-1440.png](../screenshots/v12/search-ctrlk-1440.png)
- Grafo de seriación (`1440x900`): [dag-graph-1440.png](../screenshots/v12/dag-graph-1440.png)
- Laboratorios V12 (`1440x900`): [labs-v12-1440.png](../screenshots/v12/labs-v12-1440.png)
- Perfil, insignias y servidor local (`1440x900`): [profile-hub-1440.png](../screenshots/v12/profile-hub-1440.png)
- Pantallas responsivas: [home-1920-light.png](../screenshots/v12/home-1920-light.png), [home-1366-light.png](../screenshots/v12/home-1366-light.png), [home-768-light.png](../screenshots/v12/home-768-light.png), [home-390-light.png](../screenshots/v12/home-390-light.png), [home-390-dark.png](../screenshots/v12/home-390-dark.png), [home-320-light.png](../screenshots/v12/home-320-light.png)

## 4. Comandos de ejecución local

Requiere únicamente Node.js (sin `npm install` ni dependencias externas):

```powershell
# Servidor unificado V12 (estáticos dist/ + API local opcional /api/*)
npm start
# → http://127.0.0.1:4173

# Solo servidor estático (modo 100% local-only / offline)
npm run serve:static

# Validar corpus V12 y ejecutar suite completa de pruebas
npm run validate
npm test
```

## 5. Documentación relacionada

- Auditoría previa y respaldo V11: [AUDITORIA_V11_V12.md](AUDITORIA_V11_V12.md)
- Decisiones de arquitectura y API REST: [DECISIONES_ARQUITECTURA_V12.md](DECISIONES_ARQUITECTURA_V12.md)
- Sistema de diseño y Q-01: [DESIGN_SYSTEM_V12.md](DESIGN_SYSTEM_V12.md)
- Cobertura curricular y auditoría de cohortes: [COBERTURA_CURRICULAR_V12.md](COBERTURA_CURRICULAR_V12.md)

## 6. Limitaciones honestas

1. **17 cohortes históricas pendientes:** tras la auditoría empírica (`scripts/fetch_historical_v12.mjs`), las rutas consultadas de `escolar.ingenieria.unam.mx/mapas/detalle/...` devolvieron solo un *shell* JS (`14,775` bytes) y `mapas.ingenieria.unam.mx/assets/json/carrera/2016/{124,125,117,135,137}.json` y `2020/137.json` devolvieron HTML *fallback* SPA (`24,123` bytes). Se mantienen honestamente como **Fuente pendiente** sin inventar claves, créditos ni prerrequisitos.
2. **Revisión docente pendiente:** todos los reactivos, series guiadas y guías docentes originales cuentan con verificación matemática automática, pero requieren revisión independiente por profesorado antes de emplearse en evaluación acreditable.
3. **Pruebas móviles emuladas:** la verificación en `320 px`, `390 px` y `768 px` se ejecutó mediante redimensionamiento del navegador de escritorio; falta validar interacción táctil real y lectores de pantalla en teléfonos físicos (iOS/Android).
4. **Serie heredada V9:** la pregunta heredada `kiteflight` en `dist/js/series-data.js` (preservada sin modificar archivos originales V9) contiene `L/x` en texto plano fuera de `\(...\)`; las 22 series nuevas V12 pasaron el chequeo estricto de fugas TeX con `0` hallazgos.
5. **Independencia institucional:** proyecto gratuito e independiente de Quetzal AAFI; no reproduce PDFs oficiales ni declara aval de la UNAM.
