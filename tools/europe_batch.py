# -*- coding: utf-8 -*-
"""Rebuild reviewed Europe records from bilingual authoring JSON; never fetches sources."""
import json,re
from pathlib import Path
from us200 import R
from us200_std import L,flush
ROOT=Path(__file__).resolve().parents[1]
def text(v):
 if isinstance(v,dict) and set(v)=={'en','ru'}:return L(v['en'],v['ru'])
 if isinstance(v,dict):return {k:text(x) for k,x in v.items()}
 if isinstance(v,list):return [text(x) for x in v]
 return v
manifest={'europe':{},'china':{}}
annual={}
for path in sorted((ROOT/'research/europe').glob('country-*.json'))+sorted((ROOT/'research/china').glob('country-*.json')):
 cfg=text(json.loads(path.read_text(encoding='utf8')));country=cfg['country'];code=country['code'];records=[];cur=country.get('currency','EUR');group=path.parent.name
 for x in cfg['universities']:
  r=R(x['id'],x['name'],x.get('shortName',x['name']),x['city'],x.get('region'),x.get('institutionKind','public'),x['type'],x['description'],x['fields'],x['links'],verified=x.get('verified','2026-11-22'))
  r['programsStatus']='partial';r['country']=code;r['programNote']=x['programme'];r['programsBasis']={'status':'partial','note':L('Only the named bachelor programme was reviewed; other subject areas are not ruled out.','Проверена только указанная программа бакалавриата; отсутствие других направлений не установлено.')}
  r['languageOfInstruction']=x.get('languageOfInstruction','English');
  if 'English' not in r['languageOfInstruction']: r['englishTaught']=False;r['englishTaughtPrograms']=[]  # taught in Spanish/Italian/French only: no English badge or English-only filter match
  if 'englishTaughtPrograms' in x: r['englishTaughtPrograms']=x['englishTaughtPrograms'];r['englishTaught']=bool(x['englishTaughtPrograms'])  # only the fields with a published English-taught degree
  if x.get('founded'): r['founded']=x['founded']
  r['admissions']['documents']=x['documents'];r['admissions']['notes']=x.get('notes',[]);r['admissions']['platforms']=x.get('platforms',[]);r['admissions']['deadlines']=x.get('deadlines',[])
  r['admissions']['applicationFee']['currency']=cur
  if x.get('fee') is not None:r['admissions']['applicationFee'].update(x['fee'])
  r['english'].update(x['english']);r['academics'].update(x['academic']);r['costs']=x['costs'];r['scholarships']['needBased']['note']=x.get('fundingNote')
  if x.get('fullRide'):r['scholarships']['fullRide']=x['fullRide']
  r['scholarships']['merit']=x.get('merit',[])
  if x.get('englishTaughtAny'):r['englishTaught']=True  # an English-taught route exists; its fields are not confirmed
  r['sources']=[{'label':v['label'],'url':v['url'],'verified':v.get('verified') or x.get('verified','2026-11-22')} for v in x['sources']]
  r['admissions']['recommendations']=x.get('recommendations');r['admissions']['essay']=x.get('essay');r['admissions']['interview']=x.get('interview')
  r['verification']['checked']=[L('Named programme, campus, teaching language and international entry route.','Указанная программа, кампус, язык обучения и маршрут иностранного абитуриента.')];r['verification']['unconfirmed']=x['gaps']
  route=x.get('route')
  if route:r['admissionRequirements']=[route]+x.get('moreRoutes',[])
  if x.get('annualCost'):  # published yearly tuition range across the reviewed programmes
   a=x['annualCost'];annual[r['id']]={'min':a['min'],'max':a['max'],'currency':cur,'basis':'tuition','year':r['costs'].get('academicYear'),'source':r['costs']['source'],'verified':a.get('verified') or x.get('verified')}
   if a.get('note'):annual[r['id']]['note']=a['note']
  elif r['costs'].get('status')=='confirmed' and str(r['costs'].get('academicYear','')).startswith('2027') and r['costs'].get('breakdown',{}).get('tuition') is not None:
   n=r['costs']['breakdown']['tuition'];annual[r['id']]={'min':n,'max':n,'currency':cur,'basis':'tuition','year':r['costs']['academicYear'],'source':r['costs']['source'],'verified':x.get('verified','2026-11-22')}
  records.append(r)
 (ROOT/('data/universities.'+code+'.js')).write_text('/* Reviewed '+('China' if group=='china' else 'Europe starter')+' batch. Sources and scope: research/'+group+'/country-'+code+'.json. */\nwindow.UNIPATH.universities.push(\n'+',\n'.join(json.dumps(r,ensure_ascii=False,indent=2) for r in records)+'\n);\n',encoding='utf8')
 (ROOT/('data/country.'+code+'.js')).write_text('/* '+('China' if group=='china' else 'Europe')+' country metadata. */\nwindow.UNIPATH.countries.push('+json.dumps(country,ensure_ascii=False,indent=2)+');\n',encoding='utf8')
 manifest[group][code]=[r['id'] for r in records]
 for file in ['index.html','build-artifact.py','tools/prerender.py']:
  p=ROOT/file;s=p.read_text(encoding='utf8')
  for added in ['country.'+code+'.js','universities.'+code+'.js']:
   name='data/'+added
   if name not in s:
    if file=='index.html':
     marker=re.findall(r'    <script src="data/(?:universities\.ca|country\.[a-z]+)\.js\?v=\d+"></script>',s)[-1]  # after the last country description
     version=re.search(r'\?v=(\d+)',s).group(1);lazy=' type="text/x-unipath-data"' if added.startswith('universities.') else ''
     s=s.replace(marker,marker+'\n    <script src="'+name+'?v='+version+'"'+lazy+'></script>')
    else:
     marker=re.findall(r'    "data/(?:universities\.ca|country\.[a-z]+)\.js",',s)[-1]
     s=s.replace(marker,marker+'\n    "'+name+'",')
  p.write_text(s,encoding='utf8')
for group,m in manifest.items():
 if m:(ROOT/'research'/group/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
p=ROOT/'data/match.js'
s=p.read_text(encoding='utf8').split('\n/* EUROPE STARTER COSTS */')[0]
s+='\n/* EUROPE STARTER COSTS */\nObject.assign(window.UNIPATH.match.annualCost, '+json.dumps(annual,ensure_ascii=False,indent=2)+');\n'
p.write_text(s,encoding='utf8')
L('Institution type not confirmed','Тип учреждения не подтверждён')
for _shown in (ROOT/'research/europe/expansion-shown-strings.json',ROOT/'research/china/shown-strings.json'):
 if _shown.exists():
  for _x in json.loads(_shown.read_text(encoding='utf8')):L(_x['en'],_x['ru'])
flush()
print({k:len(v) for m in manifest.values() for k,v in m.items()})
