(() => {
 const H=window.ATLAS_HOME;
 const visual=document.body.dataset.library==='visual';
 const drawings=new Set(H.dyn.map(file=>file.replace(/\.js$/,'')));
 const maps=Object.entries(H.maps).filter(([id])=>drawings.has(id)===visual);
 const $=s=>document.querySelector(s);
 const input=$('#find'),groups=$('#groups'),list=$('#maps');

 const topics=H.topics.filter(t=>maps.some(([,m])=>m[1]===t[0]));
 function el(tag,text,cls){
  const node=document.createElement(tag);node.textContent=text;if(cls)node.className=cls;return node;
 }
 function render(){
  const topic=topics.find(t=>t[0]===location.hash.slice(1));
  groups.replaceChildren();
  for(const [id,title] of [['','All systems'],...topics]){
   const a=el('option',title);a.value=id;
   a.selected=id===(topic?.[0]||'');
   groups.append(a);
  }
  list.replaceChildren();
  const query=input.value.toLowerCase().trim();
  const hits=maps.filter(([,m])=>(!topic||m[1]===topic[0])&&
   [m[0],...m[3].flatMap(([name,items])=>[name,...items.map(item=>item[0])])].join(' ').toLowerCase().includes(query));
  $('#count').textContent=hits.length+' of '+maps.length+' maps';
  for(const [id,name] of topics){
   const subset=hits.filter(([,m])=>m[1]===id);
   if(!subset.length)continue;
   const grid=el('div','','tiles');
   const shelf=el('details','','map-shelf');
   shelf.open=!!(topic||query);
   shelf.append(el('summary',name+' · '+subset.length+(subset.length===1?' map':' maps')),grid);
   list.append(shelf);
   for(const [key,m] of subset){
    const a=el('a',m[0],'tile');a.href='metabolic-atlas.html#'+key;
    a.append(el('small',m[2]+' cards · '+m[3].slice(0,2).map(row=>row[0]).join(' / ')));
    grid.append(a);
   }
  }
  if(!hits.length)list.append(el('p','No matching maps. Try another term or select All systems.'));
 }
 groups.onchange=()=>{location.hash=groups.value};
 input.oninput=render;
 addEventListener('hashchange',render);
 render();
})();
