// Session-only reference viewer. No network request, persistence or sync.
(() => {
 const host=document.querySelector('[data-reference]');
 if(!host)return;
 let url='',firstAid2025=false;
 const panel=document.createElement('aside');
 panel.className='reference-pane';
 panel.hidden=true;
 panel.innerHTML='<div class="row"><button type="button">Close PDF</button><label>PDF page <input type="number" min="1" value="1" style="width:6em"></label><button type="button">Go</button><a target="_blank" rel="noopener">Open in tab</a></div><iframe title="Personal PDF reference"></iframe>';
 document.body.append(panel);
 const frame=panel.querySelector('iframe');
 const close=()=>{
  frame.removeAttribute('src');panel.hidden=true;document.body.classList.remove('with-reference');
  if(url)URL.revokeObjectURL(url);
  url='';host.querySelector('input').value='';
 };
 function show(){
  const page=Number(panel.querySelector('input').value);
  if(!Number.isInteger(page)||page<1)return;
  frame.src=url+'#page='+page;
  panel.querySelector('a').href=frame.src;
 }
 panel.querySelector('button').onclick=close;
 panel.querySelectorAll('button')[1].onclick=show;
 const reading=document.createElement('small');
 panel.querySelector('.row').append(reading);
 function jumpToReading(){
  const ref=window.labSpecimens.find(x=>'#'+x.id===location.hash);
  reading.textContent=ref?'First Aid 2025 · printed page '+ref.page+' · PDF page '+(ref.page+21):'';
  if(ref)panel.querySelector('input').value=ref.page+21;
 }
 addEventListener('hashchange',()=>{
  if(url&&firstAid2025){jumpToReading();show()}
 });
 host.querySelector('input').onchange=e=>{
  const file=e.target.files[0];
  if(!file)return;
  if(file.type!=='application/pdf'){alert('Choose a PDF file.');return}
  close();reading.textContent='';url=URL.createObjectURL(file);
  firstAid2025=/first[ _-]*aid.*2025/i.test(file.name);
  if(firstAid2025)jumpToReading();
  show();
  panel.hidden=false;document.body.classList.add('with-reference');
 };
})();
