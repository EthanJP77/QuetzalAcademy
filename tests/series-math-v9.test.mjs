import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {seriesProblems} from '../dist/js/series-data.js';
import {evaluate,verify,polynomial} from '../dist/js/math.js';

const byId=Object.fromEntries(seriesProblems.map(p=>[p.id,p]));
const close=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,`${a} ≠ ${b}`);
const slope=(f,x,h=1e-5)=>(f(x+h)-f(x-h))/(2*h);
function numeric(id,position,expected){const q=byId[id].steps[position-1].question;assert.equal(q.type,'number');close(evaluate(q.answer),expected,Math.max(1e-10,Math.abs(expected)*1e-10));assert.ok(verify(q,String(expected)).ok);}
function algebra(id,position,independent){const q=byId[id].steps[position-1].question;assert.equal(q.type,'expr');assert.equal(polynomial(q.answer),polynomial(independent));assert.ok(verify(q,independent).ok);}
function transfer(id,expected){const q=byId[id].similar;assert.equal(q.type,'number');close(evaluate(q.answer),expected,1e-9);}

test('V9: JSON y módulo contienen los mismos doce originales, con 72 pasos participativos',()=>{
  assert.deepEqual(seriesProblems,JSON.parse(readFileSync(new URL('../dist/data/series-v9.json',import.meta.url))));
  assert.equal(seriesProblems.length,12);
  assert.equal(new Set(seriesProblems.map(p=>p.id)).size,12);
  assert.equal(seriesProblems.reduce((n,p)=>n+p.steps.length,0),72);
  const references=new Set(['2.16','2.19','2.18','2.21','2.29','2.32','2.6','2.2','2.23','2.26','2.28','2.22']);
  for(const [i,p] of seriesProblems.entries()){
    assert.match(p.id,/^[A-Za-z]+$/);
    assert.equal(p.number,i+1);
    assert.equal(p.subjectId,'calculo-diferencial-integral');
    assert.equal(p.seriesId,'derivada-aplicaciones');
    assert.equal(p.source.kind,'original-equivalent');
    assert.equal(p.source.permission,'no reproduction claimed');
    assert.match(p.source.url,/^https:\/\/dcb\.ingenieria\.unam\.mx\//);
    const ref=p.source.reference.match(/ejercicio (\d+\.\d+)/)?.[1];
    assert.ok(references.has(ref));
    assert.ok(Number.isInteger(p.source.page)&&p.source.page>=2&&p.source.page<=6);
    for(const key of ['prompt','asked','method','basicIntro','interpretation'])assert.ok(p[key]?.length>15,`${p.id}:${key}`);
    assert.ok(p.resultTex?.length>0,`${p.id}:resultTex`);
    assert.ok(p.known.length>=2&&p.prerequisites.length>=3&&p.commonMistakes.length>=3);
    assert.ok(p.check.text&&p.check.tex);
    assert.equal(p.steps.length,6);
    for(const s of p.steps){
      for(const key of ['title','why','explanation','formula'])assert.ok(s[key]?.length,`${p.id}:${key}`);
      const q=s.question;
      assert.ok(['choice','number','expr'].includes(q.type));
      assert.ok(q.prompt&&q.hint&&q.explain);
      assert.equal(typeof q.formula,'string');
      assert.equal(typeof q.answer,'string');
      assert.ok(verify(q,q.answer).ok,`${p.id}: ${q.answer}`);
      if(q.type==='choice'){
        assert.ok(q.options.length>=3);
        assert.ok(Number(q.answer)>=0&&Number(q.answer)<q.options.length);
        for(let j=0;j<q.options.length;j++)if(String(j)!==q.answer)assert.equal(verify(q,String(j)).ok,false);
      }
    }
    assert.ok(verify(p.similar,p.similar.answer).ok,`${p.id}: transferencia`);
  }
});

test('Sombra: triángulos semejantes y diferencias temporales independientes',()=>{
  const H=5,h=2,d=6,speed=-1.2;
  const shadow=distance=>h*distance/(H-h);
  close(H/(d+shadow(d)),h/shadow(d));
  numeric('shadowwalk',3,h/(H-h));
  numeric('shadowwalk',4,shadow(d));
  numeric('shadowwalk',6,shadow(d+speed)-shadow(d));
  close(slope(t=>shadow(d+speed*t),0),-.8);
  transfer('shadowwalk',1.5*(-2)/(6-1.5));
  assert.equal(verify(byId.shadowwalk.steps[5].question,'0.8').ok,false);
});

test('Cono: volumen geométrico, regla de la cadena y evolución temporal',()=>{
  const Q=2,h=2;
  const volume=height=>Math.PI*(height/2)**2*height/3;
  const dVdh=slope(volume,h);
  const heightAtTime=t=>Math.cbrt(12*(volume(h)+Q*t)/Math.PI);
  numeric('cementcone',1,h/2);
  numeric('cementcone',4,Math.PI*h*h/4);
  numeric('cementcone',5,Q/(Math.PI*h*h/4));
  close(dVdh*(2/Math.PI),Q,1e-8);
  close(slope(heightAtTime,0),2/Math.PI,1e-8);
  transfer('cementcone',Q/(Math.PI*4*4/4));
});

test('Papalote: Pitágoras y derivada horizontal obtenida de un modelo temporal',()=>{
  const height=30,L=50,Lp=.8;
  const x=Math.sqrt(L*L-height*height);
  const xp=L*Lp/x;
  numeric('kiteflight',2,x);
  numeric('kiteflight',4,L/x);
  numeric('kiteflight',5,xp);
  numeric('kiteflight',6,L*Lp);
  close(slope(t=>Math.sqrt((L+Lp*t)**2-height*height),0),xp,1e-7);
  close(x*xp,L*Lp);
  transfer('kiteflight',20*1.2/Math.sqrt(20**2-12**2));
});

test('Cuadrado: el área derivada coincide con la geometría de sus lados',()=>{
  const d=8,dp=.25;
  const area=diagonal=>(diagonal/Math.SQRT2)**2;
  numeric('squarediagonal',2,1/2);
  numeric('squarediagonal',3,area(d));
  numeric('squarediagonal',5,slope(t=>area(d+dp*t),0));
  close(slope(t=>area(d+dp*t),0),2,1e-7);
  assert.ok(area(d+dp)-area(d)>2,'La derivada instantánea no es el incremento exacto de un minuto.');
  transfer('squarediagonal',10*.6);
});

test('Cerca: máximo global por completar el cuadrado y revisar todo el dominio',()=>{
  const perimeter=24,half=perimeter/2;
  const area=x=>x*(half-x);
  algebra('gardenfence',1,`${half}-x`);
  algebra('gardenfence',2,`x*(${half}-x)`);
  algebra('gardenfence',3,`${half}-2*x`);
  numeric('gardenfence',4,perimeter/4);
  numeric('gardenfence',6,area(perimeter/4));
  for(let x=.05;x<12;x+=.05)assert.ok(area(x)<=36+1e-12);
  close(area(6),36);
  close(2*6+2*6,perimeter);
  transfer('gardenfence',(40/4)**2);
});

test('Página: área de texto, dimensiones totales y mínimo positivo independiente',()=>{
  const text=48,sideTotal=2,verticalTotal=4;
  const S=x=>(x+sideTotal)*(text/x+verticalTotal);
  const x=Math.sqrt(sideTotal*text/verticalTotal),y=text/x;
  numeric('pageframe',5,x);
  numeric('pageframe',6,y+verticalTotal);
  close(x*y,text);
  close(S(x),56+16*Math.sqrt(6));
  close(slope(S,x),0,1e-7);
  for(const trial of [0.1,.5,1,2,4,6,8,12,24,100])assert.ok(S(trial)>=S(x));
  transfer('pageframe',Math.sqrt(2*32/4)+2);
  assert.equal(verify(byId.pageframe.steps[5].question,String(y)).ok,false,'Se solicita la página, no el texto.');
});

test('Tangente: contacto y pendiente verificados con f, recta y error local',()=>{
  const f=x=>x*x,a=-1;
  const m=2*a,b=f(a)-m*a;
  const line=x=>m*x+b;
  numeric('tangenttouch',1,f(a));
  algebra('tangenttouch',2,'x+x');
  numeric('tangenttouch',3,m);
  algebra('tangenttouch',5,`${m}*x+(${b})`);
  numeric('tangenttouch',6,line(a));
  close(slope(f,a),m,1e-8);
  for(const x of [-3,-1.01,-1,0,2])close(f(x)-line(x),(x+1)**2);
  assert.equal(polynomial(byId.tangenttouch.similar.answer),polynomial('6*(x-3)+9'));
});

test('Cadena: expansión independiente y comprobación numérica de la composición',()=>{
  const f=x=>(3*x+1)**3;
  numeric('chainmachine',3,3);
  algebra('chainmachine',4,'81*x^2+54*x+9');
  numeric('chainmachine',5,3*1+1);
  numeric('chainmachine',6,81+54+9);
  for(const x of [-2,-.5,0,1,3])close(slope(f,x),9*(3*x+1)**2,1e-6);
  assert.equal(polynomial(byId.chainmachine.similar.answer),polynomial('64*x^3-96*x^2+48*x-8'));
});

test('Implícita: pendiente del arco explícito, contacto y perpendicularidad',()=>{
  const x=3,y=4,R=5;
  const mt=-x/y,mn=y/x;
  numeric('implicitcircle',1,x*x+y*y);
  numeric('implicitcircle',4,mt);
  algebra('implicitcircle',5,`${mt}*x+${y-mt*x}`);
  numeric('implicitcircle',6,mn);
  close(slope(z=>Math.sqrt(R*R-z*z),x),mt,1e-7);
  close(mt*mn,-1);
  close(mt*x+(y-mt*x),y);
  close(mn*x,y);
  transfer('implicitcircle',-8/6);
});

test('Análisis: tablas de signo, extremos locales e inflexión por cambio de concavidad',()=>{
  const f=x=>x**3-3*x,fp=x=>3*x*x-3,fpp=x=>6*x;
  algebra('curvejourney',1,'3*(x-1)*(x+1)');
  numeric('curvejourney',2,Math.sqrt(1));
  numeric('curvejourney',4,f(-1));
  numeric('curvejourney',5,fpp(-1));
  numeric('curvejourney',6,0);
  assert.ok(fp(-2)>0&&fp(0)<0&&fp(2)>0);
  assert.ok(fpp(-1)<0&&fpp(1)>0);
  assert.ok(f(-1)>f(-1.1)&&f(-1)>f(-.9));
  assert.ok(f(1)<f(.9)&&f(1)<f(1.1));
  close(slope(fp,-1),fpp(-1),1e-7);
  transfer('curvejourney',2**3-12*2);
});

test('Valor Medio y Rolle: cada c es interior y satisface la ecuación correcta',()=>{
  const f=x=>x*x,fp=x=>2*x,a=1,b=3;
  const secant=(f(b)-f(a))/(b-a),c=secant/2;
  numeric('meanvalues',2,secant);
  algebra('meanvalues',3,'x+x');
  numeric('meanvalues',4,c);
  numeric('meanvalues',6,0);
  assert.ok(c>a&&c<b);close(fp(c),secant);
  close(f(-1),f(1));close(fp(0),0);
  assert.ok(-1<0&&0<1);
  assert.notEqual(f(a),f(b),'Rolle no aplica en [1,3].');
  transfer('meanvalues',((f(6)-f(2))/(6-2))/2);
});

test('Diferenciales: valor lineal, dirección y cota del error comprobados con raíz real',()=>{
  const base=9,target=9.12,dx=target-base;
  const derivative=1/(2*Math.sqrt(base)),dy=derivative*dx;
  const approximation=Math.sqrt(base)+dy;
  numeric('differentialestimate',2,dx);
  numeric('differentialestimate',4,derivative);
  numeric('differentialestimate',5,dy);
  numeric('differentialestimate',6,approximation);
  assert.ok(approximation>Math.sqrt(target));
  assert.ok(approximation-Math.sqrt(target)<1e-4);
  close(approximation**2,9.1204);
  transfer('differentialestimate',Math.sqrt(16)+(16.08-16)/(2*Math.sqrt(16)));
});

test('La equivalencia de respuestas libres conserva el dominio polinómico',()=>{
  const q=byId.gardenfence.steps[1].question;
  assert.equal(verify(q,'x*(12-x)').ok,true);
  assert.equal(verify(q,'(12*x^2-x^3)/x').ok,false,'No aceptar un hueco removible en x=0 como polinomio global.');
  assert.equal(verify(q,'12*x+x^2').ok,false);
  assert.equal(verify(q,'12*x-x^2+0.001').ok,false,'La equivalencia se comprueba exactamente, no mediante puntos al azar.');
});
