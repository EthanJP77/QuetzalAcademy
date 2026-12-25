# Pedagogía de Quetzal Academy V9

Fecha de revisión: 23 de octubre de 2026. Contenido original del proyecto; no presenta aval de la UNAM ni de los creadores consultados.

## Qué se rehízo

Las catorce lecciones iniciales del Tema 2 reciben una capa didáctica nueva, escrita específicamente para cada concepto. Se conservan los identificadores de las lecciones para integrarla sin sustituir el banco existente ni romper las referencias al progreso.

Archivos editables:

- `dist/data/teaching-v9.json`: contenido independiente del código de presentación.
- `dist/js/teaching-data.js`: los mismos datos, exportados como `teachingGuides` para funcionar sin una petición adicional y facilitar el modo offline.

El objeto de cada lección contiene una entrada cotidiana, vocabulario previo, tres niveles, seis ayudas diferentes, una comprobación conceptual y un reto de examen. Son 42 desarrollos por nivel, 84 ayudas específicas, 14 comprobaciones conceptuales y 14 retos. Los retos pertenecen a esta capa didáctica; no se presentan como preguntas oficiales ni como ampliación indiscriminada del catálogo institucional.

Los otros temas del catálogo no reciben estas catorce guías por sustitución de títulos. Una extensión de este trabajo requiere escribir y revisar explicaciones propias para cada unidad.

## Tres niveles con un propósito distinto

**Desde cero** introduce una pregunta reconocible y las palabras nuevas, recorre operaciones sin saltos y termina con una idea que el alumno debe poder explicar con sus palabras. No comienza exigiendo que memorice una definición.

**Normal** organiza el desarrollo matemático, las condiciones del método y un error frecuente que tiene consecuencias concretas. Distingue una intuición de una garantía matemática.

**Vamos al examen** explica cómo reconocer el método, condensa el procedimiento y pide verificar el resultado. Incluye un problema distinto al ejemplo introductorio. La dificultad puede venir de elegir la referencia correcta, conservar una condición de dominio o descartar un candidato; no se identifica dificultad con cuentas más largas.

Las seis ayudas tienen funciones distintas:

| Acción | Respuesta preparada |
|---|---|
| No entendí | Reconstruye la idea específica que suele faltar. |
| Explícamelo más fácil | Usa un caso con menos operaciones, conservando el concepto. |
| ¿Por qué hiciste eso? | Explica la razón de una operación o condición, no solo repite la receta. |
| Muéstrame un dibujo | Orienta una observación concreta en un modelo existente o describe un diagrama específico. |
| Dame otro ejemplo | Desarrolla otro caso con pasos y expresiones TeX. |
| ¿De dónde salió la fórmula? | Reconstruye su origen o esboza su argumento bajo hipótesis explícitas. |

Ninguna de las ayudas responde simplemente «lee otra vez». Se evita imitar muletillas o la voz de un profesor concreto.

## Fuentes primarias consultadas y alcance de la consulta

Se investigó la forma de presentar y secuenciar el aprendizaje, no se copiaron guiones, ejercicios protegidos ni redacciones. Las propuestas de la aplicación son decisiones de diseño didáctico informadas por las fuentes; no son una eficacia medida de Quetzal Academy.

| Fuente | Contenido que se pudo consultar | Decisión aplicada y límite |
|---|---|---|
| [MateFacil: perfil propio](https://www.patreon.com/matefacil/about?l=es), [canal enlazado](https://www.youtube.com/@MateFacilYT) y [video «¿Qué es la derivada? EXPLICACIÓN DESDE CERO»](https://www.youtube.com/watch?v=ia8L26ub_pc) | El perfil identifica su canal, ejercicios de nivel básico a avanzado y enlaza `matefacil.net/servicios`. La ficha indexada identifica el video. La apertura del video falló y el canal no ofreció una transcripción utilizable. | Se verifica cuál es el creador consultado, diferenciándolo de sitios de nombre parecido. No se declara haber visto el video, no se atribuye un nombre personal sin confirmación y no se extraen conclusiones sobre su discurso audiovisual. La decisión de ofrecer acceso básico y avanzado es propia. |
| [Julioprofe: ruta de Cálculo](https://julioprofe.net/categoria/calculo-de-una-variable/) y [presentación del autor](https://julioprofe.net/acerca-de-mi/) | Portal del autor Julio Alberto Ríos Gallego, organización por funciones, límites, continuidad, derivadas e integrales; acceso a material de apoyo y declaración de explicaciones detalladas. | Prerrequisitos explícitos y ejemplos desglosados. Se observó la organización del portal; no se afirma una observación completa de sus videos. |
| [Khan Academy en español: introducción a la cadena](https://es.khanacademy.org/math/calculus-all-old/taking-derivatives-calc/chain-rule-calc/v/chain-rule-introduction) | Transcripción textual indexada por el buscador: trabaja un caso concreto y separa funciones interior y exterior antes de formalizar. La página abierta no expuso texto adicional. | Separa reconocimiento de estructura y cálculo. La analogía de dos máquinas y las explicaciones nuevas se redactaron para Quetzal Academy. No se presenta una reproducción ni una evaluación del video. |
| [What Works Clearinghouse: Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Recomendaciones y niveles de evidencia visibles en la página del organismo. | Alternar ejemplo resuelto e intento propio, unir gráficos y palabras y enlazar representaciones concretas y abstractas aparecen con evidencia moderada en esta guía. Recuperación mediante preguntas posteriores y preguntas explicativas profundas tienen evidencia fuerte. Las preguntas previas y ciertas ayudas de juicio del propio aprendizaje tienen evidencia mínima en esa guía; no se confunden esos niveles. |
| [EEF: Metacognition and Self-Regulated Learning, segunda edición](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition) | Resumen y recursos de la edición publicada el 13 de noviembre de 2025: planificación, seguimiento y evaluación del aprendizaje dentro de una materia; andamiajes progresivos. | Cada nivel de examen obliga a planear un método y comprobar; las ayudas responden a dificultades locales y permiten retomar el intento. Es una adaptación a estudiantes universitarios de una guía dirigida principalmente a docentes escolares, no una garantía de un efecto idéntico en ingeniería. |
| [OpenStax, Cálculo volumen 1: cadena](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/3-6-la-regla-de-la-cadena), [valor medio](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/4-4-el-teorema-del-valor-medio) y [L’Hôpital](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/4-8-la-regla-de-lhopital) | Páginas del editor en español con condiciones, desarrollos y estrategias. | Cotejo de hipótesis y estructura matemática. No se reproducen sus enunciados, figuras ni ejercicios; los problemas de esta capa son originales y los ejemplos básicos se cotejaron además con el contenido previo del proyecto. |

La investigación de MateFacil quedó limitada al material accesible descrito. No se sustituyó esa limitación con resúmenes automáticos de terceros ni se fingió analizar la voz, ritmo o animación de un video no visto.

## Traducción de evidencia a mecanismos concretos

| Mecanismo | Presencia en estas guías | Lo que aún exige la implementación o evaluación |
|---|---|---|
| Andamiaje | Vocabulario previo, caso sencillo, desarrollo normal, ayuda causal, reto de transferencia. | La selección adaptativa de cuánta ayuda mostrar depende del flujo de la aplicación. |
| Ejemplo e intento | Un ejemplo alternativo de tres pasos, seguido por comprobación y reto propios. | No basta con leer: el flujo debe pedir una respuesta antes de mostrar la explicación correctiva. |
| Recuperación | Cada lección incluye una pregunta conceptual con distractores vinculados a errores reales. | El calendario de repaso, el registro de errores y las recompensas son responsabilidad de la capa de progreso. Estos archivos no programan un algoritmo de repetición espaciada. |
| Metacognición | Selección del método, advertencias de dominio y una comprobación diferente de la cuenta principal. | Se recomienda pedir al alumno que explique qué verificó; todavía no se mide la calidad de una explicación libre. |
| Concreto y abstracto | Velocímetro→razón incremental; máquinas→composición; luz y distancias→semejanza; malla→restricción. | La analogía debe retirarse al generalizar y no sustituye las condiciones matemáticas. |
| Visual y verbal | Instrucciones de observación para modelos matemáticos reales, con alcance explícito de cada modelo. | No se declara que haya una simulación especializada nueva para todos los conceptos. |
| Intercalado | Los retos combinan estructuras previas: producto y potencia, geometría y cadena, signos y extremos. | Esta capa no crea por sí sola un planificador de prácticas intercaladas. |

## Cobertura específica

La columna del programa conserva la referencia del contenido previo. Los identificadores son desgloses didácticos: no inventan nuevos apartados oficiales. Para el cotejo de planes y programas consulte `ESTRUCTURA_ACADEMICA_V9.md`.

| ID | Referencia previa | Mejora central | Reto de examen y resultado revisado |
|---|---|---|---|
| `idea` | 2.1 | Un intervalo de viaje se reduce a un instante; cuatro pasos con restricción del incremento. | Pendiente de una cúbica en dos por definición: 12. |
| `rules` | 2.1 | Reconocer suma/producto/cociente antes de operar. | Derivada de un producto de polinomios: `5*x^4-3*x^2-2`. |
| `chain` | 2.1 | Dos máquinas y dos razones; distingue composiciones distintas. | Derivada de una cuarta potencia compuesta en dos: 540. |
| `implicit` | 2.1, ampliación | La altura depende de la posición; se deriva toda la relación. | Pendiente de `x²+xy+y²=7` en `(1,2)`: −4/5. |
| `parametric` | 2.1, ampliación | Velocidad vertical frente a pendiente geométrica. | Pendiente para `x=t²+1`, `y=t³−t`, en `t=2`: 11/4. |
| `higher` | 2.1 | Segunda derivada y diferencial responden preguntas diferentes. | Segunda derivada de `x³eˣ` en uno: `13*e`. |
| `lhopital` | 2.2 | Forma indeterminada y condiciones antes de derivar. | Límite `(eˣ−1−x)/x²` en cero: 1/2, con dos aplicaciones. |
| `tangent` | 2.3 | Punto, pendiente y recta son objetos diferentes; normal vertical. | Normal a la parábola en dos: `y=-x/4+9/2`. |
| `shadow` | 2.3 | Primero luz y tramos, luego ángulos y semejanza, después razones temporales. | Velocidad con signo de la punta respecto del poste: −2 m/s. |
| `cone` | 2.3 | Volumen que entra frente a altura que aumenta; radio variable. | Con radio 1.5 m y caudal 2 m³/min: `8/(9*pi)` m/min. |
| `analysis` | 2.4 | Dos lecturas separadas: signo de pendiente y cambio de pendiente. | `x⁴−4x³` en cero: inflexión estacionaria sin extremo. |
| `extrema` | 2.4 | Local frente a absoluto; incluye bordes y puntos no derivables. | Máximo de `x³−3x` en `[−2,3]`: 18, alcanzado en tres. |
| `theorems` | 2.4 | Hipótesis y existencia sin unicidad; filtra el intervalo abierto. | Valor medio para `x³` en `[−1,2]`: solo `c=1` es interior. |
| `optimization` | 2.4 | Objetivo, restricción, dominio y verificación del óptimo global. | Cerca de tres lados junto a pared, 24 m: área máxima 72 m². |

Todas las fórmulas que consume la interfaz se almacenan como TeX. Las expresiones dentro de la prosa usan delimitadores explícitos `\(...\)`; las fórmulas aisladas y los pasos usan TeX sin delimitadores para que la capa de presentación seleccione el modo.

## Cuidado matemático y licencias

- Límites: no se cancela un incremento que ya fue sustituido por cero; se simplifica en un entorno perforado y luego se toma el límite.
- Reglas: condiciones de dominio para cocientes, potencias y raíces; trigonometría con radianes.
- Implícitas: condición local sobre la derivada parcial respecto de la variable dependiente; división por cero prohibida.
- Paramétricas: diferencia entre una tangente vertical regular y un punto donde ambas velocidades se anulan, que requiere otro análisis.
- Diferenciales: se diferencia el cambio exacto, su aproximación y el nuevo valor completo; las unidades se conservan.
- L’Hôpital: comparación de límites bajo hipótesis, sin confundirla con derivar un cociente. Se vuelve a verificar cada aplicación.
- Sombra: alturas fijas, suelo horizontal y fuente puntual; se distingue longitud de sombra de posición de su punta.
- Cono: modelo de semejanza y caudal neto, sin compactación ni pérdidas. La fórmula singular en altura cero no se evalúa allí.
- Análisis: un cero de la segunda derivada no prueba inflexión; un punto estacionario no prueba extremo.
- Extremos: continuidad en intervalo cerrado para la garantía global; comparación de puntos críticos y bordes, con posibles empates.
- Rolle/valor medio: continuidad cerrada, derivabilidad interior, extremos iguales solo para Rolle y puntos garantizados estrictamente interiores.
- Optimización: el punto crítico se clasifica dentro del dominio físico; no se toma automáticamente como óptimo global.

Revisión interna matemática y editorial: esta versión de las guías. No se atribuye una revisión o autorización a profesores de la DCB que no la hayan realizado. Sigue pendiente una revisión docente externa y una evaluación de aprendizaje con alumnos reales. Las preguntas y soluciones son originales del proyecto; ninguna se etiqueta como examen o ejercicio oficial de la UNAM.

## Validación reproducible

Se cotejó que JSON y módulo ESM son idénticos, que existen los catorce IDs, que cada guía tiene sus tres niveles y seis ayudas diferentes, que todos sus prerrequisitos apuntan a lecciones existentes y que sus tipos de visualización pertenecen a modelos implementados.

El motor real del proyecto aceptó las catorce claves y rechazó catorce respuestas distintas incorrectas: 28 comprobaciones. Se cotejaron además las claves con cuentas independientes: producto expandido, cadena evaluada por capas, despeje implícito, razón de velocidades, segunda derivada desarrollada, normal punto-pendiente, geometría de la sombra, caudal del cono, candidatos de extremos y restricción del cercado. Los errores por redondeo de una comprobación numérica se comparan con tolerancia; la equivalencia de polinomios usa la comprobación exacta del motor.

Este comando reproduce el núcleo de estructura y verificación. Ejecútelo desde la raíz del proyecto:

```bash
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {teachingGuides as g} from './dist/js/teaching-data.js';
import {verify,evaluate,polynomial} from './dist/js/math.js';
const ids=['idea','rules','chain','implicit','parametric','higher','lhopital',
  'tangent','shadow','cone','analysis','extrema','theorems','optimization'];
assert.deepEqual(Object.keys(g),ids);
assert.deepEqual(g,JSON.parse(fs.readFileSync('./dist/data/teaching-v9.json')));
const models=new Set(['derivative','shadow','cone','analysis','optimization',null]);
for(const [id,lesson] of Object.entries(g)){
  for(const level of ['zero','normal','exam']){
    assert.ok(lesson.levels[level].title);
    assert.ok(lesson.levels[level].paragraphs.length>=3);
  }
  const aids=['notUnderstood','easier','why','drawing','anotherExample','origin'];
  assert.equal(new Set(aids.map(k=>lesson.dialogue[k].text)).size,6);
  assert.ok(models.has(lesson.diagram));
  assert.ok(models.has(lesson.dialogue.drawing.viz));
  assert.ok(lesson.prerequisiteLessonIds.every(x=>ids.includes(x)&&x!==id));
  assert.ok(lesson.check.options[+lesson.check.answer]);
  const q=lesson.levels.exam.challenge;
  assert.equal(verify(q,q.answer).ok,true,id);
  const wrong=q.type==='choice'?String((+q.answer+1)%q.options.length):
    q.type==='expr'?'0':String(evaluate(q.answer)+1);
  assert.equal(verify(q,wrong).ok,false,id);
}
assert.equal(polynomial(g.rules.levels.exam.challenge.answer),
  polynomial('2*x*(x^3-2*x)+(x^2+1)*(3*x^2-2)'));
assert.equal(polynomial(g.tangent.levels.exam.challenge.answer),
  polynomial('4-(x-2)/4'));
console.log('14 guías; estructura y 28 comprobaciones de respuestas correctas.');
JS
```

La comprobación de claves no demuestra por sí sola que una interfaz sea usable ni que los alumnos aprendan. Las pruebas de renderizado, acceso a las ayudas y persistencia en la aplicación ejecutándose corresponden a la integración del producto; no se confunden con esta revisión del contenido.
