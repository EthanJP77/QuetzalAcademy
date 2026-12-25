# Sistema visual V9 · Quetzal Academy

## Idea

Una mesa de estudio editorial y un ave que crece. El contenido académico tiene prioridad; el protagonismo escénico se reserva para el rango. El logotipo de cabecera es el PNG oficial sin deformación. El ave de los emblemas se trazó de esa geometría y se colorea como arte de progresión, sin sustituir el logotipo institucional.

## Fundamentos

| Token | Valor | Uso |
| --- | --- | --- |
| Tinta | `#0d2027` | Fondo principal |
| Superficie | `#142b32` | Contexto secundario |
| Papel | `#f1f0e5` | Ejercicios y ejemplos |
| Texto | `#eef2e8` | Lectura sobre tinta |
| Texto secundario | `#a6b6b5` | Orientación y metadatos |
| Jade claro | `#b9e4cb` | Acciones y progreso |
| Verde de papel | `#18382e` | Texto académico sobre papel |
| Borde | `#31474b` | Separaciones discretas |

Tipografía: Manrope, almacenada localmente en tres pesos; licencia SIL Open Font License en `dist/assets/fonts/OFL.txt`. Matemáticas: MathJax local en SVG; fracciones, radicales, matrices y exponentes reales. Los rótulos de las gráficas también se componen con el motor matemático.

Escala: texto13–15 px, títulos móviles29–34 px; filas táctiles de42–54 px. Ritmo principal8/16/24/32 px, con ajustes ópticos en diagramas y emblemas. En móviles, cinco destinos con icono y etiqueta. Los seis apartados de una materia usan una sola fila contextual; las funciones avanzadas se muestran mediante detalles desplegables.

## Composición

- Inicio: una acción principal para continuar, emblema y tres tareas claramente nombradas. El catálogo completo vive en Materias.
- Materias: plan/semestre o área; los cursos sin correspondencia no tienen una ruta inventada.
- Aprendizaje: un fragmento activo; lo anterior se conserva plegado. Idea, ejemplo y práctica son etapas diferenciadas.
- Series: enunciado, contexto plegable, observación, paso activo, entrada y comprobación. Una solución completa requiere elegir esa modalidad; no otorga XP.
- Herramientas: formulario, calculadora y laboratorio. En móvil, el laboratorio se elige mediante un selector nativo etiquetado.
- Perfil: esfuerzo, dominio, colección, logros y datos. Las previsualizaciones de rango indican que no modifican XP.

## Movimiento

Entradas de pantalla de280 ms, estados de respuesta de350 ms y despliegue de plumaje de aproximadamente850–1,000 ms. Las divisiones añaden luz y más partículas que los subrangos. Los ojos y cristales solo varían lentamente en opacidad. No hay un motor3 Dni filtros de desenfoque costosos en el arte de rango. `prefers-reduced-motion: reduce` anula animaciones, transiciones y desplazamiento suave mediante CSS.

## Accesibilidad

Se mantienen etiquetas, foco visible, retorno al contexto y navegación por teclado. Los modales atrapan Tab, permiten Escape, restauran foco y vuelven inerte el contenido de fondo. La opción de reducir movimiento está implementada; no se certificó en un lector de pantalla real ni en Android físico. Los diagramas tienen descripciones y relaciones cuantitativas fuera del color. No se comunica un resultado solo con rojo/verde.

Se comprobó ausencia de desbordamiento del documento en60 estados de pantalla y cinco anchos. Las expresiones extensas se contienen y permiten desplazamiento local cuando es necesario; no se fragmentan símbolos. No se afirma una auditoría WCAG completa.

## Referencias de dirección artística

La revisión visual archivada de los cinco proyectos está en `REDISENO_V7.md`. En V9 se volvió a consultar el estudio de Waaark sobre Nod y el caso de DEPT sobre Fingerspelling, además de la presentación de Project Schoolpaper y Duck English. Las cinco fichas de Awwwards no respondieron al lector web durante esta ejecución; no se afirma una segunda auditoría interactiva completa.

| Referencia | Principio trasladado | Decisión original V9 |
| --- | --- | --- |
| Why Zero | Momento escénico y secuenciación | Ascenso del quetzal, reservado al logro |
| Fingerspelling.xyz | Aprender haciendo y corrección cercana | Un paso matemático activo, respuesta y retroalimentación |
| Nod Coding Bootcamp | Identidad coherente con tipografía y movimiento | Manrope, tinta/papel/jade y geometría del quetzal |
| Project Schoolkrant | Tareas reconocibles dentro de una experiencia | Cinco destinos y etapas de aprendizaje explícitas |
| Duck English | Personalidad concentrada en un protagonista | El ave oficial como centro de la progresión |

No se copiaron imágenes, personajes, componentes distintivos ni código de esas referencias. No se afirma haber obtenido una evaluación o premio de Awwwards.

Fuentes: [Nod, estudio de Waaark](https://tympanus.net/codrops/2024/11/26/case-study-nod-coding-bootcamp/), [Fingerspelling, DEPT](https://www.dept.global/en-au/case/a-pioneering-approach-to-teaching-the-sign-language-alphabet/), [Project Schoolpaper](https://www.behance.net/gallery/45161993/Project-Schoolpaper), [Duck English, agencia](https://thefirstthelast.agency/work/duck-english).

Contrastes calculados de seis pares principales: texto/tinta14.77:1; secundario/tinta7.96:1; texto/papel11.15:1; botón jade9.31:1; texto claro/verde8.80:1; secundario/papel5.42:1. Estos cálculos verifican tokens, no todos los estados de cada componente.
