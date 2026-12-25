# Entrega Técnica · Quetzal Academy V13 (\`13.0.0\`) — Visual Learning Revolution

Transformación integral de **Quetzal Academy V12** hacia una experiencia visual, juvenil, dinámica y pensada para estudiantes que pierden atención fácilmente, tienen lagunas previas o preparan un examen con tiempo limitado. Conserva **todo** el contenido, progreso (`quetzal-academy-v5`), rangos, carreras, planes oficiales y operación offline sin dependencias externas.

## 1. Comparativa verificada V12 → V13

| Indicador | V12 (`12.0.0`) | V13 (`13.0.0`) |
| --- | ---: | ---: |
| Laboratorios interactivos | 29 | **37** (+8 insignia: `riemann`, `limits`, `matrix2d`, `incline`, `dccircuit`, `vsepr`, `montecarlo`, `pvthermo`) |
| Lecciones con simulación interactiva integrada | 19 / 189 | **189 / 189** (`28` dedicadas `bespoke-lab` + `161` `mapped-parametric`) |
| Formato de microlección | 3 bloques | **10 fases visuales progresivas (A–J)** con anatomía interactiva de ecuación |
| Modo Desde Cero | Enlaces previos | **9 módulos preuniversitarios** con SVG, ejemplo paso a paso, **27 retos verificables** y radar de lagunas |
| Modo Examen Mañana | No | **Sí** (`30 min`, `1 h`, `2 h`, `4 h`, `Varios días / 720 min`), diagnóstico por temario, dominio demostrado y aviso honesto |
| Diagnóstico de errores | Texto + ruta | **Diagrama visual SVG del error** + explicación *Por qué no funciona* + enlace directo a base preuniversitaria |
| Mascota Q-01 | 9 estados | **13 estados expresivos** (+`pointing`, `experimenting`, `boss`, `exam`) y componente `q01Coach` |
| Gamificación | Rangos, misiones, heatmap, 12 insignias | **+ Jefes de Unidad integradores** (`state.workspace.bossesDefeated`) y experimentos desbloqueables |
| Inicio (`#home`) | Hero tipo tarjeta | **Launchpad Científico Q-01** con órbita animada (respeta *reduced-motion*) y tira de 4 modos |
| Backend local opcional | `/api/health`, `/api/profiles/*`, `/api/content/summary` | **+ `GET /api/content/visual-audit`** y **`GET/PUT /api/profiles/:id/exam-plan`** |
| Service Worker | `quetzal-v12.0.0` (96 archivos) | **`quetzal-v13.0.0` (104 archivos)** |
| Pruebas automatizadas | 123 / 123 PASS | **130 / 130 PASS** |

## 2. Resultados reales de verificación

- **Ciencias independientes (`scripts/check_science_content.py`):** `PASS: 32 independent numerical science results; original givens and SI conversions.`
- **Validador integral V13 (`scripts/validate_v13_corpus.mjs`):** `errors: 0`, `warnings: 0` (`189` lecciones, `28` `bespoke-lab`, `161` `mapped-parametric`, `38/38` materias con serie guiada, `61` series, `1,175` reactivos verificados, `9` módulos preuniversitarios verificados, `13` estados Q-01, `37` laboratorios, `104` entradas en `dist/sw.js`).
- **Auditoría visual honesta (`scripts/generate_visual_audit_v13.mjs`):** [AUDITORIA_VISUAL_V13.md](AUDITORIA_VISUAL_V13.md) generado con `0` cadenas `undefined`.
- **Suite completa (`node --test tests/*.test.mjs`):** **`130/130 PASS`**, `0` fallos (`578 ms`), incluyendo pruebas HTTP en vivo de `/api/content/visual-audit` y `/api/profiles/:id/exam-plan`, presupuestos exactos de `Examen Mañana`, verificación positiva/negativa de los 27 retos preuniversitarios y regresión anti-`<foreignObject>` en `labs-v13.js`.
- **QA real en navegador (`http://127.0.0.1:4177/`):**
  - Launchpad `#home` (Claro y Oscuro), microlección A–J (`#lesson/accumulation` con slider en vivo en fase **C** y anatomía interactiva en fase **E**), Modo Desde Cero (`#from-zero` con `+10 XP` en *Fracciones y razones*), Modo Examen Mañana (`#exam-tomorrow` con `60 minutos distribuidos` y diagnóstico breve), error visual SVG + *Base: Funciones y dominio*, Jefe de Unidad (`#course/calculo-diferencial-integral/learn`), y los 8 nuevos laboratorios insignia.
  - **Correcciones aplicadas durante QA:**
    1. Se reemplazaron las llamadas `svgMath` con orden de argumentos invertido en `dist/js/ui/labs-v13.js` por el helper nativo `svgLabel` (`<text>`), reduciendo los errores de consola de `10` a **`0`** en los 8 laboratorios (re-verificado en navegador).
    2. Se añadió `style="fill:${fill}"` en `svgLabel` para asegurar que la etiqueta `"A"` dentro del átomo central oscuro de `vsepr` mantenga alto contraste frente a reglas CSS heredadas. *(Pendiente de captura visual posterior tras esta última línea CSS inline.)*
    3. Se actualizó la etiqueta `"QUETZAL ACADEMY V12"` → **`V13`** en el onboarding y se añadió el prefijo **`Por qué no funciona:`** en la tarjeta de error conceptual.
  - **`0` errores de consola** (tras corrección de `svgLabel`), **`0` `<mjx-merror>`**, **`0` `<foreignObject>`** en `labs-v13.js`, y **`0 px` de desborde horizontal** en `1920x1080`, `1366x768`, `1024x768`, `768x1024`, `390x844` (Claro y Oscuro) y `320x700`.

## 3. Capturas verificadas (`screenshots/v13/`)

- Launchpad `#home` Claro (`1440x900`): [home-v13-1440-light.png](../screenshots/v13/home-v13-1440-light.png)
- Launchpad `#home` Oscuro (`1440x900`): [home-v13-1440-dark.png](../screenshots/v13/home-v13-1440-dark.png)
- Microlección visual 10 fases A–J (`1440x900`): [microlesson-aj-1440.png](../screenshots/v13/microlesson-aj-1440.png)
- Modo Desde Cero (`1440x900`): [from-zero-1440.png](../screenshots/v13/from-zero-1440.png)
- Modo Examen Mañana (`1440x900`): [exam-tomorrow-1440.png](../screenshots/v13/exam-tomorrow-1440.png)
- Diagnóstico con error visual SVG (`1440x900`): [visual-error-1440.png](../screenshots/v13/visual-error-1440.png)
- Mapa de expedición + Jefe de Unidad (`1440x900`): [unit-boss-1440.png](../screenshots/v13/unit-boss-1440.png)
- Laboratorios V13 (`matrix2d`, etiquetas limpias): [labs-v13-1440.png](../screenshots/v13/labs-v13-1440.png)
- Circuito DC (`dccircuit`, etiquetas limpias): [dccircuit-1440.png](../screenshots/v13/dccircuit-1440.png)
- Responsivo: [home-v13-1920-light.png](../screenshots/v13/home-v13-1920-light.png), [home-v13-1366-light.png](../screenshots/v13/home-v13-1366-light.png), [home-v13-768-light.png](../screenshots/v13/home-v13-768-light.png), [home-v13-390-light.png](../screenshots/v13/home-v13-390-light.png), [home-v13-320-light.png](../screenshots/v13/home-v13-320-light.png)

## 4. Comandos de ejecución local

```powershell
# Servidor unificado V13 (dist/ + API local /api/*) en http://127.0.0.1:4173
npm start

# Modo estático 100% offline / local-only
npm run serve:static

# Suite de pruebas y validador V13
npm test
node scripts/validate_v13_corpus.mjs
```

## 5. Respaldo y limitación honesta

- **Respaldo V12 conservado:** `scratch/Quetzal_Academy_V12_0_0_checkpoint.zip` (`8,238,950` bytes).
- **Cobertura visual detallada:** de las **189** lecciones, **28** tienen laboratorio dedicado exacto (`bespoke-lab`) y **161** reutilizan el simulador paramétrico más cercano de su disciplina (`mapped-parametric`) acompañado de anatomía propia de su ecuación. Construir simulaciones únicas para las 161 restantes queda documentado como trabajo iterativo futuro en [AUDITORIA_VISUAL_V13.md](AUDITORIA_VISUAL_V13.md).
- **17 cohortes históricas FI-UNAM:** siguen marcadas honestamente como *Fuente pendiente* (los endpoints consultados solo exponen shell JS / fallback SPA sin JSON oficial descargable).
- **Revisión docente y dispositivos físicos:** los ejercicios y guías originales cuentan con verificación matemática automática pero requieren revisión docente independiente; la responsividad `320/390/768 px` se validó por emulación de viewport en navegador de escritorio.
- **Independencia:** proyecto gratuito e independiente de Quetzal AAFI; Quetzal Circuits no fue tocado.
