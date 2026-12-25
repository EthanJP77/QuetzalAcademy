# Pruebas de Quetzal Academy V9

Fecha: 23 de octubre de 2026. Navegador real: Chrome de escritorio, con la aplicación dentro de un iframe de viewport CSS controlado. No se utilizó una imagen de interfaz ni un mockup. No se emuló el sistema operativo Android.

## Resultados reproducibles

| Comprobación | Resultado | Alcance |
| --- | --- | --- |
| `npm test` | 99/99 aprobadas | Parser, cálculo, dominios, equivalencia exacta, XP, repaso, respaldos, contenido, mapas, modelos, arte y PWA |
| `python3 scripts/check_science_content.py` | 32 resultados independientes aprobados | Resultados numéricos de ciencias conservados de V8 y conversiones SI |
| `node scripts/export_crests_v9.mjs` | 25 SVG + galería generados | Coordenadas finitas, límites, referencias e IDs únicos |
| Corpus MathJax real | 1,920 expresiones únicas; 0 errores de TeX | Lecciones, preguntas, guías y serie; página de QA renderizada en Chrome |
| Adaptabilidad | 60 estados sin desbordamiento del documento | 12 pantallas × viewports de 320, 360, 390, 412 y 768 px |
| Modelos nuevos | 6/6 responden al control | Se observó cambio del valor del control y de la descripción de la gráfica |
| Contrastes de tokens principales | 5.42:1 a 14.77:1 | Seis pares calculados; no constituye auditoría WCAG completa |

En el viewport de 768 px, Chrome reservó espacio de scrollbar y el ancho interior medido fue 753 px. El informe conserva esos valores reales en `BROWSER_QA_V9.json`.

## Escenarios completos observados

1. **Estudiante nuevo.** Inicio → Materias → Aeroespacial 2021 → marcar Cálculo y Geometría Analítica → abrir la materia → lección. El plan conservó la selección. También se cotejó la navegación al séptimo semestre y sus materias sin rutas ficticias.
2. **No entendió derivadas.** Desde cero → fragmentos progresivos → comprobación conceptual → dibujo específico → ejemplo de cuatro pasos → práctica. Se resolvieron una opción múltiple, construcción del cociente incremental por bloques y derivada libre. La sesión terminó con tres respuestas y 110 XP, incluidos desafío diario y cierre de lección.
3. **Preparar examen.** Practicar → seleccionar CDI → iniciar simulacro → responder dos preguntas → anterior/siguiente → recargar. El reloj continuó y la expresión se conservó. Durante el examen hubo cero paneles de retroalimentación. Se entregaron dos respuestas y ocho vacías: resultado 20%, 2/10; diez revisiones al terminar. Repasar mis errores inició una sesión.
4. **Resolver serie.** Se completaron cuatro problemas, seis pasos cada uno: sombra (Resolver conmigo), cono (Desde cero), papalote (Yo lo intento) y jardín (Yo lo intento). Se utilizaron opciones, fracciones, números, expresiones libres equivalentes, una respuesta incorrecta y una pista. Se comprobaron resultado, interpretación y comprobación. Los doce problemas y 84 claves están cubiertos por pruebas matemáticas; no se afirma haber recorrido los 72 pasos en UI.
5. **Ascenso real.** Tras una lección completa y el primer paso de sombra, el progreso alcanzó 130 XP. Apareció la celebración Bronce II. Se conservó el nuevo rango y continuó el ejercicio. Las previsualizaciones de la galería se distinguen del progreso ganado.
6. **Herramientas y retorno.** En el tercer paso de sombra se escribió `2/3`, se abrió la calculadora y se evaluó `3!+sin(30)` en DEG: 6.5. MS → limpiar → MR → calcular devolvió 6.5. Volver a la serie conservó la fracción y la pista. Se comprobó además buscar cadena en Formulario, alternar favorito y filtrar solo guardadas. Se completó el problema y se revisó su interpretación física.

## Teclado

Se comprobó el ciclo abrir → ocultar → recuperar cinco veces consecutivas, y una sexta apertura para escribir `2*x`, ocultar y comprobar. La respuesta correcta bloqueó la edición y dejó el botón de continuar disponible. La inserción usa `setRangeText`: también se verificó escribir `12+4`, colocar el cursor después del primer dígito, insertar `*` y obtener `1*2+4`, cuyo resultado fue 6. El teclado nativo de Android y su convivencia con los insets del sistema requieren prueba física; no se certifican a partir del iframe.

## Matemática y dominios

Las nuevas pruebas contrastan los resultados con modelos temporales, diferencias centrales, completar cuadrados, geometría, conservación de energía, leyes de Ohm/Kirchhoff y escalamiento cúbico. No se acepta equivalencia por coincidencia en unos puntos. El verificador simbólico admite polinomios racionales; rechaza divisiones por variables que cambian el dominio y funciones no soportadas en esa modalidad. La calculadora sí evalúa funciones numéricas mediante su parser seguro.

## Offline

Las pruebas del service worker ejecutan el archivo real con una red que falla: navegación desde la copia de index, código de series, fuente y MathJax desde la misma caché. Se comprueba instalación/actualización y que se preserven cachés ajenas. Los archivos de precarga existen. Esto no sustituye una prueba de modo avión en Android ni valida el acceso offline de la capa de autenticación del alojamiento. Los PDFs externos necesitan conexión.

## Accesibilidad y rendimiento

Se revisaron foco visible, etiquetas, cinco destinos móviles, tamaños táctiles, salida de modales y texto de resultados. Movimiento reducido está implementado en CSS. No se ejecutaron sesiones con lectores de pantalla ni mediciones de FPS/batería en teléfonos de gama media. La aplicación usa SVG/CSS, fuentes locales y ningún motor 3D nuevo; no se promete una cifra de rendimiento no medida.

## Incidencias corregidas en QA

- Una regla heredada de portada reducía el ave a un símbolo diminuto; se aisló la geometría y se recuperó su tamaño.
- La observación de sombra mostraba relaciones y velocidades antes de la pregunta; se reservaron para la resolución.
- La tira horizontal de 25 laboratorios era difícil de recorrer; en móvil se sustituyó por un selector nativo etiquetado.
- Se separaron dos etiquetas que se superponían en cadena; se aumentó el tamaño de rótulos matemáticos.
- Los títulos con saltos ocultos y el nombre de la calculadora heredaban capitalización inadecuada; se simplificaron.
- Controles y patrones SVG repetidos recibieron IDs únicos para no interferir al abrir una ayuda junto al modelo.

## Repetir la validación

Ejecuta los comandos del README, sirve `dist/` y abre `__qa.html` y `__math-qa.html`. Repite los seis escenarios con un progreso nuevo o un respaldo de prueba. Antes de publicar, retira ambas páginas de QA. `RESULTADO_AUTOMATIZADO_V9.txt`, `BROWSER_QA_V9.json` y las capturas reales acompañan este reporte.
