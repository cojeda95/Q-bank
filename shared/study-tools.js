// Shared launcher. Keep the current quiz alive while a student looks something up.
(() => {
 const atlas=location.pathname.endsWith('/metabolic-atlas.html');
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
 function update(id){
  if(!id||['index','quiz','graph','cmp'].includes(id)){
   current='';favorite.hidden=true;return;
  }
  current='map:'+id;favorite.hidden=false;
  favorite.textContent=read('study-favorites').includes(current)?'★ Saved':'☆ Save';
  if(id)try{localStorage.setItem('study-recent',JSON.stringify([current,...read('study-recent').filter(x=>x!==current)].slice(0,20)))}catch{}
 }
 addEventListener('study-map',e=>update(e.detail));
 addEventListener('pageshow',()=>{if(current)update(current.slice(4))});
 favorite.hidden=true;
})();
