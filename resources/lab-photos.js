/* Lab Photos — verified CDC PHIL public-domain photo cases & recognition challenges */
(function () {
  'use strict';

  var PHOTO_BASE = (function () {
    var cur = document.currentScript;
    if (cur && cur.src) return cur.src.replace(/[^/]+$/, '') + 'photos/';
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var s = scripts[i].src || '';
      if (s.indexOf('lab-photos.js') !== -1) return s.replace(/[^/]+$/, '') + 'photos/';
    }
    return 'photos/';
  })();

  var STYLE_ID = 'lph-lab-photos-styles';

  function injectStyles(root) {
    var doc = (root && root.ownerDocument) || document;
    var rootNode = root && root.getRootNode ? root.getRootNode() : doc;
    var host = rootNode === doc ? doc.head : rootNode;
    if (!host) return;
    if (host.querySelector && host.querySelector('#' + STYLE_ID)) return;

    var css = [
      '.lph-root{--lph-muted:color-mix(in srgb,var(--ink,#172e46) 66%,var(--paper,#ffffff));--lph-soft:color-mix(in srgb,var(--ink,#172e46) 5%,var(--paper,#ffffff));--lph-soft-2:color-mix(in srgb,var(--ink,#172e46) 9%,var(--paper,#ffffff));--lph-accent-bg:color-mix(in srgb,var(--accent,#00695e) 13%,var(--paper,#ffffff));--lph-accent-bd:color-mix(in srgb,var(--accent,#00695e) 48%,var(--paper,#ffffff));--lph-ok:color-mix(in srgb,#1d8f58 76%,var(--ink,#172e46));--lph-ok-bg:color-mix(in srgb,#1d8f58 14%,var(--paper,#ffffff));--lph-bad:color-mix(in srgb,#c93444 78%,var(--ink,#172e46));--lph-bad-bg:color-mix(in srgb,#c93444 14%,var(--paper,#ffffff));color:var(--ink,#172e46);background:var(--paper,#ffffff);border:1px solid var(--line,#cfdee5);border-radius:14px;padding:14px 16px 16px;max-width:1060px;margin:0 auto;font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}',
      '.lph-root *,.lph-root *::before,.lph-root *::after{box-sizing:border-box}',
      '.lph-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
      '.lph-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid var(--line,#cfdee5)}',
      '.lph-tags{display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
      '.lph-badge{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;font-size:.73rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;background:var(--lph-accent-bg);color:var(--accent,#00695e);border:1px solid var(--lph-accent-bd)}',
      '.lph-pill{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;font-size:.75rem;font-weight:600;background:var(--lph-soft);color:var(--lph-muted);border:1px solid var(--line,#cfdee5)}',
      '.lph-controls{display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
      '.lph-root .lph-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 11px;border-radius:9px;border:1px solid var(--line,#cfdee5);background:var(--paper,#ffffff);color:var(--ink,#172e46);font:inherit;font-size:.82rem;font-weight:600;cursor:pointer;line-height:1.2}',
      '.lph-root .lph-btn:hover:not(:disabled){border-color:var(--accent,#00695e);color:var(--accent,#00695e);background:var(--lph-soft)}',
      '.lph-root .lph-btn[aria-pressed="true"]{background:var(--lph-accent-bg);border-color:var(--accent,#00695e);color:var(--accent,#00695e)}',
      '.lph-root .lph-btn-primary{background:var(--accent,#00695e);border-color:var(--accent,#00695e);color:var(--paper,#ffffff)}',
      '.lph-root .lph-btn-primary:hover:not(:disabled){background:var(--accent,#00695e);border-color:var(--accent,#00695e);color:var(--paper,#ffffff);filter:brightness(1.07)}',
      '.lph-root .lph-btn:focus-visible,.lph-root .lph-opt:focus-visible,.lph-root .lph-pin:focus-visible{outline:2px solid var(--accent,#00695e);outline-offset:2px}',
      '.lph-grid{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);gap:14px;align-items:start}',
      '@media(max-width:820px){.lph-grid{grid-template-columns:1fr}.lph-root{padding:12px}}',
      '.lph-media-col{display:flex;flex-direction:column;gap:8px;min-width:0}',
      '.lph-stage{position:relative;border-radius:12px;border:1px solid var(--line,#cfdee5);background:color-mix(in srgb,var(--ink,#172e46) 6%,var(--paper,#ffffff));overflow:hidden}',
      '.lph-stage-inner{position:relative;width:100%}',
      '.lph-stage img{display:block;width:100%;height:auto;max-height:460px;object-fit:contain;margin:0 auto}',
      '.lph-pin{position:absolute;width:23px;height:23px;margin:-11.5px 0 0 -11.5px;border-radius:50%;border:2px solid var(--paper,#ffffff);background:var(--accent,#00695e);color:var(--paper,#ffffff);font-size:11px;font-weight:700;display:grid;place-items:center;cursor:pointer;padding:0;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.35);transition:transform .12s}',
      '.lph-pin:hover,.lph-pin[aria-pressed="true"]{transform:scale(1.14);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent,#00695e) 36%,transparent)}',
      '.lph-pin-note{padding:9px 11px;border-radius:10px;border:1px solid var(--lph-accent-bd);background:var(--lph-accent-bg);font-size:.86rem}',
      '.lph-pin-note strong{display:block;font-size:.88rem;color:var(--ink,#172e46);margin-bottom:2px}',
      '.lph-pin-note span{color:var(--lph-muted)}',
      '.lph-credit{padding:8px 10px;border-radius:10px;border:1px solid var(--line,#cfdee5);background:var(--lph-soft);font-size:.76rem;line-height:1.45;color:var(--lph-muted);overflow-wrap:anywhere}',
      '.lph-credit a{color:var(--accent,#00695e);font-weight:600;text-underline-offset:2px}',
      '.lph-panel{border:1px solid var(--line,#cfdee5);border-radius:12px;padding:13px 14px;background:var(--lph-soft);min-width:0}',
      '.lph-qtabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}',
      '.lph-stem{margin:0 0 8px;font-size:.93rem;color:var(--ink,#172e46)}',
      '.lph-q{margin:0 0 10px;font-size:.94rem;font-weight:700;color:var(--ink,#172e46)}',
      '.lph-opts{display:flex;flex-direction:column;gap:6px}',
      '.lph-root .lph-opt{display:flex;align-items:flex-start;gap:8px;width:100%;padding:9px 11px;border-radius:10px;border:1px solid var(--line,#cfdee5);background:var(--paper,#ffffff);color:var(--ink,#172e46);font:inherit;font-size:.88rem;font-weight:500;text-align:left;cursor:pointer;line-height:1.38;overflow-wrap:anywhere}',
      '.lph-root .lph-opt:hover:not(:disabled){border-color:var(--accent,#00695e);background:var(--lph-soft-2)}',
      '.lph-root .lph-opt:disabled{cursor:default;opacity:1}',
      '.lph-root .lph-opt.is-ok,.lph-root .lph-opt.is-ok:hover{border-color:var(--lph-ok);background:var(--lph-ok-bg);font-weight:600}',
      '.lph-root .lph-opt.is-bad,.lph-root .lph-opt.is-bad:hover{border-color:var(--lph-bad);background:var(--lph-bad-bg)}',
      '.lph-letter{flex:none;width:20px;height:20px;border-radius:50%;border:1px solid var(--line,#cfdee5);display:inline-grid;place-items:center;font-size:.74rem;font-weight:700;color:var(--lph-muted);margin-top:1px}',
      '.lph-opt.is-ok .lph-letter{background:var(--lph-ok);border-color:var(--lph-ok);color:var(--paper,#ffffff)}',
      '.lph-opt.is-bad .lph-letter{background:var(--lph-bad);border-color:var(--lph-bad);color:var(--paper,#ffffff)}',
      '.lph-fb{margin-top:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#cfdee5);font-size:.87rem;line-height:1.45}',
      '.lph-fb.is-ok{border-color:var(--lph-ok);background:var(--lph-ok-bg)}',
      '.lph-fb.is-bad{border-color:var(--lph-bad);background:var(--lph-bad-bg)}',
      '.lph-fb-head{font-weight:700;margin-bottom:4px}',
      '.lph-fb-diff{margin:7px 0 0;padding-left:17px;font-size:.83rem;color:var(--lph-muted)}',
      '.lph-fb-diff li{margin:3px 0}',
      '.lph-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}'
    ].join('');

    var st = doc.createElement('style');
    st.id = STYLE_ID;
    st.textContent = css;
    host.appendChild(st);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var CASES = [
    {
      id: 'photo-palmar-rash',
      title: 'Palmar papulosquamous eruption',
      subtitle: 'CDC PHIL photo · Skin tone recognition · Clinical challenge',
      map: 'derm',
      category: 'Dermatology · Darker skin tone',
      modality: 'Clinical photograph',
      file: 'phil-16749.jpg',
      alt: 'Close clinical photograph of both palms of a patient with darker skin showing scattered discrete hyperpigmented scaling papules and plaques.',
      philId: 16749,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=16749',
      photographer: 'Susan Lindsley',
      provider: 'CDC/ Susan Lindsley',
      date: '1970',
      pins: [
        {
          id: 'plaque',
          x: 47,
          y: 18,
          label: 'Hyperpigmented scaling plaque',
          detail: 'On darker skin, palmar syphilids often appear copper-brown, dusky, or violaceous rather than bright pink.'
        },
        {
          id: 'scale',
          x: 34,
          y: 32,
          label: 'Collarette of scale (Biett collarette)',
          detail: 'A fine peripheral rim of scale surrounds individual papulosquamous lesions during the secondary stage.'
        },
        {
          id: 'palms',
          x: 20,
          y: 57,
          label: 'Bilateral palmar distribution',
          detail: 'Symmetric acral involvement of palms and soles narrows the differential to secondary syphilis, RMSF, coxsackievirus, or erythema multiforme.'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'A 26-year-old sexually active patient presents with low-grade fever, generalized lymphadenopathy, and the nonpruritic bilateral palmar eruption shown.',
          question: 'Which diagnosis best accounts for these lesions?',
          options: [
            { text: 'Secondary syphilis (Treponema pallidum)', correct: true },
            { text: 'Contact dermatitis from hand sanitizer', correct: false },
            { text: 'Scabies burrow infestation', correct: false },
            { text: 'Palmoplantar pustular psoriasis', correct: false }
          ],
          explain: 'Secondary syphilis classically produces discrete, copper-brown or hyperpigmented papulosquamous macules and plaques on the palms and soles, often with a peripheral collarette of scale.',
          differentials: [
            'Contact dermatitis is typically pruritic, eczematous, or vesicular and spares sharply demarcated discrete copper papules.',
            'Scabies prefers finger webspaces and flexor wrists with intense nocturnal pruritus and linear burrows.',
            'Palmoplantar pustulosis presents with sterile yellow-brown pustules rather than generalized lymphadenopathy and discrete scaling papules.'
          ]
        },
        {
          label: '2. Mechanism & management',
          stem: 'Treponemal and nontreponemal serologies confirm the diagnosis. A single intramuscular dose of benzathine penicillin G is administered.',
          question: 'Which acute reaction should the patient be counseled to expect within 24 hours of treatment?',
          options: [
            { text: 'Fever, rigors, and transient worsening of rash from spirochetal endotoxin-like release', correct: true },
            { text: 'Progressive palmar blistering from type IV delayed hypersensitivity', correct: false },
            { text: 'Acute hemolytic anemia from oxidative hemoglobin precipitation', correct: false },
            { text: 'Pseudomembranous colitis from immediate anaerobic overgrowth', correct: false }
          ],
          explain: 'The Jarisch-Herxheimer reaction occurs within hours of starting penicillin for spirochetal infections as dying treponemes release lipoproteins that trigger inflammatory cytokines; treat supportively.',
          differentials: [
            'Do not mistake Jarisch-Herxheimer for a penicillin allergy unless true urticaria, angioedema, or bronchospasm occurs.'
          ]
        }
      ]
    },
    {
      id: 'photo-annular-rash',
      title: 'Expanding annular thigh plaque',
      subtitle: 'CDC PHIL photo · Skin tone recognition · Clinical challenge',
      map: 'zoonoses',
      category: 'Dermatology · Lighter skin tone',
      modality: 'Clinical photograph',
      file: 'phil-14471.jpg',
      alt: 'Clinical photograph of the lateral left thigh showing an expanding circular erythematous plaque with subtle central clearing on lighter skin.',
      philId: 14471,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=14471',
      photographer: 'Not listed on CDC PHIL record',
      provider: 'CDC',
      date: '',
      pins: [
        {
          id: 'border',
          x: 48,
          y: 36,
          label: 'Advancing erythematous border',
          detail: 'Outward dermal spread of spirochetes expands the plaque over days (>5 cm diameter), clearly demarcated on lighter skin.'
        },
        {
          id: 'center',
          x: 40,
          y: 49,
          label: 'Subtle central clearing',
          detail: 'Produces the classic targetoid or bull’s-eye look, though early lesions can also be uniformly erythematous (and violaceous on darker skin).'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'Twelve days after hiking in wooded Connecticut, a 34-year-old develops myalgias, fatigue, and this painless, slowly expanding 9-cm plaque on the lateral thigh.',
          question: 'What is the most likely diagnosis and causative organism?',
          options: [
            { text: 'Erythema migrans from Borrelia burgdorferi', correct: true },
            { text: 'Tinea corporis from Trichophyton rubrum', correct: false },
            { text: 'Fixed drug eruption from NSAIDs', correct: false },
            { text: 'Erysipelas from Streptococcus pyogenes', correct: false }
          ],
          explain: 'Erythema migrans is the hallmark early localized cutaneous sign of Lyme disease (Borrelia burgdorferi), transmitted by Ixodes scapularis ticks.',
          differentials: [
            'Tinea corporis has an active scaly, pruritic advancing border with central clearing and grows more slowly with potassium hydroxide-positive hyphae.',
            'Erysipelas presents with abrupt onset, bright raised induration, warmth, and marked tenderness rather than slow painless annular expansion.',
            'Fixed drug eruption recurs at the exact same site after drug re-exposure as a dusky violaceous plaque.'
          ]
        },
        {
          label: '2. Diagnostic & treatment step',
          stem: 'The patient has no focal neurologic signs or AV nodal block on exam.',
          question: 'What is the most appropriate next step in management?',
          options: [
            { text: 'Start oral doxycycline now without waiting for Lyme serology', correct: true },
            { text: 'Defer antibiotics until two-tier ELISA and Western blot return positive', correct: false },
            { text: 'Treat with topical terbinafine cream for 2 weeks', correct: false },
            { text: 'Prescribe oral acyclovir and obtain a Tzanck smear', correct: false }
          ],
          explain: 'Erythema migrans in an endemic setting is a clinical diagnosis: early antibodies are frequently negative in the first 2 weeks, so treat immediately with doxycycline (or amoxicillin/cefuroxime).',
          differentials: [
            'Waiting for seroconversion risks early disseminated disease (facial nerve palsy, AV block, Lyme meningitis).'
          ]
        }
      ]
    },
    {
      id: 'photo-retinal-exudates',
      title: 'Fundus with cotton-wool exudates',
      subtitle: 'CDC PHIL photo · Fundoscopy · Clinical challenge',
      map: 'aqsim',
      category: 'Ophthalmology · Fundus',
      modality: 'Fundus photograph',
      file: 'phil-20478.jpg',
      alt: 'Fundoscopic photograph of the right eye showing the optic disc at the top and multiple fluffy white retinal exudates near the vascular arcades.',
      philId: 20478,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=20478',
      photographer: 'Lucille H. Young',
      provider: 'CDC/ Lucille H. Young',
      date: '1965',
      pins: [
        {
          id: 'disc',
          x: 55,
          y: 11,
          label: 'Optic disc (rotated ~90° CCW)',
          detail: 'Circular pale-pink disc where retinal arterioles and veins enter; note this historical slide is oriented with the disc superiorly.'
        },
        {
          id: 'cws1',
          x: 52,
          y: 43,
          label: 'Flocculent cotton-wool spot',
          detail: 'Superficial white patch with feathery margins representing nerve-fiber layer microinfarction from precapillary arteriolar occlusion.'
        },
        {
          id: 'cws2',
          x: 69,
          y: 43,
          label: 'Multifocal retinal exudates',
          detail: 'Multiple cotton-wool spots reflect active systemic retinal vasculitis and capillary nonperfusion.'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'A 28-year-old woman with malar erythema, arthralgias, proteinuria, and positive anti-dsDNA antibodies reports blurred vision. Fundoscopy is shown.',
          question: 'Which retinal process explains these discrete fluffy white lesions?',
          options: [
            { text: 'Retinal vasculitis with nerve-fiber layer microinfarcts (cotton-wool spots)', correct: true },
            { text: 'Drusen accumulation beneath Bruch membrane', correct: false },
            { text: 'Bone-spicule pigmentation of retinitis pigmentosa', correct: false },
            { text: 'Cherry-red spot from acute central retinal artery occlusion', correct: false }
          ],
          explain: 'Systemic lupus erythematosus (SLE) causes immune-complex retinal vasculitis, leading to arteriolar occlusion, nerve-fiber layer ischemia (cotton-wool spots), and retinal exudation.',
          differentials: [
            'Drusen are tiny discrete yellow deposits in the macula from age-related macular degeneration.',
            'Retinitis pigmentosa shows peripheral perivascular black bone-spicule pigment and waxy disc pallor.',
            'Acute CRAO causes diffuse milky retinal whitening with a solitary cherry-red fovea, not multifocal fluffy exudates.'
          ]
        },
        {
          label: '2. Clinical correlation',
          stem: 'Retinal cotton-wool spots in SLE correlate closely with systemic disease flare and CNS involvement.',
          question: 'Before starting high-dose systemic immunosuppression, which urgent step is essential?',
          options: [
            { text: 'Exclude infectious retinitis (such as CMV or toxoplasmosis) on dilated exam', correct: true },
            { text: 'Perform immediate vitrectomy for all cotton-wool spots', correct: false },
            { text: 'Discontinue hydroxychloroquine as the sole acute cause', correct: false },
            { text: 'Administer atropine drops to lower intraocular pressure', correct: false }
          ],
          explain: 'Because immunocompromised SLE patients are also at risk for infectious chorioretinitis, dilated ophthalmoscopy is used to separate ischemic SLE vasculitis from CMV, herpetic, or toxoplasmic retinitis before escalating steroids.',
          differentials: [
            'Hydroxychloroquine causes a chronic bull’s-eye maculopathy over years, not acute multifocal cotton-wool spots.'
          ]
        }
      ]
    },
    {
      id: 'photo-spongiform-cortex',
      title: 'Cortical vacuolation (H&E, 100×)',
      subtitle: 'CDC PHIL photo · Neuropathology · Clinical challenge',
      map: 'demsim',
      category: 'Histopathology · Neuropathology',
      modality: 'H&E light photomicrograph (100×)',
      file: 'phil-10131.jpg',
      alt: 'Hematoxylin and eosin stained cerebral cortex photomicrograph at 100x magnification showing widespread round clear vacuoles in the neuropil and reduced neurons without inflammatory infiltrate.',
      philId: 10131,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=10131',
      photographer: 'Sherif Zaki, MD, PhD; Wun-Ju Shieh, MD, PhD, MPH',
      provider: 'CDC/ Teresa Hammett',
      date: '',
      pins: [
        {
          id: 'vac1',
          x: 56,
          y: 44,
          label: 'Spongiform neuropil vacuole',
          detail: 'Clear round-to-oval vacuoles within dendritic and axonal processes create the characteristic spongy cortex.'
        },
        {
          id: 'vac2',
          x: 63,
          y: 55,
          label: 'Coalescent cortical vacuoles',
          detail: 'Progressive vacuolation accompanies widespread neuronal dropout and reactive gliosis.'
        },
        {
          id: 'neuropil',
          x: 26,
          y: 27,
          label: 'Lack of inflammatory infiltrate',
          detail: 'Notice the absence of perivascular lymphocytes or neutrophils, separating prion disease from infectious encephalitis.'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'A 45-year-old develops rapidly progressive dementia, psychiatric changes, myoclonus, and ataxia over 6 months. Autopsy cerebral cortex (H&E) is shown.',
          question: 'Which diagnosis best fits this history and the histopathologic appearance?',
          options: [
            { text: 'Sporadic Creutzfeldt–Jakob disease', correct: true },
            { text: 'Variant Creutzfeldt–Jakob disease after bovine spongiform encephalopathy exposure', correct: false },
            { text: 'Herpes simplex virus type 1 necrotizing encephalitis', correct: false },
            { text: 'Alzheimer disease with neurofibrillary tangles', correct: false }
          ],
          explain: 'Spongiform vacuolation of the cortical neuropil with neuronal loss and no inflammatory infiltrate is characteristic of Creutzfeldt–Jakob disease. Rapidly progressive dementia with myoclonus over about 6 months in a middle-aged adult is sporadic CJD. Variant CJD occurs in younger patients after dietary exposure to bovine spongiform encephalopathy and often begins with a longer psychiatric phase.',
          differentials: [
            'Variant CJD follows exposure to bovine spongiform encephalopathy, presents at a younger age, and usually starts with a longer psychiatric prodrome rather than a months-long course of rapidly progressive dementia and myoclonus.',
            'HSV-1 encephalitis causes hemorrhagic temporal lobe necrosis, perivascular lymphocytic cuffing, and Cowdry type A inclusions.',
            'Alzheimer disease shows extracellular amyloid-beta neuritic plaques and intracellular hyperphosphorylated tau tangles without this degree of spongiosis.'
          ]
        },
        {
          label: '2. Molecular mechanism',
          stem: 'This pathology results from self-propagating conformational templating of a normal host protein.',
          question: 'What structural transition drives pathogenesis in this condition?',
          options: [
            { text: 'Normal alpha-helical PrPc converts into protease-resistant beta-pleated PrPSc', correct: true },
            { text: 'Trinucleotide CAG expansion causes polyglutamine intranuclear aggregates', correct: false },
            { text: 'Autoantibodies against NMDA receptors internalize postsynaptic channels', correct: false },
            { text: 'Alpha-synuclein accumulates inside substantia nigra Lewy bodies', correct: false }
          ],
          explain: 'Misfolded PrPSc shifts from predominantly alpha-helical PrPc to an insoluble, proteinase K-resistant beta-pleated sheet conformation that seeds further misfolding and neurotoxicity.',
          differentials: [
            'CAG repeats characterize Huntington disease; alpha-synuclein Lewy bodies characterize Parkinson disease and dementia with Lewy bodies.'
          ]
        }
      ]
    },
    {
      id: 'photo-mucicarmine-yeast',
      title: 'Mucicarmine-positive hepatic organisms',
      subtitle: 'CDC PHIL photo · Special stain histopathology · Clinical challenge',
      map: 'fungpar',
      category: 'Histopathology · Special stain',
      modality: 'Mucicarmine tissue photomicrograph',
      file: 'phil-16399.jpg',
      alt: 'Mucicarmine-stained liver tissue photomicrograph showing numerous round encapsulated yeast cells stained bright red surrounded by clear halos.',
      philId: 16399,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=16399',
      photographer: 'Dr. Lucille K. Georg',
      provider: 'CDC/ Dr. Lucille K. Georg',
      date: '1968',
      pins: [
        {
          id: 'capsule',
          x: 49,
          y: 56,
          label: 'Bright red mucicarmine wall/capsule',
          detail: 'Acidic mucopolysaccharides in the fungal capsule stain vividly red with Mayer mucicarmine.'
        },
        {
          id: 'halo',
          x: 35,
          y: 33,
          label: 'Unstained periorganismal halo',
          detail: 'Thick polysaccharide capsule (glucuronoxylomannan) creates a wide clear space and blocks phagocytosis.'
        },
        {
          id: 'parenchyma',
          x: 60,
          y: 27,
          label: 'Disseminated visceral tissue',
          detail: 'Heavy tissue burden with minimal granulomatous inflammation occurs in severe cell-mediated immunodeficiency.'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'A patient with advanced untreated HIV (CD4 count 28/mm³) dies with disseminated meningoencephalitis and hepatosplenomegaly. Liver biopsy (mucicarmine stain) is shown.',
          question: 'Which organism is highlighted by this stain?',
          options: [
            { text: 'Cryptococcus neoformans', correct: true },
            { text: 'Histoplasma capsulatum', correct: false },
            { text: 'Pneumocystis jirovecii', correct: false },
            { text: 'Aspergillus fumigatus', correct: false }
          ],
          explain: 'Cryptococcus neoformans possesses a thick mucopolysaccharide capsule that stains bright red with mucicarmine and produces a clear halo in tissue and on India ink CSF preparations.',
          differentials: [
            'Histoplasma appears as tiny (2–4 µm) intracellular yeasts packed inside macrophages.',
            'Pneumocystis forms crushed ping-pong-ball cysts in alveolar exudates on silver (GMS) stain, not mucicarmine-positive encapsulated yeasts.',
            'Aspergillus forms septate hyphae branching at acute (45°) angles.'
          ]
        },
        {
          label: '2. CSF diagnosis & induction therapy',
          stem: 'In living patients presenting with subacute headache and fever, lumbar puncture typically shows elevated opening pressure.',
          question: 'Which initial antifungal regimen is standard induction therapy for severe CNS disease?',
          options: [
            { text: 'Liposomal amphotericin B plus flucytosine', correct: true },
            { text: 'Oral fluconazole monotherapy for 5 days', correct: false },
            { text: 'Caspofungin echinocandin monotherapy', correct: false },
            { text: 'Oral terbinafine plus topical nystatin', correct: false }
          ],
          explain: 'Induction therapy for cryptococcal meningitis pairs amphotericin B (binds ergosterol, creating membrane pores) with flucytosine (converted to 5-FU to inhibit nucleic acid synthesis), followed by fluconazole consolidation.',
          differentials: [
            'Echinocandins (caspofungin) lack reliable activity against Cryptococcus.'
          ]
        }
      ]
    },
    {
      id: 'photo-intracellular-diplococci',
      title: 'Urethral exudate Gram stain',
      subtitle: 'CDC PHIL photo · Microbiology smear · Clinical challenge',
      map: 'gneg',
      category: 'Microbiology · Gram stain',
      modality: 'Gram-stained photomicrograph',
      file: 'phil-15018.jpg',
      alt: 'Gram-stained photomicrograph of urethral discharge showing numerous neutrophils containing clusters of pink intracellular diplococci.',
      philId: 15018,
      sourceUrl: 'https://phil.cdc.gov/Details.aspx?pid=15018',
      photographer: 'Bill Schwartz',
      provider: 'CDC/ Bill Schwartz',
      date: '1971',
      pins: [
        {
          id: 'diplococci',
          x: 56,
          y: 49,
          label: 'Intracellular pink diplococci',
          detail: 'Kidney-bean-shaped Gram-negative pairs clustered inside the cytoplasm of a neutrophil.'
        },
        {
          id: 'pmn2',
          x: 44,
          y: 53,
          label: 'Adjacent infected PMN',
          detail: 'Multiple neutrophils containing engulfed diplococci support acute pyogenic urethritis.'
        },
        {
          id: 'nucleus',
          x: 15,
          y: 37,
          label: 'Multilobed neutrophil nucleus',
          detail: 'Abundant polymorphonuclear leukocytes dominate purulent urethral discharge.'
        }
      ],
      challenges: [
        {
          label: '1. Visual recognition',
          stem: 'A 22-year-old man presents with 2 days of dysuria and thick purulent urethral discharge. A Gram stain of the exudate is shown.',
          question: 'Which pathogen is demonstrated inside the neutrophils?',
          options: [
            { text: 'Neisseria gonorrhoeae', correct: true },
            { text: 'Chlamydia trachomatis', correct: false },
            { text: 'Streptococcus pneumoniae', correct: false },
            { text: 'Treponema pallidum', correct: false }
          ],
          explain: 'Intracellular Gram-negative (pink) diplococci inside polymorphonuclear leukocytes on urethral Gram stain have >95% specificity for Neisseria gonorrhoeae in symptomatic men.',
          differentials: [
            'Chlamydia trachomatis stains poorly on Gram stain because it lacks classic muramic acid peptidoglycan.',
            'Streptococcus pneumoniae is a Gram-positive (purple) lancet-shaped diplococcus.',
            'Treponema pallidum is a thin spirochete below standard light-microscopy resolution.'
          ]
        },
        {
          label: '2. Virulence & empiric therapy',
          stem: 'The patient asks why a vaccine is not routinely available and why treatment is given promptly.',
          question: 'Which virulence mechanism enables rapid antigenic variation and which treatment is first-line?',
          options: [
            { text: 'Pilus phase/antigenic variation (pilE/pilS); treat with single-dose IM ceftriaxone', correct: true },
            { text: 'Polysaccharide capsule; treat with oral penicillin V', correct: false },
            { text: 'Mycolic acid cord factor; treat with isoniazid plus rifampin', correct: false },
            { text: 'Exotoxin A ADP-ribosylation; treat with vancomycin', correct: false }
          ],
          explain: 'N. gonorrhoeae lacks a polysaccharide capsule (unlike N. meningitidis) and evades immunity via pilus antigenic variation and IgA1 protease. Uncomplicated infection is treated with a single weight-based IM dose of ceftriaxone (adding doxycycline if chlamydia is not excluded).',
          differentials: [
            'Penicillin and fluoroquinolones are avoided due to widespread gonococcal resistance.'
          ]
        }
      ]
    }
  ];

  function renderCase(item, root) {
    if (!root) return;
    injectStyles(root);

    var state = {
      qIdx: 0,
      answers: [null, null],
      showPins: false,
      pinsHidden: false,
      activePin: null
    };

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'lph-root';

    var live = document.createElement('div');
    live.className = 'lph-sr';
    live.setAttribute('aria-live', 'polite');

    function pinsVisible() {
      if (state.pinsHidden) return false;
      return state.showPins || state.answers[0] !== null;
    }

    function draw() {
      var ch = item.challenges[state.qIdx];
      var picked = state.answers[state.qIdx];
      var showP = pinsVisible();
      var activePinObj = null;
      if (showP && state.activePin) {
        for (var i = 0; i < item.pins.length; i++) {
          if (item.pins[i].id === state.activePin) {
            activePinObj = item.pins[i];
            break;
          }
        }
      }

      var pinsHtml = showP
        ? item.pins
            .map(function (p, idx) {
              var pressed = state.activePin === p.id ? 'true' : 'false';
              return (
                '<button type="button" class="lph-pin" data-pin="' +
                esc(p.id) +
                '" aria-pressed="' +
                pressed +
                '" aria-label="Landmark ' +
                (idx + 1) +
                ': ' +
                esc(p.label) +
                '" style="left:' +
                p.x +
                '%;top:' +
                p.y +
                '%">' +
                (idx + 1) +
                '</button>'
              );
            })
            .join('')
        : '';

      var pinNoteHtml = '';
      if (showP) {
        pinNoteHtml = activePinObj
          ? '<div class="lph-pin-note"><strong>' +
            esc(activePinObj.label) +
            '</strong><span>' +
            esc(activePinObj.detail) +
            '</span></div>'
          : '<div class="lph-pin-note"><strong>Annotated landmarks</strong><span>Tap any numbered pin on the photograph to inspect its visual finding.</span></div>';
      }

      var optsHtml = ch.options
        .map(function (opt, idx) {
          var letter = String.fromCharCode(65 + idx);
          var cls = 'lph-opt';
          if (picked !== null) {
            if (opt.correct) cls += ' is-ok';
            else if (picked === idx) cls += ' is-bad';
          }
          return (
            '<button type="button" class="' +
            cls +
            '" data-opt="' +
            idx +
            '"' +
            (picked !== null ? ' disabled' : '') +
            '><span class="lph-letter">' +
            letter +
            '</span><span>' +
            esc(opt.text) +
            '</span></button>'
          );
        })
        .join('');

      var fbHtml = '';
      if (picked !== null) {
        var ok = !!ch.options[picked].correct;
        fbHtml =
          '<div class="lph-fb ' +
          (ok ? 'is-ok' : 'is-bad') +
          '"><div class="lph-fb-head">' +
          (ok ? 'Correct' : 'Review finding') +
          '</div><div>' +
          esc(ch.explain) +
          '</div>' +
          (ch.differentials && ch.differentials.length
            ? '<ul class="lph-fb-diff">' +
              ch.differentials
                .map(function (d) {
                  return '<li>' + esc(d) + '</li>';
                })
                .join('') +
              '</ul>'
            : '') +
          '</div>';
      }

      var nextBtnHtml = '';
      if (picked !== null && state.qIdx < item.challenges.length - 1) {
        nextBtnHtml =
          '<button type="button" class="lph-btn lph-btn-primary" data-act="next">Next: ' +
          esc(item.challenges[state.qIdx + 1].label) +
          ' →</button>';
      } else if (state.answers[0] !== null || state.answers[1] !== null) {
        nextBtnHtml = '<button type="button" class="lph-btn" data-act="reset">Reset challenge</button>';
      }

      var creditParts = [
        '<strong>Source:</strong> <a href="' +
          esc(item.sourceUrl) +
          '" target="_blank" rel="noopener noreferrer">CDC Public Health Image Library (PHIL #' +
          esc(item.philId) +
          ')</a> (free public-domain source)',
        '<strong>Provider:</strong> ' + esc(item.provider),
        '<strong>Photographer:</strong> ' + esc(item.photographer)
      ];
      if (item.date) creditParts.push('<strong>Date:</strong> ' + esc(item.date));

      wrap.innerHTML =
        '<div class="lph-top">' +
        '<div class="lph-tags"><span class="lph-badge">' +
        esc(item.category) +
        '</span><span class="lph-pill">' +
        esc(item.modality) +
        '</span></div>' +
        '<div class="lph-controls">' +
        '<button type="button" class="lph-btn" data-act="pins" aria-pressed="' +
        (showP ? 'true' : 'false') +
        '">' +
        (showP ? 'Hide landmarks' : 'Show landmarks') +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="lph-grid">' +
        '<div class="lph-media-col">' +
        '<div class="lph-stage"><div class="lph-stage-inner">' +
        '<img src="' +
        esc(PHOTO_BASE + item.file) +
        '" alt="' +
        esc(item.alt) +
        '" decoding="async">' +
        pinsHtml +
        '</div></div>' +
        pinNoteHtml +
        '<div class="lph-credit">' +
        creditParts.join(' · ') +
        '</div>' +
        '</div>' +
        '<div class="lph-panel">' +
        '<div class="lph-qtabs" role="tablist" aria-label="Challenge steps">' +
        item.challenges
          .map(function (c, i) {
            return (
              '<button type="button" class="lph-btn" role="tab" data-q="' +
              i +
              '" aria-pressed="' +
              (state.qIdx === i ? 'true' : 'false') +
              '" aria-selected="' +
              (state.qIdx === i ? 'true' : 'false') +
              '">' +
              esc(c.label) +
              (state.answers[i] !== null ? (item.challenges[i].options[state.answers[i]].correct ? ' ✓' : ' ·') : '') +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '<p class="lph-stem">' +
        esc(ch.stem) +
        '</p>' +
        '<p class="lph-q">' +
        esc(ch.question) +
        '</p>' +
        '<div class="lph-opts">' +
        optsHtml +
        '</div>' +
        fbHtml +
        (nextBtnHtml ? '<div class="lph-actions">' + nextBtnHtml + '</div>' : '') +
        '</div>' +
        '</div>';

      var pinBtn = wrap.querySelector('[data-act="pins"]');
      if (pinBtn) {
        pinBtn.addEventListener('click', function () {
          if (pinsVisible()) {
            state.showPins = false;
            state.pinsHidden = true;
          } else {
            state.showPins = true;
            state.pinsHidden = false;
            if (!state.activePin && item.pins.length) state.activePin = item.pins[0].id;
          }
          draw();
        });
      }

      wrap.querySelectorAll('[data-pin]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-pin');
          state.activePin = state.activePin === id ? null : id;
          if (state.activePin) {
            var found = item.pins.filter(function (p) { return p.id === state.activePin; })[0];
            if (found) live.textContent = found.label + ': ' + found.detail;
          }
          draw();
        });
      });

      wrap.querySelectorAll('[data-q]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.qIdx = parseInt(btn.getAttribute('data-q'), 10) || 0;
          draw();
        });
      });

      wrap.querySelectorAll('[data-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.answers[state.qIdx] !== null) return;
          var idx = parseInt(btn.getAttribute('data-opt'), 10);
          state.answers[state.qIdx] = idx;
          var ok = !!ch.options[idx].correct;
          if (state.qIdx === 0 && !state.pinsHidden) {
            state.showPins = true;
            if (!state.activePin && item.pins.length) state.activePin = item.pins[0].id;
          }
          live.textContent = (ok ? 'Correct. ' : 'Review finding. ') + ch.explain;
          root.dispatchEvent(new CustomEvent('lab-answer', { bubbles: true, detail: { ok: ok } }));
          draw();
        });
      });

      var nextBtn = wrap.querySelector('[data-act="next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          state.qIdx = Math.min(item.challenges.length - 1, state.qIdx + 1);
          draw();
        });
      }

      var resetBtn = wrap.querySelector('[data-act="reset"]');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.qIdx = 0;
          state.answers = [null, null];
          state.showPins = false;
          state.pinsHidden = false;
          state.activePin = null;
          draw();
        });
      }
    }

    root.appendChild(wrap);
    root.appendChild(live);
    draw();
    root.__lpCleanup = function () {
      root.innerHTML = '';
    };
  }

  window.labPhotos = CASES.map(function (c) {
    return {
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      group: 'Visual Atlas',
      map: c.map,
      render: function (root) {
        renderCase(c, root);
      }
    };
  });
})();
