"""Independent numerical checks from the givens in each original science problem."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
raw=json.loads((ROOT/'dist/data/learning-science.json').read_text())
units=raw if isinstance(raw,list) else raw.get('units',raw.get('lessons'))
expected={
 'dimensiones':54*1000/3600,'incertidumbre':sum([12.1,12.3,12.2])/3,
 'oscilador':math.sqrt(18/2),'campoelectrico':9e9*3e-9/.3**2,
 'gauss':8.85e-9/8.85e-12,'capacitancia':5*8,'circuitos':9/3,
 'lorentz':4e-6*2000*.25,'induccion':100*.01*.2/.05,
 'ondas':340/680,'refraccion':math.sin(math.radians(30))/.25,
 'lentes':1/(1/12-1/24),'interferencia':600e-9*2/.4e-3*1000,
 'gasideal':2*8.314*300/100000,'primeraley':300-120,'entropia':900/450,
 'carnot':(1-400/800)*100,'mol':22/44,'estequiometria':min(2*2,3*2/3),
 'enlaces':4,'equilibrio':2**2/(1*.5),'acidez':-math.log10(1e-4),
 'redox':-1-4*(-2),'gruposorganicos':2,'isomeria':2,'fotones':4-2.5,
 'hidrogeno':-13.6/2**2,'relatividad':1/math.sqrt(1-.6**2),
 'decaimiento':1600*2**(-15/5),'bandas':1240/2,
 'membranas':1*1*8.314*300,'genetica':1/4*100}
for unit in units:
    numeric=[q for q in unit['questions'] if q['type']=='number']
    assert len(numeric)==1,unit['id']
    assert math.isclose(float(numeric[0]['answer']),expected[unit['id']],rel_tol=1e-12,abs_tol=1e-12),unit['id']
assert len(expected)==len(units)==32
print('PASS: 32 independent numerical science results; original givens and SI conversions.')
