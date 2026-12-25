# Matriz de Cobertura Académica y Rigor Científico — Quetzal Academy V14.0.0

## 1. Resumen global verificado (`validate_v14_corpus.mjs`)

| Dimensión | V13.0.0 | V14.0.0 | Estado |
| :--- | ---: | ---: | :--- |
| Licenciaturas FI-UNAM | 15 | 15 | Conservado (`15/15`) |
| Planes de estudio oficiales verificados | 28 | 28 | Conservado (`academicPlans.plans`) |
| Planes históricos pendientes explícitos | 17 | 17 | Registrados sin inventar (`academicPlans.pending`) |
| Asignaturas DCB indexadas | 38 | 38 | Conservado (`38/38`) |
| Lecciones interactivas (3 niveles + A–J) | 189 | 189 | Conservado |
| Guías pedagógicas estructuradas | 189 | 189 | Cobertura `100%` |
| Reactivos verificables | 1,175 | 1,175 | Conservado |
| Series guiadas paso a paso (4 modalidades) | 61 | 61 | Cobertura `38/38` materias DCB |
| Módulos preuniversitarios (Modo Desde Cero) | 9 | 9 | Conservado |
| Expresiones Q-01 (`Q01_MOODS`) | 13 | 13 | Conservado |
| Laboratorios interactivos totales | 37 | **47** | `+10` laboratorios científicos dedicados V14 |
| Lecciones con simulación dedicada (`bespoke-lab`) | 28 | **60** | `+32` lecciones promovidas (`+114%`) |
| Lecciones con simulación mapeada (`mapped-parametric`) | 161 | **129** | `-32` dependencias genéricas |
| Recursos DCB enlazados | 1,016 (índice) | **1,016** | Clasificados (`617` exámenes, `112` series) + `23/23` HTTP live OK |
| Problemas completos tipo examen FI (14 fases) | — | **10** | Nuevo Centro de Exámenes FI |
| Familias paramétricas dinámicas | — | **16** | Nuevo en **8** dominios científicos |
| Presets de pizarra científica interactiva | — | **8** | Nuevo con SVG nativo y validador de equivalencia |
| Acciones contextuales del Tutor Q-01 | — | **9** | Nuevo con etiqueta determinista explícita |

## 2. Cobertura visual por área del conocimiento (`getVisualAuditSummary`)

| Área | Lecciones totales | Simulaciones dedicadas (`bespoke-lab`) | Mapeadas (`mapped-parametric`) | Cobertura visual |
| :--- | ---: | ---: | ---: | ---: |
| Matemáticas | 65 | 21 | 44 | `100%` |
| Ciencias aplicadas | 53 | 14 | 39 | `100%` |
| Física | 49 | 19 | 30 | `100%` |
| Química y biología | 22 | 6 | 16 | `100%` |
| **Total** | **189** | **60** | **129** | **`100%` (`38` labs únicos asignados)** |

## 3. Los 10 nuevos laboratorios científicos dedicados V14 (`dist/js/ui/labs-v14.js`)

Todos implementan ecuaciones reales, unidades SI, limitaciones explícitas del modelo, SVG nativo sin `<foreignObject>` y secuencia pedagógica (predicción inicial → experimentación → explicación → desafío final):

1. `doubleint` — Integrales múltiples (volumen por regla del punto medio 6×6 sobre `z = 1 + x² + y²`).
2. `vecfield` — Campos vectoriales: divergencia `∇·F = 2k` y rotacional `(∇×F)_z = 2ω`.
3. `eigen2d` — Autovalores y autovectores reales ortogonales de matriz simétrica 2×2.
4. `odesystem` — Sistemas EDO 2×2 (retrato de fase integrado con RK4, foco estable / centro / foco inestable).
5. `nummethods` — Bisección vs Newton-Raphson para `f(x) = x² − c`.
6. `rotdynamics` — Dinámica rotacional (`τ = Iα`, disco macizo vs aro delgado).
7. `heattransfer` — Transferencia de calor por conducción estacionaria (Ley de Fourier, `q̇ = kAΔT/L`).
8. `fluids` — Fluidos: efecto Venturi y Bernoulli (`P₁ − P₂ = ½ρ(v₂² − v₁²)`).
9. `optics` — Óptica geométrica en lentes delgadas (`1/f = 1/s_o + 1/s_i`).
10. `chemkin` — Cinética química de 1er orden (`[A](t) = [A]₀e^(−kt)`, vida media `t₁/₂ = ln(2)/k`).

## 4. Generador dinámico paramétrico (`16` familias en `8` dominios)

| Dominio | ID | Tema | Dificultad | Unidad |
| :--- | :--- | :--- | :--- | :--- |
| Álgebra | `alg-quadratic` | Ecuación cuadrática (conjunto solución) | Básica-Media | adimensional |
| Álgebra | `alg-system2x2` | Sistema lineal 2×2 (vector solución) | Media | adimensional |
| Cálculo | `calc-tangent` | Pendiente y derivada de un polinomio | Media | adimensional |
| Cálculo | `calc-def-integral` | Integral definida de un polinomio | Media | adimensional |
| Álgebra lineal | `la-det2x2` | Determinante de una matriz 2×2 | Básica | adimensional |
| Álgebra lineal | `la-dotproj` | Producto punto en ℝ³ | Básica-Media | adimensional |
| Ecuaciones diferenciales | `ode-linear1` | EDO separable de 1er orden (residuo) | Media | adimensional |
| Ecuaciones diferenciales | `ode-const2` | Ecuación característica de EDO 2º orden | Media-Alta | adimensional |
| Mecánica | `mech-incline` | Aceleración en plano inclinado con fricción | Media | `m/s^2` |
| Mecánica | `mech-torque` | Momento (torca) respecto a un apoyo | Básica-Media | `N*m` |
| Probabilidad | `prob-binomial` | Esperanza y varianza binomial | Básica | adimensional |
| Probabilidad | `prob-bayes` | Probabilidad total (base de Bayes) | Media | adimensional |
| Termodinámica | `thermo-isobaric` | Trabajo de expansión isobárica | Básica-Media | `J` |
| Termodinámica | `thermo-carnot` | Eficiencia máxima de Carnot | Básica | `%` |
| Electromagnetismo | `em-ohmpower` | Potencia eléctrica en resistor | Básica-Media | `W` |
| Electromagnetismo | `em-coulomb` | Fuerza electrostática de Coulomb | Media | `N` |

## 5. Carreras FI-UNAM (15 carreras, 28 planes verificados, 17 pendientes)

| Carrera | División | Planes verificados |
| :--- | :--- | ---: |
| Ingeniería Aeroespacial | DIMeI | 3 |
| Ingeniería Ambiental | DICyG | 1 |
| Ingeniería Civil | DICyG | 3 |
| Ingeniería en Computación | DIE | 3 |
| Ingeniería Eléctrica Electrónica | DIE | 2 |
| Ingeniería Geofísica | DICT | 2 |
| Ingeniería Geológica | DICT | 2 |
| Ingeniería Geomática | DICyG | 1 |
| Ingeniería Industrial | DIMeI | 2 |
| Ingeniería Mecánica | DIMeI | 2 |
| Ingeniería Mecatrónica | DIMeI | 1 |
| Ingeniería de Minas y Metalurgia | DICT | 2 |
| Ingeniería Petrolera | DICT | 1 |
| Ingeniería en Sistemas Biomédicos | DIE | 1 |
| Ingeniería en Telecomunicaciones | DIE | 2 |
| **Total** | — | **28 (+ 17 pendientes explícitos)** |

## 6. Distinción estricta de procedencia y rigor académico

- **Material oficial institucional:** exclusivamente los `1,016` enlaces del catálogo DCB (`dcb.ingenieria.unam.mx`) y los `28` planes oficiales verificados FI-UNAM. No se redistribuyen dentro de Quetzal Academy.
- **Material original de Quetzal Academy:** las `189` lecciones, `1,175` reactivos, `61` series guiadas, `9` módulos preuniversitarios, `10` problemas completos del Centro de Exámenes FI, `16` familias paramétricas, `8` presets de pizarra y `47` laboratorios interactivos.
- **Soluciones oficiales vs verificadas por Quetzal Academy:** las soluciones de los problemas originales y del generador paramétrico son desarrolladas y autoverificadas algorítmicamente por Quetzal Academy (equivalencia algebraica, SI, vectores, matrices, conjuntos y residuos de EDO). No se atribuyen a la UNAM ni se declaran solucionarios oficiales donde no constan.
- **Pendiente de revisión docente:** todo contenido pedagógico original creado por Quetzal AAFI es una iniciativa estudiantil independiente sin aval institucional ni revisión docente formal.
- **Estimaciones adaptativas:** los `7` niveles de dominio reflejan únicamente evidencia registrada en la plataforma; **no constituyen garantía ni predicción oficial de aprobación**.
