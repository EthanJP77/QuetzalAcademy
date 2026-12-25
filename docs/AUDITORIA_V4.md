# Revisión del proyecto V4

Se inspeccionaron los archivos del ZIP original, su arquitectura y sus funciones matemáticas, de interfaz, progresión y teclado. No se ejecutó una batería de regresión sobre V4: los siguientes son hallazgos por lectura del código.

## Recursos conservados

- `quetzal-mark.png` y los iconos aportados: misma geometría, sin redibujar el ave.
- MathJax local y la licencia incluida, para evitar dependencia de red externa.
- La idea de una gramática matemática acotada sin `eval` ni `Function`.
- Rutas temáticas, ayudas contextuales y separación entre práctica y simulacro como objetivos de producto.

## Hallazgos y respuesta en V5

| Hallazgo de V4 | Cambio implementado |
|---|---|
| `validateStep` acepta expresiones por coincidencia numérica en valores deterministas; no es una prueba de identidad | Álgebra exacta en Q[x] para la respuesta libre admitida. Dominios variables no soportados se rechazan expresamente |
| V4 redefine funciones globales de versiones previas (`rank`, `home`, `render`, `keyboard`, etc.) | Módulos ES con responsabilidades explícitas y una implementación de cada flujo |
| Control del teclado repartido entre `keyboardOn`, `keyboardMode`, renderizado y listeners en captura | Un estado de visibilidad y un componente en el propio campo; botón de recuperación siempre visible |
| Modelo de evaluación simbólica insuficiente para el alcance solicitado | Se limita la respuesta libre a un subconjunto demostrable y se cambia el tipo de entrada para otras competencias |
| Material académico descrito como adaptación pendiente de cotejo en documentación V4 | Banco nuevo con datos originales, restricciones y tabla de correspondencia, sin redistribuir la serie |
| Rotulado y estilos acumulados de V2/V3/V4 | Una sola identidad V5 y un sistema visual coherente |
| La documentación V4 no demuestra todas las pruebas móviles solicitadas | Reporte de acciones realmente verificadas en Chrome y límites explícitos respecto a Android físico |

No se afirma que el fallo histórico de V3 se reprodujera en V4. V5 cambia la arquitectura del teclado y comprueba directamente los ciclos requeridos. No se reutilizó el banco institucional ni el sistema de parches globales.
