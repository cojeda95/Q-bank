// Two alternative presentations per pair. The last clue distinguishes the mechanisms.
window.labPairs = [
['gitract','Chronic bloody diarrhea',
 ['Crohn disease','Patchy ileal and colonic ulcers','A fistula tracks to the skin.','Transmural inflammation can create fistulas and strictures.'],
 ['Ulcerative colitis','Inflammation extends continuously from the rectum','Biopsy shows crypt abscesses with mucosal inflammation.','Continuous mucosal disease typically starts in the rectum.']],
['watersim','Hyponatremia after neurologic injury',
 ['SIADH','Concentrated urine despite low serum osmolality','Clinically euvolemic with normal thyroid and adrenal function.','Water retention dilutes sodium. Urine sodium alone cannot distinguish these conditions.'],
 ['Cerebral salt wasting','Urine sodium remains high','Weight falls with high urine output and evidence of volume depletion.','Renal sodium loss depletes extracellular volume. Volume assessment can be difficult.']],
['glomsim','Edema with abnormal urinalysis',
 ['Nephritic syndrome','New hypertension with reduced filtration','Urine microscopy shows red cell casts.','Inflamed glomeruli allow red cells to enter the tubules.'],
 ['Nephrotic syndrome','Albumin is low and cholesterol is elevated','Urine protein is 6 g/day with oval fat bodies.','Loss of filtration barrier selectivity produces heavy proteinuria.']],
['bcellsim','Monoclonal protein and fatigue',
 ['Multiple myeloma','Back pain with hypercalcemia','Imaging shows punched-out bone lesions.','Clonal plasma cells stimulate osteoclast activity.'],
 ['Waldenström macroglobulinemia','Blurred vision with mucosal bleeding','IgM spike with lymphoplasmacytic marrow infiltration.','Large circulating IgM molecules can cause hyperviscosity.']],
['nmjflow','Fluctuating muscle weakness',
 ['Myasthenia gravis','Diplopia worsens late in the day','Reflexes are intact and repeated use worsens weakness.','Postsynaptic dysfunction reduces the safety margin for neuromuscular transmission.'],
 ['Lambert-Eaton syndrome','Dry mouth accompanies proximal leg weakness','Reduced reflexes briefly improve after contraction.','Presynaptic calcium channel dysfunction reduces acetylcholine release. Residual calcium enables facilitation.']],
['watersim','Polyuria with dilute urine',
 ['Central diabetes insipidus','Symptoms began after pituitary surgery','Urine osmolality rises markedly after desmopressin.','Replacing deficient vasopressin activity restores concentrating ability.'],
 ['Nephrogenic diabetes insipidus','Long-term lithium exposure','Urine remains very dilute after desmopressin.','Collecting ducts resist vasopressin. Partial forms can overlap on testing.']],
['arthritis','Painful hands',
 ['Osteoarthritis','Pain increases with use','Hard bony enlargement at the distal interphalangeal joints.','Cartilage degeneration and osteophytes produce bony enlargement.'],
 ['Rheumatoid arthritis','Prolonged stiffness on waking','Symmetric boggy swelling of the MCP joints and wrists.','Autoimmune synovitis produces inflammatory swelling and can erode bone.']],
['cardiac','Venous congestion with impaired diastolic filling',
 ['Restrictive cardiomyopathy','Myocardial thickening with low ECG voltage','Biopsy shows amyloid deposition in the myocardium.','Infiltration reduces myocardial compliance.'],
 ['Constrictive pericarditis','Prior chest radiation','Echo shows respiration-dependent septal shift and CT shows pericardial calcification.','A rigid pericardium exaggerates ventricular interdependence.']],
['anemsim','Hemolytic anemia',
 ['G6PD deficiency','Dark urine after an oxidant exposure','Smear shows bite cells.','Removal of oxidized hemoglobin inclusions by splenic macrophages leaves bites.'],
 ['Hereditary spherocytosis','Childhood jaundice and a parent with pigment stones','Spherocytes, elevated MCHC and negative direct antiglobulin test.','Membrane loss reduces the surface area relative to cell volume.']],
['placenta','Abnormal chorionic villi',
 ['Complete hydatidiform mole','Diffuse hydropic villi without an embryo','Villous cytotrophoblast and stroma lack p57 staining with a positive internal control.','The typical androgenetic diploid conception lacks maternal expression of p57.'],
 ['Partial hydatidiform mole','Some fetal tissue is present','Genotyping shows diandric triploidy.','Two paternal sets and one maternal set typically retain p57 expression.']]
].map(([map,prompt,...sides],i)=>({
 id:'pair-'+i,title:sides.map(s=>s[0]).join(' vs. '),group:'Confusion pairs',map,prompt,
 render(root,variant){
  let target=variant??Math.floor(Math.random()*2),step=0;
  function draw(){
   const answer=sides[target];
   root.innerHTML='<div class="panel"><div class="eyebrow">Which fits better?</div><h2>'+prompt+'</h2><p>'+answer[1]+'</p>'+
    (step?'<p>'+answer[2]+'</p>':'<button id="clue">Reveal another finding</button>')+
    '<div class="row" style="margin-top:16px">'+sides.map((s,j)=>'<button data-choice="'+j+'">'+s[0]+'</button>').join('')+'</div></div><div aria-live="polite"></div>';
   if(!step) root.querySelector('#clue').onclick=()=>{step++;draw()};
   root.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
    const ok=Number(b.dataset.choice)===target;
    root.querySelectorAll('button').forEach(x=>x.disabled=true);
    root.lastChild.innerHTML='<strong>'+(ok?'Correct':'Best fit: '+answer[0])+'</strong><div class="split">'+sides.map(s=>'<section class="panel"><b>'+s[0]+'</b><p>'+s[1]+'. '+s[2]+'</p>'+s[3]+'</section>').join('')+'</div><button>Try another presentation</button>';
    root.lastChild.querySelector('button').onclick=()=>{target=Math.floor(Math.random()*2);step=0;draw()};
    root.dispatchEvent(new CustomEvent('lab-answer',{bubbles:true,detail:{ok}}));
   });
  }
  draw();
 }
}));
