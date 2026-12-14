(() => {
'use strict';
const $=s=>document.querySelector(s), bar=$('#bar'), content=$('#content');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=window.ATLAS_TERMS, Q=window.ATLAS_QLINKS;
const cards=new Map(T.cards.map(c=>[c[0],c[1]]));
const read=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
function write(key,val){try{localStorage.setItem(key,JSON.stringify(val));return true}catch{alert('Storage unavailable. Changes could not be saved.');return false}}
const mapLink=id=>'metabolic-atlas.html#'+encodeURIComponent(id);
const tile=(url,name,desc='')=>'<a class="tile" href="'+esc(url)+'">'+esc(name)+'<small>'+esc(desc)+'</small></a>';
const grid=items=>'<div class="tiles">'+items.join('')+'</div>';
const groupList=[
 ['Predict the change','labPhys',[
 ['wiggers','Wiggers diagram','cardcycle'],['guyton','Cardiac output & venous return','vascshock'],['hf','Heart failure','cardiac'],['vq','Ventilation & perfusion','gasx'],['exercise','Exercise physiology','pulmflow'],['fasting','Starvation timeline','fuelstate'],['pregnancy','Pregnancy physiology','pregsim'],['oxygen','Renal oxygen & transport','nephflow']]],
 ['Visual Atlas','labVisual',[
 ['histology','Histopathology','tissues'],['smear','Peripheral smears','rbc'],['radiology','Radiology','lungdz'],['skin','Dermatology','derm'],['eye','Ophthalmology','aqsim'],['ecg','Electrocardiograms','ecgsim'],['micro','Microbiology','microlab'],['anatomy','Anatomy','abdanat'],['gross','Gross pathology','genpath'],['brain','Neuroanatomy','brainreg']]],
 ['COMLEX','labOmm',[
 ['body','Regional anatomy','ommmech'],['chapman','Chapman points','chapman'],['viscera','Viscerosomatic reflexes','vsomatic'],['sacrum','Sacral diagnosis','sacsim'],['spine','Spinal mechanics','frysim'],['gait','Gait cycle','janda'],['safety','OMT contraindications','omt'],['integrated','Integrated cases','chestomt']]]
];
const scriptFor={labPhys:'lab-phys.js',labOmm:'lab-omm.js',labVisual:'lab-visual.js'};
const EXTRA=[{"id":"photo-ring","title":"Blood film · Fever after travel","map":"protosim","page":154,"group":"Visual Atlas","subtitle":"Find the abnormality · CDC photo","src":"lab-specimens.js","pool":"labSpecimens"},{"id":"photo-rbc","title":"Red cell shape · Recurrent pain","map":"rbc","page":420,"group":"Visual Atlas","subtitle":"Find the abnormality · CDC photo","src":"lab-specimens.js","pool":"labSpecimens"},{"id":"photo-palmar-rash","title":"Palmar papulosquamous eruption","subtitle":"CDC PHIL photo · Skin tone recognition · Clinical challenge","map":"derm","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"photo-annular-rash","title":"Expanding annular thigh plaque","subtitle":"CDC PHIL photo · Skin tone recognition · Clinical challenge","map":"zoonoses","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"photo-retinal-exudates","title":"Fundus with cotton-wool exudates","subtitle":"CDC PHIL photo · Fundoscopy · Clinical challenge","map":"aqsim","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"photo-spongiform-cortex","title":"Cortical vacuolation (H&E, 100×)","subtitle":"CDC PHIL photo · Neuropathology · Clinical challenge","map":"demsim","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"photo-mucicarmine-yeast","title":"Mucicarmine-positive hepatic organisms","subtitle":"CDC PHIL photo · Special stain histopathology · Clinical challenge","map":"fungpar","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"photo-intracellular-diplococci","title":"Urethral exudate Gram stain","subtitle":"CDC PHIL photo · Microbiology smear · Clinical challenge","map":"gneg","group":"Visual Atlas","src":"lab-photos.js","pool":"labPhotos"},{"id":"thyroid-axis","map":"tftsim","title":"Thyroid feedback","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"loop","map":"nephflow","title":"Loop diuretics","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"co2","map":"abtime","title":"Acid–base compensation","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"antagonism","map":"pkpd","title":"Competitive antagonism","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"luteal","map":"mensflow","title":"Ovarian cycle","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"insulin","map":"betaflow","title":"Insulin signaling","group":"Predict the change","transfer":true,"src":"lab-phys.js","pool":"labTransfer"},{"id":"case-electrolyte-detective","title":"Electrolyte Detective","group":"Clinical reasoning","map":"acidbase","subtitle":"28F · Muscle cramps, normotension & hypokalemic metabolic alkalosis","src":"lab-cases.js","pool":"labCases"},{"id":"case-hyponatremia","title":"Hyponatremia","group":"Clinical reasoning","map":"watersim","subtitle":"64M · Confusion, Na⁺ 118 mEq/L & concentrated urine","src":"lab-cases.js","pool":"labCases"},{"id":"case-bleeding-mixing","title":"Bleeding Disorders & Mixing Study","group":"Clinical reasoning","map":"coagflow","subtitle":"68M · Spontaneous deep hematomas & isolated prolonged aPTT","src":"lab-cases.js","pool":"labCases"},{"id":"case-peripheral-smear","title":"Peripheral Smear Interpretation","group":"Clinical reasoning","map":"anemsim","subtitle":"52F · Macrocytosis, hypersegmented neutrophils & paresthesias","src":"lab-cases.js","pool":"labCases"},{"id":"case-hemolytic-anemia","title":"Hemolytic Anemia","group":"Clinical reasoning","map":"rbc","subtitle":"34F · Acute jaundice, dark urine, spherocytes & positive DAT","src":"lab-cases.js","pool":"labCases"},{"id":"case-adrenal-testing","title":"Adrenal Testing & Localization","group":"Clinical reasoning","map":"axisflow","subtitle":"39F · Central obesity, purple striae & sequential dexamethasone testing","src":"lab-cases.js","pool":"labCases"},{"id":"case-mixed-metabolic-acidosis","title":"Mixed Metabolic Acidosis","group":"Clinical reasoning","map":"acidbase","subtitle":"47M · Tachypnea, tinnitus, anion gap 22 & PaCO₂ lower than Winter’s prediction","src":"lab-cases.js","pool":"labCases"},{"id":"case-pancytopenia","title":"Pancytopenia","group":"Clinical reasoning","map":"hemeonc","subtitle":"26M · Fatigue, mucosal bleeding, severe cytopenias & empty marrow","src":"lab-cases.js","pool":"labCases"},{"id":"case-polyuria-workup","title":"Polyuria Diagnostic Workup","group":"Clinical reasoning","map":"watersim","subtitle":"41F · Lithium therapy, 7 L/day dilute urine & desmopressin challenge","src":"lab-cases.js","pool":"labCases"},{"id":"case-infant-metabolic-crisis","title":"Infant Metabolic Crisis","group":"Clinical reasoning","map":"iemlab","subtitle":"4-day-old male · Lethargy, hyperammonemia, respiratory alkalosis & orotic aciduria","src":"lab-cases.js","pool":"labCases"},{"id":"case-acute-weakness","title":"Acute Weakness","group":"Presentations","map":"weakness","subtitle":"32M · Rapidly ascending flaccid weakness & areflexia after diarrhea","src":"lab-cases.js","pool":"labCases"},{"id":"case-dizziness","title":"Dizziness","group":"Presentations","map":"vestsim","subtitle":"58M · Acute continuous vertigo, dysphagia, Horner syndrome & crossed pain/temp loss","src":"lab-cases.js","pool":"labCases"},{"id":"case-vision-loss","title":"Vision Loss","group":"Presentations","map":"visfield","subtitle":"27F · Subacute painful monocular vision loss, red desaturation & RAPD","src":"lab-cases.js","pool":"labCases"},{"id":"case-numbness","title":"Numbness","group":"Presentations","map":"cordsim","subtitle":"44M · Cape-like pain/temperature loss, painless finger burns & hand atrophy","src":"lab-cases.js","pool":"labCases"},{"id":"case-ataxia","title":"Ataxia","group":"Presentations","map":"cbsim","subtitle":"16M · Progressive gait ataxia, absent DTRs, Babinski+, pes cavus & HCM","src":"lab-cases.js","pool":"labCases"},{"id":"case-tremor","title":"Tremor","group":"Presentations","map":"basal","subtitle":"22M · Asymmetric wing-beating tremor, behavioral change, hepatitis & corneal rings","src":"lab-cases.js","pool":"labCases"},{"id":"case-memory-loss","title":"Memory Loss","group":"Presentations","map":"demsim","subtitle":"72M · Fluctuating cognition, visual hallucinations, REM behavior disorder & neuroleptic sensitivity","src":"lab-cases.js","pool":"labCases"},{"id":"case-seizures","title":"Seizures","group":"Presentations","map":"seizhead","subtitle":"28M · Epigastric rising aura, lip-smacking automatisms & postictal confusion","src":"lab-cases.js","pool":"labCases"},{"id":"case-acute-headache","title":"Acute Headache","group":"Presentations","map":"bleedsim","subtitle":"49F · Maximal-in-seconds thunderclap headache, meningismus & photophobia","src":"lab-cases.js","pool":"labCases"},{"id":"case-anemia","title":"Anemia","group":"Presentations","map":"anemiasim","subtitle":"63M · Microcytic anemia, elevated RDW, koilonychia & occult blood loss","src":"lab-cases.js","pool":"labCases"},{"id":"case-hypertension","title":"Hypertension","group":"Presentations","map":"htnsim","subtitle":"31F · Resistant severe HTN, abdominal bruit & beaded renal artery","src":"lab-cases.js","pool":"labCases"},{"id":"case-hypotension","title":"Hypotension","group":"Presentations","map":"shocksim","subtitle":"66M · Post-MI hypotension, JVD, muffled heart sounds & pulsus paradoxus","src":"lab-cases.js","pool":"labCases"},{"id":"case-palpitations","title":"Palpitations","group":"Presentations","map":"ecgsim","subtitle":"24M · Recurrent abrupt SVT, baseline short PR + delta wave & irregular wide-complex AFib risk","src":"lab-cases.js","pool":"labCases"},{"id":"case-chronic-cough","title":"Chronic Cough","group":"Presentations","map":"lungdz","subtitle":"29F · Dry cough, bilateral hilar adenopathy, erythema nodosum & hypercalcemia","src":"lab-cases.js","pool":"labCases"},{"id":"case-polyuria-presentation","title":"Polyuria (Metabolic Presentation)","group":"Presentations","map":"pancreas","subtitle":"15M · Polyuria, weight loss, abdominal pain, Kussmaul breathing & total-body K⁺ deficit","src":"lab-cases.js","pool":"labCases"},{"id":"case-fatigue","title":"Fatigue","group":"Presentations","map":"tftsim","subtitle":"43F · Cold intolerance, bradycardia, delayed DTR relaxation & high LDL","src":"lab-cases.js","pool":"labCases"},{"id":"case-lymphadenopathy","title":"Lymphadenopathy","group":"Presentations","map":"bcellsim","subtitle":"26F · Painless supraclavicular node, B symptoms, alcohol-induced pain & mediastinal mass","src":"lab-cases.js","pool":"labCases"},{"id":"case-electrolyte-abnormalities","title":"Electrolyte Abnormalities","group":"Presentations","map":"pthsim","subtitle":"57M · Hypercalcemia, hypophosphatemia, nephrolithiasis & Ca:Cr clearance > 0.02","src":"lab-cases.js","pool":"labCases"},{"id":"case-abnormal-uterine-bleeding","title":"Abnormal Uterine Bleeding","group":"Presentations","map":"repro","subtitle":"29F · Oligomenorrhea → heavy unpredictable bleeding, hirsutism & insulin resistance","src":"lab-cases.js","pool":"labCases"},{"id":"case-infertility","title":"Infertility","group":"Presentations","map":"hpgsim","subtitle":"30M · Azoospermia, tall eunuchoid habitus, gynecomastia, small firm testes & ↑ FSH/LH","src":"lab-cases.js","pool":"labCases"},{"id":"case-amenorrhea","title":"Amenorrhea","group":"Presentations","map":"mensflow","subtitle":"26F · Secondary amenorrhea, galactorrhea, suppressed LH/FSH & sellar mass","src":"lab-cases.js","pool":"labCases"},{"id":"case-developmental-delay","title":"Developmental Delay","group":"Presentations","map":"neurodevsim","subtitle":"6M · Intellectual disability, hand-flapping, long face, large ears & macroorchidism","src":"lab-cases.js","pool":"labCases"},{"id":"case-failure-to-thrive","title":"Failure to Thrive","group":"Presentations","map":"gutabs","subtitle":"14-month-old boy · Weight/height drop after wheat solids, steatorrhea & tTG-IgA+","src":"lab-cases.js","pool":"labCases"},{"id":"case-neonatal-jaundice","title":"Neonatal Jaundice","group":"Presentations","map":"biliflow","subtitle":"4-week-old · Persistent jaundice, acholic stools, dark urine & conjugated hyperbilirubinemia","src":"lab-cases.js","pool":"labCases"},{"id":"case-back-pain","title":"Back Pain","group":"Presentations","map":"lbp","subtitle":"64M · Nighttime thoracic/lumbar bone pain, anemia, AKI, hypercalcemia & wide globulin gap","src":"lab-cases.js","pool":"labCases"},{"id":"case-muscle-cramps","title":"Muscle Cramps","group":"Presentations","map":"muscle","subtitle":"19M · Exercise-induced cramps, myoglobinuria, \"second wind\" & flat forearm lactate","src":"lab-cases.js","pool":"labCases"},{"id":"case-pruritus","title":"Pruritus","group":"Presentations","map":"immlivsim","subtitle":"48F · Generalized nocturnal itching, xanthelasma, ↑ Alk Phos & positive AMA","src":"lab-cases.js","pool":"labCases"},{"id":"pair-0","title":"Crohn disease vs. Ulcerative colitis","map":"gitract","prompt":"Chronic bloody diarrhea","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-1","title":"SIADH vs. Cerebral salt wasting","map":"watersim","prompt":"Hyponatremia after neurologic injury","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-2","title":"Nephritic syndrome vs. Nephrotic syndrome","map":"glomsim","prompt":"Edema with abnormal urinalysis","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-3","title":"Multiple myeloma vs. Waldenström macroglobulinemia","map":"bcellsim","prompt":"Monoclonal protein and fatigue","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-4","title":"Myasthenia gravis vs. Lambert-Eaton syndrome","map":"nmjflow","prompt":"Fluctuating muscle weakness","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-5","title":"Central diabetes insipidus vs. Nephrogenic diabetes insipidus","map":"watersim","prompt":"Polyuria with dilute urine","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-6","title":"Osteoarthritis vs. Rheumatoid arthritis","map":"arthritis","prompt":"Painful hands","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-7","title":"Restrictive cardiomyopathy vs. Constrictive pericarditis","map":"cardiac","prompt":"Venous congestion with impaired diastolic filling","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-8","title":"G6PD deficiency vs. Hereditary spherocytosis","map":"anemsim","prompt":"Hemolytic anemia","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"},{"id":"pair-9","title":"Complete hydatidiform mole vs. Partial hydatidiform mole","map":"placenta","prompt":"Abnormal chorionic villi","group":"Confusion pairs","src":"lab-pairs.js","pool":"labPairs"}];
const activities=[...groupList.flatMap(([group,fn,rows])=>rows.map(([id,title,map])=>({group,id,title,map,src:scriptFor[fn],fn}))),...EXTRA];
for(const pool of ['labSpecimens','labPhotos','labTransfer','labCases','labPairs'])window[pool]=EXTRA.filter(a=>a.pool===pool);
const loading=new Map();
function loadScript(src){
 if(loading.has(src))return loading.get(src);
 const p=new Promise((resolve,reject)=>{
  const s=document.createElement('script');
  s.src=src;s.async=false;
  s.onload=()=>resolve();
  s.onerror=()=>{loading.delete(src);reject(new Error(src));};
  document.head.appendChild(s);
 });
 loading.set(src,p);
 return p;
}
function paint(a,root){
 if(a.fn){window[a.fn](root,a.id);return;}
 const item=(window[a.pool]||[]).find(x=>x.id===a.id&&typeof x.render==='function');
 if(!item)throw new Error(a.id);
 item.render(root);
}
let nav=0;
const groups=[...new Set(activities.map(a=>a.group))];
const groupHash=g=>'#'+g.toLowerCase().replaceAll(' ','-');
const byId=id=>activities.find(a=>a.id===id);
function link(a){
 const description=a.subtitle||({
  'Visual Atlas':'Explore · Identify · Compare · Vignette',
  'Predict the change':a.transfer?'3 predictions · Linked map':'5 challenges · Interactive simulation',
  'COMLEX':T.maps[a.map]?.[0],
  'Confusion pairs':a.prompt
 })[a.group]||a.group;
 return tile('#'+a.id,a.title,description);
}
function historyEntry(id){
 const visits=read('study-recent');
 write('study-recent',[id,...visits.filter(x=>x!==id)].slice(0,20));
}
function savedTile(id){
 if(id.startsWith('map:'))id=id.slice(4);
 else if(byId(id))return link(byId(id));
 if(Object.hasOwn(T.maps,id))return tile(mapLink(id),T.maps[id][0],'Lesion Atlas');
 return '';
}
function library(group){
 bar.innerHTML='<div class="eyebrow">OCOM &nbsp; / &nbsp; Board practice</div><h1>'+(group||'Study Lab')+'</h1>'+
 '<nav class="tabs">'+[null,...groups].map(g=>'<a class="pill" '+(group===g?'aria-current="page"':'')+' href="'+(g?groupHash(g):'#library')+'">'+(g||'All')+'</a>').join('')+'</nav>';
 content.innerHTML='<input id="find" type="search" aria-label="Search study activities, maps and cards" placeholder="Find a case, simulation, map or card…"><div id="results"></div>';
 if(!group&&location.hash!=='#search')bar.insertAdjacentHTML('beforeend','<div class="panel row"><a class="pill primary" href="#quick-five">Start Quick Five →</a><span>3 clinical cases · 2 confusion pairs · Retry your misses</span></div>');
 const input=$('#find');
 function filter(){
  const term=input.value.trim().toLowerCase(), match=x=>x.toLowerCase().includes(term);
  let html='';
  if(term)html='<p><a href="../index.html?questions='+encodeURIComponent(input.value)+'#qsearch">Search questions for “'+esc(input.value)+'” →</a></p>';
  if(!term&&!group&&read('study-recent').length)html+='<h2>Recently opened</h2>'+grid(read('study-recent').slice(0,4).map(savedTile));
  for(const g of groups){
   if(group&&group!==g&&!term)continue;
   const items=activities.filter(a=>a.group===g&&match(a.title+' '+g+' '+(T.maps[a.map]?.[0]||'')));
   if(!items.length)continue;
   if(!group&&!term){
    html+='<details class="map-shelf"><summary>'+g+' · '+items.length+'</summary>'+grid(items.map(link))+'</details>';
   }else html+='<h2>'+g+' · '+items.length+'</h2>'+grid(items.map(link));
  }
  if(term){
   const hits=[...Object.entries(T.maps).filter(([,m])=>match(m[0])).map(([id])=>savedTile('map:'+id)),...T.cards.filter(c=>match(c[1]+' '+c[3].join(' '))).map(c=>tile(mapLink(c[0]),c[1],'Atlas card'))];
   html+='<h2>Lesion Atlas · '+hits.length+'</h2>'+grid(hits.slice(0,40))+(hits.length>40?'<p>Showing the first 40 matches. Type more to narrow the list.</p>':'');
  }
  $('#results').innerHTML=html;
  if(!term&&!group)$('#results').querySelectorAll('details').forEach(section=>section.name='lab-shelf');
 }
 input.oninput=filter;filter();
 if(location.hash==='#search')input.focus();
}
function tools(id){
 const fav=$('#fav');
 function label(){fav.textContent=read('study-favorites').includes(id)?'★ Saved':'☆ Save';}
 label();fav.onclick=()=>{const list=read('study-favorites');write('study-favorites',list.includes(id)?list.filter(x=>x!==id):[id,...list]);label()};
 $('#focus').onclick=e=>{e.target.textContent=document.body.classList.toggle('focus')?'Exit focus':'Focus'};
 const full=$('#full');full.hidden=!document.fullscreenEnabled;
 full.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#lab').requestFullscreen();
}
async function activity(a){
 const mine=++nav;
 historyEntry(a.id);
 bar.innerHTML='<div class="row"><a href="'+groupHash(a.group)+'">← '+a.group+'</a><button id="fav"></button><button id="focus">Focus</button><button id="full">Full screen</button></div><h1>'+esc(a.title)+'</h1>';
 tools(a.id);
 content.innerHTML='<div id="activity"></div><section class="extra" id="related"></section>';
 try{await loadScript(a.src);if(mine!==nav)return;paint(a,$('#activity'));}
 catch(e){if(mine===nav)$('#activity').textContent='This activity could not be loaded.';return;}
 if(a.group==='Predict the change'&&!a.transfer){
  const note=document.createElement('p');
  note.className='muted';
  note.textContent='This teaching model illustrates trends. Its simulated values are approximate.';
  bar.append(note);
 }
 if(T.maps[a.map]){
  const links=grid([savedTile('map:'+a.map),...activities.filter(x=>x.map===a.map&&x!==a).map(link)])+practice(T.maps[a.map][1]);
  $('#related').innerHTML=a.id.startsWith('case-')?'<details class="panel"><summary>Related maps and practice · may reveal clues</summary>'+links+'</details>':'<h2>Explore the mechanism</h2>'+links;
 }
}
function practice(ids,skip=''){
 const seen=new Set(), links=[];
 for(const id of ids)for(const [i,qs] of Q.cards[id]||[]){
  const [dir,name]=Q.blocks[i];
  for(const q of qs){
   const key=dir+'/'+q;
   if(seen.has(key)||key===skip)continue;
   seen.add(key);links.push(tile('../'+dir+'/index.html?study='+encodeURIComponent(location.hash.slice(1))+'#q/'+encodeURIComponent(q),name+' · '+q,'Practice linked question'));
   if(links.length===3)break;
  }
  if(links.length>=3)return '<h2>Try related questions</h2>'+grid(links);
 }
 return links.length?'<h2>Try related questions</h2>'+grid(links):'';
}
function review(id,dir,q){
 if(!cards.has(id)||!Q.blocks.some(b=>b[0]===dir))return library(null);
 const key=dir+'/'+q, record=window.ATLAS_CARDS[id];
 const maps=Object.keys(T.maps).filter(k=>T.maps[k][1].includes(id));
 const related=activities.filter(a=>maps.includes(a.map));
 bar.innerHTML='<a href="../'+dir+'/index.html?study='+encodeURIComponent(location.hash.slice(1))+'#q/'+encodeURIComponent(q)+'">← Retry original question</a><h1>'+esc(cards.get(id))+'</h1>';
 content.innerHTML='<div class="panel"><div class="eyebrow">Review the mechanism</div><p>'+esc(record?.[1]||'Explore this concept on the linked map.')+'</p><div class="row"><a class="pill" href="'+mapLink(id)+'">Open Atlas card</a><button id="due">Review tomorrow</button></div></div>'+grid(related.map(link))+grid(maps.slice(0,3).map(m=>savedTile('map:'+m)))+practice([id],key);
 $('#due').onclick=e=>{
  const date=new Date();date.setDate(date.getDate()+1);date.setHours(0,0,0,0);
  const due=read('study-due',{});due[key]={at:+date,id};
  if(write('study-due',due))e.target.textContent='Scheduled in Notebook';
 };
}
const keys=['mla-review','lp-phys-scores-v1','study-due','study-recent','study-favorites','study-confusions','study-rounds','mla-progress',
 ...Q.blocks.flatMap(([dir])=>['notes','attempts','progress','flags','highlights','settings'].map(k=>dir+'_'+k+'_v1'))];
function backup(){
 const data=Object.fromEntries(keys.filter(k=>k==='mla-review'||localStorage.getItem(k)!==null).map(k=>[k,k==='mla-review'?(localStorage.getItem(k)==='on'?'on':'off'):read(k,null)]));
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,data})],{type:'application/json'}));
 a.download='ocom-study-'+new Date().toISOString().slice(0,10)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function validRecord(k,v){
 if(k==='mla-review')return v==='on'||v==='off';
 if(!keys.includes(k)||!v||typeof v!=='object')return false;
 if(k==='study-recent'||k==='study-favorites')return Array.isArray(v)&&v.every(x=>typeof x==='string');
 if(k==='study-rounds')return Array.isArray(v)&&v.every(r=>r&&typeof r.id==='string'&&typeof r.ok==='boolean'&&Number.isFinite(r.at));
 if(k.endsWith('_attempts_v1'))return Array.isArray(v)&&v.every(r=>r&&typeof r.id==='string'&&typeof r.correct==='boolean');
 if(Array.isArray(v))return false;
 const vals=Object.values(v);
 if(k.endsWith('_notes_v1'))return vals.every(n=>typeof n==='string');
 if(k.endsWith('_highlights_v1'))return vals.every(a=>Array.isArray(a)&&a.every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isInteger)));
 if(k==='study-due')return vals.every(item=>item&&typeof item.id==='string'&&Number.isFinite(item.at));
 if(k==='study-confusions')return vals.every(Number.isInteger);
 if(k==='lp-phys-scores-v1')return vals.every(x=>x&&x.done&&Number.isFinite(x.correct)&&Number.isFinite(x.total));
 return true;
}
async function restore(file){
 if(!file)return;
 try{
  const {version,data}=JSON.parse(await file.text());
  if(version!==1||!data||typeof data!=='object'||Array.isArray(data))throw Error();
  const entries=Object.entries(data);
  if(!entries.length||entries.some(([k,v])=>!validRecord(k,v)))throw Error();
  if(!confirm('Replace the '+entries.length+' matching records on this device? Export a backup first to keep your current data.'))return;
  const before=entries.map(([k])=>[k,localStorage.getItem(k)]);
  try{
   for(const [k,v] of entries){
    if(k==='mla-review'&&v==='off')localStorage.removeItem(k);
    else localStorage.setItem(k,k==='mla-review'?v:JSON.stringify(v));
   }
  }
  catch(e){for(const [k,v] of before)if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);throw e}
  notebook();
 }catch{alert('Could not restore this backup. Check the file and available browser space.')}
}
function personalPair(ids){
 if(ids.length!==2||ids.some(id=>!cards.has(id)))return notebook();
 const compare='metabolic-atlas.html#cmp/'+ids.map(encodeURIComponent).join('/');
 const choices=ids.filter(id=>window.ATLAS_CARDS[id]?.[2]);
 bar.innerHTML='<a href="#saved">← Notebook</a><h1>Repeated mix-up</h1>';
 const both=()=>grid(ids.map(id=>tile(mapLink(id),cards.get(id),window.ATLAS_CARDS[id]?.[1])))+
  '<p><a href="'+compare+'">Compare the complete Atlas cards →</a></p>';
 if(!choices.length){content.innerHTML=both();return}
 const target=choices[Math.floor(Math.random()*choices.length)];
 const clue=window.ATLAS_CARDS[target][2];
 content.innerHTML='<div class="panel"><div class="eyebrow">Which card features this clue?</div><p>'+esc(clue)+'</p><div class="row">'+
  ids.map((id,i)=>'<button data-index="'+i+'">'+esc(cards.get(id))+'</button>').join('')+'</div></div><div id="answer" role="status"></div>';
 content.querySelectorAll('button').forEach(button=>button.onclick=()=>{
  content.querySelectorAll('button').forEach(b=>b.disabled=true);
  const ok=ids[Number(button.dataset.index)]===target;
  $('#answer').innerHTML='<p>'+(ok?'Correct. ':'From the card for ')+esc(cards.get(target))+'</p>'+both()+practice(ids);
 });
}
function notebook(){
 bar.innerHTML='<div class="eyebrow">On this device</div><h1>Notebook</h1><div class="row"><button id="backup">Export progress</button><label class="pill">Import progress <input type="file" accept=".json" id="restore"></label></div><p class="muted">Includes attempts, scores, flags, highlights, notes, block settings, Atlas review preferences, Atlas progress and Study Lab history. Keep your file private.</p>';
 $('#backup').onclick=backup;$('#restore').onchange=e=>restore(e.target.files[0]);
 const notes=Q.blocks.flatMap(([dir,name])=>Object.entries(read(dir+'_notes_v1',{})).map(([q,n])=>[dir,name,q,n]));
 const due=read('study-due',{}), pairs=read('study-confusions',{}), rounds=read('study-rounds');
 const recentMisses=[...new Set(rounds.map(r=>r.id))].filter(id=>!rounds.find(r=>r.id===id).ok).map(id=>byId(id.slice(1))).filter(Boolean);
 const scores=Object.entries(read('lp-phys-scores-v1',{})).filter(([id])=>byId(id));
 const scoreTiles=scores.map(([id,x])=>tile('#'+id,byId(id).title,x.correct+' / '+x.total+' predictions correct · first attempts'));
 content.innerHTML='<h2>Review queue</h2><div id="queue"></div><h2>Saved maps & activities</h2>'+grid(read('study-favorites').map(savedTile))+
 '<h2>Recently opened</h2>'+grid(read('study-recent').map(savedTile))+
 '<h2>Repeated mix-ups</h2>'+grid(Object.entries(pairs).filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]).map(([key,n])=>{
  const [a,b]=key.split('/');return cards.has(a)&&cards.has(b)?tile('#mixup/'+encodeURIComponent(a)+'/'+encodeURIComponent(b),cards.get(a)+' vs. '+cards.get(b),n+' misses · Practice & compare'):'';
 }))+'<p class="muted">Pairs appear after two misses linking the same two Atlas cards.</p>'+
 '<h2>Cases & confusion pairs</h2><p>'+rounds.filter(x=>x.ok).length+' correct in the last '+rounds.length+' attempts</p>'+
 (recentMisses.length?'<h3>Retry missed activities</h3>'+grid(recentMisses.map(link)):'')+
 (scores.length?'<h2>Predictions</h2>'+grid(scoreTiles):'')+
 '<h2>Personal notes · '+notes.length+'</h2><input id="find" type="search" placeholder="Filter by block, question or note" aria-label="Filter personal notes"><div id="notes"></div>';
 function queue(){
  const items=Object.entries(due).sort((a,b)=>a[1].at-b[1].at);
  $('#queue').innerHTML=items.map(([key,x],i)=>{
   const [dir,q]=key.split('/');
   if(!Q.blocks.some(b=>b[0]===dir))return '';
   return '<div class="panel row"><a href="../'+dir+'/index.html?study='+encodeURIComponent(location.hash.slice(1))+'#q/'+encodeURIComponent(q)+'">'+esc(cards.get(x.id))+'</a> · '+(x.at<=Date.now()?'Due now':esc(new Date(x.at).toLocaleDateString()))+'<button data-done="'+i+'">Done</button></div>';
  }).join('')||'Use Review tomorrow after a missed question to add it here.';
  $('#queue').querySelectorAll('button').forEach(b=>b.onclick=()=>{delete due[items[b.dataset.done][0]];write('study-due',due);queue()});
 }
 queue();
 const filter=()=>{$('#notes').innerHTML=grid(notes.filter(n=>n.join(' ').toLowerCase().includes($('#find').value.toLowerCase())).map(([dir,name,q,n])=>tile('../'+dir+'/index.html?study='+encodeURIComponent(location.hash.slice(1))+'#q/'+encodeURIComponent(q),name+' · '+q,n)))};
 $('#find').oninput=filter;filter();
}
async function quickFive(retry){
 const mine=++nav;
 // Library metadata has titles but no renderers until both scripts load.
 const ready=(items,count)=>items?.length>=count&&items.every(item=>typeof item.render==='function');
 const loaded=()=>ready(window.labCases,3)&&ready(window.labPairs,2);
 if(!loaded()){
  bar.innerHTML='<a href="#library">← Study Lab</a><h1>Quick Five</h1>';
  content.innerHTML='<p role="status">Loading cases and pairs…</p>';
  try{
   await Promise.all([loadScript('lab-cases.js'),loadScript('lab-pairs.js')]);
  }catch(e){ /* The failed script is evicted by loadScript so it can be retried. */ }
  if(mine!==nav||location.hash!=='#quick-five')return;
  if(!loaded()){
   content.innerHTML='<p role="alert">Quick Five could not load. Check your connection and try again.</p><button id="retryLoad">Try again</button>';
   $('#retryLoad').onclick=()=>quickFive(retry);
   return;
  }
 }
 function sample(items,n){
  const pool=items.slice();
  return Array.from({length:n},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 }
 const cases=sample(window.labCases,3),pairs=sample(window.labPairs,2);
 const deck=retry||[cases[0],pairs[0],cases[1],pairs[1],cases[2]].map(item=>({item,variant:Math.floor(Math.random()*2)}));
 const missed=[];
 let index=0;
 function draw(){
  const entry=deck[index];
  bar.innerHTML='<a href="#library">← Study Lab</a><h1 tabindex="-1">'+(retry?'Retry':'Quick Five')+'</h1>';
  if(!entry){
   const summary=deck.length-missed.length+' / '+deck.length+' correct';
   content.innerHTML='<section class="panel"><h2>'+summary+'</h2><div class="row">'+
    (missed.length?'<button class="primary" id="retryFive">Retry missed ('+missed.length+')</button>':'')+
    '<button id="newFive">New five</button></div></section>'+
    (missed.length?'<h2>Review missed concepts</h2>'+grid(missed.map(({item})=>savedTile('map:'+item.map))):'');
   if(missed.length)$('#retryFive').onclick=()=>quickFive(missed);
   $('#newFive').onclick=()=>quickFive();
  }else{
   const {item,variant}=entry;
   bar.innerHTML+='<div class="row"><progress max="'+deck.length+'" value="'+index+'" aria-label="Completed"></progress><b>Question '+(index+1)+' of '+deck.length+'</b> · '+esc(item.group)+'</div>';
   content.innerHTML='<div id="activity"></div><div id="fiveResult" aria-live="polite"></div>';
   const root=$('#activity');
   root.dataset.roundId='#'+item.id;
   item.render(root,variant);
   root.addEventListener('lab-answer',e=>{
    if(!e.detail.ok)missed.push(entry);
    index++;
    $('#bar progress').value=index;
    $('#fiveResult').innerHTML='<div class="panel row"><strong>'+(index-missed.length)+' / '+index+' correct</strong><button class="primary">'+(index===deck.length?'See results':'Next question →')+'</button></div>';
    $('#fiveResult button').onclick=draw;
   },{once:true});
  }
  $('#bar h1').focus({preventScroll:true});
  scrollTo(0,0);
 }
 draw();
}
content.addEventListener('lab-answer',e=>write('study-rounds',[{id:e.target.dataset.roundId||location.hash,ok:e.detail.ok,at:Date.now()},...read('study-rounds')].slice(0,100)));
function route(){
 ++nav; // Invalidate outstanding activity loads even when leaving for the library.
 $('#activity')?.__lpCleanup?.();
 $('#activity')?._ommOff?.();
 document.body.classList.remove('focus');
 const [id,...args]=location.hash.slice(1).split('/');
 const a=byId(id);
 $('[data-reference]').hidden=!a;
 if(!a&&document.body.classList.contains('with-reference'))$('.reference-pane button').click();
 if(id==='quick-five')quickFive();
 else if(a)activity(a);
 else if(id==='saved')notebook();
 else if(id==='mixup')personalPair(args);
 else if(id==='review'){
  try{review(...args.map(decodeURIComponent))}catch{library(null)}
 }
 else library(groups.find(g=>groupHash(g)==='#'+id)||null);
 document.title=($('h1')?.textContent||'Study Lab')+' · OCOM';
 scrollTo(0,0);
}
$('#searchBtn').onclick=()=>{location.hash='search';$('#find')?.focus()};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchBtn').click()}});
addEventListener('hashchange',route);
addEventListener('pageshow',e=>{if(e.persisted&&location.hash==='#saved')notebook()});
route();
})();
