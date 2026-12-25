# Catálogo Estructurado de Recursos Públicos de la DCB (FI-UNAM) — Quetzal Academy V14.0.0

> **Aviso de derechos y transparencia:** Disponibilidad pública no equivale a licencia abierta. Los materiales institucionales se enlazan a su fuente oficial en `https://dcb.ingenieria.unam.mx/` y **no se redistribuyen** dentro de Quetzal Academy. Cuando un estudiante desea trabajar sobre un documento específico, el Centro de Exámenes FI permite importarlo localmente con vista editable sin inventar contenido ilegible.

## 1. Resumen del inventario real indexado

- **Fecha del índice base (`dist/data/dcb-catalog.json`):** `2026-10-22`
- **Total de asignaturas DCB indexadas:** `38`
- **Total de recursos públicos catalogados:** `1,016`
- **Rango de semestres detectados:** `2001-1 — 2027-1` (`45` etiquetas de semestre)
- **Estado de enlaces en el índice base:**
  - `ok`: `1,006`
  - `external-source-listed`: `6`
  - `unverified`: `4`

### Clasificación por tipo documental (motor `dcb-repository-v14.js`)

| Tipo documental | Clave | Cantidad |
| :--- | :--- | ---: |
| Examen final | `exam-final` | 478 |
| Examen parcial | `exam-parcial` | 105 |
| Examen extraordinario | `exam-extraordinario` | 32 |
| Examen colegiado | `exam-colegiado` | 2 |
| **Subtotal exámenes** | — | **617** |
| Series de ejercicios | `series` | 112 |
| Guías, apuntes y libros | `guide-book` | 73 |
| Programas oficiales | `program` | 54 |
| Videos | `video` | 10 |
| Formularios | `formulario` | 2 |
| Material complementario | `other` | 148 |
| **Total general** | — | **1,016** |

> **Nota sobre soluciones oficiales:** No se declaran solucionarios oficiales cuando no constan explícitamente en el recurso fuente. Cada ficha del Centro de Exámenes FI muestra el campo `solutionsStatus` y `verificationStatus` con transparencia.

## 2. Verificación en vivo de enlaces oficiales (`docs/VERIFICACION_DCB_V14.json`)

- **Modo de ejecución:** `live-probe` (script [verify_dcb_links_v14.mjs](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/scripts/verify_dcb_links_v14.mjs))
- **Muestra verificada por HTTP en vivo:** `23` enlaces representativos
- **Alcanzables (`liveReachableCount`):** `23` / `23`
- **No disponibles (`liveUnavailableCount`):** `0`
- **Sin red (`networkUnavailableCount`):** `0`

## 3. Desglose completo por las 38 asignaturas DCB

| ID asignatura | Asignatura | Total | Exámenes | Series | Programas |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `algebra` | Álgebra | 60 | 45 | 6 | 1 |
| `algebra-ga` | Álgebra y Geometría Analítica | 11 | 0 | 3 | 1 |
| `algebra-lineal` | Álgebra Lineal | 60 | 33 | 5 | 1 |
| `calculo-geometria` | Cálculo y Geometría Analítica | 72 | 60 | 7 | 1 |
| `calculo-diferencial-integral` | Cálculo diferencial e integral | 16 | 0 | 4 | 1 |
| `calculo-integral` | Cálculo Integral | 106 | 97 | 6 | 1 |
| `calculo-vectorial` | Cálculo Vectorial | 70 | 59 | 5 | 1 |
| `matematicas-avanzadas` | Matemáticas avanzadas | 22 | 8 | 8 | 1 |
| `analisis-numerico` | Análisis numérico | 31 | 10 | 0 | 1 |
| `ecuaciones-diferenciales` | Ecuaciones diferenciales | 28 | 13 | 1 | 1 |
| `mecanica` | Mecánica | 22 | 16 | 0 | 3 |
| `cinematica-dinamica` | Cinemática y Dinámica | 80 | 53 | 14 | 1 |
| `estatica` | Estática | 97 | 69 | 14 | 1 |
| `dibujo` | Dibujo | 78 | 65 | 0 | 3 |
| `estadistica` | Estadística | 43 | 26 | 11 | 4 |
| `probabilidad` | Probabilidad | 40 | 26 | 11 | 2 |
| `acustica-optica` | Acústica y Óptica | 26 | 0 | 0 | 2 |
| `fisica` | Física | 16 | 0 | 1 | 2 |
| `fisica-experimental` | Física Experimental | 34 | 11 | 1 | 2 |
| `fundamentos-fisica` | Fundamentos de Física | 27 | 11 | 1 | 2 |
| `fundamentos-optica` | Fundamentos de Óptica | 15 | 0 | 0 | 2 |
| `fundamentos-tem` | Fundamentos de Termodinámica y Electromagnetismo | 24 | 9 | 4 | 2 |
| `termodinamica` | Termodinámica | 28 | 9 | 7 | 2 |
| `biofisica` | Biofísica | 2 | 0 | 0 | 1 |
| `modelado-fenomenos-fisicos` | Modelado de Fenómenos Físicos | 17 | 0 | 3 | 3 |
| `electricidad-magnetismo` | Electricidad y Magnetismo | 25 | 10 | 0 | 1 |
| `electromagnetismo-optica` | Electromagnetismo y Óptica | 4 | 0 | 0 | 1 |
| `fisica-cuantica` | Física Cuántica | 2 | 0 | 0 | 1 |
| `fisica-moderna` | Física Moderna | 5 | 0 | 0 | 1 |
| `fisico-quimica` | Fisicoquímica | 2 | 0 | 0 | 1 |
| `fisica-estado-solido` | Física del Estado Sólido | 3 | 0 | 0 | 2 |
| `sistemas-tem` | Sistemas Termodinámicos y Electromagnéticos | 15 | 9 | 4 | 1 |
| `quimica` | Química | 29 | 10 | 9 | 1 |
| `sistemas-quimicos` | Sistemas Químicos en Ingeniería | 1 | 0 | 0 | 1 |
| `quimica-ciencias-tierra` | Química para Ciencias de la Tierra | 1 | 0 | 0 | 1 |
| `quimica-inorganica` | Química Inorgánica | 1 | 0 | 0 | 1 |
| `biologia` | Biología | 1 | 0 | 0 | 1 |
| `quimica-organica` | Química Orgánica | 1 | 0 | 0 | 1 |

## 4. Metadatos expuestos por recurso en la interfaz y API

Cada entrada retornada por `getDcbRepository()` / `filterDcbRepository()` ([dcb-repository-v14.js](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/dist/js/engines/dcb-repository-v14.js)) y por `GET /api/content/dcb-catalog` ([api.mjs](file:///c:/Users/Admin/OneDrive/Documents/ChatGPT/Et/Quetzal_Academy_Antigravity/Quetzal_Academy_V9/server/api.mjs)) incluye:

- `subjectId` y `subjectTitle`
- `title`
- `docType` y `docTypeLabel`
- `yearSemester` (cuando figura en el archivo o ficha oficial)
- `estimatedDifficulty`
- `institution` (`DCB · FI-UNAM`)
- `officialUrl` (enlace directo institucional)
- `verificationStatus` y `httpStatus`
- `solutionsStatus`

## 5. Limitaciones explícitas del catálogo

1. Las 4 entradas marcadas como `unverified` y las 6 `external-source-listed` no han sido revalidadas como PDF directo en esta corrida.
2. No se ha ejecutado descarga masiva ni OCR sobre los `617` exámenes históricos ni las `112` series oficiales para respetar derechos de autor y evitar alucinar ecuaciones o figuras ilegibles.
3. Algunas asignaturas de semestres avanzados o ciencias de la Tierra (`sistemas-quimicos`, `quimica-ciencias-tierra`, `quimica-inorganica`, `biologia`, `quimica-organica`) únicamente tienen publicado su programa oficial en el índice base (`total = 1`).
4. El conteo exacto de problemas dentro de cada PDF histórico externo no se inventa cuando no está parseado automáticamente.
