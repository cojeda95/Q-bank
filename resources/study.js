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
const activities=[...groupList.flatMap(([group,fn,rows])=>rows.map(([id,title,map])=>({group,id,title,map,render:root=>window[fn](root,id)}))),...window.labSpecimens,...(window.labPhotos||[]),...window.labTransfer,...(window.labCases||[]),...window.labPairs];
const groups=[...new Set(activities.map(a=>a.group))];
const groupHash=g=>'#'+g.toLowerCase().replaceAll(' ','-');
const byId=id=>activities.find(a=>a.id===id);
function link(a){
 const description=a.subtitle||({
  'Visual Atlas':'Explore · Identify · Compare · Vignette',
  'Predict the change':window.labTransfer.includes(a)?'3 predictions · Linked map':'5 challenges · Interactive simulation',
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
function activity(a){
 historyEntry(a.id);
 bar.innerHTML='<div class="row"><a href="'+groupHash(a.group)+'">← '+a.group+'</a><button id="fav"></button><button id="focus">Focus</button><button id="full">Full screen</button></div><h1>'+esc(a.title)+'</h1>';
 tools(a.id);
 content.innerHTML='<div id="activity"></div><section class="extra" id="related"></section>';
 a.render($('#activity'));
 if(a.group==='Predict the change'&&!window.labTransfer.includes(a)){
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
function quickFive(retry){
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
