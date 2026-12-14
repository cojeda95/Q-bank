"""Smoke-test the Study Lab, including real routes, using the site test harness."""
from pathlib import Path
import runpy

site = runpy.run_path(str(Path(__file__).with_name("test-site.py")))
server = site["Server"](site["ROOT"])
browser = site["Browser"]()
try:
    for width in (1280, 390):
        page = browser.page(w=width, h=850, dark=width == 390, isolated=True)
        page.goto(server.base + "resources/study.html")
        page.wait("!!document.querySelector('#find')")
        ids = page.js("Array.from(document.querySelectorAll('#results a.tile'), a=>a.hash.slice(1))")
        print(width, len(ids), "activities", flush=True)
        assert len(set(ids)) == len(ids) == 87, ids
        assert not page.js("labCases.filter(c=>!ATLAS_TERMS.maps[c.map]).map(c=>c.id)")
        for key in ids:
            page.js("location.hash=" + repr(key))
            page.wait("!!document.querySelector('#activity') && document.querySelector('#activity').innerText.length>20", timeout=3)
            if page.js("!!document.querySelector('.lp-qrow')"):
                assert page.js("""(()=>{
                  const n=document.querySelectorAll('.lp-qrow').length;
                  for(let i=0;i<n;i++)document.querySelectorAll('.lp-qrow')[i].querySelector('button').click();
                  document.querySelector('.lp-quiz-actions .is-primary').click();
                  return !!document.querySelector('.lp-feedback');
                })()"""), key
            if key=="chapman":
                assert page.js("""(()=>{
                  const points=id=>[...document.querySelectorAll('[data-point='+id+']')];
                  const x=id=>parseFloat(points(id)[0].style.left);
                  return x('liver')<50 && x('stomach')>50 &&
                    ['lungU','lungL','kidney'].every(id=>points(id).length===2) &&
                    !document.querySelector('.omm-hot[aria-pressed=true]') &&
                    points('liver')[0].getBoundingClientRect().width>=24;
                })()""")
            if page.js("!!document.querySelector('#activity.lab-omm')"):
                assert page.js("""(()=>{
                  const root=document.querySelector('#activity');
                  const label={body:'Thorax and ribs',viscera:'Viscerosomatic',sacrum:'Exam: hidden diagnosis',
                               spine:'Predict the rotation',gait:'Short right leg: off'}[root.dataset.lab];
                  const controls=Array.from(root.querySelectorAll('button:enabled'));
                  const button=label?controls.find(b=>b.innerText===label):controls[0];
                  const before=root.innerHTML;
                  button.click();
                  return root.innerHTML!==before;
                })()"""), key
            if page.js("!!document.querySelector('.lv-modes')"):
                for mode in ("explore", "identify", "compare", "vignette"):
                    page.js("document.querySelector('[data-mode="+mode+"]').click()")
                    page.wait("Array.from(document.querySelectorAll('#activity img')).every(i=>i.naturalWidth>0)", timeout=4)
                    if mode=="explore":
                        assert page.js("""(async()=>{
                          const sel=document.querySelector('.lv-sel');
                          const count=sel.options.length;
                          for(let i=count-1;i>=0;i--){
                            sel.selectedIndex=i;
                            sel.dispatchEvent(new Event('change'));
                            for(const img of document.querySelectorAll('#activity img')){
                              img.loading='eager';
                              await img.decode();
                            }
                            document.querySelector('.lv-pin').click();
                            if(document.documentElement.scrollWidth>innerWidth)return false;
                          }
                          return count>0;
                        })()"""), (key,width)
                    if mode in ("identify","vignette"):
                        page.js("document.querySelector('.lv-opt').click()")
                    if mode=="vignette":
                        assert page.js("!!document.querySelector('.lv-feedback:not([hidden])')"), key
                    assert page.js("document.documentElement.scrollWidth<=innerWidth"), (key,mode,width)
            if key in ("photo-ring","photo-rbc"):
                page.wait("document.querySelector('#activity img').naturalWidth>0")
                assert page.js("document.querySelector('#showSpot').click(); !!document.querySelector('.markers span')")
            elif key.startswith("photo-"):
                page.wait("document.querySelector('.lph-root img')?.naturalWidth>0")
                assert page.js("""(()=>{
                  const click=s=>document.querySelector('.lph-root '+s).click();
                  click('[data-opt]');
                  click('[data-act=next]');
                  click('[data-opt]');
                  click('[data-act=reset]');
                  return !!document.querySelector('.lph-root [data-opt]:enabled');
                })()"""), key
            if key.startswith("case-"):
                assert page.js("""(()=>{
                  document.querySelector('.lc-opt').click();
                  [...document.querySelectorAll('.lc-btn')].find(b=>b.innerText==='Reveal all tests').click();
                  [...document.querySelectorAll('.lc-opt[aria-pressed]')].at(-1).click();
                  document.querySelector('.lc-opt[role=radio]').click();
                  document.querySelector('.lc-btn-primary').click();
                  return !!document.querySelector('.lc-verdict');
                })()"""), key
            overflow = page.js("document.documentElement.scrollWidth - innerWidth")
            assert overflow <= 1, (key, width, overflow)
            errors = page.take_errors()
            assert not errors, (key, errors)
            page.js("location.hash='library'")
            page.wait("!!document.querySelector('#find')")
        page.js("location.hash='pair-0'")
        page.wait("!!document.querySelector('#clue')")
        page.js("document.querySelector('#fav').click();document.querySelector('#clue').click();document.querySelector('[data-choice]').click()")
        assert page.js("JSON.parse(localStorage.getItem('study-rounds')).length===50")
        page.js("localStorage.setItem('gastro_notes_v1',JSON.stringify({sdl1_q01:'<b>practice</b>'}));location.hash='saved'")
        page.wait("!!document.querySelector('#notes a')")
        assert page.js("document.querySelector('#notes').innerText.includes('<b>practice</b>') && !!document.querySelector('a[href=\"#pair-0\"]')")
        assert not page.take_errors()
        page.goto(server.base+"endocrine/index.html?study=saved#q/sdl19_q08")
        page.wait("typeof session!=='undefined' && session && !!document.querySelector('.choice[data-letter]')")
        page.js("ATLAS_READY.then(()=>[...document.querySelectorAll('.choice[data-letter]')].find(b=>b.dataset.letter!==session.questions[0].correct).click())")
        page.wait("!!document.getElementById('confConfident')")
        page.js("document.getElementById('confConfident').click()")
        page.wait("!!document.querySelector('[data-side-map]')")
        page.js("document.querySelector('[data-side-map]').click()")
        page.wait("!!document.querySelector('.study-side iframe')?.contentDocument?.querySelector('.ocom-nav')")
        page.js("document.querySelector('.study-side button').click()")
        assert page.js("!document.querySelector('.study-side')")
        href = page.js("document.querySelector('.study-actions a').href")
        page.goto(href)
        page.wait("!!document.querySelector('#due')")
        page.js("document.querySelector('#due').click()")
        assert page.js("!!JSON.parse(localStorage.getItem('study-due'))['endocrine/sdl19_q08']")
        assert not page.take_errors(), key
        page.goto(server.base+'resources/metabolic-atlas.html#cardcycle')
        page.wait("!!document.querySelector('.ocom-nav a[href=\"study.html#wiggers\"]')")
        page.js("document.querySelector('.ocom-nav button').click()")
        assert page.js("JSON.parse(localStorage.getItem('study-favorites')).includes('map:cardcycle')")
        page.js("document.dispatchEvent(new KeyboardEvent('keydown',{ctrlKey:true,key:'k',bubbles:true}))")
        page.wait("!!document.querySelector('dialog iframe')?.contentDocument?.querySelector('#find')")
        assert page.js("document.querySelector('dialog iframe').contentDocument.activeElement.id") == "find"
        page.js("document.querySelector('dialog button').click()")
        page.js("location.hash='index'")
        page.wait("document.querySelector('.ocom-nav button').hidden")
        assert page.js("!JSON.parse(localStorage.getItem('study-recent')).includes('map:index')")
        page.goto(server.base+'resources/study.html#saved')
        page.wait("!!document.querySelector('#backup')")
        assert page.js("document.querySelectorAll('a[href=\"metabolic-atlas.html#cardcycle\"]').length") >= 1
        assert page.js("""(async()=>{
        let file;
        URL.createObjectURL=blob=>{file=blob;return 'blob:x'};HTMLAnchorElement.prototype.click=()=>{};
        localStorage.setItem('mla-review','on');
        localStorage.setItem('neuro_settings_v1',JSON.stringify({highYieldOnly:true}));
        document.querySelector('#backup').click();
        localStorage.removeItem('mla-review');localStorage.removeItem('neuro_settings_v1');
        const stored=await file.text();
        localStorage.removeItem('study-favorites');window.confirm=()=>true;window.alert=msg=>{throw Error(msg)};
        await document.querySelector('#restore').onchange({target:{files:[file]}});
        return [stored.length,localStorage.getItem('study-favorites') &&
          localStorage.getItem('mla-review')==='on' && JSON.parse(localStorage.getItem('neuro_settings_v1')).highYieldOnly];
        })()""")[1]
        page.goto(server.base+'index.html?questions=pheochromocytoma#qsearch')
        page.wait("!!document.querySelector('.qs-hit')")
        assert page.js("document.querySelector('#qsQ').value") == "pheochromocytoma"
        assert not page.take_errors()
        sets = {}
        for kind,n in (("visual",205),("static",190)):
            page.goto(server.base+"resources/"+kind+"-lesion-atlas.html")
            # Tiles are painted by atlas-library.js after the large home script. At 390px that
            # can finish after load, so wait for the full set (205 visual + 190 static = 395).
            page.wait("document.querySelectorAll('.tile').length==="+str(n)+" && (document.querySelector('#count')||{}).textContent.indexOf('"+str(n)+" of')===0", timeout=20)
            sets[kind]=set(page.js("Array.from(document.querySelectorAll('.tile'),a=>a.hash.slice(1))"))
            assert len(sets[kind]) == n
            assert page.js("document.documentElement.scrollWidth<=innerWidth")
            page.js("document.querySelector('.map-shelf summary').click();document.querySelector('.tile').click()")
            page.wait("!!document.querySelector('[data-library-link][aria-current]')")
            assert page.js("document.querySelector('[data-library-link][aria-current]').dataset.libraryLink")==kind
            assert set(page.js("Array.from(document.querySelectorAll('.tab[data-v]'),b=>b.dataset.v)")) <= sets[kind]
            assert not page.take_errors()
        assert sets["visual"].isdisjoint(sets["static"])
        page.goto(server.base+'resources/study.html')
        page.wait("!!document.querySelector('#find')")
        page.js("document.querySelector('a[href=\"#quick-five\"]').click()")
        page.wait("!!document.querySelector('#fiveResult')")
        assert page.js("""(()=>{
          const click=s=>document.querySelector(s).click();
          for(let i=0;i<5;i++){
            if(document.querySelector('.lc-opt')){
              click('.lc-opt');
              [...document.querySelectorAll('.lc-btn')].find(b=>b.innerText==='Reveal all tests').click();
              [...document.querySelectorAll('.lc-opt[aria-pressed]')].at(-1).click();
              click('.lc-opt[role=radio]');
              click('.lc-btn-primary');
            }else{
              click('#clue');
              click('[data-choice]');
            }
            if(document.documentElement.scrollWidth>innerWidth)return false;
            click('#fiveResult button');
          }
          const rounds=JSON.parse(localStorage.getItem('study-rounds')).slice(0,5);
          const score=rounds.filter(r=>r.ok).length;
          if(new Set(rounds.map(r=>r.id)).size!==5 || !document.querySelector('#content').innerText.includes(score+' / 5 correct'))return false;
          click(score===5?'#newFive':'#retryFive');
          return !!document.querySelector('#activity[data-round-id]');
        })()""")
        assert not page.take_errors()
        # Simulate an unavailable script, then retry on the same page.
        page.goto(server.base+'resources/study.html')
        page.wait("!!document.querySelector('#find')")
        page.js("""(()=>{
          const append=document.head.appendChild.bind(document.head);
          document.head.appendChild=node=>{
            if(node.src?.endsWith('/lab-pairs.js')){
              document.head.appendChild=append;
              queueMicrotask(()=>node.onerror());
              return node;
            }
            return append(node);
          };
          location.hash='quick-five';
        })()""")
        page.wait("!!document.querySelector('#retryLoad')")
        page.js("document.querySelector('#retryLoad').click()")
        page.wait("!!document.querySelector('#fiveResult')")
        assert not page.take_errors()
        # A late response must not replace the notebook after navigation.
        page.goto(server.base+'resources/study.html')
        page.wait("!!document.querySelector('#find')")
        page.js("""(()=>{
          const append=document.head.appendChild.bind(document.head);
          document.head.appendChild=node=>{
            if(!node.src?.endsWith('/lab-pairs.js'))return append(node);
            window.releasePairs=()=>append(node);
            return node;
          };
          location.hash='quick-five';
        })()""")
        page.wait("!!window.releasePairs")
        page.js("location.hash='saved'")
        page.wait("!!document.querySelector('#backup')")
        page.js("window.releasePairs();void 0")
        page.wait("typeof labPairs[0].render==='function'")
        assert page.js("!!document.querySelector('#backup') && !document.querySelector('#fiveResult')")
        assert not page.take_errors()
        page.close()
finally:
    browser.close()
    server.close()
