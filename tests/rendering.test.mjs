import test from 'node:test';
import assert from 'node:assert/strict';
import {rich,math,svgMath,unitTex,keyLabel} from '../dist/js/rendering.js';
import {lessons,questions} from '../dist/js/content.js';

test('Render mixto conserva prosa, fracciones y ecuaciones separadas',()=>{
 const html=rich(String.raw`La pendiente es \(-\frac34\). Ahora: \[y=4x-4\]`);
 assert.match(html,/math-inline/);assert.match(html,/math-block/);assert.match(html,/\\frac34/);assert.match(html,/La pendiente es/);
});
test('Texto ajeno se escapa también alrededor de una fórmula',()=>{
 const html=rich(String.raw`<img src=x onerror=alert(1)> \(x^2<4\)`);
 assert.ok(!html.includes('<img'));assert.match(html,/&lt;img/);assert.match(html,/x\^2&lt;4/);
});
test('Las 14 lecciones tienen ejemplos separados en pasos',()=>{
 for(const l of lessons){assert.ok(l.exampleSteps.length>=3,l.id);for(const [label,tex]of l.exampleSteps){assert.ok(label.length>5);assert.ok(tex.length>0);assert.ok(!tex.includes('undefined'));}}
});
test('La prosa académica no deja potencias, derivadas o cocientes sin TeX',()=>{
 const values=lessons.flatMap(l=>['idea','example','why','alternate','simple'].map(f=>[l.id+'.'+f,l[f]]));
 values.push(...questions.flatMap(q=>['prompt','hint','explain'].map(f=>[q.id+'.'+f,q[f]])));
 for(const [id,text]of values){const plain=text.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,'');assert.ok(!/[²³⁰¹⁴∞πΔ′″]|[a-z]\^|[a-z](?:\([a-z]\))?=|[a-z]\/[a-z]/.test(plain),id+': '+plain);const opens=(text.match(/\\\(/g)||[]).length,closes=(text.match(/\\\)/g)||[]).length;assert.equal(opens,closes,id);}
});
test('Unidades y etiquetas de gráfica usan el mismo motor matemático',()=>{
 assert.equal(unitTex('m²'),String.raw`\mathrm{m}^2`);const label=svgMath(String.raw`Q=2\,\mathrm{m^3/min}`,10,20);assert.match(label,/foreignObject/);assert.match(label,/math-inline/);assert.match(math(String.raw`f\prime(x)`),/\\prime/);
});
test('Las teclas incompletas conservan su notación sin mensajes de error',()=>{
 for(const key of ['.','(',')','^','/','sin(','sqrt(','asin(','ans','-x^2']){const html=keyLabel(key);assert.ok(!html.includes('Completa'),key);assert.match(html,/math-inline/,key);}
 assert.match(keyLabel('sqrt('),/\\sqrt/);assert.match(keyLabel('/'),/\\frac/);
});
