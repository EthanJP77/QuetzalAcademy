# Rediseño V6.0.1 · Cálculo, con sentido.

## Identidad

Se sustituyó la composición de dashboard por una interfaz de estudio editorial: navegación horizontal, fondo azul tinta, acentos jade apagado, títulos con serif y contenido sobre superficies claras. Se retiraron los efectos neón, los degradados y la repetición de tarjetas. La jerarquía depende de tipografía, espacio, líneas y numeración.

El quetzal oficial conserva su geometría. El nombre de Quetzal Academy acompaña al símbolo; las insignias y el progreso se mantienen. No se presenta el proyecto como una aplicación oficial de la UNAM.

La pantalla inicial destaca la siguiente sesión y una idea matemática. Las lecciones separan idea, ejemplo e intento. Los ejemplos resueltos muestran entre tres y cuatro pasos, con una frase breve y una fórmula por paso.

## Matemáticas

MathJax SVG local compone límites, fracciones, radicales, derivadas, exponentes y unidades. Todas las expresiones de la prosa académica se marcan con delimitadores TeX explícitos. `rendering.js` separa y escapa la prosa; no intenta adivinar qué palabras son matemáticas.

| Superficie | Tratamiento |
|---|---|
| Teoría y ejemplos | Fórmulas en línea o separadas y ejemplos numerados |
| Enunciados, opciones, pistas y ayudas | Mismo renderizador de prosa y TeX |
| Retroalimentación y resultados de simulacro | Expresiones compuestas al mostrar el resultado |
| Laboratorios | Etiquetas SVG, ecuaciones y magnitudes dinámicas compuestas tras la interacción |
| Calculadora | Teclas, memoria, historial y resultados matemáticos |
| Entrada editable | Sintaxis fuente simple y previsualización matemática; el cursor sigue funcionando sobre texto |

Se conserva el verificador exacto polinómico; este rediseño no añade un CAS general. El banco sigue teniendo 14 lecciones y 34 retos originales, con la correspondencia académica documentada en `ALINEACION_ACADEMICA.md`.

## Continuidad y pruebas

El progreso utiliza el mismo esquema y clave de almacenamiento que V5. No se cambia la audiencia de la demostración. Los recursos y la caché usan la versión 6.0.1 para renovar la presentación.

Resultado: 55 pruebas automatizadas aprobadas. Revisión en Chrome de las 14 lecciones a 320 px y de cinco pantallas a 320, 360 y 390 px, sin desbordamientos horizontales ni errores MathJax. Se comprobaron además la composición de ayudas dinámicas, teclado, respuestas, resultados y un laboratorio interactivo. Detalle y límites: `PRUEBAS.md`.

Capturas reales de esta revisión en `screenshots/`. Las limitaciones funcionales de la primera entrega siguen declaradas en `ALCANCE_Y_PENDIENTES.md`.
