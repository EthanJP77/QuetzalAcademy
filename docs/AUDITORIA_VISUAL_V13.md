# Auditoría Visual Honesta · Quetzal Academy V13 (`13.0.0`)

Generado automáticamente desde `dist/` mediante `scripts/generate_visual_audit_v13.mjs`.

## 1. Resumen transparente de cobertura visual

En V12 solo **19/189** lecciones tenían simulación interactiva integrada. En V13, **189/189** lecciones siguen la secuencia pedagógica **A–J** con experiencia interactiva en la fase **C** y anatomía interactiva de ecuación en la fase **E**.

Distinguimos con total honestidad entre:
- **Laboratorio dedicado (`bespoke-lab`):** **28** lecciones enlazadas directamente a una simulación específica de ese concepto exacto.
- **Laboratorio paramétrico por disciplina (`mapped-parametric`):** **161** lecciones enlazadas al simulador paramétrico más cercano de su área física/matemática + anatomía interactiva propia de su fórmula. **Pendiente futuro:** construir simulaciones exclusivas adicionales para conceptos aún compartidos (por ejemplo, casos avanzados de biofísica, química orgánica o métodos numéricos específicos).

| Área | Total lecciones | Dedicadas (`bespoke-lab`) | Paramétricas mapeadas (`mapped-parametric`) |
| --- | ---: | ---: | ---: |
| Matemáticas | 65 | 15 | 50 |
| Ciencias aplicadas | 53 | 4 | 49 |
| Física | 49 | 7 | 42 |
| Química y biología | 22 | 2 | 20 |
| **Total** | **189** | **28** | **161** |

Total de laboratorios interactivos en catálogo: **37** (28 utilizados activamente en las 189 lecciones).

## 2. Los 8 nuevos laboratorios insignia V13 (29 → 37)

| ID | Simulación | Área |
| --- | --- | --- |
| `riemann` | Sumas de Riemann e integral | Cálculo |
| `limits` | Límites y banda épsilon | Cálculo |
| `matrix2d` | Transformación matricial 2×2 | Álgebra lineal |
| `incline` | Plano inclinado y fricción | Mecánica |
| `dccircuit` | Circuito DC: Ohm y Kirchhoff | Electricidad |
| `vsepr` | Geometría molecular VSEPR | Química |
| `montecarlo` | Experimento binomial y gaussiana | Probabilidad |
| `pvthermo` | Diagrama P-V y trabajo termodinámico | Termodinámica |

## 3. Los 9 módulos del Modo Desde Cero (fundamentos preuniversitarios)

| ID | Módulo | Ejercicios verificados | Visual integrada |
| --- | --- | ---: | --- |
| `aritmetica` | Aritmética y signos | 3 | numberline |
| `fracciones` | Fracciones y razones | 3 | fractionbar |
| `algebra_base` | Álgebra y factorización | 3 | area-square |
| `despejes` | Despejes y ecuaciones | 3 | balance |
| `trigonometria` | Trigonometría y ángulo | 3 | unitcircle |
| `geometria` | Geometría analítica básica | 3 | slope-triangle |
| `funciones` | Funciones y dominio | 3 | function-machine |
| `notacion` | Notación matemática | 3 | sigma-blocks |
| `unidades` | Unidades y conversiones | 3 | scale-ladder |

## 4. Desglose por las 38 asignaturas DCB

| Asignatura | ID | Lecciones | Dedicadas | Paramétricas mapeadas |
| --- | --- | ---: | ---: | ---: |
| Álgebra | `algebra` | 10 | 1 | 9 |
| Álgebra y Geometría Analítica | `algebra-ga` | 10 | 2 | 8 |
| Álgebra Lineal | `algebra-lineal` | 16 | 4 | 12 |
| Cálculo y Geometría Analítica | `calculo-geometria` | 28 | 10 | 18 |
| Cálculo diferencial e integral | `calculo-diferencial-integral` | 31 | 10 | 21 |
| Cálculo Integral | `calculo-integral` | 17 | 2 | 15 |
| Cálculo Vectorial | `calculo-vectorial` | 16 | 1 | 15 |
| Matemáticas avanzadas | `matematicas-avanzadas` | 8 | 1 | 7 |
| Análisis numérico | `analisis-numerico` | 12 | 1 | 11 |
| Ecuaciones diferenciales | `ecuaciones-diferenciales` | 17 | 2 | 15 |
| Mecánica | `mecanica` | 14 | 2 | 12 |
| Cinemática y dinámica | `cinematica-dinamica` | 9 | 1 | 8 |
| Estática | `estatica` | 7 | 2 | 5 |
| Dibujo y Representaciones Gráficas | `dibujo` | 5 | 0 | 5 |
| Estadística | `estadistica` | 13 | 1 | 12 |
| Probabilidad | `probabilidad` | 11 | 1 | 10 |
| Acústica y óptica | `acustica-optica` | 9 | 2 | 7 |
| Electricidad y magnetismo | `electricidad-magnetismo` | 13 | 1 | 12 |
| Electromagnetismo y óptica | `electromagnetismo-optica` | 12 | 2 | 10 |
| Física | `fisica` | 21 | 4 | 17 |
| Física cuántica | `fisica-cuantica` | 8 | 2 | 6 |
| Física experimental | `fisica-experimental` | 4 | 1 | 3 |
| Física moderna | `fisica-moderna` | 8 | 1 | 7 |
| Físico química | `fisico-quimica` | 13 | 3 | 10 |
| Fundamentos de física | `fundamentos-fisica` | 12 | 2 | 10 |
| Fundamentos de óptica | `fundamentos-optica` | 8 | 2 | 6 |
| Introducción a la biofísica | `biofisica` | 9 | 1 | 8 |
| Introducción a la física de estado sólido | `fisica-estado-solido` | 4 | 0 | 4 |
| Introducción al modelado de fenómenos físicos | `modelado-fenomenos-fisicos` | 4 | 1 | 3 |
| Fundamentos de termodinámica y electromagnetismo | `fundamentos-tem` | 12 | 3 | 9 |
| Sistemas termodinámicos y electromagnetismo | `sistemas-tem` | 12 | 3 | 9 |
| Termodinámica (plan 2015) | `termodinamica` | 9 | 2 | 7 |
| Sistemas Químicos en Ingeniería | `sistemas-quimicos` | 21 | 3 | 18 |
| Química | `quimica` | 19 | 3 | 16 |
| Química de Ciencias de la Tierra | `quimica-ciencias-tierra` | 9 | 2 | 7 |
| Química Inorgánica | `quimica-inorganica` | 11 | 3 | 8 |
| Biología | `biologia` | 7 | 1 | 6 |
| Química Orgánica | `quimica-organica` | 9 | 1 | 8 |
