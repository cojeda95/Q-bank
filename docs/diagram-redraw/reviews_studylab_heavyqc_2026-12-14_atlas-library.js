(() => {
 const H=window.ATLAS_HOME;
 const visual=document.body.dataset.library==='visual';
 const drawings=new Set(H.dyn.map(file=>file.replace(/\.js$/,'')));
 const maps=Object.entries(H.maps).filter(([id])=>drawings.has(id)===visual);
 // Same system colours as the hub's Browse by system (index.html COLOR).
 const COLOR={neuro:'#3D4A8C',renal:'#1F4E79',msk:'#7A5A2E',bio:'#5B6B2E',behav:'#6A3D7A',id:'#7A3E3E',pulmo:'#2E6A7A',omm:'#1F6F68',heme:'#8C2F39',cardio:'#A5463C',endo:'#B5762A',immuno:'#4A6E3A',devrepro:'#9A4F72',pharm:'#4F5B66',sx:'#5B5F58',eent:'#3A6E8C',gi:'#8C6A2E',path:'#6B4F3A',stats:'#5B5F58'};
 const $=s=>document.querySelector(s);
 const input=$('#find'),groups=$('#groups'),list=$('#maps');
 const topics=H.topics.filter(t=>maps.some(([,m])=>m[1]===t[0]));
 const countOf=id=>maps.filter(([,m])=>m[1]===id).length;
 const plural=(n,w)=>n+' '+w+(n===1?'':'s');
 function el(tag,text,cls){
  const node=document.createElement(tag);node.textContent=text;if(cls)node.className=cls;return node;
 }
 const kind=name=>/Simulator/.test(name)?'Simulator':/Locator/.test(name)?'Locator':visual?'Moving map':'Reference map';
 const shortName=name=>visual?name.replace(/ in Motion$/,''):name;
 function tile(key,m){
  const a=el('a',shortName(m[0]),'tile');a.href='metabolic-atlas.html#'+key;
  if(COLOR[m[1]])a.style.setProperty('--c',COLOR[m[1]]);
  a.append(el('small',kind(m[0])+' · '+plural(m[2],'card')));
  return a;
 }
 function render(){
  const topic=topics.find(t=>t[0]===location.hash.slice(1));
  groups.replaceChildren();
  for(const [id,title] of [['','All systems'],...topics]){
   const o=el('option',title);o.value=id;o.selected=id===(topic?.[0]||'');groups.append(o);
  }
  list.replaceChildren();
  const raw=input.value.trim(),query=raw.toLowerCase();
  if(!topic&&!query){
   $('#count').textContent='';
   const grid=el('div','','systems');
   for(const [id,name] of [...topics].sort((a,b)=>countOf(b[0])-countOf(a[0]))){
    const a=el('a','','sys');a.href='#'+id;
    if(COLOR[id])a.style.setProperty('--c',COLOR[id]);
    a.append(el('b',name),el('span',plural(countOf(id),'map')));
    grid.append(a);
   }
   list.append(grid);
   return;
  }
  const hits=maps.filter(([,m])=>(!topic||m[1]===topic[0])&&
   [m[0],...m[3].flatMap(([name,items])=>[name,...items.map(item=>item[0])])].join(' ').toLowerCase().includes(query));
  $('#count').textContent=plural(hits.length,'map')+(topic?' in '+topic[1]:'')+(query?' matching “'+raw+'”':'');
  if(topic){const back=el('a','← All systems','back');back.href='#';list.append(back);}
  for(const [id,name] of topics){
   const subset=hits.filter(([,m])=>m[1]===id);
   if(!subset.length)continue;
   if(!topic)list.append(el('h2',name+' · '+subset.length));
   const grid=el('div','','tiles');
   for(const [key,m] of subset)grid.append(tile(key,m));
   list.append(grid);
  }
  if(!hits.length){
   const box=el('div','','panel empty');
   box.append(el('p','No maps match “'+raw+'”'+(topic?' in '+topic[1]:'')+'.'));
   const clear=el('button','Clear search');clear.type='button';
   clear.onclick=()=>{input.value='';render();input.focus()};
   box.append(clear);list.append(box);
  }
 }
 groups.onchange=()=>{location.hash=groups.value};
 input.oninput=render;
 addEventListener('hashchange',render);
 render();
})();
