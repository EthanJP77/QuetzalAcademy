# Verificación de la entrega · V8.0.2

Fecha de trabajo: 22 de octubre de 2026, Ciudad de México. Los registros de ejecución pueden usar UTC del día siguiente.

## Automáticas

`npm test` ejecuta pruebas de calculadora, parser, seguridad de cadenas, equivalencia polinómica exacta, integridad del banco, progresión, migración de respaldos, catálogo, modelos numéricos, interfaz generada y recursos PWA. El resultado exacto está en `RESULTADO_AUTOMATIZADO.txt`.

Se comprueban 36 respuestas numéricas de matemáticas mediante operaciones independientes de sus soluciones almacenadas y una expansión por coeficientes exactos. `scripts/check_science_content.py` recalcula por separado las 32 respuestas numéricas de ciencias, incluyendo conversiones de unidades. No es una revisión externa independiente: es verificación de desarrollo con cálculos distintos.

Los nuevos ensayos verifican conservación de energía, fuerza/momentos, suma de probabilidades, conservación atómica, ley de Coulomb, gas ideal, emisión del hidrógeno y convergencia numérica. También impiden aceptar cero por error en magnitudes cuánticas, prueban porcentajes y limitan las coordenadas de emblemas para evitar concatenaciones que saquen la figura del lienzo.

## Navegador real Chrome

Se usó el servidor de desarrollo y un iframe con viewport CSS de teléfono; no un dispositivo Android emulado ni físico.

| Ensayo | Resultado observado |
|---|---|
| 83 lecciones a 320 px, explicación Normal | Fórmulas presentes, cero errores MathJax detectados, sin desbordamiento del documento |
| 83 lecciones a 320 px, explicación Desde lo más básico | Mismo resultado; bloque básico presente en cada unidad |
| 38 páginas de materia | Unidades y cinco secciones accesibles, sin desbordamiento |
| 19 laboratorios | Controles modifican el modelo y sus resultados; el selector conserva el desplazamiento dentro de su propia franja |
| Optimización en los dos extremos | Áreas iguales por simetría; un paso interior cambia el área como corresponde |
| Sesión de complejos | Tres reactivos resueltos, finalización y 110 XP de sesión en un día de inicio, incluidos bonus diario y lección |
| Teclado | Cinco ciclos abrir/escribir/ocultar; recuperable; respuesta conservada al recargar |
| Calculadora y regreso | `sqrt(169)` dio 13; al volver a la práctica se conservó la respuesta 13 |
| Bloques y expresión libre | Cociente incremental construido por bloques; `x+x` aceptado como derivada equivalente a `2x` |
| Respuesta ya correcta | Campo de texto en solo lectura y teclado deshabilitado para no alterar una respuesta calificada |
| Ascenso ganado | Bronce II a 130 XP, con celebración y emblema |
| Simulacro por materia | Física experimental: seis preguntas, nueve minutos; respuesta 15 recuperada tras recargar y reloj continuando; entrega 1/6 produjo 17% y revisión posterior |
| Biblioteca | Filtro por Estática: 60 resultados iniciales y 97 tras Mostrar 60 más; notas y marca de trabajado se conservaron al recargar |
| Formularios | Filtro Cálculo Vectorial, favorito y Solo guardadas mostraron una relación; sin errores de notación |
| Figuras científicas | Inspección visual de los 12 PNG de trabajo; correcciones de posición de etiquetas antes de exportar los SVG |

Los registros de las dos rondas de 83 lecciones se incluyen en `BROWSER_QA.json`. Las capturas son reales, sin reconstrucción de interfaces; las móviles muestran el entorno de medición.

## Límites de verificación

No se certificaron instalación PWA o arranque sin red en Android físico, TalkBack, tacto, diálogo de impresión ni descarga/importación de archivos de extremo a extremo. El navegador remoto no devolvió el evento de descarga dentro del plazo. Se verificó la estructura del respaldo y su migración con pruebas de código; no se presenta ese intento de descarga como prueba aprobada.

Los 1,006 recursos accesibles se comprobaron por HTTP; eso no significa leer ni validar todos sus ejercicios. La aplicación precarga sus propios archivos, pero no los PDFs externos. No se ejecutó una auditoría Lighthouse ni una certificación WCAG.
