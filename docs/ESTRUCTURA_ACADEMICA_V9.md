# Estructura académica verificada · Quetzal Academy V9

Fecha de cotejo: **23 de octubre de 2026**. Institución de referencia: Facultad de Ingeniería, UNAM, Ciudad Universitaria. Quetzal Academy es una iniciativa estudiantil independiente; esta documentación no implica aval institucional ni equivalencia de estudios.

## Cobertura de esta entrega

Se revisaron directamente cuatro mapas curriculares oficiales. Cada mapa se registró por separado, incluidos sus diez semestres, materias, créditos y bloques optativos. El conjunto contiene **227 ubicaciones curriculares**, de las cuales **51 enlazan a una materia del catálogo local DCB**. Una ubicación no es una lección implementada. Los demás registros conservan el nombre oficial y `courseId: null`.

| Carrera | Versión de plan | Semestres cotejados | Créditos totales del mapa | Ubicaciones con recurso DCB enlazado |
| --- | --- | --- | --- | --- |
| Ingeniería Aeroespacial | 2021 | 1–10 | 450 | 13 |
| Ingeniería Aeroespacial | 2023 | 1–10 | 450 | 13 |
| Ingeniería en Computación | 2023 | 1–10 | 438 | 13 |
| Ingeniería Civil | 2023 | 1–10 | 449 | 12 |

**No se ha verificado la estructura de todas las carreras y versiones de plan.** En particular, los portales actuales de Computación y Civil también anuncian mapas 2026. Se registran como pendientes, no se sustituye su estructura por la de 2023. Tampoco se infiere una versión 2026 de Aeroespacial a partir de otros mapas.

El directorio oficial identifica además Ingeniería Ambiental, Eléctrica Electrónica, Telecomunicaciones, Geofísica, Geológica, Geomática, Industrial, Mecánica, Mecatrónica, Minas y Metalurgia, Petrolera y Sistemas Biomédicos. Permanecen pendientes de cotejo por versión y semestre. Sus materias DCB pueden consultarse por área sin inventar una adscripción semestral.

## Método y trazabilidad

1. Se utilizó el directorio de mapas de Administración Escolar para identificar la carrera y la denominación de cada versión de plan.
2. Se localizaron los enlaces a mapas PDF en el portal de Programas Académicos de la FI. Se descargaron temporalmente para inspección, sin añadir los PDF al proyecto.
3. Se renderizó la primera página de los cuatro mapas y se leyó visualmente la cuadrícula: encabezados, número de semestre, asignaturas, créditos y notas. La primera página de los mapas 2023 es una imagen; no se confió en el texto de la segunda página para inferir columnas.
4. Se transcribieron todas las posiciones de la cuadrícula. Se normalizaron mayúsculas/minúsculas y se omitieron del título los indicadores de laboratorio y prácticas; los créditos impresos se conservaron. Los bloques optativos repetidos llevan un sufijo editorial para distinguir su posición.
5. Se vinculó el nombre de una asignatura con un ID del catálogo local cuando su identidad era suficientemente clara. **Ese enlace permite consultar recursos: no declara una equivalencia curricular y no certifica que cada PDF del catálogo pertenezca a la clave o versión elegida.**
6. Se conservaron sin correspondencia las materias con denominación, alcance o versión diferentes. El programa de Estadística del catálogo se cotejó como clave 1569; no se lo confundió con Fundamentos de Estadística, clave 1445.
7. Se comprobó automáticamente la secuencia 1–10, los IDs enlazados, la suma de créditos por carrera y que ninguno de estos planes reciba por error el ID de Cálculo Diferencial e Integral.

`verification: "verified"` se refiere al cotejo del mapa (carrera, versión, semestres y créditos). No representa revisión por un profesor, cobertura didáctica completa, seriación resuelta ni autorización para reproducir materiales institucionales.

## Distribución DCB enlazada

La tabla siguiente muestra las correspondencias disponibles. El JSON conserva también las materias no enlazadas de los diez semestres.

| Carrera y plan | Semestre | Materias enlazadas con el catálogo DCB |
| --- | --- | --- |
| Aeroespacial 2021 y 2023 | 1 | Álgebra; Cálculo y Geometría Analítica; Química; Fundamentos de Física |
| Aeroespacial 2021 y 2023 | 2 | Álgebra Lineal; Cálculo Integral; Estática |
| Aeroespacial 2021 y 2023 | 3 | Cálculo Vectorial; Ecuaciones Diferenciales; Cinemática y Dinámica |
| Aeroespacial 2021 y 2023 | 4 | Electricidad y Magnetismo; Análisis Numérico; Matemáticas Avanzadas |
| Computación 2023 | 1 | Álgebra; Cálculo y Geometría Analítica; Química; Fundamentos de Física |
| Computación 2023 | 2 | Álgebra Lineal; Cálculo Integral; Mecánica |
| Computación 2023 | 3 | Probabilidad; Cálculo Vectorial; Ecuaciones Diferenciales |
| Computación 2023 | 4 | Electricidad y Magnetismo; Análisis Numérico; Matemáticas Avanzadas |
| Civil 2023 | 1 | Álgebra; Cálculo y Geometría Analítica |
| Civil 2023 | 2 | Álgebra Lineal; Cálculo Integral; Estática |
| Civil 2023 | 3 | Ecuaciones Diferenciales; Cálculo Vectorial; Cinemática y Dinámica; Sistemas Termodinámicos y Electromagnetismo |
| Civil 2023 | 4 | Probabilidad; Análisis Numérico; Sistemas Químicos en Ingeniería |

En Aeroespacial, el mapa identifica **128 créditos de Ciencias Básicas**: la tabla no muestra Fundamentos de Probabilidad y Estadística ni Termodinámica porque aún no tienen correspondencia confirmada en el catálogo local. En Computación identifica **122 créditos de Ciencias Básicas**: Fundamentos de Estadística queda igualmente pendiente de correspondencia. En Civil identifica **98 créditos de Ciencias Básicas**; estos doce nombres sí se enlazan. Una materia con `courseId: null` puede pertenecer a la DCB; el valor no es una clasificación administrativa.

## Correspondencias que se evitaron

| Materia oficial | Decisión en V9 | Motivo |
| --- | --- | --- |
| Cálculo y Geometría Analítica (1121) | `calculo-geometria` | Es la asignatura de primer semestre en los cuatro mapas cotejados. No se cambia por CDI. |
| Cálculo Diferencial e Integral | Sin semestre asignado en estos cuatro mapas | Es otra asignatura del catálogo. Su programa disponible presenta cuatro temas y un Tema 2 de derivadas. |
| Fundamentos de Probabilidad y Estadística, Aeroespacial | `null` | Es una materia combinada; no se divide ni equivale automáticamente a Probabilidad o Estadística. |
| Fundamentos de Estadística (1445), Computación | `null` | El catálogo enlaza Estadística (1569); la DCB publica un programa independiente para 1445. |
| Termodinámica, Aeroespacial | `null` | El programa del recurso local está rotulado plan 2015 e identifica Ingeniería Mecánica. No se ha comprobado su equivalencia con Aeroespacial. |
| Dibujo Industrial, Aeroespacial | `null` | No se fuerza la correspondencia con Dibujo y Representaciones Gráficas. |
| Representaciones Gráficas (1128), Civil | `null` | No se fuerza la correspondencia con Dibujo (0054). |
| Modelado de Sistemas Físicos, Aeroespacial | `null` | Es distinto del título Introducción al Modelado de Fenómenos Físicos del catálogo. |
| Estadística Aplicada a la Ingeniería Civil (2600) | `null` | No se confunde con Estadística (1569). |
| Física Cuántica en la lista optativa de Computación | No se agrega al semestre obligatorio | La lista contiene opciones; no todas las cursa cada alumno. |

## Particularidades que conserva la selección de plan

- Aeroespacial 2021 no incluye Igualdad de Género en Ingeniería en la cuadrícula de primer semestre. El mapa 2023 sí la incluye con clave 8000 y cero créditos, como requisito de permanencia desde la generación 2023 para inscribir asignaturas de cuarto semestre y posteriores. No se atribuye esa modificación al mapa 2021.
- Aeroespacial conserva cuatro bloques obligatorios de elección en noveno (8, 8, 8 y 6 créditos) y tres optativos del campo de profundización en décimo (6, 6 y 6). Las opciones Aeronáutica y Espacial no se convierten en materias obligatorias simultáneas.
- Computación incluye un bloque de 40 créditos de optativas de profundización en décimo, además del bloque de octavo y del de noveno. No se eligen opciones por el estudiante.
- Civil distribuye bloques sociohumanísticos de 2 y 4 créditos en cuarto y octavo. La nota del mapa permite otras combinaciones para alcanzar el mínimo. La aplicación muestra la ubicación impresa, no una restricción adicional.
- Civil exige, según la nota del mapa, al menos 390 créditos para Integración de Proyectos y las optativas. El índice no calcula elegibilidad de inscripción.

## CDI · Unidad 2 · orden cotejado del programa

Fuente: [programa de Cálculo Diferencial e Integral publicado por la DCB](https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Documentos/programa.pdf), página 2 del PDF (folio impreso 14). Se cotejó visualmente. El programa organiza la asignatura en **Funciones y límites**, **Derivada y sus aplicaciones**, **Integral definida e integral indefinida** y **Métodos de integración**.

El Tema 2 tiene cuatro apartados numerados del 1 al 4 bajo su encabezado. Para una ruta digital puede usarse 2.1–2.4 como numeración editorial; no debe presentarse una lista de trece subtemas como si fueran trece apartados oficiales.

| Orden dentro del Tema 2 | Alcance del apartado, resumido | Secuencia didáctica sugerida |
| --- | --- | --- |
| 1 (2.1 editorial) | Derivadas polinómicas y trascendentes; interpretación geométrica; regla de la cadena; orden superior; diferencial e interpretación física como razón de cambio | Intuición de cambio → definición y pendiente → reglas → cadena → derivadas sucesivas → diferencial y unidades |
| 2 (2.2 editorial) | Regla de L’Hôpital y aplicación a formas indeterminadas, con apoyo de visualización matemática | Diagnosticar la forma → comprobar hipótesis → aplicar la regla → verificar el límite |
| 3 (2.3 editorial) | Rectas tangente y normal; razón de cambio de funciones relacionadas | Pendiente en un punto → ecuaciones de rectas → relacionar magnitudes y unidades → derivar respecto al tiempo |
| 4 (2.4 editorial) | Variación y optimización: Teorema del Valor Medio; crecimiento y decrecimiento; concavidad; extremos relativos y absolutos; criterios de primera y segunda derivadas; problemas de optimización y visualización | Hipótesis del teorema → signos de derivadas → interpretación de la gráfica → extremos y fronteras → modelado y comprobación de una optimización |

El **método de cuatro pasos**, los desgloses de derivación implícita y paramétrica y una actividad específica de **Rolle** pueden enriquecer la ruta como recursos o ampliaciones didácticas. No aparecen como apartados separados explícitos de esta página. El mismo programa menciona representaciones implícitas y paramétricas de funciones en el Tema 1: conocer esa representación es un prerrequisito útil, no prueba de un subtema numerado independiente de derivación implícita.

La interpretación cotidiana debe preceder a la formalización; al formalizar se mantienen hipótesis, dominios y unidades. El orden de la ruta no modifica los títulos oficiales. La secuencia didáctica sugerida es editorial, no una reproducción institucional ni una certificación de cumplimiento de todo el programa.

**Distinción obligatoria de nombres:** la experiencia implementada de CDI Tema 2 debe aparecer como **Cálculo Diferencial e Integral → Tema 2: Derivada y sus aplicaciones**. No debe abrirse automáticamente como si fuera Cálculo y Geometría Analítica de los planes 2021/2023 cotejados. Cualquier vínculo entre ambas es de práctica relacionada y debe etiquetarse de ese modo.

## Fuentes institucionales

- [Administración Escolar · mapas curriculares por carrera y versión](https://escolar.ingenieria.unam.mx/mapas/).
- [Aeroespacial · mapa curricular 2021](https://www.ingenieria.unam.mx/programas_academicos/images/licenciatura/Aeroespacial/2021/mapa_curricular_aeroespacial_2021.pdf).
- [Aeroespacial · mapa curricular 2023](https://www.ingenieria.unam.mx/programas_academicos/images/licenciatura/Aeroespacial/2023/mapa_curricular_aeroespacial_2023.pdf).
- [Computación · mapa curricular 2023](https://www.ingenieria.unam.mx/programas_academicos/images/licenciatura/Computacion/2023/mapa_curricular_computacion_2023.pdf).
- [Civil · mapa curricular 2023](https://www.ingenieria.unam.mx/programas_academicos/images/licenciatura/Civil/2023/mapa_curricular_civil_2023.pdf).
- [Computación · portal de la licenciatura y mapas anunciados](https://www.ingenieria.unam.mx/programas_academicos/licenciatura/computacion.php).
- [Civil · portal de la licenciatura y mapas anunciados](https://www.ingenieria.unam.mx/programas_academicos/licenciatura/civil.php).
- [DCB · Fundamentos de Estadística, programa específico 1445](https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/CA/PyE/Documentos/Temario_FE.pdf).
- [DCB · Cálculo Diferencial e Integral, programa](https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Documentos/programa.pdf).

Consulta de todas las fuentes: 2026-10-23. Los enlaces son referencias académicas; no se distribuyen los PDF ni se presenta contenido original de Quetzal Academy como material oficial.

## Archivos y reproducción de la comprobación

- `dist/data/plans-v9.json`: datos de aplicación con fuentes, notas, límites y planes pendientes.
- `dist/js/plans-data.js`: el mismo objeto exportado como `academicPlans`, para importar sin una petición adicional.
- `scripts/index_plans_v9.py`: transcripción auditable y generación de ambos formatos; solo utiliza la biblioteca estándar de Python.

Desde la raíz del proyecto:

```sh
python scripts/index_plans_v9.py
node --input-type=module -e "import('./dist/js/plans-data.js').then(({academicPlans:a}) => console.log(a.plans.length, a.plans.map(p => p.id)))"
```

La primera orden valida IDs contra `dcb-catalog.json`, diez semestres por mapa, sumas 450/450/438/449, ausencia del requisito 8000 en Aeroespacial 2021 y ausencia de CDI asignado a un mapa CyGA. Se comprobaron **4 planes, 40 semestres, 227 posiciones, 51 enlaces DCB**. Los nombres, su posición y las notas requieren revisión visual de las fuentes cuando cambie la versión del mapa; pasar las aserciones no sustituye esa revisión.

No se incluyen todavía las seriaciones completas, claves que no aparecen en el mapa de Aeroespacial, un motor de equivalencias entre planes, selección personalizada de optativas, ni validación institucional. No se afirma que V9 cubra todas las asignaturas DCB con contenido interactivo.
