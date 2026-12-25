#!/usr/bin/env python3
"""Bounded official-source indexer for Quetzal Academy.

Requires Python 3, lxml and pypdf. Only metadata and curriculum topic headings
are distributed. Institutional PDFs stay in a private cache, never in dist/.
No credentials, login, diagnostic platform or arbitrary recursive crawl.
"""
from __future__ import annotations
import argparse, concurrent.futures, hashlib, io, json, re, unicodedata, shutil, subprocess
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit, urlunsplit, quote
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo
from lxml import html
from pypdf import PdfReader

BASE='https://dcb.ingenieria.unam.mx'
SEEDS={
 'matematicas':BASE+'/coordinaciones/matematicas/',
 'aplicadas':BASE+'/coordinaciones/ciencias-aplicadas/',
 'fisica':BASE+'/coordinaciones/fisica-quimica/',
 'quimica':BASE+'/coordinaciones/fisica-quimica/quimica/quimica-temarios/',
}
NOW=datetime.now(ZoneInfo('America/Mexico_City')).date().isoformat()
UA='QuetzalAcademyAcademicIndex/1.0 (public educational source review)'
MAX_BYTES=12_000_000

def norm(s):return ''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.combining(c))
def clean(s):return ' '.join(s.split()).strip()
def normalize_url(u):
 u=u.strip().replace('\\','/');p=urlsplit(u)
 return urlunsplit((p.scheme,p.netloc,quote(p.path,safe='/%:@+~!$&\'()*;,='),p.query,''))
def official(u):
 host=(urlsplit(u).hostname or '').lower();return host=='unam.mx' or host.endswith('.unam.mx')
def rid(u):return 'dcb-'+hashlib.sha1(u.encode()).hexdigest()[:12]

def get_content(doc):
 candidates=doc.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," entry-content ")]')
 return candidates[0] if candidates else doc

class Client:
 def __init__(self,cache):self.cache=Path(cache);self.cache.mkdir(parents=True,exist_ok=True)
 def paths(self,u):
  key=hashlib.sha256(u.encode()).hexdigest();return self.cache/(key+'.json'),self.cache/(key+'.bin')
 def request(self,u,body=False):
  u=normalize_url(u);meta_path,body_path=self.paths(u)
  if meta_path.exists():
   m=json.loads(meta_path.read_text())
   if m.get('checkedAt')==NOW and (not body or body_path.exists()):
    return m,body_path.read_bytes() if body and body_path.exists() else b''
  m={'url':u,'checkedAt':NOW,'status':'unverified','httpStatus':None,'contentType':'','finalUrl':u};data=b''
  try:
   req=Request(u,headers={'User-Agent':UA},method='GET' if body else 'HEAD')
   try:r=urlopen(req,timeout=18)
   except HTTPError as e:
    if not body and e.code in [403,405]:r=urlopen(Request(u,headers={'User-Agent':UA,'Range':'bytes=0-4095'}),timeout=18)
    else:raise
   with r:
    m.update(httpStatus=r.status,contentType=r.headers.get('Content-Type','').split(';')[0],finalUrl=r.url,status='ok' if r.status<400 else 'unavailable')
    if body:
     data=r.read(MAX_BYTES+1)
     if len(data)>MAX_BYTES:raise ValueError('Document exceeds bounded download limit')
   if body:body_path.write_bytes(data)
  except HTTPError as e:m.update(httpStatus=e.code,status='unavailable',error='HTTP '+str(e.code))
  except Exception as e:m.update(error=type(e).__name__+': '+str(e)[:130])
  meta_path.write_text(json.dumps(m,ensure_ascii=False,indent=2))
  return m,data

def anchors(data,source):
 try:doc=html.fromstring(data)
 except Exception:return []
 root=get_content(doc);out=[]
 for a in root.xpath('.//a[@href]'):
  href=a.get('href','').strip();title=clean(a.text_content())
  if not title or not href or href.startswith(('#','javascript:','mailto:','tel:')):continue
  u=normalize_url(urljoin(source,href))
  if urlsplit(u).scheme not in ['http','https']:continue
  contexts=[]
  for li in a.iterancestors('li'):
   direct=li.xpath('./a|./strong|./b')
   contexts.extend(clean(x.text_content()) for x in direct if x is not a and clean(x.text_content()))
  # Standalone section headings often precede lists, especially on old pages.
  prev=a.xpath('preceding::*[self::h2 or self::h3 or self::h4 or self::h5][1]')
  if prev:contexts.append(clean(prev[0].text_content()))
  out.append({'title':title,'url':u,'context':contexts})
 return out

COURSE_IDS={
 'algebra':'algebra','algebra-ga':'algebra-ga','algebra-lineal':'algebra-lineal','calculo-geometria':'calculo-geometria','calculo-diferencial-integral':'calculo-diferencial-integral','calculo-integral':'calculo-integral','calculo-vectorial':'calculo-vectorial',
 'matematicas-avanzadas':'matematicas-avanzadas','analisis-numerico':'analisis-numerico','ecuaciones-diferenciales':'ecuaciones-diferenciales','mecanica':'mecanica','cinematica-dinamica':'cinematica-dinamica','estatica':'estatica','dibujo':'dibujo','estadistica':'estadistica','probabilidad':'probabilidad',
 'acustica-optica':'acustica-optica','electricidad-magnetismo':'electricidad-magnetismo','electromagnetismo-optica':'electromagnetismo-optica','fisicaa':'fisica','fisica-cuantica':'fisica-cuantica','fisica-experimental':'fisica-experimental','fisica-moderna':'fisica-moderna','fisico-quimica':'fisico-quimica','fundamentos-fisica':'fundamentos-fisica','fundamentos-optica':'fundamentos-optica','biofisica':'biofisica','fisica-estado-solido':'fisica-estado-solido','imff':'modelado-fenomenos-fisicos','fundamentos-tem':'fundamentos-tem','sistemas-tem':'sistemas-tem','termodinamica-2015':'termodinamica',
}
NAMES={'calculo-geometria':'Cálculo y Geometría Analítica','calculo-integral':'Cálculo Integral','calculo-vectorial':'Cálculo Vectorial','algebra':'Álgebra','algebra-ga':'Álgebra y Geometría Analítica','algebra-lineal':'Álgebra Lineal','fisica':'Física','termodinamica':'Termodinámica (plan 2015)','dibujo':'Dibujo y Representaciones Gráficas'}
CHEM_IDS=['sistemas-quimicos','quimica','quimica-ciencias-tierra','quimica-inorganica','biologia','quimica-organica']

def classify(a,inherit=None):
 title=norm(a['title']);url=norm(a['url']);ctx=norm(' '.join(a.get('context',[])));all_=title+' '+url+' '+ctx
 if '/login/' in url or 'examenesenlinea' in url or 'diagnostico' in all_:return None
 if any(w in title for w in ['horario','sinodal','calendario','asesoria','contacto','regresar','servicio social','matriculacion','requerimiento','ingreso al lvm','guia del sistema','reglamento','anuncio','iniciar sesion','acceso','salones','actividades del semestre','plan de contingencia','avance','programacion de examenes','derechos y obligaciones','cartel','mision','vision','politica','fodo','caratula','caratulas','revalidacion','revalidaciones','encuesta','asignacion de profesorado','calendarizacion','guia del profesor','guia para la imparticion','guia opcional para la imparticion','plan de calidad','manual de operacion','formato .pdf','formato .doc','procedimiento']):return None
 if 'programa de actividades' in title:return None
 if 'sugerencia' in title:return None
 if 'examen' in all_ or re.search(r'\b[12](ef|ep)[a-z]?[_-]',url):return 'exam'
 if 'formulario' in all_ or 'lamina' in title or 'tabla de' in title:return 'formulario'
 if 'serie' in all_:return 'series'
 if 'programa' in title or 'temario' in title or 'temario' in url or 'programas de estudio' in ctx:return 'program'
 if 'youtu' in url or 'video' in title:return 'video'
 if any(w in all_ for w in ['apuntes','cuaderno','libro','notas','fasciculo','biblioteca','teoria y ejercicios','monografia','antologia','manual de practicas','manual modalidad']):return 'book'
 if any(w in all_ for w in ['infografia','simulad','interactiv','ejercicios resueltos','presentaciones','materiales de estudio','articulo','boletin']):return 'other'
 if inherit:return inherit
 if re.search(r'\.(pdf|pptx?|docx?)(?:\?|$)',url):return 'other'
 return None

def topic_headings(text):
 # Only numbered rows from the first-page topic table, including wrapped names.
 lines=[clean(x) for x in text.splitlines() if clean(x)]
 starts=[i for i,x in enumerate(lines) if (norm(x) in ['temario','temario:'] or norm(x).startswith('temario con distribuc'))]
 if not starts:return []
 result=[];pending=''
 for i in range(starts[0]+1,min(len(lines)-1,starts[0]+45)):
  if re.fullmatch(r'\d{1,2}\.?',lines[i]) and re.match(r'^[A-Za-zÁÉÍÓÚÑáéíóúñ]',lines[i+1]):
   lines[i]=lines[i]+' '+lines[i+1];lines[i+1]=''
 def finish(value):
  value=re.sub(r'\s+\d+(?:[.,]\d+)?\s*$','',value).strip()
  if 3<len(value)<160:result.append(value)
 for line in lines[starts[0]+1:starts[0]+45]:
  if any(k in norm(line) for k in ['actividad','bibliografia','sugerencia','total']) or line.startswith('___'):
   break
  m=re.match(r'^\d{1,2}[.\s]+([A-ZÁÉÍÓÚÑa-záéíóúñ][^\n]{3,180})$',line)
  if m:
   if pending:finish(pending)
   pending=m.group(1)
  elif pending and not re.search(r'\d+(?:[.,]\d+)?\s*$',pending):
   if re.fullmatch(r'\d+(?:[.,]\d+)?',line):pending+=' '+line
   elif re.search(r'[A-Za-zÁÉÍÓÚáéíóúñ]',line):pending+=' '+line
 if pending:finish(pending)
 return list(dict.fromkeys(result))[:12]

CURATED_TOPIC_FIXES={'algebra-lineal':['Grupos y campos','Espacios vectoriales','Transformaciones lineales','Espacios con producto interno','Operadores lineales en espacios con producto interno']}

def read_syllabus(data,cid,client,url,extracts):
 reader=PdfReader(io.BytesIO(data));first=reader.pages[0].extract_text() or ''
 text='\n'.join(p.extract_text() or '' for p in reader.pages[:4]);method='embedded-text'
 if len(clean(text))<120 or not any(word in norm(text) for word in ['universidad','facultad','objetivo','temario']):
  method='unreadable-image';ocr=extracts/(cid+'-ocr.txt')
  if ocr.exists():first=text=ocr.read_text();method='ocr-first-page'
  elif shutil.which('pdftoppm') and shutil.which('tesseract'):
   _,body_path=client.paths(url);stem=extracts/(cid+'-page1')
   subprocess.run(['pdftoppm','-f','1','-l','1','-r','130','-singlefile','-png',str(body_path),str(stem)],check=True,timeout=45,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
   result=subprocess.run(['tesseract',str(stem)+'.png','stdout','-l','eng','--psm','6'],check=True,timeout=45,capture_output=True,text=True)
   first=text=result.stdout;ocr.write_text(text);method='ocr-first-page'
   Path(str(stem)+'.png').unlink(missing_ok=True)
 (extracts/(cid+'.txt')).write_text(text)
 readable=len(clean(text))>=120
 topics=CURATED_TOPIC_FIXES.get(cid,topic_headings(first) or topic_headings(text)) if readable else []
 return {'topics':topics,'programTopicMethod':'first-page-visual-transcription' if cid in CURATED_TOPIC_FIXES else 'conservative-automatic-extraction','programPages':len(reader.pages),'programTextRead':readable,'programReadMethod':method}

def main():
 ap=argparse.ArgumentParser();ap.add_argument('--cache',default='/workspace/scratch/3303b263d3a6/v8-work/source-cache');ap.add_argument('--output',default='dist/data/dcb-catalog.json');ap.add_argument('--skip-checks',action='store_true');args=ap.parse_args()
 client=Client(args.cache);courses=[];source_pages=[];resources={}
 def map_pool(fn,items):
  with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:return list(ex.map(fn,items))
 seeds=map_pool(lambda kv:(kv[0],kv[1],*client.request(kv[1],True)),SEEDS.items())
 chemistry=[]
 for group,u,meta,data in seeds:
  source_pages.append({'title':{'matematicas':'Coordinación de Matemáticas','aplicadas':'Coordinación de Ciencias Aplicadas','fisica':'Coordinación de Física y Química','quimica':'Temarios de Química'}[group],**meta})
  links=anchors(data,meta['finalUrl'])
  if group=='quimica':chemistry=[a for a in links if '.pdf' in a['url'].lower()];continue
  for a in links:
   tail=urlsplit(a['url']).path.rstrip('/').split('/')[-1].lower()
   if tail not in COURSE_IDS:continue
   cid=COURSE_IDS[tail]
   if any(c['id']==cid for c in courses):continue
   title=NAMES.get(cid,a['title'][:1].upper()+a['title'][1:].lower())
   courses.append({'id':cid,'title':title,'group':group,'sourceUrl':a['url'],'programUrl':None,'pageStatus':'unverified','topics':[],'resourceIds':[],'coverageNote':'El programa enlazado puede corresponder a un plan o carrera específicos; consulta su clave.'})
 for cid,a in zip(CHEM_IDS,chemistry):
  title=re.sub(r'\s*\(\d+\)','',a['title']).replace(' 2015','')
  courses.append({'id':cid,'title':title,'group':'quimica','sourceUrl':SEEDS['quimica'],'programUrl':a['url'],'pageStatus':'ok','topics':[],'resourceIds':[],'coverageNote':'Variante de la sección de Química. Solo se atribuyen materiales cuya procedencia corresponda a esta asignatura; los recursos generales de Química no se asignan a Biología, Orgánica o Inorgánica.'})
 def add(a,course,source,inherit=None):
  kind=classify(a,inherit)
  if not kind:return None
  u=a['url'];key=rid(u)
  if key not in resources:
   match=re.search(r'(?<!\d)(20\d{2})[-_ ]([12])(?!\d)',a['title']+' '+a['url'])
   resources[key]={'id':key,'courseIds':[],'title':a['title'],'type':kind,'url':u,'sourceUrl':source,'status':'source-listed','httpStatus':None,'contentType':'','checkedAt':NOW,'year':match.group(1)+'-'+match.group(2) if match else None}
  rr=resources[key]
  if kind=='program' and rr['type']=='other':rr['type']='program'
  if course['id'] not in rr['courseIds']:rr['courseIds'].append(course['id'])
  if key not in course['resourceIds']:course['resourceIds'].append(key)
  return rr
 course_pages=map_pool(lambda c:(c,*client.request(c['sourceUrl'],True)),[c for c in courses if c['group']!='quimica'])
 expand=[]
 for c,meta,data in course_pages:
  c['sourceUrl']=meta['finalUrl'];c['pageStatus']=meta['status'];c['httpStatus']=meta['httpStatus']
  if meta['status']!='ok':continue
  for a in anchors(data,meta['finalUrl']):
   if c['id']=='mecanica' and norm(a['title']) in ['cinematica y dinamica 2016','estatica 2016']:continue
   if c['id']=='mecanica' and norm(a['title'])=='mecanica 2016':a={**a,'title':'Programa de estudios: '+a['title']}
   rr=add(a,c,meta['finalUrl'])
   if not rr:continue
   if rr['type']=='program' and not c['programUrl']:c['programUrl']=rr['url']
   if rr['type'] in ['series','exam','program'] and official(rr['url']) and not re.search(r'\.(pdf|zip|rar|docx?|pptx?)(?:\?|$)',rr['url'],re.I):expand.append((c,rr))
 # Chemistry's course hub contains general chemistry material and specific programs.
 chem_hub=BASE+'/coordinaciones/fisica-quimica/quimica/'
 qm,qd=client.request(chem_hub,True);qc=next(c for c in courses if c['id']=='quimica');qc['sourceUrl']=qm['finalUrl'];qc['pageStatus']=qm['status']
 if qm['status']=='ok':
  for a in anchors(qd,qm['finalUrl']):
   k=classify(a)
   if k in ['program',None] or a['url'] in [c['programUrl'] for c in courses if c['group']=='quimica']:continue
   rr=add(a,qc,qm['finalUrl'])
   if rr and rr['type'] in ['series','exam'] and official(rr['url']) and '.pdf' not in rr['url'].lower():expand.append((qc,rr))
 for c in [x for x in courses if x['group']=='quimica']:
  add({'title':'Programa de '+c['title'],'url':c['programUrl'],'context':[]},c,SEEDS['quimica'])
 # One level of official resource pages; no unbounded crawl or diagnostic systems.
 unique_expand=[];seen=set()
 for c,r in expand:
  if (c['id'],r['url']) not in seen:unique_expand.append((c,r));seen.add((c['id'],r['url']))
 expanded=map_pool(lambda cr:(cr[0],cr[1],*client.request(cr[1]['url'],True)),unique_expand[:90])
 for c,parent,meta,data in expanded:
  parent.update({k:meta[k] for k in ['status','httpStatus','contentType','checkedAt','finalUrl'] if k in meta})
  if meta['status']!='ok' or 'html' not in meta['contentType']:continue
  links=anchors(data,meta['finalUrl'])
  for a in links:
   if not official(a['url']):continue
   if not re.search(r'\.(pdf|docx?|pptx?|zip)(?:\?|$)',a['url'],re.I):continue
   rr=add(a,c,meta['finalUrl'],parent['type'])
   if rr and parent['type']=='program' and not re.search(r'\.(pdf)(?:\?|$)',c['programUrl'] or '',re.I):c['programUrl']=rr['url']
 print('Reading official syllabi before the remaining link checks.',flush=True)
 programs=map_pool(lambda c:(c,*client.request(c['programUrl'],True)),[c for c in courses if c['programUrl']])
 extracts=Path(args.cache).parent/'syllabus-texts';extracts.mkdir(exist_ok=True)
 for c,meta,data in programs:
  c['programStatus']=meta['status'];c['programHttpStatus']=meta['httpStatus']
  if meta['status']=='ok' and data.startswith(b'%PDF'):
   try:
    c.update(read_syllabus(data,c['id'],client,c['programUrl'],extracts))
   except Exception as e:c['programTextRead']=False;c['programReadNote']=type(e).__name__
  else:c['programTextRead']=False
 print('Discovered',len(courses),'courses and',len(resources),'resources; checking URLs.',flush=True)
 if not args.skip_checks:
  urls=[r['url'] for r in resources.values() if official(r['url'])]
  checked=map_pool(lambda u:(u,client.request(u,False)[0]),list(dict.fromkeys(urls)))
  by_url=dict(checked)
  for r in resources.values():
   if r['url'] in by_url:r.update({k:v for k,v in by_url[r['url']].items() if k not in ['url']})
   else:r['status']='external-source-listed'
 compute_meta,_=client.request(BASE+'/coordinaciones/computo',False)
 source_pages.append({'title':'Coordinación de Cómputo','sourceUrl':BASE+'/coordinaciones/',**compute_meta})
 for c in courses:
  if c['id']=='dibujo':c['coverageNote']='La página oficial agrupa Dibujo, Representaciones Gráficas y Dibujo Industrial. El programa principal corresponde a Dibujo 2016; los otros programas se conservan como referencias diferenciadas.'
 counts={s:sum(r['status']==s for r in resources.values()) for s in sorted({r['status'] for r in resources.values()})}
 payload={'version':1,'checkedAt':NOW,'checkedTimeZone':'America/Mexico_City','sourcePages':source_pages,'courses':courses,'resources':list(resources.values()),'counts':{'courses':len(courses),'resources':len(resources),'byStatus':counts,'programsRead':sum(c.get('programTextRead',False) for c in courses)},'limits':['La publicación de un enlace en DCB no implica licencia para redistribuir sus documentos. Los PDFs originales se abren desde su fuente y requieren conexión.','La disponibilidad se comprobó en la fecha indicada; no garantiza acceso futuro ni valida cada respuesta de los documentos.','No se inventó un inventario de Cómputo. El estado del enlace oficial se registra en sourcePages; esta coordinación no está cubierta por el catálogo.','Las variantes y programas pueden pertenecer a planes distintos. No se declara que las 38 variantes deban cursarse en una sola carrera.','Los encabezados del temario se extraen conservadoramente; un arreglo vacío significa que no se pudo leer con confianza el cuadro, no ausencia de contenidos.']}
 out=Path(args.output);out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps(payload['counts'],ensure_ascii=False),flush=True)
 print('Wrote',out,flush=True)
if __name__=='__main__':main()
