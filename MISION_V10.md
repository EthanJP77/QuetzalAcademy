# Misión V10 — experiencia de aprendizaje gamificada

## Meta de la primera ejecución
Transformar Quetzal Academy V9 de una colección de herramientas educativas en una experiencia universitaria de estudio diaria, atractiva, breve y coherente. Prioriza una sección completa, reproducible y sólida, no una demostración superficial de 30 módulos. Trabaja de principio a fin sin esperar una aprobación intermedia para decisiones reversibles de UI.

## Etapa 1. Diagnóstico y fundamento (breve)
Lee AGENTS.md, README.md, docs/ENTREGA_V9.md, docs/ESTRUCTURA_ACADEMICA_V9.md y la aplicación. Revisa `dist/js/product-v9.js`, `learning-v9.js`, `progress.js`, `app.js`, `review-v9.js`, `crests-v9.js` y los estilos. Corre la suite existente, abre la app y captura la interfaz actual. Escribe `docs/DIAGNOSTICO_V10.md` con hallazgos concretos, dependencias y riesgos; no te quedes solo en el diagnóstico, continúa con implementación.

## Etapa 2. Sistema visual original
Construye una gramática visual distintiva: superficies cálidas, jade y azul profundo, color por área académica, ilustraciones/recursos de Quetzal existentes cuando aporten, jerarquía tipográfica, botones táctiles, estados, componentes unificados, animaciones sobrias y desactivables. Usa un diseño de aprendizaje por hitos y expediciones académicas, con recorrido visual propio, no una copia de Duolingo. El quetzal guía las actividades mediante mensajes contextuales breves; usa los recursos existentes sin inventar una segunda mascota ni requerir una API. Móvil primero, escritorio aprovechado con panel lateral y contenido de anchura legible. Evita pantallas saturadas de texto, tarjetas redundantes y diseños genéricos de dashboard.

## Etapa 3. Recorrido completo funcional
- Inicio: próxima actividad real, objetivo diario configurable sencillo, progreso basado en datos, acceso claro a materias, práctica y perfil; estados inicial, progreso parcial y sesión recuperada.
- Materias: selector de carrera/plan existente, asignaturas y mapa de unidades/competencias. Cada nodo debe comunicar disponibilidad, progreso y siguiente acción. No bloquees artificialmente el aprendizaje; distingue contenido disponible de contenido aún pendiente. Implementa el recorrido piloto con las 14 lecciones bien desarrolladas de derivadas y enlaza el resto de la oferta sin perder acceso.
- Lección: pantalla enfocada con progreso real, microetapas Idea → Ejemplo → Tu turno, ayudas específicas, TeX correcto, feedback inmediato que explique aciertos y errores, continuar/volver sin perder respuestas. Preserva Desde cero, Normal y Al examen.
- Práctica: conecta el recorrido con una de las series originales paso a paso y con repaso espaciado real. No cambies las respuestas correctas ni otorgues XP por ver soluciones.
- Resultado: resumen real de aciertos e intentos, XP obtenido, progreso, sugerencia basada en el estado real y animación breve. Incluye estado de repaso/error y continuar. No permitas duplicar XP recargando.
- Perfil: conserva rangos, emblemas, rachas y respaldo. Estética consistente y desbloqueo real, no números de muestra.

## Etapa 4. Cimientos para crecer
Separa componentes y funciones reutilizables de vistas/estado/contenido sin romper los módulos V9. Define un esquema documentado para materia, unidad, competencia, lección, actividad, prerrequisito y progreso; evita IDs incompatibles. Si existe contenido para una competencia, usa el banco real. La progresión debe basarse en el historial, no en azar ni en afirmaciones de tutoría IA. Prepara la arquitectura para ampliar otras materias y después sincronizar cuentas en una futura fase sin implementarlas ahora.

## Etapa 5. Validación y evidencia
- Mantén las 99 pruebas anteriores; añade pruebas nuevas de sesión persistente, selección de ruta, avance de la lección, recomendación, objetivo diario y unicidad de XP según los cambios implementados.
- Comprueba en navegador: usuario nuevo → selección de plan → inicio → lección de derivadas → respuesta correcta e incorrecta → ayuda → completar → resultado → volver al inicio y recargar. Repite ruta de serie → calculadora → retorno y respaldo importar/exportar. Confirma acceso a las cinco secciones y a rutas no piloto.
- Revisa MathJax, PWA y la coherencia de caché; no declares pruebas Android físico o accesibilidad certificada si no las puedes realizar.
- Revisa resoluciones 320/390/768/1440 y corrige desbordamientos, recortes y controles sin acción. Verifica movimiento reducido y navegación por teclado.
- Entrega `docs/ENTREGA_V10.md` con cambios precisos, comandos, resultado de pruebas, evidencia visual antes/después, limitaciones y propuesta de fase 2. Incluye capturas reales guardadas in `screenshots/` cuando tu entorno lo permita.

## Orden y límite
Primero el recorrido piloto completo; luego extiende los patrones a las vistas existentes donde sea seguro. La fase 2 quedará para cobertura curricular ampliada, diagnóstico adaptativo por competencia, Q-01 como mascota propia con arte aprobado, y sincronización opcional. No conviertas planes de futuro en características supuestamente terminadas. No agregues backend o servicios pagos en esta misión. No publiques nada.

## Definition of done
Aplicación ejecutable localmente, interfaz claramente evolucionada, recorrido real de extremo a extremo, datos y progreso V9 preservados, pruebas automatizadas anteriores y nuevas aprobadas, evidencia visual, documentación honesta. Si algo bloquea el trabajo, deja los cambios en un estado funcional y detalla exactamente qué falta.
