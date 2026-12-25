# Series de ejercicios · Quetzal Academy V9

Este banco entrega doce problemas originales de Cálculo Diferencial e Integral, centrados en derivadas y sus aplicaciones. Cada uno contiene seis pasos con participación, explicación desde cero, datos, objetivo, método, solución, interpretación, comprobación, errores frecuentes y una transferencia con datos diferentes.

Hay **72 preguntas de paso y 12 problemas de transferencia**: 47 respuestas numéricas, 26 elecciones conceptuales o de procedimiento y 11 expresiones polinómicas libres. Las preguntas de elección se reservan para decisiones matemáticas y relaciones que el verificador simbólico actual no cubre. Las demás exigen calcular o construir una expresión.

El texto fue escrito para esta aplicación. La revisión realizada durante el desarrollo combina derivaciones algebraicas, comprobaciones geométricas y pruebas computacionales independientes. **No constituye una revisión externa por un profesor ni una autorización institucional.**

## Referencia académica y procedencia

Se consultó la [Serie 2, Derivada y sus aplicaciones, DCB](https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf). Los números y las páginas se verificaron visualmente en las páginas renderizadas del PDF adjunto; no se dependió únicamente del texto extraído. Las páginas indicadas son tanto el número impreso como la posición en ese PDF.

La serie se usa para identificar competencias y tipos de problema. **No se reproducen sus enunciados, diagramas ni soluciones**. Todos los registros llevan `source.kind: original-equivalent` y `source.permission: no reproduction claimed`. La aplicación debe mostrarlos como originales equivalentes, con un enlace separado al material institucional. No deben renumerarse como ejercicios oficiales ni confundirse con reproducción autorizada.

| N.º en la app / identificador | Problema original | Competencia de referencia | Página | Resultado comprobado |
|---|---|---|---|---|
| 1 · `shadowwalk` | Persona de 2 m, poste de 5 m y acercamiento de 1.2 m/s | 2.16 · sombra, semejanza y razón relacionada | 3 | Sombra de 4 m cuando d=6; cambio −0.8 m/s |
| 2 · `cementcone` | Caudal 2 m³/min; radio igual a la mitad de la altura | 2.19 · volumen cónico y razón relacionada | 4 | h′=2/π m/min cuando h=2 m |
| 3 · `kiteflight` | Papalote 30 m sobre la mano, hilo 50 m y desenrollado 0.8 m/s | 2.18 · Pitágoras y velocidades relacionadas | 4 | Separación 40 m; velocidad horizontal 1 m/s |
| 4 · `squarediagonal` | Diagonal de 8 cm que crece a 0.25 cm/min | 2.21 · diagonal y cambio del área | 4 | Área 32 cm²; cambio 2 cm²/min |
| 5 · `gardenfence` | Jardín cercado por cuatro lados con 24 m | 2.29 · rectángulo de área máxima | 6 | Lados de 6 m; máximo global de 36 m² |
| 6 · `pageframe` | Texto de 48 cm² con márgenes laterales de 1 cm y verticales de 2 cm | 2.32 · minimizar papel con área de texto fija | 6 | Página (2+2√6) × (4+4√6) cm; área 56+16√6 cm² |
| 7 · `tangenttouch` | Tangente a x² en x=−1 | 2.6 · obtener una tangente en un punto | 2 | y=−2x−1 |
| 8 · `chainmachine` | Derivada de (3x+1)³ | 2.2 · composición y regla de la cadena | 2 | y′=9(3x+1)²; y′(1)=144 |
| 9 · `implicitcircle` | Tangente y normal a x²+y²=25 en (3,4) | 2.23 · derivación implícita y recta tangente | 5 | Tangente y=−3x/4+25/4; normal y=4x/3 |
| 10 · `curvejourney` | Crecimiento, extremos y concavidad de x³−3x | 2.26 · análisis de una función cúbica | 5 | Máximo local (−1,2); mínimo local (1,−2); inflexión (0,0) |
| 11 · `meanvalues` | Valor Medio para x² en [1,3] y Rolle en [−1,1] | 2.28 · Valor Medio; ampliación original de Rolle, competencia 2.27 | 6 | c=2 para Valor Medio; c=0 para Rolle |
| 12 · `differentialestimate` | Aproximar √9.12 con base en 9 | 2.22 · aproximación por diferenciales | 5 | 3.02, por exceso; error absoluto menor que 0.0001 |

Los problemas introductorios de tangente, cadena y teoremas facilitan el acceso a la competencia institucional, pero no sustituyen la dificultad completa de los problemas oficiales con radicales o composiciones trigonométricas. Este banco cubre doce experiencias trabajadas; **no se presenta como la serie institucional completa**.

## Decisiones didácticas

Cada solución separa comprender, representar, calcular e interpretar. La fórmula de un paso corresponde al trabajo de ese paso: no se entrega toda la solución dentro de la primera pantalla. La capa de interfaz decide cuándo revelar el siguiente paso y cuándo activar “Ver solución completa”.

Las preguntas no son una simple solicitud de copiar el resultado final. El estudiante identifica bases, elige relaciones, conserva restricciones, deriva, controla signos, comprueba dominios o interpreta unidades. Los problemas semejantes cambian los datos y requieren transferir el método. La retroalimentación explica por qué funciona la respuesta y por qué aparecen errores habituales.

La sombra incorpora una observación previa: mover a la persona, decidir si la sombra se acorta y después comparar los triángulos. El cono invita a notar que caudal constante no produce velocidad vertical constante. En análisis se distingue crecimiento de concavidad. La optimización exige comprobar el extremo y recuperar las dimensiones solicitadas.

## Supuestos, dominios y unidades

| Problema | Supuestos y límites explícitos |
|---|---|
| Sombra | Alturas fijas, piso horizontal, persona entre poste y punta, H>h>0 y d>0. Se distingue longitud de sombra de posición de su punta. |
| Cono | Caudal positivo, ninguna pérdida, proporción r=h/2 constante y h>0. No se asigna una rapidez finita en h=0. |
| Papalote | Hilo tenso y recto, diferencia de altura fija respecto a la mano, separación horizontal positiva. No se supone hilo curvo ni altura variable. |
| Cuadrado | La figura conserva su forma y d>0. La derivada instantánea no se confunde con un incremento finito de un minuto. |
| Cerca | Se cercan cuatro lados, sin puerta ni muro. Dominio 0<x<12. La forma óptima requiere la restricción utilizada. |
| Página | Ancho y alto de texto positivos. Se distinguen dimensiones de texto y papel. Se comprueba mínimo global, no solo derivada cero. |
| Tangente y cadena | Polinomios sobre todo ℝ. Se diferencian valor de función y pendiente. |
| Implícita | La fórmula y′=−x/y exige y≠0. Los puntos (±5,0) tienen tangente vertical. La fórmula de pendientes perpendiculares se usa con pendientes finitas no nulas. |
| Análisis | Dominio ℝ. Los extremos son locales; la función cúbica no tiene máximo ni mínimo global. La inflexión exige cambio de concavidad. |
| Teoremas | Se comprueban continuidad en el intervalo cerrado y derivabilidad en el abierto; Rolle añade igualdad de valores extremos. Cada c debe ser interior. |
| Diferenciales | Base positiva y cambio pequeño. El resultado es aproximado; la concavidad determina que la tangente sobrestima la raíz. |

## Verificación reproducible

Desde la raíz del proyecto:

```bash
node --test tests/series-math-v9.test.mjs
node --test tests/series-math-v9.test.mjs tests/rendering.test.mjs
```

Resultado durante esta entrega: **14/14 pruebas matemáticas propias aprobadas; 20/20 al incluir las seis pruebas existentes de representación**. Estas son pruebas de contenido y verificación; no se describen como pruebas de navegador o usabilidad.

Las pruebas independientes reconstruyen:

- La semejanza de triángulos y el cambio temporal exacto de la sombra.
- El volumen del cono y su evolución temporal con caudal constante.
- La geometría de Pitágoras y una diferencia central de la distancia del papalote.
- El área del cuadrado a partir de su lado y una derivada temporal.
- El máximo del jardín mediante completar el cuadrado y probar el dominio.
- El mínimo de la página desde la restricción del texto y las dimensiones totales.
- El contacto y la pendiente de la tangente, más el error local cuadrático.
- La regla de la cadena por expansión polinómica independiente y diferencias centrales.
- La pendiente implícita usando el arco explícito de la circunferencia y la perpendicularidad.
- Las tablas de signo y vecinos de los extremos, y el cambio de concavidad.
- Las hipótesis pertinentes y ecuaciones de Valor Medio y Rolle.
- La aproximación lineal de la raíz, el signo y la cota numérica de su error.

El verificador acepta equivalencia exacta en el anillo de polinomios racionales en x. Las respuestas numéricas admiten constantes y operaciones seguras, incluidos `pi` y `sqrt(...)`. No se usa evaluación arbitraria de cadenas ni coincidencia en puntos aleatorios. No se anuncian equivalencias simbólicas generales para expresiones con raíces, funciones trigonométricas o denominadores variables: esas competencias usan selección de procedimiento o evaluación numérica, según el caso.

Las pruebas rechazan deliberadamente cambiar el dominio mediante un cociente con un hueco removible, confundir una velocidad positiva con una negativa y entregar el alto del texto cuando se solicita la página completa. También comprueban que JSON y módulo contienen exactamente el mismo banco y que todas las preguntas pueden verificarse.

## Archivos e integración

- `dist/data/series-v9.json`: banco editable, sin dependencia de la interfaz.
- `dist/js/series-data.js`: exportación ES Module `seriesProblems`, con los mismos datos.
- `tests/series-math-v9.test.mjs`: validación estructural y matemática independiente.

Los identificadores de preguntas se construyen en la integración como `series` + identificador del problema + `-` + posición. Los identificadores de problema permanecen estables para conservar el progreso. Todas las expresiones de presentación están en campos TeX o delimitadas explícitamente en la prosa para el motor matemático compartido.

Los diagramas se asignan únicamente a modelos compatibles: sombra, cono, parábola, cúbica y jardín de perímetro 24. No se asigna el jardín al problema de página, ni se muestra una gráfica decorativa como si validara otro modelo.

## Trabajo pendiente

Se requiere revisión docente independiente antes de presentar el banco como material académicamente avalado. Faltan problemas de esta profundidad para cubrir la serie institucional completa, así como problemas adicionales de cuatro pasos, derivación paramétrica, derivadas superiores y L’Hôpital dentro de esta sección de series. Los contenidos existentes de las lecciones se conservan por separado y no se cuentan como problemas nuevos de este banco.

También quedan como futuras ampliaciones diagramas específicos para papalote, cuadrado, página y circunferencia, un verificador simbólico con análisis explícito de dominios para expresiones no polinómicas y más variantes de transferencia. Las pruebas de interacción móvil y la comparación integral V8/V9 corresponden a la validación del producto completo, no a este reporte acotado de series.
