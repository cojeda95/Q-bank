/* Lab Visual — interactive medical image laboratory (classic JS IIFE) */
(function () {
  'use strict';

  var IMG_BASE = (function () {
    var cur = document.currentScript;
    if (cur && cur.src) return cur.src.replace(/[^/]+$/, '') + 'lab-images/';
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var s = scripts[i].src || '';
      if (s.indexOf('lab-visual.js') !== -1) return s.replace(/[^/]+$/, '') + 'lab-images/';
    }
    return 'lab-images/';
  })();

  var STYLE_ID = 'lab-visual-styles';
  if (!document.getElementById(STYLE_ID)) {
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '.lv-root{--lv-muted:color-mix(in srgb,var(--ink,#1e1e1e) 58%,transparent);--lv-soft:color-mix(in srgb,var(--paper,#faf9f6) 92%,var(--ink,#1e1e1e));--lv-good:#1a7f4e;--lv-bad:#b42318;font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink,#1e1e1e);background:var(--paper,#faf9f6);border:1px solid var(--line,#d8d4cb);border-radius:14px;padding:14px 16px 18px;max-width:1100px;margin:0 auto}',
      '.lv-head{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end;justify-content:space-between;margin-bottom:12px}',
      '.lv-title{margin:0;font-size:1.15rem;font-weight:700;letter-spacing:-.02em}',
      '.lv-sub{margin:2px 0 0;font-size:.82rem;color:var(--lv-muted)}',
      '.lv-modes{display:flex;flex-wrap:wrap;gap:6px}',
      '.lv-mode{padding:7px 12px;border-radius:999px;border:1px solid var(--line,#d8d4cb);background:var(--lv-soft);color:var(--ink);font:inherit;font-size:.78rem;font-weight:600;cursor:pointer}',
      '.lv-mode[aria-pressed="true"]{border-color:color-mix(in srgb,var(--accent,#3d6ee5) 55%,var(--line));background:color-mix(in srgb,var(--accent,#3d6ee5) 14%,var(--paper));box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 25%,transparent)}',
      '.lv-mode:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
      '.lv-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:0 0 12px}',
      '.lv-sel,.lv-inp{padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-size:.85rem;max-width:100%}',
      '.lv-sel{min-width:min(100%,220px)}',
      '.lv-btn{padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--lv-soft);color:var(--ink);font:inherit;font-size:.82rem;font-weight:600;cursor:pointer}',
      '.lv-btn:hover{border-color:color-mix(in srgb,var(--ink) 25%,var(--line))}',
      '.lv-btn-accent{border-color:color-mix(in srgb,var(--accent) 50%,var(--line));background:color-mix(in srgb,var(--accent) 18%,var(--paper))}',
      '.lv-body{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px;align-items:start}',
      '@media(max-width:820px){.lv-body{grid-template-columns:1fr}}',
      '.lv-stage{position:relative;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 4%,var(--paper));overflow:hidden;min-height:220px}',
      '.lv-stage img,.lv-stage svg{display:block;width:100%;height:auto;vertical-align:middle}',
      '.lv-stage-inner{position:relative;touch-action:pan-y pinch-zoom}',
      '.lv-pin{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid var(--paper);background:var(--accent,#3d6ee5);color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.25);padding:0;line-height:1}',
      '.lv-pin[aria-pressed="true"],.lv-pin.lv-on{transform:scale(1.12);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 35%,transparent)}',
      '.lv-pin:focus-visible{outline:2px solid var(--paper);outline-offset:2px}',
      '.lv-compare{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '@media(max-width:620px){.lv-compare{grid-template-columns:1fr}}',
      '.lv-cmp-cell{position:relative;border-radius:10px;border:1px solid var(--line);overflow:hidden;background:color-mix(in srgb,var(--ink) 5%,var(--paper))}',
      '.lv-cmp-lbl{position:absolute;left:8px;top:8px;padding:3px 8px;border-radius:6px;font-size:.7rem;font-weight:700;background:color-mix(in srgb,var(--paper) 88%,transparent);border:1px solid var(--line)}',
      '.lv-panel{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--lv-soft);min-height:120px}',
      '.lv-panel h3{margin:0 0 8px;font-size:.95rem}',
      '.lv-panel p{margin:0 0 8px;font-size:.86rem;color:var(--lv-muted)}',
      '.lv-panel p.lv-lead{color:var(--ink);font-size:.9rem}',
      '.lv-attr{margin-top:10px;font-size:.72rem;color:var(--lv-muted);line-height:1.4;overflow-wrap:anywhere}',
      '.lv-attr a{color:inherit}',
      '.lv-opt{display:block;width:100%;text-align:left;padding:10px 12px;margin:0 0 6px;border-radius:10px;border:1px solid var(--line);background:var(--paper);font:inherit;font-size:.86rem;cursor:pointer}',
      '.lv-opt:hover{border-color:color-mix(in srgb,var(--accent) 40%,var(--line))}',
      '.lv-opt.lv-correct{border-color:var(--lv-good);background:color-mix(in srgb,var(--lv-good) 12%,var(--paper))}',
      '.lv-opt.lv-wrong{border-color:var(--lv-bad);background:color-mix(in srgb,var(--lv-bad) 10%,var(--paper))}',
      '.lv-feedback{font-size:.86rem;font-weight:600;margin:8px 0 0}',
      '.lv-feedback.lv-ok{color:var(--lv-good)}.lv-feedback.lv-bad{color:var(--lv-bad)}',
      '.lv-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}',
      '.lv-tag{font-size:.72rem;padding:3px 8px;border-radius:6px;border:1px solid var(--line);color:var(--lv-muted)}',
      '.lv-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
      '.lv-empty{padding:40px 16px;text-align:center;color:var(--lv-muted)}',
      '@media (prefers-color-scheme:dark){.lv-root:not([data-lv-theme]){--lv-good:#3ecf8e;--lv-bad:#ff8a7a}}'
    ].join('');
    document.head.appendChild(st);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function diagram(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Schematic diagram">' + inner + '</svg>';
  }

  function ecgPaper() {
    var s = '<rect width="100" height="100" fill="#fafafa"/>';
    for (var i = 0; i <= 10; i++) {
      s += '<line x1="' + (i * 10) + '" y1="0" x2="' + (i * 10) + '" y2="100" stroke="#ece8df" stroke-width="0.35"/>';
      s += '<line x1="0" y1="' + (i * 10) + '" x2="100" y2="' + (i * 10) + '" stroke="#ece8df" stroke-width="0.35"/>';
    }
    return s;
  }

  function chestBase() {
    return '<rect width="100" height="100" fill="#14181c"/>' +
      '<text x="6" y="11" font-size="5.5" fill="#d5d8dc" font-family="sans-serif">R</text>' +
      '<ellipse cx="32" cy="46" rx="22" ry="30" fill="#2c3136"/>' +
      '<ellipse cx="70" cy="46" rx="20" ry="28" fill="#2c3136"/>' +
      '<ellipse cx="55" cy="56" rx="13" ry="15" fill="#3c4148"/>' +
      '<circle cx="78" cy="84" r="5.5" fill="#0e1114"/>';
  }

  var CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';

  function originalCredit() {
    return {
      author: 'Q-bank study lab (original teaching schematic)',
      sourceLabel: 'Original diagram created for this lab',
      sourceUrl: '',
      license: '',
      licenseUrl: ''
    };
  }

  function photoCredit(author, sourceLabel, sourceUrl, license, licenseUrl) {
    return {
      author: author,
      sourceLabel: sourceLabel,
      sourceUrl: sourceUrl,
      license: license,
      licenseUrl: licenseUrl
    };
  }

  var CREDIT = {
    cxr: photoCredit(
      'Mikael Häggström',
      'Wikimedia Commons: Normal PA chest radiograph',
      'https://commons.wikimedia.org/wiki/File:Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg',
      'CC0 1.0',
      CC0
    ),
    ptx: photoCredit(
      'Clinical Cases (clinicalcases.org)',
      'Wikimedia Commons: Pneumothorax CXR',
      'https://commons.wikimedia.org/wiki/File:Pneumothorax_CXR.jpg',
      'CC BY-SA 2.5',
      'https://creativecommons.org/licenses/by-sa/2.5/'
    ),
    blausen: photoCredit(
      'Blausen Medical Communications, Inc.',
      'Wikimedia Commons: Blausen 0463 HeartAttack',
      'https://commons.wikimedia.org/wiki/File:Blausen_0463_HeartAttack.png',
      'CC BY 3.0',
      'https://creativecommons.org/licenses/by/3.0/'
    ),
    staph: photoCredit(
      'Y. Tambe',
      'Wikimedia Commons: Staphylococcus aureus Gram stain',
      'https://commons.wikimedia.org/wiki/File:Staphylococcus_aureus_Gram.jpg',
      'CC BY-SA 3.0 (or GFDL 1.2)',
      'https://creativecommons.org/licenses/by-sa/3.0/'
    ),
    melanoma: photoCredit(
      'National Cancer Institute',
      'NCI Visuals Online image 9186',
      'https://visualsonline.cancer.gov/details.cfm?imageid=9186',
      'Public domain (U.S. government work)',
      'https://creativecommons.org/publicdomain/mark/1.0/'
    ),
    bcc: photoCredit(
      'John Hendrix, MD',
      'Wikimedia Commons: Basal cell carcinoma',
      'https://commons.wikimedia.org/wiki/File:Basal_cell_carcinoma.jpg',
      'Public domain (copyright-holder release)',
      'https://creativecommons.org/publicdomain/mark/1.0/'
    ),
    psoriasis: photoCredit(
      'Marnanel',
      'Wikimedia Commons: Psoriasis',
      'https://commons.wikimedia.org/wiki/File:Psoriasis.jpg',
      'CC BY-SA 3.0',
      'https://creativecommons.org/licenses/by-sa/3.0/'
    )
  };

  var SVG = {
    normalSmear: diagram(
      '<rect width="100" height="100" fill="#f4efe6"/>' +
      '<circle cx="31" cy="50" r="11" fill="#e7b4b4" stroke="#a85858" stroke-width="0.8"/>' +
      '<circle cx="31" cy="50" r="4" fill="#f6efe6"/>' +
      '<circle cx="62" cy="38" r="10" fill="#e7b4b4" stroke="#a85858" stroke-width="0.7"/>' +
      '<circle cx="62" cy="38" r="3.4" fill="#f6efe6"/>' +
      '<circle cx="78" cy="68" r="10" fill="#e7b4b4" stroke="#a85858" stroke-width="0.7"/>' +
      '<circle cx="78" cy="68" r="3.4" fill="#f6efe6"/>' +
      '<circle cx="18" cy="30" r="7" fill="#e4d4f4" stroke="#6b4a9e" stroke-width="0.7"/>' +
      '<circle cx="18" cy="30" r="3.6" fill="#6b4a9e"/>' +
      '<circle cx="47" cy="78" r="2.2" fill="#9a6a9a"/>' +
      '<circle cx="53" cy="74" r="1.8" fill="#9a6a9a"/>'
    ),
    sickleSmear: diagram(
      '<rect width="100" height="100" fill="#f4efe6"/>' +
      '<circle cx="16" cy="24" r="7" fill="#e7b4b4" stroke="#a85858" stroke-width="0.6"/>' +
      '<circle cx="16" cy="24" r="2.4" fill="#f6efe6"/>' +
      '<circle cx="84" cy="76" r="7" fill="#e7b4b4" stroke="#a85858" stroke-width="0.6"/>' +
      '<circle cx="84" cy="76" r="2.4" fill="#f6efe6"/>' +
      '<path d="M32,40 Q46,52 34,62" fill="none" stroke="#8d3030" stroke-width="4.2" stroke-linecap="round"/>' +
      '<circle cx="40" cy="51" r="2.2" fill="#8d3030"/>' +
      '<path d="M58,58 Q74,66 60,78" fill="none" stroke="#8d3030" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="24" cy="66" r="8" fill="#e7b4b4" stroke="#a85858" stroke-width="0.7"/>' +
      '<circle cx="24" cy="66" r="3.2" fill="#f6efe6"/>' +
      '<circle cx="24" cy="66" r="1.5" fill="#a85858"/>' +
      '<circle cx="70" cy="40" r="9" fill="#b7c3dc" stroke="#5d6e92" stroke-width="0.7"/>' +
      '<circle cx="55" cy="28" r="7" fill="#e7b4b4" stroke="#a85858" stroke-width="0.6"/>' +
      '<circle cx="57" cy="27" r="1.1" fill="#3a2a55"/>'
    ),
    malariaSmear: diagram(
      '<rect width="100" height="100" fill="#f6efe4"/>' +
      '<circle cx="32" cy="40" r="12" fill="#f0c4c4" stroke="#a06060" stroke-width="0.7"/>' +
      '<circle cx="32" cy="38" r="4" fill="none" stroke="#5c2a6e" stroke-width="1.3"/>' +
      '<circle cx="35.2" cy="36.2" r="1.15" fill="#5c2a6e"/>' +
      '<circle cx="62" cy="52" r="12" fill="#f0c4c4" stroke="#a06060" stroke-width="0.7"/>' +
      '<circle cx="57" cy="47" r="3.2" fill="none" stroke="#5c2a6e" stroke-width="1.1"/>' +
      '<circle cx="59.2" cy="45.4" r="1" fill="#5c2a6e"/>' +
      '<circle cx="67" cy="56" r="3.2" fill="none" stroke="#5c2a6e" stroke-width="1.1"/>' +
      '<circle cx="69" cy="54.4" r="1" fill="#5c2a6e"/>' +
      '<circle cx="40" cy="76" r="12" fill="#f0c4c4" stroke="#a06060" stroke-width="0.7"/>' +
      '<circle cx="47" cy="71" r="2.6" fill="none" stroke="#5c2a6e" stroke-width="1.3"/>' +
      '<circle cx="48.4" cy="69.6" r="1" fill="#5c2a6e"/>'
    ),
    bccHisto: diagram(
      '<rect width="100" height="18" fill="#f2c2b0"/>' +
      '<rect y="18" width="100" height="82" fill="#f6e3d4"/>' +
      '<circle cx="28" cy="56" r="4.2" fill="#fffdf8"/>' +
      '<circle cx="50" cy="56" r="14" fill="#6d4c9a"/>' +
      '<circle cx="40" cy="44" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="46" cy="42.5" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="50" cy="42" r="1.7" fill="#2d1b40"/>' +
      '<circle cx="55" cy="42.5" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="60" cy="45" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="36" cy="56" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="64" cy="56" r="1.5" fill="#2d1b40"/>' +
      '<circle cx="42" cy="68" r="1.4" fill="#2d1b40"/>' +
      '<circle cx="58" cy="68" r="1.4" fill="#2d1b40"/>'
    ),
    melanomaHisto: diagram(
      '<rect width="100" height="30" fill="#f3c8b4"/>' +
      '<rect y="30" width="100" height="70" fill="#f8e6d8"/>' +
      '<line x1="0" y1="30" x2="100" y2="30" stroke="#c49a84" stroke-width="0.6"/>' +
      '<circle cx="30" cy="28" r="2.2" fill="#6b3a1b"/>' +
      '<circle cx="42" cy="28" r="2.4" fill="#6b3a1b"/>' +
      '<circle cx="54" cy="28" r="2.2" fill="#6b3a1b"/>' +
      '<circle cx="48" cy="14" r="2" fill="#5a2e14"/>' +
      '<circle cx="58" cy="12" r="2.1" fill="#5a2e14"/>' +
      '<circle cx="48" cy="52" r="8" fill="#6b3a1b"/>' +
      '<circle cx="45" cy="50" r="1.2" fill="#f0d2b0"/>' +
      '<circle cx="51" cy="54" r="1.1" fill="#f0d2b0"/>'
    ),
    ironSmear: diagram(
      '<rect width="100" height="100" fill="#f4efe6"/>' +
      '<circle cx="28" cy="50" r="7" fill="#f3d2d2" stroke="#c08888" stroke-width="0.7"/>' +
      '<circle cx="28" cy="50" r="4.2" fill="#f7ecec"/>' +
      '<circle cx="50" cy="48" r="8" fill="#f6dcdc" stroke="#c09090" stroke-width="0.7"/>' +
      '<circle cx="50" cy="48" r="5" fill="#f8f0f0"/>' +
      '<ellipse cx="74" cy="70" rx="13" ry="3.2" fill="#e7b4b4" stroke="#a85858" stroke-width="0.6"/>' +
      '<circle cx="18" cy="74" r="6.5" fill="#f3d2d2" stroke="#c08888" stroke-width="0.6"/>' +
      '<circle cx="18" cy="74" r="3.8" fill="#f7ecec"/>'
    ),
    heartAnt: diagram(
      '<rect width="100" height="100" fill="#f7f1ea"/>' +
      '<text x="6" y="10" font-size="5" fill="#665" font-family="sans-serif">R</text>' +
      '<circle cx="50" cy="18" r="6" fill="#c45c4a"/>' +
      '<path d="M44,18 C44,28 48,32 52,36" fill="none" stroke="#c45c4a" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="30" cy="46" r="9" fill="#d98a86"/>' +
      '<circle cx="46" cy="60" r="16" fill="#c4564c"/>' +
      '<circle cx="68" cy="68" r="11" fill="#a33b3b"/>' +
      '<circle cx="72" cy="76" r="3.2" fill="#a33b3b"/>'
    ),
    hilum: diagram(
      '<rect width="100" height="100" fill="#f6f0e8"/>' +
      '<ellipse cx="58" cy="52" rx="34" ry="40" fill="#e4c2b2" stroke="#8a5a4a" stroke-width="0.8"/>' +
      '<circle cx="40" cy="34" r="5.5" fill="#f7f1e8" stroke="#5c4638" stroke-width="1.6"/>' +
      '<circle cx="38" cy="50" r="5" fill="#c62828"/>' +
      '<circle cx="42" cy="66" r="5" fill="#1565c0"/>' +
      '<circle cx="36" cy="62" r="3.4" fill="#1e88c7"/>'
    ),
    pyloric: diagram(
      '<rect width="100" height="100" fill="#f4efe6"/>' +
      '<ellipse cx="36" cy="54" rx="24" ry="15" fill="#e0a090" stroke="#8a5040" stroke-width="0.7"/>' +
      '<circle cx="72" cy="52" r="15" fill="#a85a48"/>' +
      '<circle cx="72" cy="52" r="4" fill="#f4e6dc"/>' +
      '<circle cx="72" cy="40" r="3" fill="#8d4336"/>'
    ),
    pnaFilm: diagram(
      chestBase() +
      '<circle cx="26" cy="70" r="11" fill="#d0d0d0"/>' +
      '<path d="M20,66 L32,74 M23,62 L29,78 M18,72 L30,68" fill="none" stroke="#1a1e22" stroke-width="0.8"/>'
    ),
    tbFilm: diagram(
      chestBase() +
      '<circle cx="22" cy="26" r="6.2" fill="#0c0e11" stroke="#f2f2f2" stroke-width="1.5"/>' +
      '<circle cx="76" cy="24" r="5.2" fill="#c8c8c8"/>' +
      '<circle cx="82" cy="30" r="3.2" fill="#b0b0b0"/>'
    ),
    fundusNormal: diagram(
      '<circle cx="50" cy="50" r="46" fill="#8d3b22"/>' +
      '<circle cx="36" cy="48" r="9" fill="#f3e6d4"/>' +
      '<circle cx="36" cy="48" r="3.2" fill="#c9b48a"/>' +
      '<path d="M36,48 C48,40 58,44 70,36" fill="none" stroke="#f0d0c0" stroke-width="1.1"/>' +
      '<path d="M36,48 C50,56 60,62 72,70" fill="none" stroke="#e8b8a8" stroke-width="0.9"/>' +
      '<circle cx="64" cy="48" r="4.5" fill="#6a2416"/>' +
      '<circle cx="64" cy="48" r="1.1" fill="#f2e2c8"/>'
    ),
    fundusDr: diagram(
      '<circle cx="50" cy="50" r="46" fill="#7a3018"/>' +
      '<circle cx="36" cy="48" r="9" fill="#f0e0cc"/>' +
      '<circle cx="36" cy="48" r="3" fill="#bba67e"/>' +
      '<circle cx="64" cy="48" r="4.2" fill="#5c1e12"/>' +
      '<circle cx="52" cy="64" r="3.2" fill="#9b0c0c"/>' +
      '<circle cx="44" cy="72" r="2.4" fill="#f3e29a"/>' +
      '<circle cx="74" cy="34" r="2.2" fill="#f2c2b8"/>' +
      '<path d="M74,34 C80,28 84,36 78,42 C86,40 88,30 82,26" fill="none" stroke="#f6d0c8" stroke-width="1.15"/>'
    ),
    ecgNormal: diagram(
      ecgPaper() +
      '<polyline fill="none" stroke="#0d7a4e" stroke-width="1.5" points="0,58 12,58 18,46 24,58 27,62 31,28 35,74 39,58 46,44 54,58 68,58 74,46 80,58 83,62 87,28 91,74 95,58 100,58"/>' +
      '<circle cx="18" cy="46" r="1.15" fill="#0d7a4e"/>' +
      '<circle cx="31" cy="28" r="1.15" fill="#0d7a4e"/>' +
      '<circle cx="46" cy="44" r="1.15" fill="#0d7a4e"/>'
    ),
    ecgAfib: diagram(
      ecgPaper() +
      '<polyline fill="none" stroke="#8b6914" stroke-width="1.2" points="0,24 6,16 12,26 18,18 24,28 30,14 36,26 44,18 50,28 58,15 64,26 72,19 80,28 88,16 96,24"/>' +
      '<circle cx="30" cy="14" r="1.15" fill="#8b6914"/>' +
      '<polyline fill="none" stroke="#c62828" stroke-width="1.5" points="4,62 8,62 12,42 16,80 20,62 32,62 36,50 40,78 44,62 70,62 78,62 84,36 88,82 92,62 100,62"/>' +
      '<circle cx="12" cy="42" r="1.15" fill="#c62828"/>'
    ),
    ecgStemi: diagram(
      ecgPaper() +
      '<polyline fill="none" stroke="#1565c0" stroke-width="1.35" points="0,58 8,58 12,48 16,58 18,62 22,30 26,74 30,58 34,58"/>' +
      '<polyline fill="none" stroke="#c62828" stroke-width="1.6" points="34,58 38,48 42,58 44,62 48,28 52,72 56,40 65,40 78,40 84,52 90,58 100,58"/>' +
      '<circle cx="65" cy="40" r="1.25" fill="#c62828"/>'
    ),
    gramNeg: diagram(
      '<rect width="100" height="100" fill="#e7eef8"/>' +
      '<rect x="8" y="16" width="84" height="68" rx="3" fill="#fff" stroke="#b7c3d4"/>' +
      '<ellipse cx="26" cy="40" rx="9" ry="2.4" fill="#e07a9a"/>' +
      '<ellipse cx="48" cy="32" rx="8" ry="2.2" fill="#e07a9a"/>' +
      '<ellipse cx="62" cy="48" rx="10" ry="2.3" fill="#e07a9a"/>' +
      '<ellipse cx="38" cy="58" rx="9" ry="2.2" fill="#e07a9a"/>' +
      '<ellipse cx="70" cy="64" rx="8" ry="2.2" fill="#e07a9a"/>'
    ),
    brainSag: diagram(
      '<rect width="100" height="100" fill="#f7f1ea"/>' +
      '<ellipse cx="50" cy="48" rx="42" ry="38" fill="#f0d2c4" stroke="#8a6058" stroke-width="0.8"/>' +
      '<path d="M28,36 Q48,22 70,34" fill="none" stroke="#f7f3ee" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="48" cy="30" r="2.4" fill="#f7f3ee"/>' +
      '<circle cx="46" cy="48" r="7" fill="#d4c0e4" stroke="#7a6094" stroke-width="0.5"/>' +
      '<circle cx="74" cy="62" r="12" fill="#e7b8a8" stroke="#8a5048" stroke-width="0.6"/>' +
      '<path d="M66,56 Q74,62 82,58 M66,64 Q74,70 82,66" fill="none" stroke="#c48878" stroke-width="0.5"/>' +
      '<ellipse cx="52" cy="72" rx="7" ry="10" fill="#d7c4b4" stroke="#8a6858" stroke-width="0.5"/>'
    ),
    brainCoronal: diagram(
      '<rect width="100" height="100" fill="#f7f1ea"/>' +
      '<ellipse cx="50" cy="48" rx="42" ry="40" fill="#f0d0c2" stroke="#8a6058" stroke-width="0.8"/>' +
      '<circle cx="34" cy="32" r="5" fill="#d5e6f5" stroke="#7aa0c4" stroke-width="0.5"/>' +
      '<circle cx="66" cy="32" r="5" fill="#d5e6f5" stroke="#7aa0c4" stroke-width="0.5"/>' +
      '<ellipse cx="50" cy="50" rx="2.2" ry="8" fill="#d5e6f5" stroke="#7aa0c4" stroke-width="0.4"/>' +
      '<circle cx="36" cy="56" r="9" fill="#d4c0e4" stroke="#7a6094" stroke-width="0.5"/>' +
      '<circle cx="64" cy="56" r="9" fill="#d4c0e4" stroke="#7a6094" stroke-width="0.5"/>' +
      '<circle cx="50" cy="80" r="8" fill="#c9b09a" stroke="#7a6048" stroke-width="0.5"/>'
    )
  };

  function specimen(id, title, media, opts) {
    opts = opts || {};
    return {
      id: id,
      title: title,
      file: media.file || null,
      svg: media.svg || null,
      credit: media.credit,
      caption: opts.caption || '',
      tags: opts.tags || [],
      pins: opts.pins || [],
      vignette: opts.vignette || null
    };
  }

  function drawn(svg) {
    return { svg: svg, credit: originalCredit() };
  }

  var LABS = {
    histology: {
      title: 'Histopathology',
      subtitle: 'Schematic microscopic patterns — landmarks, comparison, and vignettes.',
      specimens: [
        specimen('h-sickle', 'Sickle cells — peripheral smear (schematic)', drawn(SVG.sickleSmear), {
          caption: 'Schematic Wright-type field: crescents, a target cell, and a bluish polychromatophilic cell. Not a photograph.',
          tags: ['hematology', 'RBC morphology'],
          pins: [
            { id: 'a', x: 40, y: 51, label: 'Sickle erythrocyte', detail: 'Deoxygenated HbS polymerizes into a rigid crescent that obstructs microvessels.' },
            { id: 'b', x: 24, y: 66, label: 'Target cell', detail: 'A bullseye red cell may accompany chronic hemolysis or a thalassemia trait.' },
            { id: 'c', x: 70, y: 40, label: 'Polychromatophilic cell', detail: 'A larger bluish-gray cell is the smear counterpart of a reticulocyte.' }
          ],
          vignette: {
            stem: 'A 19-year-old athlete with known HbSS develops chest pain and an oxygen saturation of 88 percent after a game in cold weather.',
            question: 'Which smear finding supports acute sickling rather than iron deficiency?',
            options: [
              { text: 'Microcytic hypochromic cells with pencil cells', correct: false },
              { text: 'Sickled erythrocytes, with Howell-Jolly bodies possible', correct: true },
              { text: 'Spherocytes and no central pallor', correct: false },
              { text: 'Basophilic stippling as the only change', correct: false }
            ],
            explain: 'Hypoxia and cold precipitate sickling in HbSS. Pencil cells point to iron deficiency; spherocytes point to hereditary spherocytosis or immune hemolysis.'
          }
        }),
        specimen('h-malaria', 'Malaria — ring forms (schematic)', drawn(SVG.malariaSmear), {
          caption: 'Schematic thin smear: a single ring, two rings in one red cell, and a form applied to the red-cell edge. Not an electron micrograph.',
          pins: [
            { id: 'a', x: 32, y: 38, label: 'Ring trophozoite', detail: 'A delicate ring with a chromatin dot. Several rings in one red cell favor P. falciparum.' },
            { id: 'b', x: 62, y: 52, label: 'Infected erythrocyte', detail: 'In falciparum the red cell stays about normal size, unlike the enlarged cells of P. vivax.' },
            { id: 'c', x: 47, y: 71, label: 'Applique form', detail: 'A ring flattened against the inner red-cell membrane is a classic falciparum finding.' }
          ],
          vignette: {
            stem: 'A traveler returns from West Africa with fever, jaundice, and a falling red-cell count. The smear diagram is shown.',
            question: 'What is the most likely diagnosis?',
            options: [
              { text: 'Babesiosis', correct: false },
              { text: 'Falciparum malaria', correct: true },
              { text: 'Chronic lymphocytic leukemia', correct: false },
              { text: 'Lead poisoning', correct: false }
            ],
            explain: 'Intraerythrocytic rings, more than one ring per cell, and an applique form point to falciparum malaria. Babesia forms a Maltese cross and has no rings of this type.'
          }
        }),
        specimen('h-bcc', 'Basal cell carcinoma — histology (schematic)', drawn(SVG.bccHisto), {
          caption: 'Schematic skin section: a basaloid nest, peripheral palisade nuclei, and a stromal retraction cleft. Not a clinical photograph.',
          pins: [
            { id: 'a', x: 50, y: 56, label: 'Tumor nest', detail: 'Basaloid cells in a dermal nest. BCC is locally invasive and rarely metastasizes.' },
            { id: 'b', x: 50, y: 42, label: 'Peripheral palisade', detail: 'Nuclei line up along the nest border.' },
            { id: 'c', x: 28, y: 56, label: 'Retraction cleft', detail: 'A pale gap between the nest and the stroma is a processing artifact that supports BCC.' }
          ]
        }),
        specimen('h-melanoma', 'Melanoma — histology (schematic)', drawn(SVG.melanomaHisto), {
          caption: 'Schematic section: basal atypical melanocytes, cells scattered up through the epidermis, and a dermal nest. Not a clinical photograph.',
          pins: [
            { id: 'a', x: 42, y: 28, label: 'Atypical melanocytes', detail: 'Enlarged pigmented cells along the basal epidermis.' },
            { id: 'b', x: 58, y: 12, label: 'Pagetoid spread', detail: 'Single atypical cells above the basal layer, within the epidermis.' },
            { id: 'c', x: 48, y: 52, label: 'Dermal invasion', detail: 'A nest below the basement membrane. Breslow thickness is measured from the granular layer to the deepest tumor cell.' }
          ]
        })
      ],
      compares: [
        ['h-bcc', 'h-melanoma', 'BCC nest versus melanoma', 'BCC: basaloid nest, palisade, retraction cleft. Melanoma: basal atypia, upward epidermal scatter, and dermal invasion.'],
        ['h-sickle', 'h-malaria', 'Sickle cells versus malaria rings', 'Crescents are the red cells themselves. Rings are parasites inside red cells.']
      ]
    },
    smear: {
      title: 'Peripheral Blood Smears',
      subtitle: 'Schematic fields for red-cell size, shape, and inclusions.',
      specimens: [
        specimen('s-normal', 'Normal peripheral smear (schematic)', drawn(SVG.normalSmear), {
          caption: 'Normochromic red cells, one lymphocyte, and small platelet dots.',
          pins: [
            { id: 'a', x: 31, y: 50, label: 'Normochromic red cell', detail: 'A round red cell whose central pallor is about one third of the diameter.' },
            { id: 'b', x: 18, y: 30, label: 'Lymphocyte', detail: 'A round nucleus with a thin rim of cytoplasm.' },
            { id: 'c', x: 47, y: 78, label: 'Platelet', detail: 'A small purple fragment between the red cells.' }
          ]
        }),
        specimen('s-sickle', 'Sickle cell smear (schematic)', drawn(SVG.sickleSmear), {
          caption: 'Schematic field with crescent cells. Not a vessel diagram.',
          pins: [
            { id: 'a', x: 40, y: 51, label: 'Sickle cell', detail: 'A crescent-shaped red cell that deforms poorly.' },
            { id: 'b', x: 70, y: 40, label: 'Polychromatophilic cell', detail: 'Bluish larger red cell from a hemolytic reticulocyte response.' }
          ]
        }),
        specimen('s-malaria', 'Malaria rings (schematic)', drawn(SVG.malariaSmear), {
          caption: 'Schematic Wright-type smear of ring forms. Not an electron micrograph.',
          pins: [
            { id: 'a', x: 32, y: 38, label: 'Ring form', detail: 'Early intraerythrocytic trophozoite: a ring plus a chromatin dot.' }
          ]
        }),
        specimen('s-iron', 'Iron deficiency smear (schematic)', drawn(SVG.ironSmear), {
          caption: 'Small red cells, expanded central pallor, and one pencil cell.',
          pins: [
            { id: 'a', x: 28, y: 50, label: 'Microcyte', detail: 'A red cell smaller than the neighboring cells. The MCV is low.' },
            { id: 'b', x: 50, y: 48, label: 'Hypochromia', detail: 'Central pallor wider than one third of the cell diameter.' },
            { id: 'c', x: 74, y: 70, label: 'Pencil cell', detail: 'An elongated elliptocyte common in iron deficiency.' }
          ],
          vignette: {
            stem: 'A 28-year-old with heavy menses is fatigued. Hemoglobin is 9.2 g/dL, MCV is 68 fL, and ferritin is low.',
            question: 'Which smear pattern fits this blood count?',
            options: [
              { text: 'Schistocytes and helmet cells', correct: false },
              { text: 'Microcytic hypochromic red cells with pencil cells', correct: true },
              { text: 'Macro-ovalocytes and hypersegmented neutrophils', correct: false },
              { text: 'Spherocytes without central pallor', correct: false }
            ],
            explain: 'Iron deficiency produces small, pale red cells. Pencil cells are elongated forms. Macro-ovalocytes suggest B12 or folate deficiency.'
          }
        })
      ],
      compares: [
        ['s-normal', 's-sickle', 'Normal field versus sickle cells', 'Round red cells with modest pallor, versus rigid crescents.'],
        ['s-normal', 's-iron', 'Normal field versus iron deficiency', 'Normal pallor versus small cells, wide pallor, and a pencil cell.'],
        ['s-normal', 's-malaria', 'Normal field versus malaria rings', 'Empty red cells versus rings inside red cells.']
      ]
    },
    radiology: {
      title: 'Clinical Radiology',
      subtitle: 'A patient chest film, a second patient film, and two orientation-marked schematics.',
      specimens: [
        specimen('r-normal', 'Normal PA chest radiograph', { file: 'Normal_posteroanterior_(PA)_chest_radiograph_(X-ray).jpg', credit: CREDIT.cxr }, {
          caption: 'PA film of a young adult. Dx (patient right) is on the viewer left; Sin (patient left) is on the viewer right. The gastric bubble is under the left hemidiaphragm.',
          pins: [
            { id: 'a', x: 15, y: 85, label: 'Right costophrenic angle', detail: 'The lateral corner of the patient right base, on the viewer left. It should be sharp.' },
            { id: 'b', x: 56, y: 60, label: 'Cardiac silhouette', detail: 'The heart sits slightly to the patient left of midline, which is just right of center on a PA film. It is normally under half the thoracic width.' },
            { id: 'c', x: 26, y: 80, label: 'Right hemidiaphragm', detail: 'The patient right dome, on the viewer left. It is usually higher than the left because of the liver.' }
          ]
        }),
        specimen('r-ptx', 'Left pneumothorax', { file: 'Pneumothorax_CXR.jpg', credit: CREDIT.ptx }, {
          caption: 'Patient left is on the viewer right. The lucent zone without lung markings is on that side, lateral to the collapsed lung.',
          pins: [
            { id: 'a', x: 52, y: 33, label: 'Visceral pleural line', detail: 'The edge of the collapsed left lung, where the white lung meets the peripheral lucency on the viewer right.' },
            { id: 'b', x: 65, y: 36, label: 'Absent lung markings', detail: 'Dark space lateral to the pleural line, on the patient left, with no vessels reaching the chest wall.' }
          ],
          vignette: {
            stem: 'Sudden dyspnea and hypotension, with absent breath sounds on one side. The PA film is shown. On a standard PA display the patient left is on the viewer right.',
            question: 'Which interpretation matches the film?',
            options: [
              { text: 'Left-sided pneumothorax', correct: true },
              { text: 'Right-sided pneumothorax', correct: false },
              { text: 'Right lower-lobe consolidation', correct: false },
              { text: 'Normal inspiratory film', correct: false }
            ],
            explain: 'The zone without lung markings is on the viewer right, which is the patient left. The viewer-left base is denser over the liver. This file also shows mediastinal shift away from the lucent side.'
          }
        }),
        specimen('r-pna', 'Lobar air-space opacity (schematic)', drawn(SVG.pnaFilm), {
          caption: 'Schematic PA film, not a patient radiograph. R marks the patient right. A white opacity with dark air bronchograms sits in the right lower zone.',
          pins: [
            { id: 'a', x: 26, y: 70, label: 'Air-space opacity', detail: 'Homogeneous density in the patient right lower zone, on the viewer left, with air bronchograms inside it.' }
          ],
          vignette: {
            stem: 'Fever, cough, and bronchial breath sounds. The diagram is a PA schematic: the letter R marks the patient right, on the viewer left.',
            question: 'Which pattern is drawn?',
            options: [
              { text: 'Air-space opacity in the right lower zone', correct: true },
              { text: 'Cavity in the left apex', correct: false },
              { text: 'Pleural line with absent markings along the left chest wall', correct: false },
              { text: 'Clear lungs and a normal silhouette', correct: false }
            ],
            explain: 'The white density with air bronchograms is above the right hemidiaphragm, on the same side as the R marker.'
          }
        }),
        specimen('r-tb', 'Upper-lobe cavitation (schematic)', drawn(SVG.tbFilm), {
          caption: 'Schematic PA film, not a patient radiograph. A thick-walled lucency is in the right apex (viewer left). A patchy density is in the left apex.',
          pins: [
            { id: 'a', x: 22, y: 26, label: 'Apical cavity', detail: 'A dark hole with a bright wall in the patient right apex, the usual site of reactivation tuberculosis.' },
            { id: 'b', x: 76, y: 24, label: 'Apical infiltrate', detail: 'Patchy density in the opposite apex, without a cavity on this diagram.' }
          ]
        })
      ],
      compares: [
        ['r-normal', 'r-ptx', 'Normal film versus left pneumothorax', 'The abnormal lucency is on the viewer right (patient left), beyond a pleural line. The normal film has markings to the chest wall on both sides.'],
        ['r-normal', 'r-pna', 'Normal film versus lobar opacity', 'The patient film is clear. The schematic places an air-space opacity in the right lower zone.'],
        ['r-normal', 'r-tb', 'Normal film versus apical cavitation', 'The schematic shows a right apical cavity and a left apical patch. The patient film has clear apices.']
      ]
    },
    skin: {
      title: 'Dermatology',
      subtitle: 'Clinical photographs. Histologic patterns are in the histopathology lab.',
      specimens: [
        specimen('k-mel', 'Melanoma — clinical photograph', { file: 'Melanoma.jpg', credit: CREDIT.melanoma }, {
          caption: 'Clinical photograph of a pigmented skin lesion, not a histologic section.',
          pins: [
            { id: 'a', x: 26, y: 46, label: 'Irregular pigmented lesion', detail: 'ABCDE: asymmetry, border irregularity, color variation, diameter, and evolution. Breslow thickness is a histologic measurement, not visible here.' }
          ],
          vignette: {
            stem: 'A changing dark lesion on the back is biopsied. Histology shows atypical melanocytes scattered upward through the epidermis. The clinical photo is shown.',
            question: 'Which histologic measurement is the main prognostic factor for localized disease?',
            options: [
              { text: 'Horizontal diameter alone', correct: false },
              { text: 'Breslow thickness', correct: true },
              { text: 'Patient age', correct: false },
              { text: 'A sun-exposed site by itself', correct: false }
            ],
            explain: 'Breslow thickness, in millimeters, is the main T-stage determinant for localized melanoma. It is measured on the slide, not on the clinical photo.'
          }
        }),
        specimen('k-bcc', 'Basal cell carcinoma — clinical photograph', { file: 'Basal_cell_carcinoma.jpg', credit: CREDIT.bcc }, {
          caption: 'Clinical photograph of a pearly pink papule. Palisading nests are a histologic finding and are not visible on this photo.',
          pins: [
            { id: 'a', x: 38, y: 40, label: 'Pearly papule', detail: 'A translucent pink nodule with a rolled border. Telangiectasias are often present clinically.' }
          ]
        }),
        specimen('k-psor', 'Psoriasis — clinical photograph', { file: 'Psoriasis.jpg', credit: CREDIT.psoriasis }, {
          caption: 'Clinical photograph of an erythematous scaly plaque. Munro microabscesses are histologic and are not visible here.',
          pins: [
            { id: 'a', x: 50, y: 52, label: 'Scaly erythematous plaque', detail: 'Well-demarcated plaque with silvery scale, classically on extensor skin.' }
          ]
        })
      ],
      compares: [
        ['k-bcc', 'k-mel', 'Clinical BCC versus clinical melanoma', 'BCC: pearly papule and rolled border, locally invasive. Melanoma: irregular pigment and border, with metastatic potential.']
      ]
    },
    eye: {
      title: 'Ophthalmology',
      subtitle: 'Fundus schematics. The macula is temporal to the disc and at the same height.',
      specimens: [
        specimen('e-norm', 'Normal fundus (schematic)', drawn(SVG.fundusNormal), {
          caption: 'Disc and macula lie on one horizontal line. The macula is temporal to the disc. This diagram does not specify which eye.',
          pins: [
            { id: 'a', x: 36, y: 48, label: 'Optic disc', detail: 'A round disc with a smaller central cup. A healthy cup-to-disc ratio is about 0.3.' },
            { id: 'b', x: 64, y: 48, label: 'Macula', detail: 'The darker spot temporal to the disc, level with the disc, not below it.' }
          ]
        }),
        specimen('e-dr', 'Diabetic fundus (schematic)', drawn(SVG.fundusDr), {
          caption: 'Schematic with a red blot hemorrhage, a yellow exudate, and a fine vessel frond away from the disc.',
          pins: [
            { id: 'a', x: 52, y: 64, label: 'Blot hemorrhage', detail: 'A red round hemorrhage. Dot-blot hemorrhages and microaneurysms mark nonproliferative disease.' },
            { id: 'b', x: 74, y: 34, label: 'Neovascular frond', detail: 'A tuft of fine new vessels. Neovascularization defines proliferative diabetic retinopathy.' }
          ],
          vignette: {
            stem: 'Type 1 diabetes for 22 years, now with new floaters. The fundus diagram is shown.',
            question: 'Which stage and treatment fit the diagram?',
            options: [
              { text: 'Mild nonproliferative disease and annual screening only', correct: false },
              { text: 'Proliferative diabetic retinopathy: panretinal photocoagulation or anti-VEGF', correct: true },
              { text: 'Cataract alone, with no retinal treatment', correct: false },
              { text: 'Acute angle-closure glaucoma', correct: false }
            ],
            explain: 'The fine vessel frond is neovascularization, which defines proliferative diabetic retinopathy. Laser or anti-VEGF therapy is used to reduce the risk of severe vision loss.'
          }
        })
      ],
      compares: [
        ['e-norm', 'e-dr', 'Normal fundus versus diabetic changes', 'The normal diagram has a disc and a temporal macula. The diabetic diagram adds hemorrhage, exudate, and a neovascular frond.']
      ]
    },
    ecg: {
      title: 'Electrocardiography',
      subtitle: 'Schematic tracings. Pins sit on the named wave, not on the baseline between beats.',
      specimens: [
        specimen('c-nsr', 'Normal sinus rhythm (schematic)', drawn(SVG.ecgNormal), {
          pins: [
            { id: 'a', x: 18, y: 46, label: 'P wave', detail: 'The small bump of atrial depolarization before each QRS.' },
            { id: 'b', x: 31, y: 28, label: 'QRS complex', detail: 'The tall narrow spike of ventricular depolarization.' },
            { id: 'c', x: 46, y: 44, label: 'T wave', detail: 'The broader bump of ventricular repolarization after the QRS.' }
          ]
        }),
        specimen('c-af', 'Atrial fibrillation (schematic)', drawn(SVG.ecgAfib), {
          pins: [
            { id: 'a', x: 30, y: 14, label: 'Fibrillatory baseline', detail: 'An undulating line with no discrete P wave.' },
            { id: 'b', x: 12, y: 42, label: 'Irregular QRS', detail: 'Ventricular spikes separated by unequal intervals.' }
          ],
          vignette: {
            stem: 'An older adult has palpitations. The pulse is irregularly irregular, and the tracing has no distinct P waves.',
            question: 'Which rate-control choice fits a stable patient without pre-excitation?',
            options: [
              { text: 'Adenosine', correct: false },
              { text: 'A beta-blocker or a nondihydropyridine calcium-channel blocker', correct: true },
              { text: 'Immediate cardioversion with no anticoagulation assessment', correct: false },
              { text: 'Atropine', correct: false }
            ],
            explain: 'Rate control of atrial fibrillation uses a beta-blocker or diltiazem or verapamil when the patient is stable and not pre-excited. Adenosine is for AV-nodal reentry.'
          }
        }),
        specimen('c-stemi', 'Anterior ST elevation (schematic)', drawn(SVG.ecgStemi), {
          pins: [
            { id: 'a', x: 65, y: 40, label: 'Elevated ST segment', detail: 'After the QRS, the tracing stays above the baseline instead of returning to it. Contiguous anterior leads suggest LAD occlusion.' }
          ]
        })
      ],
      compares: [
        ['c-nsr', 'c-af', 'Sinus rhythm versus atrial fibrillation', 'Sinus rhythm has a P wave before each QRS and a steady interval. Fibrillation has a wavy baseline and unequal QRS spacing.'],
        ['c-nsr', 'c-stemi', 'Isoelectric ST versus ST elevation', 'The red segment stays above the baseline after the QRS. The sinus tracing returns to the baseline.']
      ]
    },
    micro: {
      title: 'Microbiology',
      subtitle: 'A Gram stain of clusters, a schematic of gram-negative rods, and a malaria-ring schematic.',
      specimens: [
        specimen('m-staph', 'Gram-positive cocci in clusters', { file: 'Staphylococcus_aureus_Gram.jpg', credit: CREDIT.staph }, {
          caption: 'Gram stain showing purple cocci in clusters. Species is not printed on the slide.',
          pins: [
            { id: 'a', x: 65, y: 36, label: 'Gram-positive cocci in clusters', detail: 'Purple cocci in clumps fit Staphylococcus. Coagulase separates S. aureus from coagulase-negative species.' }
          ],
          vignette: {
            stem: 'An adult who injects drugs has fever and a new regurgitant murmur. The blood-culture Gram stain is shown.',
            question: 'Which organism fits the stain and the setting?',
            options: [
              { text: 'Streptococcus pyogenes', correct: false },
              { text: 'Staphylococcus aureus', correct: true },
              { text: 'Escherichia coli', correct: false },
              { text: 'Neisseria meningitidis', correct: false }
            ],
            explain: 'The field shows purple cocci in clusters. In injection-drug use with bacteremia, S. aureus is the usual pathogen. Streptococci form chains, E. coli is a gram-negative rod, and Neisseria is a gram-negative diplococcus.'
          }
        }),
        specimen('m-gneg', 'Gram-negative rods (schematic)', drawn(SVG.gramNeg), {
          caption: 'Schematic pink bacilli. Not a photograph.',
          pins: [
            { id: 'a', x: 26, y: 40, label: 'Gram-negative bacillus', detail: 'A pink rod. Gram-negative organisms lose the crystal violet and take the counterstain.' }
          ]
        }),
        specimen('m-malaria', 'Blood parasite rings (schematic)', drawn(SVG.malariaSmear), {
          caption: 'Schematic thin smear of ring forms, for comparison with the bacterial stains.',
          pins: [
            { id: 'a', x: 32, y: 38, label: 'Intraerythrocytic ring', detail: 'A parasite inside a red cell. Travel with fever calls for thick and thin smears.' }
          ]
        })
      ],
      compares: [
        ['m-staph', 'm-gneg', 'Clusters versus rods', 'Purple cocci in clumps versus pink bacilli. That split guides the first antibiotic choice.']
      ]
    },
    anatomy: {
      title: 'Gross Anatomy',
      subtitle: 'Unlabeled schematics of the anterior heart and the right hilum, plus a licensed infarct illustration.',
      specimens: [
        specimen('a-heart', 'Heart — anterior surface (schematic)', drawn(SVG.heartAnt), {
          caption: 'Anterior view. R marks the patient right, on the viewer left. The large central chamber is the sternocostal surface. No chamber names are printed on the drawing.',
          pins: [
            { id: 'a', x: 46, y: 60, label: 'Right ventricle', detail: 'Forms most of the anterior (sternocostal) surface.' },
            { id: 'b', x: 68, y: 68, label: 'Left ventricle', detail: 'Forms the left border and the apex, on the viewer right.' },
            { id: 'c', x: 50, y: 18, label: 'Aorta', detail: 'The great vessel leaving the top of the heart.' }
          ],
          vignette: {
            stem: 'A stab wound at the left sternal border, in the fourth intercostal space, enters the heart.',
            question: 'Which chamber forms most of the anterior surface and is most exposed?',
            options: [
              { text: 'Right ventricle', correct: true },
              { text: 'Left atrium', correct: false },
              { text: 'Left ventricle', correct: false },
              { text: 'Pulmonary trunk only', correct: false }
            ],
            explain: 'The right ventricle forms most of the sternocostal surface. The left ventricle forms the apex and the left border. The left atrium is posterior.'
          }
        }),
        specimen('a-hilum', 'Right lung hilum (schematic)', drawn(SVG.hilum), {
          caption: 'Mediastinal surface of the right lung. From above: eparterial bronchus, pulmonary artery, then veins. This is not an anterior view of the whole thorax.',
          pins: [
            { id: 'a', x: 40, y: 34, label: 'RUL bronchus', detail: 'The right upper-lobe bronchus is eparterial: it sits above the pulmonary artery.' },
            { id: 'b', x: 38, y: 50, label: 'Pulmonary artery', detail: 'On the right, the artery is anterior to the main bronchus and below the upper-lobe bronchus.' },
            { id: 'c', x: 42, y: 66, label: 'Pulmonary vein', detail: 'The veins are the most inferior hilar structures.' }
          ]
        }),
        specimen('a-mi', 'Myocardial infarction — illustration', { file: 'Blausen_0463_HeartAttack.jpg', credit: CREDIT.blausen }, {
          caption: 'Licensed illustration. The magnified inset shows coronary occlusion and injured muscle. The pin is on that injured muscle, not on the yellow caption.',
          pins: [
            { id: 'a', x: 66, y: 22, label: 'Injured myocardium', detail: 'The inset shows muscle damage downstream of a coronary occlusion. Anterior infarcts are often in the LAD territory.' }
          ]
        })
      ],
      compares: [
        ['a-heart', 'a-mi', 'Anterior heart versus infarct illustration', 'The schematic shows chamber positions without names printed on the drawing. The Blausen figure shows coronary occlusion and muscle damage.']
      ]
    },
    gross: {
      title: 'Gross Pathology',
      subtitle: 'An infarct illustration, a gastric-outlet schematic, and a clinical skin photograph.',
      specimens: [
        specimen('g-mi', 'Myocardial infarction (illustration)', { file: 'Blausen_0463_HeartAttack.jpg', credit: CREDIT.blausen }, {
          pins: [
            { id: 'a', x: 66, y: 22, label: 'Infarct in the inset', detail: 'The callout shows muscle injury beyond a blocked coronary artery. Complications include arrhythmia, rupture, and shock.' }
          ]
        }),
        specimen('g-pyloric', 'Gastric outlet — thick pyloric muscle (schematic)', drawn(SVG.pyloric), {
          caption: 'Schematic gross specimen. The pin is in the thick muscle ring, not in the central lumen. The diagnosis is not printed on the drawing.',
          pins: [
            { id: 'a', x: 72, y: 40, label: 'Thick pyloric muscle', detail: 'A hypertrophied pyloric ring. Infants 3 to 12 weeks old can present with projectile nonbilious vomiting and a palpable olive.' }
          ],
          vignette: {
            stem: 'A 6-week-old infant has projectile nonbilious vomiting after feeds and a hypochloremic metabolic alkalosis. The gross diagram is shown.',
            question: 'What is the diagnosis?',
            options: [
              { text: 'Hypertrophic pyloric stenosis', correct: true },
              { text: 'Midgut volvulus', correct: false },
              { text: 'Necrotizing enterocolitis', correct: false },
              { text: 'Hirschsprung disease', correct: false }
            ],
            explain: 'Nonbilious projectile vomiting with hypochloremic metabolic alkalosis is the classic picture of hypertrophic pyloric stenosis. Volvulus is typically bilious.'
          }
        }),
        specimen('g-mel', 'Melanoma — clinical photograph', { file: 'Melanoma.jpg', credit: CREDIT.melanoma }, {
          caption: 'Clinical photograph, not a histologic section.',
          pins: [
            { id: 'a', x: 26, y: 46, label: 'Pigmented skin lesion', detail: 'An irregular dark lesion. Depth and ulceration are staged from the excision, not from this photo.' }
          ]
        })
      ],
      compares: [
        ['g-mi', 'g-pyloric', 'Infarct illustration versus gastric-outlet schematic', 'One shows coronary occlusion with muscle injury. The other shows a thick pyloric muscle ring around a narrow lumen.']
      ]
    },
    brain: {
      title: 'Neuroanatomy',
      subtitle: 'Unlabeled sagittal and coronal schematics. Deep gray and CSF spaces are separate shapes.',
      specimens: [
        specimen('b-sag', 'Median sagittal brain (schematic)', drawn(SVG.brainSag), {
          caption: 'Schematic median section. Frontal is to the left of the drawing and the cerebellum is posterior, on the right.',
          pins: [
            { id: 'a', x: 48, y: 30, label: 'Corpus callosum', detail: 'The arched commissure above the thalamus.' },
            { id: 'b', x: 46, y: 48, label: 'Thalamus', detail: 'Deep gray matter below the corpus callosum and above the brainstem.' },
            { id: 'c', x: 74, y: 62, label: 'Cerebellum', detail: 'Posterior fossa structure with folia, behind the brainstem on this view.' }
          ]
        }),
        specimen('b-coronal', 'Coronal section — deep gray (schematic)', drawn(SVG.brainCoronal), {
          caption: 'Coronal schematic. Paired thalami flank a narrow third ventricle. Lateral ventricles are the CSF spaces above them.',
          pins: [
            { id: 'a', x: 36, y: 56, label: 'Thalamus', detail: 'Paired deep gray beside the third ventricle. It relays sensory pathways to the cortex.' },
            { id: 'b', x: 64, y: 56, label: 'Opposite thalamus', detail: 'The matching nucleus on the other side of the midline ventricle.' },
            { id: 'c', x: 50, y: 80, label: 'Midbrain', detail: 'The brainstem at the bottom of this coronal cut.' }
          ],
          vignette: {
            stem: 'Sudden loss of pain and temperature sensation on the opposite side of the body, with strength largely preserved.',
            question: 'Which structure on the diagram is the sensory relay to the cortex?',
            options: [
              { text: 'Thalamus', correct: true },
              { text: 'Lateral ventricle', correct: false },
              { text: 'Cerebral cortex only', correct: false },
              { text: 'Midbrain tectum', correct: false }
            ],
            explain: 'The thalamus is the paired deep gray nucleus beside the third ventricle and is the main sensory relay to the cortex. The lateral ventricle is a CSF space, not gray matter.'
          }
        }),
        specimen('b-vent', 'Coronal section — ventricles (schematic)', drawn(SVG.brainCoronal), {
          caption: 'Same coronal plane, with pins on CSF spaces rather than on the thalami.',
          pins: [
            { id: 'a', x: 34, y: 32, label: 'Lateral ventricle', detail: 'The CSF space in the cerebral hemisphere, above the thalamus on this cut.' },
            { id: 'b', x: 50, y: 50, label: 'Third ventricle', detail: 'The midline slit between the thalami. It drains through the cerebral aqueduct.' }
          ]
        })
      ],
      compares: [
        ['b-sag', 'b-coronal', 'Sagittal section versus coronal section', 'The sagittal diagram shows corpus callosum, thalamus, and cerebellum in the midline plane. The coronal diagram shows paired thalami, both lateral ventricles, and the third ventricle.']
      ]
    }
  };

  function findSpec(lab, specId) {
    for (var i = 0; i < lab.specimens.length; i++) {
      if (lab.specimens[i].id === specId) return lab.specimens[i];
    }
    return null;
  }

  function creditHtml(spec) {
    var c = spec && spec.credit;
    if (!c) return '';
    var html = '<p class="lv-attr">Author: ' + esc(c.author) + '. Source: ';
    if (c.sourceUrl && c.sourceUrl.indexOf('https://') === 0) {
      html += '<a href="' + esc(c.sourceUrl) + '" rel="noopener noreferrer">' + esc(c.sourceLabel) + '</a>. ';
    } else {
      html += esc(c.sourceLabel) + '. ';
    }
    if (!c.license) return html + '</p>';
    html += 'License: ';
    if (c.licenseUrl && c.licenseUrl.indexOf('https://') === 0) {
      html += '<a href="' + esc(c.licenseUrl) + '" rel="noopener noreferrer">' + esc(c.license) + '</a>.';
    } else {
      html += esc(c.license) + '.';
    }
    return html + '</p>';
  }

  function mountMedia(host, spec, altText) {
    host.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'lv-stage-inner';
    if (spec.file) {
      var img = document.createElement('img');
      img.src = IMG_BASE + spec.file;
      img.alt = altText || spec.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      wrap.appendChild(img);
    } else if (spec.svg) {
      wrap.innerHTML = spec.svg;
    } else {
      wrap.innerHTML = '<div class="lv-empty">No media for this specimen.</div>';
    }
    host.appendChild(wrap);
    return wrap;
  }

  function labelsHidden(mode, state) {
    return (mode === 'identify' && !state.revealIds) || (mode === 'vignette' && !state.vignetteAnswered);
  }

  function renderPins(wrap, spec, mode, state, onPin) {
    var existing = wrap.querySelectorAll('.lv-pin');
    for (var i = 0; i < existing.length; i++) existing[i].remove();
    var hideLabels = labelsHidden(mode, state);
    spec.pins.forEach(function (pin, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lv-pin';
      btn.style.left = pin.x + '%';
      btn.style.top = pin.y + '%';
      btn.setAttribute('aria-label', hideLabels ? ('Marker ' + (idx + 1)) : pin.label);
      btn.textContent = String(idx + 1);
      btn.setAttribute('aria-pressed', state.activePin === pin.id ? 'true' : 'false');
      if (state.activePin === pin.id) btn.classList.add('lv-on');
      btn.addEventListener('click', function () {
        onPin(pin, idx);
      });
      wrap.appendChild(btn);
    });
  }

  function labVisual(root, id) {
    if (!root) return;
    var lab = LABS[id];
    root.innerHTML = '';
    root.classList.add('lv-root');
    root.setAttribute('data-lv-id', id);

    if (!lab) {
      root.innerHTML = '<div class="lv-empty">Unknown lab id: ' + esc(id) + '</div>';
      return;
    }

    var state = {
      mode: 'explore',
      specIdx: 0,
      compareIdx: 0,
      activePin: null,
      revealIds: false,
      vignetteAnswered: false,
      identifyStep: 0,
      identifyScore: 0,
      identifyDone: false
    };

    var live = document.createElement('div');
    live.className = 'lv-sr';
    live.setAttribute('aria-live', 'polite');

    var head = document.createElement('header');
    head.className = 'lv-head';
    head.innerHTML =
      '<div><h2 class="lv-title">' + esc(lab.title) + '</h2><p class="lv-sub">' + esc(lab.subtitle) + '</p></div>';

    var modes = document.createElement('div');
    modes.className = 'lv-modes';
    modes.setAttribute('role', 'group');
    modes.setAttribute('aria-label', 'Study mode');
    var modeDefs = [
      ['explore', 'Explore'],
      ['identify', 'Identify'],
      ['compare', 'Compare'],
      ['vignette', 'Vignette']
    ];
    modeDefs.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lv-mode';
      b.textContent = m[1];
      b.setAttribute('data-mode', m[0]);
      b.setAttribute('aria-pressed', m[0] === 'explore' ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.mode = m[0];
        state.activePin = null;
        state.vignetteAnswered = false;
        state.identifyStep = 0;
        state.identifyScore = 0;
        state.identifyDone = false;
        state.revealIds = false;
        modes.querySelectorAll('.lv-mode').forEach(function (el) {
          el.setAttribute('aria-pressed', el.getAttribute('data-mode') === state.mode ? 'true' : 'false');
        });
        render();
      });
      modes.appendChild(b);
    });
    head.appendChild(modes);

    var bar = document.createElement('div');
    bar.className = 'lv-bar';

    var specSel = document.createElement('select');
    specSel.className = 'lv-sel';
    specSel.setAttribute('aria-label', 'Specimen');
    specSel.addEventListener('change', function () {
      state.specIdx = parseInt(specSel.value, 10) || 0;
      state.activePin = null;
      state.vignetteAnswered = false;
      state.identifyStep = 0;
      state.identifyScore = 0;
      state.identifyDone = false;
      state.revealIds = false;
      render();
    });

    var cmpSel = document.createElement('select');
    cmpSel.className = 'lv-sel';
    cmpSel.setAttribute('aria-label', 'Comparison pair');
    cmpSel.hidden = true;

    var btnReveal = document.createElement('button');
    btnReveal.type = 'button';
    btnReveal.className = 'lv-btn';
    btnReveal.textContent = 'Reveal labels';
    btnReveal.hidden = true;
    btnReveal.addEventListener('click', function () {
      state.revealIds = true;
      render();
    });

    bar.appendChild(specSel);
    bar.appendChild(cmpSel);
    bar.appendChild(btnReveal);

    var body = document.createElement('div');
    body.className = 'lv-body';

    var stage = document.createElement('div');
    stage.className = 'lv-stage';

    var panel = document.createElement('div');
    panel.className = 'lv-panel';

    body.appendChild(stage);
    body.appendChild(panel);

    root.appendChild(head);
    root.appendChild(bar);
    root.appendChild(body);
    root.appendChild(live);

    function currentSpec() {
      return lab.specimens[state.specIdx];
    }

    function setPanel(html) {
      panel.innerHTML = html;
    }

    function syncSpecSelect() {
      var quiz = state.mode === 'vignette';
      var choices = [];
      for (var i = 0; i < lab.specimens.length; i++) {
        if (quiz && !lab.specimens[i].vignette) continue;
        choices.push(i);
      }
      if (quiz) {
        if (!choices.length) return;
        if (choices.indexOf(state.specIdx) === -1) state.specIdx = choices[0];
      }
      specSel.innerHTML = '';
      var nCase = 0;
      choices.forEach(function (i) {
        nCase++;
        var o = document.createElement('option');
        o.value = String(i);
        o.textContent = quiz ? ('Case ' + nCase) : lab.specimens[i].title;
        specSel.appendChild(o);
      });
      specSel.value = String(state.specIdx);
    }

    function onPinClick(pin) {
      state.activePin = pin.id;
      if (!labelsHidden(state.mode, state)) live.textContent = pin.label;
      var spec = currentSpec();
      var wrap = stage.querySelector('.lv-stage-inner');
      if (wrap && spec) {
        var buttons = wrap.querySelectorAll('.lv-pin');
        for (var i = 0; i < spec.pins.length; i++) {
          if (!buttons[i]) continue;
          var on = spec.pins[i].id === pin.id;
          buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
          buttons[i].classList.toggle('lv-on', on);
        }
      }
      if (state.mode === 'explore') renderExplorePanel(spec);
    }

    function renderExplorePanel(spec) {
      var pin = spec.pins.filter(function (p) { return p.id === state.activePin; })[0];
      var html = '<h3>' + esc(spec.title) + '</h3>';
      if (spec.tags && spec.tags.length) {
        html += '<div class="lv-tags">' + spec.tags.map(function (t) { return '<span class="lv-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
      }
      if (spec.caption) html += '<p class="lv-lead">' + esc(spec.caption) + '</p>';
      if (pin) {
        html += '<p class="lv-lead"><strong>' + esc(pin.label) + '</strong></p><p>' + esc(pin.detail) + '</p>';
      } else {
        html += '<p>Tap numbered pins on the image to explore annotated structures.</p>';
      }
      html += creditHtml(spec);
      setPanel(html);
    }

    function renderIdentifyPanel(spec) {
      if (!spec.pins.length) {
        setPanel('<p>No identify targets for this specimen.</p>');
        return;
      }
      if (state.identifyDone) {
        setPanel(
          '<h3>Identify complete</h3><p class="lv-lead">Score: ' +
            state.identifyScore +
            ' / ' +
            spec.pins.length +
            '</p>' +
            creditHtml(spec)
        );
        return;
      }
      var step = state.identifyStep;
      var target = spec.pins[step];
      var html =
        '<h3>Identify ' +
        (step + 1) +
        '</h3><p>What structure is marked with number <strong>' +
        (step + 1) +
        '</strong>?</p>';
      setPanel(html);
      var pool = [];
      lab.specimens.forEach(function (s) {
        s.pins.forEach(function (p) {
          if (p.label !== target.label && pool.indexOf(p.label) === -1) pool.push(p.label);
        });
      });
      var choices = shuffle([target.label].concat(shuffle(pool).slice(0, 3)));
      var buttons = [];
      choices.forEach(function (ch) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lv-opt';
        btn.textContent = ch;
        buttons.push(btn);
        panel.appendChild(btn);
      });
      var fb = document.createElement('div');
      fb.className = 'lv-feedback';
      fb.hidden = true;
      panel.appendChild(fb);
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.identifyDone) return;
          var correct = btn.textContent === target.label;
          btn.classList.add(correct ? 'lv-correct' : 'lv-wrong');
          buttons.forEach(function (b) {
            b.disabled = true;
            if (b.textContent === target.label) b.classList.add('lv-correct');
          });
          fb.hidden = false;
          fb.className = 'lv-feedback ' + (correct ? 'lv-ok' : 'lv-bad');
          fb.textContent = correct ? 'Correct — ' + target.label : 'Answer: ' + target.label;
          if (correct) state.identifyScore++;
          live.textContent = fb.textContent;
          setTimeout(function () {
            state.identifyStep++;
            if (state.identifyStep >= spec.pins.length) state.identifyDone = true;
            render();
          }, 900);
        });
      });
    }

    function renderVignettePanel(spec) {
      var v = spec.vignette;
      var correctText = '';
      v.options.forEach(function (opt) {
        if (opt.correct) correctText = opt.text;
      });
      setPanel('<h3>Clinical vignette</h3><p class="lv-lead">' + esc(v.stem) + '</p><p><strong>' + esc(v.question) + '</strong></p>');
      var buttons = [];
      shuffle(v.options.map(function (opt) { return opt.text; })).forEach(function (text) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lv-opt';
        btn.textContent = text;
        buttons.push(btn);
        panel.appendChild(btn);
      });
      var fb = document.createElement('div');
      fb.className = 'lv-feedback';
      fb.hidden = true;
      panel.appendChild(fb);
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.vignetteAnswered) return;
          state.vignetteAnswered = true;
          var ok = btn.textContent === correctText;
          btn.classList.add(ok ? 'lv-correct' : 'lv-wrong');
          buttons.forEach(function (b) {
            b.disabled = true;
            if (b.textContent === correctText) b.classList.add('lv-correct');
          });
          fb.hidden = false;
          fb.className = 'lv-feedback ' + (ok ? 'lv-ok' : 'lv-bad');
          fb.textContent = (ok ? 'Correct. ' : 'Not quite. ') + v.explain;
          live.textContent = fb.textContent;
          panel.insertAdjacentHTML('beforeend', '<p class="lv-lead">' + esc(spec.title) + '</p>' + creditHtml(spec));
          var wrap = stage.querySelector('.lv-stage-inner');
          if (wrap) renderPins(wrap, spec, state.mode, state, onPinClick);
          var media = wrap && wrap.querySelector('img');
          if (media) media.alt = spec.title;
        });
      });
    }

    function renderCompare() {
      var pairs = lab.compares || [];
      cmpSel.innerHTML = '';
      pairs.forEach(function (p, i) {
        var o = document.createElement('option');
        o.value = String(i);
        o.textContent = p[2] || p[0] + ' vs ' + p[1];
        cmpSel.appendChild(o);
      });
      if (!pairs.length) {
        stage.innerHTML = '<div class="lv-empty">No compare sets for this lab.</div>';
        setPanel('<p>No comparison is available for this lab.</p>');
        return;
      }
      state.compareIdx = Math.min(state.compareIdx, pairs.length - 1);
      cmpSel.value = String(state.compareIdx);
      var pair = pairs[state.compareIdx];
      var left = findSpec(lab, pair[0]);
      var right = findSpec(lab, pair[1]);
      stage.innerHTML = '<div class="lv-compare"></div>';
      var grid = stage.querySelector('.lv-compare');
      [left, right].forEach(function (sp, side) {
        if (!sp) return;
        var cell = document.createElement('div');
        cell.className = 'lv-cmp-cell';
        var lbl = document.createElement('span');
        lbl.className = 'lv-cmp-lbl';
        lbl.textContent = side === 0 ? 'A' : 'B';
        cell.appendChild(lbl);
        var inner = document.createElement('div');
        inner.className = 'lv-stage-inner';
        if (sp.file) {
          var im = document.createElement('img');
          im.src = IMG_BASE + sp.file;
          im.alt = sp.title;
          im.loading = 'lazy';
          inner.appendChild(im);
        } else if (sp.svg) inner.innerHTML = sp.svg;
        cell.appendChild(inner);
        grid.appendChild(cell);
      });
      setPanel(
        '<h3>' +
          esc(pair[2] || 'Comparison') +
          '</h3><p class="lv-lead">' +
          esc(pair[3] || '') +
          '</p><p><strong>' +
          esc(left ? left.title : '') +
          '</strong> versus <strong>' +
          esc(right ? right.title : '') +
          '</strong></p>' +
          (left ? creditHtml(left) : '') +
          (right ? creditHtml(right) : '')
      );
    }

    function render() {
      syncSpecSelect();
      specSel.hidden = state.mode === 'compare';
      cmpSel.hidden = state.mode !== 'compare';
      btnReveal.hidden = state.mode !== 'identify' || state.revealIds;

      if (state.mode === 'compare') {
        cmpSel.onchange = function () {
          state.compareIdx = parseInt(cmpSel.value, 10) || 0;
          renderCompare();
        };
        renderCompare();
        return;
      }

      stage.className = 'lv-stage';
      stage.innerHTML = '';
      var spec = currentSpec();
      if (!spec) {
        stage.innerHTML = '<div class="lv-empty">No specimens.</div>';
        return;
      }
      if (state.mode === 'vignette' && !spec.vignette) {
        setPanel('<p>This lab has no vignette.</p>');
        return;
      }
      var alt = (state.mode === 'vignette' && !state.vignetteAnswered) ? 'Case image' : spec.title;
      var wrap = mountMedia(stage, spec, alt);
      renderPins(wrap, spec, state.mode, state, onPinClick);

      if (state.mode === 'explore') renderExplorePanel(spec);
      else if (state.mode === 'identify') renderIdentifyPanel(spec);
      else if (state.mode === 'vignette') renderVignettePanel(spec);
    }

    render();
  }

  window.labVisual = labVisual;
})();
