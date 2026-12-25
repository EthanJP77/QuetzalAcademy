# Sistema de Diseño · Quetzal Academy V12 (`12.0.0`)

La capa visual V12 (`dist/v12.css`) evoluciona sobre `dist/v11.css` para ofrecer una experiencia clara, luminosa, precisa y accesible en modo claro predeterminado (blanco/turquesa) y modo oscuro opcional (grafito/turquesa).

## 1. Paleta y tokens principales

| Token | Modo Claro (`light`, predeterminado) | Modo Oscuro (`dark`) | Uso |
| --- | --- | --- | --- |
| `--bg` | `#f5fbfb` (refinado sobre `#f6fafb`) | `#0b151d` | Fondo general con gradiente atmosférico sutil |
| `--surface` | `#ffffff` | `#14222e` | Tarjetas, paneles, modales y controles |
| `--ink` | `#142a34` | `#ecf4f5` | Texto principal de alto contraste |
| `--muted` | `#4a606b` | `#9fb7be` | Metadatos, etiquetas secundarias y notas |
| `--accent` | `#007a76` | `#16bdb3` | Acción primaria, foco, progreso y marca |
| `--line` | `#d6e2e6` | `#253a47` | Divisores, bordes de tabla y contorno sutil |
| `--hm-0` .. `--hm-4` | `#e7f0f3` → `#006e6a` | `#1b2d3b` → `#5eead4` | Escala de 5 niveles del calendario de actividad (84 días) |

**Acentos cromáticos por disciplina:** se preservan los tokens de área (`matematicas`, `aplicadas`, `fisica`, `quimica`) definidos en `AREA_STYLES` (`schema-v11.js`) y `v11.css`, garantizando diferenciación inmediata en rutas, mapas y tarjetas.

**Tipografía:** Manrope local (`manrope-regular.woff`, `manrope-semibold.woff`, `manrope-extrabold.woff`) en `dist/assets/fonts/`, sin dependencias de CDN externos, con `font-variant-numeric: tabular-nums` en contadores, créditos y estadísticas.

## 2. Mascota robótica aviar Q-01 (`dist/js/ui/mascot-q01.js`)

Diseño geométrico original de Quetzal AAFI inspirado en las facetas de `dist/assets/quetzal-mark.png` (sin imitar mascotas externas).

| Estado (`mood`) | Color núcleo / acento | Expresión ocular | Movimiento | Contexto de uso |
| --- | --- | --- | --- | --- |
| `welcome` | `#2DD4CB` / `#14B8A6` | Abierta (`open`) | Flotación suave | Inicio y onboarding |
| `learning` | `#38BDF8` / `#0284C7` | Atenta (`attentive`) | Flotación suave | Perfil cognitivo y paleta `Ctrl+K` |
| `focus` | `#14B8A6` / `#007A76` | Concentrada (`focus`) | Flotación suave | Práctica guiada |
| `happy` | `#34D399` / `#10B981` | Sonriente (`smile`) | Flotación suave | Rachas y progreso parcial |
| `correct` | `#34D399` / `#059669` | Destello (`spark`) | Salto corto (`q01-hop`) | Respuesta correcta en sesión/serie |
| `error` | `#FBBF24` / `#D97706` | Curiosa (`curious`) | Inclinación suave (`q01-tilt`) | Diagnóstico de error y recuperación |
| `explaining` | `#818CF8` / `#6366F1` | Abierta (`open`) | Flotación suave | Pistas y diálogos docentes |
| `celebrating` | `#2DD4CB` / `#0EA5E9` | Destello (`spark`) | Salto corto (`q01-hop`) | Cierre de sesión o logro |
| `recovery` | `#5EEAD4` / `#0D9488` | Sonriente (`smile`) | Flotación suave | Recuperación de sesión guardada |

## 3. Componentes clave introducidos en V12

- **Paleta de búsqueda global (`Ctrl+K`):** modal accesible (`role="search"`) con filtrado instantáneo insensible a tildes sobre 15 carreras, 38 materias, 189 lecciones, 61 series y 29 laboratorios.
- **Grafo interactivo de dependencias (`dag-panel`):** columnas por semestre con nodos codificados por alcance DCB, leyenda diferenciada (`dot-official` sólida vs `dot-pedagogical` punteada) y panel de detalle `aria-live="polite"`.
- **Tarjeta de diagnóstico conceptual (`misconception-card`):** combina Q-01 en estado `error`, categoría detectada (`sign`, `units`, `factor2`, `domain`, `syntax`, `conceptual-distractor`) y píldoras de ruta de recuperación.
- **Hub de gamificación y perfil (`v12-hub-grid`):** racha flexible con contador de escudos, misiones diarias/semanales, mapa de calor de 84 días, perfil cognitivo (`Recordar`, `Comprender`, `Aplicar`), 12 insignias de competencia y panel de sincronización local opcional.
- **Laboratorios V12 (`labs-v12.js`):** lienzo SVG blanco limpio con cuadrícula turquesa sutil (`.08` opacidad), controles `range` etiquetados y bloque de estadísticas numéricas (`.viz-stats`).

## 4. Movimiento y accesibilidad (WCAG 2.2 AA como objetivo)

- **Movimiento reducido:** Todas las animaciones de Q-01 (`q01-float`, `q01-hop`, `q01-tilt`, `q01-pulse`, `q01-shadow-scale`) y transiciones respetan `@media (prefers-reduced-motion: reduce)` y la preferencia manual de la aplicación.
- **Navegación por teclado:** Enlace `.skip` visible al enfocar, foco visible (`outline` de alto contraste), atajo global `Ctrl+K` para búsqueda, `aria-pressed` en nodos del grafo y `aria-live="polite"` en retroalimentación de sesión, calculadora y detalle del grafo.
- **Semántica visual:** Cada estado de Q-01 incluye `role="img"` y `aria-label` descriptivo en español; las figuras SVG de laboratorio incluyen `role="img"` y `aria-label`.
- **Localización y contraste:** Todos los textos están en español claro; los pares texto/fondo en modo claro y oscuro priorizan legibilidad sostenida.

## 5. Breakpoints y rejilla responsiva (`320–1920 px`)

| Rango | Comportamiento principal |
| --- | --- |
| `320 px` – `390 px` | Una columna, cabecera compacta sin desborde horizontal, controles táctiles de altura cómoda, scroll horizontal contenido únicamente en columnas del grafo si aplica. |
| `768 px` | Transición a dos columnas en métricas y paneles de hub; laboratorio con selector accesible. |
| `1024 px` | Distribución completa de navegación de escritorio y paneles laterales. |
| `1366 px+` | `main#main` ampliado a `1180 px` para aprovechar pantalla sin diluir la línea de lectura. |
| `1700 px+` (`1920 px`) | `main#main` ampliado a `1320 px` manteniendo equilibrio visual y márgenes respirables. |
