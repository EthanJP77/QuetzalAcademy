# Quetzal V7.0.2 · Dirección artística e interacción

Revisión: 22 de octubre de 2026, Ciudad de México.

## Lectura de las cinco referencias

Se revisaron visualmente las fichas y capturas archivadas de Awwwards de los cinco proyectos. Las observaciones de esta tabla describen esas composiciones; la traducción a Quetzal es una decisión propia de diseño.

| Referencia | Observación visual | Aplicación original en Quetzal |
|---|---|---|
| [Why Zero](https://www.awwwards.com/sites/why-zero) | Escena envolvente con profundidad, objeto central y controles pequeños; la ficha documenta narrativa e interacciones por etapas | El ascenso se convierte en un momento escénico con apertura de trazos, aparición del emblema y texto secuenciado. SVG y CSS mantienen acotado el costo visual |
| [Fingerspelling.xyz](https://www.awwwards.com/sites/fingerspelling-xyz) | Una mano protagonista, título expresivo y una acción grande; jerarquía muy concentrada | Un único espacio de ejercicio: enunciado, fórmula, entrada y comprobación. La retroalimentación aparece junto al trabajo del estudiante |
| [Nod Coding Bootcamp](https://www.awwwards.com/sites/nod-coding-bootcamp) | La geometría forma parte de la identidad y de la ilustración; conviven formas de gran escala con texto breve | Un vocabulario de trazos ascendentes emparejados, inspirado en los ángulos de las alas del quetzal, conecta inicio, galería y celebraciones |
| [Project Schoolkrant](https://www.awwwards.com/sites/project-schoolkrant) | Las tareas se reconocen como etapas de un pequeño mundo de aprendizaje, con objetos y personajes identificables | La ruta conserva capítulos numerados y el progreso se expresa como una colección de emblemas. La colección permite explorar el objetivo de cada división |
| [Duck English](https://www.awwwards.com/sites/duck-english) | Mucho espacio, tipografía con carácter y un personaje que concentra la identidad; acentos cromáticos localizados | El quetzal oficial protagoniza las insignias y el ascenso. Títulos con serif, fondo tinta, superficies de estudio claras y acentos jade medidos |

La experiencia 3D en vivo de Why Zero permaneció en 99% de carga en este navegador. Fingerspelling mostró su entrada, pero no se completó una actividad con webcam. No se afirma una auditoría completa de interacción, accesibilidad, rendimiento o móvil de los cinco sitios. La referencia visual se apoyó en el archivo de Awwwards; no se copiaron sus imágenes, personajes, componentes distintivos ni código en la aplicación o en esta distribución.

## Sistema propio

- **Trazos de alas:** líneas originales emparejadas, con los ángulos ascendentes de la marca. El logotipo aportado se incorpora intacto como imagen; no se deforma ni se reconstruye.
- **Inicio:** tipografía más expresiva, firma lineal de alas y un pequeño estudio de la derivada que responde al control táctil. La pendiente de la tangente es siempre el doble de la abscisa en la curva cuadrática mostrada.
- **Ejercicios:** superficie de trabajo única, sin columna lateral. Franja compacta y persistente con rango y número de pregunta; botones táctiles claros. El simulacro incorpora reloj y rango en esa misma franja.
- **Colección:** una galería principal con cinco divisiones, cinco subrangos, anterior/siguiente y una vista previa de cada celebración. La colección completa también puede desplegarse.
- **Emblemas:** cinco estructuras de marco y 25 combinaciones de plumas, marcas y adornos. Bordes metálicos, grabados, coronas y placas evolucionan; las superficies de la aplicación conservan colores planos.
- **Celebraciones:** apertura escalonada de alas, revelado del emblema, doce fragmentos geométricos de una sola emisión y entrada del texto. El botón de salida está disponible desde el inicio.

## Movimiento y accesibilidad

Las transiciones de pantalla duran aproximadamente 250–600 ms. La ceremonia se desarrolla en unos 1.6 s, sin espera obligatoria. Las respuestas no reinician la animación de entrada del ejercicio. No se añadieron animaciones de partículas continuas, audio, WebGL ni dependencias externas.

La hoja de estilos respeta `prefers-reduced-motion`: desactiva animaciones y transiciones y oculta los fragmentos decorativos. Esta regla está implementada; falta comprobar la preferencia del sistema en un Android físico. Los modales aíslan el contenido de fondo con `inert`, admiten Escape y restauran el foco. Al llegar al último emblema, el foco vuelve al subrango seleccionado si el control siguiente queda desactivado.

## Continuidad académica y técnica

Se conservan las 14 lecciones, los 34 retos originales, las cuatro modalidades y la verificación exacta polinómica. La notación académica sigue usando TeX/MathJax local, también en las variables insertadas en la prosa. La entrada editable mantiene sintaxis simple y previsualización compuesta.

Los XP y respaldos mantienen el esquema de almacenamiento de V5. La vista previa de celebraciones no altera el progreso. La audiencia del sitio permanece privada para su propietario. `experience.js` y `experience.css` contienen la galería, los trazos y la coreografía; los recursos se versionan como 7.0.2.

El resultado es una implementación propia inspirada en principios de composición e interacción. No se afirma haber alcanzado una evaluación o premio de Awwwards. La rapidez y la calidad de animación en Android requieren medición en hardware físico.
