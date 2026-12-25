// Mapa visual y auditoría honesta de las 189 lecciones de Quetzal Academy V13.
// Distingue con transparencia:
// - "bespoke-lab": lección con laboratorio dedicado directo al concepto.
// - "mapped-parametric": lección enlazada al laboratorio paramétrico de su disciplina + anatomía de ecuación.
import { lessons, catalog } from "../content.js?v=14.0.0";

export const VISUAL_AUDIT_TIERS = {
  BESPOKE: "bespoke-lab",
  MAPPED: "mapped-parametric",
};

const BESPOKE_MAP = {
  idea: { labId: "derivative", defaults: { a: 1.0, h: 0.6 }, curiosity: "¿Cómo puedes saber la rapidez exacta en un solo instante si la velocidad necesita dos instantes distintos?", scene: "Como mirar el velocímetro de un metro en el preciso segundo en que empieza a frenar." },
  rules: { labId: "derivative", defaults: { a: 0.5, h: 0.4 }, curiosity: "¿Por qué la pendiente de una suma de curvas es exactamente la suma de sus pendientes?", scene: "Si dos rampas suman sus alturas, sus inclinaciones también se suman punto a punto." },
  chain: { labId: "composition", defaults: {}, curiosity: "Si un engranaje gira al doble que otro y ese al triple, ¿por qué el total se multiplica y no se suma?", scene: "Una cadena de bicicleta: cada transmisión escala la razón de cambio de la anterior." },
  shadow: { labId: "shadow", defaults: {}, curiosity: "Si caminas a velocidad constante lejos de un poste, ¿tu sombra crece siempre al mismo ritmo?", scene: "Un peatón pasando bajo una luminaria de Ciudad Universitaria al atardecer." },
  cone: { labId: "cone", defaults: {}, curiosity: "Si viertes agua a caudal constante en un embudo cónico, ¿por qué sube rápido al inicio y lento al final?", scene: "El llenado de una tolva industrial o un cono de cemento." },
  analysis: { labId: "analysis", defaults: {}, curiosity: "¿Qué te dice la forma de una curva solo con mirar los signos de su primera y segunda derivada?", scene: "Leer un perfil topográfico de carretera para ubicar crestas, valles y cambios de curvatura." },
  optimization: { labId: "optimization", defaults: {}, curiosity: "Con la misma cantidad de material, ¿qué forma encierra el área máxima posible?", scene: "Diseñar un corral, un empaque o una viga gastando la menor cantidad de recurso." },
  lhopital: { labId: "limits", defaults: { limDx: 0.4, limEps: 0.5 }, curiosity: "¿Qué significa dividir cero entre cero cuando ambas funciones siguen acercándose a una misma razón?", scene: "Dos autos llegando al mismo semáforo: lo que importa es quién frena más rápido." },
  complexplane: { labId: "complex", defaults: {}, curiosity: "¿Cómo puede un número «imaginario» girar un vector exactamente 90° en el plano?", scene: "Representación fasorial de voltajes en circuitos de corriente alterna." },
  lineartransform: { labId: "matrix2d", defaults: { matA: 1.4, matB: 0.4, matC: 0.2, matD: 1.1 }, curiosity: "¿Qué le hace realmente una matriz 2×2 al espacio completo cuando multiplica un vector?", scene: "Rotar, escalar o inclinar gráficos 2D/3D en motores de videojuegos y CAD." },
  vectorbases: { labId: "matrix2d", defaults: { matA: 1.2, matB: -0.6, matC: 0.5, matD: 1.0 }, curiosity: "¿Cuántas flechas independientes necesitas para llegar a cualquier punto de un plano?", scene: "Navegar usando dos calles no paralelas en lugar de norte-sur y este-oeste." },
  eigenvectors: { labId: "eigen2d", defaults: {}, curiosity: "Al estirar o girar una figura, ¿existen direcciones que no se desvían de su propia línea?", scene: "Los ejes principales de vibración de un edificio o un puente ante un sismo." },
  changebasis: { labId: "eigen2d", defaults: {}, curiosity: "¿Por qué un mismo vector cambia de coordenadas cuando giras los ejes de referencia?", scene: "Cambiar entre el sistema del cuerpo rígido y el sistema global en robótica y aeronáutica." },
  linesplanes: { labId: "vectors3d", defaults: {}, curiosity: "¿Cómo determinas si dos trayectorias espaciales se cruzan, son paralelas o se alabean?", scene: "Rutas aéreas, intersecciones CAD y planos de corte en geología." },
  vectorcurves: { labId: "vecfield", defaults: {}, curiosity: "¿Cómo separas la aceleración que cambia la rapidez de la que curva la trayectoria?", scene: "Diseño de peraltes ferroviarios y curvas de autopista." },
  doubleintegral: { labId: "doubleint", defaults: {}, curiosity: "¿Cómo generalizas el área bajo una curva para medir el volumen bajo una superficie 3D?", scene: "Calcular masa de una placa con densidad variable o volumen de una bóveda." },
  lineintegral: { labId: "vecfield", defaults: {}, curiosity: "¿Cómo mide una integral de línea el trabajo de un campo a lo largo de una curva?", scene: "Trabajo aerodinámico y potencial electrostático." },
  stokesgauss: { labId: "vecfield", defaults: {}, curiosity: "¿Cómo conecta el flujo en una frontera cerrada con la divergencia o rotacional en el interior?", scene: "Ecuaciones de Maxwell, vorticidad en fluidos y conservación de carga." },
  vectorprojection: { labId: "vectors3d", defaults: { v3ax: 2.0, v3ay: 0.5, v3bx: 0.5, v3by: 2.0 }, curiosity: "¿Cuánto de un vector apunta realmente en la dirección de otro?", scene: "La sombra perpendicular de una fuerza sobre una rampa o una viga." },
  accumulation: { labId: "riemann", defaults: { rieN: 8, rieB: 2.0, rieMethod: 1 }, curiosity: "¿Cómo conviertes una suma de rectángulos toscos en el área exacta bajo una curva?", scene: "Calcular la distancia recorrida a partir de la lectura cambiante de un sensor de velocidad." },
  riemann: { labId: "riemann", defaults: { rieN: 6, rieB: 2.2, rieMethod: 1 }, curiosity: "¿Importa dónde apoyes la altura de cada rectángulo cuando aumentas su número?", scene: "Integración numérica en datos discretos de estaciones meteorológicas." },
  gradient: { labId: "vecfield", defaults: {}, curiosity: "Si estás parado en una montaña con neblina, ¿en qué dirección exacta debes caminar para subir más rápido?", scene: "Mapas de presión atmosférica, flujo de calor y descenso de gradiente en inteligencia artificial." },
  harmonicode: { labId: "odesystem", defaults: {}, curiosity: "¿Cuándo deja de rebotar un amortiguador y regresa directo al equilibrio sin pasarse?", scene: "Suspensión de un automóvil o respuesta eléctrica de un circuito RLC." },
  odesystems: { labId: "odesystem", defaults: {}, curiosity: "¿Cómo predices el comportamiento acoplado de dos variables en un retrato de fase?", scene: "Sistemas presa-depredador, péndulos acoplados y control de estado." },
  separableode: { labId: "odesystem", defaults: {}, curiosity: "¿Cómo reconstruyes la evolución temporal cuando el ritmo de cambio depende del estado actual?", scene: "Enfriamiento térmico, decaimiento radiactivo y vaciado de tanques." },
  linearode: { labId: "odesystem", defaults: {}, curiosity: "¿Por qué el factor integrante transforma una EDO lineal en una derivada directa?", scene: "Respuesta transitoria de circuitos RC y RL." },
  exactode: { labId: "vecfield", defaults: {}, curiosity: "¿Qué significa geométricamente que una EDO exacta provenga de un potencial conservativo?", scene: "Curvas equipotenciales en electrostática y termodinámica." },
  newtonroot: { labId: "nummethods", defaults: {}, curiosity: "¿Cómo encuentra una computadora la raíz de una ecuación que no se puede despejar a mano?", scene: "Aproximación iterativa usando rectas tangentes en simuladores de ingeniería." },
  bisection: { labId: "nummethods", defaults: {}, curiosity: "¿Por qué encerrar un cambio de signo garantiza converger hacia la raíz sin diverger?", scene: "Algoritmos numéricos robustos en ingeniería civil y eléctrica." },
  trapezoid: { labId: "nummethods", defaults: {}, curiosity: "¿Qué tanto mejora una aproximación numérica al refinar el paso de cálculo?", scene: "Integración de datos experimentales discretos en laboratorio." },
  iterativesolvers: { labId: "nummethods", defaults: {}, curiosity: "¿Cuándo conviene resolver sistemas grandes iterando en lugar de invertir matrices?", scene: "Mallas de elemento finito y simulación térmica." },
  moments: { labId: "rotdynamics", defaults: {}, curiosity: "¿Por qué cuesta menos girar una puerta empujando desde la manija que junto a la bisagra?", scene: "Apretar un perno con una llave larga o equilibrar una viga de puente." },
  rotationaldyn: { labId: "rotdynamics", defaults: {}, curiosity: "¿Por qué un disco macizo llega antes al pie de una rampa que un aro de la misma masa?", scene: "Volantes de inercia, turbinas y trenes motrices." },
  rigidbody: { labId: "rotdynamics", defaults: {}, curiosity: "¿Cómo determina la distribución de masa la resistencia a girar?", scene: "Satélites, rotores y brazos robóticos." },
  centroids: { labId: "rotdynamics", defaults: {}, curiosity: "¿Dónde debes apoyar una pieza plana para que permanezca en equilibrio horizontal?", scene: "Cálculo de momentos de inercia de perfiles estructurales." },
  fluids: { labId: "fluids", defaults: {}, curiosity: "¿Por qué baja la presión del fluido cuando acelera al pasar por un estrechamiento?", scene: "Tubos Venturi, alas de avión e instrumentación de caudal." },
  heattransfer: { labId: "heattransfer", defaults: {}, curiosity: "¿Por qué un buen aislante térmico reduce tanto la pérdida de energía en una pared?", scene: "Diseño de aislamiento en hornos, edificios y naves espaciales." },
  calorimetry: { labId: "heattransfer", defaults: {}, curiosity: "¿Cuánto calor se necesita para cambiar de temperatura o de fase sin romper el balance energético?", scene: "Intercambiadores de calor y climatización industrial." },
  pdewaveheat: { labId: "heattransfer", defaults: {}, curiosity: "¿Cómo difiere la propagación de calor (difusión) de la propagación de una onda?", scene: "Análisis térmico de placas y acústica de recintos." },
  polytropic: { labId: "pvthermo", defaults: { pvT: 340, pvV1: 2.0, pvV2: 6.0 }, curiosity: "¿Cómo cambia el área de trabajo bajo la curva P-V según el exponente politrópico?", scene: "Compresores, turbinas y ciclos de potencia." },
  carnot: { labId: "pvthermo", defaults: { pvT: 500, pvV1: 1.5, pvV2: 5.0 }, curiosity: "¿Cuál es la eficiencia máxima teórica permitida por las leyes de la termodinámica?", scene: "Plantas termoeléctricas y bombas de calor." },
  lentes: { labId: "optics", defaults: {}, curiosity: "¿Cuándo invierte una lente convergente una imagen y cuándo la amplía como lupa?", scene: "Cámaras fotográficas, microscopios y telescopios." },
  emwaves: { labId: "optics", defaults: {}, curiosity: "¿Cómo viajan acoplados el campo eléctrico y el magnético transportando energía?", scene: "Fibra óptica, antenas y telecomunicaciones." },
  campoelectrico: { labId: "electric", defaults: {}, curiosity: "¿Cómo describe el campo eléctrico el espacio incluso antes de colocar una carga de prueba?", scene: "Condensadores, blindaje eléctrico y sensores capacitivos." },
  gauss: { labId: "electric", defaults: {}, curiosity: "¿Por qué el flujo neto a través de una superficie cerrada depende solo de la carga encerrada?", scene: "Cables coaxiales, jaulas de Faraday y simetría esférica." },
  electricpot: { labId: "dccircuit", defaults: { dcMode: 0, dcV: 12, dcR1: 4, dcR2: 6 }, curiosity: "¿Por qué las cargas fluyen siempre hacia menor potencial eléctrico?", scene: "Baterías, fuentes de alimentación y diseño de PCB." },
  amperelaw: { labId: "electric", defaults: {}, curiosity: "¿Cómo genera una corriente estacionaria un campo magnético circular alrededor del conductor?", scene: "Solenoides, motores eléctricos y transformadores." },
  equilibrio: { labId: "chemkin", defaults: {}, curiosity: "¿Por qué en equilibrio químico las reacciones directa e inversa siguen ocurriendo?", scene: "Síntesis industrial de amoniaco y control ambiental." },
  electrochem: { labId: "chemkin", defaults: {}, curiosity: "¿Cómo convierte una celda galvánica energía química en voltaje útil?", scene: "Baterías de ion-litio y protección contra corrosión." },
  hesslaw: { labId: "chemkin", defaults: {}, curiosity: "¿Por qué la entalpía total de reacción no depende del camino intermedio?", scene: "Combustión de combustibles aeroespaciales y termoquímica." },
  carbonate: { labId: "phtitration", defaults: { titPka: 6.35, titVb: 12.5 }, curiosity: "¿Cómo amortigua el sistema carbonato los cambios bruscos de pH en agua natural?", scene: "Tratamiento de aguas y química oceánica." },
  binomial: { labId: "montecarlo", defaults: { mcN: 20, mcP: 0.5 }, curiosity: "¿Por qué repetir una moneda justa decenas de veces siempre termina dibujando una campana?", scene: "Control de calidad en manufactura: número de piezas defectuosas por lote." },
  incertidumbre: { labId: "measurement", defaults: {}, curiosity: "¿Por qué reportar una medida de laboratorio sin su incertidumbre es científicamente incompleto?", scene: "Calibración de sensores, vernier y tolerancias mecánicas en planta." },
  oscilador: { labId: "oscillator", defaults: {}, curiosity: "¿Qué determina qué tan rápido oscila un sistema masa-resorte?", scene: "Aislamiento sísmico, relojes mecánicos y sensores MEMS." },
  interferencia: { labId: "wave", defaults: {}, curiosity: "¿Cómo puede la suma de dos ondas brillantes producir oscuridad o silencio?", scene: "Cancelación activa de ruido en audífonos e interferómetros ópticos." },
  gasideal: { labId: "pvthermo", defaults: { pvT: 320, pvV1: 2.0, pvV2: 6.0 }, curiosity: "¿Cómo se ve el trabajo útil de un pistón como un área pintada en una gráfica?", scene: "Compresores, motores de combustión interna y ciclos de refrigeración." },
  primeraley: { labId: "pvthermo", defaults: { pvT: 360, pvV1: 1.5, pvV2: 5.5 }, curiosity: "Cuando calientas un gas en un cilindro, ¿cuánto se vuelve movimiento y cuánto temperatura?", scene: "Balance de energía en turbinas y cámaras de combustión." },
  estequiometria: { labId: "molecule", defaults: {}, curiosity: "¿Por qué el reactivo que se acaba primero manda sobre todo el producto que puedes fabricar?", scene: "Dosificación exacta en reactores químicos industriales y síntesis de materiales." },
  hidrogeno: { labId: "spectrum", defaults: {}, curiosity: "¿Por qué los átomos emiten solo colores muy específicos y no un arcoíris continuo?", scene: "Espectroscopía para identificar elementos en estrellas y laboratorios." },
  acidez: { labId: "phtitration", defaults: { titPka: 4.76, titVb: 12.5 }, curiosity: "¿Por qué bajar solo 1 unidad de pH multiplica por 10 la acidez real de una disolución?", scene: "Monitoreo ambiental de aguas residuales y sistemas amortiguadores biológicos." },
  capacitancia: { labId: "dccircuit", defaults: { dcMode: 1, dcV: 12, dcR1: 4, dcR2: 6 }, curiosity: "¿Qué cambia entre conectar componentes en un solo camino (serie) o en varios caminos (paralelo)?", scene: "Redes de alimentación eléctrica, placas electrónicas y bancos de energía." },
};

const GROUP_FALLBACK = {
  matematicas: (l) => {
    const t = `${l.id} ${l.title} ${l.tag}`.toLowerCase();
    if (/l[ií]mite|contin/.test(t)) return { labId: "limits", defaults: { limDx: 0.45, limEps: 0.6 } };
    if (/integral|area|riemann|volumen|sólid/.test(t)) return { labId: "riemann", defaults: { rieN: 8, rieB: 2.0, rieMethod: 1 } };
    if (/vector|cruz|plano|espacio|3d|recta/.test(t)) return { labId: "vectors3d", defaults: {} };
    if (/matriz|base|eigen|determinante|sistema|gauss/.test(t)) return { labId: "matrix2d", defaults: {} };
    if (/complej|polinomi|ra[ií]z/.test(t)) return { labId: "complex", defaults: {} };
    if (/curva|gradiente|parcial|campo|diverg|rotacion/.test(t)) return { labId: "field", defaults: {} };
    if (/optim|m[aá]xim|m[ií]nim/.test(t)) return { labId: "optimization", defaults: {} };
    return { labId: "derivative", defaults: { a: 1.0, h: 0.5 } };
  },
  aplicadas: (l) => {
    const t = `${l.id} ${l.title} ${l.tag}`.toLowerCase();
    if (/edo|ecuaci[oó]n diferencial|oscil|laplace|fourier|amortig/.test(t)) return { labId: "odephase", defaults: { odeZeta: 0.35, odeW0: 2.5 } };
    if (/prob|estad|distrib|normal|gauss|bayes|hip[oó]tesis|media|varianza/.test(t)) return { labId: "montecarlo", defaults: { mcN: 20, mcP: 0.5 } };
    if (/num[eé]ric|newton|interpol|aproxim|error/.test(t)) return { labId: "numerical", defaults: {} };
    if (/fricc|inclin|newton|cinem|din[aá]m|trayect|proyect/.test(t)) return { labId: "incline", defaults: { incTheta: 30, incMu: 0.2, incM: 5 } };
    if (/est[aá]t|momento|equilib|viga|armadura|centroide/.test(t)) return { labId: "forces", defaults: {} };
    if (/dibujo|escala|proyecc|isom/.test(t)) return { labId: "vectors3d", defaults: {} };
    return { labId: "normaldist", defaults: {} };
  },
  fisica: (l) => {
    const t = `${l.id} ${l.title} ${l.tag}`.toLowerCase();
    if (/circuit|ohm|kirchhoff|resist|volt|corriente|capacit/.test(t)) return { labId: "dccircuit", defaults: { dcMode: 0, dcV: 12, dcR1: 4, dcR2: 6 } };
    if (/el[eé]ctric|gauss|campo|coulomb|potencial|magnet|maxwell/.test(t)) return { labId: "electric", defaults: {} };
    if (/termo|entrop|calor|carnot|presi[oó]n|gas|ley/.test(t)) return { labId: "pvthermo", defaults: { pvT: 320, pvV1: 2.0, pvV2: 6.0 } };
    if (/onda|[oó]ptic|ac[uú]st|lente|refracc|interf|difrac/.test(t)) return { labId: "wave", defaults: {} };
    if (/cu[aá]nt|modern|bohr|fot[oó]n|banda|semicond|espectro/.test(t)) return { labId: "spectrum", defaults: {} };
    if (/medici|incertid|experim|error/.test(t)) return { labId: "measurement", defaults: {} };
    return { labId: "incline", defaults: { incTheta: 28, incMu: 0.15, incM: 5 } };
  },
  quimica: (l) => {
    const t = `${l.id} ${l.title} ${l.tag}`.toLowerCase();
    if (/ph|[aá]cid|base|titul|equilib|amortig|biolog/.test(t)) return { labId: "phtitration", defaults: { titPka: 4.76, titVb: 12.5 } };
    if (/geometr|enlace|vsepr|hibrid|molec|polar|org[aá]n/.test(t)) return { labId: "vsepr", defaults: { vsDomains: 4, vsLone: 0 } };
    if (/termo|entalp|gas|energ/.test(t)) return { labId: "pvthermo", defaults: { pvT: 300, pvV1: 2.0, pvV2: 5.0 } };
    return { labId: "molecule", defaults: {} };
  },
};

const courseGroupMap = new Map(catalog.courses.map((c) => [c.id, c.group]));

export function getLessonVisualSpec(lesson) {
  if (!lesson) return null;
  const bespoke = BESPOKE_MAP[lesson.id];
  if (bespoke) {
    return {
      lessonId: lesson.id,
      labId: bespoke.labId,
      defaults: bespoke.defaults || {},
      visualTier: VISUAL_AUDIT_TIERS.BESPOKE,
      curiosityQuestion: bespoke.curiosity,
      everydayScene: bespoke.scene,
      challengePrompt: `Mueve al menos un control en la simulación para descubrir cómo responde «${lesson.title}».`,
    };
  }
  const group = courseGroupMap.get(lesson.subjectIds?.[0]) || "matematicas";
  const mapped = lesson.viz
    ? { labId: lesson.viz, defaults: {} }
    : GROUP_FALLBACK[group](lesson);
  return {
    lessonId: lesson.id,
    labId: mapped.labId,
    defaults: mapped.defaults || {},
    visualTier: lesson.viz ? VISUAL_AUDIT_TIERS.BESPOKE : VISUAL_AUDIT_TIERS.MAPPED,
    curiosityQuestion: `¿Qué cambia primero cuando modificas una variable clave en «${lesson.title}»?`,
    everydayScene: `Este concepto aparece en problemas reales de ${lesson.tag.toLowerCase()} e ingeniería moderna.`,
    challengePrompt: `Experimenta con los parámetros de la simulación para conectar la intuición gráfica con la fórmula.`,
  };
}

export function getVisualAuditSummary() {
  const byGroup = {};
  const byLab = {};
  let bespokeCount = 0;
  let mappedCount = 0;

  for (const l of lessons) {
    const spec = getLessonVisualSpec(l);
    const group = courseGroupMap.get(l.subjectIds?.[0]) || "matematicas";
    byGroup[group] ??= { total: 0, bespoke: 0, mapped: 0 };
    byGroup[group].total++;
    if (spec.visualTier === VISUAL_AUDIT_TIERS.BESPOKE) {
      bespokeCount++;
      byGroup[group].bespoke++;
    } else {
      mappedCount++;
      byGroup[group].mapped++;
    }
    byLab[spec.labId] = (byLab[spec.labId] || 0) + 1;
  }

  return {
    totalLessons: lessons.length,
    bespokeCount,
    mappedCount,
    totalWithInteractiveVisual: bespokeCount + mappedCount,
    totalLabsCatalog: 47,
    byGroup,
    uniqueLabsUsed: Object.keys(byLab).length,
    byLab,
  };
}
