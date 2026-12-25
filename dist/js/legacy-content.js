// Original educational content. All mathematical prose has explicit TeX delimiters.
export const lessons = [
  {
    "id": "idea",
    "title": "La idea de la derivada",
    "tag": "EMPIEZA AQUÍ",
    "program": "2.1",
    "duration": 8,
    "icon": "slope",
    "viz": "derivative",
    "intro": "¿Qué tan rápido está cambiando algo justo ahora?",
    "idea": "Piensa en el velocímetro de un dron. La distancia recorrida cambia durante el vuelo; la derivada mide qué tan rápido cambia en un instante. En una gráfica, es la pendiente de la recta tangente.",
    "formula": "f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}",
    "example": "Vamos a derivar \\(f(x)=x^2\\) desde la definición. Mantén \\(h\\ne0\\) mientras simplificas; toma el límite al final.",
    "why": "No sustituimos \\(h=0\\) antes de simplificar: dividiríamos entre cero. El límite pregunta a qué valor nos acercamos.",
    "alternate": "Una secante une dos puntos. Al acercarlos, su pendiente se aproxima a la de la tangente. La derivada es ese valor límite.",
    "simple": "Para \\(f(x)=3x\\), avanzar una unidad en \\(x\\) siempre aumenta tres en \\(y\\). Su pendiente es constante: \\(f\\prime(x)=3\\).",
    "questions": [
      {
        "id": "idea-1",
        "type": "choice",
        "prompt": "Una derivada positiva indica que, localmente, la función…",
        "formula": "f'(a)>0",
        "options": [
          "Está por encima de cero",
          "Crece al aumentar \\(x\\)",
          "Siempre es una recta"
        ],
        "answer": "1",
        "hint": "La derivada describe cambios, no alturas.",
        "explain": "Una pendiente positiva significa que \\(y\\) aumenta cuando \\(x\\) aumenta cerca del punto."
      },
      {
        "id": "idea-2",
        "type": "blocks",
        "prompt": "Construye el cociente incremental de \\(f(x)=x^2\\). Toca los bloques en orden.",
        "formula": "\\frac{f(x+h)-f(x)}{h}",
        "tokens": [
          "h",
          "(x+h)^2",
          "/",
          "-x^2",
          "(",
          ")"
        ],
        "answer": "((x+h)^2-x^2)/h",
        "hint": "Agrupa toda la resta antes de dividir entre \\(h\\).",
        "explain": "El numerador es \\(f(x+h)-f(x)\\). Todo se divide entre \\(h\\), con \\(h\\ne0\\)."
      },
      {
        "id": "idea-3",
        "type": "expr",
        "prompt": "Después de los cuatro pasos, escribe la derivada.",
        "formula": "f(x)=x^2",
        "answer": "2*x",
        "hint": "El término \\(h\\) desaparece al tomar el límite.",
        "explain": "La pendiente de \\(x^2\\) en cualquier punto es \\(2x\\). En \\(x=2\\), vale \\(4\\)."
      }
    ],
    "exampleSteps": [
      [
        "Desplaza la entrada",
        "f(x+h)=(x+h)^2=x^2+2xh+h^2"
      ],
      [
        "Resta el valor original",
        "f(x+h)-f(x)=2xh+h^2"
      ],
      [
        "Divide entre el incremento",
        "\\frac{f(x+h)-f(x)}{h}=2x+h"
      ],
      [
        "Toma el límite",
        "f\\prime(x)=\\lim_{h\\to0}(2x+h)=2x"
      ]
    ]
  },
  {
    "id": "rules",
    "title": "Las reglas que conectan todo",
    "tag": "FUNDAMENTOS",
    "program": "2.1",
    "duration": 9,
    "icon": "layers",
    "intro": "Deriva sin volver a empezar desde el límite.",
    "idea": "Las reglas condensan lo que sabemos del límite. En una potencia, el exponente baja multiplicando y disminuye en uno. En una suma, puedes derivar término a término.",
    "formula": "\\frac{d}{dx}x^n=nx^{n-1}\\qquad (uv)'=u'v+uv'",
    "example": "Para \\(f(x)=2x^3-5x+4\\), trabaja cada término por separado. Una constante no cambia, por eso su derivada es cero.",
    "why": "Un producto tiene dos factores que cambian: \\((uv)\\prime=u\\prime v+uv\\prime\\). Para un cociente, con \\(v\\ne0\\): \\[\\left(\\frac uv\\right)\\prime=\\frac{u\\prime v-uv\\prime}{v^2}.\\]",
    "alternate": "Imagina un rectángulo con lados \\(u\\) y \\(v\\). El área cambia por la variación de ambos lados: de ahí salen los dos términos de la regla del producto.",
    "simple": "La derivada de \\(7x\\) es \\(7\\), la de \\(x^2\\) es \\(2x\\) y la de \\(9\\) es \\(0\\). Puedes combinar estas ideas.",
    "questions": [
      {
        "id": "rules-1",
        "type": "expr",
        "prompt": "Deriva término a término.",
        "formula": "f(x)=2x^3-5x+4",
        "answer": "6*x^2-5",
        "hint": "La constante \\(4\\) aporta cero.",
        "explain": "\\[f\\prime(x)=2\\cdot3x^2-5=6x^2-5.\\] Puedes escribir formas expandidas o factorizadas equivalentes."
      },
      {
        "id": "rules-2",
        "type": "choice",
        "prompt": "¿Cuál aplica correctamente la regla del producto?",
        "formula": "f(x)=x\\sin x",
        "options": [
          "cos x",
          "sin x + x cos x",
          "x cos x − sin x"
        ],
        "optionMath": [
          "\\cos x",
          "\\sin x+x\\cos x",
          "x\\cos x-\\sin x"
        ],
        "answer": "1",
        "hint": "Deriva un factor a la vez y suma.",
        "explain": "\\[(x\\sin x)\\prime=\\sin x+x\\cos x.\\] Se deriva un factor a la vez; los ángulos se expresan en radianes."
      },
      {
        "id": "rules-3",
        "type": "choice",
        "prompt": "Selecciona la derivada correcta del cociente.",
        "formula": "f(x)=\\frac{x}{x+2},\\quad x\\ne-2",
        "options": [
          "1/(x+2)",
          "2/(x+2)²",
          "−2/(x+2)²"
        ],
        "optionMath": [
          "\\frac{1}{x+2}",
          "\\frac{2}{(x+2)^2}",
          "-\\frac{2}{(x+2)^2}"
        ],
        "answer": "1",
        "hint": "El numerador es \\((x+2)\\cdot1-x\\cdot1\\).",
        "explain": "\\[f\\prime(x)=\\frac{(x+2)-x}{(x+2)^2}=\\frac{2}{(x+2)^2}.\\]"
      }
    ],
    "exampleSteps": [
      [
        "Deriva la potencia",
        "\\frac{d}{dx}(2x^3)=6x^2"
      ],
      [
        "Deriva el término lineal y la constante",
        "\\frac{d}{dx}(-5x)=-5,\\qquad \\frac{d}{dx}(4)=0"
      ],
      [
        "Reúne los resultados",
        "f\\prime(x)=6x^2-5"
      ]
    ]
  },
  {
    "id": "chain",
    "title": "Regla de la cadena",
    "tag": "TÉCNICA",
    "program": "2.1",
    "duration": 7,
    "icon": "link",
    "intro": "Una función dentro de otra. Un cambio dentro de otro.",
    "idea": "Una máquina transforma la entrada y una segunda transforma el resultado. Para conocer el cambio total, multiplica cuánto cambia cada máquina.",
    "formula": "\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}",
    "example": "Para \\(y=(3x+1)^2\\), llama \\(u=3x+1\\). Deriva la función exterior respecto de \\(u\\) y la interior respecto de \\(x\\).",
    "why": "Si la función interior cambia tres veces más rápido, la salida recibe ese factor. Aquí, \\(du/dx=3\\); omitirlo cambia la respuesta.",
    "alternate": "Como engranes: el cambio se transmite por cada etapa. Multiplica las relaciones entre etapas.",
    "simple": "Puedes expandir \\((2x)^2=4x^2\\) y derivar para obtener \\(8x\\). La cadena da el mismo resultado: \\(2(2x)\\cdot2=8x\\).",
    "questions": [
      {
        "id": "chain-1",
        "type": "expr",
        "prompt": "Deriva e incluye el cambio de la función interior.",
        "formula": "y=(3x+1)^2",
        "answer": "6*(3*x+1)",
        "hint": "Deriva el cuadrado y multiplica por \\(3\\).",
        "explain": "\\[y\\prime=2(3x+1)\\cdot3=18x+6.\\]"
      },
      {
        "id": "chain-2",
        "type": "choice",
        "prompt": "¿Qué factor le falta a esta propuesta?",
        "formula": "y=e^{2x},\\quad y'_{\\mathrm{propuesta}}=e^{2x}",
        "options": [
          "x",
          "2",
          "e"
        ],
        "answer": "1",
        "hint": "¿Cuánto vale la derivada de \\(2x\\)?",
        "explain": "La derivada correcta es \\(2e^{2x}\\). El factor \\(2\\) procede de la función interior.",
        "optionMath": [
          "x",
          "2",
          "e"
        ]
      }
    ],
    "exampleSteps": [
      [
        "Identifica la función interior",
        "u=3x+1,\\qquad \\frac{du}{dx}=3"
      ],
      [
        "Deriva la función exterior",
        "y=u^2,\\qquad \\frac{dy}{du}=2u"
      ],
      [
        "Multiplica las dos razones de cambio",
        "\\frac{dy}{dx}=2u\\cdot3=6(3x+1)"
      ]
    ]
  },
  {
    "id": "implicit",
    "title": "Derivación implícita",
    "tag": "TÉCNICA",
    "program": "2.1 · ampliación",
    "duration": 7,
    "icon": "orbit",
    "intro": "Cuando \\(x\\) e \\(y\\) comparten la misma ecuación.",
    "idea": "Aunque \\(y\\) no esté despejada, depende de \\(x\\). Por eso, al derivar \\(y^2\\) aparece \\(2y\\,y\\prime\\): estamos usando la regla de la cadena.",
    "formula": "x^2+y^2=25\\quad\\Longrightarrow\\quad 2x+2yy'=0",
    "example": "En la circunferencia \\(x^2+y^2=25\\), deriva ambos lados y reúne los términos. La pendiente depende del punto de la curva.",
    "why": "Dividir entre \\(y\\) requiere \\(y\\ne0\\). En los puntos con \\(y=0\\), esta fórmula no proporciona una pendiente finita.",
    "alternate": "Trata \\(y\\) como \\(y(x)\\). Escribir \\([y(x)]^2\\) hace visible que hay una función dentro de un cuadrado.",
    "simple": "Si \\(x+y=7\\), al derivar queda \\(1+y\\prime=0\\), así que \\(y\\prime=-1\\).",
    "questions": [
      {
        "id": "implicit-1",
        "type": "choice",
        "prompt": "¿Cuál es la derivada de \\(y^2\\) respecto de \\(x\\)?",
        "formula": "y=y(x)",
        "options": [
          "2y",
          "2y · y′",
          "y² · y′"
        ],
        "optionMath": [
          "2y",
          "2y\\,y'",
          "y^2\\,y'"
        ],
        "answer": "1",
        "hint": "\\(y\\) cambia cuando cambia \\(x\\).",
        "explain": "La cadena obliga a multiplicar \\(2y\\) por \\(dy/dx\\)."
      },
      {
        "id": "implicit-2",
        "type": "number",
        "prompt": "Calcula la pendiente en \\((3,4)\\).",
        "formula": "x^2+y^2=25",
        "answer": "-3/4",
        "hint": "Usa \\(y\\prime=-x/y\\), válida porque \\(y=4\\ne0\\).",
        "explain": "La pendiente es \\(-\\frac34=-0.75\\).",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Deriva respecto de la misma variable",
        "2x+2y\\,y\\prime=0"
      ],
      [
        "Despeja, si el denominador no es cero",
        "y\\prime=-\\frac{x}{y},\\qquad y\\ne0"
      ],
      [
        "Evalúa en el punto",
        "\\left.y\\prime\\right|_{(3,4)}=-\\frac34"
      ]
    ]
  },
  {
    "id": "parametric",
    "title": "Curvas paramétricas",
    "tag": "TÉCNICA",
    "program": "2.1 · ampliación",
    "duration": 6,
    "icon": "route",
    "intro": "El tiempo mueve las dos coordenadas.",
    "idea": "Una trayectoria puede expresarse mediante \\(x(t)\\) e \\(y(t)\\). Divide sus velocidades respecto del mismo parámetro para obtener cuánto cambia una coordenada respecto de la otra.",
    "formula": "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad \\frac{dx}{dt}\\ne0",
    "example": "Si \\(x=t^2+1\\) e \\(y=t^3\\), primero deriva ambas coordenadas respecto de \\(t\\).",
    "why": "La división convierte cambio vertical por segundo en cambio vertical por unidad horizontal. Revisa siempre \\(dx/dt\\ne0\\).",
    "alternate": "Divide la velocidad vertical entre la horizontal: las unidades de tiempo se cancelan.",
    "simple": "Si \\(x=2t\\) e \\(y=6t\\), entonces \\(dy/dx=6/2=3\\).",
    "questions": [
      {
        "id": "parametric-1",
        "type": "number",
        "prompt": "Encuentra la pendiente para \\(t=2\\).",
        "formula": "x=t^2+1,\\quad y=t^3",
        "answer": "3",
        "hint": "Divide \\(3t^2\\) entre \\(2t\\) y después evalúa.",
        "explain": "En \\(t=2\\): \\(dx/dt=4\\) y \\(dy/dt=12\\). La pendiente es \\(12/4=3\\).",
        "unit": ""
      },
      {
        "id": "parametric-2",
        "type": "choice",
        "prompt": "¿Qué debes comprobar antes de usar el cociente de derivadas?",
        "formula": "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
        "options": [
          "Que \\(t\\) sea positivo",
          "Que \\(dx/dt\\) no sea cero",
          "Que \\(x=y\\)"
        ],
        "answer": "1",
        "hint": "No podemos dividir entre cero.",
        "explain": "Una pendiente finita calculada así requiere \\(dx/dt\\ne0\\). Si vale cero, hace falta otro análisis."
      }
    ],
    "exampleSteps": [
      [
        "Obtén las dos velocidades",
        "\\frac{dx}{dt}=2t,\\qquad \\frac{dy}{dt}=3t^2"
      ],
      [
        "Divide, donde esté permitido",
        "\\frac{dy}{dx}=\\frac{3t^2}{2t}=\\frac{3t}{2},\\qquad t\\ne0"
      ],
      [
        "Evalúa en el instante indicado",
        "\\left.\\frac{dy}{dx}\\right|_{t=2}=3"
      ]
    ]
  },
  {
    "id": "higher",
    "title": "Segunda derivada y diferenciales",
    "tag": "FUNDAMENTOS",
    "program": "2.1",
    "duration": 8,
    "icon": "pulse",
    "intro": "Cómo cambia el cambio. Cómo estimar un incremento.",
    "idea": "La segunda derivada mide cómo cambia la primera. Si una posición cambia con el tiempo, la primera derivada es velocidad y la segunda es aceleración. La diferencial usa la tangente para estimar un incremento pequeño.",
    "formula": "f\\prime\\prime(x)=\\frac{d}{dx}f\\prime(x),\\qquad dy=f\\prime(x)\\,dx",
    "example": "Para \\(y=x^3\\), aproxima el cambio cerca de \\(x=2\\), con \\(dx=0.05\\). Distingue la diferencial del incremento exacto.",
    "why": "La diferencial \\(dy\\) es una aproximación lineal; no es, en general, el incremento exacto \\(\\Delta y\\). La aproximación mejora al reducir \\(dx\\).",
    "alternate": "Una regla recta apoyada sobre la curva representa la tangente. Cerca del punto de apoyo, ambas alturas se parecen.",
    "simple": "Para \\(f(x)=4x\\), la relación \\(dy=4\\,dx\\) es exacta porque la gráfica ya es una recta.",
    "questions": [
      {
        "id": "higher-1",
        "type": "expr",
        "prompt": "Obtén la segunda derivada.",
        "formula": "f(x)=x^4",
        "answer": "12*x^2",
        "hint": "Primero \\(f\\prime=4x^3\\); después deriva otra vez.",
        "explain": "\\[f\\prime\\prime(x)=12x^2.\\]"
      },
      {
        "id": "higher-2",
        "type": "number",
        "prompt": "Calcula la diferencial \\(dy\\), no el incremento exacto.",
        "formula": "y=x^3,\\quad x=2,\\quad dx=0.05",
        "answer": "0.6",
        "hint": "Usa \\(dy=3x^2\\,dx\\).",
        "explain": "\\[dy=12(0.05)=0.6.\\] El cambio exacto incluye además términos cuadráticos y cúbicos.",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Deriva una vez y luego otra",
        "y\\prime=3x^2,\\qquad y\\prime\\prime=6x"
      ],
      [
        "Aproxima con la tangente",
        "dy=3(2)^2(0.05)=0.6"
      ],
      [
        "Compara con el cambio exacto",
        "\\Delta y=(2.05)^3-2^3=0.615125"
      ]
    ]
  },
  {
    "id": "lhopital",
    "title": "Límites y L’Hôpital",
    "tag": "LÍMITES",
    "program": "2.2",
    "duration": 8,
    "icon": "infinity",
    "intro": "Una herramienta para ciertas indeterminaciones.",
    "idea": "Si numerador y denominador tienden ambos a cero, el cociente aún puede acercarse a un número. Bajo las hipótesis de L’Hôpital, puedes estudiar el cociente de sus derivadas.",
    "formula": "\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}",
    "example": "Para \\((e^x-1)/x\\) cuando \\(x\\to0\\), comprueba la indeterminación antes de derivar. Las funciones son derivables cerca de cero y \\(g\\prime(x)=1\\ne0\\).",
    "why": "Se aplica a formas \\(0/0\\) o \\(\\infty/\\infty\\), con derivabilidad en un entorno perforado, \\(g\\prime\\ne0\\) y existencia del límite del cociente derivado. No es la regla del cociente.",
    "alternate": "Compara las velocidades con las que numerador y denominador se acercan a cero.",
    "simple": "En \\(2x/x\\), ambos términos tienden a cero y el cociente vale \\(2\\). Comparar las derivadas da también \\(2/1=2\\).",
    "questions": [
      {
        "id": "lhopital-1",
        "type": "choice",
        "prompt": "¿Qué forma permite considerar directamente L’Hôpital?",
        "formula": "x\\to0",
        "options": [
          "1/0",
          "0/0",
          "0·∞"
        ],
        "optionMath": [
          "\\frac10",
          "\\frac00",
          "0\\cdot\\infty"
        ],
        "answer": "1",
        "hint": "Primero identifica la forma del cociente.",
        "explain": "\\(0/0\\) es una forma indeterminada. La forma \\(0\\cdot\\infty\\) necesita reescribirse como un cociente adecuado."
      },
      {
        "id": "lhopital-2",
        "type": "number",
        "prompt": "Evalúa el límite; trabaja en radianes.",
        "formula": "\\lim_{x\\to0}\\frac{\\sin(3x)}{x}",
        "answer": "3",
        "hint": "Las derivadas son \\(3\\cos(3x)\\) y \\(1\\).",
        "explain": "El nuevo límite es \\(3\\cos0=3\\). Se cumplen las hipótesis cerca de cero.",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Reconoce la forma indeterminada",
        "\\lim_{x\\to0}(e^x-1)=0,\\qquad \\lim_{x\\to0}x=0"
      ],
      [
        "Compara las derivadas",
        "\\lim_{x\\to0}\\frac{e^x-1}{x}=\\lim_{x\\to0}\\frac{e^x}{1}"
      ],
      [
        "Evalúa el nuevo límite",
        "\\frac{e^0}{1}=1"
      ]
    ]
  },
  {
    "id": "tangent",
    "title": "Tangentes y normales",
    "tag": "GEOMETRÍA",
    "program": "2.3",
    "duration": 8,
    "icon": "slope",
    "intro": "De una pendiente a una recta completa.",
    "idea": "La tangente sigue la dirección local de la curva; la normal es perpendicular a ella. Para escribir cada recta necesitas un punto y una pendiente.",
    "formula": "y-f(a)=f'(a)(x-a)\\qquad m_N=-\\frac{1}{m_T}",
    "example": "Para \\(y=x^2\\) en \\(x=2\\), ubica el punto \\((2,4)\\). La derivada proporciona la pendiente de la tangente.",
    "why": "La fórmula \\(m_N=-1/m_T\\) requiere \\(m_T\\ne0\\). Si la tangente es horizontal, la normal es vertical: \\(x=a\\).",
    "alternate": "Ubica el punto y gira una regla hasta que siga la curva. Otra regla, perpendicular a la primera, representa la normal.",
    "simple": "Para \\(y=3x\\) en el origen, la tangente es la misma recta. Su normal es \\(y=-x/3\\).",
    "questions": [
      {
        "id": "tangent-1",
        "type": "expr",
        "prompt": "Escribe solo el lado derecho de la tangente \\(y=\\dots\\).",
        "formula": "f(x)=x^2,\\quad a=2",
        "answer": "4*x-4",
        "hint": "Usa \\(y-4=4(x-2)\\).",
        "explain": "La recta tangente es \\(y=4x-4\\)."
      },
      {
        "id": "tangent-2",
        "type": "number",
        "prompt": "Calcula la pendiente de la normal en el mismo punto.",
        "formula": "m_T=4",
        "answer": "-1/4",
        "hint": "La pendiente perpendicular es el recíproco con signo opuesto.",
        "explain": "\\[m_N=-\\frac14,\\qquad m_Tm_N=-1.\\] Las rectas son perpendiculares.",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Calcula la pendiente local",
        "f\\prime(x)=2x,\\qquad m_T=f\\prime(2)=4"
      ],
      [
        "Escribe la forma punto-pendiente",
        "y-4=4(x-2)"
      ],
      [
        "Despeja y compara con la normal",
        "y=4x-4,\\qquad m_N=-\\frac14"
      ]
    ]
  },
  {
    "id": "shadow",
    "title": "La geometría de una sombra",
    "tag": "APLICACIÓN",
    "program": "2.3",
    "duration": 10,
    "icon": "sun",
    "viz": "shadow",
    "intro": "Dos triángulos, una relación que cambia con el tiempo.",
    "idea": "Una lámpara de \\(5\\,\\mathrm m\\) ilumina a una persona de \\(2\\,\\mathrm m\\). El triángulo grande tiene base \\(d+s\\); el pequeño, base \\(s\\). Comparten el ángulo del rayo y ambos son rectángulos: sus lados son proporcionales.",
    "formula": "\\frac{5}{d+s}=\\frac{2}{s}\\quad\\Longrightarrow\\quad s=\\frac{2}{3}d",
    "example": "A una distancia \\(d=6\\,\\mathrm m\\), la sombra mide \\(s=4\\,\\mathrm m\\). La persona camina hacia el poste a \\(1.2\\,\\mathrm{m/s}\\); la distancia disminuye.",
    "why": "La base completa, del poste a la punta de la sombra, es \\(d+s\\). Usar solo \\(d\\) en el triángulo grande cambia el modelo.",
    "alternate": "La altura pequeña es \\(2/5\\) de la grande. Su base también: \\(s=\\frac25(d+s)\\). Al despejar obtienes \\(s=2d/3\\).",
    "simple": "Si \\(d\\) pasa de \\(6\\) a \\(3\\,\\mathrm m\\), entonces \\(s\\) pasa de \\(4\\) a \\(2\\,\\mathrm m\\). La sombra se reduce a la mitad.",
    "questions": [
      {
        "id": "shadow-1",
        "type": "choice",
        "prompt": "¿Cuál es la base del triángulo grande?",
        "formula": "H=5,\\quad h=2",
        "options": [
          "d",
          "s",
          "d+s"
        ],
        "answer": "2",
        "hint": "Desde el poste hasta la punta de la sombra.",
        "explain": "La base grande incluye la distancia a la persona y su sombra: \\(d+s\\).",
        "optionMath": [
          "d",
          "s",
          "d+s"
        ]
      },
      {
        "id": "shadow-2",
        "type": "number",
        "prompt": "Calcula la longitud de la sombra en metros.",
        "formula": "d=6\\;\\mathrm m,\\quad s=\\frac23d",
        "answer": "4",
        "hint": "Multiplica \\(6\\) por \\(2/3\\).",
        "explain": "\\(s=4\\,\\mathrm m\\). Es una longitud, no una rapidez.",
        "unit": "m"
      },
      {
        "id": "shadow-3",
        "type": "number",
        "prompt": "La persona va hacia el poste. Calcula \\(ds/dt\\) con signo.",
        "formula": "\\frac{dd}{dt}=-1.2\\;\\mathrm{m/s}",
        "answer": "-0.8",
        "hint": "Deriva \\(s=\\frac23d\\) respecto del tiempo.",
        "explain": "\\[\\frac{ds}{dt}=-0.8\\,\\mathrm{m/s}.\\] El signo negativo indica que la sombra se acorta.",
        "unit": "m/s"
      }
    ],
    "exampleSteps": [
      [
        "Relaciona los triángulos",
        "\\frac{5}{d+s}=\\frac{2}{s}"
      ],
      [
        "Despeja la longitud de la sombra",
        "5s=2(d+s)\\quad\\Longrightarrow\\quad s=\\frac23d"
      ],
      [
        "Deriva con respecto al tiempo",
        "\\frac{ds}{dt}=\\frac23\\frac{dd}{dt}"
      ],
      [
        "Usa el sentido del movimiento",
        "\\frac{ds}{dt}=\\frac23(-1.2)=-0.8\\,\\mathrm{m/s}"
      ]
    ]
  },
  {
    "id": "cone",
    "title": "Un cono que crece",
    "tag": "INGENIERÍA",
    "program": "2.3",
    "duration": 10,
    "icon": "cone",
    "viz": "cone",
    "intro": "Un caudal constante no produce altura constante.",
    "idea": "Un montón cónico de material conserva la relación \\(r=h/2\\) mientras crece. Antes de derivar, expresa el volumen mediante una sola variable: la altura.",
    "formula": "V=\\frac13\\pi r^2h=\\frac{\\pi h^3}{12}",
    "example": "Entra material a \\(2\\,\\mathrm{m^3/min}\\). ¿Cómo crece la altura cuando \\(h=2\\,\\mathrm m\\)?",
    "why": "Al crecer el cono, también aumenta su base. El mismo caudal se reparte en una sección más grande: por eso la altura crece más lentamente.",
    "alternate": "Imagina llenar un recipiente cada vez más ancho. Cada metro adicional de altura necesita más material que el anterior.",
    "simple": "Al duplicar \\(h\\) y conservar la forma, el volumen se multiplica por \\(8\\). No crece linealmente.",
    "questions": [
      {
        "id": "cone-1",
        "type": "choice",
        "prompt": "Con \\(r=h/2\\), ¿cómo queda el volumen?",
        "formula": "V=\\frac13\\pi r^2h",
        "options": [
          "πh³/12",
          "πh³/6",
          "πh²/12"
        ],
        "optionMath": [
          "\\frac{\\pi h^3}{12}",
          "\\frac{\\pi h^3}{6}",
          "\\frac{\\pi h^2}{12}"
        ],
        "answer": "0",
        "hint": "Al elevar \\(h/2\\) al cuadrado aparece un \\(4\\) en el denominador.",
        "explain": "\\[V=\\frac{\\pi(h^2/4)h}{3}=\\frac{\\pi h^3}{12}.\\]"
      },
      {
        "id": "cone-2",
        "type": "number",
        "prompt": "Calcula \\(dh/dt\\) cuando \\(h=2\\,\\mathrm m\\) y el caudal es \\(2\\,\\mathrm{m^3/min}\\).",
        "formula": "\\frac{dV}{dt}=2,\\quad h=2",
        "answer": "2/pi",
        "hint": "Usa \\(2=(\\pi h^2/4)(dh/dt)\\).",
        "explain": "\\[\\frac{dh}{dt}=\\frac2\\pi\\approx0.63662\\,\\mathrm{m/min}.\\]",
        "unit": "m/min"
      },
      {
        "id": "cone-3",
        "type": "choice",
        "prompt": "Si la altura se duplica con el mismo caudal, ¿cómo cambia \\(dh/dt\\)?",
        "formula": "\\frac{dh}{dt}=\\frac{8}{\\pi h^2}",
        "options": [
          "Se duplica",
          "Se reduce a la cuarta parte",
          "No cambia"
        ],
        "answer": "1",
        "hint": "La altura está al cuadrado en el denominador.",
        "explain": "Con \\(h\\) doble, el denominador es cuatro veces mayor. La rapidez baja a un cuarto."
      }
    ],
    "exampleSteps": [
      [
        "Incorpora la relación geométrica",
        "V=\\frac13\\pi\\left(\\frac h2\\right)^2h=\\frac{\\pi h^3}{12}"
      ],
      [
        "Deriva respecto del tiempo",
        "\\frac{dV}{dt}=\\frac{\\pi h^2}{4}\\frac{dh}{dt}"
      ],
      [
        "Sustituye el caudal y la altura",
        "2=\\pi\\frac{dh}{dt}"
      ],
      [
        "Despeja la rapidez",
        "\\frac{dh}{dt}=\\frac2\\pi\\,\\mathrm{m/min}"
      ]
    ]
  },
  {
    "id": "analysis",
    "title": "Leer el comportamiento de una curva",
    "tag": "ANÁLISIS",
    "program": "2.4",
    "duration": 9,
    "icon": "wave",
    "viz": "analysis",
    "intro": "La primera derivada habla de dirección; la segunda, de curvatura.",
    "idea": "Si \\(f\\prime>0\\), la función crece; si \\(f\\prime<0\\), decrece. Si \\(f\\prime\\prime>0\\), la curva se abre hacia arriba; si \\(f\\prime\\prime<0\\), hacia abajo. Son preguntas diferentes.",
    "formula": "f(x)=x^3-3x,\\qquad f\\prime(x)=3x^2-3",
    "example": "Analiza \\(f(x)=x^3-3x\\). Los ceros de la primera derivada separan los intervalos de crecimiento y decrecimiento.",
    "why": "No basta con \\(f\\prime\\prime=0\\) para asegurar una inflexión: debe cambiar la concavidad. Tampoco \\(f\\prime=0\\) basta para un extremo.",
    "alternate": "Una carretera puede bajar mientras se curva hacia arriba. La dirección y la forma de curvarse son dos datos independientes.",
    "simple": "La función \\(x^3\\) tiene derivada cero en \\(x=0\\), pero no presenta allí un máximo ni un mínimo.",
    "questions": [
      {
        "id": "analysis-1",
        "type": "choice",
        "prompt": "¿En qué intervalo decrece la función?",
        "formula": "f(x)=x^3-3x",
        "options": [
          "(−∞,−1)",
          "(−1,1)",
          "(1,∞)"
        ],
        "optionMath": [
          "(-\\infty,-1)",
          "(-1,1)",
          "(1,\\infty)"
        ],
        "answer": "1",
        "hint": "Busca dónde \\(3x^2-3<0\\).",
        "explain": "Entre \\(-1\\) y \\(1\\), se cumple \\(x^2<1\\): la primera derivada es negativa."
      },
      {
        "id": "analysis-2",
        "type": "expr",
        "prompt": "Escribe la segunda derivada.",
        "formula": "f(x)=x^3-3x",
        "answer": "6*x",
        "hint": "Deriva dos veces.",
        "explain": "\\[f\\prime\\prime(x)=6x.\\] Cambia de signo en \\(x=0\\)."
      },
      {
        "id": "analysis-3",
        "type": "number",
        "prompt": "¿En qué coordenada \\(x\\) está el punto de inflexión?",
        "formula": "f(x)=x^3-3x",
        "answer": "0",
        "hint": "Revisa el cambio de signo de \\(f\\prime\\prime(x)=6x\\).",
        "explain": "En \\(x=0\\), la concavidad pasa de negativa a positiva. El punto es \\((0,0)\\).",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Localiza los puntos críticos",
        "f\\prime(x)=3x^2-3=0\\quad\\Longrightarrow\\quad x=\\pm1"
      ],
      [
        "Estudia el signo entre ellos",
        "f\\prime(x)<0\\quad\\text{si}\\quad -1<x<1"
      ],
      [
        "Examina la concavidad",
        "f\\prime\\prime(x)=6x"
      ],
      [
        "Comprueba el cambio de concavidad",
        "f\\prime\\prime(x)<0\\;(x<0),\\qquad f\\prime\\prime(x)>0\\;(x>0)"
      ]
    ]
  },
  {
    "id": "extrema",
    "title": "Máximos y mínimos",
    "tag": "ANÁLISIS",
    "program": "2.4",
    "duration": 7,
    "icon": "peak",
    "intro": "Una pendiente cero es una pista, no una conclusión.",
    "idea": "Encuentra los puntos críticos: \\(f\\prime=0\\), o donde la derivada no existe dentro del dominio. Revisa el signo a ambos lados. En un intervalo cerrado, compara también los extremos del intervalo.",
    "formula": "f\\prime(c)=0,\\quad f\\prime\\prime(c)>0\\quad\\Rightarrow\\quad\\text{mínimo local}",
    "example": "Para \\(f(x)=x^2-4x\\) en \\([0,5]\\), compara el punto crítico con los dos bordes.",
    "why": "Un máximo absoluto puede estar en un extremo del intervalo y no tener allí derivada cero.",
    "alternate": "Recorre todo el intervalo: compara los valles, las cumbres y los dos puntos donde empieza y termina.",
    "simple": "En \\(f(x)=x\\), sobre \\([0,1]\\), no hay puntos con derivada cero. Aun así, el mínimo es \\(0\\) y el máximo es \\(1\\).",
    "questions": [
      {
        "id": "extrema-1",
        "type": "number",
        "prompt": "Da la coordenada \\(x\\) del mínimo absoluto.",
        "formula": "f(x)=x^2-4x,\\quad x\\in[0,5]",
        "answer": "2",
        "hint": "Resuelve \\(2x-4=0\\) y compara con los bordes.",
        "explain": "El mínimo está en \\(x=2\\); su valor es \\(f(2)=-4\\).",
        "unit": ""
      },
      {
        "id": "extrema-2",
        "type": "number",
        "prompt": "Da el valor del máximo absoluto de \\(f\\), no su coordenada.",
        "formula": "f(x)=x^2-4x,\\quad x\\in[0,5]",
        "answer": "5",
        "hint": "Compara \\(f(0)\\), \\(f(2)\\) y \\(f(5)\\).",
        "explain": "El mayor valor es \\(5\\) y ocurre en \\(x=5\\).",
        "unit": ""
      }
    ],
    "exampleSteps": [
      [
        "Resuelve la condición de punto crítico",
        "f\\prime(x)=2x-4=0\\quad\\Longrightarrow\\quad x=2"
      ],
      [
        "Evalúa los tres candidatos",
        "f(0)=0,\\qquad f(2)=-4,\\qquad f(5)=5"
      ],
      [
        "Identifica los valores absolutos",
        "\\min f=-4,\\qquad \\max f=5"
      ]
    ]
  },
  {
    "id": "theorems",
    "title": "Rolle y el valor medio",
    "tag": "TEOREMAS",
    "program": "2.4",
    "duration": 8,
    "icon": "equal",
    "intro": "Entre dos instantes, hay una pendiente que cuenta la historia completa.",
    "idea": "El teorema del valor medio afirma que alguna tangente tiene la pendiente de la secante entre los extremos. Requiere continuidad en \\([a,b]\\) y derivabilidad en \\((a,b)\\). Rolle es el caso \\(f(a)=f(b)\\).",
    "formula": "f'(c)=\\frac{f(b)-f(a)}{b-a},\\quad c\\in(a,b)",
    "example": "Para \\(f(x)=x^2\\) en \\([1,3]\\), busca un punto interior donde la pendiente local coincida con la pendiente media.",
    "why": "Una esquina o discontinuidad puede invalidar las hipótesis. La función \\(|x|\\), sobre \\([-1,1]\\), tiene extremos iguales, pero no es derivable en \\(0\\).",
    "alternate": "Si tu velocidad media fue \\(40\\,\\mathrm{km/h}\\) durante un viaje con posición derivable, en algún instante la velocidad tuvo que coincidir con ese promedio.",
    "simple": "Para una función constante, todas las tangentes son horizontales. Rolle se cumple en cualquier punto interior.",
    "questions": [
      {
        "id": "theorems-1",
        "type": "number",
        "prompt": "Encuentra \\(c\\) para el teorema del valor medio.",
        "formula": "f(x)=x^2,\\quad [a,b]=[1,3]",
        "answer": "2",
        "hint": "Iguala \\(2c\\) con la pendiente media \\(4\\).",
        "explain": "\\(c=2\\) pertenece a \\((1,3)\\) y cumple \\(f\\prime(2)=4\\).",
        "unit": ""
      },
      {
        "id": "theorems-2",
        "type": "choice",
        "prompt": "¿Por qué no podemos aplicar Rolle a \\(|x|\\) en \\([-1,1]\\)?",
        "formula": "f(-1)=f(1)=1",
        "options": [
          "No es continua",
          "No es derivable en \\(0\\)",
          "Los extremos no coinciden"
        ],
        "answer": "1",
        "hint": "La gráfica tiene una esquina en el origen.",
        "explain": "Aunque es continua y los extremos coinciden, no es derivable en todo el intervalo abierto."
      }
    ],
    "exampleSteps": [
      [
        "Calcula la pendiente de la secante",
        "\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4"
      ],
      [
        "Iguala la derivada a ese valor",
        "f\\prime(c)=2c=4"
      ],
      [
        "Verifica que el punto sea interior",
        "c=2\\in(1,3)"
      ]
    ]
  },
  {
    "id": "optimization",
    "title": "Diseñar la mejor solución",
    "tag": "INGENIERÍA",
    "program": "2.4",
    "duration": 10,
    "icon": "box",
    "viz": "optimization",
    "intro": "Primero el modelo. Después la derivada.",
    "idea": "Dispones de \\(24\\,\\mathrm m\\) de cerca para un rectángulo. La restricción es \\(2x+2y=24\\); despeja \\(y\\) para expresar el área con una sola variable.",
    "formula": "A(x)=x(12-x),\\quad 0<x<12",
    "example": "Con \\(y=12-x\\), el área es \\(A(x)=x(12-x)\\). El dominio físico es \\(0<x<12\\).",
    "why": "La ecuación de la restricción elimina una variable. Sin ella no estás resolviendo el problema físico completo.",
    "alternate": "Prueba rectángulos largos y delgados. Mueve el control y observa cómo el cuadrado equilibra las dimensiones.",
    "simple": "Con lados \\(2\\) y \\(10\\), el área es \\(20\\). Con lados \\(6\\) y \\(6\\), es \\(36\\). Ambos rectángulos usan \\(24\\,\\mathrm m\\) de cerca.",
    "questions": [
      {
        "id": "optimization-1",
        "type": "blocks",
        "prompt": "Construye el área usando una sola variable.",
        "formula": "y=12-x",
        "tokens": [
          "x",
          "*",
          "(",
          "12",
          "-x",
          ")"
        ],
        "answer": "x*(12-x)",
        "hint": "El área es base por altura.",
        "explain": "\\[A=x(12-x),\\qquad 0<x<12.\\] La restricción mantiene ambos lados positivos."
      },
      {
        "id": "optimization-2",
        "type": "number",
        "prompt": "¿Qué valor de \\(x\\) maximiza el área?",
        "formula": "A(x)=12x-x^2",
        "answer": "6",
        "hint": "Iguala \\(A\\prime(x)=12-2x\\) a cero.",
        "explain": "\\(x=6\\,\\mathrm m\\). Como \\(A\\prime\\prime=-2\\), el punto crítico es máximo.",
        "unit": "m"
      },
      {
        "id": "optimization-3",
        "type": "number",
        "prompt": "Calcula el área máxima.",
        "formula": "x=6,\\quad y=12-x",
        "answer": "36",
        "hint": "Sustituye \\(x=6\\) en \\(A=x(12-x)\\).",
        "explain": "El área máxima es \\(36\\,\\mathrm m^2\\). El diseño óptimo es un cuadrado.",
        "unit": "m²"
      }
    ],
    "exampleSteps": [
      [
        "Construye la función objetivo",
        "A(x)=x(12-x)=12x-x^2"
      ],
      [
        "Busca el punto crítico",
        "A\\prime(x)=12-2x=0\\quad\\Longrightarrow\\quad x=6"
      ],
      [
        "Comprueba que sea un máximo",
        "A\\prime\\prime(x)=-2<0"
      ],
      [
        "Recupera las dimensiones y el área",
        "x=y=6\\,\\mathrm m,\\qquad A_{\\max}=36\\,\\mathrm m^2"
      ]
    ]
  }
];
export const questions=lessons.flatMap(l=>l.questions.map(q=>({...q,lesson:l.id})));
export const findLesson=id=>lessons.find(l=>l.id===id);
export const findQuestion=id=>questions.find(q=>q.id===id);
