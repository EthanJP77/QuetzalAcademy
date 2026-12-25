"""Original learning assets for Quetzal; no institutional question text is copied."""
from pathlib import Path
import json, math, re
ROOT=Path(__file__).resolve().parents[1]
UNITS=[]
NAMES={'algebra':'Álgebra','algebra-ga':'Álgebra y Geometría Analítica','algebra-lineal':'Álgebra lineal','calculo-geometria':'Cálculo y Geometría Analítica','calculo-diferencial-integral':'Cálculo Diferencial e Integral','calculo-integral':'Cálculo Integral','calculo-vectorial':'Cálculo Vectorial','matematicas-avanzadas':'Matemáticas avanzadas','analisis-numerico':'Análisis numérico','ecuaciones-diferenciales':'Ecuaciones diferenciales','mecanica':'Mecánica','cinematica-dinamica':'Cinemática y dinámica','estatica':'Estática','dibujo':'Dibujo y Representaciones Gráficas','estadistica':'Estadística','probabilidad':'Probabilidad'}
def C(prompt,formula,options,answer,hint,explain,optionMath=None):
    q=dict(type='choice',prompt=prompt,formula=formula,options=options,answer=str(answer),hint=hint,explain=explain)
    if optionMath:q['optionMath']=optionMath
    return q
def N(prompt,formula,answer,hint,explain,unit=None):
    q=dict(type='number',prompt=prompt,formula=formula,answer=str(answer),hint=hint,explain=explain)
    if unit:q['unit']=unit
    return q
def E(prompt,formula,answer,hint,explain):return dict(type='expr',prompt=prompt,formula=formula,answer=answer,hint=hint,explain=explain)
def U(id,title,subjects,intro,idea,basic,formula,conditions,example,steps,why,mistake,questions,viz=None,figure=None,simple=None):
    d=dict(id=id,title=title,subjectIds=subjects,subjectNames=[NAMES[s] for s in subjects],intro=intro,idea=idea,basic=basic,simple=simple or basic,alternate=basic,why=why,formula=formula,conditions=conditions,example=example,exampleSteps=steps,tag='FUNDAMENTOS',duration=8,program=title,icon='book',viz=viz,mistake=mistake,questions=questions)
    if figure:d.update(figure='./assets/figures/'+figure,figureAlt=title+'; diagrama original con magnitudes y relaciones del ejemplo.')
    assert len(questions)==3 and len(steps)>=3,id
    UNITS.append(d)

U('complexplane','Números complejos: una longitud y un giro',['algebra','algebra-ga','matematicas-avanzadas'],
 'Dos coordenadas que también pueden describir una rotación.',
 r'Un complejo \(z=a+bi\) reúne una parte real y una imaginaria. El módulo mide su distancia al origen; el argumento indica la dirección. Multiplicar complejos multiplica sus módulos y suma sus argumentos, con ángulos definidos módulo \(2\pi\).',
 r'Piensa en un punto de un mapa: primero avanzas horizontalmente y después verticalmente. El número \(3+4i\) llega al punto \((3,4)\). La letra \(i\) distingue la dirección vertical; no significa que el punto sea imposible.',
 r'z=a+bi,\quad |z|=\sqrt{a^2+b^2},\quad z=r(\cos\theta+i\sin\theta)',
 r'Para \(z\ne0\), usa \(\operatorname{atan2}(b,a)\) para respetar el cuadrante. El argumento del cero no está definido.',
 r'Ubica \(z=-3+3i\), calcula su longitud y reconoce su cuadrante antes de elegir el ángulo.',
 [('Lee las coordenadas',r'(a,b)=(-3,3)'),('Calcula la longitud',r'|z|=\sqrt{9+9}=3\sqrt2'),('Reconoce la dirección',r'\arg z=\frac{3\pi}{4}\pmod{2\pi}')],
 r'La forma polar separa tamaño y orientación. Por eso permite entender potencias como giros repetidos.',
 r'Usar únicamente \(\arctan(b/a)\) puede colocar el punto en un cuadrante equivocado.',[
 C(r'¿Qué cambia al multiplicar un complejo por \(i\)?',r'i=\cos(\pi/2)+i\sin(\pi/2)', ['La longitud se duplica','Se rota un cuarto de vuelta antihorario','Se vuelve real'],1,'Observa el módulo y el ángulo del multiplicador.',r'El módulo de \(i\) es \(1\) y su ángulo es \(\pi/2\): conserva la longitud y gira \(90^\circ\).'),
 N('Calcula el módulo del complejo.',r'z=5-12i',13,'Forma un triángulo rectángulo con las dos componentes.',r'\(|z|=\sqrt{5^2+(-12)^2}=13\).'),
 C('¿Cuál es el producto?',r'(1+i)(1-i)', [r'\(2\)',r'\(0\)',r'\(2i\)'],0,r'Recuerda \(i^2=-1\).',r'Los términos imaginarios se cancelan: \((1+i)(1-i)=1-i^2=2\).')],viz='complex',figure='math-complex.svg')

U('polynomialroots','Raíces, factores y multiplicidad',['algebra','algebra-ga'],
 'Encontrar un cero es descubrir una pieza del polinomio.',
 r'Una raíz \(r\) satisface \(p(r)=0\). El teorema del factor conecta esa comprobación con la división: \(x-r\) divide exactamente a \(p(x)\). La multiplicidad cuenta cuántas veces aparece ese factor; ayuda a interpretar si la gráfica cruza o toca el eje.',
 r'Imagina un producto de piezas. Si una pieza vale cero, todo el producto vale cero. En \((x-2)(x+1)\), basta que \(x=2\) o \(x=-1\) para apagar todo el producto.',
 r'p(r)=0\iff p(x)=(x-r)q(x)',
 r'El teorema vale sobre un campo de coeficientes. En los reales, una multiplicidad par suele tocar y una impar cruzar el eje; esto describe el signo local de un polinomio real no nulo.',
 r'Factoriza \(p(x)=x^2-x-6\) buscando dos números cuyo producto sea \(-6\) y suma \(-1\).',
 [('Busca los dos números',r'(-3)(2)=-6,\quad -3+2=-1'),('Escribe los factores',r'p(x)=(x-3)(x+2)'),('Comprueba los ceros',r'p(3)=0,\quad p(-2)=0')],
 r'Factorizar hace visibles las soluciones de una ecuación sin dividir por una expresión que podría valer cero.',
 r'De \(x-r\) no se obtiene la raíz \(-r\): el signo del factor debe resolverse.',[
 C('¿Cuál es una raíz doble?',r'p(x)=(x-1)^2(x+4)', [r'\(-4\)',r'\(1\)',r'\(2\)'],1,'Identifica el factor elevado al cuadrado.',r'El factor \((x-1)\) aparece dos veces, por eso \(1\) tiene multiplicidad dos.'),
 E('Expande el producto y escribe un polinomio equivalente.',r'(x-4)(x+2)','x^2-2*x-8','Multiplica cada término por los dos términos del otro factor.',r'\((x-4)(x+2)=x^2+2x-4x-8=x^2-2x-8\).'),
 C(r'Si \(p(3)=0\), ¿qué se puede asegurar?',r'p(x)\in\mathbb R[x]', [r'\(x+3\) divide a \(p\)',r'\(x-3\) divide a \(p\)','Todas las raíces son reales'],1,'Usa el teorema del factor.',r'El cero \(3\) produce el factor \(x-3\). No determina el resto de las raíces.')])

U('gausssystems','Sistemas: transformar sin perder soluciones',['algebra','algebra-lineal','algebra-ga'],
 'Dos condiciones simultáneas, una misma solución.',
 r'Un sistema lineal exige satisfacer todas las ecuaciones a la vez. Intercambiar filas, multiplicar una fila por un escalar no nulo o sumarle un múltiplo de otra conserva las soluciones. La eliminación busca una forma escalonada para despejar desde la última ecuación.',
 r'Dos compras pueden darte dos pistas sobre los precios. No eliges una pista: necesitas que ambos precios expliquen las dos compras. Restar una compra de otra puede eliminar un producto y revelar el otro.',
 r'A\mathbf x=\mathbf b,\qquad \det\!\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc',
 r'Las operaciones elementales deben aplicarse a toda la fila aumentada, incluido el término independiente. Un determinante no nulo garantiza solución única en un sistema cuadrado.',
 r'Resuelve las dos ecuaciones \(x+y=7\) y \(2x-y=2\) mediante una suma de filas.',
 [('Representa el sistema',r'\left[\begin{array}{cc|c}1&1&7\\2&-1&2\end{array}\right]'),('Elimina una incógnita',r'(x+y)+(2x-y)=9\Rightarrow3x=9'),('Recupera la otra',r'x=3,\qquad y=7-3=4')],
 r'Cada transformación debe ser reversible. Esa reversibilidad explica por qué las soluciones se conservan.',
 r'Una fila \(0=5\) significa incompatibilidad; no es una incógnita libre.',[
 C('¿Qué representa esta fila al terminar la eliminación?',r'[\,0\quad0\mid4\,]', ['Infinitas soluciones','Una variable libre','Ninguna solución'],2,r'Lee la igualdad que expresa la fila.',r'La fila exige \(0=4\), una contradicción: el sistema es incompatible.'),
 N(r'Encuentra la incógnita \(x\).',r'x+y=9,\qquad x-y=3',6,'Suma las ecuaciones para cancelar la otra incógnita.',r'Al sumar: \(2x=12\), de modo que \(x=6\).'),
 C('¿Qué operación siempre conserva las soluciones?',r'R_2\leftarrow R_2+3R_1', ['Sumar solo los coeficientes y dejar el término independiente','Aplicarla a todos los elementos de la fila aumentada','Multiplicar una fila por cero'],1,'Una ecuación incluye también el lado derecho.',r'Se transforma la igualdad completa. Modificar solo un lado suele producir otro sistema.')],viz='linear')

U('vectorprojection','Vectores: dirección, producto escalar y proyección',['algebra-ga','calculo-geometria','algebra-lineal','estatica','mecanica'],
 'Medir cuánto de una flecha apunta en la dirección de otra.',
 r'Un vector reúne componentes, no solo una longitud. El producto escalar combina dos vectores y permite encontrar ángulos o perpendicularidad. La proyección separa la parte de un vector que va en una dirección elegida de la parte perpendicular a ella.',
 r'Si caminas en diagonal junto a una pared, parte de tu movimiento va a lo largo de la pared y otra parte te aleja de ella. Proyectar es quedarte con la primera parte. La pared funciona como la dirección de referencia.',
 r'\mathbf u\cdot\mathbf v=\|\mathbf u\|\|\mathbf v\|\cos\theta,\qquad\operatorname{proj}_{\mathbf v}\mathbf u=\frac{\mathbf u\cdot\mathbf v}{\mathbf v\cdot\mathbf v}\mathbf v',
 r'La dirección de proyección debe ser un vector no nulo. Una componente escalar puede ser negativa; una norma nunca lo es.',
 r'Proyecta \(\mathbf u=(3,4)\) sobre la dirección \(\mathbf v=(1,0)\).',
 [('Calcula el producto escalar',r'\mathbf u\cdot\mathbf v=3'),('Divide entre la longitud al cuadrado',r'\frac{\mathbf u\cdot\mathbf v}{\mathbf v\cdot\mathbf v}=\frac31=3'),('Reconstruye el vector proyectado',r'\operatorname{proj}_{\mathbf v}\mathbf u=3(1,0)=(3,0)')],
 r'La diferencia entre el vector y su proyección es perpendicular a la dirección elegida; puedes comprobarlo con otro producto escalar.',
 r'No confundas la componente escalar con el vector proyectado: uno es un número y el otro tiene dirección.',[
 C('Dos vectores no nulos son perpendiculares si…',r'\mathbf u,\mathbf v\ne\mathbf0',['Tienen la misma norma','Su producto escalar es cero','Su suma es cero'],1,r'En un ángulo recto, el coseno vale cero.',r'\(\mathbf u\cdot\mathbf v=\|\mathbf u\|\|\mathbf v\|\cos\theta=0\) implica un ángulo recto.'),
 N('Calcula el producto escalar.',r'\mathbf u=(2,-1,3),\qquad\mathbf v=(4,2,0)',6,'Multiplica las componentes correspondientes y suma.',r'\(2(4)+(-1)(2)+3(0)=8-2=6\).'),
 C('¿Qué cantidad siempre es no negativa?',r'\mathbf u\in\mathbb R^3',[r'\(\mathbf u\cdot\mathbf v\)',r'Una componente de \(\mathbf u\)',r'\(\|\mathbf u\|\)'],2,'Piensa en una distancia.',r'La norma es una longitud. Las componentes y los productos escalares pueden tener signo.')],viz='field',figure='math-projection.svg')

U('conicgeometry','Cónicas: reconocer la forma desde la ecuación',['calculo-geometria','algebra-ga','dibujo'],
 'Los cuadrados y sus signos cuentan una historia geométrica.',
 r'Una cónica puede describirse como un conjunto de puntos. En la forma ordinaria de una elipse, los denominadores son los cuadrados de sus semiejes. Completar cuadrados permite localizar su centro; los coeficientes no deben confundirse con longitudes.',
 r'Una elipse es como un círculo estirado en una dirección. Su centro indica desde dónde mides. En la ecuación, el denominador mayor señala la dirección más larga, pero hay que sacar raíz para conocer esa longitud.',
 r'\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1',
 r'Para una elipse real no degenerada, ambos denominadores son positivos. Esta forma supone ejes paralelos a los coordenados; una rotación requiere tratar el término cruzado.',
 r'Interpreta la elipse \((x-2)^2/25+(y+1)^2/9=1\).',
 [('Lee el centro con sus signos',r'C=(2,-1)'),('Obtén las longitudes',r'a=\sqrt{25}=5,\qquad b=\sqrt9=3'),('Ubica los vértices horizontales',r'(2\pm5,-1)=(-3,-1),\ (7,-1)')],
 r'Leer primero el centro y después las longitudes evita dibujar una figura correcta en una posición equivocada.',
 r'El denominador \(25\) no es el semieje: el semieje mide \(5\).',[
 C('¿Cuál es el centro de la elipse?',r'\frac{(x+3)^2}{16}+\frac{(y-2)^2}{9}=1',[r'\((3,-2)\)',r'\((-3,2)\)',r'\((16,9)\)'],1,'Compara con los desplazamientos de la forma ordinaria.',r'La ecuación usa \(x-(-3)\) y \(y-2\): el centro es \((-3,2)\).'),
 N('Calcula la longitud del eje mayor.',r'\frac{x^2}{36}+\frac{y^2}{16}=1',12,'Un eje completo mide dos veces su semieje.',r'El mayor semieje es \(\sqrt{36}=6\); el eje mayor mide \(12\).'),
 C('¿Qué cambio convierte este patrón en hipérbola?',r'\frac{x^2}{a^2}+\frac{y^2}{b^2}=1',['Cambiar la suma entre cuadrados por una resta','Hacer iguales los denominadores positivos','Trasladar el centro'],0,'Observa los signos de los dos términos cuadráticos.',r'Con denominadores positivos, una diferencia igual a uno describe una hipérbola no degenerada.')],figure='math-conics.svg')

U('vectorbases','Bases: coordenadas para describir un espacio',['algebra-lineal','matematicas-avanzadas'],
 'Elegir direcciones suficientes, sin repetir información.',
 r'Una base es un conjunto de vectores linealmente independientes que genera el espacio. Cada vector tiene una representación única en esa base. Cambiar de base cambia las coordenadas del objeto, pero no el objeto geométrico.',
 r'En una ciudad puedes dar indicaciones usando norte y este o usando dos calles oblicuas. El destino es el mismo: cambian las instrucciones. Las dos direcciones elegidas deben permitir llegar a cualquier punto del plano.',
 r'\mathbf v=c_1\mathbf b_1+\cdots+c_n\mathbf b_n,\qquad[\mathbf v]_B=(c_1,\ldots,c_n)',
 r'Una base de un espacio de dimensión \(n\) tiene exactamente \(n\) vectores. La independencia y la generación son ambas necesarias.',
 r'Expresa \(\mathbf v=(5,3)\) en la base \(B=((1,0),(1,1))\).',
 [('Escribe la combinación buscada',r'(5,3)=c_1(1,0)+c_2(1,1)'),('Iguala componentes',r'c_1+c_2=5,\qquad c_2=3'),('Lee las nuevas coordenadas',r'c_1=2,\qquad[\mathbf v]_B=(2,3)')],
 r'La unicidad permite representar operaciones geométricas mediante matrices sin perder información.',
 r'Dos vectores distintos pueden ser dependientes: ser distintos no los convierte en una base.',[
 C(r'¿Qué pareja es una base de \(\mathbb R^2\)?',r'B=(\mathbf b_1,\mathbf b_2)',[r'\((1,0),(2,0)\)',r'\((1,1),(2,2)\)',r'\((1,0),(1,1)\)'],2,'Comprueba si una dirección es múltiplo de la otra.',r'La tercera pareja tiene determinante \(1\), por lo que sus vectores son independientes y generan el plano.'),
 N('Halla la segunda coordenada en la base indicada.',r'\mathbf v=(7,4),\quad B=((1,0),(1,1))',4,'La segunda componente cartesiana depende solo del segundo vector de la base.',r'\((7,4)=3(1,0)+4(1,1)\): la segunda coordenada es \(4\).'),
 C('Si cambia la base, ¿qué puede cambiar sin cambiar el vector geométrico?',r'\mathbf v\in V',['Sus coordenadas','El punto de llegada del vector','La dimensión del espacio'],0,'Distingue el objeto de su descripción.',r'Las coordenadas dependen de la base; el vector y la dimensión del espacio no cambian por elegir otra base.')],viz='linear')

U('lineartransform','Transformaciones lineales: mover una malla',['algebra-lineal','matematicas-avanzadas'],
 'Una matriz se comprende observando qué hace a las direcciones básicas.',
 r'Una transformación lineal conserva sumas y multiplicación por escalares. Las columnas de su matriz son las imágenes de los vectores de la base. En el plano, el valor absoluto del determinante expresa el factor de cambio de área; su signo registra la orientación.',
 r'Dibuja una malla sobre una liga y estírala de forma uniforme. Para saber qué le ocurre a toda la malla, basta saber hacia dónde fueron dos flechas básicas. Una traslación pura no cumple esta regla porque mueve el origen.',
 r'T(\mathbf x)=A\mathbf x,\qquad T(a\mathbf u+b\mathbf v)=aT(\mathbf u)+bT(\mathbf v)',
 r'La matriz depende de las bases elegidas. La regla del área con determinante se aplica a transformaciones lineales del plano; el factor de área es su valor absoluto.',
 r'Aplica el estiramiento \(A=\operatorname{diag}(2,3)\) al vector \((1,2)\).',
 [('Reconoce las imágenes básicas',r'A\mathbf e_1=(2,0),\quad A\mathbf e_2=(0,3)'),('Combina las columnas',r'A(1,2)^T=(2,0)^T+2(0,3)^T'),('Lee imagen y área',r'T(1,2)=(2,6),\qquad|\det A|=6')],
 r'La imagen de una base determina la transformación completa; observar la malla hace visible esta propiedad.',
 r'Una matriz con determinante cero puede ser lineal, pero pierde dimensión y no tiene inversa cuadrada.',[
 C('¿Qué condición debe cumplir toda transformación lineal?',r'T:V\to W',[r'\(T(\mathbf0)=\mathbf0\)','Preservar todas las longitudes','Tener determinante positivo'],0,'Aplica la regla de multiplicación por el escalar cero.',r'\(T(0\mathbf v)=0T(\mathbf v)=\mathbf0\). La linealidad no exige conservar longitudes.'),
 N('Calcula el factor de cambio de área.',r'A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}',6,'Primero calcula el determinante y después toma su valor absoluto.',r'\(\det A=-6\): invierte orientación y multiplica las áreas por \(6\).'),
 C('¿Qué expresan las columnas de la matriz?',r'A=[\,\mathbf a_1\ \mathbf a_2\,]',['Las imágenes de los vectores básicos','Las raíces del determinante','Las coordenadas de cualquier vector sin transformarlo'],0,r'Calcula \(A\mathbf e_1\) y \(A\mathbf e_2\).',r'Las columnas son \(T(\mathbf e_1)\) y \(T(\mathbf e_2)\), en las bases usadas.')],viz='linear')

U('eigenvectors','Valores propios: direcciones que se conservan',['algebra-lineal','ecuaciones-diferenciales','matematicas-avanzadas'],
 'Algunas flechas cambian de tamaño sin cambiar de línea.',
 r'Un vector propio no nulo conserva su línea de dirección bajo una transformación: su imagen es un múltiplo suyo. El valor propio mide ese factor. Para encontrar candidatos se resuelve la ecuación característica; después hay que obtener vectores no nulos del núcleo correspondiente.',
 r'Imagina estirar una hoja solo de izquierda a derecha. Una flecha horizontal se alarga; una vertical puede quedarse igual. Esas flechas tienen direcciones especiales. Una flecha diagonal generalmente cambia también de dirección.',
 r'A\mathbf v=\lambda\mathbf v,\quad\mathbf v\ne\mathbf0,\qquad\det(A-\lambda I)=0',
 r'Los valores propios pueden ser complejos aun si la matriz es real. Una matriz no siempre tiene una base de vectores propios.',
 r'Encuentra los valores propios de \(A=\operatorname{diag}(2,5)\) y una dirección para cada uno.',
 [('Plantea el determinante',r'\det(A-\lambda I)=(2-\lambda)(5-\lambda)'),('Obtén los valores',r'\lambda_1=2,\qquad\lambda_2=5'),('Comprueba las direcciones',r'A(1,0)^T=2(1,0)^T,\quad A(0,1)^T=5(0,1)^T')],
 r'Las direcciones propias separan comportamientos de un sistema lineal y ayudan a estudiar su evolución.',
 r'El vector cero no se admite como vector propio: cumpliría la igualdad para cualquier valor.',[
 C('¿Por qué se exige un vector propio no nulo?',r'A\mathbf v=\lambda\mathbf v',['Para poder dividir entre sus componentes','Porque el cero cumpliría la igualdad con cualquier valor','Porque todas sus componentes deben ser positivas'],1,'Prueba sustituir el vector cero.',r'\(A\mathbf0=\lambda\mathbf0\) siempre; esa igualdad no identifica una dirección especial.'),
 N(r'Si \(A\mathbf v=(12,0)\), encuentra el valor propio asociado.',r'\mathbf v=(3,0),\quad A\mathbf v=\lambda\mathbf v',4,'Compara la componente no nula de la imagen con la del vector.',r'\((12,0)=4(3,0)\), por lo que \(\lambda=4\).'),
 C(r'Una matriz real tiene un valor propio \(-2\). ¿Qué ocurre en su dirección propia?',r'A\mathbf v=-2\mathbf v',['La longitud se reduce a la mitad','La imagen es perpendicular al vector','La longitud se duplica y el sentido se invierte'],2,'Separa el tamaño del factor y su signo.',r'El módulo del factor es \(2\) y el signo negativo invierte el sentido.')],viz='linear')

U('orthogonalprojection','Ortogonalidad: separar información independiente',['algebra-lineal','estadistica'],
 'Descomponer una señal o un vector sin contar dos veces la misma dirección.',
 r'En un espacio con producto interno, dos vectores ortogonales tienen producto interno cero. Una base ortonormal combina perpendicularidad con norma uno. En ella, cada coeficiente de un vector se obtiene con una proyección escalar; Gram–Schmidt construye estas direcciones restando proyecciones.',
 r'Para ubicar algo en una habitación, puedes medir cuánto se mueve a lo largo de una pared y cuánto a lo largo de la otra. Como las paredes son perpendiculares, una medida no repite la otra. Normalizar es usar una regla del mismo tamaño en cada dirección.',
 r'\mathbf v=\sum_i\langle\mathbf v,\mathbf q_i\rangle\mathbf q_i,\qquad\langle\mathbf q_i,\mathbf q_j\rangle=\delta_{ij}',
 r'La expansión requiere una base ortonormal del espacio considerado. Antes de normalizar un residuo de Gram–Schmidt, comprueba que no sea el vector cero.',
 r'Ortogonaliza \(\mathbf v_2=(1,1)\) respecto a \(\mathbf q_1=(1,0)\).',
 [('Obtén la proyección',r'\langle\mathbf v_2,\mathbf q_1\rangle\mathbf q_1=(1,0)'),('Réstala',r'\mathbf u_2=(1,1)-(1,0)=(0,1)'),('Normaliza el residuo',r'\|\mathbf u_2\|=1,\qquad\mathbf q_2=(0,1)')],
 r'Restar lo que ya está en una dirección deja únicamente la información nueva perpendicular a ella.',
 r'Normalizar cada vector por separado no los vuelve ortogonales.',[
 C('¿Qué significa ortonormal?',r'\{\mathbf q_i\}', ['Solo que todos son distintos','Que son ortogonales y tienen norma uno','Que sus componentes son enteras'],1,'El nombre combina dos propiedades.',r'Orto indica perpendicularidad; normal indica norma igual a uno.'),
 N('Obtén el coeficiente de proyección sobre la primera dirección.',r'\mathbf v=(7,-2),\qquad\mathbf q_1=(1,0)',7,'Usa el producto escalar con la dirección unitaria.',r'\(\langle(7,-2),(1,0)\rangle=7\).'),
 C('Si Gram–Schmidt produce un residuo cero, ¿qué significa?',r'\mathbf u_k=\mathbf0',['Que el vector nuevo ya estaba generado por los anteriores','Que hay que dividir entre cero','Que todos los vectores son perpendiculares'],0,'El residuo es lo que queda tras quitar las proyecciones.',r'Un residuo nulo indica dependencia respecto a las direcciones previas; no debe normalizarse.')],figure='math-projection.svg')

U('accumulation','Integral definida: sumar cambios pequeños',['calculo-integral','calculo-diferencial-integral'],
 'De una rapidez instantánea a una cantidad acumulada.',
 r'La integral definida suma contribuciones con signo. Si la función representa rapidez de acumulación, su integral produce el cambio total. El teorema fundamental permite calcularla mediante una antiderivada y también relaciona la derivada de una acumulación con su integrando.',
 r'Una llave puede llenar un depósito a distintas velocidades. En un segundo entra un poco de agua; en el siguiente, otro poco. Sumar todos esos pequeños aportes da el volumen añadido. Una integral organiza esa suma cuando los intervalos se hacen muy pequeños.',
 r'\int_a^b f(x)\,dx=F(b)-F(a),\qquad F\prime=f',
 r'Esta forma del teorema se usa cuando la función es continua en el intervalo. Una integral puede ser negativa; el área geométrica total requiere tratar el signo.',
 r'Una tasa de entrada es \(q(t)=2t\) litros por minuto, durante los primeros tres minutos.',
 [('Identifica qué se acumula',r'\Delta V=\int_0^3 2t\,dt'),('Encuentra una antiderivada',r'F(t)=t^2'),('Evalúa los extremos',r'\Delta V=F(3)-F(0)=9\ \mathrm L')],
 r'Las unidades también se acumulan: una tasa por unidad de tiempo multiplicada por tiempo produce una cantidad.',
 r'No sustituyas simplemente el extremo superior en el integrando; necesitas una antiderivada y una resta.',[
 C('Si integras velocidad con signo respecto al tiempo, obtienes…',r'\int_{t_0}^{t_1}v(t)\,dt',['La rapidez máxima','El desplazamiento','Siempre la distancia recorrida'],1,'Los movimientos en sentidos opuestos aportan signos opuestos.',r'La integral de la velocidad es desplazamiento. La distancia integra el valor absoluto de la velocidad.'),
 N('Evalúa la integral definida.',r'\int_0^2 3x^2\,dx',8,'Una antiderivada es una potencia cúbica.',r'\([x^3]_0^2=8-0=8\).'),
 C('¿Qué resta exige el teorema fundamental?',r'F\prime(x)=f(x)',[r'\(F(b)-F(a)\)',r'\(f(b)-f(a)\)',r'\(F(b)+F(a)\)'],0,'Se evalúa una antiderivada en los dos límites.',r'El cambio acumulado es \(F(b)-F(a)\), con el orden de los límites.')],viz='integral',figure='math-integral.svg')

U('substitutionintegral','Sustitución: reconocer una función y su cambio',['calculo-integral','calculo-diferencial-integral'],
 'Deshacer la regla de la cadena con una variable útil.',
 r'La sustitución busca una función interior y su diferencial dentro del integrando. Cambiar la variable transforma la integral completa: expresión, diferencial y, en una integral definida, límites. No basta con renombrar una letra.',
 r'Imagina cambiar de regla para medir algo: ahora cada nueva unidad reúne varias de las antiguas. Debes convertir también cuánto avanzas. La sustitución hace ese cambio de escala y después calcula con una expresión más sencilla.',
 r'u=g(x),\quad du=g\prime(x)\,dx,\qquad\int f(g(x))g\prime(x)\,dx=\int f(u)\,du',
 r'Comprueba que el cambio y su diferencial cubran el integrando. Si cambias a la nueva variable, no mezcles límites o términos de la anterior.',
 r'Integra \(2x\cos(x^2)\) identificando el cuadrado interior.',
 [('Elige el interior y su cambio',r'u=x^2,\qquad du=2x\,dx'),('Transforma la integral',r'\int2x\cos(x^2)\,dx=\int\cos u\,du'),('Integra y regresa',r'\sin u+C=\sin(x^2)+C')],
 r'La derivada de la respuesta debe reconstruir el integrando. Esa comprobación detecta factores omitidos.',
 r'Cambiar la función interior sin convertir el diferencial suele perder un factor.',[
 C('¿Qué sustitución simplifica de inmediato la integral?',r'\int 3x^2 e^{x^3}\,dx',[r'\(u=x^3\)',r'\(u=e^x\)',r'\(u=3x\)'],0,'Busca una función cuya derivada acompañe al exponencial.',r'Con \(u=x^3\), el diferencial \(du=3x^2dx\) está completo.'),
 N('Evalúa usando sustitución y límites consistentes.',r'\int_0^1 2x(x^2+1)\,dx',1.5,r'Usa \(u=x^2+1\); los límites nuevos son \(1\) y \(2\).',r'\(\int_1^2u\,du=[u^2/2]_1^2=3/2\).'),
 C(r'Si \(u=x^2+1\), ¿qué diferencial corresponde?',r'u=x^2+1',[r'\(du=2x\,dx\)',r'\(du=x\,dx\)',r'\(du=(x^2+1)\,dx\)'],0,'Deriva la relación que elegiste.',r'La regla de la potencia da \(du=2x\,dx\); la constante no aporta cambio.')])

U('parts','Integración por partes: repartir el trabajo',['calculo-integral','calculo-diferencial-integral'],
 'Elegir qué derivar y qué integrar.',
 r'La integración por partes nace de la regla del producto. Cambia una integral de un producto por un término de frontera y otra integral. Es útil cuando derivar una parte la simplifica y la otra se puede integrar.',
 r'Piensa que dos factores comparten una tarea. Podemos pedir a uno que se vuelva más simple mediante una derivada y al otro que aporte una antiderivada. La fórmula lleva una resta para que el intercambio conserve exactamente el resultado.',
 r'\int u\,dv=uv-\int v\,du',
 r'Elige una parte integrable y comprueba que la integral restante sea realmente más manejable. En integrales definidas, también evalúa el producto en los extremos.',
 r'Calcula \(\int x e^x\,dx\), tomando el factor polinómico como la parte que derivarás.',
 [('Elige y transforma',r'u=x,\ du=dx,\quad dv=e^x dx,\ v=e^x'),('Aplica el intercambio',r'\int xe^x dx=xe^x-\int e^x dx'),('Completa y comprueba',r'\int xe^x dx=(x-1)e^x+C')],
 r'Derivar la respuesta permite ver cómo el término añadido por la regla del producto queda compensado.',
 r'La integral restante se resta. Un signo más cambia la derivada de la respuesta.',[
 C(r'¿Qué elección simplifica \(\int x\sin x\,dx\)?',r'\int x\sin x\,dx',[r'\(u=x,\ dv=\sin x\,dx\)',r'\(u=\sin x,\ dv=x\,dx\)',r'\(u=x\sin x,\ dv=0\)'],0,'Derivar una potencia de grado uno la convierte en constante.',r'La primera elección reduce el factor polinómico a \(du=dx\) y permite integrar el seno.'),
 N('Evalúa la integral.',r'\int_0^1 x e^x\,dx',1,r'Usa la antiderivada \((x-1)e^x\).',r'\([(x-1)e^x]_0^1=0-(-1)=1\).'),
 C('¿Cuál es la antiderivada correcta?',r'\int x\cos x\,dx',[r'\(x\sin x-\cos x+C\)',r'\(x\sin x+\cos x+C\)',r'\(x\cos x+C\)'],1,'Deriva cada propuesta o aplica la fórmula por partes.',r'La derivada de \(x\sin x+\cos x\) es \(\sin x+x\cos x-\sin x=x\cos x\).')])

U('geometricseries','Series: cuándo una suma infinita tiene valor',['calculo-integral','calculo-diferencial-integral','matematicas-avanzadas'],
 'La clave está en el comportamiento de las sumas parciales.',
 r'Una serie converge cuando sus sumas parciales se aproximan a un número finito. En una serie geométrica, cada término se obtiene multiplicando el anterior por la misma razón. Si la razón tiene módulo menor que uno, las contribuciones disminuyen lo suficiente para que la suma converja.',
 r'Avanza la mitad de una distancia, luego la cuarta parte y después la octava. Sigues añadiendo tramos, pero todos juntos se acercan a una distancia finita. Tener infinitos términos no obliga a obtener una suma infinita.',
 r'\sum_{n=0}^{\infty}ar^n=\frac a{1-r},\qquad |r|<1',
 r'La condición de módulo menor que uno es indispensable. Que los términos tiendan a cero es necesario para converger, pero no basta para una serie cualquiera.',
 r'Suma \(3+3/2+3/4+\cdots\) identificando el primer término y la razón.',
 [('Reconoce el patrón',r'a=3,\quad r=\frac12'),('Comprueba convergencia',r'|r|=\frac12<1'),('Calcula la suma',r'S=\frac3{1-1/2}=6')],
 r'El resultado surge del límite de una fórmula finita para las sumas parciales; no de operar informalmente con infinito.',
 r'No uses la fórmula de suma infinita cuando la razón tenga módulo mayor o igual a uno.',[
 C('¿Cuál serie geométrica converge?',r'\sum_{n=0}^{\infty}r^n',[r'\(r=2\)',r'\(r=-1\)',r'\(r=-1/2\)'],2,'El signo puede alternar; la condición depende del módulo.',r'\(|-1/2|<1\); alternar signos no impide la convergencia geométrica.'),
 N('Encuentra la suma infinita.',r'5+1+\frac15+\cdots',6.25,'El cociente entre términos consecutivos es un quinto.',r'\(S=5/(1-1/5)=25/4=6.25\).'),
 C('Si los términos de una serie tienden a cero, ¿qué concluyes?',r'a_n\to0',['Que siempre converge','Que todavía hace falta otro criterio','Que siempre diverge'],1,'La serie armónica es un contraejemplo importante.',r'La condición es necesaria, no suficiente. Por ejemplo, \(\sum1/n\) diverge aunque sus términos tienden a cero.')])

U('gradient','Gradiente: la dirección de mayor subida',['calculo-vectorial','calculo-integral','matematicas-avanzadas'],
 'Un mapa de pendientes alrededor de un punto.',
 r'El gradiente reúne las derivadas parciales de una función escalar. Su producto escalar con una dirección unitaria da la derivada direccional. Cuando el gradiente no es cero, apunta hacia el aumento más rápido y es perpendicular a la curva de nivel que pasa por el punto.',
 r'Imagina una colina vista desde arriba. Puedes caminar en muchas direcciones, pero unas suben más que otras. Una flecha en el suelo puede decirte hacia dónde comenzar a subir más deprisa: esa flecha es el gradiente.',
 r'\nabla f=(f_x,f_y),\qquad D_{\mathbf u}f=\nabla f\cdot\mathbf u,\quad\|\mathbf u\|=1',
 r'La fórmula de derivada direccional requiere diferenciabilidad y una dirección unitaria. En un punto de gradiente cero, no hay una dirección de aumento de primer orden privilegiada.',
 r'Analiza \(f(x,y)=x^2+y^2\) en el punto \((1,2)\).',
 [('Deriva respecto a cada variable',r'f_x=2x,\qquad f_y=2y'),('Evalúa el vector',r'\nabla f(1,2)=(2,4)'),('Mide la máxima rapidez de aumento',r'\max_{\|\mathbf u\|=1}D_{\mathbf u}f=\|(2,4)\|=\sqrt{20}')],
 r'El producto escalar compara la dirección elegida con el gradiente; su máximo aparece cuando ambos apuntan igual.',
 r'Una derivada parcial mantiene fija la otra variable. No se deriva toda variable como si dependiera de la primera.',[
 C('En un punto regular, el gradiente es…',r'f(x,y)=c',['Tangente a la curva de nivel','Perpendicular a la curva de nivel','Siempre horizontal'],1,'A lo largo de una curva de nivel no cambia el valor de la función.',r'La variación tangencial es cero; por eso la tangente tiene producto escalar cero con el gradiente.'),
 N('Calcula la derivada direccional.',r'f=x^2+3y^2,\quad P=(2,1),\quad\mathbf u=(1,0)',4,'Obtén el gradiente y toma el producto escalar con la dirección unitaria.',r'\(\nabla f(2,1)=(4,6)\) y \((4,6)\cdot(1,0)=4\).'),
 C(r'¿Qué debes hacer antes de usar una dirección dada como \((3,4)\)?',r'D_{\mathbf u}f=\nabla f\cdot\mathbf u',[r'Normalizarla a \((3/5,4/5)\)','Elevar sus componentes al cuadrado','Cambiar el signo de ambas'],0,'La rapidez por unidad de distancia usa una dirección de norma uno.',r'\(\|(3,4)\|=5\); dividir entre cinco evita medir el cambio por un paso de longitud cinco.')],viz='field',figure='math-gradient.svg')

U('doubleintegral','Integrales dobles: acumular sobre una región',['calculo-vectorial','matematicas-avanzadas'],
 'Una cuadrícula de pequeñas contribuciones de área.',
 r'Una integral doble acumula una densidad sobre una región del plano. En una región rectangular, una función continua puede integrarse de forma iterada en cualquier orden. Si cambias de coordenadas, el elemento de área también cambia mediante un jacobiano.',
 r'Divide una placa en cuadritos pequeños. Multiplica el área de cada cuadrito por la densidad que tiene ahí y suma. Al hacer los cuadritos cada vez más pequeños obtienes la masa de la placa, aunque la densidad cambie.',
 r'\iint_R f(x,y)\,dA=\int_a^b\int_c^d f(x,y)\,dy\,dx',
 r'La igualdad mostrada supone una región rectangular y, por ejemplo, una función continua. En una región general, los límites interiores pueden depender de la variable exterior.',
 r'Integra \(f(x,y)=x+y\) en el rectángulo \(0\le x\le2\), \(0\le y\le1\).',
 [('Describe la región',r'R=[0,2]\times[0,1]'),('Integra primero por franjas verticales',r'\int_0^1(x+y)\,dy=x+\frac12'),('Acumula las franjas',r'\int_0^2\left(x+\frac12\right)dx=3')],
 r'Escribir la región antes de integrar evita elegir límites que acumulen sobre otra figura.',
 r'En coordenadas polares, omitir el factor radial cambia el área y el resultado.',[
 C('¿Qué representa integrar una densidad superficial?',r'\sigma(x,y)\ [\mathrm{kg/m^2}]',['Una masa','Una fuerza','Una densidad media sin dividir'],0,'Multiplica las unidades de densidad por las de área.',r'\(\mathrm{kg/m^2}\) por \(\mathrm{m^2}\) da \(\mathrm{kg}\): se obtiene masa.'),
 N('Evalúa la integral sobre el rectángulo.',r'\int_0^2\int_0^3 2\,dy\,dx',12,'La función es constante: multiplica por el área.',r'El rectángulo tiene área \(6\); la acumulación es \(2(6)=12\).'),
 C('¿Cuál es el elemento de área polar?',r'x=r\cos\theta,\quad y=r\sin\theta',[r'\(dr\,d\theta\)',r'\(r\,dr\,d\theta\)',r'\(r^2\,dr\,d\theta\)'],1,'Una franja angular se ensancha al alejarse del origen.',r'El jacobiano de la transformación polar tiene valor absoluto \(r\), así que \(dA=r\,dr\,d\theta\).')],viz='field')

U('lineintegral','Integral de línea: seguir una trayectoria',['calculo-vectorial','matematicas-avanzadas','mecanica'],
 'El trabajo depende de cómo la fuerza acompaña al movimiento.',
 r'La integral de línea de un campo vectorial acumula su componente tangencial a lo largo de una curva orientada. Al parametrizar la trayectoria, el vector derivada representa el desplazamiento por unidad de parámetro. En campos conservativos, la integral depende únicamente de los extremos.',
 r'Empujar una caja en la dirección en que avanza hace trabajo positivo. Empujar perpendicularmente no aporta trabajo a ese desplazamiento. La integral de línea suma esos pequeños aportes mientras cambia la dirección del camino.',
 r'\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r\prime(t)\,dt',
 r'La curva debe ser suave por tramos y el campo continuo sobre ella. La orientación importa; invertirla cambia el signo de esta integral vectorial.',
 r'Calcula el trabajo de \(\mathbf F=(2,1)\) sobre el segmento del origen a \((3,4)\).',
 [('Parametriza el segmento',r'\mathbf r(t)=(3t,4t),\quad0\le t\le1'),('Proyecta la fuerza sobre el movimiento',r'\mathbf F\cdot\mathbf r\prime=2(3)+1(4)=10'),('Acumula el trabajo',r'W=\int_0^1 10\,dt=10\ \mathrm J')],
 r'El producto escalar selecciona la parte de la fuerza que actúa en el sentido del desplazamiento.',
 r'No multipliques simplemente la norma de la fuerza por la longitud si la fuerza y el desplazamiento no son paralelos.',[
 C('Al invertir la orientación de la misma curva, la integral vectorial…',r'\int_C\mathbf F\cdot d\mathbf r',['Cambia de signo','Siempre queda igual','Se vuelve cero'],0,'El desplazamiento infinitesimal cambia de sentido.',r'En la integral de trabajo, invertir el recorrido invierte cada desplazamiento y cambia el signo.'),
 N('Calcula el trabajo de una fuerza constante.',r'\mathbf F=(4,-1)\ \mathrm N,\quad\Delta\mathbf r=(2,3)\ \mathrm m',5,'Para fuerza constante usa el producto escalar con el desplazamiento.',r'\(W=(4,-1)\cdot(2,3)=8-3=5\ \mathrm J\).','J'),
 C('¿Cuándo basta restar un potencial en los extremos?',r'\mathbf F=\nabla\phi',['Cuando el campo es conservativo en la región del recorrido','Cuando la curva es muy corta','Siempre que la rapidez sea constante'],0,r'Usa el teorema fundamental de las integrales de línea.',r'Si \(\mathbf F=\nabla\phi\) sobre la región pertinente, la integral es \(\phi(B)-\phi(A)\).')],viz='field')

U('fourier','Fourier: describir una forma con frecuencias',['matematicas-avanzadas','ecuaciones-diferenciales'],
 'Una señal periódica puede estudiarse por sus componentes.',
 r'Una serie de Fourier descompone una señal periódica en senos y cosenos. La ortogonalidad de estas funciones permite extraer coeficientes integrando productos. En un salto, bajo hipótesis usuales de regularidad por tramos, la serie converge al promedio de los límites laterales.',
 r'Un acorde mezcla varias notas. Aunque escuchas un solo sonido, puedes preguntar cuánto aporta cada frecuencia. Fourier hace una separación parecida para señales periódicas, sin afirmar que una cantidad finita de notas describa todos sus detalles.',
 r'f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),\quad a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx',
 r'La fórmula usa periodo \(2\pi\); para otro periodo hay que ajustar las frecuencias. El comportamiento puntual requiere hipótesis de convergencia, no solo escribir coeficientes.',
 r'Identifica los coeficientes de \(f(x)=3+2\cos x-\sin(2x)\).',
 [('Compara el término constante',r'\frac{a_0}{2}=3\Rightarrow a_0=6'),('Reconoce la componente coseno',r'a_1=2'),('Reconoce la componente seno',r'b_2=-1,\quad\text{los demás coeficientes son cero}')],
 r'La ortogonalidad hace que la integral de una componente con una frecuencia distinta se anule.',
 r'En esta convención, el término constante es \(a_0/2\), no \(a_0\).',[
 C('Para una función par en un intervalo simétrico, ¿qué coeficientes se anulan?',r'f(-x)=f(x)',['Los coeficientes seno','Todos los coeficientes','El término constante necesariamente'],0,'El producto de una función par por un seno es impar.',r'La integral de una función impar en un intervalo simétrico es cero, por eso \(b_n=0\).'),
 N(r'Encuentra el coeficiente \(a_0\) con la convención mostrada.',r'f(x)=4+3\cos x,\quad f=\frac{a_0}{2}+\cdots',8,'El término constante es la mitad del coeficiente.',r'\(a_0/2=4\), así que \(a_0=8\).'),
 C('En un salto de una función regular por tramos, ¿a qué valor converge la serie?',r'f(x_0^-)=2,\qquad f(x_0^+)=6',[r'\(2\)',r'\(4\)',r'\(6\)'],1,'Usa el promedio de los límites laterales.',r'El valor de convergencia en el salto es \((2+6)/2=4\), bajo las hipótesis usuales del teorema.')],viz='wave')

U('analyticcomplex','Derivada compleja: el mismo límite desde cualquier dirección',['matematicas-avanzadas'],
 'En el plano hay muchas maneras de acercarse a un punto.',
 r'La derivada compleja exige un único límite del cociente incremental al acercarse desde cualquier dirección del plano. Las ecuaciones de Cauchy–Riemann relacionan las derivadas de las partes real e imaginaria. Cumplirlas en un punto aislado no basta por sí solo para concluir analiticidad en una región.',
 r'En una recta puedes acercarte desde la izquierda o desde la derecha. En un plano puedes llegar también en diagonal o desde arriba. Para tener derivada compleja, todos esos caminos deben conducir al mismo resultado.',
 r'f=u+iv,\qquad u_x=v_y,\quad u_y=-v_x',
 r'Una condición suficiente de diferenciabilidad compleja es que las parciales sean continuas cerca del punto y cumplan Cauchy–Riemann allí. Analiticidad exige diferenciabilidad en un entorno.',
 r'Comprueba las ecuaciones para \(f(z)=z^2\), escribiendo \(z=x+iy\).',
 [('Separa las partes',r'z^2=(x^2-y^2)+i(2xy)'),('Calcula las parciales',r'u_x=2x,\ u_y=-2y,\ v_x=2y,\ v_y=2x'),('Compara las parejas',r'u_x=v_y,\quad u_y=-v_x\quad\text{en todo el plano}')],
 r'La condición de un límite independiente de la dirección impone más estructura que la derivabilidad real de cada componente.',
 r'La conjugación es suave como función real del plano, pero no tiene derivada compleja.',[
 C('¿Qué función no es diferenciable en el sentido complejo?',r'z=x+iy',[r'\(z^2\)',r'\(e^z\)',r'\(\overline z\)'],2,'Comprueba la pareja de derivadas de las partes real e imaginaria.',r'Para \(\overline z=x-iy\), se tiene \(u_x=1\) y \(v_y=-1\); fallan las ecuaciones.'),
 N('Evalúa la parte real de la derivada de la función.',r'f(z)=z^2,\qquad z=3+2i',6,'La regla de la potencia también se cumple para este polinomio complejo.',r'\(f\prime(z)=2z=6+4i\), cuya parte real es \(6\).'),
 C('¿Qué se exige al límite que define la derivada compleja?',r'\lim_{h\to0}\frac{f(z+h)-f(z)}h',['Que exista solo por el eje real','Que sea el mismo para toda aproximación compleja','Que sea un número real'],1,'El incremento puede apuntar en cualquier dirección del plano.',r'El límite debe ser independiente del camino de aproximación; su valor puede ser complejo.')],viz='complex')

U('separableode','Ecuaciones separables: reconstruir un cambio',['ecuaciones-diferenciales','matematicas-avanzadas'],
 'Una ley de cambio relaciona el ritmo con el estado actual.',
 r'En una ecuación separable, \(y\prime=g(t)h(y)\), puedes reunir los factores de \(y\) a un lado y los de \(t\) al otro. Integrar produce una familia de soluciones; una condición inicial escoge una de ellas. Antes de dividir por \(h(y)\), revisa sus ceros: pueden ser soluciones de equilibrio.',
 r'Una población que crece proporcionalmente a su tamaño cambia más rápido cuando ya es grande. La ecuación es como una regla que dice cuánto cambia en cada instante; el dato inicial dice desde dónde empieza.',
 r'\frac{dy}{h(y)}=g(t)\,dt,\qquad \int\frac{dy}{h(y)}=\int g(t)\,dt+C',
 r'Separa en un intervalo donde \(h(y)\ne0\) y añade las soluciones constantes que anulan \(h\). Verifica la solución y su intervalo de existencia en la ecuación original.',
 r'Resuelve \(y\prime=2ty\) con \(y(0)=3\).',
 [('Separa e integra',r'\frac{dy}{y}=2t\,dt\quad\Rightarrow\quad\ln|y|=t^2+C'),('Despeja la familia',r'y=Ke^{t^2}'),('Aplica el dato y verifica',r'K=3,\qquad y\prime=6te^{t^2}=2t\,y')],
 r'La condición inicial aporta información física: distingue muchas evoluciones que comparten la misma ley de cambio.',
 r'Dividir por \(y\) sin revisar \(y=0\) puede hacer desaparecer una solución válida.',[
 C('¿Qué solución debe revisarse antes de dividir por el estado?',r'y\prime=y(1-y)',[r'Solo \(y=t\)',r'\(y=0\) y \(y=1\)','Ninguna solución constante'],1,'Busca los ceros del factor que depende del estado.',r'Con \(y=0\) o \(y=1\), ambos lados valen cero: son soluciones de equilibrio.'),
 N('Encuentra la pendiente inicial.',r'y\prime=3y,\qquad y(0)=2',6,'La ecuación ya indica la pendiente en función del valor actual.',r'Al sustituir el dato inicial, \(y\prime(0)=3\cdot2=6\).'),
 C('¿Qué hace falta después de separar e integrar?',r'\ln|y|=t^2+C',['Olvidar la constante','Aplicar el dato inicial y comprobar la solución','Tomar siempre la raíz cuadrada'],1,'Resolver incluye seleccionar y verificar una trayectoria.',r'El dato inicial fija la constante; derivar y sustituir comprueba que no se cambió el problema.')])

U('linearode','Ecuación lineal: un factor que convierte en producto',['ecuaciones-diferenciales','matematicas-avanzadas'],
 'Organiza una entrada y una pérdida con una misma herramienta.',
 r'En \(y\prime+p(t)y=q(t)\), el factor integrante \(\mu(t)=e^{\int p(t)dt}\) convierte el lado izquierdo en la derivada de \(\mu y\). Así se integra una sola derivada en vez de adivinar una solución. En modelos con entrada constante y pérdida proporcional aparece un equilibrio.',
 r'Piensa en un depósito que recibe agua y pierde una cantidad proporcional a lo que contiene. La ecuación cuenta entrada menos salida. El equilibrio ocurre cuando las dos cantidades se compensan: el nivel deja de cambiar.',
 r'\mu=e^{\int p(t)\,dt},\qquad(\mu y)\prime=\mu q(t)',
 r'Para el procedimiento estándar, \(p\) y \(q\) deben ser continuas en el intervalo de trabajo; el factor exponencial nunca se anula.',
 r'Resuelve \(y\prime+2y=6\), con \(y(0)=1\).',
 [('Construye el factor',r'\mu=e^{2t},\qquad(e^{2t}y)\prime=6e^{2t}'),('Integra y despeja',r'e^{2t}y=3e^{2t}+C\quad\Rightarrow\quad y=3+Ce^{-2t}'),('Selecciona la solución',r'1=3+C\quad\Rightarrow\quad y=3-2e^{-2t}')],
 r'La regla del producto explica el factor integrante; no es una fórmula arbitraria que memorizar.',
 r'Multiplicar solo una parte de la ecuación por el factor rompe la igualdad.',[
 C('¿Qué término completa la derivada del producto?',r'(\mu y)\prime=\mu y\prime+\mu\prime y',[r'\(\mu\prime=\mu p\)',r'\(\mu\prime=q\)',r'\(\mu\prime=0\) siempre'],0,'Compara con el lado izquierdo multiplicado por el factor.',r'Para que \(\mu y\prime+\mu p y\) sea una derivada de producto, debe cumplirse \(\mu\prime=\mu p\).'),
 N('Encuentra el valor de equilibrio.',r'y\prime+3y=12',4,'En equilibrio la derivada es cero.',r'Con \(y\prime=0\), resulta \(3y=12\), así que el equilibrio es \(y=4\).'),
 C('¿Cuál es el comportamiento de la solución del ejemplo cuando pasa mucho tiempo?',r'y(t)=3-2e^{-2t}',['Crece sin límite',r'Se aproxima a \(3\)','Oscila entre dos valores'],1,r'Para \(t\to\infty\), la exponencial tiende a cero.',r'El término transitorio desaparece y queda el equilibrio estable \(y=3\).')])

U('harmonicode','Segundo orden: una ecuación que produce oscilaciones',['ecuaciones-diferenciales','cinematica-dinamica','matematicas-avanzadas'],
 'Dos condiciones iniciales determinan posición y ritmo.',
 r'La ecuación \(y\prime\prime+\omega^2y=0\) describe una oscilación sin amortiguamiento para \(\omega>0\). Su solución combina seno y coseno. Una condición inicial fija dónde empieza; otra fija su velocidad. La frecuencia angular es \(\omega\), mientras que el periodo es \(2\pi/\omega\).',
 r'Un columpio ideal vuelve una y otra vez hacia el centro. La aceleración apunta hacia el equilibrio y aumenta con la separación. Para saber su movimiento necesitas decir dónde lo sueltas y si lo empujas.',
 r'y=A\cos(\omega t)+B\sin(\omega t),\qquad T=\frac{2\pi}{\omega}',
 r'Esta forma requiere coeficientes constantes, ausencia de amortiguamiento y \(\omega>0\). El seno y coseno reciben argumentos en radianes.',
 r'Resuelve \(y\prime\prime+9y=0\), con \(y(0)=2\) y \(y\prime(0)=0\).',
 [('Identifica la frecuencia',r'\omega^2=9\quad\Rightarrow\quad\omega=3'),('Usa la posición inicial',r'y=A\cos(3t)+B\sin(3t),\qquad A=2'),('Usa la velocidad inicial',r'y\prime(0)=3B=0\quad\Rightarrow\quad y=2\cos(3t)')],
 r'Las dos condiciones no son redundantes: dos movimientos pueden pasar por el mismo lugar con velocidades diferentes.',
 r'Confundir \(\omega^2\) con \(\omega\) cambia tanto el periodo como la solución.',[
 C('¿Por qué se requieren dos condiciones iniciales?',r'y\prime\prime+\omega^2y=0',['Porque hay dos constantes independientes','Porque toda solución tiene dos periodos','Porque el tiempo es un vector'],0,'Observa las constantes de seno y coseno.',r'La solución general contiene \(A\) y \(B\); posición y velocidad iniciales permiten determinarlas.'),
 N('Encuentra la frecuencia angular positiva.',r'y\prime\prime+16y=0',4,r'Compara con \(\omega^2=16\).',r'La frecuencia angular es \(\omega=\sqrt{16}=4\), no \(16\).','rad/s'),
 C('¿Qué cambia si se añade amortiguamiento positivo a un oscilador libre estable?',r'y\prime\prime+2\beta y\prime+\omega_0^2y=0,\quad\beta>0',['La amplitud siempre se hace infinita','La energía mecánica deja de conservarse y decae','El periodo siempre queda idéntico'],1,'La fuerza resistiva extrae energía del movimiento.',r'El término disipativo hace decaer la energía; el movimiento puede ser oscilatorio o regresar sin oscilar según los parámetros.')],viz='oscillator')

U('laplace','Laplace: llevar el dato inicial al dominio de frecuencias',['ecuaciones-diferenciales','matematicas-avanzadas'],
 'Transformar una derivada conserva la huella del inicio.',
 r'La transformada unilateral de Laplace convierte derivadas en expresiones algebraicas que incluyen valores iniciales. Esto permite resolver problemas con señales por tramos y volver después al tiempo mediante transformadas inversas. El parámetro \(s\) debe estar en una región donde la integral converja.',
 r'Es como cambiar una descripción de movimiento por un código que facilita operar. Al transformar la velocidad no puedes perder de dónde partió el sistema: ese dato aparece como un término separado.',
 r'Y(s)=\int_0^\infty e^{-st}y(t)\,dt,\qquad\mathcal L\{y\prime\}=sY(s)-y(0^+)',
 r'La integral requiere condiciones de convergencia; para las reglas usuales se emplean funciones continuas por tramos y de orden exponencial, con derivadas apropiadas.',
 r'Resuelve mediante Laplace \(y\prime+2y=0\), con \(y(0)=3\).',
 [('Transforma con el dato inicial',r'sY-3+2Y=0'),('Despeja en el nuevo dominio',r'Y(s)=\frac{3}{s+2}'),('Invierte y comprueba',r'y(t)=3e^{-2t},\qquad y(0)=3,\ y\prime=-2y')],
 r'El dato inicial aparece automáticamente en el álgebra, lo que ayuda a organizar sistemas con entradas discontinuas.',
 r'Usar \(sY\) como transformada de la derivada omite el valor inicial.',[
 C('¿Cuál es la transformada de la derivada con este dato?',r'y(0^+)=4',[r'\(sY(s)\)',r'\(sY(s)-4\)',r'\(Y(s)-4s\)'],1,'La regla contiene una resta del valor inicial.',r'La integración por partes produce \(\mathcal L\{y\prime\}=sY-y(0^+)\).'),
 N('La inversa es una exponencial continua. ¿Cuál es su valor inicial?',r'Y(s)=\frac{5}{s+3}',5,r'Usa \(\mathcal L^{-1}\{1/(s+a)\}=e^{-at}\).',r'La inversa es \(y(t)=5e^{-3t}\), de modo que \(y(0)=5\).'),
 C('¿Qué expresión corresponde a un retraso de dos unidades de una señal causal?',r'\mathcal L\{f(t)\}=F(s)',[r'\(e^{-2s}F(s)\)',r'\(e^{2s}F(s)\)',r'\(F(s)-2\)'],0,'Un retraso en tiempo introduce una exponencial negativa en el nuevo dominio.',r'Para \(u(t-2)f(t-2)\), el segundo teorema de traslación da \(e^{-2s}F(s)\).')])

U('newtonroot','Newton: acercarse a una raíz con tangentes',['analisis-numerico','calculo-geometria','calculo-diferencial-integral'],
 'Un paso calculado desde la pendiente local.',
 r'El método de Newton reemplaza temporalmente la curva por su tangente en la aproximación actual. La intersección de esa recta con el eje proporciona la siguiente aproximación. Cerca de una raíz simple, con suficiente regularidad y un inicio adecuado, suele converger muy rápido; lejos puede fallar.',
 r'Quieres encontrar dónde una carretera alcanza altura cero. Desde donde estás, miras la inclinación local y prolongas esa recta hasta el suelo. Luego repites desde la nueva estimación; una curva muy distinta puede engañar esa predicción.',
 r'x_{n+1}=x_n-\frac{f(x_n)}{f\prime(x_n)}',
 r'No dividas entre una derivada nula o demasiado pequeña. Controla residuo y cambio entre iteraciones; no hay garantía global de convergencia con un inicio arbitrario.',
 r'Aproxima \(\sqrt2\) resolviendo \(f(x)=x^2-2=0\), desde \(x_0=1.5\).',
 [('Evalúa valor y pendiente',r'f(1.5)=0.25,\qquad f\prime(1.5)=3'),('Calcula la intersección',r'x_1=1.5-\frac{0.25}{3}=\frac{17}{12}'),('Revisa el residuo',r'f(x_1)=\frac{1}{144},\qquad |f(x_1)|<|f(x_0)|')],
 r'La fórmula nace de igualar a cero la aproximación lineal, conectando derivadas y cómputo numérico.',
 r'Un cambio pequeño entre iteraciones por sí solo no demuestra que el residuo sea aceptable.',[
 C('¿En qué situación el paso estándar no está definido?',r'x_{n+1}=x_n-f(x_n)/f\prime(x_n)',['Cuando la función es positiva','Cuando la derivada en el punto es cero','Cuando la raíz no es entera'],1,'Busca el denominador del cociente.',r'Si \(f\prime(x_n)=0\), no se puede calcular este paso mediante la fórmula estándar.'),
 N('Calcula exactamente una iteración.',r'f(x)=x^2-3,\qquad x_0=2',1.75,r'Evalúa \(f(2)=1\) y \(f\prime(2)=4\).',r'\(x_1=2-1/4=1.75\).'),
 C('¿Qué combinación ofrece un criterio de parada más informativo?',r'|x_{n+1}-x_n|\quad\text{y}\quad|f(x_{n+1})|',['Solo contar diez iteraciones','Comparar cambio y residuo con tolerancias apropiadas','Redondear cada paso a un entero'],1,'Hay que observar tanto la estabilidad como la ecuación que se busca resolver.',r'El residuo mide cuánto se incumple la ecuación; el cambio mide la evolución numérica. Ambos se interpretan con escalas y tolerancias.')],viz='numerical')

U('trapezoid','Cuadratura: integrar cuando solo tienes muestras',['analisis-numerico','calculo-integral'],
 'Sustituye un arco corto por un segmento y cuenta el área.',
 r'La regla compuesta del trapecio interpola linealmente la función entre nodos equiespaciados y suma las áreas orientadas. Es exacta para funciones afines. Para una función con segunda derivada continua, el error global es de orden cuadrático en el tamaño del paso.',
 r'Si conoces la altura de un terreno en varias estacas, puedes unir cada pareja con una línea y calcular trapecios. Más estacas suelen describir mejor una curva suave, pero no rescatan mediciones incorrectas.',
 r'T_n=h\left[\frac{f(a)+f(b)}2+\sum_{k=1}^{n-1}f(a+kh)\right],\qquad h=\frac{b-a}{n}',
 r'Esta fórmula usa nodos equiespaciados. La estimación usual \(|E_T|\le (b-a)h^2\max|f\prime\prime|/12\) requiere segunda derivada continua y una cota válida.',
 r'Aproxima \(\int_0^2x^2\,dx\) con dos subintervalos.',
 [('Construye la malla',r'h=1,\quad x_0=0,\ x_1=1,\ x_2=2'),('Pondera extremos e interior',r'T_2=1\left[\frac{0+4}{2}+1\right]=3'),('Compara con la integral exacta',r'I=\frac83,\qquad T_2-I=\frac13')],
 r'En una gráfica convexa, las cuerdas quedan por encima de la curva; eso explica el signo del error del ejemplo.',
 r'Contar los extremos con peso uno, como los interiores, sobreestima incluso una función constante.',[
 C('¿Para qué tipo de función es exacta la regla del trapecio?',r'f(x)=mx+b',['Solo funciones nulas','Todas las funciones afines','Todas las funciones cuadráticas'],1,'Un segmento coincide con la gráfica de una recta.',r'Cada interpolación local reproduce exactamente una función afín; por eso sus áreas coinciden.'),
 N('Usa tres subintervalos iguales para obtener la aproximación.',r'\int_0^3x^2\,dx,\qquad n=3',9.5,r'Los valores son \(0,1,4,9\), y el paso es \(1\).',r'\(T_3=(0+9)/2+1+4=9.5\).'),
 C('Si el régimen de error cuadrático ya se cumple, ¿qué se espera al reducir el paso a la mitad?',r'|E|\approx Ch^2',['Un error aproximadamente cuatro veces menor','Un error exactamente cero siempre','Un error aproximadamente dos veces mayor'],0,'Eleva el nuevo paso al cuadrado.',r'\(C(h/2)^2=Ch^2/4\). Es una predicción asintótica, no una garantía para funciones sin la regularidad requerida.')],viz='numerical')

U('interpolation','Interpolación: una curva que respeta las mediciones',['analisis-numerico','algebra','calculo-geometria'],
 'Pasar por los datos no equivale a descubrir la ley verdadera.',
 r'La interpolación polinomial construye un polinomio que coincide exactamente con un conjunto de datos en nodos distintos. Con \(n+1\) nodos existe un único polinomio de grado a lo sumo \(n\). Entre nodos, la calidad depende del problema; fuera del intervalo se convierte en extrapolación.',
 r'Dos puntos fijan una recta. Un tercer punto puede obligarte a curvarla. Estás fabricando una regla que pasa por las marcas conocidas; eso no asegura que el fenómeno siga esa regla en lugares que no mediste.',
 r'p(x)=\sum_{j=0}^{n}y_jL_j(x),\qquad L_j(x)=\prod_{k\ne j}\frac{x-x_k}{x_j-x_k}',
 r'Los nodos \(x_j\) deben ser distintos. Más grado no garantiza más precisión: pueden aparecer oscilaciones. Con datos ruidosos suele convenir un ajuste en vez de exigir coincidencia exacta.',
 r'Interpola los puntos \((0,1)\), \((1,2)\) y \((2,5)\).',
 [('Propón el grado suficiente',r'p(x)=ax^2+bx+c'),('Impón los tres datos',r'c=1,\quad a+b=1,\quad4a+2b=4'),('Resuelve y comprueba',r'a=1,\ b=0,\quad p(x)=x^2+1')],
 r'La unicidad se explica porque la diferencia entre dos candidatos de grado a lo sumo \(n\) no puede tener \(n+1\) ceros distintos sin ser idénticamente nula.',
 r'Extrapolar muy lejos de los nodos puede producir resultados enormes sin respaldo físico.',[
 C('¿Qué condición evita denominadores nulos en las bases de Lagrange?',r'L_j(x)=\prod_{k\ne j}\frac{x-x_k}{x_j-x_k}',['Ordenadas positivas','Nodos de abscisas distintas','Abscisas enteras'],1,'Observa las diferencias que aparecen debajo de la fracción.',r'Si dos abscisas coinciden, un denominador \(x_j-x_k\) es cero y la fórmula estándar no aplica.'),
 N('Interpola linealmente y evalúa en la abscisa indicada.',r'(x_0,y_0)=(0,2),\ (x_1,y_1)=(4,10),\quad x=1',4,'Calcula la pendiente entre los dos puntos.',r'La pendiente es \((10-2)/(4-0)=2\); la recta es \(p(x)=2+2x\), así que \(p(1)=4\).'),
 C('¿Qué afirmación sobre interpolación es correcta?',r'p(x_j)=y_j',['Pasar por los datos prueba que el modelo es exacto fuera del intervalo','El grado más alto siempre elimina el error','La coincidencia en nodos no garantiza precisión entre ellos'],2,'Separa cumplir los datos de describir todo un fenómeno.',r'La interpolación impone coincidencia en nodos; las cotas entre nodos necesitan regularidad e información adicional.')],viz='numerical')

NAMES.update({'fisica':'Física','fundamentos-fisica':'Fundamentos de física'})
U('forcebalance','Fuerzas: sumar interacciones, no solo números',['mecanica','estatica','cinematica-dinamica','fisica','fundamentos-fisica'],
 'Un diagrama de cuerpo libre convierte una situación en ecuaciones.',
 r'Una fuerza es una interacción vectorial. Aísla un cuerpo, dibuja las fuerzas externas sobre él y elige ejes. La segunda ley conecta la suma vectorial con su aceleración. En equilibrio estático la aceleración es cero, pero en un cuerpo rígido también hay que revisar los momentos.',
 r'Imagina un libro sobre una mesa. La Tierra lo atrae hacia abajo y la mesa lo empuja hacia arriba. No desaparecen las fuerzas porque el libro esté quieto: se compensan. Dibuja solo las fuerzas que actúan sobre el libro.',
 r'\sum\vec F_{\mathrm{ext}}=m\vec a,\qquad\sum\vec F=\vec0\quad\text{en equilibrio traslacional}',
 r'Usa un marco inercial y masa constante para esta forma de Newton. En estática de cuerpos rígidos también se exige \(\sum\vec M=\vec0\). Peso y normal no forman una pareja de acción y reacción.',
 r'Un bloque de \(2\,\mathrm{kg}\) recibe \(10\,\mathrm N\) a la derecha y \(4\,\mathrm N\) a la izquierda; las fuerzas verticales se equilibran.',
 [('Elige el eje positivo',r'+x\ \text{hacia la derecha}'),('Suma con signos',r'\sum F_x=10-4=6\,\mathrm N'),('Relaciona con la aceleración',r'a_x=\frac{6}{2}=3\,\mathrm{m/s^2}')],
 r'El diagrama evita mezclar fuerzas de cuerpos diferentes; los signos expresan direcciones, no preferencias.',
 r'Sumar las magnitudes de fuerzas opuestas ignora su dirección y produce una resultante falsa.',[
 C('Un objeto tiene velocidad constante en un marco inercial. ¿Qué sabes de su fuerza neta?',r'\vec a=\vec0',['Es cero','Todas las fuerzas individuales son cero','Es igual a su velocidad'],0,'La ley usa aceleración, no velocidad.',r'\(\sum\vec F=m\vec a=\vec0\). Puede haber varias fuerzas que se compensan.'),
 N('Encuentra la magnitud de la fuerza resultante.',r'\vec F_1=(3,0)\,\mathrm N,\qquad\vec F_2=(0,4)\,\mathrm N',5,'Suma componentes y calcula la longitud del vector.',r'La resultante es \((3,4)\,\mathrm N\); su magnitud es \(\sqrt{3^2+4^2}=5\,\mathrm N\).','N'),
 C('¿Cuáles fuerzas pertenecen al diagrama de un bloque sobre una mesa?',r'\text{Sistema: solo el bloque}',['El peso del bloque y la fuerza de la mesa sobre el bloque','El peso de la mesa y el empuje del bloque sobre la mesa','Todas las fuerzas del edificio'],0,'Una fuerza se incluye si actúa sobre el cuerpo elegido.',r'La reacción del bloque sobre la mesa pertenece al diagrama de la mesa, no al del bloque.')],viz='forces')

U('moments','Momentos: la distancia también produce giro',['estatica','mecanica','fisica'],
 'Una misma fuerza gira más cuando actúa con mayor brazo.',
 r'El momento respecto a un punto mide la tendencia de una fuerza a producir rotación. Es el producto vectorial entre la posición del punto de aplicación, medida desde ese punto de referencia, y la fuerza. En un problema plano, el signo distingue giros antihorarios y horarios.',
 r'Para abrir una puerta empujas lejos de la bisagra. Empujar en dirección hacia la bisagra casi no ayuda: importa la distancia perpendicular entre la bisagra y la línea de la fuerza.',
 r'\vec M_O=\vec r\times\vec F,\qquad M_{O,z}=r_xF_y-r_yF_x',
 r'El vector \(\vec r\) parte del punto de referencia. Para equilibrio de un cuerpo rígido plano se requieren dos ecuaciones de fuerzas y una de momentos. Un momento se expresa en \(\mathrm{N\,m}\), aunque dimensionalmente coincida con energía.',
 r'Una fuerza vertical de \(10\,\mathrm N\) hacia arriba actúa a \(2\,\mathrm m\) a la derecha de una articulación.',
 [('Define la posición y la fuerza',r'\vec r=(2,0)\,\mathrm m,\qquad\vec F=(0,10)\,\mathrm N'),('Calcula la componente perpendicular',r'M_z=2(10)-0(0)=20\,\mathrm{N\,m}'),('Interpreta el sentido',r'M_z>0\quad\Rightarrow\quad\text{giro antihorario}')],
 r'El producto vectorial combina fuerza, brazo y orientación en una sola relación.',
 r'Usar la distancia al punto de aplicación sin el ángulo sobreestima el momento cuando la fuerza no es perpendicular.',[
 C('¿Qué fuerza produce momento nulo respecto al punto de referencia?',r'\vec M=\vec r\times\vec F',['Una fuerza cuya línea de acción pasa por el punto','Toda fuerza horizontal','Toda fuerza de gran magnitud'],0,'El brazo es la distancia perpendicular a la línea de acción.',r'Si la línea de acción pasa por el punto, la distancia perpendicular es cero y el momento también.'),
 N('Calcula el momento con signo; antihorario es positivo.',r'\vec r=(3,0)\,\mathrm m,\qquad\vec F=(0,4)\,\mathrm N',12,'Aplica el determinante de dos componentes.',r'\(M_z=3(4)-0(0)=12\,\mathrm{N\,m}\), antihorario.','N·m'),
 C('¿Basta fuerza neta cero para asegurar equilibrio de un cuerpo rígido?',r'\sum\vec F=\vec0',['Sí, siempre','No; también debe anularse el momento neto','Solo si las fuerzas son grandes'],1,'Dos fuerzas opuestas separadas pueden formar un par.',r'Un par puede tener resultante nula y momento no nulo, así que se exige también \(\sum\vec M=\vec0\).')],viz='forces')

U('kinematics','Cinemática: posición, velocidad y aceleración',['cinematica-dinamica','mecanica','fisica','fundamentos-fisica'],
 'Tres descripciones del mismo movimiento, con significados distintos.',
 r'La posición indica dónde está un móvil; la velocidad indica cómo cambia su posición y la aceleración cómo cambia su velocidad. La rapidez es la magnitud de la velocidad y nunca es negativa. Un signo negativo en una componente expresa dirección respecto al eje elegido.',
 r'En un mapa, la posición es tu ubicación. La velocidad incluye hacia dónde avanzas y qué tan rápido. La aceleración aparece si cambias la rapidez o si doblas, incluso cuando el velocímetro marca lo mismo.',
 r'\vec v=\frac{d\vec r}{dt},\qquad\vec a=\frac{d\vec v}{dt}',
 r'La trayectoria debe ser derivable para definir velocidad instantánea, y dos veces derivable para aceleración clásica. La fórmula de aceleración constante no sirve si esta varía.',
 r'Para \(x(t)=1+2t+3t^2\), con posición en metros y tiempo en segundos, encuentra la velocidad en \(t=2\).',
 [('Deriva la posición',r'v(t)=2+6t\quad[\mathrm{m/s}]'),('Evalúa el instante',r'v(2)=2+12=14\,\mathrm{m/s}'),('Comprueba la aceleración',r'a(t)=6\,\mathrm{m/s^2}\quad\text{constante}')],
 r'Cambiar una variable respecto al tiempo conecta el cálculo con magnitudes observables de movimiento.',
 r'Velocidad cero en un instante no implica aceleración cero: en la cima de un tiro vertical sigue actuando la gravedad.',[
 C('Un móvil da vueltas con rapidez constante. ¿Puede tener aceleración?',r'|\vec v|=\text{constante}',['No; rapidez constante implica aceleración nula','Sí, porque cambia la dirección de la velocidad','Solo si aumenta su masa'],1,'La velocidad es un vector con dirección.',r'En movimiento circular cambia la dirección de \(\vec v\), por lo que \(d\vec v/dt\ne\vec0\).'),
 N('Encuentra la velocidad en el instante indicado.',r'x(t)=1+2t+3t^2\quad[\mathrm m],\qquad t=3\,\mathrm s',20,'Primero deriva; después sustituye el tiempo.',r'\(v(t)=2+6t\), por lo que \(v(3)=20\,\mathrm{m/s}\).','m/s'),
 C('¿Qué diferencia hay entre desplazamiento y distancia recorrida?',r'\Delta x=x_f-x_i',['Siempre son iguales','El desplazamiento incluye orientación; la distancia suma longitudes no negativas','La distancia puede ser negativa'],1,'Piensa en ir y volver al mismo punto.',r'En un recorrido de ida y vuelta, el desplazamiento puede ser cero mientras la distancia es positiva.')],viz='oscillator')

U('workenergy','Trabajo y energía: seguir lo que cambia de rapidez',['mecanica','cinematica-dinamica','fisica','fundamentos-fisica'],
 'La energía puede simplificar un movimiento sin reconstruir cada instante.',
 r'El trabajo de una fuerza suma la componente que acompaña al desplazamiento. El trabajo neto sobre una partícula es igual al cambio de energía cinética. Una fuerza perpendicular al movimiento no realiza trabajo instantáneo, aunque sí puede cambiar su dirección.',
 r'Empujar una caja en la dirección en que avanza puede hacerla más rápida. Empujar de lado cambia otra parte del movimiento. El trabajo cuenta el empuje útil a lo largo del recorrido, no solo cuánto te cansaste.',
 r'W_{\mathrm{neto}}=\int\vec F_{\mathrm{neta}}\cdot d\vec r=\Delta K,\qquad K=\frac12mv^2',
 r'Para una partícula de masa constante en un marco inercial. La energía mecánica se conserva solo cuando el trabajo de fuerzas no conservativas es nulo; con fricción debe contabilizarse esa transferencia.',
 r'Una partícula de \(2\,\mathrm{kg}\), inicialmente en reposo, recibe una fuerza neta constante de \(4\,\mathrm N\) a lo largo de \(9\,\mathrm m\) en su dirección.',
 [('Calcula el trabajo neto',r'W=Fd=4(9)=36\,\mathrm J'),('Aplica el teorema',r'36=\frac12(2)v_f^2-0'),('Despeja la rapidez',r'v_f=\sqrt{36}=6\,\mathrm{m/s}')],
 r'El producto escalar selecciona la componente de la fuerza que modifica la energía cinética.',
 r'Conservar energía mecánica mientras se ignora el trabajo de fricción conduce a una rapidez excesiva.',[
 C('¿Qué trabajo realiza una fuerza siempre perpendicular al desplazamiento instantáneo?',r'dW=\vec F\cdot d\vec r',['Trabajo nulo','Trabajo igual a su magnitud','Trabajo siempre negativo'],0,r'El producto escalar contiene \(\cos 90^\circ\).',r'La componente tangencial es cero, por eso el trabajo es cero; la fuerza aún puede cambiar la dirección.'),
 N('Calcula la energía cinética.',r'm=2\,\mathrm{kg},\qquad v=3\,\mathrm{m/s}',9,r'Usa \(K=mv^2/2\).',r'\(K=(2)(3^2)/2=9\,\mathrm J\).','J'),
 C('Si el trabajo neto es negativo, ¿qué ocurre con la energía cinética?',r'W_{\mathrm{neto}}=\Delta K',['Aumenta','Disminuye','Necesariamente se vuelve negativa'],1,'El trabajo expresa un cambio, no el valor final.',r'\(\Delta K<0\) indica una disminución. La energía cinética final sigue siendo no negativa.')])

U('bayes','Probabilidad condicional: cambiar el grupo de referencia',['probabilidad','estadistica'],
 'Una nueva información cambia qué casos siguen siendo posibles.',
 r'La probabilidad condicional calcula la proporción de un evento dentro del grupo que cumple otro. Bayes invierte una condición combinando la frecuencia previa con la compatibilidad de la evidencia. Un resultado positivo no equivale a certeza si los falsos positivos son frecuentes frente al evento.',
 r'Deja sobre la mesa solo las fichas que cumplen la condición. Ahora cuenta las favorables dentro de ese grupo más pequeño. Cambiar el grupo de referencia cambia la fracción, aunque las fichas originales sean las mismas.',
 r'P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}',
 r'La condición exige \(P(B)>0\). Para calcular \(P(B)\) por probabilidad total se usa una partición de casos exhaustivos y mutuamente excluyentes.',
 r'Entre \(1000\) piezas hay \(10\) defectuosas. Una prueba señala \(9\) de ellas y también señala \(99\) piezas sanas. ¿Qué fracción de las señaladas es defectuosa?',
 [('Forma el grupo condicionado',r'N(\text{señaladas})=9+99=108'),('Cuenta los casos favorables',r'N(\text{defectuosas y señaladas})=9'),('Calcula la proporción correcta',r'P(\text{defectuosa}\mid\text{señalada})=\frac9{108}=\frac1{12}')],
 r'Las frecuencias naturales hacen visible el denominador y evitan confundir sensibilidad con probabilidad posterior.',
 r'Intercambiar \(P(A\mid B)\) con \(P(B\mid A)\) ignora que condicionan sobre grupos diferentes.',[
 C('¿Qué denominador corresponde a la condición?',r'P(\text{defecto}\mid\text{prueba positiva})',['Todas las piezas','Todas las pruebas positivas','Solo las piezas defectuosas'],1,'Conserva únicamente los casos que cumplen la información después de la barra.',r'El espacio de referencia está formado por las pruebas positivas, incluidas las falsas positivas.'),
 N('Encuentra la probabilidad total de defecto.',r'P(A)=0.75,\quad P(B)=0.25,\quad P(D\mid A)=0.02,\quad P(D\mid B)=0.06',0.03,'Suma las tasas ponderadas por la proporción de cada fábrica.',r'\(P(D)=0.75(0.02)+0.25(0.06)=0.03\).'),
 C('¿Cuándo son independientes dos eventos con condición de probabilidad positiva?',r'P(A\mid B)\quad\text{frente a}\quad P(A)',[r'Cuando \(P(A\mid B)=P(A)\)','Cuando nunca ocurren juntos','Cuando tienen nombres diferentes'],0,'La información de un evento no cambia la probabilidad del otro.',r'La independencia equivale a \(P(A\cap B)=P(A)P(B)\); si \(P(B)>0\), se expresa como \(P(A\mid B)=P(A)\).')])

U('binomial','Distribución binomial: contar éxitos repetidos',['probabilidad','estadistica'],
 'Un modelo para ensayos con dos resultados y una misma probabilidad.',
 r'Una variable binomial cuenta cuántos éxitos aparecen en un número fijo de ensayos independientes. Cada ensayo tiene la misma probabilidad de éxito. El coeficiente combinatorio cuenta las maneras distintas de colocar esos éxitos; la esperanza no necesita ser un resultado entero posible.',
 r'Lanzas varias veces una moneda y solo preguntas cuántas caras salen, sin importar el orden. Para obtener dos caras hay varias secuencias distintas; por eso no basta con calcular la probabilidad de una sola secuencia.',
 r'P(X=k)=\binom nkp^k(1-p)^{n-k},\quad E[X]=np,\quad\operatorname{Var}(X)=np(1-p)',
 r'Se requieren \(n\) ensayos fijos, dos resultados por ensayo, independencia y probabilidad \(p\) constante. El muestreo sin reemplazo en poblaciones pequeñas normalmente no cumple estas hipótesis.',
 r'En \(5\) ensayos independientes con \(p=0.2\), calcula la probabilidad de exactamente un éxito.',
 [('Cuenta las posiciones posibles',r'\binom51=5'),('Calcula la probabilidad de una secuencia',r'(0.2)^1(0.8)^4=0.08192'),('Suma las secuencias disjuntas',r'P(X=1)=5(0.08192)=0.4096')],
 r'La combinatoria y la probabilidad cumplen tareas diferentes: una cuenta ordenamientos y la otra pondera cada uno.',
 r'Confundir exactamente un éxito con al menos uno cambia el evento y la suma requerida.',[
 C('¿Cuál situación cumple el modelo binomial exacto?',r'X\sim\operatorname{Bin}(n,p)',['Diez lanzamientos independientes de la misma moneda','Extraer toda una bolsa sin reemplazo','Contar éxitos hasta obtener el primero'],0,'El número de ensayos es fijo y la probabilidad no cambia.',r'Los lanzamientos independientes de una misma moneda tienen dos resultados y probabilidad constante; las otras situaciones requieren otros modelos.'),
 N('Calcula la probabilidad de exactamente dos caras.',r'X\sim\operatorname{Bin}(4,0.5),\qquad P(X=2)',0.375,r'Hay \(\binom42=6\) secuencias de las \(16\) equiprobables.',r'\(P(X=2)=6(0.5)^4=6/16=0.375\).'),
 C('¿Cómo se interpreta la esperanza de una binomial?',r'E[X]=np',['Como el resultado que debe ocurrir siempre','Como el promedio a largo plazo en muchas repeticiones','Como la probabilidad de cero éxitos'],1,'Una esperanza resume muchas repeticiones del experimento completo.',r'La media de muchos conteos se aproxima a \(np\); una repetición individual puede dar otro entero.')],viz='binomial')

U('normalmodel','Modelo normal: centrar y medir en desviaciones',['probabilidad','estadistica'],
 'Una misma curva sirve para muchas escalas de medición.',
 r'Una variable normal se describe con una media \(\mu\) y una desviación estándar positiva \(\sigma\). Estandarizar resta el centro y divide entre la escala. Las probabilidades son áreas bajo la densidad; la altura de la curva en un punto no es la probabilidad de obtener exactamente ese valor.',
 r'Para comparar dos exámenes con escalas distintas, pregunta cuántas desviaciones por arriba o abajo del promedio estás. Un puntaje estandarizado de \(2\) significa dos pasos de tamaño típico sobre el centro.',
 r'Z=\frac{X-\mu}{\sigma},\qquad Z\sim N(0,1)\quad\text{si }X\sim N(\mu,\sigma^2)',
 r'La estandarización se puede calcular para otras distribuciones, pero solo produce una normal estándar cuando el modelo original es normal. Usa \(\sigma>0\) y comprueba que el modelo sea razonable para los datos.',
 r'Para una medición normal con \(\mu=50\) y \(\sigma=5\), ubica el valor \(60\) en la escala estándar.',
 [('Mide la separación del centro',r'60-50=10'),('Divide entre la escala',r'z=\frac{10}{5}=2'),('Interpreta la posición',r'60=\mu+2\sigma\quad\text{dos desviaciones sobre la media}')],
 r'La transformación conserva el orden y permite usar una sola función de distribución para calcular áreas.',
 r'Que una curva sea simétrica no prueba que sea normal: también existen otras distribuciones simétricas.',[
 C('En una distribución continua, ¿cómo se obtiene la probabilidad de un intervalo?',r'P(a\le X\le b)',['Con la altura de la curva en el punto medio','Con el área bajo la densidad entre los extremos','Con el producto de los extremos'],1,'La densidad se integra sobre un conjunto de valores.',r'\(P(a\le X\le b)=\int_a^bf(x)\,dx\). La probabilidad en un punto individual es cero.'),
 N('Estandariza la medición.',r'x=84,\qquad\mu=70,\qquad\sigma=7',2,'Resta la media antes de dividir entre la desviación.',r'\(z=(84-70)/7=2\).'),
 C('¿Qué probabilidad hay a la izquierda de la media de una normal?',r'X\sim N(\mu,\sigma^2),\quad\sigma>0',[r'\(0\)',r'\(0.5\)',r'\(1\)'],1,'La densidad es simétrica y el área total es uno.',r'La simetría divide el área en dos mitades: \(P(X\le\mu)=0.5\).')],figure='math-normal.svg')

U('confidenceinterval','Intervalos de confianza: cuantificar una estimación',['estadistica','probabilidad'],
 'La muestra cambia; el procedimiento conserva una cobertura.',
 r'Un intervalo de confianza combina una estimación puntual con un margen de error. En el caso de media con desviación poblacional conocida, el margen depende del error estándar \(\sigma/\sqrt n\). El nivel de confianza describe la proporción de intervalos que cubrirían la media fija en repeticiones del muestreo.',
 r'Cada muestra fabrica una red para atrapar el mismo valor desconocido. Un procedimiento de confianza del \(95\%\) produce redes que lo atrapan en aproximadamente \(95\) de cada \(100\) repeticiones bajo sus supuestos. La media poblacional no se mueve entre redes.',
 r'\bar x\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}',
 r'Esta fórmula usa observaciones independientes y \(\sigma\) poblacional conocida, con población normal o una aproximación normal justificada. Si \(\sigma\) es desconocida, revisa el intervalo t y sus supuestos.',
 r'Una muestra de \(100\) mediciones tiene media \(50\). Se conoce \(\sigma=10\). Construye el intervalo normal del \(95\%\), usando \(z_{0.975}\approx1.96\).',
 [('Calcula el error estándar',r'\operatorname{EE}=\frac{10}{\sqrt{100}}=1'),('Calcula el margen',r'M=1.96(1)=1.96'),('Centra el intervalo',r'[50-1.96,\,50+1.96]=[48.04,\,51.96]')],
 r'La raíz del tamaño muestral explica por qué cuadruplicar la muestra reduce a la mitad el margen, si todo lo demás se conserva.',
 r'El intervalo de confianza para una media no describe el rango que contiene al mismo porcentaje de observaciones individuales.',[
 C('¿Qué significa confianza del noventa y cinco por ciento en el enfoque frecuentista?',r'\bar X\pm1.96\,\sigma/\sqrt n',['El procedimiento cubre la media fija en aproximadamente el noventa y cinco por ciento de muestras repetidas','El noventa y cinco por ciento de los datos cae en cada intervalo','La media cambia con probabilidad del noventa y cinco por ciento'],0,'Lo aleatorio es el intervalo que construye cada muestra.',r'La cobertura se refiere al procedimiento antes de observar la muestra; no asigna una probabilidad posterior a la media fija.'),
 N('Calcula el margen de error, con el valor crítico indicado.',r'\sigma=8,\qquad n=64,\qquad z_{0.975}\approx1.96',1.96,'Divide la desviación entre la raíz del tamaño de muestra y multiplica por el valor crítico.',r'\(M=1.96(8/\sqrt{64})=1.96\).'),
 C('¿Qué ocurre con el margen al cuadruplicar el tamaño, manteniendo los otros factores?',r'M=z\sigma/\sqrt n',['Se duplica','Se reduce a la mitad','No cambia'],1,r'Compara \(\sqrt{4n}\) con \(\sqrt n\).',r'\(M_{4n}=z\sigma/(2\sqrt n)=M_n/2\).')])

U('regression','Regresión lineal: una tendencia con residuos',['estadistica','algebra-lineal'],
 'Un ajuste describe asociación y deja a la vista lo que no explica.',
 r'La regresión lineal por mínimos cuadrados elige una recta que minimiza la suma de cuadrados de residuos verticales. La pendiente mide el cambio en la respuesta predicha por unidad del predictor. Una buena descripción de asociación no prueba causalidad ni justifica predecir muy lejos del rango observado.',
 r'Coloca una regla entre puntos que no caen exactamente sobre una línea. Mide cuánto se aleja cada punto de la regla en vertical. El ajuste elige la posición que hace pequeña la suma de esas distancias al cuadrado, para que signos opuestos no se cancelen.',
 r'\widehat y=b_0+b_1x,\quad b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\quad b_0=\bar y-b_1\bar x',
 r'El predictor debe variar para que el denominador sea positivo. La inferencia clásica añade supuestos sobre errores, independencia y varianza; inspecciona residuos y posibles valores influyentes.',
 r'Ajusta los datos \((0,1)\), \((1,3)\) y \((2,5)\).',
 [('Calcula los centros',r'\bar x=1,\qquad\bar y=3'),('Calcula la pendiente',r'b_1=\frac{(-1)(-2)+0+1(2)}{(-1)^2+0+1^2}=2'),('Encuentra la ordenada y revisa',r'b_0=3-2(1)=1,\qquad\widehat y=1+2x,\quad e_i=0')],
 r'Los residuos revelan estructura que la recta no explica, como curvatura o dispersión que cambia con el predictor.',
 r'Una correlación alta puede surgir por una tercera variable o por un diseño sesgado: no basta para afirmar causa.',[
 C('¿Qué minimiza el ajuste lineal usual de mínimos cuadrados?',r'e_i=y_i-\widehat y_i',['La suma de cuadrados de residuos verticales','La cantidad de observaciones','La suma simple de las respuestas'],0,'Elevar al cuadrado impide la cancelación de residuos opuestos.',r'Se minimiza \(\sum_i(y_i-b_0-b_1x_i)^2\), respecto a los dos coeficientes.'),
 N('Calcula la pendiente de mínimos cuadrados de estos tres puntos.',r'(0,1),\qquad(1,2),\qquad(2,4)',1.5,r'Usa \(\bar x=1\), \(\bar y=7/3\), y suma los productos centrados.',r'El numerador es \((-1)(-4/3)+(1)(5/3)=3\); el denominador es \(2\), así que \(b_1=1.5\).'),
 C('¿Cuál conclusión necesita evidencia adicional a una correlación alta?',r'r\approx0.95',['Que las variables muestran asociación lineal en la muestra','Que una variable causa cambios en la otra','Que vale la pena revisar un diagrama de dispersión'],1,'Una asociación observada puede tener explicaciones alternativas.',r'La causalidad requiere un diseño y supuestos adicionales; la correlación por sí sola no los aporta.')])

U('drawingscale','Escalas de dibujo: conservar proporciones y unidades',['dibujo','algebra-ga'],
 'El plano cambia el tamaño; la acotación comunica la dimensión real.',
 r'Una escala \(1:n\) indica que una unidad en el dibujo corresponde a \(n\) unidades del objeto, siempre usando unidades iguales. Las cotas expresan dimensiones reales y no deben medirse con regla en una pantalla cuya ampliación puede variar. Elige la escala para que el detalle sea legible en el formato de salida.',
 r'Un mapa cabe en tu mochila porque todo se hace más pequeño en la misma proporción. Si un centímetro representa cincuenta centímetros reales, un segmento dibujado de dos centímetros representa un metro.',
 r'E=\frac{L_{\mathrm{dibujo}}}{L_{\mathrm{real}}},\qquad E=\frac1n\Rightarrow L_{\mathrm{dibujo}}=\frac{L_{\mathrm{real}}}{n}',
 r'Convierte ambas longitudes a la misma unidad antes de formar la razón. La escala física solo se mantiene si se imprime al tamaño previsto; una imagen ampliada en pantalla no conserva su medida.',
 r'Representa una longitud real de \(4\,\mathrm m\) a escala \(1:50\).',
 [('Unifica las unidades',r'4\,\mathrm m=400\,\mathrm{cm}'),('Aplica la reducción',r'L_{\mathrm{dibujo}}=\frac{400}{50}=8\,\mathrm{cm}'),('Distingue dibujo y cota',r'\text{longitud impresa: }8\,\mathrm{cm};\quad\text{dimensión real: }4\,\mathrm m')],
 r'La razón sin unidades mantiene la geometría, mientras las cotas permiten fabricar o verificar la pieza sin depender del zoom.',
 r'Dividir metros entre una escala y etiquetar el resultado como centímetros sin conversión cambia la medida por un factor de cien.',[
 C('En una escala de reducción uno a veinte, ¿qué representan dos centímetros dibujados?',r'E=1:20',['Un décimo de centímetro real','Cuarenta centímetros reales','Veinte metros reales'],1,'Cada centímetro dibujado corresponde a veinte de la misma unidad.',r'\(2\,\mathrm{cm}\times20=40\,\mathrm{cm}\) reales.'),
 N('Obtén la longitud real en metros.',r'E=1:20,\qquad L_{\mathrm{dibujo}}=3\,\mathrm{cm}',0.6,'Multiplica por veinte y convierte centímetros a metros.',r'\(L_{\mathrm{real}}=3(20)=60\,\mathrm{cm}=0.6\,\mathrm m\).','m'),
 C('¿Qué dato conviene usar para conocer la dimensión real de una pieza en un plano con cotas?',r'\text{Plano mostrado con zoom variable}',['La medida con regla sobre el teléfono','El número de píxeles de la captura','La cota indicada, con sus unidades'],2,'El tamaño visual cambia al ampliar la pantalla.',r'La cota comunica la dimensión real. Medir la pantalla depende del zoom y no conserva automáticamente la escala física.')])

U('orthographic','Vistas ortogonales: reconstruir un objeto desde sus proyecciones',['dibujo','algebra-ga','calculo-geometria'],
 'Cada vista guarda dos coordenadas y oculta una.',
 r'La proyección ortogonal sobre un plano elimina la componente perpendicular a él. Vistas coordinadas permiten reconstruir dimensiones y posiciones sin perspectiva. Una sola vista normalmente no determina un sólido: objetos distintos pueden compartir una misma silueta.',
 r'Imagina mirar una caja de frente, desde arriba y desde un costado sin inclinar la mirada. De frente ves ancho y alto; desde arriba ves ancho y profundidad. Ninguna mirada muestra por sí sola las tres medidas.',
 r'P=(x,y,z),\quad\pi_{xy}(P)=(x,y),\quad\pi_{xz}(P)=(x,z),\quad\pi_{yz}(P)=(y,z)',
 r'Las proyecciones son ortogonales sobre los planos coordenados. Declara los ejes y la convención de colocación de vistas; primer y tercer diedro organizan las vistas de manera diferente.',
 r'Proyecta el punto \(P=(2,3,4)\) en planta, alzado y perfil, usando \(z\) como altura y \(x\) como ancho.',
 [('Planta: elimina la altura',r'\pi_{xy}(P)=(2,3)'),('Alzado: elimina la profundidad',r'\pi_{xz}(P)=(2,4)'),('Perfil: elimina el ancho',r'\pi_{yz}(P)=(3,4)')],
 r'Compartir coordenadas entre vistas permite alinear puntos y detectar contradicciones en un dibujo.',
 r'Un segmento inclinado respecto al plano de proyección no muestra su longitud verdadera en esa vista.',[
 C('¿Qué dimensiones muestra el alzado en la convención del ejemplo?',r'\pi_{xz}(x,y,z)=(x,z)',['Ancho y altura','Ancho y profundidad','Solo profundidad'],0,'La coordenada vertical se conserva junto con el ancho.',r'El alzado conserva \(x\) y \(z\); la profundidad \(y\) queda oculta.'),
 N('¿Qué altura conserva la proyección frontal de este punto?',r'P=(5,2,7),\qquad\pi_{xz}(P)',7,'La altura está en la tercera coordenada.',r'\(\pi_{xz}(P)=(5,7)\): la altura conservada es \(7\).'),
 C('¿Cuándo se observa la longitud verdadera de un segmento en una proyección ortogonal?',r'\ell_{\mathrm{proyectada}}\le\ell_{\mathrm{real}}',['Cuando el segmento es paralelo al plano de proyección','Cuando es perpendicular al plano','Siempre, en cualquier orientación'],0,'La proyección elimina la componente perpendicular.',r'Si el segmento es paralelo al plano, no pierde componente; si es perpendicular, se proyecta como un punto.')])

U('fouriertransform','Transformada de Fourier: un pulso y su espectro',['matematicas-avanzadas'],
 'Una señal no periódica también puede describirse con frecuencias.',
 r'La transformada de Fourier reúne la contribución de cada frecuencia angular a una señal. A diferencia de una serie de Fourier periódica, el espectro puede ser continuo. La convención debe declarar el signo de la exponencial y los factores de normalización; cambiar de convención cambia esos factores, no el fenómeno.',
 r'Una nota sostenida repite un patrón; un golpe corto no. Aunque el golpe no se repita, contiene una mezcla de frecuencias. La transformada describe esa mezcla, y un pulso más breve necesita un espectro más extendido.',
 r'F(\omega)=\int_{-\infty}^{\infty}f(t)e^{-i\omega t}\,dt,\qquad f(t)=\frac1{2\pi}\int_{-\infty}^{\infty}F(\omega)e^{i\omega t}\,d\omega',
 r'La transformada integral existe para señales absolutamente integrables. La inversión necesita hipótesis adicionales o una interpretación adecuada; en un salto, bajo condiciones usuales de regularidad, recupera el promedio de límites laterales. Aquí se usa frecuencia angular, no frecuencia en ciclos por unidad de tiempo.',
 r'Encuentra el espectro de un pulso de altura uno, que vale uno entre \(-1\) y \(1\), y cero fuera de ese intervalo.',
 [('Reduce al intervalo del pulso',r'F(\omega)=\int_{-1}^{1}e^{-i\omega t}\,dt'),('Integra para frecuencia no nula',r'F(\omega)=\frac{e^{i\omega}-e^{-i\omega}}{i\omega}=\frac{2\sin\omega}{\omega},\qquad\omega\ne0'),('Completa el valor en el origen',r'F(0)=\int_{-1}^{1}1\,dt=2=\lim_{\omega\to0}\frac{2\sin\omega}{\omega}')],
 r'La frecuencia cero suma toda el área con signo de la señal. El caso especial en el origen se obtiene de la integral, sin dividir entre cero.',
 r'Confundir frecuencia angular con frecuencia ordinaria introduce factores de \(2\pi\) y desplaza todo el eje del espectro.',[
 C('Con la convención indicada, ¿qué representa la transformada en frecuencia cero?',r'F(0)=\int_{-\infty}^{\infty}f(t)\,dt',['El área con signo bajo la señal','La pendiente inicial de cualquier señal','Siempre el número cero'],0,'La exponencial vale uno cuando su frecuencia es cero.',r'\(e^{-i(0)t}=1\); por tanto, \(F(0)\) es la integral de la señal.'),
 N('Obtén el valor de la transformada en frecuencia cero para este pulso.',r'f(t)=\begin{cases}3,&|t|\le2,\\0,&|t|>2.\end{cases}',12,'Multiplica la altura del pulso por la longitud de su intervalo.',r'El intervalo mide \(4\) y la altura es \(3\), así que \(F(0)=3(4)=12\).'),
 C('¿Qué ocurre con el espectro si la señal se retrasa?',r'g(t)=f(t-t_0),\qquad t_0>0',[r'\(G(\omega)=e^{-i\omega t_0}F(\omega)\)',r'\(G(\omega)=F(\omega)-t_0\)',r'\(G(\omega)=0\)'],0,'Sustituye la variable de integración por el tiempo antes del retraso.',r'Con \(u=t-t_0\), la exponencial separa el factor \(e^{-i\omega t_0}\). El retraso cambia la fase y conserva el módulo del espectro.')])

if __name__=='__main__':
    def normalize(v):
        if isinstance(v,str):return re.sub(r'(?:\\prime)+',lambda m:'^{'+m.group(0)+'}',v)
        if isinstance(v,list):return [normalize(x) for x in v]
        if isinstance(v,dict):return {k:normalize(x) for k,x in v.items()}
        return v
    UNITS=normalize(UNITS)
    ids=[u['id'] for u in UNITS]
    assert len(UNITS)==37 and len(set(ids))==len(ids)
    assert all(i.isascii() and i.isalpha() and i.islower() for i in ids)
    # Mathematical Advanced 2016 is complex analysis and Fourier. Shared
    # prerequisites stay available in their actual courses without inflating
    # this program's learning coverage with algebra/vector-calculus/ODE topics.
    advanced_core={'complexplane','analyticcomplex','fourier','fouriertransform'}
    for u in UNITS:
        if u['id'] not in advanced_core and 'matematicas-avanzadas' in u['subjectIds']:
            u['subjectIds'].remove('matematicas-avanzadas')
            u['subjectNames']=[NAMES[s] for s in u['subjectIds']]
    # A generic oscillator does not represent a polynomial trajectory.
    next(u for u in UNITS if u['id']=='kinematics')['viz']=None
    target=ROOT/'dist/data/learning-math.json'
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(json.dumps(UNITS,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(UNITS)} units; {sum(len(u["questions"]) for u in UNITS)} original questions; {target}')
