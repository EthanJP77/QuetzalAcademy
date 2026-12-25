# Quetzal Academy V9

Aplicación educativa gratuita de Quetzal AAFI. Iniciativa estudiantil independiente de la Facultad de Ingeniería, UNAM, sin aval institucional.

Demo HTTPS: https://quetzal-academy-et-v5.jovial-lion-1815.chatgpt.site

Se conserva el dominio anterior para mantener los marcadores y el progreso del mismo navegador. La versión de producto, caché y código es 9.0.0. La demo conserva su acceso privado; para presentarla a otras personas, utiliza tu sesión o publica el paquete estático en un dominio que administres.

## Probar en Android

1. Abre la demo en Chrome para Android.
2. En **Materias**, elige carrera y plan o **Explorar por área**. Abre una materia y **Aprender**.
3. Cambia entre **Desde cero**, **Normal** y **Al examen**. Avanza por **La idea → Un ejemplo → Tu turno**.
4. En **Practicar → Series de ejercicios**, elige un problema y una modalidad. Las respuestas se comprueban paso a paso.
5. Desde un ejercicio, abre la calculadora. **Volver a mi serie/práctica** recupera tu respuesta.
6. En **Perfil**, explora los rangos, exporta un respaldo e instala la aplicación cuando Chrome ofrezca **⋮ → Instalar aplicación / Agregar a pantalla principal**.

No se entrega un APK nativo. La instalación, teclado nativo, inicio en modo avión y rendimiento en Android físico requieren validación en ese dispositivo. Un alojamiento con autenticación puede necesitar conexión para conceder acceso. Los documentos institucionales externos necesitan red.

## Ejecutar y publicar

No se requieren paquetes JavaScript de ejecución ni un backend. Con Python 3:

```bash
python3 -m http.server 8080 --directory dist
```

Abre `http://localhost:8080`. No uses `file://`: los módulos y el service worker requieren HTTP/HTTPS. Para un teléfono, publica `dist/` sobre HTTPS; el ZIP **Publicar** contiene `index.html` en la raíz. No necesita secretos ni variables de entorno. Consulta `docs/ENTREGA_V9.md`.

## Validar

Node 20 o posterior y Python 3:

```bash
npm test
python3 scripts/check_science_content.py
node scripts/export_crests_v9.mjs
node scripts/prepare_qa_v9.mjs
```

Los dos archivos `dist/__qa.html` y `dist/__math-qa.html` son solo de QA: retíralos antes de publicar. El primero ofrece viewports CSS de320/360/390/412/768 px. El segundo renderiza el corpus con el MathJax real de la aplicación. No son una emulación de hardware Android. `docs/PRUEBAS_V9.md` registra qué se comprobó y qué no.

## Contenido y cobertura

- 83 lecciones conservadas,241 retos originales de V8,84 comprobaciones de la nueva serie y14 retos de examen: **339 reactivos únicos**.
- 14 lecciones de derivadas con42 desarrollos por nivel,84 ayudas específicas y14 comprobaciones conceptuales.
- 12 problemas originales equivalentes a competencias de la Serie2:72 pasos participativos y12 transferencias.
- 38 materias/variantes en el catálogo; rutas de fundamentos seleccionados, no38 cursos completos.
- 4 mapas curriculares cotejados: Aeroespacial2021/2023, Computación2023 yCivil2023.40 semestres; otros planes y carreras explícitamente pendientes.
- 25 laboratorios:19 conservados y6 nuevos;12 figuras científicas SVG de V8.
- 25 emblemas nuevos: Bronce, Plata, Oro, Platino y Ónice I–V. Galería: `dist/rangos.html`.
-Calculadora científica, teclado recuperable, bloques, formularios con condiciones y ejemplos, fuentes y notas, repasos, simulacros, rachas, logros, desafío diario y respaldo.

El catálogo conserva1,016 referencias institucionales localizadas en V8. Sus estados corresponden a aquella revisión, no a una nueva validación matemática de cada PDF ni a permiso de redistribución. Los documentos se enlazan a su fuente.

## Arquitectura

| Módulo | Responsabilidad |
| --- | --- |
| `product-v9.js` | Inicio, materias/planes, práctica, herramientas, materia |
| `learning-v9.js` / `teaching-data.js` | Recorrido progresivo y guías específicas |
| `series-v9.js` / `series-data.js` | Modos, pasos, contextos, comprobaciones y resultados |
| `plans-data.js` | Mapas cotejados sin equivalencias supuestas |
| `crests-v9.js` / `experience.js` | Arte, colección y celebraciones |
| `discoveries-v9.js` | Seis modelos matemáticos puros y visualizaciones |
| `review-v9.js` | Variantes de seis competencias de repaso |
| `math.js` / `rendering.js` | Parser seguro, equivalencia y notación MathJax |
| `progress.js` | Validación, persistencia, XP, rangos y repetición espaciada |
| `app.js` | Enrutamiento, sesiones, eventos y herramientas conservadas |

Se mantuvo HTML/CSS/ESM sin compilación para preservar el trabajo correcto y reducir dependencias. Se extrajeron módulos de producto y contenido; `app.js` todavía puede dividirse más. La clave `quetzal-academy-v5`, los identificadores y umbrales XP se mantienen. Los campos de V9 son opcionales en respaldos antiguos.

## Límites

La equivalencia simbólica es exacta para polinomios racionales en el dominio admitido, no un CAS general para funciones trascendentes. Las respuestas numéricas usan tolerancias explícitas del verificador. Las preguntas conceptuales nuevas se comprueban en la lección sin otorgar XP.

Falta revisión docente independiente, pruebas con estudiantes, planes restantes/2026, series guiadas de otras materias, ampliación de69 lecciones de fundamentos al mismo nivel de las14 guías nuevas, variantes de todo el repaso, sincronización entre dispositivos y certificación Android físico. El producto no afirma eficacia pedagógica medida, acreditación ni aval institucional.
