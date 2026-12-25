// Itinerarios DCB y aplicaciones contextuales por disciplina para las 15 carreras de la FI-UNAM.
// Diferencia formalmente la seriación oficial del mapa de los prerrequisitos didácticos sugeridos.
// No pretende impartir especialidades fuera de la DCB; ofrece transferencia contextual hacia cada ingeniería.
import { academicPlans, getDcbCoursesForPlan, getCareerBySlug } from "./plans-data.js?v=14.0.0";

export const CAREER_CONTEXTS = {
  aeroespacial: {
    tagline: "De la derivada al vuelo estable",
    accent: "#0284C7",
    applications: [
      {
        courseId: "calculo-diferencial-integral",
        title: "Perfil de sustentación y razón de ascenso",
        context: "Optimiza el ángulo de ataque y estima la tasa de cambio de la altitud respecto al tiempo en el tramo de despegue.",
        challenge: "Explica cómo distinguir una rapidez media de crucero de la derivada instantánea de altitud.",
      },
      {
        courseId: "ecuaciones-diferenciales",
        title: "Amortiguamiento longitudinal",
        context: "Modela pequeñas perturbaciones de cabeceo con una ecuación de segundo orden con amortiguamiento viscoso.",
        challenge: "Relaciona la parte real de las raíces características con el regreso al equilibrio.",
      },
      {
        courseId: "mecanica",
        title: "Energía específica en trayectorias",
        context: "Conecta energía cinética y potencial gravitacional en un lanzamiento parabólico sin arrastre.",
        challenge: "Verifica dimensionalmente la razón entre energía mecánica y masa.",
      },
    ],
  },
  ambiental: {
    tagline: "Ciencia cuantitativa para agua, aire y suelo",
    accent: "#059669",
    applications: [
      {
        courseId: "quimica",
        title: "Estequiometría de tratamiento y pH",
        context: "Calcula dosis de neutralización ácido-base y balancea reacciones redox en efluentes industriales.",
        challenge: "Comprueba por qué una diferencia de 2 unidades de pH implica un factor de 100 en concentración de protones.",
      },
      {
        courseId: "ecuaciones-diferenciales",
        title: "Decaimiento de contaminantes",
        context: "Describe la concentración de un soluto en un reactor mezclado mediante una ecuación lineal de primer orden.",
        challenge: "Identifica la vida media del contaminante a partir de la constante cinética.",
      },
      {
        courseId: "probabilidad",
        title: "Excedencias en monitoreo atmosférico",
        context: "Estima la probabilidad de superar un límite de partículas suspendidas usando un modelo normal o binomial.",
        challenge: "Distingue probabilidad condicional dada una alerta previa de probabilidad marginal.",
      },
    ],
  },
  civil: {
    tagline: "Rigidez, flujo y equilibrio con sustento matemático",
    accent: "#D97706",
    applications: [
      {
        courseId: "estatica",
        title: "Equilibrio de vigas y armaduras",
        context: "Determina reacciones en apoyos y momentos flectores con sumas vectoriales de fuerzas y momentos.",
        challenge: "Justifica por qué el punto elegido para calcular momentos simplifica el sistema.",
      },
      {
        courseId: "calculo-integral",
        title: "Centroides y empuje hidrostático",
        context: "Integra franjas de presión sobre una compuerta plana sumergida para hallar la fuerza resultante.",
        challenge: "Verifica las unidades de presión por área en cada paso.",
      },
      {
        courseId: "calculo-diferencial-integral",
        title: "Curvatura y optimización de secciones",
        context: "Determina el ancho y peralte que maximizan el momento de inercia de una viga rectangular sujeta a área fija.",
        challenge: "Comprueba la segunda derivada y el dominio geométrico positivo.",
      },
    ],
  },
  computacion: {
    tagline: "Lógica, complejidad y cálculo para sistemas digitales",
    accent: "#008B87",
    applications: [
      {
        courseId: "algebra-lineal",
        title: "Transformaciones gráficas y aprendizaje",
        context: "Representa rotaciones en gráficos 2D/3D y proyecciones ortogonales para reducir dimensionalidad de datos.",
        challenge: "Comprueba que una matriz de rotación ortogonal preserva la longitud de todo vector.",
      },
      {
        courseId: "analisis-numerico",
        title: "Convergencia y error de punto flotante",
        context: "Analiza por qué Newton-Raphson converge rápido cerca de la raíz y cómo controlar errores de redondeo.",
        challenge: "Explica qué ocurre si la derivada numérica se acerca a cero en una iteración.",
      },
      {
        courseId: "probabilidad",
        title: "Confiabilidad y clasificadores bayesianos",
        context: "Aplica el teorema de Bayes para interpretar falsos positivos en detección de anomalías.",
        challenge: "Contrasta la sensibilidad de un detector con la tasa base del evento.",
      },
    ],
  },
  electrica: {
    tagline: "Circuitos, energía y campos electromagnéticos",
    accent: "#7C3AED",
    applications: [
      {
        courseId: "electricidad-magnetismo",
        title: "Leyes de Kirchhoff y potencia",
        context: "Plantea sistemas lineales para resolver mallas y nodos y verifica la conservación de potencia.",
        challenge: "Comprueba que la suma de potencias entregadas iguala a la suma de potencias disipadas.",
      },
      {
        courseId: "algebra",
        title: "Fasores con números complejos",
        context: "Convierte impedancias entre forma binomial y polar para sumar respuestas senoidales en estado estable.",
        challenge: "Explica por qué multiplicar por la unidad imaginaria gira un fasor noventa grados.",
      },
      {
        courseId: "ecuaciones-diferenciales",
        title: "Transitorios RC y RLC",
        context: "Resuelve la respuesta temporal de carga y descarga mediante factores integrantes o transformada de Laplace.",
        challenge: "Identifica la constante de tiempo y su interpretación física.",
      },
    ],
  },
  geofisica: {
    tagline: "Ondas, campos y señales para leer la Tierra",
    accent: "#B45309",
    applications: [
      {
        courseId: "acustica-optica",
        title: "Propagación y refracción sísmica",
        context: "Aplica la ley de Snell y la relación velocidad-longitud de onda-frecuencia a capas del subsuelo.",
        challenge: "Determina cómo cambia la dirección del rayo al pasar a un estrato más rápido.",
      },
      {
        courseId: "matematicas-avanzadas",
        title: "Espectro de Fourier de un sismograma",
        context: "Descompone una señal temporal en componentes armónicas para filtrar ruido de alta frecuencia.",
        challenge: "Relaciona un periodo largo con frecuencias bajas en el espectro.",
      },
      {
        courseId: "calculo-vectorial",
        title: "Gradiente de anomalías gravimétricas",
        context: "Interpreta la dirección de máxima variación de un campo potencial sobre una malla de observación.",
        challenge: "Explica por qué el gradiente es perpendicular a las curvas equipotenciales.",
      },
    ],
  },
  geologica: {
    tagline: "Química mineral, tiempo profundo y mecánica del terreno",
    accent: "#9A3412",
    applications: [
      {
        courseId: "quimica-ciencias-tierra",
        title: "Estequiometría de silicatos y carbonatos",
        context: "Calcula proporciones molares y balance de cargas en fórmulas minerales comunes.",
        challenge: "Verifica la neutralidad eléctrica de un mineral a partir de sus estados de oxidación.",
      },
      {
        courseId: "fisica-moderna",
        title: "Datación radiométrica",
        context: "Usa decaimiento exponencial para estimar edades a partir de la relación entre isótopo padre e hijo.",
        challenge: "Calcula cuántas vidas medias corresponden a conservar un octavo del isótopo inicial.",
      },
      {
        courseId: "estatica",
        title: "Equilibrio en taludes",
        context: "Descompone el peso de un bloque en componentes paralela y normal a un plano inclinado.",
        challenge: "Evalúa cómo varía el factor de seguridad al aumentar el ángulo de inclinación.",
      },
    ],
  },
  geomatica: {
    tagline: "Vectores, proyecciones y precisión espacial",
    accent: "#0D9488",
    applications: [
      {
        courseId: "algebra-ga",
        title: "Sistemas de coordenadas y proyecciones",
        context: "Transforma posiciones locales usando productos punto, cruz y cambios de base ortogonales.",
        challenge: "Verifica por qué el producto punto determina el ángulo entre dos líneas de levantamiento.",
      },
      {
        courseId: "fisica-experimental",
        title: "Propagación de incertidumbre topográfica",
        context: "Combina desviaciones estándar de mediciones repetidas para acotar el error de cierre.",
        challenge: "Distingue error sistemático de calibración frente a dispersión aleatoria.",
      },
      {
        courseId: "analisis-numerico",
        title: "Interpolación de modelos digitales de elevación",
        context: "Estima cotas intermedias a partir de puntos medidos usando polinomios interpoladores.",
        challenge: "Explica por qué los extremos de un conjunto pueden presentar mayor error.",
      },
    ],
  },
  industrial: {
    tagline: "Optimización, probabilidad y decisiones basadas en datos",
    accent: "#4F46E5",
    applications: [
      {
        courseId: "estadistica",
        title: "Control estadístico de calidad",
        context: "Construye intervalos de confianza y lee regresiones lineales para monitorear líneas de producción.",
        challenge: "Explica cómo cambia el margen de error al cuadruplicar el tamaño de muestra.",
      },
      {
        courseId: "calculo-diferencial-integral",
        title: "Minimización de costos e inventarios",
        context: "Halla puntos críticos de funciones de costo total y comprueba que representen un mínimo global.",
        challenge: "Contrasta el óptimo interior con las restricciones de capacidad de planta.",
      },
      {
        courseId: "probabilidad",
        title: "Defectos por lote con modelo binomial",
        context: "Calcula la probabilidad de rechazar un lote dado un plan de muestreo.",
        challenge: "Identifica las hipótesis de independencia y probabilidad constante de defecto.",
      },
    ],
  },
  mecanica: {
    tagline: "Termodinámica, movimiento y diseño de máquinas",
    accent: "#0369A1",
    applications: [
      {
        courseId: "termodinamica",
        title: "Eficiencia de ciclos térmicos",
        context: "Evalúa primera ley, entropía y límite de Carnot en plantas de potencia y motores.",
        challenge: "Justifica por qué ninguna máquina térmica real supera la eficiencia de Carnot entre dos focos.",
      },
      {
        courseId: "cinematica-dinamica",
        title: "Trabajo, energía y vibraciones",
        context: "Analiza sistemas masa-resorte y transmisiones usando conservación de energía y segunda ley.",
        challenge: "Determina dónde se maximiza la energía cinética de un oscilador armónico.",
      },
      {
        courseId: "calculo-integral",
        title: "Volúmenes de revolución y momentos",
        context: "Calcula el volumen y centro de masa de piezas torneadas con simetría axial.",
        challenge: "Comprueba la coherencia de unidades al integrar un área por un diferencial de longitud.",
      },
    ],
  },
  mecatronica: {
    tagline: "Mecánica, electrónica y control en un solo lenguaje",
    accent: "#007A76",
    applications: [
      {
        courseId: "algebra-lineal",
        title: "Cinemática de manipuladores",
        context: "Aplica matrices de transformación y vectores propios para analizar ejes de rotación.",
        challenge: "Explica qué representa geométricamente el determinante de una transformación plana.",
      },
      {
        courseId: "ecuaciones-diferenciales",
        title: "Respuesta de actuadores con Laplace",
        context: "Transforma ecuaciones diferenciales lineales con condiciones iniciales en funciones algebraicas.",
        challenge: "Identifica si el sistema es subamortiguado o sobreamortiguado según sus polos.",
      },
      {
        courseId: "electricidad-magnetismo",
        title: "Sensores, impedancias y torque electromagnético",
        context: "Relaciona la fuerza de Lorentz y la ley de Faraday con motores y transductores.",
        challenge: "Verifica cómo el signo negativo en la ley de Faraday refleja la oposición al cambio de flujo.",
      },
    ],
  },
  minas: {
    tagline: "Geología aplicada, química extractiva y estabilidad",
    accent: "#78350F",
    applications: [
      {
        courseId: "quimica",
        title: "Balance de reacciones de lixiviación y flotación",
        context: "Usa mol, reactivo limitante y equilibrio químico para estimar recuperación metálica.",
        challenge: "Identifica el reactivo limitante antes de calcular el rendimiento máximo.",
      },
      {
        courseId: "estatica",
        title: "Fuerzas y momentos en soporte subterráneo",
        context: "Estima cargas sobre anclajes y marcos estructurales mediante diagramas de cuerpo libre.",
        challenge: "Comprueba qué ocurre con la resultante cuando tres fuerzas son concurrentes.",
      },
      {
        courseId: "calculo-vectorial",
        title: "Gradiente de ley mineral",
        context: "Localiza direcciones de mayor variación en modelos espaciales de concentración.",
        challenge: "Interpreta las unidades del gradiente de concentración por metro.",
      },
    ],
  },
  petrolera: {
    tagline: "Termodinámica, fluidos y subsuelo cuantitativo",
    accent: "#475569",
    applications: [
      {
        courseId: "termodinamica",
        title: "Comportamiento de gases y yacimientos",
        context: "Aplica la ecuación de gas ideal como primera aproximación y reconoce sus límites a alta presión.",
        challenge: "Distingue las unidades absolutas de temperatura y presión requeridas en el modelo.",
      },
      {
        courseId: "ecuaciones-diferenciales",
        title: "Declinación y difusión radial",
        context: "Resuelve modelos separables para estimar el cambio temporal de presión o gasto.",
        challenge: "Interpreta el signo de la constante de declinación y su condición inicial.",
      },
      {
        courseId: "estadistica",
        title: "Incertidumbre en estimación de reservas",
        context: "Cuantifica la dispersión de parámetros petrofísicos mediante intervalos de confianza.",
        challenge: "Evita confundir la desviación estándar de una muestra con el error estándar de la media.",
      },
    ],
  },
  sistemas_biomedicos: {
    tagline: "Ingeniería rigurosa para fisiología y salud",
    accent: "#E04F5F",
    applications: [
      {
        courseId: "biofisica",
        title: "Transporte en membranas y potencial osmótico",
        context: "Calcula presión osmótica y gradientes electroquímicos usando leyes físicas y logaritmos.",
        challenge: "Comprueba qué ocurre con el flujo cuando el gradiente de concentración se anula.",
      },
      {
        courseId: "electricidad-magnetismo",
        title: "Instrumentación y circuitos de bioseñales",
        context: "Analiza divisores de voltaje, capacitancias y filtros básicos en adquisición biomédica.",
        challenge: "Relaciona la impedancia de entrada con la atenuación de una señal débil.",
      },
      {
        courseId: "probabilidad",
        title: "Pruebas diagnósticas y Bayes",
        context: "Evalúa el valor predictivo positivo considerando sensibilidad, especificidad y prevalencia.",
        challenge: "Explica por qué una prueba muy precisa produce falsos positivos cuando la prevalencia es baja.",
      },
    ],
  },
  telecomunicaciones: {
    tagline: "Ondas, espectros y canales confiables",
    accent: "#2563EB",
    applications: [
      {
        courseId: "matematicas-avanzadas",
        title: "Series y transformada de Fourier en canales",
        context: "Comprende cómo el ancho de banda limita los armónicos transmitidos de una señal periódica.",
        challenge: "Relaciona simetría par o impar con los términos que desaparecen en la serie.",
      },
      {
        courseId: "acustica-optica",
        title: "Interferencia, reflexión y fibra óptica",
        context: "Aplica ley de Snell y ángulo crítico para explicar el guiado por reflexión interna total.",
        challenge: "Comprueba qué relación de índices permite reflexión interna total.",
      },
      {
        courseId: "probabilidad",
        title: "Ruido y probabilidad de error de bit",
        context: "Usa la distribución normal estandarizada para estimar la probabilidad de cruzar un umbral.",
        challenge: "Interpreta el significado del puntaje z en relación con la relación señal a ruido.",
      },
    ],
  },
};

export const PEDAGOGICAL_PREREQUISITES = {
  "algebra-lineal": ["algebra"],
  "calculo-integral": ["calculo-diferencial-integral"],
  "calculo-vectorial": ["calculo-integral", "algebra-lineal"],
  "ecuaciones-diferenciales": ["calculo-integral", "algebra-lineal"],
  "analisis-numerico": ["calculo-diferencial-integral", "algebra-lineal"],
  "matematicas-avanzadas": ["ecuaciones-diferenciales", "calculo-vectorial"],
  estatica: ["algebra-ga", "fundamentos-fisica"],
  "cinematica-dinamica": ["estatica", "calculo-diferencial-integral"],
  mecanica: ["calculo-diferencial-integral", "algebra-ga"],
  "electricidad-magnetismo": ["calculo-vectorial", "fundamentos-fisica"],
  estadistica: ["probabilidad"],
  "sistemas-quimicos": ["quimica"],
  termodinamica: ["fisica", "calculo-diferencial-integral"],
  "fisico-quimica": ["quimica", "termodinamica"],
  "fisica-cuantica": ["fisica-moderna", "ecuaciones-diferenciales"],
  "fisica-estado-solido": ["fisica-cuantica"],
};

export function getCareerContext(slug) {
  return CAREER_CONTEXTS[slug] || null;
}

/**
 * Genera el itinerario DCB real para una carrera y plan específico,
 * separando explícitamente seriación oficial (del mapa) de prerrequisitos didácticos sugeridos.
 */
export function buildCareerItinerary(careerSlug, planId = null) {
  const career = getCareerBySlug(careerSlug);
  if (!career) return null;
  const resolvedPlanId =
    planId && academicPlans.plans.some((p) => p.id === planId && p.careerSlug === careerSlug)
      ? planId
      : career.defaultPlanId;
  const dcbCourses = getDcbCoursesForPlan(resolvedPlanId).map((c) => ({
    ...c,
    officialPrerequisites: c.officialPrereqs || [],
    pedagogicalPrerequisites: c.courseId ? PEDAGOGICAL_PREREQUISITES[c.courseId] || [] : [],
  }));
  const ctx = getCareerContext(careerSlug);
  return {
    career,
    planId: resolvedPlanId,
    tagline: ctx?.tagline || "",
    accent: ctx?.accent || "#008B87",
    dcbCourses,
    coveredCount: dcbCourses.filter((c) => c.dcbScope === "dcb-covered").length,
    partialCount: dcbCourses.filter((c) => c.dcbScope === "dcb-partial").length,
    pendingCount: dcbCourses.filter((c) => c.dcbScope === "dcb-pending").length,
    applications: ctx?.applications || [],
  };
}
