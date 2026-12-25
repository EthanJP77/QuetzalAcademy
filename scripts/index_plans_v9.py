#!/usr/bin/env python3
"""Rebuild the manually verified FI curriculum index. No PDFs are redistributed.

Source: first page of the official curriculum maps, visually checked 2026-10-23.
Blank courseId means there is no verified correspondence with the local DCB
catalogue, not that the course is absent from the official curriculum.
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHECKED = '2026-10-23'
BASE = 'https://www.ingenieria.unam.mx/programas_academicos/images/licenciatura'

# Field order: local courseId | exact course title (case normalized) | credits | code.
# Blank line separates actual semesters. Optative blocks remain blocks; they are
# not expanded into courses that every student must take.
AERO = '''algebra|Álgebra|8|
calculo-geometria|Cálculo y Geometría Analítica|12|
quimica|Química|10|
fundamentos-fisica|Fundamentos de Física|6|
|Introducción a la Ingeniería Aeroespacial|4|
|Redacción y Exposición de Temas de Ingeniería|6|
|Igualdad de Género en Ingeniería|0|8000

algebra-lineal|Álgebra Lineal|8|
calculo-integral|Cálculo Integral|8|
estatica|Estática|8|
|Medio Ambiente Aeroespacial|4|
|Fundamentos de Programación|10|
|Dibujo Industrial|8|

|Fundamentos de Probabilidad y Estadística|8|
calculo-vectorial|Cálculo Vectorial|8|
ecuaciones-diferenciales|Ecuaciones Diferenciales|8|
cinematica-dinamica|Cinemática y Dinámica|8|
|Termodinámica|10|
|Cultura y Comunicación|2|

|Análisis de Sistemas y Señales|10|
electricidad-magnetismo|Electricidad y Magnetismo|10|
analisis-numerico|Análisis Numérico|8|
matematicas-avanzadas|Matemáticas Avanzadas|8|
|Fundamentos de Mecánica de Vuelo|6|
|Optativa de Ciencias Sociales y Humanidades|6|

|Análisis de Circuitos Eléctricos|10|
|Teoría Electromagnética|10|
|Derecho Aéreo y Espacial|6|
|Mecánica de Fluidos I|10|
|Ingeniería de Materiales|10|
|Introducción a la Economía|8|

|Dispositivos y Circuitos Electrónicos|10|
|Sistemas de Comunicaciones|8|
|Modelado de Sistemas Físicos|8|
|Ingeniería Térmica|8|
|Mecánica de Sólidos|8|
|Ética Profesional|6|

|Diseño Digital|10|
|Fundamentos de Sistemas Electrónicos Analógicos|10|
|Control Automático|8|
|Aerodinámica|6|
|Vibraciones|6|
|Evaluación de Proyectos de Inversión|8|

|Fundamentos de Antenas y Sistemas de Radiotranceptores|8|
|Transferencia de Calor|10|
|Aviónica I|6|
|Sistemas de Propulsión|6|
|Estructuras Aeroespaciales|6|
|Desarrollo de Emprendedores|8|

|Modelado Basado en Diseño|10|
|Obligatoria de Elección del Campo de Profundización (bloque 1)|8|
|Obligatoria de Elección del Campo de Profundización (bloque 2)|8|
|Obligatoria de Elección del Campo de Profundización (bloque 3)|8|
|Obligatoria de Elección del Campo de Profundización (bloque 4)|6|
|Recursos y Necesidades de México|8|

|Optativa de Elección del Campo de Profundización (bloque 1)|6|
|Optativa de Elección del Campo de Profundización (bloque 2)|6|
|Optativa de Elección del Campo de Profundización (bloque 3)|6|
|Optativa de Ciencias Económico Administrativas|6|'''

COMPUTACION = '''algebra|Álgebra|8|1120
calculo-geometria|Cálculo y Geometría Analítica|12|1121
quimica|Química|10|1123
fundamentos-fisica|Fundamentos de Física|6|1130
|Fundamentos de Programación|10|1122
|Igualdad de Género en Ingeniería|0|8000

algebra-lineal|Álgebra Lineal|8|1220
calculo-integral|Cálculo Integral|8|1221
mecanica|Mecánica|12|1228
|Redacción y Exposición de Temas de Ingeniería|6|1124
|Estructura de Datos y Algoritmos I|10|1227

probabilidad|Probabilidad|8|1436
calculo-vectorial|Cálculo Vectorial|8|1321
ecuaciones-diferenciales|Ecuaciones Diferenciales|8|1325
|Cultura y Comunicación|2|1222
|Estructura de Datos y Algoritmos II|10|1317
|Programación Orientada a Objetos|10|1323

|Fundamentos de Estadística|8|1445
electricidad-magnetismo|Electricidad y Magnetismo|10|1414
analisis-numerico|Análisis Numérico|8|1433
matematicas-avanzadas|Matemáticas Avanzadas|8|1424
|Estructuras Discretas|8|0119

|Estructura y Programación de Computadoras|8|1503
|Dispositivos Electrónicos|10|0138
|Lenguajes Formales y Autómatas|8|0442
|Señales y Sistemas|8|1473
|Ingeniería de Software|8|1531

|Sistemas Operativos|8|0840
|Diseño Digital Moderno|10|1645
|Bases de Datos|14|1644
|Circuitos Eléctricos|8|1562
|Administración de Proyectos de Software|8|1643

|Finanzas en la Ingeniería en Computación|6|1537
|Diseño Digital VLSI|8|1535
|Inteligencia Artificial|8|0406
|Compiladores|8|0434
|Sistemas de Comunicaciones|8|1686
|Introducción a la Economía|8|1413

|Optativa(s) de Ciencias Sociales y Humanidades|6|
|Microcomputadoras|8|1672
|Computación Gráfica e Interacción Humano-Computadora|10|1590
|Ética Profesional|6|1052
|Redes de Datos Seguras|14|1598

|Organización y Arquitectura de Computadoras|8|1867
|Fundamentos de Sistemas Embebidos|8|1858
|Sistemas Distribuidos|8|1959
|Optativa de Campo de Profundización|8|
|Recursos y Necesidades de México|8|2080

|Asignaturas Optativas de Campo de Profundización (bloque de 40 créditos)|40|'''

CIVIL = '''algebra|Álgebra|8|1120
calculo-geometria|Cálculo y Geometría Analítica|12|1121
|Representaciones Gráficas|8|1128
|Programación Básica|6|1127
|Redacción y Exposición de Temas de Ingeniería|6|1124
|Igualdad de Género en Ingeniería|0|8000

algebra-lineal|Álgebra Lineal|8|1220
calculo-integral|Cálculo Integral|8|1221
estatica|Estática|8|1223
|Geología|9|1506
|Geomática Básica|9|1229
|Cultura y Comunicación|2|1222

ecuaciones-diferenciales|Ecuaciones Diferenciales|8|1325
calculo-vectorial|Cálculo Vectorial|8|1321
cinematica-dinamica|Cinemática y Dinámica|8|1322
|Estructuras Isostáticas|9|0275
|Recursos de la Construcción|6|1407
sistemas-tem|Sistemas Termodinámicos y Electromagnetismo|8|1333

probabilidad|Probabilidad|8|1436
analisis-numerico|Análisis Numérico|8|1433
sistemas-quimicos|Sistemas Químicos en Ingeniería|6|1450
|Mecánica de Materiales I|9|0465
|Procedimientos Constructivos de Elementos de Estructuras|6|1444
|Optativa de Ciencias Sociales y Humanidades (bloque de 2 créditos)|2|
|Fundamentos de Mecánica del Medio Continuo|6|1555

|Ingeniería de Sistemas I|6|0387
|Hidráulica Básica|9|1402
|Ingeniería Ambiental I|6|1595
|Mecánica de Materiales II|9|0466
|Programación y Presupuestación|6|1596
|Introducción a la Economía|8|1413

|Ingeniería de Sistemas II|9|1731
|Hidráulica de Máquinas y Transitorios|9|1730
|Ingeniería Ambiental II|6|2601
|Estadística Aplicada a la Ingeniería Civil|6|2600
|Comportamiento de Suelos|9|1601
|Ética Profesional|6|1052

|Planeación|6|0642
|Hidráulica de Canales|9|1507
|Análisis Estructural|9|1703
|Mecánica de Suelos|9|1714
|Movimiento de Tierras|6|1608
|Abastecimiento de Agua Potable|6|0032

|Alcantarillado Sanitario y Pluvial|6|2800
|Hidrología|9|0379
|Dimensionamiento de Elementos Estructurales|6|2801
|Cimentaciones|9|0152
|Edificación|6|0234
|Ingeniería de Tránsito|6|2803
|Optativa de Ciencias Sociales y Humanidades (bloque de 4 créditos)|4|

|Evaluación de Proyectos|6|2156
|Obras Hidráulicas|9|0610
|Diseño Estructural|9|0230
|Tratamiento de Aguas Residuales|9|1935
|Recursos y Necesidades de México|8|2080
|Ingeniería del Transporte I|6|2913

|Administración en Ingeniería|6|1760
|Optativas de una de las seis áreas (al menos 18 créditos)|18|
|Optativas de una o dos de las cinco áreas restantes (al menos 12 créditos)|12|
|Ingeniería del Transporte II|6|2915
|Integración de Proyectos|4|2916'''


def semesters(text):
    result = []
    for number, block in enumerate(text.strip().split('\n\n'), 1):
        courses = []
        for row in block.splitlines():
            cid, title, credits, code = row.split('|')
            course = {'courseId': cid or None, 'title': title, 'credits': int(credits)}
            if code:
                course['code'] = code
            courses.append(course)
        result.append({'number': number, 'courses': courses})
    return result


def make_plan(career, slug, year, data, notes):
    folder = {'aeroespacial': 'Aeroespacial', 'computacion': 'Computacion', 'civil': 'Civil'}[slug]
    url = f'{BASE}/{folder}/{year}/mapa_curricular_{slug}_{year}.pdf'
    return {'id': f'{slug}-{year}', 'career': career, 'plan': str(year),
            'title': f'{career} · Plan {year}', 'sourceUrl': url,
            'verification': 'verified', 'semesters': semesters(data), 'notes': notes}


common = [
    'Se transcriben los 10 semestres del mapa curricular oficial; los bloques optativos son requisitos de créditos, no asignaturas individuales ni una selección obligatoria de todas las opciones.',
    'courseId vincula una materia de mismo nombre con el catálogo de recursos DCB de la aplicación. No acredita equivalencia curricular ni garantiza que todos los recursos de esa página correspondan a esta clave y plan.',
    'courseId:null identifica materias fuera del catálogo local o correspondencias que no se han confirmado. No significa que estén fuera de la DCB; consultar las notas de cada plan.',
    'Los semestres son la ubicación curricular recomendada publicada; no sustituyen el historial, la seriación ni las indicaciones de Administración Escolar.',
    'Los marcadores (L), (L+), (P) y (P+) se omiten del título y se conservan en el documento fuente; no se modifica el número de créditos.',
]
aero_notes = common + [
    'Las asignaturas de Ciencias Básicas se concentran en semestres 1–4. El mapa indica 128 créditos de Ciencias Básicas y 450 créditos totales.',
    'Fundamentos de Probabilidad y Estadística no se divide artificialmente en Probabilidad y Estadística. No tiene correspondencia única en el catálogo local de 38 materias.',
    'Dibujo Industrial no se iguala a Dibujo y Representaciones Gráficas. Modelado de Sistemas Físicos no se iguala a Introducción al Modelado de Fenómenos Físicos.',
    'Termodinámica permanece sin correspondencia: el recurso del catálogo está rotulado plan 2015 y su programa identifica Ingeniería Mecánica. No se ha verificado equivalencia con Aeroespacial.',
    'Los cuatro bloques de elección de 9º semestre (8+8+8+6 créditos) y los tres de 10º (6+6+6) se mantienen con los créditos impresos. Los sufijos de bloque solo distinguen posiciones del mapa.',
]
aero2023 = make_plan('Ingeniería Aeroespacial', 'aeroespacial', 2023, AERO, aero_notes + [
    'El mapa 2023 incorpora Igualdad de Género en Ingeniería, clave 8000, con cero créditos. La nota impresa la establece como requisito de permanencia desde la generación 2023 para inscribir asignaturas de 4º semestre y posteriores.',
])
aero2021 = make_plan('Ingeniería Aeroespacial', 'aeroespacial', 2021, AERO, aero_notes + [
    'Se revisó por separado el mapa 2021; no incluye en su primer semestre Igualdad de Género en Ingeniería. No se le atribuyen requisitos añadidos por el mapa 2023.',
])
aero2021['semesters'][0]['courses'] = [c for c in aero2021['semesters'][0]['courses'] if c.get('code') != '8000']
comp = make_plan('Ingeniería en Computación', 'computacion', 2023, COMPUTACION, common + [
    'El mapa indica 122 créditos de Ciencias Básicas y 438 créditos totales.',
    'Fundamentos de Estadística (1445) queda sin correspondencia: es distinta de Estadística (1569), materia a la que apunta el programa del catálogo local. La DCB publica un programa específico Temario_FE.pdf.',
    'El mapa incluye Igualdad de Género en Ingeniería (8000), cero créditos, como requisito de permanencia desde generación 2023 para asignaturas de 4º semestre en adelante.',
    'Física Cuántica aparece entre las optativas de la segunda página, no como materia obligatoria del semestre 10. No se incorpora automáticamente a las materias cursadas.',
])
civil = make_plan('Ingeniería Civil', 'civil', 2023, CIVIL, common + [
    'El mapa indica 98 créditos de Ciencias Básicas y 449 créditos totales.',
    'Representaciones Gráficas (1128) no se iguala automáticamente al recurso Dibujo (0054) del catálogo. Estadística Aplicada a la Ingeniería Civil (2600) tampoco se iguala a Estadística (1569).',
    'En el mapa, Ciencias Básicas comprende Álgebra, Cálculo y Geometría Analítica, Álgebra Lineal, Cálculo Integral, Estática, Ecuaciones Diferenciales, Cálculo Vectorial, Cinemática y Dinámica, Sistemas Termodinámicos y Electromagnetismo, Probabilidad, Análisis Numérico y Sistemas Químicos en Ingeniería.',
    'El mapa incluye Igualdad de Género en Ingeniería (8000), cero créditos, como requisito de permanencia desde generación 2023 para asignaturas de 4º semestre en adelante.',
    'Los bloques optativos sociohumanísticos figuran en 4º y 8º con 2 y 4 créditos. El alumno puede cubrir el mínimo mediante otras combinaciones permitidas en las notas del mapa.',
    'Integración de Proyectos y optativas requieren al menos 390 créditos según la nota del mapa. Este índice no implementa un sistema de inscripción ni decide elegibilidad.',
])
plans = [aero2021, aero2023, comp, civil]

sources = [
    {'title': 'Administración Escolar FI · mapas curriculares por carrera y versión', 'url': 'https://escolar.ingenieria.unam.mx/mapas/', 'accessedAt': CHECKED},
    *[{'title': p['title'] + ' · mapa curricular oficial', 'url': p['sourceUrl'], 'accessedAt': CHECKED} for p in plans],
    {'title': 'FI · Ingeniería en Computación · versiones de mapa curricular', 'url': 'https://www.ingenieria.unam.mx/programas_academicos/licenciatura/computacion.php', 'accessedAt': CHECKED},
    {'title': 'FI · Ingeniería Civil · versiones de mapa curricular', 'url': 'https://www.ingenieria.unam.mx/programas_academicos/licenciatura/civil.php', 'accessedAt': CHECKED},
    {'title': 'DCB · programa específico Fundamentos de Estadística (1445)', 'url': 'https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/CA/PyE/Documentos/Temario_FE.pdf', 'accessedAt': CHECKED},
    {'title': 'DCB · programa Cálculo Diferencial e Integral · Tema 2', 'url': 'https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/CDI/Documentos/programa.pdf', 'accessedAt': CHECKED},
]
pending = [
    {'career': 'Ingeniería Aeroespacial · Plan 2026', 'reason': 'No se ha verificado un mapa curricular 2026 de esta carrera. No se transforma el mapa 2021/2023 para suponer uno nuevo.', 'sourceUrl': 'https://www.ingenieria.unam.mx/programas_academicos/licenciatura/aeroespacial.php'},
    {'career': 'Ingeniería en Computación · Plan 2026', 'reason': 'El portal FI enlaza un mapa 2026. Su transcripción por semestre y las correspondencias con recursos DCB están pendientes; no se sustituyen por el plan 2023.', 'sourceUrl': 'https://mapas.ingenieria.unam.mx/mapa-2026?year=2026&carrera=110'},
    {'career': 'Ingeniería Civil · Plan 2026', 'reason': 'El portal FI enlaza un mapa 2026. Su transcripción por semestre y las correspondencias con recursos DCB están pendientes; no se sustituyen por el plan 2023.', 'sourceUrl': 'https://mapas.ingenieria.unam.mx/mapa-2026?year=2026&carrera=107'},
    {'career': 'Ingeniería en Computación · Plan 2016', 'reason': 'La versión existe en el directorio oficial, pero no se han cotejado todos sus semestres. No se le asignan los semestres de 2023.', 'sourceUrl': 'https://escolar.ingenieria.unam.mx/mapas/'},
    {'career': 'Ingeniería Civil · Plan 2016', 'reason': 'La versión existe en el directorio oficial, pero no se han cotejado todos sus semestres. No se le asignan los semestres de 2023.', 'sourceUrl': 'https://escolar.ingenieria.unam.mx/mapas/'},
]
for career in ['Ingeniería Ambiental', 'Ingeniería Eléctrica Electrónica', 'Ingeniería en Telecomunicaciones', 'Ingeniería Geofísica', 'Ingeniería Geológica', 'Ingeniería Geomática', 'Ingeniería Industrial', 'Ingeniería Mecánica', 'Ingeniería Mecatrónica', 'Ingeniería de Minas y Metalurgia', 'Ingeniería Petrolera', 'Ingeniería en Sistemas Biomédicos']:
    pending.append({'career': career, 'reason': 'Carrera reconocida en el directorio FI. Su mapa por versión y semestre aún no se ha transcrito y cotejado en esta entrega; disponible la consulta DCB por áreas sin semestre supuesto.', 'sourceUrl': 'https://escolar.ingenieria.unam.mx/mapas/'})

output = {'checkedAt': CHECKED, 'plans': plans, 'pending': pending, 'sources': sources, 'limits': [
    'Cobertura curricular parcial: tres carreras, cuatro versiones de plan y 40 semestres. No representa todas las carreras ni todos los planes vigentes de la FI.',
    'Verificado significa que carrera, versión, ubicación semestral y créditos se cotejaron con el mapa oficial; no significa que exista una lección, serie o examen implementado para cada materia.',
    'El índice no incluye seriación completa, horarios, mecanismos de inscripción, equivalencias de transición, laboratorios separados ni selección detallada de campos y optativas. Consultar los mapas, Tomos I/II y Administración Escolar.',
    'Los nombres de los bloques optativos se han abreviado y numerado para distinguirlos. Los requisitos y créditos son los del documento fuente.',
    'Los programas y ejercicios institucionales se enlazan en su origen. Los PDF utilizados para cotejo no forman parte de este proyecto.',
    'Cálculo y Geometría Analítica y Cálculo Diferencial e Integral son asignaturas distintas. La ruta interactiva CDI Tema 2 no se asigna automáticamente a CyGA ni se presenta como equivalencia oficial.',
]}

# Structural checks catch accidental edits and curriculum placement regressions.
catalogue = json.loads((ROOT / 'dist/data/dcb-catalog.json').read_text())
known = {c['id'] for c in catalogue['courses']}
for plan in plans:
    assert [s['number'] for s in plan['semesters']] == list(range(1, 11)), plan['id']
    assert sum(c['credits'] for s in plan['semesters'] for c in s['courses']) == (450 if 'aeroespacial' in plan['id'] else 438 if 'computacion' in plan['id'] else 449), plan['id']
    for semester in plan['semesters']:
        for course in semester['courses']:
            assert course['courseId'] is None or course['courseId'] in known, course
            assert course['credits'] >= 0
            assert course['title']
assert not any(c.get('code') == '8000' for s in aero2021['semesters'] for c in s['courses'])
assert all(c['courseId'] != 'calculo-diferencial-integral' for p in plans for s in p['semesters'] for c in s['courses'])

serialized = json.dumps(output, ensure_ascii=False, indent=2) + '\n'
(ROOT / 'dist/data/plans-v9.json').write_text(serialized)
(ROOT / 'dist/js/plans-data.js').write_text('// Generated by scripts/index_plans_v9.py; official maps visually checked.\nexport const academicPlans = ' + serialized.rstrip() + ';\n')
print(json.dumps({'plans': len(plans), 'semesters': 40, 'coursePlacements': sum(len(s['courses']) for p in plans for s in p['semesters']), 'mappedPlacements': sum(c['courseId'] is not None for p in plans for s in p['semesters'] for c in s['courses']), 'credits': {p['id']: sum(c['credits'] for s in p['semesters'] for c in s['courses']) for p in plans}}, ensure_ascii=False))
