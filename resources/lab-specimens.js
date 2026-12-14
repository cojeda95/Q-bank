// Original public-domain CDC images, credited below, linked to relevant reading.
window.labSpecimens=[
 {
  id:'photo-ring',title:'Blood film · Fever after travel',map:'protosim',page:154,photo:5850,
  alt:'Purple-stained thin blood film with several small, dark intracellular structures.',
  prompt:'A traveler returns from West Africa with high fever and chills. Find a ring form inside an erythrocyte.',
  targets:[[22,32,6],[64,72,7]],
  explanation:'This Giemsa-stained thin smear shows Plasmodium falciparum. Notice the small ring in the upper left and the delicate forms in the cell just below and right of center.',
  credit:'CDC / Steven Glenn, Laboratory & Consultation Division'
 },
 {
  id:'photo-rbc',title:'Red cell shape · Recurrent pain',map:'rbc',page:420,photo:11690,
  alt:'Colorized electron micrograph of red blood cells of different shapes.',
  prompt:'A young adult has recurrent episodes of severe pain and chronic hemolysis. Locate the clearest example of an elongated red cell with two tapered ends.',
  targets:[[30,52,12]],
  explanation:'The crescent on the left is a sickled erythrocyte. Compare it with the rounded biconcave cell above. Deoxygenated HbS polymerizes, increasing rigidity and impairing microvascular flow.',
  credit:'CDC / Sickle Cell Foundation of Georgia, Jackie George and Beverly Sinclair. Photograph by Janice Haney Carr'
 }
].map(item=>({...item,group:'Visual Atlas',subtitle:'Find the abnormality · CDC photo',render(root){
 const src='specimens/cdc'+item.photo+'.jpg';
 root.innerHTML=`<section class="split"><div style="position:relative;align-self:start">
 <img src="${src}" alt="${item.alt}" style="width:100%;display:block;border-radius:12px;cursor:crosshair">
 <div class="markers" style="pointer-events:none"></div></div>
 <div><div class="eyebrow">Locate the finding</div><p>${item.prompt}</p>
 <p class="muted">Select a spot on the image or use the arrows to position the cursor, then press Enter.</p>
 <div role="status"></div><div class="row"><button id="markSpot">Check cursor</button><button id="showSpot">Reveal</button><button id="resetSpot">Reset</button></div>
 <p>Related reading · First Aid 2025, p. ${item.page} (PDF page ${item.page+21})</p>
 <small>${item.credit}. Public domain. <a href="https://wwwn.cdc.gov/phil/Details.aspx?pid=${item.photo}" target="_blank" rel="noopener">Free original from CDC PHIL #${item.photo}</a>.</small></div></section>`;
 const image=root.querySelector('img'),markers=root.querySelector('.markers'),status=root.querySelector('[role=status]');
 let x=50,y=50;
 function mark(x,y,r,color){
  const dot=document.createElement('span');
  dot.style.cssText='position:absolute;box-sizing:border-box;border:3px solid '+color+';border-radius:50%;box-shadow:0 0 0 1px #142632;transform:translate(-50%,-50%);left:'+x+'%;top:'+y+'%;width:'+r*2+'%;height:'+r*2+'%';
  markers.append(dot);
 }
 function cursor(){markers.replaceChildren();mark(x,y,2,'#ffff52')}
 function reveal(text){
  markers.replaceChildren();
  item.targets.forEach(([a,b,r])=>mark(a,b,r,'#66ffbd'));
  status.textContent=text+item.explanation;
 }
 function check(){
  const ok=item.targets.some(([a,b,r])=>Math.hypot(x-a,y-b)<=r);
  if(ok)reveal('Correct. ');
  else{cursor();status.textContent='Outside the highlighted examples. Try again or reveal the finding.'}
 }
 image.tabIndex=0;
 image.onkeydown=e=>{
  if(e.key==='Enter'){check();return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!d)return;
  e.preventDefault();
  x=Math.max(0,Math.min(100,x+d[0]*2));y=Math.max(0,Math.min(100,y+d[1]*2));cursor();
 };
 image.onclick=e=>{
  const rect=image.getBoundingClientRect();
  x=100*(e.clientX-rect.left)/rect.width;y=100*(e.clientY-rect.top)/rect.height;check();
 };
 root.querySelector('#markSpot').onclick=check;
 root.querySelector('#showSpot').onclick=()=>reveal('');
 root.querySelector('#resetSpot').onclick=()=>{x=y=50;status.textContent='';cursor();image.focus()};
 cursor();
}}));
