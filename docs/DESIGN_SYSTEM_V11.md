# Sistema de Diseño · Quetzal Academy V11 (`11.0.0`)

Identidad original de **Quetzal AAFI**: claridad luminosa para estudiar durante sesiones largas, color con propósito académico, cero aspecto de panel administrativo y modo oscuro opcional de grafito con paridad total de contraste y componentes. No imita la mascota ni los recursos de terceros.

## 1. Tokens de color

### Modo Claro (predeterminado)

| Token | Hex | Uso |
| --- | --- | --- |
| `--bg` | `#F6FAFB` | Lienzo global (niebla blanca fresca) |
| `--surface` / `--paper` | `#FFFFFF` | Tarjetas, sidebar, lecciones, modales |
| `--surface-soft` | `#EEF6F7` | Fondos secundarios, chips, ecuaciones, track de progreso |
| `--text` / `--ink` | `#142A34` | Texto principal y encabezados |
| `--text-secondary` | `#3F5966` | Prosa de lectura y descripciones |
| `--muted` | `#55707D` | Metadatos, etiquetas auxiliares |
| `--border` | `#D5E4E9` | Bordes suaves de tarjetas y separadores |
| `--border-strong` | `#B6CED6` | Controles de formulario y botones secundarios |
| `--primary` | `#007A76` | Turquesa Quetzal accesible (acciones primarias, enlaces activos) |
| `--primary-hover` | `#006662` | Estado hover de acciones primarias |
| `--accent` | `#16BDB3` | Acento turquesa brillante (degradados de progreso, foco) |
| `--accent-soft` | `#E3F7F5` | Fondo suave de navegación activa y chips |

### Modo Oscuro opcional (`html[data-theme="dark"]`)

| Token | Hex | Uso |
| --- | --- | --- |
| `--bg` | `#0D1720` | Lienzo grafito profundo |
| `--surface` | `#14222E` | Tarjetas y sidebar |
| `--paper` | `#172735` | Lecturas y héroe principal |
| `--surface-soft` | `#1A2C3B` | Chips, fórmulas, cajas de soporte |
| `--text` | `#F1F6F9` | Texto principal |
| `--text-secondary` | `#C5D6E1` | Prosa de lectura |
| `--muted` | `#9EB6C4` | Metadatos |
| `--border` | `#283F50` | Bordes suaves |
| `--primary` / `--accent` | `#16BDB3` / `#2DD4CB` | Turquesa de alto contraste sobre grafito |

### Acentos por área académica

- **Matemáticas**: `#008B87` (oscuro: `#2DD4CB`) · símbolo `∑`
- **Ciencias aplicadas**: `#0284C7` (oscuro: `#38BDF8`) · símbolo `↗`
- **Física**: `#D97706` (oscuro: `#FBBF24`) · símbolo `λ`
- **Química y biología**: `#E04F5F` (oscuro: `#FB7185`) · símbolo `◌`

### Arranque sin destello de tema

`dist/index.html` y `dist/rangos.html` ejecutan un script síncrono mínimo en `<head>` que lee `localStorage["quetzal-academy-v5"].workspace.theme` (`"light"`, `"dark"` o `"system"`), resuelve `prefers-color-scheme` si aplica y asigna `data-theme`, `style.colorScheme` y `<meta name="theme-color">` antes del primer pintado.

## 2. Tipografía y escala

- Familia local: **Manrope** (`400`, `600`, `800`), servida desde `dist/assets/fonts/` sin CDNs externos (con `font-display: swap` y licencia `OFL.txt`).
- Encabezados `h1`: `clamp(2rem, 4.2vw, 3rem)`, peso `800`, interlineado `1.14`, tracking `-0.028em`.
- Cuerpo de lectura: `15px–16px`, interlineado `1.55`, ancho máximo de línea `66ch`.
- Fórmulas: MathJax TeX→SVG local (`dist/vendor/mathjax-tex-svg.js`) con `overflow-x: auto` en `mjx-container` para evitar desbordamiento en móvil.

## 3. Componentes clave

- **Shell adaptativo**: barra lateral fija (`264px`) en `>= 1024px` con marca, 5 rutas, selector `Claro / Oscuro / Sistema` y tarjeta de rango/racha/meta diaria; barra superior compacta + navegación inferior de 5 destinos en `< 1024px`.
- **Controles táctiles**: `.btn.primary` con elevación 3D sutil (`box-shadow: 0 4px 0 var(--primary-shadow)`), altura mínima `46px`, transiciones breves respetando `prefers-reduced-motion` y el ajuste manual `data-motion="reduce"`.
- **Iconos y emblemas**: tamaños explícitos en `.icon` (`16–26px`) y `.badge` (`tiny: 30px`, `small: 64px`, `normal: 88px`, `hero-badge: 132px`). Identidad de rango basada exclusivamente en los 25 emblemas vectoriales propios en `crests-v9.js`.
- **Gráficas SVG de laboratorio**: lienzo claro de alto contraste con `.axis { fill: none; stroke: #94a3b8; }` y `.curve { fill: none; stroke: #007a76; }` para trazos limpios sin rellenos accidentales.
- **Accesibilidad**: enlace `.skip` oculto hasta `:focus`, `:focus-visible` de `2.5px` con offset `3px`, `role="progressbar"`, `role="dialog"`, `aria-pressed`, `aria-current="page"` y `aria-live="polite"` en respuestas de ayuda y vista previa matemática.

## 4. Breakpoints verificados

| Viewport | Layout | Comportamiento verificado |
| --- | --- | --- |
| `1440×900` | Desktop amplio | Sidebar `264px` completa sobre el pliegue + 2 columnas en Inicio, Expedición y Calculadora |
| `1024×768` | Desktop compacto | Sidebar activa, `0px` desbordamiento |
| `768×1024` | Tablet | Topbar + bottom-nav, rejillas adaptativas, `0px` desbordamiento |
| `390×844` | Móvil estándar | Topbar compacta, tarjetas apiladas, `0px` desbordamiento |
| `320×700` | Móvil estrecho | Oculta subtítulo de marca y sublínea XP en chip superior, `0px` desbordamiento |
