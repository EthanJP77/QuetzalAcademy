# Cobertura Curricular y Académica · Quetzal Academy V12

Generado automáticamente desde `dist/` mediante `scripts/generate_coverage_v12.mjs`.

## 1. Resumen comparativo V11 → V12

| Indicador | V11 (11.0.0) | V12 (12.0.0) |
| --- | ---: | ---: |
| Carreras FI-UNAM | 15 | 15 |
| Planes oficiales verificados | 28 | 28 |
| Cohortes históricas pendientes (no inventadas) | 17 | 17 |
| Asignaturas DCB catalogadas | 38 | 38 |
| Asignaturas DCB con serie guiada | 16 (42 %) | **38 (100 %)** |
| Lecciones | 189 | 189 |
| Guías docentes completas (6 diálogos) | 189 | 189 |
| Series guiadas paso a paso | 39 | **61** (366 pasos) |
| Reactivos verificados | 1,021 | **1175** (559 en lecciones + 427 en series + 189 en retos de examen) |
| Laboratorios interactivos | 25 | **29** (+4: vectores 3D, oscilador EDO, titulación pH, normal) |
| Grafo de dependencias académicas | No | Sí (aristas sólidas oficiales vs punteadas didácticas) |
| Mascota Q-01 expresiva | No | Sí (9 estados SVG originales) |

## 2. Cobertura de las 15 carreras FI-UNAM (plan predeterminado en grafo)

| Carrera | División | Planes verificados | Nodos DCB | Aristas oficiales | Aristas didácticas |
| --- | --- | --- | ---: | ---: | ---: |
| Ingeniería Aeroespacial | DIMeI | 2021 (10 sem.), 2023 (10 sem.), 2026 (10 sem.) | 11 | 0 | 7 |
| Ingeniería Ambiental | DICyG | 2026 (10 sem.) | 12 | 0 | 6 |
| Ingeniería Civil | DICyG | 2023 (10 sem.), 2026 (10 sem.), 2016 (10 sem.) | 10 | 25 | 5 |
| Ingeniería en Computación | DIE | 2023 (10 sem.), 2026 (9 sem.), 2016 (10 sem.) | 12 | 13 | 7 |
| Ingeniería Eléctrica Electrónica | DIE | 2026 (10 sem.), 2016 (10 sem.) | 13 | 14 | 7 |
| Ingeniería Geofísica | DICT | 2026 (10 sem.), 2016 (10 sem.) | 11 | 17 | 5 |
| Ingeniería Geológica | DICT | 2026 (10 sem.), 2016 (10 sem.) | 10 | 19 | 5 |
| Ingeniería Geomática | DICyG | 2026 (9 sem.) | 10 | 0 | 8 |
| Ingeniería Industrial | DIMeI | 2026 (10 sem.), 2016 (10 sem.) | 13 | 17 | 5 |
| Ingeniería Mecánica | DIMeI | 2026 (10 sem.), 2016 (10 sem.) | 12 | 12 | 5 |
| Ingeniería Mecatrónica | DIMeI | 2026 (10 sem.) | 12 | 0 | 9 |
| Ingeniería de Minas y Metalurgia | DICT | 2026 (10 sem.), 2016 (10 sem.) | 11 | 0 | 7 |
| Ingeniería Petrolera | DICT | 2026 (10 sem.) | 11 | 0 | 6 |
| Ingeniería en Sistemas Biomédicos | DIE | 2026 (10 sem.) | 12 | 14 | 7 |
| Ingeniería en Telecomunicaciones | DIE | 2026 (9 sem.), 2016 (9 sem.) | 11 | 0 | 7 |

## 3. Cobertura de las 38 asignaturas DCB (100 % con serie guiada)

| Asignatura | ID | Área | Lecciones | Series guiadas |
| --- | --- | --- | ---: | ---: |
| Álgebra | `algebra` | matematicas | 10 | 2 |
| Álgebra y Geometría Analítica | `algebra-ga` | matematicas | 10 | 1 |
| Álgebra Lineal | `algebra-lineal` | matematicas | 16 | 3 |
| Cálculo y Geometría Analítica | `calculo-geometria` | matematicas | 28 | 3 |
| Cálculo diferencial e integral | `calculo-diferencial-integral` | matematicas | 31 | 12 |
| Cálculo Integral | `calculo-integral` | matematicas | 17 | 3 |
| Cálculo Vectorial | `calculo-vectorial` | matematicas | 16 | 2 |
| Matemáticas avanzadas | `matematicas-avanzadas` | aplicadas | 8 | 1 |
| Análisis numérico | `analisis-numerico` | aplicadas | 12 | 2 |
| Ecuaciones diferenciales | `ecuaciones-diferenciales` | aplicadas | 17 | 3 |
| Mecánica | `mecanica` | aplicadas | 14 | 1 |
| Cinemática y dinámica | `cinematica-dinamica` | aplicadas | 9 | 1 |
| Estática | `estatica` | aplicadas | 7 | 1 |
| Dibujo y Representaciones Gráficas | `dibujo` | aplicadas | 5 | 1 |
| Estadística | `estadistica` | aplicadas | 13 | 1 |
| Probabilidad | `probabilidad` | aplicadas | 11 | 1 |
| Acústica y óptica | `acustica-optica` | fisica | 9 | 1 |
| Electricidad y magnetismo | `electricidad-magnetismo` | fisica | 13 | 1 |
| Electromagnetismo y óptica | `electromagnetismo-optica` | fisica | 12 | 1 |
| Física | `fisica` | fisica | 21 | 1 |
| Física cuántica | `fisica-cuantica` | fisica | 8 | 1 |
| Física experimental | `fisica-experimental` | fisica | 4 | 1 |
| Física moderna | `fisica-moderna` | fisica | 8 | 1 |
| Físico química | `fisico-quimica` | fisica | 13 | 1 |
| Fundamentos de física | `fundamentos-fisica` | fisica | 12 | 1 |
| Fundamentos de óptica | `fundamentos-optica` | fisica | 8 | 1 |
| Introducción a la biofísica | `biofisica` | fisica | 9 | 1 |
| Introducción a la física de estado sólido | `fisica-estado-solido` | fisica | 4 | 1 |
| Introducción al modelado de fenómenos físicos | `modelado-fenomenos-fisicos` | fisica | 4 | 1 |
| Fundamentos de termodinámica y electromagnetismo | `fundamentos-tem` | fisica | 12 | 1 |
| Sistemas termodinámicos y electromagnetismo | `sistemas-tem` | fisica | 12 | 1 |
| Termodinámica (plan 2015) | `termodinamica` | fisica | 9 | 1 |
| Sistemas Químicos en Ingeniería | `sistemas-quimicos` | quimica | 21 | 1 |
| Química | `quimica` | quimica | 19 | 2 |
| Química de Ciencias de la Tierra | `quimica-ciencias-tierra` | quimica | 9 | 1 |
| Química Inorgánica | `quimica-inorganica` | quimica | 11 | 1 |
| Biología | `biologia` | quimica | 7 | 1 |
| Química Orgánica | `quimica-organica` | quimica | 9 | 1 |

## 4. Auditoría de las 17 cohortes históricas pendientes

Las siguientes cohortes permanecen marcadas honestamente como **Fuente pendiente** sin inventar claves, créditos ni prerrequisitos. Durante V12 se ejecutó `scripts/fetch_historical_v12.mjs`, comprobando empíricamente que:

- `escolar.ingenieria.unam.mx/mapas/detalle/?lacarrera=...` devuelve únicamente un *shell* JavaScript de 14,775 bytes (sin datos curriculares incrustados).
- `mapas.ingenieria.unam.mx/assets/json/carrera/2016/{124,125,117,135,137}.json` y `2020/137.json` devuelven el HTML *fallback* SPA de 24,123 bytes (sin JSON oficial publicado).

| Carrera | Cohorte | Estado | Detalle |
| --- | --- | --- | --- |
| Ingeniería Ambiental | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Ambiental | 2020 | pending | Fuente histórica en EscolarFI pendiente de cotejo estructurado. |
| Ingeniería Eléctrica Electrónica | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Geofísica | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Geológica | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Geomática | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Geomática | 2016 | pending | Fuente histórica en EscolarFI pendiente de cotejo estructurado. |
| Ingeniería Industrial | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Mecánica | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Mecatrónica | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Mecatrónica | 2016 | pending | Fuente histórica en EscolarFI pendiente de cotejo estructurado. |
| Ingeniería de Minas y Metalurgia | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Petrolera | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería Petrolera | 2016 | pending | Fuente histórica en EscolarFI pendiente de cotejo estructurado. |
| Ingeniería en Sistemas Biomédicos | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |
| Ingeniería en Sistemas Biomédicos | 2016 | pending | Fuente histórica en EscolarFI pendiente de cotejo estructurado. |
| Ingeniería en Telecomunicaciones | 2023 | pending | Fuente pendiente de transcripción y cotejo visual del PDF oficial Plan 2023 (la estructura Plan 2026 sí está verificada). |

> **Nota de rigor e independencia:** Quetzal Academy es un proyecto independiente y gratuito de Quetzal AAFI. No reproduce PDFs oficiales ni declara aval de la UNAM. Cálculo Diferencial e Integral (CDI) y Cálculo y Geometría Analítica (CyGA) se mantienen estrictamente separados sin equivalencias inventadas. Todos los reactivos y series originales requieren revisión docente independiente adicional antes de uso acreditable.
