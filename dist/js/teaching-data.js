// Guías originales V9. Fórmulas TeX; dominio y condiciones explícitos.
export const teachingGuides = {
  "idea": {
    "opening": "El velocímetro de un automóvil responde a una pregunta muy concreta: ¿qué tan rápido voy ahora? Dividir todos los kilómetros del viaje entre todas las horas solo nos da el promedio. Vamos a acercarnos al instante que nos interesa.",
    "prerequisites": [
      {
        "word": "Función",
        "meaning": "Una regla que asigna una salida a cada entrada permitida. Si la entrada cambia, podemos comparar las salidas.",
        "exampleTex": "f(x)=x^2,\\quad f(2)=4"
      },
      {
        "word": "Incremento",
        "meaning": "Lo que agregamos a una cantidad; puede ser positivo o negativo.",
        "exampleTex": "x\\longrightarrow x+h"
      },
      {
        "word": "Pendiente",
        "meaning": "Cuánto cambia la altura de una recta por cada unidad de avance horizontal.",
        "exampleTex": "m=\\frac{\\Delta y}{\\Delta x}"
      }
    ],
    "levels": {
      "zero": {
        "title": "De un viaje completo a un solo instante",
        "paragraphs": [
          "Imagina que una posición se describe con \\(f(t)=t^2\\), en metros, y el tiempo se mide en segundos. En \\(t=2\\) estás a \\(4\\) metros; en \\(t=3\\), a \\(9\\). Avanzaste \\(5\\) metros en un segundo: esa velocidad media es \\(5\\,\\mathrm{m/s}\\).",
          "Ahora mira un intervalo más pequeño: de \\(2\\) a \\(2.1\\). La posición pasa de \\(4\\) a \\(4.41\\). La velocidad media es \\(0.41/0.1=4.1\\,\\mathrm{m/s}\\). Nos acercamos a una medición del instante \\(2\\).",
          "Llamamos \\(h\\) al pequeño cambio de tiempo. Para comparar, calculamos «posición nueva menos posición anterior» y dividimos entre «tiempo transcurrido». Si esas razones se acercan a un único número al hacer \\(h\\) tan pequeño como queramos, ese número es la derivada.",
          "Para \\(f(t)=t^2\\), la razón se simplifica a \\(2t+h\\), mientras \\(h\\ne0\\). En \\(t=2\\), se acerca a \\(4\\). No sustituimos cero en una división entre cero: primero simplificamos y después tomamos el límite."
        ],
        "takeaway": "La derivada mide el cambio en un instante. Aquí \\(f\\prime(2)=4\\,\\mathrm{m/s}\\), aunque la velocidad media de todo un segundo sea distinta."
      },
      "normal": {
        "title": "Cuatro pasos con una razón detrás de cada uno",
        "paragraphs": [
          "La definición es \\(f\\prime(a)=\\lim_{h\\to0}[f(a+h)-f(a)]/h\\). El numerador compara salidas; el denominador compara entradas. La secante usa dos puntos y su límite proporciona la pendiente tangente.",
          "Para \\(f(x)=x^2\\): evalúa \\(f(x+h)=(x+h)^2\\); resta \\(f(x)\\) para obtener \\(2xh+h^2\\); divide entre \\(h\\ne0\\); toma el límite de \\(2x+h\\). Resulta \\(f\\prime(x)=2x\\).",
          "En un punto interior exigimos que el límite exista por ambos lados y sea finito. Una esquina, como la de \\(|x|\\) en cero, tiene pendientes laterales distintas y no tiene derivada allí."
        ],
        "commonError": "\\((x+h)^2\\) contiene el término \\(2xh\\). Omitirlo convierte la cuenta en otra función. Cancelar \\(h\\) también requiere que aparezca como factor de todo el numerador."
      },
      "exam": {
        "title": "Demuestra la pendiente sin usar la regla de potencia",
        "paragraphs": [
          "Si el enunciado pide definición o cuatro pasos, no basta con citar una regla. Escribe la razón incremental y conserva la restricción del incremento.",
          "Para un polinomio cúbico, expande el binomio, agrupa las potencias de \\(h\\), factoriza \\(h\\), divide y finalmente toma el límite. Puedes fijar el punto desde el inicio si solo piden una pendiente.",
          "Comprueba que una secante cercana dé un valor próximo; esa comprobación numérica detecta errores, pero no sustituye la prueba del límite."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Usa la definición para hallar la pendiente de \\(f(x)=x^3\\) en \\(x=2\\). Escribe el valor de la pendiente.",
          "formula": "\\lim_{h\\to0}\\frac{(2+h)^3-8}{h}",
          "answer": "12",
          "hint": "Expande: \\((2+h)^3=8+12h+6h^2+h^3\\).",
          "explain": "Con \\(h\\ne0\\), el cociente es \\(12+6h+h^2\\). Su límite es \\(12\\). El término constante \\(8\\) desaparece al restar la salida anterior."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Qué estamos comparando?",
        "text": "Olvida el límite un momento. Si avanzas de \\(4\\) a \\(9\\) metros entre los segundos \\(2\\) y \\(3\\), divide el cambio de posición, \\(9-4\\), entre el cambio de tiempo, \\(3-2\\). Eso es un promedio de ese intervalo, no una lectura instantánea.",
        "formula": "\\frac{9-4}{3-2}=5\\,\\mathrm{m/s}"
      },
      "easier": {
        "title": "Empieza con una recta",
        "text": "En \\(f(x)=3x\\), aumentar la entrada una unidad siempre aumenta la salida tres. Con media unidad aumenta una y media: la razón sigue siendo tres. La derivada de esta recta es tres en cualquier punto.",
        "formula": "\\frac{3(x+h)-3x}{h}=3,\\quad h\\ne0"
      },
      "why": {
        "title": "¿Por qué dividimos entre el incremento?",
        "text": "Un cambio de diez metros puede ser rápido o lento: depende del tiempo empleado. Dividir convierte el cambio total en cambio por unidad. Después reducimos el intervalo para describir un instante.",
        "formula": "\\frac{\\text{cambio de salida}}{\\text{cambio de entrada}}"
      },
      "drawing": {
        "title": "Acerca el segundo punto",
        "text": "En la gráfica de \\(x^2\\), fija primero el punto de la tangente. Reduce el incremento positivo y luego el negativo. Observa cómo las pendientes secantes se acercan al mismo valor; nunca necesitas una secante con dos puntos idénticos.",
        "viz": "derivative"
      },
      "anotherExample": {
        "title": "Una función que baja",
        "text": "Para \\(f(x)=5-2x\\), el mismo proceso da una pendiente negativa: al avanzar hacia la derecha, la salida disminuye.",
        "formula": "f(x)=5-2x",
        "steps": [
          [
            "Evalúa la entrada nueva",
            "f(x+h)=5-2x-2h"
          ],
          [
            "Resta y divide",
            "\\frac{f(x+h)-f(x)}{h}=\\frac{-2h}{h}=-2\\quad(h\\ne0)"
          ],
          [
            "Toma el límite",
            "f\\prime(x)=-2"
          ]
        ]
      },
      "origin": {
        "title": "¿De dónde sale la definición?",
        "text": "La pendiente de una recta se calcula con dos puntos. Usamos los puntos de una curva y después hacemos que se acerquen. El límite recoge el valor al que se aproximan sus pendientes.",
        "steps": [
          [
            "Puntos de la curva",
            "P=(a,f(a)),\\quad Q=(a+h,f(a+h))"
          ],
          [
            "Pendiente de la secante",
            "m_{PQ}=\\frac{f(a+h)-f(a)}{(a+h)-a}"
          ],
          [
            "Pendiente local, si existe",
            "f\\prime(a)=\\lim_{h\\to0}m_{PQ}"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Una secante usa dos puntos distintos. ¿Qué convierte sus pendientes en una derivada?",
      "options": [
        "Que el incremento sea exactamente cero.",
        "Que las pendientes se acerquen a un mismo valor finito cuando \\(h\\to0\\).",
        "Que la función tenga valores positivos."
      ],
      "answer": "1",
      "explain": "La derivada es el límite de las pendientes. Poner \\(h=0\\) directamente en el cociente original produce una división no definida."
    },
    "prerequisiteLessonIds": [],
    "diagram": "derivative"
  },
  "rules": {
    "opening": "Ya entendiste qué mide una derivada. Ahora necesitamos calcularla sin repetir una expansión larga cada vez. Las reglas son atajos demostrables: primero reconocemos la estructura y luego elegimos el atajo.",
    "prerequisites": [
      {
        "word": "Término",
        "meaning": "Una parte de una suma. El signo pertenece al término que sigue.",
        "exampleTex": "2x^3-5x+4"
      },
      {
        "word": "Producto",
        "meaning": "Una multiplicación de funciones; ambas pueden cambiar.",
        "exampleTex": "u(x)v(x)"
      },
      {
        "word": "Dominio",
        "meaning": "Las entradas para las que la expresión está definida. No podemos dividir entre cero.",
        "exampleTex": "\\frac{x}{x+2},\\quad x\\ne-2"
      }
    ],
    "levels": {
      "zero": {
        "title": "Mira la operación que une las piezas",
        "paragraphs": [
          "En \\(2x^3-5x+4\\) hay una suma de tres términos. Derivamos cada uno: la potencia aporta \\(6x^2\\), el término lineal aporta \\(-5\\), y el cuatro fijo aporta cero. Resultado: \\(6x^2-5\\).",
          "La regla de potencia dice: el exponente baja multiplicando y luego disminuye uno. Así \\(x^4\\) pasa a \\(4x^3\\). El número que multiplica fuera se conserva.",
          "Un producto merece otro cuidado. En \\(x\\sin x\\) cambian tanto \\(x\\) como \\(\\sin x\\). Se suman dos aportes: cambia la primera mientras conservas la segunda, y cambia la segunda mientras conservas la primera.",
          "Una fracción tampoco se deriva dividiendo derivadas. Antes de calcular, pregúntate: ¿es suma, producto, cociente o una función dentro de otra? Esa decisión organiza la cuenta."
        ],
        "takeaway": "Las sumas se derivan término a término; los productos y cocientes tienen reglas propias. Identificar la operación exterior evita elegir una regla equivocada."
      },
      "normal": {
        "title": "Reglas con estructura y dominio",
        "paragraphs": [
          "Para funciones derivables: \\((au+bv)\\prime=au\\prime+bv\\prime\\), \\((uv)\\prime=u\\prime v+uv\\prime\\), y \\((u/v)\\prime=(u\\prime v-uv\\prime)/v^2\\), donde \\(v\\ne0\\).",
          "En \\(x/(x+2)\\), toma \\(u=x\\) y \\(v=x+2\\). El numerador derivado es \\(1(x+2)-x(1)=2\\), por lo que la derivada es \\(2/(x+2)^2\\), con \\(x\\ne-2\\).",
          "La regla \\((x^n)\\prime=nx^{n-1}\\) se aplica donde la potencia real sea definida y derivable. Para raíces y exponentes no enteros, revisa el dominio. Las derivadas trigonométricas habituales suponen ángulos en radianes."
        ],
        "commonError": "\\((u/v)\\prime\\) no es \\(u\\prime/v\\prime\\). Por ejemplo, \\((x/x)\\prime=0\\) para \\(x\\ne0\\), mientras que dividir las derivadas daría uno."
      },
      "exam": {
        "title": "Elige la cuenta más corta sin cambiar la función",
        "paragraphs": [
          "Si hay factores polinómicos pequeños, puedes usar producto o expandir antes. Si hay un cociente, verifica el dominio incluso si cancelas factores.",
          "Deriva \\((x^2+1)(x^3-2x)\\) con producto y simplifica; alternativamente expande a \\(x^5-x^3-2x\\) antes de derivar.",
          "Comprueba por una segunda ruta algebraica. Sustituir un solo valor puede detectar un error, pero no demuestra que dos expresiones sean la misma derivada."
        ],
        "challenge": {
          "type": "expr",
          "prompt": "Deriva el producto. Escribe una expresión equivalente en su dominio.",
          "formula": "f(x)=(x^2+1)(x^3-2x)",
          "answer": "5*x^4-3*x^2-2",
          "hint": "Puedes expandir primero: \\(f(x)=x^5-x^3-2x\\).",
          "explain": "Por producto, \\(f\\prime=2x(x^3-2x)+(x^2+1)(3x^2-2)=5x^4-3x^2-2\\). Ambas rutas dan el mismo polinomio, definido para todo real."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Por qué aparecen dos sumandos?",
        "text": "Piensa en el área de un rectángulo cuyas dos dimensiones crecen. Aumenta una franja porque cambia el ancho y otra porque cambia el largo. En el límite aparecen esos dos aportes; multiplicar solo las dos derivadas omitiría ambos.",
        "formula": "(uv)\\prime=u\\prime v+uv\\prime"
      },
      "easier": {
        "title": "Primero una suma pequeña",
        "text": "En \\(3x^2+7\\), el siete no cambia al mover la entrada. Solo cambia el término cuadrático: conserva el tres, baja el dos y reduce el exponente.",
        "formula": "(3x^2+7)\\prime=3(2x)+0=6x"
      },
      "why": {
        "title": "¿Por qué se conserva el coeficiente?",
        "text": "Si una función se multiplica por cinco, cualquier diferencia entre dos salidas también se multiplica por cinco. Dividir entre el mismo incremento conserva ese factor, y el límite también.",
        "formula": "\\frac{5f(x+h)-5f(x)}{h}=5\\frac{f(x+h)-f(x)}{h}"
      },
      "drawing": {
        "title": "El área explica el producto",
        "text": "Dibuja un rectángulo con lados \\(u\\) y \\(v\\). Al agregar pequeños incrementos, distingue las dos franjas y la esquina. Divide el cambio de área entre el cambio de entrada: la contribución de la esquina tiende a cero cuando ambas funciones son derivables.",
        "viz": null
      },
      "anotherExample": {
        "title": "Un producto trigonométrico",
        "text": "En \\(x\\cos x\\), ninguna de las dos piezas es una constante. Conserva el signo menos de la derivada del coseno; los ángulos se miden en radianes.",
        "formula": "f(x)=x\\cos x",
        "steps": [
          [
            "Nombra los factores",
            "u=x,\\quad v=\\cos x"
          ],
          [
            "Deriva cada factor",
            "u\\prime=1,\\quad v\\prime=-\\sin x"
          ],
          [
            "Suma los dos aportes",
            "f\\prime(x)=\\cos x-x\\sin x"
          ]
        ]
      },
      "origin": {
        "title": "La regla del cociente viene de un producto",
        "text": "Escribe la fracción como \\(u\\,v^{-1}\\). Aplica producto y cadena; al reunir los términos aparece el denominador al cuadrado. Esto explica también por qué exige \\(v\\ne0\\).",
        "steps": [
          [
            "Reescribe sin dividir",
            "\\frac uv=uv^{-1}"
          ],
          [
            "Deriva los dos factores",
            "(uv^{-1})\\prime=u\\prime v^{-1}-uv^{-2}v\\prime"
          ],
          [
            "Usa un denominador común",
            "\\left(\\frac uv\\right)\\prime=\\frac{u\\prime v-uv\\prime}{v^2},\\quad v\\ne0"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Para \\(f(x)=x\\sin x\\), ¿qué estructura debes reconocer antes de derivar?",
      "options": [
        "Un producto de dos funciones que dependen de la entrada.",
        "Una constante multiplicada por una función.",
        "Un cociente de derivadas."
      ],
      "answer": "0",
      "explain": "Aquí \\(x\\) y \\(\\sin x\\) cambian. La regla del producto da \\(\\sin x+x\\cos x\\), con radianes."
    },
    "prerequisiteLessonIds": [
      "idea"
    ],
    "diagram": null
  },
  "chain": {
    "opening": "Imagina dos máquinas conectadas: la primera transforma tu número y la segunda trabaja con el resultado. Para saber cuánto cambia la salida final, debemos contar el efecto de las dos, no solo el de la última.",
    "prerequisites": [
      {
        "word": "Composición",
        "meaning": "Usar la salida de una función como entrada de otra.",
        "exampleTex": "x\\longmapsto u=3x+1\\longmapsto y=u^2"
      },
      {
        "word": "Interior y exterior",
        "meaning": "Interior: la operación que se hace primero. Exterior: la que recibe ese resultado.",
        "exampleTex": "y=(3x+1)^2"
      },
      {
        "word": "Razón de cambio",
        "meaning": "Cambio de una cantidad por unidad de otra. Aquí cada máquina tiene su propia razón.",
        "exampleTex": "\\frac{du}{dx},\\quad\\frac{dy}{du}"
      }
    ],
    "levels": {
      "zero": {
        "title": "Dos máquinas; dos efectos",
        "paragraphs": [
          "Prueba la entrada \\(x=2\\). La primera máquina calcula \\(3x+1=7\\). La segunda eleva ese siete al cuadrado y entrega \\(49\\). No son dos términos sumados: el resultado de una operación entra en la otra.",
          "Llama \\(u\\) al resultado intermedio. La primera máquina cambia \\(u\\) a razón de tres unidades por cada unidad de \\(x\\). La segunda, \\(y=u^2\\), cambia a razón de \\(2u\\) por unidad de \\(u\\).",
          "Los efectos se multiplican: \\(dy/dx=(2u)(3)\\). Devuelve al final el nombre completo de \\(u\\): la derivada es \\(6(3x+1)\\). En \\(x=2\\), la pendiente es \\(42\\).",
          "La frase útil es «deriva lo de afuera conservando lo de adentro; después multiplica por la derivada de adentro». Debes poder señalar las dos máquinas para que esa frase tenga sentido."
        ],
        "takeaway": "La salida final siente dos cambios encadenados. Olvidar la derivada interior es ignorar una de las máquinas."
      },
      "normal": {
        "title": "Componer no es multiplicar",
        "paragraphs": [
          "Si \\(y=F(g(x))\\), entonces \\(y\\prime=F\\prime(g(x))\\,g\\prime(x)\\), cuando la interior es derivable y la exterior es derivable en la salida correspondiente.",
          "Para \\(\\sin(x^2)\\), la interior es \\(x^2\\) y la exterior es el seno: \\(y\\prime=\\cos(x^2)\\,2x\\). Para \\((\\sin x)^2\\), la interior es \\(\\sin x\\) y la exterior es el cuadrado: \\(y\\prime=2\\sin x\\cos x\\). Son funciones diferentes.",
          "Puedes tener más de dos capas. En \\(e^{(x^2+1)^3}\\), avanza de afuera hacia adentro y multiplica cada factor. Conserva el argumento de cada función hasta que le toque derivarse."
        ],
        "commonError": "En \\(e^{2x}\\), la derivada es \\(2e^{2x}\\), no \\(e^{2x}\\). Tampoco cambies \\(\\sin(x^2)\\) por \\((\\sin x)^2\\): los paréntesis describen máquinas distintas."
      },
      "exam": {
        "title": "Reconoce capas antes de abrir paréntesis",
        "paragraphs": [
          "Una potencia de un polinomio, una raíz de una suma o una trigonométrica con argumento variable suelen pedir cadena. No es necesario expandir una cuarta potencia.",
          "Para \\([g(x)]^4\\), escribe \\(4[g(x)]^3g\\prime(x)\\). Evalúa el polinomio interior y su derivada por separado en el punto solicitado.",
          "Comprueba que no perdiste el factor interior y que todo pertenece al dominio. Si la interior tiene derivada cero en un punto y la exterior es derivable allí, la composición también tendrá derivada cero allí."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Halla \\(f\\prime(2)\\) sin expandir la cuarta potencia.",
          "formula": "f(x)=(2x^2-3x+1)^4",
          "answer": "540",
          "hint": "En \\(x=2\\), la interior vale \\(3\\) y su derivada vale \\(5\\).",
          "explain": "\\(f\\prime(x)=4(2x^2-3x+1)^3(4x-3)\\). En dos: \\(4\\cdot3^3\\cdot5=540\\). El factor cinco viene de la primera máquina."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "Sigue un número por las dos máquinas",
        "text": "En \\((3x+1)^2\\), tapa el exponente por un momento: primero conviertes \\(x\\) en \\(u=3x+1\\). Ahora tapa la primera máquina: conviertes \\(u\\) en \\(u^2\\). Las pendientes se calculan respecto de entradas diferentes y se multiplican.",
        "formula": "\\underbrace{\\frac{dy}{du}}_{2u}\\;\\underbrace{\\frac{du}{dx}}_{3}=6u"
      },
      "easier": {
        "title": "Una máquina interior que duplica",
        "text": "Para \\(y=(2x)^2\\), puedes comprobarlo sin una regla nueva: es \\(4x^2\\), cuya derivada es \\(8x\\). La cadena reproduce eso: \\(2(2x)\\) por \\(2\\). Si olvidas ese último dos, obtienes la mitad.",
        "formula": "2(2x)\\cdot2=8x"
      },
      "why": {
        "title": "¿Por qué multiplicar?",
        "text": "Si la primera etapa produce tres unidades intermedias por unidad de entrada y la segunda produce aproximadamente catorce unidades finales por unidad intermedia, el efecto local es aproximadamente cuarenta y dos por unidad inicial. Es una explicación de tasas; la notación no convierte la prueba en una cancelación de fracciones ordinarias.",
        "formula": "\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}"
      },
      "drawing": {
        "title": "Dibuja el recorrido de una entrada",
        "text": "Escribe tres columnas: entrada, salida intermedia y salida final. Une \\(x\\), \\(3x+1\\) y \\((3x+1)^2\\) con dos flechas; anota sobre ellas las razones \\(3\\) y \\(2u\\). El orden de las flechas explica dónde debes evaluar cada derivada.",
        "viz": null
      },
      "anotherExample": {
        "title": "Una raíz que contiene una suma",
        "text": "En \\(\\sqrt{x^2+4}\\), la interior siempre es positiva. Deriva la raíz respecto de su entrada y luego el polinomio respecto de la entrada original.",
        "formula": "y=\\sqrt{x^2+4}",
        "steps": [
          [
            "Interior",
            "u=x^2+4,\\quad u\\prime=2x"
          ],
          [
            "Exterior",
            "\\frac{d}{du}\\sqrt{u}=\\frac1{2\\sqrt{u}}"
          ],
          [
            "Multiplica y simplifica",
            "y\\prime=\\frac{2x}{2\\sqrt{x^2+4}}=\\frac{x}{\\sqrt{x^2+4}}"
          ]
        ]
      },
      "origin": {
        "title": "Una aproximación después de otra",
        "text": "La derivabilidad dice que, cerca de una entrada, una función se comporta como una recta más un error pequeño. Sustituye la aproximación de la interior en la de la exterior: sus coeficientes de cambio se multiplican. La demostración completa controla los errores, incluso cuando el cambio intermedio es cero.",
        "steps": [
          [
            "Cambio de la interior",
            "\\Delta u=g\\prime(x)\\Delta x+o(\\Delta x)"
          ],
          [
            "Cambio de la exterior",
            "\\Delta y=F\\prime(g(x))\\Delta u+o(\\Delta u)"
          ],
          [
            "Coeficiente del cambio inicial",
            "y\\prime=F\\prime(g(x))g\\prime(x)"
          ]
        ]
      }
    },
    "check": {
      "prompt": "En \\(y=\\cos(5x)\\), ¿qué falta en la propuesta \\(y\\prime=-\\sin(5x)\\)?",
      "options": [
        "Cambiar el argumento por \\(x\\).",
        "Sumar cinco.",
        "Multiplicar por la derivada interior, \\(5\\)."
      ],
      "answer": "2",
      "explain": "La interior \\(5x\\) cambia cinco veces por cada unidad de entrada. Con radianes, la derivada completa es \\(-5\\sin(5x)\\)."
    },
    "prerequisiteLessonIds": [
      "idea",
      "rules"
    ],
    "diagram": null
  },
  "implicit": {
    "opening": "Un punto puede moverse sobre un aro sin que nadie nos dé su altura despejada. La ecuación del aro relaciona su posición horizontal y su altura. Podemos obtener la pendiente de esa relación sin resolver primero toda la ecuación.",
    "prerequisites": [
      {
        "word": "Relación implícita",
        "meaning": "Una ecuación que vincula dos variables sin dejar una de ellas sola.",
        "exampleTex": "x^2+y^2=25"
      },
      {
        "word": "Dependencia",
        "meaning": "Al movernos sobre una curva, la altura depende de la posición horizontal, al menos cerca de algunos puntos.",
        "exampleTex": "y=y(x)"
      },
      {
        "word": "Regla de la cadena",
        "meaning": "Para derivar una expresión que contiene la altura, también contamos cómo cambia esa altura.",
        "exampleTex": "\\frac{d}{dx}y^2=2y\\frac{dy}{dx}"
      }
    ],
    "levels": {
      "zero": {
        "title": "La altura también se está moviendo",
        "paragraphs": [
          "En la circunferencia \\(x^2+y^2=25\\), no puedes aumentar \\(x\\) y dejar siempre la misma altura: debes seguir sobre el aro. Cerca de \\((3,4)\\), si avanzas a la derecha, la altura baja.",
          "Derivamos toda la ecuación respecto de \\(x\\). La derivada de \\(x^2\\) es \\(2x\\). Para \\(y^2\\), recuerda que \\(y\\) también cambia: aparece \\(2y\\,y\\prime\\). El número fijo \\(25\\) da cero.",
          "Ahora despejamos: \\(2x+2y\\,y\\prime=0\\), de modo que \\(y\\prime=-x/y\\) si \\(y\\ne0\\). En \\((3,4)\\), la pendiente es \\(-3/4\\). El signo negativo coincide con la bajada que anticipamos.",
          "No necesitamos una sola fórmula para toda la circunferencia. Arriba y abajo hay ramas distintas. Estamos describiendo la curva cerca del punto elegido."
        ],
        "takeaway": "\\(y\\) no es una constante escondida. Derivar sus potencias exige contar su cambio mediante la regla de la cadena."
      },
      "normal": {
        "title": "Deriva la relación y después despeja",
        "paragraphs": [
          "Para \\(F(x,y)=0\\), deriva ambos miembros respecto de la misma variable. En un término \\(xy\\) usa producto: \\((xy)\\prime=y+xy\\prime\\). En una función de \\(y\\), usa cadena.",
          "Reúne todos los términos que contienen \\(y\\prime\\), factoriza y despeja. En \\(x^2+xy+y^2=7\\) resulta \\((x+2y)y\\prime=-(2x+y)\\).",
          "Con derivadas parciales continuas, la condición \\(F_y\\ne0\\) garantiza localmente una rama derivable \\(y(x)\\). En la circunferencia, \\(F_y=2y\\); en \\((5,0)\\) falla esa condición y la tangente es vertical. Nunca dividas entre un valor nulo."
        ],
        "commonError": "Escribir \\((y^2)\\prime=2y\\) supone equivocadamente que la variable de derivación es \\(y\\). Estamos derivando respecto de \\(x\\), por eso falta el factor \\(y\\prime\\)."
      },
      "exam": {
        "title": "No pierdas la derivada del producto mixto",
        "paragraphs": [
          "Primero verifica que el punto pertenezca a la curva. Identifica los términos mixtos y las funciones que contienen la variable dependiente.",
          "Deriva la relación completa, agrupa \\(y\\prime\\), despeja con denominador no nulo y sustituye el punto al final. Así conservas una fórmula que también permite revisar el dominio local.",
          "Comprueba el resultado sustituyendo la pendiente en la ecuación derivada. No basta con verificar que el punto satisface la ecuación original."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Halla la pendiente en \\((1,2)\\). Verifica primero que el punto pertenezca a la curva.",
          "formula": "x^2+xy+y^2=7",
          "answer": "-4/5",
          "hint": "La derivada de \\(xy\\) es \\(y+xy\\prime\\); agrupa los factores de \\(y\\prime\\).",
          "explain": "\\(1+2+4=7\\). Al derivar: \\(2x+y+xy\\prime+2yy\\prime=0\\). En el punto, \\(4+5y\\prime=0\\), por lo que \\(y\\prime=-4/5\\). El denominador es cinco, no cero."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Qué significa la prima que acompaña a la altura?",
        "text": "La prima representa cuánto cambia la altura al cambiar la posición horizontal. No es una nueva altura ni una potencia. Por eso \\(2y\\,y\\prime\\) combina el efecto del cuadrado con el cambio de la propia altura.",
        "formula": "\\frac{d}{dx}[y(x)]^2=2y(x)y\\prime(x)"
      },
      "easier": {
        "title": "Empieza por una recta sin despejar",
        "text": "En \\(x+y=8\\), si aumentas la posición horizontal una unidad, la altura debe bajar una para que la suma siga siendo ocho. Derivar la relación lo expresa sin despejar antes.",
        "formula": "1+y\\prime=0\\quad\\Rightarrow\\quad y\\prime=-1"
      },
      "why": {
        "title": "¿Por qué el lado derecho se vuelve cero?",
        "text": "El radio del aro es fijo. Al mover el punto, la cantidad \\(x^2+y^2\\) debe seguir valiendo veinticinco; su cambio total es cero. Los cambios de sus dos términos se compensan.",
        "formula": "2x+2yy\\prime=0"
      },
      "drawing": {
        "title": "Una circunferencia tiene dos alturas",
        "text": "Dibuja la circunferencia de radio cinco y marca \\((3,4)\\) y \\((3,-4)\\). En la rama superior la curva baja al avanzar a la derecha; en la inferior sube. La misma ecuación implícita contiene las dos pendientes.",
        "viz": null
      },
      "anotherExample": {
        "title": "Un producto que no puedes tratar como constante",
        "text": "En \\(xy=6\\), cambia tanto la posición horizontal como la altura. El producto exige dos términos antes de despejar.",
        "formula": "xy=6",
        "steps": [
          [
            "Usa producto",
            "y+xy\\prime=0"
          ],
          [
            "Despeja en el dominio",
            "y\\prime=-\\frac yx,\\quad x\\ne0"
          ],
          [
            "Evalúa un punto de la curva",
            "(x,y)=(2,3)\\quad\\Rightarrow\\quad y\\prime=-\\frac32"
          ]
        ]
      },
      "origin": {
        "title": "La regla general viene de la cadena",
        "text": "Piensa en \\(F(x,y(x))\\) como una función compuesta que permanece en cero. Cambiar la primera coordenada aporta un término; cambiar la segunda aporta otro. Bajo las condiciones de derivabilidad, esta suma da la fórmula general.",
        "steps": [
          [
            "La relación permanece constante",
            "F(x,y(x))=0"
          ],
          [
            "Deriva ambas dependencias",
            "F_x+F_y y\\prime=0"
          ],
          [
            "Despeja si está permitido",
            "y\\prime=-\\frac{F_x}{F_y},\\quad F_y\\ne0"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Al derivar \\(xy\\) respecto de \\(x\\), con \\(y=y(x)\\), ¿cuál es el resultado?",
      "options": [
        "\\(y\\prime\\).",
        "\\(y+xy\\prime\\).",
        "\\(x+y\\)."
      ],
      "answer": "1",
      "explain": "La regla del producto da \\(1\\cdot y+x\\cdot y\\prime\\). Ninguna de las dos variables se mantiene fija al recorrer la curva."
    },
    "prerequisiteLessonIds": [
      "rules",
      "chain"
    ],
    "diagram": null
  },
  "parametric": {
    "opening": "Un robot dibujante puede recibir dos instrucciones: dónde poner el lápiz horizontalmente y dónde ponerlo verticalmente en cada instante. El tiempo coordina ambas. Para saber la inclinación del trazo, comparamos sus dos velocidades.",
    "prerequisites": [
      {
        "word": "Parámetro",
        "meaning": "Una variable que coordina las dos posiciones. A menudo es tiempo, pero no tiene que serlo.",
        "exampleTex": "x=x(t),\\quad y=y(t)"
      },
      {
        "word": "Velocidades de las coordenadas",
        "meaning": "Cada derivada dice cómo cambia una coordenada al variar el parámetro.",
        "exampleTex": "\\frac{dx}{dt},\\quad\\frac{dy}{dt}"
      },
      {
        "word": "Pendiente del trazo",
        "meaning": "Cambio vertical por unidad de cambio horizontal, no por unidad de tiempo.",
        "exampleTex": "\\frac{dy}{dx}"
      }
    ],
    "levels": {
      "zero": {
        "title": "Dos velocidades producen una pendiente",
        "paragraphs": [
          "Supón que en cierto instante el lápiz avanza horizontalmente \\(4\\) unidades por segundo y sube \\(6\\). Por cada cuatro unidades horizontales sube seis: la pendiente es \\(6/4\\), no seis.",
          "Con \\(x=t^2+1\\) y \\(y=t^3\\), las velocidades son \\(2t\\) y \\(3t^2\\). En \\(t=2\\), valen cuatro y doce. La inclinación del trazo es \\(12/4=3\\).",
          "La fórmula es \\(dy/dx=(dy/dt)/(dx/dt)\\) donde la velocidad horizontal no sea cero. Primero deriva las dos coordenadas respecto del parámetro; luego divide en el orden vertical entre horizontal.",
          "Si la velocidad horizontal es cero, detente antes de dividir. Puede haber una tangente vertical o una situación que necesite analizar límites. Un cociente no definido no responde por sí solo qué forma tiene el trazo."
        ],
        "takeaway": "\\(dy/dt\\) es velocidad vertical; \\(dy/dx\\) es pendiente geométrica. Dividir por la velocidad horizontal conecta ambas."
      },
      "normal": {
        "title": "De la cadena a una razón de velocidades",
        "paragraphs": [
          "Cuando localmente la curva se puede expresar como \\(y(x)\\), la cadena da \\(dy/dt=(dy/dx)(dx/dt)\\). Si \\(dx/dt\\ne0\\), despeja la pendiente.",
          "Para \\(x=t^2+1\\), \\(y=t^3\\), resulta \\(dy/dx=3t/2\\), pero esa simplificación se obtuvo con \\(t\\ne0\\). No elimina por arte de álgebra la condición usada al dividir.",
          "En un punto regular con \\(dx/dt=0\\) y \\(dy/dt\\ne0\\), la tangente es vertical. Si ambas derivadas se anulan, la prueba directa es inconclusa: examina el comportamiento local de la parametrización."
        ],
        "commonError": "La pendiente no es \\(dy/dt\\), ni se obtiene dividiendo las coordenadas \\(y(t)/x(t)\\). Debes dividir sus derivadas en el mismo valor del parámetro."
      },
      "exam": {
        "title": "Incluye el punto y la condición de división",
        "paragraphs": [
          "Si piden tangente, calcula tanto las coordenadas como las dos derivadas en el valor indicado. Una pendiente correcta en un punto equivocado produce otra recta.",
          "Calcula \\(x\\prime(t)\\), \\(y\\prime(t)\\), comprueba \\(x\\prime(t)\\ne0\\), forma \\(y\\prime/x\\prime\\) y evalúa. Si necesitas una ecuación, usa el punto paramétrico en la forma punto-pendiente.",
          "Revisa signos: si el movimiento horizontal es positivo y el vertical negativo, la pendiente debe ser negativa. El sentido de recorrido y la forma del trazo son conceptos relacionados, pero distintos."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Calcula la pendiente del trazo en \\(t=2\\).",
          "formula": "x=t^2+1,\\qquad y=t^3-t",
          "answer": "11/4",
          "hint": "La velocidad vertical es \\(3t^2-1\\), no \\(3t^2\\).",
          "explain": "En dos, \\(x\\prime=4\\ne0\\) y \\(y\\prime=11\\). La pendiente es \\(11/4\\). El punto es \\((5,6)\\), útil si después se solicita la tangente."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Por qué no usamos solo la velocidad vertical?",
        "text": "Puedes subir seis unidades por segundo y dibujar trazos con inclinaciones diferentes: depende de cuánto avances a la derecha. Si avanzas tres, la pendiente es dos; si avanzas seis, es uno.",
        "formula": "\\frac{6}{3}=2,\\qquad\\frac{6}{6}=1"
      },
      "easier": {
        "title": "Un movimiento uniforme",
        "text": "Si \\(x=2t\\) y \\(y=3t\\), cada segundo avanzas dos y subes tres. La inclinación nunca cambia: es una recta de pendiente tres medios.",
        "formula": "\\frac{dy}{dx}=\\frac{3}{2}"
      },
      "why": {
        "title": "¿Por qué exigimos movimiento horizontal?",
        "text": "Para expresar cambio vertical por cada unidad horizontal necesitamos que la coordenada horizontal pueda servir localmente como referencia. Si su derivada es cero, la división directa falla; debemos estudiar la geometría.",
        "formula": "\\frac{dy}{dx}=\\frac{y\\prime(t)}{x\\prime(t)},\\quad x\\prime(t)\\ne0"
      },
      "drawing": {
        "title": "Un círculo recorrido por el tiempo",
        "text": "Dibuja \\(x=\\cos t\\), \\(y=\\sin t\\). En \\(t=0\\), el punto es \\((1,0)\\): la velocidad horizontal es cero y la vertical es uno. El trazo sube verticalmente allí. Este caso muestra por qué no se puede dividir entre cero.",
        "viz": null
      },
      "anotherExample": {
        "title": "Una trayectoria que baja",
        "text": "La altura puede disminuir mientras la coordenada horizontal aumenta. Compara las velocidades en el mismo instante.",
        "formula": "x=t+1,\\quad y=4-t^2",
        "steps": [
          [
            "Deriva ambas coordenadas",
            "x\\prime=1,\\quad y\\prime=-2t"
          ],
          [
            "Forma la pendiente",
            "\\frac{dy}{dx}=-2t"
          ],
          [
            "Evalúa el punto y la pendiente",
            "t=1:\\quad (x,y)=(2,3),\\quad m=-2"
          ]
        ]
      },
      "origin": {
        "title": "La regla nace de componer con el tiempo",
        "text": "Cuando la coordenada horizontal cambia de manera regular, la altura puede verse como función de esa coordenada. La cadena relaciona esta descripción con las dos instrucciones temporales.",
        "steps": [
          [
            "Escribe la composición local",
            "y(t)=Y(x(t))"
          ],
          [
            "Aplica la cadena",
            "y\\prime(t)=Y\\prime(x(t))x\\prime(t)"
          ],
          [
            "Despeja la pendiente geométrica",
            "Y\\prime(x(t))=\\frac{y\\prime(t)}{x\\prime(t)},\\quad x\\prime(t)\\ne0"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Si \\(x\\prime(t)=0\\) y \\(y\\prime(t)=2\\) en un punto regular, ¿qué concluyes?",
      "options": [
        "Que la pendiente es cero.",
        "Que la curva se detiene por completo.",
        "Que la tangente es vertical; no divides entre cero."
      ],
      "answer": "2",
      "explain": "Hay movimiento vertical y no horizontal en ese instante. Una tangente vertical no tiene pendiente real finita."
    },
    "prerequisiteLessonIds": [
      "chain"
    ],
    "diagram": null
  },
  "higher": {
    "opening": "El velocímetro dice cómo cambia tu posición. Pero también puedes notar si la velocidad aumenta o disminuye. Derivar otra vez permite estudiar ese segundo cambio. La misma idea de pendiente también sirve para estimar un cambio pequeño sin recalcular todo.",
    "prerequisites": [
      {
        "word": "Segunda derivada",
        "meaning": "La derivada de la primera derivada: mide cómo cambia la pendiente.",
        "exampleTex": "f\\prime\\prime(x)=\\frac{d}{dx}f\\prime(x)"
      },
      {
        "word": "Incremento real",
        "meaning": "Diferencia exacta entre la salida nueva y la anterior.",
        "exampleTex": "\\Delta y=f(x+\\Delta x)-f(x)"
      },
      {
        "word": "Diferencial",
        "meaning": "Cambio predicho por la recta tangente para un pequeño cambio de entrada.",
        "exampleTex": "dy=f\\prime(x)\\,dx"
      }
    ],
    "levels": {
      "zero": {
        "title": "Cambiar y cambiar de ritmo",
        "paragraphs": [
          "Si una posición es \\(s(t)=t^3\\), la velocidad es \\(3t^2\\). Derivando esa velocidad obtenemos la aceleración \\(6t\\). Son preguntas distintas: dónde estoy, cuál es mi velocidad y cómo cambia esa velocidad.",
          "Para estimar un cambio pequeño, imagina que muy cerca de un punto la curva se parece a su tangente. La predicción es «pendiente por pequeño cambio horizontal». Esa predicción se llama diferencial.",
          "Para \\(y=x^3\\), cerca de \\(x=2\\) la pendiente es doce. Si agregas \\(0.05\\) a la entrada, la tangente predice \\(dy=12(0.05)=0.6\\).",
          "El cambio exacto es \\((2.05)^3-2^3=0.615125\\). La predicción es cercana, pero no idéntica. No confundas el aumento de la salida con el nuevo valor completo de la salida."
        ],
        "takeaway": "La segunda derivada estudia el cambio de pendiente. La diferencial usa la primera derivada para aproximar un incremento, no para afirmar una igualdad exacta con él."
      },
      "normal": {
        "title": "Derivadas sucesivas y aproximación lineal",
        "paragraphs": [
          "Calcula cada derivada a partir de la anterior, manteniendo la variable de derivación. Para \\(f(x)=x^4\\): \\(f\\prime=4x^3\\) y \\(f\\prime\\prime=12x^2\\). No se cuadran las derivadas.",
          "La linealización alrededor de \\(a\\) es \\(L(x)=f(a)+f\\prime(a)(x-a)\\). Si \\(dx=\\Delta x\\), entonces \\(dy=f\\prime(a)dx\\) y \\(\\Delta y=dy+o(\\Delta x)\\) al acercarse a cero.",
          "La aproximación exige derivabilidad cerca del punto de referencia y un incremento adecuado a la curvatura local. La concavidad ayuda a anticipar el error: una curva cóncava hacia abajo queda localmente bajo sus tangentes, cuando esa concavidad se mantiene."
        ],
        "commonError": "\\(f\\prime\\prime\\) no significa \\((f\\prime)^2\\). Además, \\(dy\\) aproxima el cambio; el valor nuevo se aproxima con \\(f(a)+dy\\)."
      },
      "exam": {
        "title": "Dos derivadas con una estructura que sigue cambiando",
        "paragraphs": [
          "Si hay producto o composición, las reglas siguen aplicándose en cada derivada. Escribe la primera con claridad antes de comenzar la segunda.",
          "Para \\(x^3e^x\\), conserva el factor exponencial: la primera derivada es \\(e^x(x^3+3x^2)\\); la segunda vuelve a requerir producto.",
          "Comprueba que las unidades correspondan al orden. Si una posición depende del tiempo, la segunda derivada usa unidades de longitud entre tiempo al cuadrado; una diferencial conserva las unidades de la salida."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Calcula \\(f\\prime\\prime(1)\\). Puedes usar la constante natural \\(e\\).",
          "formula": "f(x)=x^3e^x",
          "answer": "13*e",
          "hint": "Después de la primera derivada, aplica producto a \\(e^x(x^3+3x^2)\\).",
          "explain": "\\(f\\prime\\prime(x)=e^x(x^3+6x^2+6x)\\). En uno, el paréntesis vale trece: \\(f\\prime\\prime(1)=13e\\)."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Qué me dice una segunda derivada positiva?",
        "text": "Que la pendiente está aumentando localmente, no necesariamente que la función sea positiva ni que ya esté creciendo. Un automóvil puede ir hacia atrás y estar frenando: su velocidad es negativa mientras su aceleración es positiva.",
        "formula": "s(t)=-4t+t^2,\\quad s\\prime(t)=-4+2t,\\quad s\\prime\\prime(t)=2"
      },
      "easier": {
        "title": "Una aproximación cerca de un cuadrado conocido",
        "text": "Para estimar \\((10.01)^2\\), parte de \\(10^2=100\\). La pendiente de \\(x^2\\) en diez es veinte; el incremento de entrada es una centésima. Predices un aumento de dos décimas.",
        "formula": "(10.01)^2\\approx100+20(0.01)=100.2"
      },
      "why": {
        "title": "¿Por qué multiplicar la pendiente por un cambio?",
        "text": "Una pendiente dice cambio de salida por unidad de entrada. Al multiplicarla por un incremento de entrada obtienes el cambio que tendría la recta tangente. La curva puede separarse de esa recta, por eso hablamos de aproximación.",
        "formula": "\\Delta y\\approx f\\prime(a)\\Delta x"
      },
      "drawing": {
        "title": "Compara curva y tangente cerca del punto",
        "text": "En el laboratorio de derivada para \\(x^2\\), fija el punto de apoyo y acerca el segundo punto. Observa la separación entre la curva y la recta tangente: la aproximación mejora al reducir el incremento. Este dibujo ilustra linealización, no calcula derivadas de cualquier función.",
        "viz": "derivative"
      },
      "anotherExample": {
        "title": "Estima una raíz sin empezar desde cero",
        "text": "Para \\(\\sqrt{9.12}\\), usa la raíz conocida de nueve. La curva raíz es cóncava hacia abajo en positivos, así que la tangente da aquí una pequeña sobreestimación.",
        "formula": "f(x)=\\sqrt{x},\\quad a=9,\\quad dx=0.12",
        "steps": [
          [
            "Pendiente en la referencia",
            "f\\prime(9)=\\frac1{2\\sqrt9}=\\frac16"
          ],
          [
            "Incremento aproximado",
            "dy=\\frac16(0.12)=0.02"
          ],
          [
            "Valor nuevo aproximado",
            "\\sqrt{9.12}\\approx3+0.02=3.02"
          ]
        ]
      },
      "origin": {
        "title": "La diferencial sale de la tangente",
        "text": "La ecuación de la tangente ya contiene una predicción lineal. Llama incremento de entrada a la diferencia horizontal y resta el valor de referencia; queda la expresión del diferencial.",
        "steps": [
          [
            "Recta tangente",
            "L(x)=f(a)+f\\prime(a)(x-a)"
          ],
          [
            "Pequeño cambio de entrada",
            "x=a+dx"
          ],
          [
            "Cambio predicho por la recta",
            "dy=L(a+dx)-f(a)=f\\prime(a)dx"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Obtienes \\(dy=0.6\\) al aproximar un incremento. ¿Qué significa?",
      "options": [
        "Que el nuevo valor de la función es siempre \\(0.6\\).",
        "Que la tangente predice un aumento de \\(0.6\\) en la salida.",
        "Que el incremento exacto es necesariamente \\(0.6\\)."
      ],
      "answer": "1",
      "explain": "La diferencial aproxima el cambio de la salida. Para aproximar el valor nuevo debes sumarla al valor inicial; el incremento exacto puede ser distinto."
    },
    "prerequisiteLessonIds": [
      "rules",
      "chain"
    ],
    "diagram": "derivative"
  },
  "lhopital": {
    "opening": "Una pantalla puede mostrar «cero entre cero» cuando intentas evaluar un límite. Eso no significa que el resultado sea cero ni uno. Significa que todavía no sabemos cuál de las dos cantidades se hace pequeña más rápido.",
    "prerequisites": [
      {
        "word": "Forma indeterminada",
        "meaning": "La sustitución no basta para decidir el límite. Funciones distintas con la misma forma pueden tener límites distintos.",
        "exampleTex": "\\frac00,\\quad\\frac{\\infty}{\\infty}"
      },
      {
        "word": "Límite",
        "meaning": "Valor al que se acercan las salidas cuando la entrada se aproxima, sin exigir que tome ese valor.",
        "exampleTex": "x\\to0"
      },
      {
        "word": "Cociente de derivadas",
        "meaning": "Una nueva razón que puede ayudar a calcular un límite bajo hipótesis precisas. No es la derivada de la fracción.",
        "exampleTex": "\\frac{f\\prime(x)}{g\\prime(x)}"
      }
    ],
    "levels": {
      "zero": {
        "title": "Cero entre cero es una pregunta abierta",
        "paragraphs": [
          "Cuando \\(x\\to0\\), tanto \\(x/x\\) como \\(x^2/x\\) y \\(2x/x\\) tienen forma \\(0/0\\). Pero sus límites son uno, cero y dos. La forma por sí sola no decide.",
          "La regla de L’Hôpital permite, en ciertos cocientes, comparar las derivadas del numerador y del denominador. Para \\((e^x-1)/x\\), ambas partes tienden a cero; sus derivadas son \\(e^x\\) y uno. El nuevo cociente tiende a uno.",
          "Antes de usarla, reconoce la forma. Si obtienes un número entre otro número no nulo, ya puedes evaluar por continuidad. Si obtienes número no nulo entre cero, tampoco es automáticamente un caso de L’Hôpital.",
          "Después de cada aplicación vuelve a mirar el límite. Puedes necesitar otra, pero solamente si sigue habiendo una forma permitida y se cumplen otra vez las condiciones."
        ],
        "takeaway": "Primero identifica la indeterminación; después verifica las condiciones. L’Hôpital es una regla para ciertos límites de cocientes."
      },
      "normal": {
        "title": "Condiciones antes de derivadas",
        "paragraphs": [
          "En la versión de uso aquí: numerador y denominador son derivables en un entorno perforado del punto, el denominador derivado no se anula allí, y el cociente original tiene forma \\(0/0\\) o \\(\\infty/\\infty\\). Si el límite del cociente de derivadas existe, finito o infinito, proporciona el límite original.",
          "La igualdad que usamos es entre límites. No afirmamos que \\(f/g=f\\prime/g\\prime\\) como funciones. También podemos aplicar la versión lateral cuando sus hipótesis se cumplen por ese lado.",
          "Formas como \\(0\\cdot\\infty\\), \\(\\infty-\\infty\\) o \\(1^\\infty\\) deben transformarse antes. Para una potencia con base positiva suele ser útil estudiar el logaritmo y después volver con la exponencial."
        ],
        "commonError": "No uses la regla del cociente para obtener \\(f\\prime/g\\prime\\). Derivar \\(f/g\\) es otra operación: da \\((f\\prime g-fg\\prime)/g^2\\)."
      },
      "exam": {
        "title": "Una aplicación no siempre resuelve el límite",
        "paragraphs": [
          "Prueba primero sustitución y simplificaciones válidas. Si eliges L’Hôpital, declara la forma y verifica derivabilidad y denominador derivado no nulo en el entorno considerado.",
          "En \\((e^x-1-x)/x^2\\), una aplicación produce \\((e^x-1)/(2x)\\), todavía \\(0/0\\). Una segunda produce \\(e^x/2\\), cuyo límite sí se evalúa.",
          "Comprueba el orden del primer término no nulo: cerca de cero, el numerador se comporta como \\(x^2/2\\). Esta comprobación es una ruta distinta; no necesitas usarla para justificar L’Hôpital."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Calcula el límite e identifica cuántas aplicaciones son necesarias por esta ruta. Escribe el valor final.",
          "formula": "\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}",
          "answer": "1/2",
          "hint": "Después de derivar una vez, vuelve a verificar la indeterminación: queda \\((e^x-1)/(2x)\\).",
          "explain": "Hay \\(0/0\\). Primera aplicación: \\((e^x-1)/(2x)\\), aún \\(0/0\\). Segunda: \\(e^x/2\\to1/2\\). Los denominadores derivados \\(2x\\) y \\(2\\) son no nulos en el entorno perforado y las funciones son derivables."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "¿Por qué no podemos decidir con dos ceros?",
        "text": "Dos cantidades pueden acercarse a cero a ritmos diferentes. Si el numerador es \\(x^2\\) y el denominador \\(x\\), su cociente vale \\(x\\) fuera de cero y tiende a cero. Si ambos son \\(x\\), el cociente vale uno.",
        "formula": "\\lim_{x\\to0}\\frac{x^2}{x}=0,\\qquad\\lim_{x\\to0}\\frac{x}{x}=1"
      },
      "easier": {
        "title": "Un caso que puedes comprobar cancelando",
        "text": "En \\(\\sin(3x)/x\\), la forma es \\(0/0\\). La derivada del numerador es \\(3\\cos(3x)\\) por la cadena; la del denominador es uno. El resultado es tres. El tres interior no desaparece.",
        "formula": "\\lim_{x\\to0}\\frac{\\sin(3x)}x=\\lim_{x\\to0}3\\cos(3x)=3"
      },
      "why": {
        "title": "¿Por qué revisar la forma cada vez?",
        "text": "Porque la regla solo autoriza determinados límites. Por ejemplo, \\((x+1)/x\\) no tiene forma \\(0/0\\) al acercarse a cero: a la derecha diverge positivamente y a la izquierda negativamente. Dividir sus derivadas daría uno y sería una conclusión falsa.",
        "formula": "\\lim_{x\\to0^+}\\frac{x+1}{x}=+\\infty"
      },
      "drawing": {
        "title": "Compara salidas pequeñas, no una imagen de cero",
        "text": "Una tabla con entradas \\(0.1\\), \\(0.01\\) y \\(0.001\\) muestra que \\(x^2\\) se hace pequeño más rápido que \\(x\\). Dibuja ambas curvas cerca del origen. Esta observación orienta el límite, pero no reemplaza sus hipótesis ni su demostración.",
        "viz": null
      },
      "anotherExample": {
        "title": "Una resta que primero se vuelve cociente",
        "text": "Para un producto con un factor pequeño y otro sin cota, reescribe antes. Aquí trabajamos por la derecha para que el logaritmo real esté definido.",
        "formula": "\\lim_{x\\to0^+}x\\ln x",
        "steps": [
          [
            "Convierte el producto",
            "x\\ln x=\\frac{\\ln x}{1/x}"
          ],
          [
            "Verifica y aplica",
            "\\frac{-\\infty}{+\\infty}:\\quad\\frac{1/x}{-1/x^2}=-x"
          ],
          [
            "Concluye el límite",
            "\\lim_{x\\to0^+}(-x)=0"
          ]
        ]
      },
      "origin": {
        "title": "Comparar cambios ayuda a comparar funciones",
        "text": "En el caso de funciones que se anulan en el punto, el teorema del valor medio de Cauchy relaciona el cociente de incrementos con un cociente de derivadas en un punto intermedio. Al controlar ese punto al acercarse al límite, se obtiene la regla bajo sus hipótesis. Esta es la idea del argumento, no una cancelación simbólica.",
        "steps": [
          [
            "Incrementos respecto de la referencia",
            "\\frac{f(x)-f(a)}{g(x)-g(a)}"
          ],
          [
            "Teorema de Cauchy, con sus hipótesis",
            "\\frac{f(x)-f(a)}{g(x)-g(a)}=\\frac{f\\prime(c)}{g\\prime(c)}"
          ],
          [
            "Acerca el punto intermedio",
            "c\\text{ entre }a\\text{ y }x,\\quad x\\to a\\ \\Rightarrow\\ c\\to a"
          ]
        ]
      }
    },
    "check": {
      "prompt": "¿En cuál de estos límites puedes considerar directamente L’Hôpital tras verificar sus otras hipótesis?",
      "options": [
        "\\(\\lim_{x\\to0}(x+1)/x\\).",
        "\\(\\lim_{x\\to0}(e^x-1)/x\\).",
        "\\(\\lim_{x\\to0}(x+1)/(x+2)\\)."
      ],
      "answer": "1",
      "explain": "Solo el segundo presenta \\(0/0\\). El primero no es esa indeterminación y el tercero se evalúa por continuidad como \\(1/2\\)."
    },
    "prerequisiteLessonIds": [
      "rules",
      "chain"
    ],
    "diagram": null
  },
  "tangent": {
    "opening": "Imagina colocar una regla sobre una curva para que, muy cerca de un punto, siga su dirección. Esa es la idea de tangente. Girar esa regla un cuarto de vuelta nos da la dirección normal.",
    "prerequisites": [
      {
        "word": "Punto de apoyo",
        "meaning": "El punto concreto de la curva por el que pasa la recta.",
        "exampleTex": "P=(a,f(a))"
      },
      {
        "word": "Pendiente",
        "meaning": "Inclinación de una recta no vertical. La derivada de la curva proporciona la pendiente tangente.",
        "exampleTex": "m_T=f\\prime(a)"
      },
      {
        "word": "Normal",
        "meaning": "Recta perpendicular a la tangente que pasa por el mismo punto.",
        "exampleTex": "m_Tm_N=-1\\quad(m_T\\ne0)"
      }
    ],
    "levels": {
      "zero": {
        "title": "Una recta necesita punto y dirección",
        "paragraphs": [
          "Para la curva \\(y=x^2\\), elige \\(x=2\\). La altura es cuatro, así que el punto es \\((2,4)\\). No confundas la entrada dos con las dos coordenadas del punto.",
          "La derivada es \\(2x\\); en dos vale cuatro. La tangente avanza una unidad horizontal y sube cuatro, siguiendo la dirección local de la curva.",
          "Una recta de pendiente cuatro que pasa por \\((2,4)\\) cumple \\(y-4=4(x-2)\\). Al ordenar, queda \\(y=4x-4\\). Sustituye el punto para verificar que está en esa recta.",
          "La normal pasa por el mismo punto y es perpendicular. Su pendiente es \\(-1/4\\). Si la tangente fuera horizontal, la normal sería vertical: no intentaríamos calcular una división entre cero."
        ],
        "takeaway": "Primero ubica el punto, después calcula la pendiente y finalmente construye la recta. Tangente y normal comparten el punto, pero no la dirección."
      },
      "normal": {
        "title": "Punto-pendiente y casos especiales",
        "paragraphs": [
          "Si existe derivada finita en \\(a\\), la tangente es \\(y-f(a)=f\\prime(a)(x-a)\\). Si además \\(f\\prime(a)\\ne0\\), la normal es \\(y-f(a)=-[x-a]/f\\prime(a)\\).",
          "Si \\(f\\prime(a)=0\\), la tangente es \\(y=f(a)\\) y la normal es \\(x=a\\). Una normal vertical no puede escribirse como \\(y=mx+b\\).",
          "La tangente describe la dirección local; puede cruzar la curva, como ocurre con \\(y=x^3\\) en el origen. La descripción «solo toca una vez» no es una definición válida en general."
        ],
        "commonError": "El punto-pendiente utiliza \\(f(a)\\), no la derivada, como altura. Además, perpendicular significa pendiente recíproca negativa; cambiar solo el signo no basta."
      },
      "exam": {
        "title": "La normal exige dos cálculos diferentes",
        "paragraphs": [
          "Si el enunciado pide normal, la derivada todavía te entrega primero la pendiente tangente. Convierte esa pendiente y conserva el punto original.",
          "Calcula \\(f(a)\\), \\(f\\prime(a)\\), decide si hay normal vertical y escribe la ecuación. Simplifica solo cuando la forma punto-pendiente ya esté correcta.",
          "Comprueba que el punto pertenezca a la recta y, cuando ambas pendientes sean finitas, que su producto sea \\(-1\\). Son verificaciones independientes."
        ],
        "challenge": {
          "type": "expr",
          "prompt": "Escribe la normal como \\(y=\\) una expresión de \\(x\\).",
          "formula": "f(x)=x^2,\\qquad a=2",
          "answer": "-x/4+9/2",
          "hint": "El punto es \\((2,4)\\) y la pendiente normal es \\(-1/4\\). Parte de \\(y-4=-(x-2)/4\\).",
          "explain": "La normal es \\(y=-x/4+9/2\\). En \\(x=2\\) da cuatro y su pendiente multiplicada por la tangente es \\(4(-1/4)=-1\\)."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "La derivada todavía no es la recta",
        "text": "El número cuatro indica una inclinación, pero hay muchas rectas con esa inclinación. El punto \\((2,4)\\) elige una sola. Por eso necesitamos la ecuación punto-pendiente y no basta con responder una derivada.",
        "formula": "y-4=4(x-2)"
      },
      "easier": {
        "title": "Una curva con tangente horizontal",
        "text": "En \\(y=x^2\\) y \\(x=0\\), el punto es el origen y la pendiente es cero. La tangente es el eje horizontal; la normal es el eje vertical.",
        "formula": "T:\\ y=0,\\qquad N:\\ x=0"
      },
      "why": {
        "title": "¿Por qué la pendiente normal es recíproca negativa?",
        "text": "Una dirección tangente puede representarse por el vector \\((1,m_T)\\). Una dirección normal \\((1,m_N)\\) debe tener producto escalar cero con ella: eso exige \\(1+m_Tm_N=0\\). La fórmula necesita \\(m_T\\ne0\\).",
        "formula": "m_N=-\\frac1{m_T}"
      },
      "drawing": {
        "title": "Fija un punto y mira la dirección local",
        "text": "En el laboratorio de derivada, mueve el punto de \\(x^2\\). Identifica la tangente y anticipa cómo se vería una recta perpendicular que pasara por el mismo punto. En el vértice, esa normal debe ser vertical.",
        "viz": "derivative"
      },
      "anotherExample": {
        "title": "Tangente y normal de una cúbica",
        "text": "Para \\(y=x^3\\) en uno, ambas rectas pasan por \\((1,1)\\). Sus inclinaciones son diferentes y perpendiculares.",
        "formula": "f(x)=x^3,\\quad a=1",
        "steps": [
          [
            "Obtén la pendiente tangente",
            "f\\prime(x)=3x^2,\\quad m_T=3"
          ],
          [
            "Construye la tangente",
            "y-1=3(x-1)"
          ],
          [
            "Construye la normal",
            "m_N=-\\frac13,\\quad y-1=-\\frac13(x-1)"
          ]
        ]
      },
      "origin": {
        "title": "La ecuación solo expresa la pendiente",
        "text": "En una recta no vertical, el cambio vertical entre un punto cualquiera y el punto de apoyo es la pendiente por el cambio horizontal. Al usar como pendiente la derivada obtenemos la tangente.",
        "steps": [
          [
            "Pendiente entre puntos de una recta",
            "m=\\frac{y-f(a)}{x-a}\\quad(x\\ne a)"
          ],
          [
            "Multiplica y conserva el punto",
            "y-f(a)=m(x-a)"
          ],
          [
            "Usa la dirección de la curva",
            "y-f(a)=f\\prime(a)(x-a)"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Una curva tiene tangente horizontal en \\((3,5)\\). ¿Cuál es su normal?",
      "options": [
        "\\(y=5\\).",
        "\\(y=-x+8\\).",
        "\\(x=3\\)."
      ],
      "answer": "2",
      "explain": "La perpendicular a una recta horizontal es vertical y pasa por el mismo punto. Su ecuación fija la coordenada horizontal: \\(x=3\\)."
    },
    "prerequisiteLessonIds": [
      "idea",
      "rules"
    ],
    "diagram": "derivative"
  },
  "shadow": {
    "opening": "Enciende una lámpara en lo alto de un poste y coloca a una persona sobre el suelo. El borde de la sombra está donde el rayo que pasa por su cabeza llega al piso. Antes de usar una fórmula, mueve a la persona hacia el poste y observa qué ocurre.",
    "prerequisites": [
      {
        "word": "Distancia al poste",
        "meaning": "El tramo del suelo entre la base del poste y los pies de la persona. Lo llamaremos distancia de la persona.",
        "exampleTex": "d"
      },
      {
        "word": "Longitud de la sombra",
        "meaning": "El tramo del suelo desde los pies hasta la punta de la sombra. No incluye la distancia al poste.",
        "exampleTex": "s"
      },
      {
        "word": "Punta de la sombra",
        "meaning": "El extremo iluminado por el rayo límite. Su distancia al poste suma dos tramos.",
        "exampleTex": "z=d+s"
      },
      {
        "word": "Triángulos semejantes",
        "meaning": "Tienen los mismos ángulos, por lo que sus lados correspondientes guardan una misma proporción."
      }
    ],
    "levels": {
      "zero": {
        "title": "Primero observa; después nombra los tramos",
        "paragraphs": [
          "El poste mide \\(5\\,\\mathrm m\\) y la persona \\(2\\,\\mathrm m\\). La luz está fija en la punta del poste; ambos están verticales sobre suelo horizontal. El rayo que pasa por la cabeza sigue hasta el extremo de la sombra.",
          "Mueve a la persona hacia la lámpara. La sombra se hace más corta. Distingue dos medidas en el suelo: del poste a la persona es \\(d\\); de la persona al extremo es \\(s\\). Del poste al extremo hay \\(d+s\\), no solamente \\(s\\).",
          "Ahora mira las dos figuras: un triángulo grande con el poste y otro pequeño con la persona. Ambos tienen un ángulo recto por la vertical y el suelo. También comparten el ángulo del mismo rayo en la punta de la sombra. Por eso tienen la misma forma aunque distinto tamaño.",
          "El triángulo grande relaciona altura cinco con base \\(d+s\\); el pequeño relaciona altura dos con base \\(s\\). Sus proporciones coinciden: \\(5/(d+s)=2/s\\). Al ordenar sale \\(s=2d/3\\). Con \\(d=6\\), la sombra mide cuatro; con \\(d=3\\), mide dos. Esto confirma lo que observaste."
        ],
        "takeaway": "Primero construimos la relación geométrica. La sombra \\(s\\) y la distancia de su punta al poste \\(d+s\\) son cantidades distintas."
      },
      "normal": {
        "title": "De dos triángulos a dos razones de cambio",
        "paragraphs": [
          "La semejanza por dos ángulos da \\(5s=2(d+s)\\), de donde \\(3s=2d\\). Como las alturas permanecen fijas, esa relación se conserva durante el movimiento.",
          "Ahora sí introducimos el tiempo: \\(s(t)=2d(t)/3\\). Al derivar resulta \\(ds/dt=(2/3)\\,dd/dt\\). Caminar hacia el poste a \\(1.2\\,\\mathrm{m/s}\\) significa \\(dd/dt=-1.2\\,\\mathrm{m/s}\\), así que \\(ds/dt=-0.8\\,\\mathrm{m/s}\\).",
          "La punta está en \\(z=d+s\\), por lo que \\(dz/dt=dd/dt+ds/dt=-2\\,\\mathrm{m/s}\\). La sombra se acorta a \\(0.8\\,\\mathrm{m/s}\\), mientras su punta se acerca al poste a \\(2\\,\\mathrm{m/s}\\). No son la misma rapidez."
        ],
        "commonError": "Usar \\(d\\) como base del triángulo grande omite la propia sombra. Otro error es introducir \\(1.2\\) positivo aunque la distancia al poste esté disminuyendo."
      },
      "exam": {
        "title": "Pregunta qué extremo y qué referencia",
        "paragraphs": [
          "Antes de derivar, identifica si piden la longitud de la sombra o la posición de su punta respecto del poste. Escribe una variable distinta para cada cantidad.",
          "Obtén la proporción con las alturas constantes, despeja la longitud y deriva respecto del tiempo. Para la punta añade también la velocidad de la persona.",
          "Comprueba unidades y sentido: al acercarse la persona, tanto su distancia como la longitud y la posición de la punta disminuyen. Una rapidez se expresa positiva; una derivada de posición incluye signo."
        ],
        "challenge": {
          "type": "number",
          "prompt": "La persona camina hacia el poste a \\(1.2\\,\\mathrm{m/s}\\). ¿Cuál es la derivada de la distancia de la PUNTA de la sombra al poste? Incluye el signo.",
          "formula": "H=5\\,\\mathrm m,\\quad h=2\\,\\mathrm m,\\quad z=d+s",
          "answer": "-2",
          "unit": "m/s",
          "hint": "Primero \\(s\\prime=(2/3)(-1.2)=-0.8\\). Después deriva \\(z=d+s\\).",
          "explain": "\\(z\\prime=d\\prime+s\\prime=-1.2-0.8=-2\\,\\mathrm{m/s}\\). El resultado \\(-0.8\\) corresponde a la longitud de la sombra, no a la posición de su punta."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "Señala tres puntos en el suelo",
        "text": "Marca la base del poste, los pies y la punta. Entre el primer y el segundo punto hay \\(d\\); entre el segundo y el tercero, \\(s\\). Ahora recorre desde el poste hasta la punta: pasas por ambos tramos. Por eso la base grande es su suma.",
        "formula": "\\text{poste}\\ \\xrightarrow{\\ d\\ }\\ \\text{pies}\\ \\xrightarrow{\\ s\\ }\\ \\text{punta}"
      },
      "easier": {
        "title": "Compara la misma forma sin derivadas",
        "text": "Si la persona está a seis metros, la sombra mide cuatro. Al reducir la distancia a tres, la sombra mide dos. Reducir una distancia a la mitad reduce también la otra, porque las alturas y los ángulos siguen iguales.",
        "formula": "d=6\\Rightarrow s=4,\\qquad d=3\\Rightarrow s=2"
      },
      "why": {
        "title": "¿Por qué podemos igualar esas fracciones?",
        "text": "Cada fracción compara altura con base de un mismo triángulo. Los dos triángulos son rectángulos y comparten el ángulo en la punta de la sombra. Esa igualdad de dos ángulos garantiza semejanza; no basta con que visualmente se parezcan.",
        "formula": "\\frac{\\text{altura grande}}{\\text{base grande}}=\\frac{\\text{altura pequeña}}{\\text{base pequeña}}"
      },
      "drawing": {
        "title": "Mueve primero a la persona",
        "text": "En el laboratorio, cambia la distancia al poste de seis a tres metros. Observa la longitud de la sombra y la posición de su punta. Identifica el rayo compartido y los dos ángulos rectos antes de consultar la proporción.",
        "viz": "shadow"
      },
      "anotherExample": {
        "title": "La misma geometría al alejarse",
        "text": "Con el mismo poste y la misma altura, imagina que la persona se aleja a \\(0.9\\,\\mathrm{m/s}\\). Las distancias aumentan, así que cambia el signo de las razones.",
        "formula": "d\\prime=0.9\\,\\mathrm{m/s}",
        "steps": [
          [
            "Deriva la relación de longitudes",
            "s\\prime=\\frac23d\\prime"
          ],
          [
            "Calcula el crecimiento de la sombra",
            "s\\prime=0.6\\,\\mathrm{m/s}"
          ],
          [
            "Calcula el movimiento de la punta",
            "z\\prime=d\\prime+s\\prime=1.5\\,\\mathrm{m/s}"
          ]
        ]
      },
      "origin": {
        "title": "La proporción para otras alturas",
        "text": "Con una lámpara a altura fija \\(H\\) y una persona a altura fija \\(h\\), el mismo argumento funciona si \\(H>h>0\\). Esta condición coloca la punta de la sombra sobre el suelo más allá de la persona.",
        "steps": [
          [
            "Usa los triángulos correspondientes",
            "\\frac{H}{d+s}=\\frac{h}{s}"
          ],
          [
            "Separa los términos de sombra",
            "Hs=hd+hs\\quad\\Rightarrow\\quad(H-h)s=hd"
          ],
          [
            "Despeja y deriva con alturas fijas",
            "s=\\frac{h}{H-h}d,\\qquad s\\prime=\\frac{h}{H-h}d\\prime"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Al mover a la persona hacia el poste, ¿qué observas en este modelo?",
      "options": [
        "La sombra se hace más corta.",
        "La sombra se hace más larga.",
        "La sombra mantiene su longitud."
      ],
      "answer": "0",
      "explain": "Con alturas fijas, \\(s=2d/3\\). Al disminuir la distancia \\(d\\), disminuye también \\(s\\). Primero puede verse en el dibujo y luego justificarse con semejanza."
    },
    "prerequisiteLessonIds": [
      "chain"
    ],
    "diagram": "shadow"
  },
  "cone": {
    "opening": "Una mezcla cae y forma un montículo. Al principio, una cubeta puede aumentar bastante la altura; más arriba, la misma cantidad debe repartirse sobre una zona más ancha. Vamos a relacionar lo que entra con lo que sube.",
    "prerequisites": [
      {
        "word": "Caudal",
        "meaning": "Volumen que entra por unidad de tiempo, no aumento de altura.",
        "exampleTex": "Q=\\frac{dV}{dt}=2\\,\\mathrm{m^3/min}"
      },
      {
        "word": "Radio y altura",
        "meaning": "Radio: del centro al borde de la base. Altura: distancia vertical de la base a la punta.",
        "exampleTex": "r=\\frac h2"
      },
      {
        "word": "Modelo semejante",
        "meaning": "Suponemos que la forma mantiene la misma proporción entre radio y altura mientras crece."
      }
    ],
    "levels": {
      "zero": {
        "title": "No confundas una cubeta con un metro de altura",
        "paragraphs": [
          "El caudal es \\(2\\,\\mathrm{m^3/min}\\): cada minuto llegan dos metros cúbicos. Eso no dice que la altura suba dos metros por minuto. El aumento de altura depende de qué tan ancho sea el montículo.",
          "Usamos un cono ideal que conserva \\(r=h/2\\): cuando la altura es dos metros, el radio es uno; cuando la altura es cuatro, el radio es dos. Ambos cambian juntos.",
          "El volumen de un cono es \\(V=\\pi r^2h/3\\). Sustituye primero el radio por \\(h/2\\). Así obtenemos \\(V=\\pi h^3/12\\), una sola medida variable que describe el volumen.",
          "La derivada respecto de la altura es \\(\\pi h^2/4\\). Multiplicarla por la rapidez de la altura da el caudal. Para \\(h=2\\), tenemos \\(2=\\pi h\\prime\\), por lo que la altura sube \\(2/\\pi\\) metros por minuto."
        ],
        "takeaway": "El caudal mide volumen por tiempo; la rapidez de la altura mide longitud por tiempo. La geometría permite pasar de uno a la otra."
      },
      "normal": {
        "title": "Elimina una variable antes de derivar",
        "paragraphs": [
          "Con \\(r=h/2\\), \\(V=\\pi h^3/12\\). La cadena da \\(dV/dt=(\\pi h^2/4)(dh/dt)\\). Si el caudal es dos, \\(dh/dt=8/(\\pi h^2)\\), para \\(h>0\\).",
          "Para un mismo caudal, duplicar la altura divide su rapidez de crecimiento entre cuatro. El montículo más grande necesita más volumen por cada pequeño aumento vertical.",
          "Este es un modelo ideal: proporción geométrica constante, caudal neto conocido, sin pérdidas ni compactación. No evalúes la fórmula de rapidez en \\(h=0\\): allí el modelo da una singularidad y requiere una descripción del inicio diferente."
        ],
        "commonError": "Tratar el radio como constante contradice \\(r=h/2\\). Otro error es sustituir la altura numérica antes de derivar y convertir todo el volumen en una constante."
      },
      "exam": {
        "title": "Las unidades revelan si elegiste bien la razón",
        "paragraphs": [
          "Identifica la proporción geométrica y el caudal neto. Si te dan un radio en el instante de interés, conviértelo a altura antes de evaluar la fórmula de rapidez.",
          "Sustituye la restricción en el volumen, deriva con tiempo, despeja la razón buscada y solo entonces incorpora las dimensiones del instante.",
          "Comprueba: un caudal en metros cúbicos por minuto dividido entre un factor de área debe producir metros por minuto. Con caudal positivo y altura positiva, el crecimiento debe ser positivo."
        ],
        "challenge": {
          "type": "number",
          "prompt": "El caudal sigue siendo \\(2\\,\\mathrm{m^3/min}\\). Halla la rapidez de crecimiento de la altura cuando el radio mide \\(1.5\\,\\mathrm m\\).",
          "formula": "r=\\frac h2,\\qquad V=\\frac13\\pi r^2h",
          "answer": "8/(9*pi)",
          "unit": "m/min",
          "hint": "Radio \\(1.5\\) significa altura \\(3\\), no altura \\(1.5\\). Después usa \\(h\\prime=8/(\\pi h^2)\\).",
          "explain": "Con \\(h=3\\), \\(h\\prime=8/(9\\pi)\\,\\mathrm{m/min}\\). El radio y la altura mantienen la proporción dada durante el proceso."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "Volumen que entra y altura que sube son distintos",
        "text": "Compara llenar un vaso delgado y una charola ancha con la misma cantidad de agua. La misma entrada de volumen produce aumentos de altura diferentes. En el cono, el tamaño del propio montículo cambia cuánto material hace falta.",
        "formula": "\\frac{dV}{dt}=\\frac{dV}{dh}\\frac{dh}{dt}"
      },
      "easier": {
        "title": "Prueba primero la relación de tamaños",
        "text": "Si el radio es la mitad de la altura, una altura de dos corresponde a radio uno. Su volumen es \\(\\pi(1)^2(2)/3=2\\pi/3\\). La fórmula que solo usa altura debe producir exactamente lo mismo.",
        "formula": "\\frac{\\pi(2)^3}{12}=\\frac{2\\pi}{3}"
      },
      "why": {
        "title": "¿Por qué aparece la derivada de la altura?",
        "text": "La altura cambia con el tiempo. Cuando derivamos su cubo respecto del tiempo debemos aplicar cadena: tres veces la altura al cuadrado, por la rapidez de la altura. Sin ese factor estaríamos derivando respecto de la variable equivocada.",
        "formula": "\\frac{d}{dt}h(t)^3=3h(t)^2h\\prime(t)"
      },
      "drawing": {
        "title": "Crecer también significa ensancharse",
        "text": "Mueve la altura en el laboratorio del cono. Comprueba que el radio siempre es la mitad y observa el volumen. Luego compara la rapidez de crecimiento mostrada para alturas dos y cuatro con el mismo caudal.",
        "viz": "cone"
      },
      "anotherExample": {
        "title": "Misma forma, doble caudal",
        "text": "En un cono con la misma proporción y altura dos, aumenta el caudal de dos a cuatro. A igualdad de tamaño, la altura crece al doble de rapidez.",
        "formula": "Q=4\\,\\mathrm{m^3/min},\\quad h=2\\,\\mathrm m",
        "steps": [
          [
            "Conserva la relación derivada",
            "Q=\\frac{\\pi h^2}{4}h\\prime"
          ],
          [
            "Evalúa la geometría del instante",
            "4=\\pi h\\prime"
          ],
          [
            "Despeja la razón",
            "h\\prime=\\frac4\\pi\\,\\mathrm{m/min}"
          ]
        ]
      },
      "origin": {
        "title": "La geometría determina el factor de crecimiento",
        "text": "La fórmula del volumen del cono contiene dos medidas variables. La proporción constante permite usar solo una antes de derivar. El factor resultante describe cómo cambia el volumen del cono completo, que también se ensancha.",
        "steps": [
          [
            "Volumen y restricción",
            "V=\\frac13\\pi r^2h,\\quad r=\\frac h2"
          ],
          [
            "Una sola variable",
            "V=\\frac13\\pi\\frac{h^2}{4}h=\\frac{\\pi h^3}{12}"
          ],
          [
            "Relaciona las razones temporales",
            "V\\prime=\\frac{\\pi h^2}{4}h\\prime"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Si la altura se duplica y el caudal se mantiene, ¿qué pasa con la rapidez de crecimiento de la altura?",
      "options": [
        "Se duplica.",
        "Se divide entre cuatro.",
        "Se mantiene igual."
      ],
      "answer": "1",
      "explain": "La razón es \\(h\\prime=8/(\\pi h^2)\\). Duplicar la altura multiplica el denominador por cuatro y divide la rapidez entre cuatro."
    },
    "prerequisiteLessonIds": [
      "chain",
      "shadow"
    ],
    "diagram": "cone"
  },
  "analysis": {
    "opening": "Una carretera puede subir y, al mismo tiempo, irse aplanando. Subir describe el signo de la pendiente; aplanarse describe cómo cambia esa pendiente. Separar esas dos preguntas permite entender una gráfica sin memorizar su dibujo.",
    "prerequisites": [
      {
        "word": "Crecimiento",
        "meaning": "La salida aumenta al recorrer un intervalo de izquierda a derecha. El signo positivo de la derivada permite probarlo.",
        "exampleTex": "f\\prime>0"
      },
      {
        "word": "Concavidad",
        "meaning": "Describe si las pendientes aumentan o disminuyen. No dice si la curva está arriba o abajo del eje.",
        "exampleTex": "f\\prime\\prime>0\\ \\Rightarrow\\ \\text{pendientes crecientes}"
      },
      {
        "word": "Punto de inflexión",
        "meaning": "Punto de la curva donde cambia la concavidad. Un cero de la segunda derivada es un candidato, no una prueba."
      }
    ],
    "levels": {
      "zero": {
        "title": "Haz dos preguntas, no una sola",
        "paragraphs": [
          "Pregunta uno: ¿la salida sube o baja cuando avanzo a la derecha? En \\(f(x)=x^3-3x\\), la derivada es \\(3x^2-3\\). Es positiva fuera de los puntos \\(-1\\) y \\(1\\), y negativa entre ellos.",
          "Por eso la función crece en \\(( -\\infty,-1)\\), decrece en \\((-1,1)\\) y vuelve a crecer en \\((1,\\infty)\\). Para comprobar un intervalo, prueba el signo en un punto y asegúrate de no haber pasado por un cero o una ruptura de dominio.",
          "Pregunta dos: ¿las pendientes se hacen mayores o menores? La segunda derivada es \\(6x\\): es negativa a la izquierda de cero y positiva a la derecha. La concavidad cambia en el origen.",
          "Una curva puede estar bajando mientras se hace menos inclinada: su primera derivada sería negativa y la segunda positiva. Mantener separadas las dos preguntas evita confundir crecimiento con concavidad."
        ],
        "takeaway": "La primera derivada describe subir o bajar; la segunda describe el cambio de inclinación. Una gráfica completa necesita ambas lecturas."
      },
      "normal": {
        "title": "Divide el dominio antes de hacer la tabla de signos",
        "paragraphs": [
          "Empieza por el dominio. Usa los ceros y puntos de no existencia de las derivadas para dividirlo en intervalos. En cada intervalo analiza signos, sin atravesar huecos o discontinuidades.",
          "Para \\(x^3-3x\\), la primera derivada cambia de positivo a negativo en \\(-1\\): hay máximo local \\((-1,2)\\). Cambia de negativo a positivo en \\(1\\): hay mínimo local \\((1,-2)\\).",
          "La segunda derivada cambia de negativo a positivo en cero, así que \\((0,0)\\) es inflexión. Que \\(f\\prime\\prime(c)=0\\) es una señal para investigar; por sí sola no garantiza el cambio de concavidad."
        ],
        "commonError": "En \\(f(x)=x^4\\), \\(f\\prime\\prime(0)=0\\), pero \\(f\\prime\\prime(x)=12x^2\\) no cambia de signo. No hay inflexión en cero."
      },
      "exam": {
        "title": "Un punto horizontal puede no ser un extremo",
        "paragraphs": [
          "Factoriza la primera y la segunda derivadas. Los factores de multiplicidad par pueden anular una derivada sin cambiar su signo.",
          "Para \\(x^4-4x^3\\), \\(f\\prime=4x^2(x-3)\\) y \\(f\\prime\\prime=12x(x-2)\\). Analiza ambos signos alrededor de cero antes de clasificarlo.",
          "Comprueba cada nombre con su criterio: extremo requiere cambio adecuado de crecimiento; inflexión requiere cambio de concavidad en un punto de la curva. Una derivada nula no otorga ninguno de los dos nombres automáticamente."
        ],
        "challenge": {
          "type": "choice",
          "prompt": "¿Cómo clasificas el punto de la curva con \\(x=0\\)?",
          "formula": "f(x)=x^4-4x^3",
          "options": [
            "Máximo local.",
            "Mínimo local.",
            "Inflexión con tangente horizontal, sin extremo local."
          ],
          "answer": "2",
          "hint": "\\(f\\prime=4x^2(x-3)\\) es negativa a ambos lados cercanos de cero. \\(f\\prime\\prime=12x(x-2)\\) sí cambia de signo allí.",
          "explain": "La curva sigue decreciendo al pasar por cero, aunque la pendiente se anula. La concavidad cambia de arriba a abajo, por lo que \\((0,0)\\) es una inflexión estacionaria y no un extremo."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "La altura y la inclinación son cosas distintas",
        "text": "Una derivada positiva no significa que la altura sea positiva: puedes estar debajo del eje y avanzar subiendo. La segunda derivada tampoco indica altura; te dice si las pendientes se vuelven mayores o menores.",
        "formula": "f(x)=x-100,\\quad f\\prime(x)=1"
      },
      "easier": {
        "title": "Una parábola para separar las preguntas",
        "text": "En \\(x^2\\), a la izquierda de cero la curva baja, porque \\(2x<0\\). Sin embargo, sus pendientes van aumentando: pasan de números muy negativos a otros menos negativos. Su segunda derivada es dos en ambos lados.",
        "formula": "f\\prime(x)=2x,\\qquad f\\prime\\prime(x)=2"
      },
      "why": {
        "title": "¿Por qué probamos signos a cada lado?",
        "text": "Un valor de derivada cero no muestra qué ocurre antes y después. \\(x^2\\) pasa de bajar a subir y tiene mínimo; \\(x^3\\) sigue subiendo y no tiene extremo en cero. Comparar los signos distingue ambos comportamientos.",
        "formula": "(x^2)\\prime=2x,\\qquad(x^3)\\prime=3x^2"
      },
      "drawing": {
        "title": "Recorre una cúbica con dos lecturas",
        "text": "En el laboratorio de análisis de \\(x^3-3x\\), mueve el punto. Primero identifica los intervalos de subida y bajada; después observa cómo cambia la inclinación antes y después del origen. Los extremos y la inflexión no están en los mismos lugares.",
        "viz": "analysis"
      },
      "anotherExample": {
        "title": "Una función que crece mientras se aplana",
        "text": "La raíz cuadrada sube en entradas positivas, pero cada unidad extra de entrada aporta menos altura que la anterior. Los signos lo describen con precisión.",
        "formula": "f(x)=\\sqrt{x},\\quad x>0",
        "steps": [
          [
            "Primera derivada positiva",
            "f\\prime(x)=\\frac1{2\\sqrt{x}}>0"
          ],
          [
            "Segunda derivada negativa",
            "f\\prime\\prime(x)=-\\frac1{4x^{3/2}}<0"
          ],
          [
            "Interpreta",
            "\\text{creciente y cóncava hacia abajo en }(0,\\infty)"
          ]
        ]
      },
      "origin": {
        "title": "El signo de la derivada compara dos alturas",
        "text": "El teorema del valor medio conecta el cambio total entre dos entradas con una pendiente interior. Si todas las pendientes del intervalo son positivas, la diferencia de alturas también es positiva. Ese es el fundamento del criterio de crecimiento, bajo sus hipótesis.",
        "steps": [
          [
            "Dos entradas del intervalo",
            "x_1<x_2"
          ],
          [
            "Valor medio",
            "f(x_2)-f(x_1)=f\\prime(c)(x_2-x_1)"
          ],
          [
            "Concluye por signos",
            "f\\prime>0\\quad\\Rightarrow\\quad f(x_2)>f(x_1)"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Si \\(f\\prime>0\\) y \\(f\\prime\\prime<0\\) en un intervalo, ¿cómo se comporta la función?",
      "options": [
        "Crece mientras sus pendientes disminuyen.",
        "Decrece y sus pendientes aumentan.",
        "Es necesariamente negativa."
      ],
      "answer": "0",
      "explain": "La primera derivada positiva indica crecimiento. La segunda negativa indica que la pendiente disminuye; la curva puede seguir subiendo, pero cada vez menos inclinada."
    },
    "prerequisiteLessonIds": [
      "idea",
      "higher"
    ],
    "diagram": "analysis"
  },
  "extrema": {
    "opening": "En una caminata puedes alcanzar la cima de una colina y aun así tener una montaña más alta al final de la ruta. Un máximo local compara con lo cercano; un máximo absoluto compara con todo el recorrido permitido.",
    "prerequisites": [
      {
        "word": "Extremo local",
        "meaning": "Valor mayor o menor que los de un entorno cercano, dentro del dominio."
      },
      {
        "word": "Extremo absoluto",
        "meaning": "Valor mayor o menor que todos los demás valores del dominio que estudias."
      },
      {
        "word": "Punto crítico interior",
        "meaning": "Entrada interior donde la derivada es cero o no existe y la función sí está definida.",
        "exampleTex": "f\\prime(c)=0\\ \\text{o}\\ f\\prime(c)\\text{ no existe}"
      },
      {
        "word": "Extremos del intervalo",
        "meaning": "Entradas del principio y del final. También pueden dar el valor absoluto mayor o menor.",
        "exampleTex": "x\\in[a,b]"
      }
    ],
    "levels": {
      "zero": {
        "title": "No olvides mirar los bordes",
        "paragraphs": [
          "En \\(f(x)=x^2-4x\\), el punto más bajo de la parábola está en \\(x=2\\). Pero si solo nos permiten entradas de cero a cinco, debemos mirar también lo que pasa en esos dos bordes.",
          "La derivada \\(2x-4\\) se anula en dos. Evaluamos tres candidatos: \\(f(0)=0\\), \\(f(2)=-4\\) y \\(f(5)=5\\). El valor mínimo es menos cuatro; el máximo es cinco.",
          "Observa las dos formas de responder: el mínimo ocurre en la entrada dos y su valor es menos cuatro. Decir solo «dos» no responde si preguntaban por el valor mínimo.",
          "Buscar derivada cero nos da candidatos interiores, no una garantía de que cada uno sea un extremo ni de que hayamos comparado todo el intervalo."
        ],
        "takeaway": "Para extremos absolutos en un intervalo cerrado, reúne los candidatos interiores y los bordes, evalúa la función y compara sus valores."
      },
      "normal": {
        "title": "Dos criterios locales y una comparación global",
        "paragraphs": [
          "Si la primera derivada cambia de negativo a positivo, hay mínimo local; si pasa de positivo a negativo, hay máximo local. Un cero sin cambio de signo puede no ser extremo.",
          "Si \\(f\\prime(c)=0\\) y existe segunda derivada con \\(f\\prime\\prime(c)>0\\), hay mínimo local; si es negativa, máximo local. Si es cero, el criterio no decide: usa otro análisis.",
          "Una función continua en \\([a,b]\\) alcanza máximo y mínimo absolutos. Compara los valores de todos los puntos críticos interiores y los extremos del intervalo. Si el dominio es abierto o no acotado, estudia además los límites: un supremo puede no alcanzarse."
        ],
        "commonError": "Concluir «no hay extremo» porque \\(f\\prime\\prime(c)=0\\) es falso. \\(x^4\\) tiene mínimo en cero aunque su segunda derivada allí también sea cero."
      },
      "exam": {
        "title": "El mayor valor puede estar donde la derivada no se anula",
        "paragraphs": [
          "Determina si piden local o absoluto y anota el dominio. En un intervalo cerrado continuo, el método de comparación debe incluir ambos extremos.",
          "Para \\(x^3-3x\\), los puntos estacionarios son \\(-1\\) y \\(1\\). Si el intervalo es \\([-2,3]\\), evalúa también en \\(-2\\) y en \\(3\\).",
          "Escribe tanto dónde se alcanza el extremo como su valor. Si dos candidatos empatan, conserva ambos: puede haber más de un lugar con el mismo valor absoluto."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Calcula el VALOR máximo absoluto en el intervalo indicado.",
          "formula": "f(x)=x^3-3x,\\qquad x\\in[-2,3]",
          "answer": "18",
          "hint": "Compara \\(f(-2)\\), \\(f(-1)\\), \\(f(1)\\) y \\(f(3)\\).",
          "explain": "Los valores son \\(-2,2,-2,18\\). El máximo absoluto es \\(18\\), alcanzado en \\(x=3\\), un borde del intervalo. El máximo local de valor dos no es el absoluto."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "Entrada ganadora y valor ganador",
        "text": "Imagina una gráfica de temperatura durante el día. La hora más caliente es una entrada; la temperatura máxima es una salida. En \\(x^2-4x\\), la entrada del mínimo es dos, pero su valor es menos cuatro.",
        "formula": "x_{\\min}=2,\\qquad f(2)=-4"
      },
      "easier": {
        "title": "Un caso donde no hay puntos estacionarios",
        "text": "En \\(f(x)=2x+1\\) sobre \\([0,3]\\), la derivada siempre es dos. La función crece todo el tiempo, así que el menor valor está al inicio y el mayor al final.",
        "formula": "\\min f=f(0)=1,\\qquad\\max f=f(3)=7"
      },
      "why": {
        "title": "¿Por qué revisar donde la derivada no existe?",
        "text": "Una esquina puede ser un punto más bajo. En \\(|x|\\), la función pasa de bajar a subir en cero, aunque no tenga derivada allí. Los candidatos no se limitan a soluciones de una ecuación de derivada cero.",
        "formula": "f(x)=|x|,\\quad f(0)=0"
      },
      "drawing": {
        "title": "Compara cimas cercanas y el recorrido completo",
        "text": "En la cúbica del laboratorio de análisis, identifica el máximo local y el mínimo local. Imagina ahora que solo puedes usar un intervalo con bordes marcados: compara también las alturas de esos bordes antes de hablar de extremos absolutos.",
        "viz": "analysis"
      },
      "anotherExample": {
        "title": "Una esquina dentro del intervalo",
        "text": "Para \\(|x-1|\\) en \\([-1,3]\\), la función es continua y tiene una esquina en uno. Ese punto debe entrar en la comparación aunque la derivada no exista allí.",
        "formula": "f(x)=|x-1|,\\quad x\\in[-1,3]",
        "steps": [
          [
            "Reúne los candidatos",
            "x=-1,\\quad x=1,\\quad x=3"
          ],
          [
            "Evalúa las alturas",
            "f(-1)=2,\\quad f(1)=0,\\quad f(3)=2"
          ],
          [
            "Conserva los empates",
            "\\min f=0\\text{ en }x=1;\\quad\\max f=2\\text{ en }x=-1,3"
          ]
        ]
      },
      "origin": {
        "title": "Por qué una cima suave tiene pendiente cero",
        "text": "En un máximo local interior, los cocientes hacia la derecha son no positivos y los de la izquierda no negativos. Si ambos lados tienen un mismo límite finito, ese límite debe ser cero. Es una condición necesaria para un extremo derivable, no suficiente.",
        "steps": [
          [
            "A la derecha de un máximo",
            "\\frac{f(c+h)-f(c)}h\\le0\\quad(h>0)"
          ],
          [
            "A la izquierda",
            "\\frac{f(c+h)-f(c)}h\\ge0\\quad(h<0)"
          ],
          [
            "Si existe la derivada",
            "f\\prime(c)=0"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Si \\(f\\prime(c)=0\\) y \\(f\\prime\\prime(c)=0\\), ¿qué permite concluir el criterio de segunda derivada?",
      "options": [
        "Que hay un máximo.",
        "Que el criterio es inconcluso y hay que investigar más.",
        "Que no hay ningún extremo."
      ],
      "answer": "1",
      "explain": "\\(x^4\\), \\(-x^4\\) y \\(x^3\\) cumplen esas igualdades en cero, pero tienen mínimo, máximo y ningún extremo, respectivamente."
    },
    "prerequisiteLessonIds": [
      "analysis"
    ],
    "diagram": "analysis"
  },
  "theorems": {
    "opening": "Si tu posición cambió cierta cantidad en una hora, tu velocidad media resume ese cambio durante el viaje. En una trayectoria suficientemente suave, hubo al menos un instante con esa misma velocidad. El teorema del valor medio convierte esa intuición en una garantía precisa.",
    "prerequisites": [
      {
        "word": "Continuidad en un intervalo cerrado",
        "meaning": "La gráfica no tiene saltos ni huecos en el recorrido completo, incluidos sus extremos.",
        "exampleTex": "f\\text{ continua en }[a,b]"
      },
      {
        "word": "Derivabilidad interior",
        "meaning": "Existe pendiente finita en cada punto interior; una esquina puede impedirlo.",
        "exampleTex": "f\\text{ derivable en }(a,b)"
      },
      {
        "word": "Pendiente media",
        "meaning": "Cambio total de salida dividido entre cambio total de entrada.",
        "exampleTex": "\\frac{f(b)-f(a)}{b-a}"
      }
    ],
    "levels": {
      "zero": {
        "title": "Una pendiente instantánea igual al promedio",
        "paragraphs": [
          "Para \\(f(x)=x^2\\) entre uno y tres, la altura pasa de uno a nueve. El cambio medio es \\((9-1)/(3-1)=4\\). Esa es la pendiente de la secante que une los extremos.",
          "La derivada es \\(2x\\). ¿Dónde vale cuatro? En \\(x=2\\), dentro del intervalo. Allí la tangente es paralela a la secante. El teorema asegura que existe al menos uno de esos puntos cuando se cumplen sus condiciones.",
          "Rolle es el caso en que la salida inicial y la final son iguales. El promedio es cero y debe existir una tangente horizontal interior. En \\(x^2\\) entre menos uno y uno, ese punto es cero.",
          "Pero no basta con que los extremos tengan la misma altura: \\(|x|\\) también tiene extremos iguales en ese intervalo, y presenta una esquina en cero. No es derivable en todo el interior; Rolle no puede aplicarse."
        ],
        "takeaway": "Primero verifica continuidad y derivabilidad; después busca una pendiente interior igual al promedio. El teorema garantiza existencia, no unicidad."
      },
      "normal": {
        "title": "Las hipótesis hacen posible la garantía",
        "paragraphs": [
          "Para \\(a<b\\), si \\(f\\) es continua en \\([a,b]\\) y derivable en \\((a,b)\\), existe \\(c\\in(a,b)\\) con \\(f\\prime(c)=[f(b)-f(a)]/(b-a)\\). Los extremos no se incluyen entre los puntos que garantiza.",
          "Si además \\(f(a)=f(b)\\), Rolle garantiza \\(f\\prime(c)=0\\). Puede haber varios puntos. Resolver la ecuación permite encontrarlos, pero todavía debes descartar los que quedan fuera del intervalo abierto.",
          "Que falle una hipótesis significa que este teorema no garantiza el resultado. No significa automáticamente que la conclusión sea falsa: eso se estudia por separado."
        ],
        "commonError": "Encontrar una solución de \\(f\\prime(c)=m\\) en un extremo no satisface la conclusión: el punto debe estar estrictamente entre \\(a\\) y \\(b\\)."
      },
      "exam": {
        "title": "Resuelve la ecuación y después filtra el intervalo",
        "paragraphs": [
          "Revisa las hipótesis en todo el intervalo antes de sustituir valores. Un polinomio las satisface; una fracción, una raíz o una función con tramos puede requerir más revisión.",
          "Calcula la pendiente secante, iguala la derivada a ese valor y resuelve todas las posibilidades reales. Conserva únicamente las que estén en \\((a,b)\\).",
          "Comprueba cada candidato tanto en la ecuación como en el intervalo. No confundas la existencia de al menos un punto con que todas las pendientes interiores sean iguales al promedio."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Halla el único punto interior garantizado por el valor medio en este intervalo.",
          "formula": "f(x)=x^3,\\qquad[a,b]=[-1,2]",
          "answer": "1",
          "hint": "La pendiente media es tres. Resuelve \\(3c^2=3\\) y revisa que \\(-1<c<2\\).",
          "explain": "La función es continua y derivable. La pendiente media es \\([8-(-1)]/[2-(-1)]=3\\). Las soluciones son \\(c=\\pm1\\), pero \\(-1\\) es un extremo. Solo \\(c=1\\) pertenece al intervalo abierto."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "La secante y la tangente responden preguntas distintas",
        "text": "La secante resume el cambio entre el principio y el final; la tangente describe un instante interior. El teorema dice que alguna tangente tiene la misma inclinación que ese resumen, siempre que la función cumpla las condiciones.",
        "formula": "f\\prime(c)=\\frac{f(b)-f(a)}{b-a}"
      },
      "easier": {
        "title": "Rolle en una parábola simétrica",
        "text": "En \\(x^2\\), las entradas menos uno y uno producen la misma altura. Entre ambas, la curva baja y vuelve a subir. En el fondo del recorrido hay una tangente horizontal: su pendiente es cero.",
        "formula": "f(-1)=f(1)=1,\\quad f\\prime(0)=0"
      },
      "why": {
        "title": "¿Por qué importa que no haya esquinas?",
        "text": "En \\(|x|\\) sobre \\([-1,1]\\), las alturas finales coinciden. A la izquierda la pendiente es menos uno y a la derecha es uno. En la esquina no hay una pendiente intermedia igual a cero: justo allí falta la derivabilidad exigida.",
        "formula": "f(x)=|x|,\\quad f\\prime(0)\\text{ no existe}"
      },
      "drawing": {
        "title": "Busca paralelismo, no contacto entre rectas",
        "text": "Usa la gráfica de \\(x^2\\) en el laboratorio de derivada como apoyo. Imagina una secante entre las entradas uno y tres; su pendiente es cuatro. Mueve el punto tangente hasta la entrada dos y compara direcciones. Esta secante imaginada no es necesariamente la secante controlada por el laboratorio.",
        "viz": "derivative"
      },
      "anotherExample": {
        "title": "Rolle puede dar dos puntos",
        "text": "Para \\(x^3-x\\) entre menos uno y uno, los extremos valen cero. Resolver la condición de tangente horizontal produce dos puntos interiores, lo cual es compatible con «al menos uno».",
        "formula": "f(x)=x^3-x,\\quad[a,b]=[-1,1]",
        "steps": [
          [
            "Verifica extremos e hipótesis",
            "f(-1)=f(1)=0,\\quad f\\text{ es polinomio}"
          ],
          [
            "Resuelve la condición de Rolle",
            "f\\prime(c)=3c^2-1=0"
          ],
          [
            "Comprueba ambos puntos interiores",
            "c=\\pm\\frac1{\\sqrt3}\\in(-1,1)"
          ]
        ]
      },
      "origin": {
        "title": "El valor medio se reduce a Rolle",
        "text": "Resta a la función la recta que une sus extremos. La nueva función vale cero en ambos bordes. Rolle garantiza una derivada nula en el interior, lo que significa que las pendientes de la curva original y de la recta coinciden allí.",
        "steps": [
          [
            "Recta secante",
            "\\ell(x)=f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)"
          ],
          [
            "Nueva función con extremos iguales",
            "G(x)=f(x)-\\ell(x),\\quad G(a)=G(b)=0"
          ],
          [
            "Aplica Rolle y vuelve a la original",
            "G\\prime(c)=0\\quad\\Rightarrow\\quad f\\prime(c)=\\frac{f(b)-f(a)}{b-a}"
          ]
        ]
      }
    },
    "check": {
      "prompt": "Una función no cumple una hipótesis de Rolle. ¿Qué puedes afirmar solamente con esa información?",
      "options": [
        "Que es imposible que tenga una tangente horizontal interior.",
        "Que necesariamente tiene una esquina.",
        "Que Rolle no garantiza la conclusión; debes investigar el caso."
      ],
      "answer": "2",
      "explain": "Las hipótesis son condiciones suficientes para una garantía. Su incumplimiento no demuestra por sí mismo que la conclusión sea falsa."
    },
    "prerequisiteLessonIds": [
      "idea",
      "tangent"
    ],
    "diagram": "derivative"
  },
  "optimization": {
    "opening": "Tienes una cantidad limitada de malla y quieres encerrar la mayor área posible. Probar algunas formas da intuición; construir un modelo permite saber cuál es realmente la mejor y por qué.",
    "prerequisites": [
      {
        "word": "Objetivo",
        "meaning": "La cantidad que quieres hacer mayor o menor: área, volumen, costo, tiempo u otra medida.",
        "exampleTex": "A=xy"
      },
      {
        "word": "Restricción",
        "meaning": "La condición que deben respetar todas las opciones posibles.",
        "exampleTex": "2x+2y=24"
      },
      {
        "word": "Dominio físico",
        "meaning": "Los valores que describen objetos posibles, con longitudes y otras condiciones válidas.",
        "exampleTex": "0<x<12"
      }
    ],
    "levels": {
      "zero": {
        "title": "Primero decide qué puedes cambiar",
        "paragraphs": [
          "Con \\(24\\,\\mathrm m\\) de malla para los cuatro lados de un rectángulo, el ancho y el largo no pueden elegirse por separado. Si uno aumenta, el otro debe reducirse: \\(2x+2y=24\\), así que \\(y=12-x\\).",
          "Queremos aumentar el área, no el perímetro, que ya está fijado. El área se vuelve \\(A(x)=x(12-x)\\). Las longitudes positivas exigen \\(0<x<12\\).",
          "Prueba dos opciones: ancho dos y largo diez dan área veinte; ancho seis y largo seis dan treinta y seis. El laboratorio te permite explorar antes de calcular.",
          "La derivada del área es \\(12-2x\\), que se anula en seis. Antes de seis el área aumenta; después disminuye. Por eso el cuadrado de lado seis tiene el área máxima: \\(36\\,\\mathrm{m^2}\\)."
        ],
        "takeaway": "Un problema de optimización empieza con objetivo, restricción y dominio. Derivar es una etapa del modelo, no el primer paso automático."
      },
      "normal": {
        "title": "Construye, reduce, deriva y verifica",
        "paragraphs": [
          "Expresa la función objetivo con las variables geométricas y usa la restricción para dejar una sola variable. Declara el dominio antes de buscar puntos críticos.",
          "Para el rectángulo de perímetro veinticuatro, \\(A\\prime=12-2x\\) y \\(A\\prime\\prime=-2\\). El área es estrictamente cóncava en todo el dominio, por lo que su único punto crítico da el máximo global.",
          "También puedes ampliar la comparación a \\([0,12]\\): los extremos representan rectángulos degenerados de área cero. El candidato interior da treinta y seis y es físicamente válido. En otros problemas debes estudiar límites o fronteras de forma acorde al dominio."
        ],
        "commonError": "No supongas que toda cerca tiene cuatro lados de malla. Si un lado está junto a una pared, la restricción cambia y la mejor forma ya no tiene por qué ser un cuadrado."
      },
      "exam": {
        "title": "Cambia la restricción; cambia la mejor forma",
        "paragraphs": [
          "Lee el contexto para saber cuántas dimensiones aparecen en el presupuesto. Dibuja y etiqueta los lados que consumen material antes de escribir una ecuación.",
          "Si hay una pared y solo tres lados consumen malla, usa \\(2x+y=24\\). El área es \\(A=x(24-2x)\\), no la del caso de cuatro lados.",
          "Comprueba que las dimensiones recuperadas satisfagan la restricción original y que el punto dé un máximo global. Reporta dimensiones y área con unidades distintas."
        ],
        "challenge": {
          "type": "number",
          "prompt": "Una pared cubre un lado del rectángulo. Con \\(24\\,\\mathrm m\\) de malla para los otros tres, calcula el ÁREA máxima. Los dos lados perpendiculares a la pared tienen longitud \\(x\\).",
          "formula": "2x+y=24,\\qquad A=xy",
          "answer": "72",
          "unit": "m²",
          "hint": "Usa \\(y=24-2x\\), con \\(0<x<12\\). La derivada de \\(24x-2x^2\\) es \\(24-4x\\).",
          "explain": "La derivada se anula en \\(x=6\\). Entonces \\(y=12\\) y el área es \\(72\\,\\mathrm{m^2}\\). La segunda derivada vale \\(-4\\) en todo el dominio, y los límites de área en ambos bordes son cero, así que es máximo global."
        }
      }
    },
    "dialogue": {
      "notUnderstood": {
        "title": "Separa lo que está fijo de lo que buscas",
        "text": "La malla disponible fija el perímetro; no hay que maximizarlo. Lo que sí puede cambiar es el área interior. Dos rectángulos con el mismo perímetro pueden encerrar áreas distintas.",
        "formula": "2(2)+2(10)=24,\\quad2(6)+2(6)=24;\\qquad20<36"
      },
      "easier": {
        "title": "Haz una pequeña tabla de opciones válidas",
        "text": "Con cuatro lados y perímetro veinticuatro, el ancho dos obliga al largo diez; el ancho cuatro obliga al largo ocho; el ancho seis obliga al largo seis. Calcula sus áreas y mira la tendencia. Todas las opciones deben respetar la misma restricción.",
        "formula": "(x,y,A)=(2,10,20),(4,8,32),(6,6,36)"
      },
      "why": {
        "title": "¿Por qué buscamos derivada cero?",
        "text": "En un mejor valor interior y derivable, cambiar un poco hacia cualquiera de los dos lados no debe mejorar el objetivo. Por eso la pendiente se anula. Pero esa condición también puede aparecer en un mínimo: necesitas verificar la clasificación y la frontera.",
        "formula": "A\\prime(c)=0\\quad\\text{es una condición, no toda la solución}"
      },
      "drawing": {
        "title": "Explora el rectángulo antes de calcular",
        "text": "Mueve el ancho en el laboratorio de optimización. El largo se ajusta para conservar los cuatro lados de perímetro veinticuatro. Observa cómo el área aumenta y luego disminuye. El caso de la pared del reto tiene otra restricción y no está representado por este control.",
        "viz": "optimization"
      },
      "anotherExample": {
        "title": "Misma estructura con otro presupuesto",
        "text": "Un rectángulo con cuatro lados y perímetro veinte cumple \\(y=10-x\\). La cuenta cambia de números, pero conserva objetivo, restricción, dominio y verificación.",
        "formula": "2x+2y=20,\\quad0<x<10",
        "steps": [
          [
            "Reduce el objetivo",
            "A(x)=x(10-x)"
          ],
          [
            "Busca y clasifica el candidato",
            "A\\prime=10-2x=0\\Rightarrow x=5,\\quad A\\prime\\prime=-2"
          ],
          [
            "Recupera las dimensiones y verifica",
            "y=5,\\quad A_{\\max}=25,\\quad2(5)+2(5)=20"
          ]
        ]
      },
      "origin": {
        "title": "De una situación geométrica a una función",
        "text": "La fórmula no aparece por intuición aislada: sale de contar los lados y reemplazar una variable. Escribe las unidades de cada expresión para distinguir un presupuesto de longitud de un objetivo de área.",
        "steps": [
          [
            "Presupuesto de los cuatro lados",
            "2x+2y=24\\,\\mathrm m"
          ],
          [
            "Despeja una dimensión",
            "y=12-x"
          ],
          [
            "Sustituye en el área",
            "A=xy=x(12-x),\\quad0<x<12"
          ]
        ]
      }
    },
    "check": {
      "prompt": "¿Qué debes definir antes de buscar un máximo con derivadas?",
      "options": [
        "La cantidad objetivo, las restricciones y el dominio físico.",
        "Solo una ecuación con derivada cero.",
        "Que la figura óptima sea un cuadrado."
      ],
      "answer": "0",
      "explain": "El objetivo dice qué mejorar; las restricciones dicen qué está permitido; el dominio elimina soluciones sin sentido físico. La forma óptima se demuestra después."
    },
    "prerequisiteLessonIds": [
      "analysis",
      "extrema"
    ],
    "diagram": "optimization"
  }
};
