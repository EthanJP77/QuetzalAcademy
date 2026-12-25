# Quetzal Academy — reglas para el agente de desarrollo

## Producto
Plataforma gratuita e independiente de Quetzal AAFI para estudiar las Ciencias Básicas de la FI-UNAM. El referente es la experiencia de aprendizaje gamificada, no la reproducción de una interfaz, marca, personaje o recursos ajenos. Diseña una identidad original de Quetzal: jade, tinta azul marino, papel claro y plumaje geométrico. No uses ni imites la mascota de Duolingo.

## Código y datos que se deben preservar
- Base V9: HTML/CSS/ES modules sin backend, MathJax local, PWA, catálogos y contenidos locales. Trabaja en la copia extraída; no modifiques ni borres el ZIP original ni publiques la demo.
- Mantén los 83 contenidos, 339 reactivos declarados, 25 laboratorios, 25 rangos, cuatro mapas curriculares cotejados y referencias enlazadas existentes. No inventes equivalencias curriculares, programas, cobertura, permisos ni validación docente.
- Mantén IDs de contenido, clave localStorage `quetzal-academy-v5`, umbrales de XP, compatibilidad de respaldos, cálculo seguro, modos de aprendizaje, series paso a paso, repaso, calculadora, notas y retorno contextual.
- No reemplaces toda la aplicación por una maqueta o una reescritura. Evita nuevas dependencias, backend, autenticación, APIs de pago o infraestructura en esta fase. Si un cambio de arquitectura es indispensable, documenta por qué y mantén migración y pruebas.
- Usa UI responsive y accesible: teclado, foco, contraste, estados reales y soporte de movimiento reducido. Nada de botones muertos, progreso inventado o métricas ficticias.
- No copies documentos, ejercicios o arte protegido. Referencia los recursos oficiales y emplea problemas originales y revisables.

## Flujo de trabajo y aceptación
1. Lee README, documentación V9 y código. Ejecuta y guarda el resultado real de `node --test tests/*.test.mjs`. En la copia inicial se obtuvieron 99/99 pruebas aprobadas con Node v24.22.3.
2. Sirve la aplicación por HTTP local (no file://). No asumas que Python está instalado; si no funciona, usa un servidor estático local de Node sin dependencia externa.
3. Implementa en incrementos pequeños y conserva el funcionamiento anterior. Usa el navegador para inspeccionar antes y después; verifica 320, 390, 768 y 1440 px, incluida la interacción táctil/teclado equivalente donde sea posible.
4. Añade pruebas de lógica y regresión para cualquier nueva función; ejecuta la suite completa. No declares comprobaciones que no hayas ejecutado.
5. Actualiza la versión de forma coherente, incluidas consultas de módulos/estilos y caché del service worker cuando toque. No borres datos del usuario. Si detectas una limitación, documenta el estado sin ocultarla.
6. No hagas despliegues, no solicites credenciales y no modifiques otros proyectos. Entrega una aplicación que pueda ejecutarse localmente, comandos de arranque, capturas y un informe técnico de cambios, pruebas, pendientes y riesgos.

## Prioridad V11 — nueva dirección de producto
Cuando se solicite MISION_V11.md, dicha misión sustituye el alcance visual y piloto limitado de V10. El diseño claro blanco/turquesa original (con oscuro opcional), la gamificación viva, la cobertura de las carreras y la implementación curricular transversal son requisitos del propietario. Mantén las restricciones de integridad, respaldo, licencias, pruebas, independencia institucional, funcionamiento local y software gratuito. El diagnóstico y MISION_V10.md son antecedentes, no el objetivo actual. No confundas el nombre de la carpeta V9 con la versión actual del producto (10.0.1).
