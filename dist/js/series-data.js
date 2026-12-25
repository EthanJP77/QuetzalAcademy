// Problemas originales: referencias de competencia, sin reproducción institucional.
export const seriesProblems = [
  {
    "id": "shadowwalk",
    "title": "Una sombra que se acorta",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "shadow",
    "topic": "Razones de cambio",
    "seriesId": "derivada-aplicaciones",
    "number": 1,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.16 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 3,
      "permission": "no reproduction claimed"
    },
    "prompt": "Un poste de \\(5\\,\\mathrm{m}\\) ilumina a una persona de \\(2\\,\\mathrm{m}\\). La persona camina en línea recta hacia el poste a \\(1.2\\,\\mathrm{m/s}\\), sobre un piso horizontal. Cuando está a \\(6\\,\\mathrm{m}\\) del poste, ¿a qué ritmo cambia la longitud de su sombra? Supón que ambas alturas permanecen constantes.",
    "known": [
      {
        "label": "Altura del poste",
        "tex": "H=5\\,\\mathrm{m}"
      },
      {
        "label": "Altura de la persona",
        "tex": "h=2\\,\\mathrm{m}"
      },
      {
        "label": "Distancia al poste",
        "tex": "d=6\\,\\mathrm{m}"
      },
      {
        "label": "Velocidad de acercamiento",
        "tex": "\\frac{\\mathrm{d}d}{\\mathrm{d}t}=-1.2\\,\\mathrm{m/s}"
      }
    ],
    "asked": "La razón de cambio \\(\\mathrm{d}s/\\mathrm{d}t\\), donde \\(s\\) es la longitud de la sombra desde los pies hasta su punta.",
    "prerequisites": [
      "Razón entre longitudes",
      "Triángulos semejantes",
      "Derivada respecto al tiempo"
    ],
    "method": "Observar la figura, relacionar los triángulos y derivar la relación antes de sustituir el instante.",
    "basicIntro": "Piensa en una linterna fija arriba del poste: el borde de la luz pasa por la cabeza y llega al suelo. La sombra empieza en los pies, no en el poste. Llamaremos \\(d\\) a la distancia del poste a los pies y \\(s\\) a lo que mide la sombra. Una razón de cambio dice cuánto aumenta o disminuye una medida por segundo.",
    "diagram": "shadow",
    "steps": [
      {
        "title": "Ubica las dos bases",
        "why": "La base correcta determina la proporción. Dibujar los dos tramos evita confundir la longitud de la sombra con su posición respecto al poste.",
        "explanation": "El triángulo grande va del poste a la punta de la sombra. En el suelo recorre dos tramos seguidos: \\(d\\) y \\(s\\). El pequeño va de los pies a esa misma punta. Ambos tienen un ángulo recto y comparten el ángulo de la luz: por eso tienen la misma forma.",
        "formula": "\\text{base grande}=d+s,\\qquad\\text{base pequeña}=s",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es la base del triángulo grande?",
          "formula": "",
          "options": [
            "\\(d+s\\)",
            "\\(d\\)",
            "\\(s-d\\)"
          ],
          "answer": "0",
          "hint": "Sigue el suelo desde el poste hasta la punta de la sombra.",
          "explain": "Incluye la distancia hasta la persona y toda su sombra."
        }
      },
      {
        "title": "Compara la misma proporción",
        "why": "Los triángulos comparten un ángulo de la luz y ambos tienen un ángulo recto; por eso sus lados correspondientes son proporcionales.",
        "explanation": "Triángulos semejantes significa misma forma, aunque de distinto tamaño. Si comparas altura entre base, esa razón coincide en los dos. Mantén el mismo orden arriba y abajo.",
        "formula": "\\frac{H}{d+s}=\\frac{h}{s}",
        "question": {
          "type": "choice",
          "prompt": "Sustituye solo las alturas constantes. ¿Qué relación conserva las parejas correctas?",
          "formula": "",
          "options": [
            "\\(\\frac{5}{d}=\\frac{2}{s}\\)",
            "\\(\\frac{5}{d+s}=\\frac{2}{s}\\)",
            "\\(\\frac{5}{s}=\\frac{2}{d+s}\\)"
          ],
          "answer": "1",
          "hint": "El poste acompaña a la base completa; la persona, a su sombra.",
          "explain": "La base del poste es \\(d+s\\). Cruzando productos se obtiene \\(5s=2(d+s)\\)."
        }
      },
      {
        "title": "Despeja la sombra",
        "why": "Despejar s conserva una relación válida durante todo el movimiento y deja visible cómo depende de d.",
        "explanation": "Al multiplicar en cruz aparece \\(5s=2d+2s\\). Restar \\(2s\\) de ambos lados reúne las sombras. Así podemos calcular la sombra para cualquier posición, no únicamente para una fotografía del movimiento.",
        "formula": "5s=2d+2s\\quad\\Longrightarrow\\quad 3s=2d\\quad\\Longrightarrow\\quad s=\\frac{2}{3}d",
        "question": {
          "type": "number",
          "prompt": "¿Qué número multiplica a d para obtener s?",
          "formula": "",
          "answer": "2/3",
          "hint": "Divide los dos lados de \\(3s=2d\\) entre 3.",
          "explain": "Por cada metro de distancia al poste, la sombra mide \\(2/3\\) de metro."
        }
      },
      {
        "title": "Revisa el tamaño actual",
        "why": "Comprobar una longitud y la proporción original permite detectar una inversión de lados antes de calcular velocidades.",
        "explanation": "Una revisión de la figura ayuda a detectar una proporción invertida. Ahora sí usamos \\(d=6\\). La sombra no tiene por qué medir lo mismo que la distancia al poste.",
        "formula": "s=\\frac{2}{3}(6)",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto mide la sombra en ese instante?",
          "formula": "",
          "answer": "4",
          "hint": "Multiplica 6 por \\(2/3\\).",
          "explain": "La sombra mide \\(4\\,\\mathrm{m}\\); la base grande mide \\(10\\,\\mathrm{m}\\). Las razones \\(5/10\\) y \\(2/4\\) coinciden.",
          "unit": "m"
        }
      },
      {
        "title": "Pasa de medidas a cambios",
        "why": "Las longitudes cambian con el tiempo. Derivar la relación convierte una ecuación de posiciones en una de velocidades.",
        "explanation": "Ahora la persona se mueve. La letra \\(t\\) representa el tiempo y ambas longitudes dependen de él. El factor \\(2/3\\) es constante: también multiplica sus velocidades. El signo negativo de la velocidad de la persona indica que \\(d\\) disminuye.",
        "formula": "\\frac{\\mathrm{d}s}{\\mathrm{d}t}=\\frac{2}{3}\\frac{\\mathrm{d}d}{\\mathrm{d}t}",
        "question": {
          "type": "choice",
          "prompt": "Si d disminuye, ¿qué signo debe tener la variación de s?",
          "formula": "",
          "options": [
            "Negativo: la sombra se acorta",
            "Positivo: la sombra crece",
            "Cero: la sombra no cambia"
          ],
          "answer": "0",
          "hint": "El factor \\(2/3\\) es positivo.",
          "explain": "Multiplicar una velocidad negativa por un factor positivo conserva el signo."
        }
      },
      {
        "title": "Calcula e interpreta",
        "why": "La pregunta se refiere al cambio de longitud de la sombra; el signo distingue si esa longitud aumenta o disminuye.",
        "explanation": "La razón pedida conserva unidades de metros por segundo. No confundas la sombra con la distancia del poste a su punta: esa otra distancia es \\(d+s\\) y tiene otra velocidad.",
        "formula": "\\frac{\\mathrm{d}s}{\\mathrm{d}t}=\\frac{2}{3}(-1.2)",
        "question": {
          "type": "number",
          "prompt": "Escribe la razón de cambio de la sombra, con signo.",
          "formula": "",
          "answer": "-0.8",
          "hint": "Dos tercios de 1.2 son 0.8; conserva el signo de acercamiento.",
          "explain": "\\(-0.8\\,\\mathrm{m/s}\\) significa que la sombra pierde 0.8 metros de longitud cada segundo.",
          "unit": "m/s"
        }
      }
    ],
    "resultTex": "\\boxed{\\frac{\\mathrm{d}s}{\\mathrm{d}t}=-0.8\\,\\mathrm{m/s}}",
    "interpretation": "La sombra se acorta a \\(0.8\\,\\mathrm{m/s}\\). La punta se acerca al poste a \\(2\\,\\mathrm{m/s}\\), porque también se mueve la persona: \\((d+s)^{\\prime}=-1.2-0.8\\). Son dos preguntas diferentes.",
    "check": {
      "text": "Un segundo después, la distancia baja de 6 a 4.8 metros. La relación geométrica da una sombra de 3.2 metros: perdió 0.8 metros. Esta comprobación es exacta mientras el modelo conserve sus supuestos.",
      "tex": "\\frac{2}{3}(4.8)-\\frac{2}{3}(6)=-0.8\\,\\mathrm{m}"
    },
    "commonMistakes": [
      "Usar d como base del triángulo grande y olvidar la sombra.",
      "Asignar signo positivo a la distancia cuando la persona se acerca.",
      "Confundir la velocidad de la punta con el cambio de longitud de la sombra.",
      "Sustituir \\(d=6\\) antes de derivar y tratarla como constante."
    ],
    "similar": {
      "type": "number",
      "prompt": "Otro poste mide \\(6\\,\\mathrm{m}\\), una persona mide \\(1.5\\,\\mathrm{m}\\) y se acerca a \\(2\\,\\mathrm{m/s}\\). ¿A qué ritmo cambia su sombra?",
      "formula": "\\frac{\\mathrm{d}s}{\\mathrm{d}t}=\\frac{h}{H-h}\\frac{\\mathrm{d}d}{\\mathrm{d}t}",
      "answer": "-2/3",
      "hint": "Usa \\(s=h d/(H-h)\\) y deriva respecto al tiempo.",
      "explain": "El factor es \\(1.5/(6-1.5)=1/3\\). Por tanto, \\(s^{\\prime}=(1/3)(-2)=-2/3\\,\\mathrm{m/s}\\).",
      "unit": "m/s"
    },
    "observation": {
      "prompt": "Mueve a la persona hacia el poste. ¿Qué pasa con la sombra?",
      "options": [
        "Se hace más corta",
        "Se hace más larga",
        "Conserva siempre su longitud"
      ],
      "answer": "0",
      "explain": "Con las alturas fijas, acercarse reduce los dos triángulos en la misma proporción. La sombra se acorta."
    }
  },
  {
    "id": "cementcone",
    "title": "Un cono que crece cada vez más despacio",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "cone",
    "topic": "Razones de cambio",
    "seriesId": "derivada-aplicaciones",
    "number": 2,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.19 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 4,
      "permission": "no reproduction claimed"
    },
    "prompt": "Una pila de cemento seco crece con forma de cono y recibe \\(2\\,\\mathrm{m^3/min}\\). Su radio siempre equivale a la mitad de su altura. ¿Qué tan rápido sube la altura cuando alcanza \\(2\\,\\mathrm{m}\\)? Supón que no se pierde material y que la forma se mantiene.",
    "known": [
      {
        "label": "Entrada de volumen",
        "tex": "\\frac{\\mathrm{d}V}{\\mathrm{d}t}=2\\,\\mathrm{m^3/min}"
      },
      {
        "label": "Proporción de la pila",
        "tex": "r=\\frac{h}{2}"
      },
      {
        "label": "Altura del instante",
        "tex": "h=2\\,\\mathrm{m}"
      }
    ],
    "asked": "La velocidad vertical \\(\\mathrm{d}h/\\mathrm{d}t\\), en metros por minuto.",
    "prerequisites": [
      "Volumen de un cono",
      "Sustitución algebraica",
      "Regla de la cadena"
    ],
    "method": "Expresar el volumen con una sola variable y derivar antes de usar la altura del instante.",
    "basicIntro": "Volumen es el espacio que ocupa el cemento. Caudal es el volumen que llega cada minuto. Aquí entran dos metros cúbicos por minuto, pero eso no significa que la altura suba dos metros: parte del material ensancha la pila. El radio va del centro de la base a su borde; no es el diámetro.",
    "diagram": "cone",
    "steps": [
      {
        "title": "Lee la proporción",
        "why": "La fórmula del volumen usa el radio. La condición de la forma permite obtenerlo sin confundirlo con el diámetro.",
        "explanation": "El volumen del cono usa radio y altura. La condición de la forma nos permite obtener uno a partir de la otra: el radio mide la mitad de la altura, en todo momento.",
        "formula": "r=\\frac{h}{2}",
        "question": {
          "type": "number",
          "prompt": "Cuando \\(h=2\\), ¿cuánto mide el radio?",
          "formula": "",
          "answer": "1",
          "hint": "La mitad de dos es uno.",
          "explain": "\\(r=1\\,\\mathrm{m}\\). El diámetro sí mide \\(2\\,\\mathrm{m}\\).",
          "unit": "m"
        }
      },
      {
        "title": "Usa una sola variable",
        "why": "Radio y altura están ligados. Sustituir su relación elimina una variable dependiente y simplifica la derivada.",
        "explanation": "La pila no puede variar radio y altura libremente: están ligados. Sustituye \\(r=h/2\\) antes de derivar. Al elevar una fracción al cuadrado, también se eleva el denominador.",
        "formula": "V=\\frac{\\pi r^2h}{3}=\\frac{\\pi}{3}\\left(\\frac{h}{2}\\right)^2h",
        "question": {
          "type": "choice",
          "prompt": "¿Qué expresión queda para el volumen?",
          "formula": "",
          "options": [
            "\\(V=\\frac{\\pi h^3}{6}\\)",
            "\\(V=\\frac{\\pi h^2}{12}\\)",
            "\\(V=\\frac{\\pi h^3}{12}\\)"
          ],
          "answer": "2",
          "hint": "\\((h/2)^2=h^2/4\\). Luego multiplica por h y divide entre 3.",
          "explain": "La constante es \\(\\pi/12\\) y la potencia de la altura es 3."
        }
      },
      {
        "title": "Deriva una altura que cambia",
        "why": "La altura depende del tiempo. La regla de la cadena conecta el cambio de volumen con la velocidad vertical.",
        "explanation": "La altura cambia con el tiempo. Derivar su cubo no da solamente tres alturas al cuadrado: también hay que multiplicar por la velocidad de la altura. Es la regla de la cadena.",
        "formula": "\\frac{\\mathrm{d}V}{\\mathrm{d}t}=\\frac{\\pi h^2}{4}\\frac{\\mathrm{d}h}{\\mathrm{d}t}",
        "question": {
          "type": "choice",
          "prompt": "Si h aumenta al doble, ¿cómo cambia el factor \\(\\pi h^2/4\\)?",
          "formula": "",
          "options": [
            "Se duplica",
            "Se multiplica por cuatro",
            "No cambia"
          ],
          "answer": "1",
          "hint": "El factor depende del cuadrado de la altura.",
          "explain": "Una pila más alta necesita cuatro veces más volumen para conseguir la misma pequeña subida."
        }
      },
      {
        "title": "Sustituye el instante",
        "why": "La altura del instante se sustituye después de derivar: antes de ese momento debe seguir representando una cantidad variable.",
        "explanation": "Antes de derivar, \\(h\\) representa una cantidad que se mueve; después evaluamos una fotografía del proceso. Con \\(h=2\\), el factor que acompaña a la velocidad queda particularmente sencillo.",
        "formula": "2=\\frac{\\pi(2)^2}{4}\\frac{\\mathrm{d}h}{\\mathrm{d}t}",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale el coeficiente que multiplica a \\(\\mathrm{d}h/\\mathrm{d}t\\)? Escribe pi para \\(\\pi\\).",
          "formula": "",
          "answer": "pi",
          "hint": "Calcula \\(2^2/4\\) antes de multiplicar por \\(\\pi\\).",
          "explain": "El coeficiente es \\(\\pi\\,\\mathrm{m^2}\\). Al multiplicarlo por metros por minuto obtenemos metros cúbicos por minuto.",
          "unit": "m²"
        }
      },
      {
        "title": "Despeja la velocidad",
        "why": "Dividir el caudal entre la sensibilidad del volumen respecto a la altura aísla la velocidad vertical solicitada.",
        "explanation": "Divide el caudal entre el coeficiente anterior. La respuesta es positiva porque el cemento entra y la altura crece. Puedes conservar la fracción con \\(\\pi\\) para evitar redondeos innecesarios.",
        "formula": "\\frac{\\mathrm{d}h}{\\mathrm{d}t}=\\frac{2}{\\pi}",
        "question": {
          "type": "number",
          "prompt": "Escribe la velocidad exacta de la altura. Usa pi.",
          "formula": "",
          "answer": "2/pi",
          "hint": "Divide ambos lados de \\(2=\\pi h^{\\prime}\\) entre \\(\\pi\\).",
          "explain": "\\(2/\\pi\\approx0.63662\\,\\mathrm{m/min}\\). No es \\(2\\,\\mathrm{m/min}\\): el caudal mide volumen.",
          "unit": "m/min"
        }
      },
      {
        "title": "Piensa más allá del número",
        "why": "Interpretar la fórmula general explica por qué una entrada constante de material puede producir una subida cada vez más lenta.",
        "explanation": "Si conservamos el caudal, la fórmula general es \\(h^{\\prime}=8/(\\pi h^2)\\), válida para \\(h>0\\). A mayor altura, también hay una base mayor que alimentar. El mismo volumen produce una subida más pequeña.",
        "formula": "\\frac{\\mathrm{d}h}{\\mathrm{d}t}=\\frac{8}{\\pi h^2},\\qquad h>0",
        "question": {
          "type": "choice",
          "prompt": "Al pasar de \\(h=2\\) a \\(h=4\\), manteniendo el mismo caudal, la velocidad vertical…",
          "formula": "",
          "options": [
            "Se multiplica por cuatro",
            "Se divide entre cuatro",
            "Permanece igual"
          ],
          "answer": "1",
          "hint": "La altura aparece al cuadrado en el denominador.",
          "explain": "Al duplicar la altura, la rapidez de subida se reduce a la cuarta parte."
        }
      }
    ],
    "resultTex": "\\boxed{\\frac{\\mathrm{d}h}{\\mathrm{d}t}=\\frac{2}{\\pi}\\,\\mathrm{m/min}\\approx0.63662\\,\\mathrm{m/min}}",
    "interpretation": "La cima sube aproximadamente \\(0.637\\,\\mathrm{m}\\) por minuto en ese instante. No es una velocidad constante: disminuye conforme la pila se ensancha. El modelo requiere \\(h>0\\); no asignamos una velocidad finita a un cono de altura cero con caudal positivo.",
    "check": {
      "text": "Reconstruimos el caudal con la velocidad obtenida. El resultado debe recuperar exactamente los dos metros cúbicos por minuto que entran.",
      "tex": "\\left.\\frac{\\mathrm{d}V}{\\mathrm{d}h}\\right|_{h=2}\\frac{\\mathrm{d}h}{\\mathrm{d}t}=\\pi\\frac{2}{\\pi}=2\\,\\mathrm{m^3/min}"
    },
    "commonMistakes": [
      "Usar el diámetro en la fórmula del volumen en lugar del radio.",
      "Elevar h/2 al cuadrado y olvidar que el 2 también se eleva.",
      "Tratar 2 \\(\\mathrm{m^3/min}\\) como si fueran 2 \\(\\mathrm{m/min}\\).",
      "Sustituir \\(h=2\\) en el volumen antes de derivarlo y obtener una derivada cero."
    ],
    "similar": {
      "type": "number",
      "prompt": "Con el mismo caudal y la misma proporción, ¿qué vale \\(h^{\\prime}\\) cuando \\(h=4\\,\\mathrm{m}\\)?",
      "formula": "\\frac{\\mathrm{d}h}{\\mathrm{d}t}=\\frac{8}{\\pi h^2}",
      "answer": "1/(2*pi)",
      "hint": "Sustituye \\(h=4\\) en \\(8/(\\pi h^2)\\).",
      "explain": "\\(8/(16\\pi)=1/(2\\pi)\\,\\mathrm{m/min}\\), la cuarta parte de la velocidad a dos metros.",
      "unit": "m/min"
    },
    "observation": {
      "prompt": "Mantén fijo el caudal y aumenta la altura de la pila. ¿Cómo cambia su rapidez de subida?",
      "options": [
        "Se vuelve menor",
        "Se vuelve mayor",
        "Permanece constante"
      ],
      "answer": "0",
      "explain": "El mismo volumen debe repartirse sobre una sección mayor. La velocidad vertical disminuye como \\(1/h^2\\)."
    }
  },
  {
    "id": "kiteflight",
    "title": "Un papalote y el hilo que se desenrolla",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "shadow",
    "topic": "Razones de cambio",
    "seriesId": "derivada-aplicaciones",
    "number": 3,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.18 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 4,
      "permission": "no reproduction claimed"
    },
    "prompt": "Un papalote se mantiene a \\(30\\,\\mathrm{m}\\) sobre la mano de quien lo sostiene. El hilo está tenso y recto. Se desenrolla a \\(0.8\\,\\mathrm{m/s}\\). Cuando hay \\(50\\,\\mathrm{m}\\) de hilo, ¿a qué velocidad aumenta la distancia horizontal entre la mano y el papalote? Ignora la curvatura del hilo y conserva fija la altura.",
    "known": [
      {
        "label": "Diferencia de altura",
        "tex": "a=30\\,\\mathrm{m}"
      },
      {
        "label": "Hilo en el instante",
        "tex": "L=50\\,\\mathrm{m}"
      },
      {
        "label": "Ritmo de desenrollado",
        "tex": "L^{\\prime}=0.8\\,\\mathrm{m/s}"
      }
    ],
    "asked": "La velocidad horizontal \\(x^{\\prime}\\), con \\(x\\) medido desde la vertical de la mano.",
    "prerequisites": [
      "Teorema de Pitágoras",
      "Derivación respecto al tiempo",
      "Regla de la cadena"
    ],
    "method": "Construir el triángulo rectángulo, hallar el cateto horizontal y derivar la relación de Pitágoras.",
    "basicIntro": "El hilo es la diagonal de un triángulo rectángulo. Un lado va hacia arriba y el otro recorre el suelo. No son la misma distancia: por eso desenrollar 0.8 metros de hilo no significa avanzar horizontalmente 0.8 metros. Llamaremos \\(L\\) a la longitud del hilo y \\(x\\) a la separación horizontal.",
    "diagram": null,
    "steps": [
      {
        "title": "Elige la hipotenusa",
        "why": "Pitágoras relaciona las tres longitudes de un triángulo rectángulo. Identificar la hipotenusa evita intercambiar los lados.",
        "explanation": "La hipotenusa es el lado opuesto al ángulo recto y también el más largo: aquí es el hilo. La altura y la distancia horizontal son los catetos. Pitágoras relaciona sus cuadrados.",
        "formula": "L^2=x^2+30^2",
        "question": {
          "type": "choice",
          "prompt": "¿Qué relación representa la figura?",
          "formula": "",
          "options": [
            "\\(x^2=L^2+30^2\\)",
            "\\(L^2=x^2+30^2\\)",
            "\\(L=x+30\\)"
          ],
          "answer": "1",
          "hint": "El lado más largo queda solo a un lado de la igualdad de cuadrados.",
          "explain": "El hilo mide 50 y la altura 30: tiene sentido que L sea la hipotenusa."
        }
      },
      {
        "title": "Encuentra la distancia horizontal",
        "why": "La ecuación derivada contiene la separación horizontal. Debemos conocer su valor en el mismo instante que la longitud del hilo.",
        "explanation": "Primero resta el cuadrado de la altura al cuadrado del hilo. Después toma la raíz positiva: una distancia no es negativa. Todavía estamos calculando una longitud, no una velocidad.",
        "formula": "x=\\sqrt{50^2-30^2}",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale x?",
          "formula": "",
          "answer": "40",
          "hint": "2500−900=1600. Busca su raíz cuadrada.",
          "explain": "La distancia horizontal es \\(40\\,\\mathrm{m}\\). Los lados 30, 40 y 50 forman un triángulo rectángulo.",
          "unit": "m"
        }
      },
      {
        "title": "Conserva la altura fija",
        "why": "Una altura constante no aporta cambio temporal. Las longitudes que sí varían conservan sus respectivas velocidades al derivar.",
        "explanation": "La altura no cambia con el tiempo: su cuadrado es constante. En cambio, \\(L\\) y \\(x\\) sí cambian, así que aparece la velocidad de cada una al derivar sus cuadrados.",
        "formula": "2L L^{\\prime}=2x x^{\\prime}",
        "question": {
          "type": "choice",
          "prompt": "¿Cuánto vale la derivada de \\(30^2\\) respecto al tiempo?",
          "formula": "",
          "options": [
            "0, porque la altura es constante",
            "30, porque derivamos una altura",
            "900, porque elevamos 30 al cuadrado"
          ],
          "answer": "0",
          "hint": "Derivar mide cambio; una cantidad fija no cambia.",
          "explain": "La derivada de una constante es cero, aunque esa constante sea grande."
        }
      },
      {
        "title": "Despeja antes de sustituir",
        "why": "Despejar la velocidad antes de sustituir reduce errores y muestra qué razón geométrica amplifica el ritmo del hilo.",
        "explanation": "Cancela el factor 2 de ambos lados y divide entre \\(x\\). Esta división es válida aquí porque la separación horizontal es 40, distinta de cero.",
        "formula": "x^{\\prime}=\\frac{L}{x}L^{\\prime},\\qquad x>0",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale el factor L/x en ese instante?",
          "formula": "",
          "answer": "5/4",
          "hint": "Forma 50/40 y simplifica.",
          "explain": "El factor es \\(1.25\\), mayor que uno. La distancia horizontal cambia más rápido que la longitud del hilo en esta posición."
        }
      },
      {
        "title": "Calcula la velocidad horizontal",
        "why": "Evaluamos todas las longitudes y velocidades en el mismo instante para que la ecuación siga describiendo una sola configuración.",
        "explanation": "El cociente de dos longitudes no tiene unidades. Al multiplicarlo por metros por segundo seguimos obteniendo metros por segundo. El signo es positivo porque el hilo se alarga y el papalote se aleja.",
        "formula": "x^{\\prime}=\\frac{50}{40}(0.8)",
        "question": {
          "type": "number",
          "prompt": "¿A qué velocidad aumenta la separación horizontal?",
          "formula": "",
          "answer": "1",
          "hint": "Multiplica 1.25 por 0.8.",
          "explain": "\\(x^{\\prime}=1\\,\\mathrm{m/s}\\). Es la rapidez horizontal del papalote respecto a la mano.",
          "unit": "m/s"
        }
      },
      {
        "title": "Comprueba en la ecuación original",
        "why": "Volver a la ecuación derivada comprueba simultáneamente las magnitudes, las unidades y el cálculo del resultado.",
        "explanation": "Una manera breve de revisar el resultado es volver a la ecuación derivada, ya sin el factor 2. El producto del lado horizontal por su velocidad debe igualar el del hilo por la suya.",
        "formula": "x x^{\\prime}=L L^{\\prime}",
        "question": {
          "type": "number",
          "prompt": "Calcula \\(LL^{\\prime}\\) para comparar ambos lados.",
          "formula": "",
          "answer": "40",
          "hint": "Multiplica 50 por 0.8.",
          "explain": "Ambos lados valen \\(40\\,\\mathrm{m^2/s}\\): \\(40(1)=50(0.8)\\).",
          "unit": "m²/s"
        }
      }
    ],
    "resultTex": "\\boxed{x^{\\prime}=1\\,\\mathrm{m/s}}",
    "interpretation": "El papalote se aleja horizontalmente a un metro por segundo. La conclusión depende de que la altura sea constante y el hilo esté recto: con una altura variable habría otro término en la derivada.",
    "check": {
      "text": "El resultado satisface la relación derivada de Pitágoras; una diferencia central del modelo \\(x(t)=\\sqrt{(50+0.8t)^2-900}\\) también converge a 1 \\(\\mathrm{m/s}\\).",
      "tex": "40(1)=50(0.8)=40\\,\\mathrm{m^2/s}"
    },
    "commonMistakes": [
      "Sumar las longitudes de los catetos como si fueran el hilo.",
      "Suponer que la velocidad del hilo es igual a la horizontal.",
      "Derivar \\(L^2\\) como 2L y olvidar \\(L^{\\prime}\\).",
      "Usar altura medida desde el suelo en vez de la diferencia de altura respecto a la mano."
    ],
    "similar": {
      "type": "number",
      "prompt": "Otro papalote está \\(12\\,\\mathrm{m}\\) sobre la mano. Hay \\(20\\,\\mathrm{m}\\) de hilo y se desenrolla a \\(1.2\\,\\mathrm{m/s}\\). ¿Cuál es su velocidad horizontal?",
      "formula": "L^2=x^2+a^2",
      "answer": "1.5",
      "hint": "Primero calcula \\(x=\\sqrt{20^2-12^2}\\), después usa \\(x^{\\prime}=LL^{\\prime}/x\\).",
      "explain": "\\(x=16\\,\\mathrm{m}\\) y \\(x^{\\prime}=20(1.2)/16=1.5\\,\\mathrm{m/s}\\).",
      "unit": "m/s"
    }
  },
  {
    "id": "squarediagonal",
    "title": "La diagonal crece: ¿y el área?",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "shadow",
    "topic": "Razones de cambio",
    "seriesId": "derivada-aplicaciones",
    "number": 4,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.21 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 4,
      "permission": "no reproduction claimed"
    },
    "prompt": "Una lámina conserva la forma de un cuadrado mientras su diagonal aumenta a \\(0.25\\,\\mathrm{cm/min}\\). ¿A qué ritmo crece su área cuando la diagonal mide \\(8\\,\\mathrm{cm}\\)?",
    "known": [
      {
        "label": "Diagonal del instante",
        "tex": "d=8\\,\\mathrm{cm}"
      },
      {
        "label": "Velocidad de la diagonal",
        "tex": "d^{\\prime}=0.25\\,\\mathrm{cm/min}"
      }
    ],
    "asked": "La razón \\(A^{\\prime}\\), en centímetros cuadrados por minuto.",
    "prerequisites": [
      "Teorema de Pitágoras",
      "Área de un cuadrado",
      "Regla de la cadena"
    ],
    "method": "Escribir el área en función de la diagonal y derivar esa expresión.",
    "basicIntro": "Área es la cantidad de superficie que cubre la lámina. Una diagonal une dos esquinas opuestas. No mide lo mismo que un lado. Si llamamos \\(a\\) al lado, la diagonal corta al cuadrado en dos triángulos rectángulos iguales.",
    "diagram": null,
    "steps": [
      {
        "title": "Relaciona lado y diagonal",
        "why": "La diagonal no es un lado. Pitágoras conecta ambos y permite expresar el área con el dato que realmente conocemos.",
        "explanation": "Cada triángulo tiene dos catetos de longitud \\(a\\) y una hipotenusa \\(d\\). Pitágoras permite encontrar el área sin despejar primero el lado con una raíz.",
        "formula": "d^2=a^2+a^2=2a^2",
        "question": {
          "type": "choice",
          "prompt": "¿Qué expresión equivale a \\(a^2\\)?",
          "formula": "",
          "options": [
            "\\(d^2\\)",
            "\\(2d^2\\)",
            "\\(d^2/2\\)"
          ],
          "answer": "2",
          "hint": "Divide \\(d^2=2a^2\\) entre dos.",
          "explain": "El área del cuadrado es la mitad del cuadrado de su diagonal."
        }
      },
      {
        "title": "Construye la función de área",
        "why": "Usar la diagonal como única variable aprovecha directamente su velocidad y evita calcular una velocidad adicional del lado.",
        "explanation": "El dato de velocidad se refiere a la diagonal. Si escribimos el área directamente con ella, no tendremos que calcular por separado la velocidad del lado.",
        "formula": "A=a^2=\\frac{d^2}{2}",
        "question": {
          "type": "number",
          "prompt": "¿Qué factor multiplica a \\(d^2\\) para obtener A?",
          "formula": "",
          "answer": "1/2",
          "hint": "La expresión es \\(d^2\\) dividido entre 2.",
          "explain": "El factor constante es \\(1/2\\); no depende del tiempo."
        }
      },
      {
        "title": "Revisa el área actual",
        "why": "Una medida y su velocidad tienen unidades distintas. Separarlas ayuda a responder la pregunta correcta.",
        "explanation": "Sustituir la diagonal nos da una superficie. La pregunta pide cuánto cambia esa superficie por minuto, así que todavía falta derivar.",
        "formula": "A=\\frac{8^2}{2}",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es el área de la lámina en ese instante?",
          "formula": "",
          "answer": "32",
          "hint": "Eleva 8 al cuadrado y divide entre dos.",
          "explain": "El área actual es \\(32\\,\\mathrm{cm^2}\\). Es una medida, todavía no una razón de cambio.",
          "unit": "cm²"
        }
      },
      {
        "title": "Deriva sin congelar la diagonal",
        "why": "Derivar respecto al tiempo transforma la relación geométrica en una relación entre la velocidad del área y la de la diagonal.",
        "explanation": "La diagonal es una función del tiempo. Al derivar \\(d^2/2\\), el 2 de la potencia cancela el 2 del denominador y queda la velocidad de la diagonal como otro factor.",
        "formula": "\\frac{\\mathrm{d}A}{\\mathrm{d}t}=d\\frac{\\mathrm{d}d}{\\mathrm{d}t}",
        "question": {
          "type": "choice",
          "prompt": "¿Qué operación falta para obtener \\(A^{\\prime}\\)?",
          "formula": "",
          "options": [
            "Sumar d y \\(d^{\\prime}\\)",
            "Multiplicar d por \\(d^{\\prime}\\)",
            "Elevar \\(d^{\\prime}\\) al cuadrado"
          ],
          "answer": "1",
          "hint": "La regla de la cadena da \\((1/2)\\,2d\\,d^{\\prime}\\).",
          "explain": "La rapidez de aumento del área es diagonal por rapidez de aumento de la diagonal."
        }
      },
      {
        "title": "Calcula el cambio de superficie",
        "why": "La fórmula derivada usa la diagonal actual y su ritmo de cambio; su producto tiene las unidades de superficie por tiempo.",
        "explanation": "Usamos la diagonal y su velocidad en el mismo instante. Las unidades también se multiplican: centímetros por centímetros por minuto.",
        "formula": "A^{\\prime}=8(0.25)",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale \\(A^{\\prime}\\)?",
          "formula": "",
          "answer": "2",
          "hint": "Un cuarto de ocho es dos.",
          "explain": "El área crece a \\(2\\,\\mathrm{cm^2/min}\\).",
          "unit": "cm²/min"
        }
      },
      {
        "title": "Distingue instante e intervalo",
        "why": "Una derivada describe un instante. Examinar la función temporal impide interpretarla como un incremento exacto durante cualquier intervalo.",
        "explanation": "La derivada describe el ritmo justo en este instante. Si la diagonal sigue creciendo a velocidad constante, al final de un minuto será mayor y el ritmo del área también. Por eso el incremento exacto de un minuto es un poco mayor que dos.",
        "formula": "A(t)=\\frac{(8+0.25t)^2}{2}",
        "question": {
          "type": "choice",
          "prompt": "Con la velocidad de diagonal constante, ¿cómo cambia \\(A^{\\prime}\\) al crecer d?",
          "formula": "",
          "options": [
            "Aumenta",
            "Disminuye",
            "Siempre vale 2"
          ],
          "answer": "0",
          "hint": "Mira \\(A^{\\prime}=0.25d\\).",
          "explain": "El área crece cada vez más rápido, aunque la diagonal crezca a velocidad constante."
        }
      }
    ],
    "resultTex": "\\boxed{A^{\\prime}=2\\,\\mathrm{cm^2/min}}",
    "interpretation": "En ese instante la superficie gana dos centímetros cuadrados por minuto. La razón aumenta después: con una diagonal mayor, el mismo pequeño alargamiento produce más área.",
    "check": {
      "text": "Al expandir el modelo temporal, el coeficiente de t es 2. El término cuadrático explica por qué un cambio de tiempo finito no coincide exactamente con su aproximación lineal.",
      "tex": "A(t)=32+2t+0.03125t^2\\quad\\Longrightarrow\\quad A^{\\prime}(0)=2"
    },
    "commonMistakes": [
      "Tratar diagonal y lado como si fueran la misma longitud.",
      "Confundir área actual, en \\(\\mathrm{cm^2}\\), con velocidad de área, en \\(\\mathrm{cm^2/min}\\).",
      "Olvidar el factor \\(d^{\\prime}\\) al derivar.",
      "Interpretar una velocidad instantánea como incremento exacto para un intervalo grande."
    ],
    "similar": {
      "type": "number",
      "prompt": "La diagonal de otro cuadrado mide \\(10\\,\\mathrm{cm}\\) y crece a \\(0.6\\,\\mathrm{cm/min}\\). ¿Cuánto vale \\(A^{\\prime}\\)?",
      "formula": "A=\\frac{d^2}{2}",
      "answer": "6",
      "hint": "Usa \\(A^{\\prime}=d d^{\\prime}\\).",
      "explain": "\\(A^{\\prime}=10(0.6)=6\\,\\mathrm{cm^2/min}\\).",
      "unit": "cm²/min"
    }
  },
  {
    "id": "gardenfence",
    "title": "El jardín con la mejor área",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "optimization",
    "topic": "Optimización",
    "seriesId": "derivada-aplicaciones",
    "number": 5,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.29 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 6,
      "permission": "no reproduction claimed"
    },
    "prompt": "Se dispone de \\(24\\,\\mathrm{m}\\) de cerca para rodear por completo un jardín rectangular. No se deja entrada ni se aprovecha un muro. ¿Qué dimensiones permiten encerrar la mayor área?",
    "known": [
      {
        "label": "Longitud total de cerca",
        "tex": "P=24\\,\\mathrm{m}"
      },
      {
        "label": "Lados positivos",
        "tex": "x>0,\\quad y>0"
      }
    ],
    "asked": "Las dos dimensiones del jardín y el área máxima.",
    "prerequisites": [
      "Perímetro y área de un rectángulo",
      "Derivada de un polinomio",
      "Criterio de máximo"
    ],
    "method": "Usar el perímetro como restricción, escribir el área con un solo lado y comprobar el máximo.",
    "basicIntro": "Perímetro es la longitud del contorno; área es la superficie de adentro. Con la misma cerca puedes hacer un rectángulo largo y angosto o uno más equilibrado. Buscamos la forma que deja más espacio para plantar, sin cambiar los 24 metros del borde.",
    "diagram": "optimization",
    "steps": [
      {
        "title": "Cuenta los cuatro lados",
        "why": "La cerca fija el perímetro. Esa restricción permite calcular un lado a partir del otro sin usar material adicional.",
        "explanation": "Un rectángulo tiene dos lados de longitud \\(x\\) y otros dos de longitud \\(y\\). Divide la ecuación del perímetro entre dos y despeja el lado restante.",
        "formula": "2x+2y=24\\quad\\Longrightarrow\\quad y=12-x",
        "question": {
          "type": "expr",
          "prompt": "Escribe y en función de x.",
          "formula": "",
          "answer": "12-x",
          "hint": "Después de dividir entre dos queda \\(x+y=12\\).",
          "explain": "El segundo lado disminuye cuando aumenta el primero.",
          "variable": "x"
        }
      },
      {
        "title": "Construye lo que quieres maximizar",
        "why": "La cantidad que buscamos mejorar es el área. Escribirla con una sola variable prepara una optimización dentro de un dominio físico.",
        "explanation": "El área se obtiene multiplicando los lados. Sustituye el lado que despejamos. El dominio \\(0<x<12\\) conserva ambos lados positivos.",
        "formula": "A(x)=x(12-x),\\qquad 0<x<12",
        "question": {
          "type": "expr",
          "prompt": "Escribe A(x), desarrollada o factorizada.",
          "formula": "",
          "answer": "12*x-x^2",
          "hint": "Multiplica x por 12−x.",
          "explain": "Tanto \\(x(12-x)\\) como \\(12x-x^2\\) representan la misma área.",
          "variable": "x"
        }
      },
      {
        "title": "Busca dónde deja de crecer",
        "why": "La derivada del área indica si variar el lado mejora o empeora la superficie. Sus ceros interiores son candidatos a extremos.",
        "explanation": "La derivada dice si un pequeño cambio del lado aumenta o reduce el área. Un máximo interior puede aparecer donde esa variación se hace cero. Derivamos primero; aún falta comprobar qué tipo de punto es.",
        "formula": "A^{\\prime}(x)=12-2x",
        "question": {
          "type": "expr",
          "prompt": "Deriva la función de área.",
          "formula": "",
          "answer": "12-2*x",
          "hint": "La derivada de 12x es 12 y la de \\(-x^2\\) es −2x.",
          "explain": "La pendiente del área cae linealmente a medida que aumenta x.",
          "variable": "x"
        }
      },
      {
        "title": "Encuentra el candidato",
        "why": "Resolver la ecuación localiza un candidato, pero aún falta verificar que pertenece al dominio y que es un máximo.",
        "explanation": "En el punto de equilibrio, aumentar un poquito un lado y reducir el otro ya no mejora el área a primer orden. Resuelve la ecuación sin cambiar el perímetro.",
        "formula": "12-2x=0",
        "question": {
          "type": "number",
          "prompt": "¿Qué valor de x resuelve la ecuación?",
          "formula": "",
          "answer": "6",
          "hint": "Pasa 2x al otro lado y divide entre dos.",
          "explain": "\\(x=6\\,\\mathrm{m}\\) está dentro del dominio permitido.",
          "unit": "m"
        }
      },
      {
        "title": "Comprueba que es un máximo",
        "why": "Un cambio de pendiente de positivo a negativo confirma una cumbre; los extremos del dominio ayudan a verificar que sea global.",
        "explanation": "Antes de 6, la derivada es positiva: el área crece. Después de 6 es negativa: el área disminuye. Además, \\(A^{\\prime\\prime}=-2<0\\). La gráfica se arquea hacia abajo; al acercarnos a los extremos, el área se acerca a cero.",
        "formula": "A^{\\prime}(x)>0\\ (0<x<6),\\qquad A^{\\prime}(x)<0\\ (6<x<12)",
        "question": {
          "type": "choice",
          "prompt": "¿Qué cambio de signo confirma el máximo?",
          "formula": "",
          "options": [
            "De negativo a positivo",
            "De positivo a negativo",
            "La derivada es positiva a ambos lados"
          ],
          "answer": "1",
          "hint": "Una cumbre se alcanza al pasar de subir a bajar.",
          "explain": "La función aumenta hasta \\(x=6\\) y disminuye después: es el máximo global del dominio."
        }
      },
      {
        "title": "Recupera el otro lado y el área",
        "why": "La pregunta solicita dimensiones y área. Regresar al perímetro verifica que la forma propuesta realmente se puede construir.",
        "explanation": "La pregunta pide dimensiones y superficie. Vuelve a la restricción para hallar \\(y\\), y después multiplica. Revisar el perímetro evita entregar medidas que no puedan construirse con la cerca disponible.",
        "formula": "y=12-6=6,\\qquad A_{\\max}=6\\cdot6",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es el área máxima?",
          "formula": "",
          "answer": "36",
          "hint": "Los dos lados miden seis metros.",
          "explain": "El jardín óptimo mide \\(6\\times6\\,\\mathrm{m}\\), usa \\(24\\,\\mathrm{m}\\) de cerca y encierra \\(36\\,\\mathrm{m^2}\\).",
          "unit": "m²"
        }
      }
    ],
    "resultTex": "\\boxed{x=y=6\\,\\mathrm{m},\\qquad A_{\\max}=36\\,\\mathrm{m^2}}",
    "interpretation": "Entre los rectángulos con este perímetro, el cuadrado encierra más superficie. Esta conclusión corresponde a cercar los cuatro lados; aprovechar un muro produciría otra restricción.",
    "check": {
      "text": "Una comprobación sin derivadas reescribe el área como 36 menos un cuadrado. El término que se resta nunca es negativo, así que ninguna dimensión permitida supera 36.",
      "tex": "A(x)=36-(x-6)^2\\le36,\\qquad 2(6)+2(6)=24"
    },
    "commonMistakes": [
      "Usar \\(x+y=24\\) y contar solamente dos lados.",
      "Optimizar el perímetro cuando lo que se pide es el área.",
      "Aceptar una raíz sin verificar que los lados sean positivos.",
      "Afirmar que una derivada cero siempre es un máximo sin comprobar su comportamiento."
    ],
    "similar": {
      "type": "number",
      "prompt": "Ahora hay \\(40\\,\\mathrm{m}\\) de cerca para los cuatro lados. ¿Cuál es el área rectangular máxima?",
      "formula": "2x+2y=40",
      "answer": "100",
      "hint": "La suma de dos lados contiguos es 20. El máximo ocurre cuando ambos miden lo mismo.",
      "explain": "Los lados óptimos miden \\(10\\,\\mathrm{m}\\) y el área máxima es \\(100\\,\\mathrm{m^2}\\).",
      "unit": "m²"
    },
    "observation": {
      "prompt": "Mueve el ancho manteniendo 24 metros de perímetro. ¿En qué forma aparece la mayor área?",
      "options": [
        "En un cuadrado",
        "En un rectángulo casi sin ancho",
        "Todas tienen la misma área"
      ],
      "answer": "0",
      "explain": "Mantener el perímetro no mantiene el área. El máximo se alcanza con los lados iguales: 6 y 6 metros."
    }
  },
  {
    "id": "pageframe",
    "title": "Una página que aprovecha el papel",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "optimization",
    "topic": "Optimización",
    "seriesId": "derivada-aplicaciones",
    "number": 6,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.32 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 6,
      "permission": "no reproduction claimed"
    },
    "prompt": "Un cartel debe contener un bloque rectangular de texto de \\(48\\,\\mathrm{cm^2}\\). Se dejan márgenes laterales de \\(1\\,\\mathrm{cm}\\) a cada lado y márgenes superior e inferior de \\(2\\,\\mathrm{cm}\\) cada uno. ¿Qué dimensiones totales de página usan menos papel?",
    "known": [
      {
        "label": "Área de texto",
        "tex": "xy=48\\,\\mathrm{cm^2}"
      },
      {
        "label": "Margen izquierdo y derecho",
        "tex": "1\\,\\mathrm{cm}\\text{ cada uno}"
      },
      {
        "label": "Margen superior e inferior",
        "tex": "2\\,\\mathrm{cm}\\text{ cada uno}"
      }
    ],
    "asked": "El ancho y el alto totales de la página, incluido todo el margen.",
    "prerequisites": [
      "Área de un rectángulo",
      "Derivada de una potencia negativa",
      "Criterio de mínimo"
    ],
    "method": "Separar dimensiones de texto y papel, minimizar el área total y recuperar las dimensiones solicitadas.",
    "basicIntro": "Imagina que el texto es una etiqueta pegada en una hoja. La etiqueta debe conservar su área, pero puede hacerse más ancha y menos alta. La hoja incluye también el borde vacío. Llamaremos \\(x\\) al ancho del texto y \\(y\\) a su alto. Esos no son todavía el ancho y el alto de la página.",
    "diagram": null,
    "steps": [
      {
        "title": "Conserva el bloque de texto",
        "why": "El área fija pertenece al texto. Su restricción vincula ancho y alto antes de sumar los márgenes del papel.",
        "explanation": "El producto del ancho y el alto del texto debe seguir siendo 48. Al elegir un ancho positivo, la altura queda determinada: no podemos cambiar ambos libremente.",
        "formula": "xy=48\\quad\\Longrightarrow\\quad y=\\frac{48}{x},\\qquad x>0",
        "question": {
          "type": "choice",
          "prompt": "¿Qué expresión conserva el área del texto?",
          "formula": "",
          "options": [
            "\\(y=48-x\\)",
            "\\(y=48/x\\)",
            "\\(y=x/48\\)"
          ],
          "answer": "1",
          "hint": "El área se obtiene multiplicando, no sumando, ancho y alto.",
          "explain": "Dividir el área entre el ancho da el alto."
        }
      },
      {
        "title": "Agrega cada margen",
        "why": "La hoja incluye dos márgenes laterales y dos verticales. Contarlos por separado evita entregar dimensiones incompletas.",
        "explanation": "Hay un margen a la izquierda y otro a la derecha; juntos suman 2 centímetros. Arriba y abajo suman 4 centímetros. La página es mayor que el texto en ambas direcciones.",
        "formula": "W=x+2,\\qquad H=y+4",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es el ancho total de la página?",
          "formula": "",
          "options": [
            "\\(x+1\\)",
            "\\(x+4\\)",
            "\\(x+2\\)"
          ],
          "answer": "2",
          "hint": "Cuenta por separado margen izquierdo y margen derecho.",
          "explain": "El ancho total incluye 1 centímetro a cada lado."
        }
      },
      {
        "title": "Escribe el área de papel",
        "why": "Minimizar papel significa minimizar el área completa de la hoja, no la del texto que ya está fijada.",
        "explanation": "Multiplica las dimensiones completas, no solamente las del texto. Al desarrollar, el 48 del texto y el 8 de las cuatro esquinas se suman para dar 56.",
        "formula": "S(x)=(x+2)\\left(\\frac{48}{x}+4\\right)=56+4x+\\frac{96}{x}",
        "question": {
          "type": "choice",
          "prompt": "¿Qué expresión representa el área total de papel?",
          "formula": "",
          "options": [
            "\\(48+4x\\)",
            "\\(56+4x+96/x\\)",
            "\\(48+2x+4y\\)"
          ],
          "answer": "1",
          "hint": "No olvides el producto de los márgenes al desarrollar.",
          "explain": "La función incluye texto, tiras de margen y esquinas."
        }
      },
      {
        "title": "Busca el equilibrio",
        "why": "La derivada enfrenta el costo de hacer la hoja más ancha con el de hacerla más alta al conservar el texto.",
        "explanation": "Si \\(x\\) es muy pequeño, \\(48/x\\) obliga a una página altísima. Si es muy grande, los márgenes superior e inferior se vuelven muy extensos. La derivada encuentra el punto entre esos dos costos.",
        "formula": "S^{\\prime}(x)=4-\\frac{96}{x^2}",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es la derivada correcta de 96/x?",
          "formula": "",
          "options": [
            "\\(96\\)",
            "\\(96/x^2\\)",
            "\\(-96/x^2\\)"
          ],
          "answer": "2",
          "hint": "Escribe \\(96x^{-1}\\) y baja el exponente.",
          "explain": "Al derivar x elevado a −1 aparece el signo negativo."
        }
      },
      {
        "title": "Encuentra el ancho del texto",
        "why": "Las dimensiones son positivas. La segunda derivada y el comportamiento en los extremos distinguen un mínimo global de un simple punto estacionario.",
        "explanation": "Igualar la derivada a cero da \\(x^2=24\\). Elegimos la raíz positiva porque un ancho no puede ser negativo. Además, \\(S^{\\prime\\prime}=192/x^3>0\\) en todo el dominio y el área diverge en sus dos extremos: este mínimo es global.",
        "formula": "4-\\frac{96}{x^2}=0\\quad\\Longrightarrow\\quad x=\\sqrt{24}=2\\sqrt6",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es el ancho del texto? Puedes escribir sqrt(24).",
          "formula": "",
          "answer": "sqrt(24)",
          "hint": "Despeja \\(x^2\\) y toma la raíz positiva.",
          "explain": "\\(x\\approx4.89898\\,\\mathrm{cm}\\). Aún hay que agregar los márgenes para responder.",
          "unit": "cm"
        }
      },
      {
        "title": "Entrega medidas de la página",
        "why": "La variable optimizada mide el texto, mientras el enunciado pide la página. Recuperar la altura y sumar márgenes completa la respuesta.",
        "explanation": "La altura del texto es \\(y=48/(2\\sqrt6)=4\\sqrt6\\). Ahora agrega 2 al ancho y 4 al alto. No redondees el ancho antes de calcular la altura: conservar radicales evita acumular error.",
        "formula": "W=2+2\\sqrt6,\\qquad H=4+4\\sqrt6",
        "question": {
          "type": "number",
          "prompt": "Escribe el alto total de la página, incluido el margen.",
          "formula": "",
          "answer": "4+4*sqrt(6)",
          "hint": "Al alto del texto 4√6 súmale los cuatro centímetros de margen vertical.",
          "explain": "La página mide aproximadamente \\(6.899\\times13.798\\,\\mathrm{cm}\\). El texto conserva sus \\(48\\,\\mathrm{cm^2}\\).",
          "unit": "cm"
        }
      }
    ],
    "resultTex": "\\boxed{W=2+2\\sqrt6\\,\\mathrm{cm},\\quad H=4+4\\sqrt6\\,\\mathrm{cm},\\quad S_{\\min}=56+16\\sqrt6\\,\\mathrm{cm^2}}",
    "interpretation": "La página óptima mide aproximadamente \\(6.899\\,\\mathrm{cm}\\) de ancho y \\(13.798\\,\\mathrm{cm}\\) de alto. Su área es \\(95.192\\,\\mathrm{cm^2}\\). El texto no tiene que ser cuadrado: los márgenes verticales y horizontales son distintos.",
    "check": {
      "text": "Al quitar los márgenes, las dimensiones del texto recuperan exactamente el área pedida. La segunda derivada positiva verifica el mínimo.",
      "tex": "(W-2)(H-4)=(2\\sqrt6)(4\\sqrt6)=48,\\qquad S^{\\prime\\prime}(x)=\\frac{192}{x^3}>0"
    },
    "commonMistakes": [
      "Sumar un solo margen aunque haya uno a cada lado.",
      "Fijar el área total del papel en vez del área del texto.",
      "Entregar dimensiones del texto como si fueran de la página.",
      "Elegir la raíz negativa de \\(x^2=24\\) o redondear antes de terminar."
    ],
    "similar": {
      "type": "number",
      "prompt": "Con los mismos márgenes, pero \\(32\\,\\mathrm{cm^2}\\) de texto, ¿cuál es el ancho total óptimo de la página?",
      "formula": "S(x)=(x+2)\\left(\\frac{32}{x}+4\\right)",
      "answer": "6",
      "hint": "La función es \\(S=40+4x+64/x\\). Resuelve \\(4-64/x^2=0\\) y agrega los dos márgenes laterales.",
      "explain": "El texto tiene ancho \\(4\\,\\mathrm{cm}\\) y alto \\(8\\,\\mathrm{cm}\\). La página óptima mide \\(6\\times12\\,\\mathrm{cm}\\).",
      "unit": "cm"
    }
  },
  {
    "id": "tangenttouch",
    "title": "Una recta que acompaña a la curva",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "tangent",
    "topic": "Rectas tangentes y normales",
    "seriesId": "derivada-aplicaciones",
    "number": 7,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.6 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 2,
      "permission": "no reproduction claimed"
    },
    "prompt": "Encuentra la recta tangente a la curva \\(f(x)=x^2\\) en el punto donde \\(x=-1\\). Comprueba que la recta pasa por el punto y tiene la misma pendiente que la curva allí.",
    "known": [
      {
        "label": "Función",
        "tex": "f(x)=x^2"
      },
      {
        "label": "Abscisa del punto",
        "tex": "x_0=-1"
      }
    ],
    "asked": "La ecuación de la recta tangente, expresada como y en función de x.",
    "prerequisites": [
      "Evaluar una función",
      "Derivada de una potencia",
      "Ecuación punto-pendiente"
    ],
    "method": "Calcular el punto, obtener su pendiente con la derivada y construir la recta punto-pendiente.",
    "basicIntro": "Imagina acercarte mucho a una curva. Cerca de un punto, suele parecerse a una recta: esa es su tangente. Para dibujar una recta necesitamos saber por dónde pasa y qué inclinación tiene. La derivada nos da esa inclinación, llamada pendiente. Aquí trabajamos con la parábola \\(y=x^2\\).",
    "diagram": "derivative",
    "steps": [
      {
        "title": "Encuentra el punto completo",
        "why": "Una recta necesita un punto completo. Evaluar la función proporciona la coordenada vertical que falta.",
        "explanation": "Una coordenada indica la posición horizontal; falta la vertical. Sustituye \\(-1\\) con paréntesis: el signo negativo también se eleva al cuadrado.",
        "formula": "y_0=f(-1)=(-1)^2",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es la coordenada y del punto?",
          "formula": "",
          "answer": "1",
          "hint": "El producto de dos números negativos es positivo.",
          "explain": "El punto de contacto es \\((-1,1)\\)."
        }
      },
      {
        "title": "Calcula la pendiente en cualquier lugar",
        "why": "La derivada es la función de pendientes de la curva. Debemos obtenerla antes de pedir su valor en una posición específica.",
        "explanation": "La derivada todavía es una función: permite preguntar la inclinación de la parábola en distintas posiciones. No sustituimos el punto hasta obtener esa función.",
        "formula": "f(x)=x^2",
        "question": {
          "type": "expr",
          "prompt": "Escribe \\(f^{\\prime}(x)\\).",
          "formula": "",
          "answer": "2*x",
          "hint": "Baja el exponente y réstale uno.",
          "explain": "\\(f^{\\prime}(x)=2x\\). A la izquierda del origen la pendiente es negativa.",
          "variable": "x"
        }
      },
      {
        "title": "Evalúa la pendiente del punto",
        "why": "Evaluar la derivada en la abscisa del contacto selecciona la inclinación que debe tener la tangente.",
        "explanation": "Ahora usa la posición horizontal del contacto. Una pendiente negativa significa que la recta baja cuando avanzamos hacia la derecha.",
        "formula": "m=f^{\\prime}(-1)=2(-1)",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale la pendiente m?",
          "formula": "",
          "answer": "-2",
          "hint": "Multiplica dos por menos uno.",
          "explain": "La pendiente es \\(-2\\): por cada unidad horizontal, la tangente baja dos unidades."
        }
      },
      {
        "title": "Une punto e inclinación",
        "why": "La forma punto-pendiente incorpora exactamente las dos condiciones que fijan la recta: contacto e inclinación.",
        "explanation": "La variación vertical \\(y-y_0\\) es pendiente por variación horizontal \\(x-x_0\\). Cuidar el doble signo de \\(x-(-1)\\) evita cambiar el punto de contacto.",
        "formula": "y-y_0=m(x-x_0)",
        "question": {
          "type": "choice",
          "prompt": "¿Qué ecuación usa correctamente el punto \\((-1,1)\\) y la pendiente −2?",
          "formula": "",
          "options": [
            "\\(y+1=-2(x-1)\\)",
            "\\(y-1=-2(x+1)\\)",
            "\\(y-1=2(x+1)\\)"
          ],
          "answer": "1",
          "hint": "En \\(x-x_0\\), sustituir \\(x_0=-1\\) produce \\(x+1\\).",
          "explain": "La recta debe usar \\(y-1\\) y \\(x+1\\), con pendiente negativa."
        }
      },
      {
        "title": "Despeja y",
        "why": "Despejar y facilita sustituir valores y comparar la recta con la función, sin cambiar la recta obtenida.",
        "explanation": "Distribuye el \\(-2\\) y suma 1 a los dos lados. Escribe solamente el lado derecho: el campo espera una expresión en \\(x\\), no una igualdad completa.",
        "formula": "y-1=-2x-2",
        "question": {
          "type": "expr",
          "prompt": "Completa \\(y=\\ldots\\)",
          "formula": "",
          "answer": "-2*x-1",
          "hint": "Después de distribuir, suma uno a ambos lados.",
          "explain": "La tangente es \\(y=-2x-1\\). No olvides que \\(-2+1=-1\\).",
          "variable": "x"
        }
      },
      {
        "title": "Revisa el contacto",
        "why": "Pasar por el punto y compartir la pendiente son comprobaciones distintas; ambas deben cumplirse para tener la tangente.",
        "explanation": "La recta pasa por el punto y su pendiente es \\(-2\\), igual que la derivada. Ambas condiciones son necesarias. Además, su diferencia con la parábola es \\((x+1)^2\\), muy pequeña cerca del contacto.",
        "formula": "(-2x-1)\\big|_{x=-1}",
        "question": {
          "type": "number",
          "prompt": "Al sustituir \\(x=-1\\) en la recta, ¿qué valor de y obtienes?",
          "formula": "",
          "answer": "1",
          "hint": "Calcula −2(−1)−1.",
          "explain": "Obtenemos \\(y=1\\), el valor de la curva en el contacto. La pendiente también coincide."
        }
      }
    ],
    "resultTex": "\\boxed{y=-2x-1}",
    "interpretation": "La recta acompaña localmente a la parábola en \\((-1,1)\\). Ser tangente no significa seguir toda la curva: la aproximación se vuelve menos precisa cuando nos alejamos del punto.",
    "check": {
      "text": "La diferencia entre curva y recta es un cuadrado que se anula en \\(x=-1\\). Sus pendientes allí también son iguales.",
      "tex": "x^2-(-2x-1)=(x+1)^2,\\qquad f^{\\prime}(-1)=-2=m"
    },
    "commonMistakes": [
      "Calcular \\((-1)^2\\) como −1 al omitir paréntesis.",
      "Usar \\(f(-1)\\) como pendiente en lugar de \\(f^{\\prime}(-1)\\).",
      "Escribir \\(x-1\\) cuando el punto tiene coordenada −1.",
      "Comprobar solo que la recta pasa por el punto sin revisar su pendiente."
    ],
    "similar": {
      "type": "expr",
      "prompt": "Para la misma curva \\(f(x)=x^2\\), escribe el lado derecho de la tangente en \\(x=3\\).",
      "formula": "y=\\ldots",
      "answer": "6*x-9",
      "hint": "El punto es (3,9) y la pendiente vale 6. Usa y−9=6(x−3).",
      "explain": "\\(y=6x-9\\). En \\(x=3\\) da 9 y su pendiente es \\(f^{\\prime}(3)=6\\).",
      "variable": "x"
    }
  },
  {
    "id": "chainmachine",
    "title": "Una función dentro de otra",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "chain",
    "topic": "Regla de la cadena",
    "seriesId": "derivada-aplicaciones",
    "number": 8,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.2 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 2,
      "permission": "no reproduction claimed"
    },
    "prompt": "Una señal está modelada por \\(y=(3x+1)^3\\). Obtén su derivada y evalúala cuando \\(x=1\\). Identifica qué cambia dentro del cubo y qué operación actúa por fuera.",
    "known": [
      {
        "label": "Señal",
        "tex": "y=(3x+1)^3"
      },
      {
        "label": "Instante de evaluación",
        "tex": "x=1"
      }
    ],
    "asked": "La expresión de \\(\\mathrm{d}y/\\mathrm{d}x\\) y su valor en \\(x=1\\).",
    "prerequisites": [
      "Potencias",
      "Derivada de una función lineal",
      "Composición de funciones"
    ],
    "method": "Separar la operación interior de la exterior y multiplicar sus derivadas.",
    "basicIntro": "Piensa en dos máquinas conectadas. La primera toma \\(x\\), lo multiplica por tres y suma uno. La segunda eleva ese resultado al cubo. Si la primera cambia más rápido, su efecto también pasa por la segunda: por eso no basta con derivar solamente el cubo.",
    "diagram": null,
    "steps": [
      {
        "title": "Mira primero el interior",
        "why": "Separar las capas permite aplicar la regla de la cadena sin expandir el cubo ni perder operaciones.",
        "explanation": "Llamar \\(u\\) al contenido del paréntesis nos permite ver las dos operaciones sin expandir todo el cubo. La letra es una ayuda temporal, no una nueva cantidad independiente.",
        "formula": "u=3x+1,\\qquad y=u^3",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es la función interior?",
          "formula": "",
          "options": [
            "\\(u=x^3\\)",
            "\\(u=3x+1\\)",
            "\\(u=3\\)"
          ],
          "answer": "1",
          "hint": "Es todo lo que está dentro de los paréntesis.",
          "explain": "La operación exterior recibe 3\\(x+1\\) y lo eleva al cubo."
        }
      },
      {
        "title": "Deriva la operación exterior",
        "why": "Derivar la capa exterior mide su respuesta al cambio de su propia entrada. Todavía falta el ritmo de la capa interior.",
        "explanation": "Por un momento imaginamos que la entrada se llama simplemente \\(u\\). La derivada de un cubo sigue la regla de las potencias; después regresaremos a \\(x\\).",
        "formula": "y=u^3",
        "question": {
          "type": "choice",
          "prompt": "¿Cuánto vale \\(\\mathrm{d}y/\\mathrm{d}u\\)?",
          "formula": "",
          "options": [
            "\\(u^2\\)",
            "\\(3u\\)",
            "\\(3u^2\\)"
          ],
          "answer": "2",
          "hint": "El exponente 3 baja como factor y el nuevo exponente es 2.",
          "explain": "La sensibilidad de la operación exterior es \\(3u^2\\)."
        }
      },
      {
        "title": "Deriva el interior",
        "why": "La operación interior transmite un cambio amplificado por tres. Omitir ese factor daría una derivada incompleta.",
        "explanation": "La derivada de \\(3x+1\\) es constante. El 1 desplaza la señal, pero no cambia su ritmo de variación.",
        "formula": "u=3x+1",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale \\(\\mathrm{d}u/\\mathrm{d}x\\)?",
          "formula": "",
          "answer": "3",
          "hint": "La derivada de 3x es 3 y la de 1 es cero.",
          "explain": "La función interior cambia tres unidades por cada unidad de x."
        }
      },
      {
        "title": "Conecta las dos velocidades",
        "why": "El cambio atraviesa ambas operaciones. La regla de la cadena multiplica sus sensibilidades en el orden de la composición.",
        "explanation": "El cambio atraviesa las dos etapas en cadena. Multiplicamos el efecto exterior por la velocidad interior y sustituimos \\(u=3x+1\\).",
        "formula": "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\frac{\\mathrm{d}u}{\\mathrm{d}x}",
        "question": {
          "type": "expr",
          "prompt": "Escribe la derivada como expresión en x.",
          "formula": "",
          "answer": "9*(3*x+1)^2",
          "hint": "Multiplica \\(3u^2\\) por 3 y reemplaza u por 3\\(x+1\\).",
          "explain": "\\(y^{\\prime}=9(3x+1)^2\\). También es válida la forma expandida \\(81x^2+54x+9\\).",
          "variable": "x"
        }
      },
      {
        "title": "Evalúa sin perder los paréntesis",
        "why": "La capa exterior se evalúa en el resultado de la interior. Sustituir directamente x en su lugar alteraría la composición.",
        "explanation": "Para evaluar, primero resuelve lo de adentro. La derivada exterior depende del valor de la entrada interior, no solamente del número \\(x\\).",
        "formula": "u(1)=3(1)+1",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale u(1)?",
          "formula": "",
          "answer": "4",
          "hint": "Multiplica 3 por 1 y suma 1.",
          "explain": "La entrada de la operación exterior es 4. Por eso aparecerá \\(4^2\\) al evaluar la derivada."
        }
      },
      {
        "title": "Calcula la derivada puntual",
        "why": "El valor de la derivada mide cambio local y no coincide en general con el valor de la función original.",
        "explanation": "Usa la expresión completa de la derivada. El resultado es un ritmo de cambio local: no es el valor de la señal, que aquí sería \\(4^3=64\\).",
        "formula": "y^{\\prime}(1)=9(4)^2",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale \\(y^{\\prime}(1)\\)?",
          "formula": "",
          "answer": "144",
          "hint": "Calcula \\(4^2\\) y luego multiplica por 9.",
          "explain": "\\(y^{\\prime}(1)=144\\). La función vale 64, pero su derivada vale 144: son cantidades diferentes."
        }
      }
    ],
    "resultTex": "\\boxed{y^{\\prime}=9(3x+1)^2,\\qquad y^{\\prime}(1)=144}",
    "interpretation": "La derivada combina la sensibilidad del cubo y el ritmo de la función interior. La regla se extiende a más capas: identifica una operación cada vez y conserva los factores de todas ellas.",
    "check": {
      "text": "Expandir primero el cubo ofrece una ruta algebraica independiente. Al derivar término a término se obtiene la misma expresión.",
      "tex": "(3x+1)^3=27x^3+27x^2+9x+1\\quad\\Longrightarrow\\quad y^{\\prime}=81x^2+54x+9"
    },
    "commonMistakes": [
      "Derivar el cubo y olvidar multiplicar por la derivada de 3\\(x+1\\).",
      "Cambiar la función interior cuando solo estamos derivando la exterior.",
      "Sumar las dos derivadas en lugar de multiplicarlas.",
      "Confundir y(1)=64 con \\(y^{\\prime}(1)\\)=144."
    ],
    "similar": {
      "type": "expr",
      "prompt": "Obtén la derivada de \\(y=(2x-1)^4\\).",
      "formula": "y=(2x-1)^4",
      "answer": "8*(2*x-1)^3",
      "hint": "Deriva la cuarta potencia y multiplica por la derivada interior, que es 2.",
      "explain": "\\(y^{\\prime}=4(2x-1)^3(2)=8(2x-1)^3\\).",
      "variable": "x"
    }
  },
  {
    "id": "implicitcircle",
    "title": "La pendiente escondida en una circunferencia",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "implicit",
    "topic": "Derivación implícita",
    "seriesId": "derivada-aplicaciones",
    "number": 9,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.23 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 5,
      "permission": "no reproduction claimed"
    },
    "prompt": "La trayectoria de un mecanismo cumple \\(x^2+y^2=25\\). Encuentra las rectas tangente y normal en \\((3,4)\\), sin despejar primero \\(y\\). La recta normal es perpendicular a la tangente.",
    "known": [
      {
        "label": "Relación geométrica",
        "tex": "x^2+y^2=25"
      },
      {
        "label": "Punto del mecanismo",
        "tex": "P=(3,4)"
      }
    ],
    "asked": "La pendiente local y las ecuaciones de las rectas tangente y normal.",
    "prerequisites": [
      "Regla de la cadena",
      "Derivación implícita",
      "Pendientes perpendiculares"
    ],
    "method": "Derivar ambos lados, despejar la derivada donde sea válida y construir las rectas con el punto dado.",
    "basicIntro": "A veces una ecuación relaciona \\(x\\) e \\(y\\) sin dejar una sola letra despejada. Eso se llama forma implícita. Puedes pensar que, al mover \\(x\\), también se mueve \\(y\\). Derivar implícitamente significa recordar ese movimiento de \\(y\\), aunque no sepamos todavía su fórmula explícita.",
    "diagram": null,
    "steps": [
      {
        "title": "Verifica que el punto pertenece",
        "why": "La tangente se pide sobre la curva. Comprobar la pertenencia evita continuar con un punto incompatible con la ecuación.",
        "explanation": "Una recta tangente en un punto requiere que ese punto esté en la curva. Sustituir las coordenadas es una revisión breve que evita construir una recta en el lugar equivocado.",
        "formula": "3^2+4^2",
        "question": {
          "type": "number",
          "prompt": "¿Qué valor obtienes al sustituir (3,4) en \\(x^2+y^2\\)?",
          "formula": "",
          "answer": "25",
          "hint": "Suma 9 y 16.",
          "explain": "Coincide con el lado derecho: (3,4) sí pertenece a la circunferencia."
        }
      },
      {
        "title": "Deriva la variable que depende de x",
        "why": "Aunque y no esté despejada, depende localmente de x. La regla de la cadena obliga a conservar ese cambio al derivar su cuadrado.",
        "explanation": "En una rama local de la circunferencia, \\(y\\) cambia con \\(x\\). Derivar \\(y^2\\) requiere la regla de la cadena. El 25 es constante y su derivada es cero.",
        "formula": "\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^2+y^2)=\\frac{\\mathrm{d}}{\\mathrm{d}x}(25)",
        "question": {
          "type": "choice",
          "prompt": "¿Qué ecuación resulta?",
          "formula": "",
          "options": [
            "\\(2x+2y=0\\)",
            "\\(2x+2y y^{\\prime}=0\\)",
            "\\(2x+y^{\\prime}=25\\)"
          ],
          "answer": "1",
          "hint": "La derivada del cuadrado de y incluye la derivada de y.",
          "explain": "El término correcto es \\(2y y^{\\prime}\\); no es 2y solo."
        }
      },
      {
        "title": "Despeja con cuidado del dominio",
        "why": "Despejar la derivada requiere dividir entre y. Declarar esa condición evita aplicar una pendiente finita donde la tangente es vertical.",
        "explanation": "Pasamos \\(2x\\) al otro lado y dividimos entre \\(2y\\). Esto exige \\(y\\ne0\\). En el punto pedido, \\(y=4\\), así que la fórmula sirve. Los puntos con \\(y=0\\) tienen tangente vertical y necesitan otro tratamiento.",
        "formula": "2y y^{\\prime}=-2x,\\qquad y\\ne0",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es la pendiente donde \\(y\\ne0\\)?",
          "formula": "",
          "options": [
            "\\(y^{\\prime}=-x/y\\)",
            "\\(y^{\\prime}=-y/x\\)",
            "\\(y^{\\prime}=x/y\\)"
          ],
          "answer": "0",
          "hint": "Divide −2x entre 2y y conserva el signo.",
          "explain": "La pendiente es \\(-x/y\\), con la condición \\(y\\ne0\\)."
        }
      },
      {
        "title": "Evalúa la pendiente local",
        "why": "Evaluar la derivada en el punto determina la dirección de la tangente y permite contrastar el signo con la geometría.",
        "explanation": "Ahora reemplaza las coordenadas. En el primer cuadrante, al desplazarse a la derecha sobre el arco superior, la altura disminuye: el signo negativo coincide con ese movimiento.",
        "formula": "m_t=-\\frac{3}{4}",
        "question": {
          "type": "number",
          "prompt": "Escribe la pendiente de la tangente.",
          "formula": "",
          "answer": "-3/4",
          "hint": "Sustituye \\(x=3\\) y \\(y=4\\) en \\(-x/y\\).",
          "explain": "La tangente baja tres unidades verticales por cada cuatro horizontales."
        }
      },
      {
        "title": "Construye la tangente",
        "why": "Una pendiente sola no fija una recta. La ecuación punto-pendiente obliga a que la tangente pase por el punto dado.",
        "explanation": "Usa el punto \\((3,4)\\) y la pendiente calculada. Al despejar \\(y\\), el término constante incluye la corrección necesaria para pasar exactamente por ese punto.",
        "formula": "y-4=-\\frac34(x-3)",
        "question": {
          "type": "expr",
          "prompt": "Escribe el lado derecho de \\(y=\\ldots\\) para la tangente.",
          "formula": "",
          "answer": "-3*x/4+25/4",
          "hint": "Distribuye \\(-3/4\\) y suma 4. Usa 4=16/4.",
          "explain": "La tangente es \\(y=-3x/4+25/4\\). Al sustituir \\(x=3\\) produce \\(y=4\\).",
          "variable": "x"
        }
      },
      {
        "title": "Gira hasta la normal",
        "why": "La normal es perpendicular. Para pendientes finitas no nulas, el producto igual a menos uno proporciona su inclinación.",
        "explanation": "Cuando ninguna recta es vertical, las pendientes de dos rectas perpendiculares tienen producto \\(-1\\). Aquí la normal también sigue el radio que une el centro con \\((3,4)\\).",
        "formula": "m_t m_n=-1,\\qquad -\\frac34 m_n=-1",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es la pendiente de la normal?",
          "formula": "",
          "answer": "4/3",
          "hint": "Toma el recíproco y cambia el signo de \\(-3/4\\).",
          "explain": "\\(m_n=4/3\\). La normal cumple \\(y-4=(4/3)(x-3)\\), que se simplifica a \\(y=4x/3\\)."
        }
      }
    ],
    "resultTex": "\\boxed{y_t=-\\frac34x+\\frac{25}{4},\\qquad y_n=\\frac43x}",
    "interpretation": "La tangente acompaña al arco y la normal apunta hacia el centro de esta circunferencia. La fórmula \\(y^{\\prime}=-x/y\\) no se usa en \\((\\pm5,0)\\), donde la tangente es vertical.",
    "check": {
      "text": "Las dos rectas pasan por (3,4), y el producto de sus pendientes es −1. La normal también pasa por el centro, como corresponde a una circunferencia.",
      "tex": "-\\frac34(3)+\\frac{25}{4}=4,\\qquad\\frac43(3)=4,\\qquad\\left(-\\frac34\\right)\\left(\\frac43\\right)=-1"
    },
    "commonMistakes": [
      "Derivar \\(y^2\\) como 2y y olvidar que y depende de x.",
      "Perder el signo negativo al despejar.",
      "Dividir entre y sin advertir los puntos donde \\(y=0\\).",
      "Cambiar solamente el signo de la pendiente para construir la normal, sin tomar el recíproco."
    ],
    "similar": {
      "type": "number",
      "prompt": "Para \\(x^2+y^2=100\\), ¿cuál es la pendiente de la tangente en \\((8,6)\\)?",
      "formula": "x^2+y^2=100",
      "answer": "-4/3",
      "hint": "La derivada sigue siendo \\(-x/y\\) donde \\(y\\ne0\\).",
      "explain": "El punto pertenece porque \\(8^2+6^2=100\\). La pendiente es \\(-8/6=-4/3\\)."
    }
  },
  {
    "id": "curvejourney",
    "title": "Lee el recorrido de una curva",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "analysis",
    "topic": "Análisis de funciones",
    "seriesId": "derivada-aplicaciones",
    "number": 10,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.26 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 5,
      "permission": "no reproduction claimed"
    },
    "prompt": "Analiza \\(f(x)=x^3-3x\\): determina dónde crece o decrece, sus extremos locales, la concavidad y el punto de inflexión. Justifica las conclusiones mediante signos de derivadas.",
    "known": [
      {
        "label": "Función",
        "tex": "f(x)=x^3-3x"
      },
      {
        "label": "Dominio",
        "tex": "x\\in\\mathbb{R}"
      }
    ],
    "asked": "Intervalos de crecimiento y concavidad, máximos y mínimos locales, y punto de inflexión.",
    "prerequisites": [
      "Derivadas de polinomios",
      "Resolver una ecuación cuadrática",
      "Signos en intervalos"
    ],
    "method": "Construir las tablas de signo de la primera y segunda derivada y evaluar la función en los puntos importantes.",
    "basicIntro": "Una gráfica cuenta dos historias. La primera es si sube o baja cuando avanzas hacia la derecha: eso lo dice \\(f^{\\prime}\\). La segunda es cómo se curva, como una taza o como un arco: eso lo dice \\(f^{\\prime\\prime}\\). Un punto crítico es un candidato a extremo; todavía hay que mirar lo que sucede a ambos lados.",
    "diagram": "analysis",
    "steps": [
      {
        "title": "Encuentra el indicador de subida",
        "why": "El signo de la primera derivada determina el crecimiento. Derivar es el primer paso para separar los intervalos de comportamiento.",
        "explanation": "Deriva término a término. Una derivada positiva significa que la función aumenta localmente; una negativa, que disminuye. Igualarla a cero permite ubicar los posibles cambios.",
        "formula": "f(x)=x^3-3x",
        "question": {
          "type": "expr",
          "prompt": "Escribe \\(f^{\\prime}(x)\\).",
          "formula": "",
          "answer": "3*x^2-3",
          "hint": "Deriva \\(x^3\\) y después −3x.",
          "explain": "\\(f^{\\prime}(x)=3x^2-3=3(x-1)(x+1)\\).",
          "variable": "x"
        }
      },
      {
        "title": "Separa los intervalos",
        "why": "Los ceros de la derivada delimitan los intervalos donde examinaremos su signo; por sí solos no clasifican los extremos.",
        "explanation": "La derivada es cero en \\(-1\\) y \\(1\\), de modo que esos puntos dividen la recta en tres intervalos. Como es un polinomio, no hay puntos del dominio donde falte la derivada.",
        "formula": "3(x^2-1)=0\\quad\\Longrightarrow\\quad x=\\pm1",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es el punto crítico positivo?",
          "formula": "",
          "answer": "1",
          "hint": "\\(x^2=1\\) tiene dos raíces: busca la positiva.",
          "explain": "Los intervalos de prueba son \\((-\\infty,-1)\\), \\((-1,1)\\) y \\((1,\\infty)\\)."
        }
      },
      {
        "title": "Lee los signos, no solo las raíces",
        "why": "La clasificación depende de los signos a ambos lados. Una raíz sin cambio de signo no bastaría para asegurar un extremo.",
        "explanation": "Prueba un número dentro de cada intervalo. En \\(x=-2\\), la derivada es 9; en \\(x=0\\), es −3; en \\(x=2\\), es 9. Por eso la función sube, baja y vuelve a subir.",
        "formula": "f^{\\prime}(-2)=9,\\qquad f^{\\prime}(0)=-3,\\qquad f^{\\prime}(2)=9",
        "question": {
          "type": "choice",
          "prompt": "¿En qué intervalo decrece f?",
          "formula": "",
          "options": [
            "\\(( -\\infty,-1)\\)",
            "\\((-1,1)\\)",
            "\\((1,\\infty)\\)"
          ],
          "answer": "1",
          "hint": "Busca el intervalo donde \\(f^{\\prime}\\) es negativa.",
          "explain": "La función decrece en \\((-1,1)\\); crece en los dos intervalos exteriores."
        }
      },
      {
        "title": "Da coordenadas a los extremos",
        "why": "Los puntos de la gráfica necesitan alturas. Esas alturas se calculan con la función, no con su derivada.",
        "explanation": "En \\(-1\\), el signo cambia de positivo a negativo: es un máximo local. En \\(1\\), pasa de negativo a positivo: es un mínimo local. Sustituye en \\(f\\), no en \\(f^{\\prime}\\), para hallar sus alturas.",
        "formula": "f(-1)=(-1)^3-3(-1),\\qquad f(1)=1-3",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es la altura del máximo local?",
          "formula": "",
          "answer": "2",
          "hint": "Calcula −1+3.",
          "explain": "El máximo local es \\((-1,2)\\) y el mínimo local es \\((1,-2)\\). No son extremos globales: el cúbico no está acotado."
        }
      },
      {
        "title": "Mira cómo se dobla",
        "why": "La segunda derivada mide cómo cambia la pendiente y separa la concavidad del simple hecho de subir o bajar.",
        "explanation": "Derivar otra vez da \\(f^{\\prime\\prime}=6x\\). A la izquierda de cero es negativa: concavidad hacia abajo. A la derecha es positiva: concavidad hacia arriba. Esto no es lo mismo que crecer o decrecer.",
        "formula": "f^{\\prime\\prime}(x)=6x",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale \\(f^{\\prime\\prime}\\) en \\(x=-1\\)?",
          "formula": "",
          "answer": "-6",
          "hint": "Multiplica 6 por −1.",
          "explain": "El valor negativo indica concavidad hacia abajo; además confirma el máximo local en \\(x=-1\\)."
        }
      },
      {
        "title": "Verifica la inflexión",
        "why": "Una inflexión exige cambio de concavidad. Comprobar los signos evita confundir un cero de la segunda derivada con una inflexión.",
        "explanation": "No basta encontrar un cero: debe cambiar la concavidad. Aquí \\(6x\\) sí cambia de negativo a positivo al cruzar cero, y la función es continua. La altura correspondiente es \\(f(0)=0\\).",
        "formula": "6x=0,\\qquad f(0)=0",
        "question": {
          "type": "number",
          "prompt": "¿En qué valor de x cambia la concavidad?",
          "formula": "",
          "answer": "0",
          "hint": "Busca el punto donde 6x cambia de signo.",
          "explain": "El punto de inflexión es \\((0,0)\\). Allí la curva sigue decreciendo: una inflexión no tiene por qué ser un extremo."
        }
      }
    ],
    "resultTex": "\\begin{gathered}\\text{Crece: }(-\\infty,-1)\\cup(1,\\infty),\\quad\\text{decrece: }(-1,1).\\\\\\text{Máximo local: }(-1,2),\\quad\\text{mínimo local: }(1,-2).\\\\\\text{Cóncava abajo: }(-\\infty,0),\\quad\\text{arriba: }(0,\\infty).\\\\\\text{Inflexión: }(0,0).\\end{gathered}",
    "interpretation": "Los extremos cuentan dónde la curva cambia de subir a bajar o al revés. La inflexión cuenta dónde cambia su curvatura. En este ejemplo ocurren en posiciones diferentes; conviene analizar ambos aspectos por separado.",
    "check": {
      "text": "Los valores cercanos confirman los extremos: \\(f(-1)\\) supera a f(−1.1) y f(−0.9), mientras f(1) es menor que sus vecinos. El signo de 6x verifica por separado la concavidad.",
      "tex": "f(-1\\pm\\varepsilon)=2-3\\varepsilon^2\\pm\\varepsilon^3,\\qquad f(1\\pm\\varepsilon)=-2+3\\varepsilon^2\\pm\\varepsilon^3"
    },
    "commonMistakes": [
      "Confundir la altura f(x) con la pendiente \\(f^{\\prime}(x)\\).",
      "Declarar un máximo o mínimo sin comprobar el cambio de signo.",
      "Llamar máximo global al máximo local de un cúbico no acotado.",
      "Afirmar que todo cero de \\(f^{\\prime\\prime}\\) es inflexión sin comprobar la concavidad."
    ],
    "similar": {
      "type": "number",
      "prompt": "Para \\(g(x)=x^3-12x\\), ¿cuál es la altura del mínimo local?",
      "formula": "g(x)=x^3-12x",
      "answer": "-16",
      "hint": "Resuelve \\(g^{\\prime}=3x^2-12=0\\). El mínimo está en el punto crítico positivo.",
      "explain": "El mínimo está en \\(x=2\\) y su altura es \\(g(2)=8-24=-16\\)."
    },
    "observation": {
      "prompt": "Mueve el punto sobre la curva. En \\(x=0\\) la función baja. ¿Eso impide que allí haya una inflexión?",
      "options": [
        "No: la inflexión describe un cambio de concavidad",
        "Sí: una inflexión siempre es un máximo",
        "Sí: una inflexión exige pendiente cero"
      ],
      "answer": "0",
      "explain": "Aquí \\(f^{\\prime}\\)(0)=−3 y \\(f^{\\prime\\prime}\\) cambia de signo en cero. Puede haber inflexión con pendiente distinta de cero."
    }
  },
  {
    "id": "meanvalues",
    "title": "Un promedio que aparece en algún instante",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "theorems",
    "topic": "Rolle y Teorema del Valor Medio",
    "seriesId": "derivada-aplicaciones",
    "number": 11,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.28 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 6,
      "permission": "no reproduction claimed"
    },
    "prompt": "Para \\(f(x)=x^2\\), aplica el Teorema del Valor Medio en \\([1,3]\\) y encuentra el punto \\(c\\) donde la pendiente instantánea coincide con la pendiente promedio. Después aplica el teorema de Rolle a la misma función en \\([-1,1]\\). Comprueba las hipótesis en ambos casos.",
    "known": [
      {
        "label": "Función",
        "tex": "f(x)=x^2"
      },
      {
        "label": "Intervalo para Valor Medio",
        "tex": "[1,3]"
      },
      {
        "label": "Intervalo para Rolle",
        "tex": "[-1,1]"
      }
    ],
    "asked": "Los valores interiores de c en cada intervalo y la razón por la que se pueden aplicar los teoremas.",
    "prerequisites": [
      "Continuidad y derivabilidad",
      "Pendiente de una secante",
      "Resolver una ecuación lineal"
    ],
    "method": "Comprobar hipótesis, hallar la pendiente promedio e igualarla a la derivada; reconocer Rolle cuando los extremos tienen la misma altura.",
    "basicIntro": "Piensa en un viaje: si tu velocidad promedio fue cierta cantidad, bajo condiciones de movimiento continuo hubo un instante con esa velocidad. El Teorema del Valor Medio hace una afirmación parecida para las pendientes. Rolle es el caso especial en que empiezas y terminas a la misma altura: en algún punto interior la pendiente vale cero.",
    "diagram": null,
    "steps": [
      {
        "title": "Comprueba que el camino no se rompe",
        "why": "Los teoremas necesitan hipótesis. Verificar continuidad y derivabilidad justifica buscar un punto que iguale la pendiente promedio.",
        "explanation": "El Teorema del Valor Medio pide continuidad en el intervalo cerrado y derivabilidad en su interior. \\(x^2\\) es un polinomio: cumple ambas condiciones en cualquier intervalo real. Los extremos no necesitan tener igual altura para este teorema.",
        "formula": "f\\text{ continua en }[1,3],\\qquad f\\text{ derivable en }(1,3)",
        "question": {
          "type": "choice",
          "prompt": "¿Qué justifica las hipótesis para \\(f(x)=x^2\\)?",
          "formula": "",
          "options": [
            "Es un polinomio, continuo y derivable en todos los reales",
            "Sus extremos tienen forzosamente la misma altura",
            "Toda función dibujada cumple las hipótesis"
          ],
          "answer": "0",
          "hint": "Identifica qué tipo de función es.",
          "explain": "Un polinomio cumple continuidad y derivabilidad. Para otras funciones hay que comprobarlo, no asumirlo."
        }
      },
      {
        "title": "Calcula la pendiente promedio",
        "why": "La secante resume el cambio total. Su pendiente es el valor que debe alcanzar la derivada en algún punto interior.",
        "explanation": "La pendiente promedio divide el cambio vertical total entre el cambio horizontal. Usa las alturas de la función en los extremos, no sus derivadas.",
        "formula": "m_{\\mathrm{sec}}=\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale la pendiente promedio en [1,3]?",
          "formula": "",
          "answer": "4",
          "hint": "El cambio vertical es 8 y el horizontal es 2.",
          "explain": "La secante tiene pendiente 4. Buscamos una tangente interior paralela a ella."
        }
      },
      {
        "title": "Escribe la pendiente instantánea",
        "why": "La derivada representa la pendiente instantánea. Igualarla a la secante permite localizar el punto que garantiza el teorema.",
        "explanation": "La derivada da la pendiente en cada punto. Dos rectas con la misma pendiente son paralelas; por eso igualaremos esta función a la pendiente promedio.",
        "formula": "f(x)=x^2",
        "question": {
          "type": "expr",
          "prompt": "Escribe \\(f^{\\prime}(x)\\).",
          "formula": "",
          "answer": "2*x",
          "hint": "Aplica la regla de la potencia.",
          "explain": "La pendiente instantánea es 2x.",
          "variable": "x"
        }
      },
      {
        "title": "Localiza el punto del Valor Medio",
        "why": "El teorema garantiza un punto interior. Resolver la ecuación y revisar el intervalo son partes necesarias de la aplicación.",
        "explanation": "El teorema garantiza un punto dentro del intervalo abierto. Resolver la ecuación no basta: también verificamos su ubicación.",
        "formula": "f^{\\prime}(c)=4\\quad\\Longrightarrow\\quad 2c=4",
        "question": {
          "type": "number",
          "prompt": "¿Qué c cumple la igualdad y pertenece a (1,3)?",
          "formula": "",
          "answer": "2",
          "hint": "Divide 4 entre 2.",
          "explain": "\\(c=2\\) cumple \\(1<2<3\\). La tangente allí tiene pendiente 4, igual que la secante."
        }
      },
      {
        "title": "Reconoce el caso de Rolle",
        "why": "Rolle es el caso de pendiente promedio cero y requiere además que los extremos tengan la misma altura.",
        "explanation": "Cambiamos al intervalo \\([-1,1]\\). La continuidad y derivabilidad siguen vigentes. Además, \\(f(-1)=f(1)=1\\): los extremos están a la misma altura y la secante tiene pendiente cero.",
        "formula": "f(-1)=f(1)=1,\\qquad\\frac{f(1)-f(-1)}{1-(-1)}=0",
        "question": {
          "type": "choice",
          "prompt": "¿Por qué se puede usar Rolle en [−1,1]?",
          "formula": "",
          "options": [
            "Porque los extremos tienen igual altura y se cumplen continuidad y derivabilidad",
            "Porque toda función tiene derivada cero en el centro",
            "Porque \\(f(-1)\\) y f(1) tienen signos contrarios"
          ],
          "answer": "0",
          "hint": "Rolle requiere las hipótesis de regularidad y valores iguales en los extremos.",
          "explain": "Igual altura es la condición extra. No basta elegir un intervalo simétrico en cualquier función."
        }
      },
      {
        "title": "Encuentra la tangente horizontal",
        "why": "Con extremos a igual altura, Rolle garantiza una tangente horizontal. Resolver derivada cero encuentra su ubicación en este ejemplo.",
        "explanation": "Rolle afirma que existe un punto interior con derivada cero. En esta parábola, el punto se encuentra donde la curva cambia de bajar a subir.",
        "formula": "f^{\\prime}(c)=0\\quad\\Longrightarrow\\quad 2c=0",
        "question": {
          "type": "number",
          "prompt": "¿Cuál es el c de Rolle en \\((-1,1)\\)?",
          "formula": "",
          "answer": "0",
          "hint": "La ecuación \\(2c=0\\) tiene una única solución.",
          "explain": "\\(c=0\\) está en el interior. La tangente allí es horizontal. En [1,3] Rolle no aplica porque \\(f(1)\\ne f(3)\\)."
        }
      }
    ],
    "resultTex": "\\boxed{c_{\\mathrm{TVM}}=2\\text{ en }(1,3),\\qquad c_{\\mathrm{Rolle}}=0\\text{ en }(-1,1)}",
    "interpretation": "Valor Medio relaciona una pendiente promedio con una instantánea. Rolle añade extremos a igual altura y garantiza una tangente horizontal. Los teoremas garantizan existencia; según la función, puede haber uno o varios puntos.",
    "check": {
      "text": "Sustituimos los candidatos en la derivada y verificamos que pertenecen a los intervalos abiertos.",
      "tex": "f^{\\prime}(2)=4=\\frac{9-1}{3-1},\\quad 1<2<3;\\qquad f^{\\prime}(0)=0,\\quad -1<0<1"
    },
    "commonMistakes": [
      "Confundir f(c) con \\(f^{\\prime}\\)(c).",
      "Aplicar un teorema sin revisar continuidad o derivabilidad.",
      "Usar Rolle cuando los extremos tienen alturas diferentes.",
      "Aceptar una solución que queda fuera del intervalo abierto."
    ],
    "similar": {
      "type": "number",
      "prompt": "Aplica el Teorema del Valor Medio a \\(f(x)=x^2\\) en \\([2,6]\\). ¿Qué valor de c obtienes?",
      "formula": "f^{\\prime}(c)=\\frac{f(6)-f(2)}{6-2}",
      "answer": "4",
      "hint": "La pendiente promedio es \\(\\frac{36-4}{6-2}=8\\). Resuelve \\(2c=8\\).",
      "explain": "\\(c=4\\) está en \\((2,6)\\) y su pendiente es 8, igual que la secante."
    }
  },
  {
    "id": "differentialestimate",
    "title": "Una raíz cercana sin empezar de cero",
    "subjectId": "calculo-diferencial-integral",
    "lessonId": "higher",
    "topic": "Diferenciales",
    "seriesId": "derivada-aplicaciones",
    "number": 12,
    "source": {
      "kind": "original-equivalent",
      "reference": "Serie 2, ejercicio 2.22 (competencia equivalente)",
      "url": "https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Series/Serie2_DerivadayAplicaciones.pdf",
      "page": 5,
      "permission": "no reproduction claimed"
    },
    "prompt": "Usa diferenciales para aproximar \\(\\sqrt{9.12}\\), partiendo de un número cuya raíz conoces exactamente. Indica si la aproximación queda por arriba o por abajo del valor real.",
    "known": [
      {
        "label": "Valor que queremos aproximar",
        "tex": "\\sqrt{9.12}"
      },
      {
        "label": "Función elegida",
        "tex": "f(x)=\\sqrt{x}"
      }
    ],
    "asked": "Una aproximación lineal, su interpretación y una comprobación breve de su error.",
    "prerequisites": [
      "Raíces cuadradas",
      "Derivada de una potencia",
      "Recta tangente"
    ],
    "method": "Elegir una base cercana, multiplicar el pequeño cambio de entrada por la derivada y sumar ese cambio aproximado a la raíz conocida.",
    "basicIntro": "Ya sabes que la raíz de nueve es tres. Como 9.12 queda cerca de nueve, su raíz estará un poco arriba de tres. Los diferenciales calculan ese poquito usando la inclinación de la curva. No prometen una igualdad exacta: sustituyen un trocito de curva por su recta tangente.",
    "diagram": null,
    "steps": [
      {
        "title": "Escoge un punto conocido",
        "why": "Una base cercana y de raíz exacta permite calcular la tangente con facilidad y limita el error de aproximación.",
        "explanation": "Conviene una base cuya raíz sea exacta y que esté cerca de 9.12. Así el pequeño tramo de la recta se parece más a la curva.",
        "formula": "x_0\\text{ cerca de }9.12",
        "question": {
          "type": "choice",
          "prompt": "¿Qué base conviene usar?",
          "formula": "",
          "options": [
            "\\(x_0=9\\)",
            "\\(x_0=0\\)",
            "\\(x_0=100\\)"
          ],
          "answer": "0",
          "hint": "Busca un cuadrado perfecto cercano.",
          "explain": "Nueve tiene raíz exacta y queda a solo 0.12 del valor objetivo. En cero la derivada de √x no es finita."
        }
      },
      {
        "title": "Separa la base del cambio",
        "why": "El diferencial de entrada se mide desde la base conocida. Ese desplazamiento es el dato que recibe la aproximación lineal.",
        "explanation": "\\(dx\\) es el pequeño cambio de entrada desde la base: valor deseado menos valor conocido. No es el resultado de la raíz. Aquí el cambio es positivo.",
        "formula": "\\mathrm{d}x=9.12-9",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale dx?",
          "formula": "",
          "answer": "0.12",
          "hint": "Resta 9 de 9.12.",
          "explain": "La entrada aumenta 0.12 desde la base x₀=9."
        }
      },
      {
        "title": "Calcula la sensibilidad de la raíz",
        "why": "La derivada convierte un pequeño cambio de entrada en un cambio aproximado de salida. La regla de las potencias proporciona ese factor.",
        "explanation": "Escribe la raíz como \\(x^{1/2}\\). Al derivar, el exponente baja y se reduce en uno: \\((1/2)x^{-1/2}\\). La fórmula vale para \\(x>0\\).",
        "formula": "f(x)=x^{1/2},\\qquad x>0",
        "question": {
          "type": "choice",
          "prompt": "¿Cuál es \\(f^{\\prime}(x)\\)?",
          "formula": "",
          "options": [
            "\\(2\\sqrt{x}\\)",
            "\\(1/(2\\sqrt{x})\\)",
            "\\(1/\\sqrt{x}\\)"
          ],
          "answer": "1",
          "hint": "El factor \\(1/2\\) acompaña a x elevado a −\\(1/2\\).",
          "explain": "La derivada de √x es 1/(2√x), para x positivo."
        }
      },
      {
        "title": "Evalúa la inclinación conocida",
        "why": "La pendiente se calcula en el punto conocido; hacerlo en el objetivo desconocido eliminaría la utilidad del método.",
        "explanation": "La idea es aprovechar la raíz fácil, no calcular primero la que desconocemos. Como \\(\\sqrt9=3\\), la pendiente en la base es sencilla.",
        "formula": "f^{\\prime}(9)=\\frac{1}{2\\sqrt9}",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale \\(f^{\\prime}(9)\\)?",
          "formula": "",
          "answer": "1/6",
          "hint": "Sustituye √9=3 en el denominador.",
          "explain": "La pendiente es \\(1/6\\). Un cambio pequeño de entrada produce aproximadamente una sexta parte de cambio en la raíz."
        }
      },
      {
        "title": "Calcula el diferencial",
        "why": "El producto de pendiente y desplazamiento da el cambio que predice la tangente, no todavía el valor final de la raíz.",
        "explanation": "\\(dy\\) es el cambio que predice la recta tangente para la salida. Se obtiene multiplicando la pendiente en la base por el pequeño cambio de entrada.",
        "formula": "\\mathrm{d}y=f^{\\prime}(9)\\mathrm{d}x=\\frac16(0.12)",
        "question": {
          "type": "number",
          "prompt": "¿Cuánto vale dy?",
          "formula": "",
          "answer": "0.02",
          "hint": "Divide 0.12 entre seis.",
          "explain": "La raíz sube aproximadamente \\(0.02\\), no \\(0.12\\). La operación de raíz reduce el cambio en este punto."
        }
      },
      {
        "title": "Suma e interpreta el error",
        "why": "Sumar el cambio a la raíz conocida completa la aproximación. La concavidad indica de qué lado del valor exacto queda.",
        "explanation": "Suma el cambio aproximado a la raíz conocida. La función raíz es cóncava hacia abajo para \\(x>0\\): su tangente queda por encima de la curva. Por eso el valor calculado sobrestima ligeramente la raíz real.",
        "formula": "\\sqrt{9.12}\\approx f(9)+\\mathrm{d}y=3+0.02",
        "question": {
          "type": "number",
          "prompt": "¿Qué aproximación obtienes?",
          "formula": "",
          "answer": "3.02",
          "hint": "Suma el cambio 0.02 al valor conocido 3.",
          "explain": "\\(\\sqrt{9.12}\\approx3.02\\). Es una aproximación por exceso; la raíz real es aproximadamente 3.019934."
        }
      }
    ],
    "resultTex": "\\boxed{\\sqrt{9.12}\\approx3.02\\quad\\text{(por exceso)}}",
    "interpretation": "La aproximación usa la tangente en 9 y tiene un error menor que \\(0.0001\\). El símbolo correcto es \\(\\approx\\), no \\(=\\). Cuanto más nos alejamos de la base, más cuidado requiere esta aproximación.",
    "check": {
      "text": "Al elevar la aproximación al cuadrado obtenemos 9.1204, ligeramente mayor que 9.12. El error también se comprueba directamente calculando la raíz con precisión numérica.",
      "tex": "3.02^2=9.1204>9.12,\\qquad 0<3.02-\\sqrt{9.12}<10^{-4}"
    },
    "commonMistakes": [
      "Usar dx como si fuera el cambio exacto de la raíz.",
      "Evaluar la derivada en el valor desconocido y perder la ventaja de la base conocida.",
      "Olvidar sumar dy al valor de la función en la base.",
      "Presentar una aproximación lineal como igualdad exacta o aplicarla lejos de la base sin revisar el error."
    ],
    "similar": {
      "type": "number",
      "prompt": "Aproxima \\(\\sqrt{16.08}\\) usando la base 16 y diferenciales.",
      "formula": "f(x_0+\\mathrm{d}x)\\approx f(x_0)+f^{\\prime}(x_0)\\mathrm{d}x",
      "answer": "4.01",
      "hint": "\\(f(16)=4\\), \\(f^{\\prime}(16)=1/8\\) y \\(dx=0.08\\).",
      "explain": "\\(dy=0.08/8=0.01\\), así que \\(\\sqrt{16.08}\\approx4.01\\), también por exceso."
    }
  }
];
