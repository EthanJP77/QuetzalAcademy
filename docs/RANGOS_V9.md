# Quetzal Academy — Plumaje V9

## Concepto

El ave es el emblema. Las alas, la cabeza y la cola del quetzal oficial dominan la composición; su ancho crece de 244 a 288 unidades sobre un lienzo de 360. No se encierra un logotipo pequeño dentro de un escudo. El plumaje secundario prolonga sus diagonales y deja respirar los espacios negativos.

La silueta central se trazó del archivo `dist/assets/quetzal-mark.png`, conservando su proporción y sus diez piezas y espacios. Se simplificaron los escalones del raster con una tolerancia aproximada de 1,25 píxeles de la fuente de 360 × 256. Es una interpretación vectorial para los rangos; la marca oficial continúa utilizando el recurso original. Los ornamentos son originales. No se copió arte de videojuegos.

## Cinco composiciones

| División | Estructura | Material y ave | Evolución de I a V |
| --- | --- | --- | --- |
| Bronce | Alas abiertas, plumas sencillas y apoyo en chevrón | Cobre cálido; de tostado a cobre claro | 1–5 pares de plumas, cresta progresiva, cola en abanico y segundo chevrón |
| Plata | Alas articuladas con nervaduras y arco abierto superior | Plata azulada; ave cada vez más clara | 2–6 pares de plumas, cresta escalonada, colas separadas y arco más amplio |
| Oro | Abanico solar, rayos y collar angular | Oro mate con cantos claros | 3–7 pares de plumas, mayor corona, 7–15 rayos y cola larga |
| Platino | Plumas facetadas y órbitas incompletas | Platino, agua y jade pálido | 3–7 pares de cristales, 1–3 satélites por lado, corona y cola ampliadas |
| Ónice | Manto oscuro, eclipse roto y acentos de jade | Carbón azulado; ave verde luminosa | 4–8 pares de plumas, eclipse creciente, gemas y constelación; V incorpora el cenit |

Cada subrango tiene una silueta distinta: cambia el número y extensión de plumas, la cresta y la cola. También cambia el material del ave dentro de cada división. El color no es el único indicador del ascenso. El nombre escrito y el subrango acompañan al emblema en la interfaz.

## API

```js
import {crest, crestInfo} from './js/crests-v9.js';
crest(24, {size: 'hero', idPrefix: 'reward'});
// SVG autónomo de Ónice V
crestInfo(24);
// {index:24, tier:4, sub:4, division:'Ónice', numeral:'V', ...}
```

El índice empieza en cero. Se limita al intervalo 0–24; valores no finitos se convierten en Bronce I. Los tamaños admitidos son `mini`, `small`, `normal`, `large` y `hero`. Los demás tamaños recurren a `normal`. Cada invocación genera identificadores únicos, incluso si se repiten rango y prefijo. El SVG incluye un título accesible con el nombre completo.

El sistema sólo dibuja el rango solicitado. No otorga XP, no cambia umbrales y no altera el progreso almacenado. La lógica de progreso existente debe elegir el índice.

## Movimiento

Incluir `dist/crests-v9.css`. Las alas y la cola sólo se despliegan durante una celebración explícita:

```html
<div class="crest-reveal"><!-- crest(...) --></div>
<div class="crest-reveal division"><!-- ascenso de división --></div>
```

Para repetir una celebración, se debe insertar el nuevo emblema en su contenedor de celebración. El estado de reposo sólo tiene variaciones lentas de opacidad en ojos y cristales; no rota ni mueve permanentemente la insignia. Los despliegues usan transformaciones y opacidad, sin partículas Canvas, filtros de desenfoque ni dependencias. `prefers-reduced-motion: reduce` desactiva todas las animaciones.

## Galería y exportación

```sh
node scripts/export_crests_v9.mjs
```

Genera 25 archivos autónomos en `dist/assets/ranks/`, además de `gallery.svg` y la página `dist/rangos.html`. La página adapta la galería a cinco, tres o dos columnas según el ancho y permite repetir el despliegue de cada rango. La galería muestra los 25 nombres y emblemas sobre el azul marino del producto. Los SVG no requieren imágenes, fuentes ni peticiones de red.

## Verificación reproducible

El exportador valida que todas las coordenadas de los trazados sean finitas y estén dentro del límite numérico del lienzo, que todas las referencias SVG existan, que no haya IDs repetidos y que dos invocaciones con el mismo prefijo sigan siendo independientes. También prueba los índices inválidos. Todos los segmentos se construyen con comandos explícitos; no se concatenan coordenadas sin separadores.

La galería fue inspeccionada mediante rasterización para comprobar proporciones y siluetas. PyMuPDF no representa los gradientes de esta exportación, por lo que esa rasterización no sirve para aprobar el color. La revisión final de materiales debe hacerse en un navegador real junto con la interfaz. La legibilidad a 40 píxeles depende de preservar el contraste y acompañar el emblema con la etiqueta textual del rango.

## Límites

Son emblemas vectoriales deliberadamente geométricos, no esculturas 3D ni ilustraciones raster hiperrealistas. La respuesta a movimiento reducido está implementada en CSS; la intensidad y el momento de cada celebración los decide la interfaz. Los SVG de la galería muestran el sistema visual y no acreditan que se haya alcanzado ningún rango.
