// Shared launcher. Keep the current quiz alive while a student looks something up.
(() => {
 const base=new URL('../resources/',document.currentScript.src);
 const atlas=location.pathname.endsWith('/metabolic-atlas.html');
 function openSearch(){
  if(document.querySelector('#study-dialog'))return;
  const dialog=document.createElement('dialog');
  dialog.id='study-dialog';
  dialog.style.cssText='width:min(1040px,94vw);height:88vh;border:0;border-radius:16px;padding:0;background:var(--paper,white)';
  dialog.innerHTML='<button style="padding:9px 18px;margin:6px;border-radius:8px;cursor:pointer">Close study search</button><iframe title="Study Lab search" style="width:100%;height:calc(100% - 58px);border:0"></iframe>';
  document.body.append(dialog);
  const frame=dialog.querySelector('iframe');
  frame.src=new URL('study.html#search',base);
  frame.onload=()=>{try{
   frame.contentDocument.addEventListener('keydown',e=>{if(e.key==='Escape')dialog.close()});
   frame.contentDocument.querySelector('#find')?.focus();
  }catch{}};
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclose=()=>dialog.remove();
  dialog.showModal();
 }
 document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();openSearch()}
 },true);
 if(!atlas)return;
 const nav=document.querySelector('.ocom-nav');
 if(!nav)return;
 const button=(title,fn)=>{
  const b=document.createElement('button');
  b.style.cssText='font:inherit;color:inherit;border:none;white-space:nowrap;background:none;cursor:pointer;padding:4px';
  b.textContent=title;b.onclick=fn;nav.append(b);return b;
 };
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return []}};
 let current='';
 const favorite=button('☆ Save',()=>{
  if(!current)return;
  const key='study-favorites', list=read(key);
  try{localStorage.setItem(key,JSON.stringify(list.includes(current)?list.filter(x=>x!==current):[current,...list]));update(current.slice(4))}
  catch{favorite.textContent='Storage unavailable'}
 });
 const focus=button('Focus',()=>{
  const rail=document.getElementById('railBtn');if(rail)rail.click();
  focus.textContent=rail?.getAttribute('aria-pressed')==='true'?'Show panel':'Focus';
 });
 if(document.fullscreenEnabled)button('Full screen',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen());
 const predict=document.createElement('a');nav.append(predict);
 const paths={tftsim:'thyroid-axis',abtime:'co2',pkpd:'antagonism',mensflow:'luteal',betaflow:'insulin',cardcycle:'wiggers',pvflow:'wiggers',vascshock:'guyton',shocksim:'guyton',cardiac:'hf',gasx:'vq',hypoxsim:'vq',pulmflow:'exercise',fuelstate:'fasting',energysim:'fasting',pregsim:'pregnancy',placenta:'pregnancy',nephflow:'loop',nephron:'oxygen'};
 function update(id){
  if(!id||['index','quiz','graph','cmp'].includes(id)){
   current='';favorite.hidden=predict.hidden=true;return;
  }
  current='map:'+id;favorite.hidden=false;
  favorite.textContent=read('study-favorites').includes(current)?'★ Saved':'☆ Save';
  predict.hidden=!Object.hasOwn(paths,id);
  if(!predict.hidden){predict.href='study.html#'+paths[id];predict.textContent='Predict the change →'}
  if(id)try{localStorage.setItem('study-recent',JSON.stringify([current,...read('study-recent').filter(x=>x!==current)].slice(0,20)))}catch{}
 }
 addEventListener('study-map',e=>update(e.detail));
 addEventListener('pageshow',()=>{if(current)update(current.slice(4))});
 favorite.hidden=predict.hidden=true;
})();
