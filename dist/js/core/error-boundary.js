// Manejo centralizado de errores V12: evita pantallas en blanco y permite recuperación segura.
export function safeRender(renderFn, fallbackBuilder) {
  try {
    return renderFn();
  } catch (err) {
    console.error("[Quetzal V12 ErrorBoundary]", err);
    if (typeof fallbackBuilder === "function") return fallbackBuilder(err);
    return `<section class="error-boundary-card paper" role="alert">
      <span class="eyebrow">RECUPERACIÓN SEGURA</span>
      <h2>Algo interrumpió esta vista</h2>
      <p>Tu progreso local sigue protegido en este dispositivo. Puedes volver al inicio o exportar tu respaldo.</p>
      <div class="hero-cta-row">
        <a class="btn primary" href="#home">Volver a Inicio</a>
        <button type="button" class="btn secondary" data-action="export">Exportar respaldo</button>
      </div>
    </section>`;
  }
}

export function installGlobalErrorHandlers(onError) {
  if (typeof window === "undefined") return;
  window.addEventListener("error", (ev) => {
    onError?.(ev.error || new Error(ev.message || "Error inesperado"));
  });
  window.addEventListener("unhandledrejection", (ev) => {
    onError?.(ev.reason instanceof Error ? ev.reason : new Error(String(ev.reason || "Promesa rechazada")));
  });
}
