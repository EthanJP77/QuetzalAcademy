# Catálogo de fuentes académicas de DCB

Quetzal Academy consulta fuentes públicas de la División de Ciencias Básicas de la Facultad de Ingeniería, UNAM. Es una iniciativa estudiantil independiente. Un enlace a un documento institucional no constituye autorización para redistribuirlo ni aval institucional de esta aplicación.

El archivo `dist/data/dcb-catalog.json` es un índice verificable de procedencia, no una copia del sitio ni un repositorio de PDFs. Los documentos se abren en su fuente original y necesitan conexión. El contenido didáctico propio de la aplicación se identifica y mantiene por separado.

## Método reproducible

1. Consultar exclusivamente las páginas oficiales de las coordinaciones de [Matemáticas](https://dcb.ingenieria.unam.mx/coordinaciones/matematicas/), [Ciencias Aplicadas](https://dcb.ingenieria.unam.mx/coordinaciones/ciencias-aplicadas/), [Física y Química](https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/) y los [temarios de Química](https://dcb.ingenieria.unam.mx/coordinaciones/fisica-quimica/quimica/quimica-temarios/).
2. Seguir las páginas de asignaturas enlazadas por esas coordinaciones. Registrar los materiales según sus etiquetas y contexto editorial: programa, series, exámenes, formularios, libros o apuntes, videos y otros materiales.
3. Expandir como máximo un nivel adicional las páginas oficiales de programas, series y exámenes. No entrar a plataformas de diagnóstico, cuentas personales ni sistemas autenticados. No realizar un rastreo recursivo general.
4. Comprobar los enlaces institucionales con HTTP HEAD; cuando el servidor rechaza ese método con 403 o 405, intentar una solicitud GET parcial. Registrar la fecha, URL final, estado HTTP y tipo de contenido. Los enlaces externos conservan su procedencia pero se marcan como listados en la fuente, sin afirmar su disponibilidad.
5. Descargar privadamente los programas enlazados y leer sus primeras páginas con `pypdf`. Cuando son imágenes o tienen una codificación ilegible, aplicar OCR a la primera página con Poppler y Tesseract, si están instalados. Conservar encabezados de temas, el método de lectura y las transcripciones visuales expresamente indicadas; una lista vacía no significa que la asignatura carezca de temario. La extracción automática no sustituye la consulta del programa original.

Se limitan las conexiones simultáneas a cuatro y cada descarga a 12 MB. Los originales y los extractos de trabajo permanecen fuera de `dist/`.

```bash
python3 scripts/index_dcb_sources.py --cache /tmp/quetzal-dcb-cache --output dist/data/dcb-catalog.json
```

Dependencias del indexador: Python 3, `lxml` y `pypdf`. Poppler (`pdftoppm`) y Tesseract son opcionales para el OCR. El uso ordinario de la aplicación no necesita Python. La caché diaria evita repetir solicitudes innecesariamente; para una comprobación nueva se puede indicar otra carpeta de caché.

## Esquema

- `courses`: identificador estable, nombre oficial, coordinación, página de origen, programa, estado, temas extraídos y referencias a recursos.
- `resources`: etiqueta original, clasificación, asignaturas a las que se atribuye, URL original, página donde se encontró, fecha de comprobación, estado HTTP, URL final y tipo MIME.
- `sourcePages`: respuesta de las páginas iniciales.
- `counts`: cantidades calculadas a partir de los registros, sin estimaciones.
- `limits`: límites que la interfaz debe comunicar.

Los estados distinguen `ok` (respuesta HTTP satisfactoria), `unavailable` (respuesta de error), `unverified` (no se pudo completar la comprobación) y `external-source-listed` (enlace externo publicado por DCB, sin comprobación independiente). Un HTTP 200 confirma acceso al recurso, no la corrección matemática de todos sus ejercicios.

## Cobertura y límites

El catálogo identifica 38 variantes publicadas: siete de Matemáticas, nueve de Ciencias Aplicadas, dieciséis de Física/Termodinámica y seis de Química/Biología. Incluye programas de distintos planes y carreras; no son 38 asignaturas obligatorias de una sola carrera. Los laboratorios y portales de evaluación no se cuentan como cursos adicionales. La página de Dibujo agrupa Dibujo, Representaciones Gráficas y Dibujo Industrial; se conservan sus programas diferenciados y se identifica cuál es el principal. No se indexan documentos administrativos, horarios ni portales de diagnóstico autenticados.

La sección general de Química proporciona recursos para Química. No se atribuyen automáticamente sus exámenes a Biología, Química Orgánica o Química Inorgánica. Esas variantes se incorporan con el programa específico que la página oficial enlaza.

El enlace de Cómputo publicado por DCB devolvió 404 durante la investigación. Por ello no se presenta un inventario inventado de esa coordinación. Tampoco se afirma que el catálogo abarque todos los materiales que pudieran existir fuera de las páginas consultadas.

La fecha de comprobación corresponde a `America/Mexico_City`; la zona se registra en `checkedTimeZone`. Las cantidades exactas se encuentran en `counts` dentro del JSON. Los recursos no verificados o no disponibles permanecen registrados para que la interfaz pueda mostrar su estado con transparencia.

## Verificación técnica del indexador

Se comprobó la compilación Python y se ejecutaron nueve casos dirigidos: restricción exacta de dominio UNAM, exclusión de un dominio con sufijo engañoso, exclusión de calendarios y portales de diagnóstico, distinción entre recomendaciones docentes y programas, reconocimiento del programa real, URLs con espacios, encabezados que se parten en dos líneas y cuadros de temario con columnas separadas. Los nueve casos fueron satisfactorios.

Estas comprobaciones validan el indexador y su procedencia. Las pruebas de la aplicación y la revisión pedagógica de las actividades originales se documentan por separado.
