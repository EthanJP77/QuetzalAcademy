import test from 'node:test';
import assert from 'node:assert/strict';
import {findLesson} from '../dist/js/content.js';
import {evaluate,polynomial} from '../dist/js/math.js';
test('Resultados originales de matemáticas: cálculo independiente de 36 preguntas',()=>{
 const expected={complexplane:Math.hypot(5,12),gausssystems:(9+3)/2,vectorprojection:2*4-1*2+3*0,conicgeometry:2*Math.sqrt(36),vectorbases:4,lineartransform:Math.abs(3*-2),eigenvectors:12/3,orthogonalprojection:7,accumulation:2**3,substitutionintegral:(2**2-1**2)/2,parts:1,geometricseries:5/(1-.2),gradient:2*2,doubleintegral:2*3*2,lineintegral:4*2-1*3,fourier:2*4,analyticcomplex:2*3,separableode:3*2,linearode:12/3,harmonicode:Math.sqrt(16),laplace:5,newtonroot:2-(4-3)/4,trapezoid:(0+2*1+2*4+9)/2,interpolation:2+(10-2)/4,forcebalance:Math.hypot(3,4),moments:3*4,kinematics:2+6*3,workenergy:2*3**2/2,bayes:.75*.02+.25*.06,binomial:6*.5**4,normalmodel:(84-70)/7,confidenceinterval:1.96*8/Math.sqrt(64),regression:3/2,drawingscale:3*20/100,orthographic:7,fouriertransform:3*4};
 assert.equal(Object.keys(expected).length,36);for(const [id,want]of Object.entries(expected)){const q=findLesson(id).questions.find(q=>q.type==='number');assert.ok(q,id);assert.ok(Math.abs(evaluate(q.answer)-want)<1e-11,id);}
});
test('Expansión polinómica original verificada por coeficientes exactos',()=>{const q=findLesson('polynomialroots').questions.find(q=>q.type==='expr');assert.equal(polynomial(q.answer),polynomial('(x-4)*(x+2)'));});
test('Porcentajes de respuestas conservan la unidad indicada',async()=>{const {verify}=await import('../dist/js/math.js');const {unitTex}=await import('../dist/js/rendering.js');assert.equal(verify({type:'number',answer:'50',unit:'%'},'50%').ok,true);assert.equal(verify({type:'number',answer:'50',unit:'%'},'50').ok,true);assert.equal(verify({type:'number',answer:'50',unit:'%'},'.5').ok,false);assert.equal(unitTex('%'),String.raw`\%`);});
