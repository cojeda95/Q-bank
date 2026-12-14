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

  var FONT = "'IBM Plex Sans',system-ui,sans-serif";
  var svgSeq = 0;

  function uniqSvg(html) {
    var p = 'lv' + (++svgSeq) + '-';
    return String(html)
      .replace(/\bid="([^"]+)"/g, function (_, id) { return 'id="' + p + id + '"'; })
      .replace(/url\(#([^)]+)\)/g, function (_, id) { return 'url(#' + p + id + ')'; })
      .replace(/\bhref="#([^"]+)"/g, function (_, id) { return 'href="#' + p + id + '"'; });
  }

  function halo(x, y, text, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 3.1) + '" font-weight="' + (o.w || 600) +
      '" fill="' + (o.fill || '#22241F') + '" text-anchor="' + (o.anchor || 'start') +
      '" font-family="' + FONT + '" paint-order="stroke" stroke="#FAF8F3" stroke-width="0.7" stroke-linejoin="round">' +
      text + '</text>';
  }

  function chip(x, y, label) {
    var w = Math.max(24, label.length * 1.85 + 5);
    return '<g>' +
      '<rect x="' + x + '" y="' + (y - 3.6) + '" width="' + w + '" height="5" rx="1.4" fill="#FAF8F3" stroke="#E4DED3" stroke-width="0.3"/>' +
      halo(x + 2.2, y, label, { fs: 3.05 }) +
      '</g>';
  }

  function plate() {
    return '<rect width="100" height="100" rx="10" fill="#FAF8F3" stroke="#E4DED3" stroke-width="1"/>';
  }

  function diagram(inner, extraDefs) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Schematic diagram" font-family="' + FONT + '">' +
      '<defs>' +
      '<marker id="arr" viewBox="0 0 2.4 2.4" refX="2.4" refY="1.2" markerWidth="2.4" markerHeight="2.4" orient="auto"><path d="M0,0 L2.4,1.2 L0,2.4 Z" fill="#22241F"/></marker>' +
      (extraDefs || '') +
      '</defs>' + inner + '</svg>';
  }

  function rbcGrad(id, innerStop) {
    innerStop = innerStop == null ? 0.33 : innerStop;
    return '<radialGradient id="' + id + '" cx="42%" cy="38%" r="68%">' +
      '<stop offset="0%" stop-color="#F6D5D5"/>' +
      '<stop offset="' + Math.round(innerStop * 100) + '%" stop-color="#F6D5D5"/>' +
      '<stop offset="100%" stop-color="#E8A4A4"/>' +
      '</radialGradient>';
  }

  function rbcAt(cx, cy, r, gid) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + gid + ')" stroke="#B86B6B" stroke-width="0.3"/>';
  }

  function nsrBeat(x0) {
    return 'M' + x0 + ',25 Q' + (x0 + 1.25) + ',23.5 ' + (x0 + 2.5) + ',25 L' + (x0 + 4) +
      ',25 L' + (x0 + 4.4) + ',26 L' + (x0 + 5) + ',13 L' + (x0 + 5.6) + ',28 L' + (x0 + 6) +
      ',25 L' + (x0 + 8) + ',25 C' + (x0 + 9.5) + ',25 ' + (x0 + 10.6) + ',22 ' + (x0 + 11) +
      ',22 C' + (x0 + 11.4) + ',22 ' + (x0 + 11.8) + ',25 ' + (x0 + 12) + ',25 L' + (x0 + 20) + ',25';
  }

  function calPulse() {
    return 'M1,25 L1,15 L6,15 L6,25';
  }

  function ecgGrid() {
    var s = '';
    var i;
    for (i = 0; i <= 125; i++) {
      s += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="40" stroke="' + (i % 5 === 0 ? '#E8919B' : '#F5C6CB') +
        '" stroke-width="' + (i % 5 === 0 ? '0.25' : '0.1') + '"/>';
    }
    for (i = 0; i <= 40; i++) {
      s += '<line x1="0" y1="' + i + '" x2="125" y2="' + i + '" stroke="' + (i % 5 === 0 ? '#E8919B' : '#F5C6CB') +
        '" stroke-width="' + (i % 5 === 0 ? '0.25' : '0.1') + '"/>';
    }
    return s;
  }

  function diagramEcg(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125 40" role="img" aria-label="Electrocardiogram schematic" font-family="' + FONT + '">' +
      '<rect width="125" height="40" fill="#FFFDFB"/>' +
      ecgGrid() + inner + '</svg>';
  }

  function fwaves(x0, x1) {
    var d = 'M' + x0 + ',25';
    var x = x0;
    var flip = 1;
    while (x < x1) {
      var step = 3.4;
      var a = 0.55 + (Math.abs(Math.sin(x * 1.7)) * 0.45);
      var nx = Math.min(x1, x + step);
      d += ' Q' + (x + step * 0.35) + ',' + (25 - flip * a) + ' ' + (x + step * 0.5) + ',25';
      d += ' Q' + (x + step * 0.75) + ',' + (25 + flip * a * 0.85) + ' ' + nx + ',25';
      x = nx;
      flip *= -1;
    }
    return d;
  }

  function qrsOnly(x) {
    return ' L' + x + ',25 L' + (x + 0.4) + ',26 L' + (x + 1) + ',13 L' + (x + 1.6) + ',28 L' + (x + 2) +
      ',25 C' + (x + 3.6) + ',25 ' + (x + 4.8) + ',22 ' + (x + 5.2) + ',22 C' + (x + 5.6) + ',22 ' +
      (x + 6) + ',25 ' + (x + 6.4) + ',25';
  }

  function stemiBeat(x0) {
    return 'M' + x0 + ',25 L' + (x0 + 4) + ',25 L' + (x0 + 4.3) + ',26 L' + (x0 + 4.85) + ',23 L' + (x0 + 5.25) +
      ',22 C' + (x0 + 7.4) + ',20.2 ' + (x0 + 9.6) + ',18 ' + (x0 + 11.2) + ',18 C' + (x0 + 12.6) + ',18 ' +
      (x0 + 13.8) + ',24.4 ' + (x0 + 14.4) + ',25 L' + (x0 + 20) + ',25';
  }

  function chestBase() {
    var ribs = '';
    var i;
    for (i = 0; i < 8; i++) {
      var y = 22 + i * 7.2;
      var bulge = 6 + i * 0.4;
      ribs += '<path d="M18,' + y + ' C' + (18 + bulge) + ',' + (y + 2.2) + ' 38,' + (y + 3) + ' 44,' + (y + 1.4) +
        '" fill="none" stroke="#B9BCC0" stroke-width="0.8" stroke-linecap="round"/>';
      ribs += '<path d="M82,' + y + ' C' + (82 - bulge) + ',' + (y + 2.2) + ' 62,' + (y + 3) + ' 56,' + (y + 1.4) +
        '" fill="none" stroke="#B9BCC0" stroke-width="0.8" stroke-linecap="round"/>';
    }
    var vessels = '';
    var marks = [
      [28, 42, 22, 50], [30, 48, 20, 58], [32, 52, 24, 66], [34, 46, 26, 38],
      [29, 40, 24, 32], [70, 44, 78, 36], [72, 48, 80, 54], [68, 52, 78, 64],
      [66, 46, 74, 40], [71, 50, 76, 70]
    ];
    marks.forEach(function (m) {
      vessels += '<path d="M' + m[0] + ',' + m[1] + ' Q' + ((m[0] + m[2]) / 2) + ',' + ((m[1] + m[3]) / 2 + 2) + ' ' +
        m[2] + ',' + m[3] + '" fill="none" stroke="#4A4D52" stroke-width="0.35" stroke-linecap="round"/>';
    });
    return '<rect width="100" height="100" rx="2" fill="#050607"/>' +
      '<path d="M10,10 C16,6 84,6 90,10 L94,22 L93,94 L7,94 L6,22 Z" fill="#6B6E72"/>' +
      '<path d="M14,20 C16,14 24,13 32,14 L44,18 L45,28 C44,50 43,70 42,78 C40,84 32,86 24,84 C16,82 13,72 14,58 Z" fill="#1C1E21"/>' +
      '<path d="M56,18 L68,14 C76,13 84,14 86,20 C87,36 86,58 85,72 C84,82 76,86 66,84 C58,82 56,74 56,64 L55,28 Z" fill="#1C1E21"/>' +
      vessels +
      '<path d="M40,40 C41,36 45,34 50,36 C58,34 64,40 66,52 C67,64 66,72 62,76 C54,80 46,76 42,66 C40,58 39,48 40,40 Z" fill="#CFD1D4"/>' +
      '<path d="M48,16 L52,16 L53,32 Q50,34 47,32 Z" fill="#2A2C30"/>' +
      '<path d="M47,32 L50,36 L53,32" fill="none" stroke="#1C1E21" stroke-width="0.5"/>' +
      '<path d="M14,78 Q32,70 44,78 L42,86 Q30,80 16,86 Z" fill="#CFD1D4"/>' +
      '<path d="M56,81 Q70,74 86,81 L84,88 Q70,82 56,88 Z" fill="#CFD1D4"/>' +
      '<path d="M14,86 L20,90" fill="none" stroke="#B9BCC0" stroke-width="0.7"/>' +
      '<path d="M86,86 L80,90" fill="none" stroke="#B9BCC0" stroke-width="0.7"/>' +
      '<ellipse cx="72" cy="88" rx="4.2" ry="2.6" fill="#050607"/>' +
      '<path d="M18,16 C28,12 40,14 44,18" fill="none" stroke="#B9BCC0" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="M82,16 C72,12 60,14 56,18" fill="none" stroke="#B9BCC0" stroke-width="1.1" stroke-linecap="round"/>' +
      ribs +
      halo(6, 9, 'Pt R', { fs: 3.2, fill: '#E8EAED' }) +
      halo(80, 9, 'Pt L', { fs: 3.2, fill: '#E8EAED' }) +
      chip(4, 96, 'PA radiograph');
  }

  function fundusBase() {
    return '<defs>' +
      '<radialGradient id="retG" cx="58%" cy="50%" r="62%">' +
      '<stop offset="0%" stop-color="#D2643C"/>' +
      '<stop offset="100%" stop-color="#9E3A20"/>' +
      '</radialGradient>' +
      '<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.6"/></filter>' +
      '</defs>' +
      '<rect width="100" height="100" rx="10" fill="#1A0E0A"/>' +
      '<circle cx="50" cy="50" r="46" fill="url(#retG)"/>' +
      '<circle cx="30" cy="50" r="7" fill="#F4D29A" stroke="#D4B07A" stroke-width="0.35"/>' +
      '<circle cx="30" cy="50" r="2.5" fill="#FBEFD6"/>' +
      '<path d="M30,50 C38,40 50,36 62,30 C70,26 78,24 86,22" fill="none" stroke="#C7372F" stroke-width="0.9" stroke-linecap="round"/>' +
      '<path d="M30,50 C40,38 52,34 64,28" fill="none" stroke="#C7372F" stroke-width="0.7" stroke-linecap="round"/>' +
      '<path d="M30,50 C40,60 52,66 64,72 C72,76 80,78 88,80" fill="none" stroke="#C7372F" stroke-width="0.9" stroke-linecap="round"/>' +
      '<path d="M30,50 C22,40 16,34 10,28" fill="none" stroke="#C7372F" stroke-width="0.85" stroke-linecap="round"/>' +
      '<path d="M30,50 C22,60 16,68 10,74" fill="none" stroke="#C7372F" stroke-width="0.85" stroke-linecap="round"/>' +
      '<path d="M31,51 C40,42 52,38 64,32 C72,28 80,26 88,24" fill="none" stroke="#7D1F1F" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M31,51 C41,62 53,68 65,74 C74,78 82,80 90,82" fill="none" stroke="#7D1F1F" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M29,49 C21,39 14,32 8,26" fill="none" stroke="#7D1F1F" stroke-width="1.15" stroke-linecap="round"/>' +
      '<path d="M29,51 C21,62 14,70 8,76" fill="none" stroke="#7D1F1F" stroke-width="1.15" stroke-linecap="round"/>' +
      '<circle cx="62" cy="50" r="8" fill="#A8452E" opacity="0.92"/>' +
      '<circle cx="62" cy="50" r="1.15" fill="#F6E4B8"/>' +
      chip(3, 8, 'Fundus · OD schematic') +
      halo(4, 96, 'Nasal', { fs: 2.9, fill: '#F4EDE4' }) +
      halo(78, 96, 'Temporal', { fs: 2.9, fill: '#F4EDE4' });
  }

  var NORMAL_RBCS = [
    [31, 50, 7], [35.2, 20.7, 7.15], [14.1, 53.0, 6.87], [13.9, 15.6, 6.92], [26.8, 60.7, 7.45],
    [56.5, 41.3, 7.48], [11.9, 80.1, 6.79], [33.9, 76.6, 6.68], [56.9, 61.7, 6.87], [54.0, 13.3, 6.56],
    [43.9, 34.4, 7.09], [74.7, 66.7, 6.74], [32.2, 90.3, 6.62], [43.1, 71.6, 6.65], [64.1, 72.2, 7.07],
    [66.4, 57.9, 7.08], [87.4, 47.8, 7.16], [13.1, 66.9, 7.15], [91.4, 77.0, 6.78], [54.2, 82.2, 7.32],
    [82.3, 88.4, 6.65], [57.5, 30.1, 6.5], [73.5, 81.5, 7.3], [29.2, 37.2, 6.86], [73.4, 35.7, 6.72]
  ];

  function fieldRbcs(list, gid) {
    return list.map(function (c) { return rbcAt(c[0], c[1], c[2], gid); }).join('');
  }

  var GRAM_RODS = [
    [46.2, 54.5, 68.6], [50.6, 56.6, -42.3], [60.4, 72.3, -55.9], [17.3, 73.5, 34], [19.5, 74.6, 34],
    [88.6, 85.3, 28.1], [22.6, 13.1, 9.3], [24.8, 14.2, 9.3], [25.2, 30.4, -65.5], [45.2, 76, 7.9],
    [50, 62.3, -1.4], [35.2, 29.5, -26.6], [37.4, 30.6, -26.6], [71.3, 42.4, 57], [86.6, 76.4, -69.9],
    [82.8, 47.7, 77.1], [15.8, 59.8, 46.8], [17, 37.3, 74.6], [19.4, 30.7, -54.8], [21.6, 31.8, -54.8],
    [73.8, 25.5, 13.9], [25.3, 67.6, -50.4], [19.3, 44, -38.1], [87.7, 73.1, -24.4], [26.9, 42, 58.2],
    [18, 87.2, -38], [71.8, 37, -25.6], [74, 38.1, -25.6], [17.2, 56.3, -33.5], [39.7, 46.4, 73.9],
    [56, 77.9, -42.6], [58.2, 79, -42.6], [82.7, 74.2, -32.6], [69.2, 83.5, -40.5], [80.6, 57.9, -6.8],
    [13.1, 85.2, -34.2], [30.6, 74.6, 19.5], [54.7, 76.8, 22.1], [83.4, 27.5, -67.5], [45.7, 16.6, -43.6],
    [55.8, 22, -15.7], [88.4, 61.9, 33.7], [66.1, 85.2, -66.8], [48.6, 67.5, -22.2], [69, 65.5, 49],
    [38.1, 64.1, 65.1], [43.4, 72.1, 59.5], [60, 41.1, 17.4], [68.3, 41.5, 40.3], [12.4, 57.7, 2.1],
    [65.9, 49.8, 22.2], [30.5, 12.9, -24.8], [26, 40, 18]
  ];

  var SVG = {
    normalSmear: diagram(
      '<rect width="100" height="100" rx="10" fill="#F7EFEA"/>' +
      fieldRbcs(NORMAL_RBCS, 'rbcG') +
      '<circle cx="18" cy="30" r="7.6" fill="#BFD8F0" stroke="#5B3F8C" stroke-width="0.35"/>' +
      '<circle cx="18" cy="30" r="6.7" fill="#5B3F8C"/>' +
      '<circle cx="78" cy="22" r="10" fill="#E8D5C4" stroke="#B07A6A" stroke-width="0.35"/>' +
      '<ellipse cx="75.4" cy="19.2" rx="3.1" ry="3.6" fill="#5B3F8C"/>' +
      '<ellipse cx="80.8" cy="19.6" rx="3.0" ry="3.5" fill="#5B3F8C"/>' +
      '<ellipse cx="75.8" cy="24.8" rx="2.9" ry="3.3" fill="#5B3F8C"/>' +
      '<ellipse cx="80.6" cy="24.6" rx="2.8" ry="3.2" fill="#5B3F8C"/>' +
      '<circle cx="47" cy="78" r="1.35" fill="#8E6BB8"/>' +
      '<circle cx="53" cy="74" r="1.2" fill="#8E6BB8"/>' +
      '<circle cx="42.5" cy="82" r="1.15" fill="#8E6BB8"/>' +
      '<circle cx="61" cy="81" r="1.4" fill="#8E6BB8"/>' +
      chip(3, 7, 'Wright stain') +
      halo(4, 96, 'RBC ≈ 7.5 µm', { fs: 2.9 }),
      rbcGrad('rbcG', 0.33)
    ),
    sickleSmear: diagram(
      '<rect width="100" height="100" rx="10" fill="#F7EFEA"/>' +
      rbcAt(16, 24, 7, 'rbcG') +
      rbcAt(84, 76, 7, 'rbcG') +
      rbcAt(55, 22, 7.1, 'rbcG') +
      rbcAt(22, 78, 6.8, 'rbcG') +
      rbcAt(12, 50, 6.7, 'rbcG') +
      rbcAt(88, 28, 7, 'rbcG') +
      rbcAt(76, 90, 7.1, 'rbcG') +
      rbcAt(48, 86, 6.9, 'rbcG') +
      rbcAt(90, 58, 6.6, 'rbcG') +
      rbcAt(8, 70, 6.8, 'rbcG') +
      '<path transform="translate(36 46) rotate(-28)" d="M-7,0 C-5.5,-2.1 -2,-2.2 0,-1.4 C2.2,-2.2 5.4,-2.1 7,0 C5.2,1.8 2.2,2.1 0,1.3 C-2.2,2.1 -5.4,1.8 -7,0 Z" fill="#C45A5A" stroke="#8d3030" stroke-width="0.35"/>' +
      '<path transform="translate(62 62) rotate(18)" d="M-7,0 C-5.5,-2.1 -2,-2.2 0,-1.4 C2.2,-2.2 5.4,-2.1 7,0 C5.2,1.8 2.2,2.1 0,1.3 C-2.2,2.1 -5.4,1.8 -7,0 Z" fill="#C45A5A" stroke="#8d3030" stroke-width="0.35"/>' +
      '<path transform="translate(44 74) rotate(52)" d="M-7,0 C-5.5,-2.1 -2,-2.2 0,-1.4 C2.2,-2.2 5.4,-2.1 7,0 C5.2,1.8 2.2,2.1 0,1.3 C-2.2,2.1 -5.4,1.8 -7,0 Z" fill="#C45A5A" stroke="#8d3030" stroke-width="0.35"/>' +
      '<path transform="translate(70 16) rotate(-12)" d="M-7,0 C-5.5,-2.1 -2,-2.2 0,-1.4 C2.2,-2.2 5.4,-2.1 7,0 C5.2,1.8 2.2,2.1 0,1.3 C-2.2,2.1 -5.4,1.8 -7,0 Z" fill="#C45A5A" stroke="#8d3030" stroke-width="0.35"/>' +
      '<path transform="translate(18 88) rotate(8)" d="M-7,0 C-5.5,-2.1 -2,-2.2 0,-1.4 C2.2,-2.2 5.4,-2.1 7,0 C5.2,1.8 2.2,2.1 0,1.3 C-2.2,2.1 -5.4,1.8 -7,0 Z" fill="#C45A5A" stroke="#8d3030" stroke-width="0.35"/>' +
      '<circle cx="24" cy="66" r="8" fill="#C97070" stroke="#8d3030" stroke-width="0.45"/>' +
      '<circle cx="24" cy="66" r="4.6" fill="#F6D5D5"/>' +
      '<circle cx="24" cy="66" r="1.7" fill="#8d3030"/>' +
      '<circle cx="70" cy="40" r="9.2" fill="#B7C3DC" stroke="#5d6e92" stroke-width="0.45"/>' +
      chip(3, 7, 'Sickle smear') +
      halo(4, 96, 'Crescents + target cell', { fs: 2.9 }),
      rbcGrad('rbcG', 0.33)
    ),
    malariaSmear: diagram(
      '<rect width="100" height="100" rx="10" fill="#F7EFEA"/>' +
      fieldRbcs([
        [32, 40, 7.2], [62, 52, 7.2], [40, 76, 7.2], [78, 28, 7], [18, 62, 6.9],
        [18.2, 45.1, 6.57], [28.2, 14.1, 7.17], [73.9, 83.4, 6.65], [68.2, 63.5, 6.64],
        [82.2, 89.3, 6.72], [88, 41.5, 6.99], [44.2, 51.3, 6.84], [68.7, 9.6, 7.05],
        [45, 9.5, 6.83], [13.4, 90.7, 7.29], [89.6, 16.8, 6.77], [85.2, 55.9, 7.2],
        [15.5, 12.8, 7.19], [79.9, 13.6, 7.36], [46.1, 36.5, 7.05], [9.5, 29, 6.52],
        [76.8, 44.3, 7], [50.6, 65.8, 7.48], [58, 84, 6.8]
      ], 'rbcG') +
      '<circle cx="32" cy="38" r="2.5" fill="none" stroke="#6B3FA0" stroke-width="0.5"/>' +
      '<circle cx="33.7" cy="36.6" r="0.85" fill="#6B3FA0"/>' +
      '<circle cx="57" cy="47" r="2.5" fill="none" stroke="#6B3FA0" stroke-width="0.5"/>' +
      '<circle cx="55.6" cy="45.6" r="0.8" fill="#6B3FA0"/>' +
      '<circle cx="67" cy="56" r="2.5" fill="none" stroke="#6B3FA0" stroke-width="0.5"/>' +
      '<circle cx="68.6" cy="54.5" r="0.8" fill="#6B3FA0"/>' +
      '<circle cx="47.6" cy="69.4" r="2.5" fill="none" stroke="#6B3FA0" stroke-width="0.5"/>' +
      '<circle cx="46.2" cy="68.2" r="0.8" fill="#6B3FA0"/>' +
      '<circle cx="49.4" cy="70.8" r="0.8" fill="#6B3FA0"/>' +
      '<path d="M46,82.2 A7.2,7.2 0 0,1 47.6,69.2" fill="none" stroke="#6B3FA0" stroke-width="0.7"/>' +
      '<circle cx="46.4" cy="81.4" r="0.85" fill="#6B3FA0"/>' +
      chip(3, 7, 'P. falciparum') +
      halo(4, 96, 'Rings · headphone · appliqué', { fs: 2.85 }),
      rbcGrad('rbcG', 0.33)
    ),
    ironSmear: diagram(
      '<rect width="100" height="100" rx="10" fill="#F7EFEA"/>' +
      fieldRbcs([
        [28, 50, 5.5], [50, 48, 5.5], [36.8, 77.9, 5.71], [61.4, 42, 5.35], [13.9, 70.2, 5.26],
        [78.7, 81.1, 5.67], [31.7, 28.3, 5.29], [46.6, 21.2, 5.45], [30.1, 88.8, 5.97], [54, 28.5, 5.97],
        [34, 38, 5], [40.1, 47.9, 5.5], [8.4, 30.2, 5.09], [41.6, 11.5, 5.02], [57.2, 52.5, 5.75],
        [63.2, 68.1, 5.88], [68.8, 62, 5.04], [77.4, 57.1, 5.89], [27.3, 10.6, 5.13], [65.2, 49.1, 5],
        [63.4, 13.5, 5.74], [30.3, 69.3, 5.21], [70.1, 90, 5.49], [33.6, 55.7, 5.01]
      ], 'ironG') +
      rbcAt(82, 22, 7, 'rbcG') +
      '<path transform="translate(74 70) rotate(18)" d="M-8,0 C-6,-1.8 -2,-2 0,-1.2 C3,-2 6.5,-1.8 8,0 C6.4,1.6 3,1.9 0,1.1 C-2,1.9 -6.2,1.6 -8,0 Z" fill="url(#ironG)" stroke="#B86B6B" stroke-width="0.3"/>' +
      '<path transform="translate(18 86) rotate(-12)" d="M-8,0 C-6,-1.8 -2,-2 0,-1.2 C3,-2 6.5,-1.8 8,0 C6.4,1.6 3,1.9 0,1.1 C-2,1.9 -6.2,1.6 -8,0 Z" fill="url(#ironG)" stroke="#B86B6B" stroke-width="0.3"/>' +
      '<circle cx="18" cy="22" r="7.5" fill="#BFD8F0" stroke="#5B3F8C" stroke-width="0.35"/>' +
      '<circle cx="18" cy="22" r="6.6" fill="#5B3F8C"/>' +
      chip(3, 7, 'Iron deficiency') +
      halo(4, 96, 'Microcytes + pencil cells', { fs: 2.85 }),
      rbcGrad('rbcG', 0.33) + rbcGrad('ironG', 0.5)
    ),
    heartAnt: diagram(
      plate() +
      chip(3, 7, 'Anterior view') +
      halo(4, 96, 'Pt R', { fs: 3.1 }) +
      halo(82, 96, 'Pt L', { fs: 3.1 }) +
      '<path d="M27,72 C25.2,80 25.6,88 27.4,94 C30.6,95 33.4,93.5 33.6,90 C32.4,82 31.6,76 32.2,71 Z" fill="#2E5EAA" stroke="#1A3A70" stroke-width="0.3"/>' +
      '<path d="M26.2,8.5 C24.2,9 23.6,12 24,16 C24.8,24 26,30 27.6,36 C30.8,37.4 34.6,36.4 35.2,33.5 C33.6,24 32.4,15 32,10.2 C31.2,8.2 28.6,8 26.2,8.5 Z" fill="#2E5EAA" stroke="#1A3A70" stroke-width="0.3"/>' +
      '<path d="M43.5,40 C43,30 44.2,22 46,17.5 C48.2,11.5 56,9.5 66,12 C73.5,14 79,18 81.5,23.5 C82.4,26.4 80,28.2 76.6,26.2 C74.2,20.5 66.5,16.6 58.5,16.4 C52.2,16.4 48.2,21.5 46.8,28.5 C46.2,33.5 46.4,38 47.6,41 C45.8,42 44.2,41.2 43.5,40 Z" fill="#C0392B" stroke="#8E2420" stroke-width="0.35"/>' +
      '<path d="M52.5,12.2 C52.2,8.2 51.2,5.2 49.8,2.8 M61.5,11 C62.2,7 63.4,3.8 64.6,1.6 M71.8,13.2 C74.6,9.2 77.8,5.8 80.4,3.4" fill="none" stroke="#C0392B" stroke-width="1.25" stroke-linecap="round"/>' +
      '<path d="M53.5,41 C55.6,33.5 58.2,28.2 61.5,24.8 C67.2,20.6 75.5,22.2 79.8,28 C80.8,30 78.8,32 76,30.2 C71.5,26.2 66,24.8 62.2,26.5 C58.6,30.5 55.8,36.5 54,41.5 Z" fill="#2E5EAA" stroke="#1A3A70" stroke-width="0.3"/>' +
      '<path d="M76.2,30 C81.5,28.2 86,31.5 88.5,36.2 M61.8,24.5 C57.5,21 51.5,20.6 47.5,24.2" fill="none" stroke="#2E5EAA" stroke-width="1.55" stroke-linecap="round"/>' +
      '<path d="M22,38 C18.5,44 18.2,58 22.5,68 C27,77 34,81.5 42,83.5 C54,87 66,86 73.5,80.5 C78.5,76.5 78.2,67 74.5,56 C72,47.5 69.5,42 65.5,38.5 C61,34.8 54.5,33.5 47.5,33.8 C39.5,34 29.5,34.2 24,38 Z" fill="#C9705F" stroke="#8A4A40" stroke-width="0.55" stroke-linejoin="round"/>' +
      '<path d="M22.5,42 C20.2,51 21,62 26,70 C24.2,58 24.4,48 26.8,42.5 C24.8,40.5 23.2,40.2 22.5,42 Z" fill="#D98A86"/>' +
      '<path d="M24.2,35.5 C28.5,31.2 35,33.2 37.2,39.5 C32.5,42.2 26.5,42 24.5,38 Z" fill="#D98A86"/>' +
      '<path d="M30,42 C35,54 41.5,69 49,79 C57,83.5 63,79 66.5,70 C58,73 44,68.5 34,54 C31.8,48 30.4,44 30,42 Z" fill="#B85A4E"/>' +
      '<path d="M64.5,46 C69,49 75,57 75.2,70 C75,79 70.5,83.5 65.5,81.5 C70.5,70 70.2,56 66,48 Z" fill="#A33B3B"/>' +
      '<path d="M64,38.2 C68.5,35.8 73,38 74.2,42.2 C70.8,44.5 66.2,44.2 64.2,40.2 Z" fill="#D98A86"/>' +
      '<path d="M48,40.5 C50.2,56 54.5,70.5 62.5,79" fill="none" stroke="#F3E1A6" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M27.5,49 C36,51.5 46.5,53 54.5,48.5" fill="none" stroke="#F3E1A6" stroke-width="1.25" stroke-linecap="round"/>' +
      '<path d="M50.5,56 C52.8,63 56.5,71 61,77.5" fill="none" stroke="#C0392B" stroke-width="0.7" stroke-linecap="round"/>' +
      '<path d="M32,50.5 C38.5,54.5 44.5,52.5 48.5,48" fill="none" stroke="#C0392B" stroke-width="0.65" stroke-linecap="round"/>' +
      halo(8, 22, 'SVC', { fs: 2.9, fill: '#2E5EAA' }) +
      halo(84, 18, 'PA', { fs: 2.9, fill: '#2E5EAA' }) +
      halo(8, 92, 'IVC', { fs: 2.8, fill: '#2E5EAA' })
    ),
    hilum: diagram(
      plate() +
      chip(3, 7, 'Right lung · medial') +
      halo(4, 96, 'Pt R mediastinal surface', { fs: 2.9 }) +
      '<path d="M72,10 C86,16 94,32 94,52 C94,72 86,86 70,92 C52,97 30,92 18,78 C10,66 10,48 16,34 C24,16 48,6 72,10 Z" fill="#E8C4B4" stroke="#8A7A5C" stroke-width="0.55"/>' +
      '<path d="M70,14 C82,20 88,34 88,52 C88,70 80,84 66,88 C50,92 32,86 22,74 C16,64 16,48 22,36 C28,20 48,12 70,14 Z" fill="#F3D4C6" opacity="0.55"/>' +
      '<path d="M20,48 C38,45 58,47 78,52" fill="none" stroke="#8A7A5C" stroke-width="0.4" stroke-dasharray="1.3 0.8"/>' +
      '<path d="M28,26 C40,46 48,66 54,90" fill="none" stroke="#8A7A5C" stroke-width="0.4" stroke-dasharray="1.3 0.8"/>' +
      '<path d="M26,16 C34,12 44,16 46,26 C42,24 34,22 28,20" fill="none" stroke="#2E5EAA" stroke-width="1.55" stroke-linecap="round"/>' +
      halo(8, 18, 'azygos', { fs: 2.6, fill: '#2E5EAA' }) +
      '<path d="M36,30 C34,28 38,27 42,29 C46,31 48,35 46,38 C44,41 38,42 34,39 C30,36 32,32 36,30 Z" fill="#EFE6D2" stroke="#8A7A5C" stroke-width="0.35"/>' +
      '<ellipse cx="40" cy="34" rx="3.1" ry="3.4" fill="#1A1A1A"/>' +
      '<path d="M38,30.2 C42,29.6 45,32 45.2,35" fill="none" stroke="#C9B89A" stroke-width="0.55"/>' +
      '<path d="M44,40 C46,38 50,40 52,44 C50,48 46,50 42,48 C40,46 40,42 44,40 Z" fill="#EFE6D2" stroke="#8A7A5C" stroke-width="0.3"/>' +
      '<ellipse cx="46" cy="44" rx="2.2" ry="2.5" fill="#1A1A1A"/>' +
      '<path d="M32,46 C30,44 34,42 40,44 C46,46 48,52 44,56 C40,60 32,58 30,52 C28,48 30,46 32,46 Z" fill="#2E5EAA" stroke="#1A3A70" stroke-width="0.4"/>' +
      '<ellipse cx="38" cy="50" rx="3.4" ry="2.8" fill="#1E4A8A"/>' +
      '<path d="M36,60 C34,58 38,56 44,58 C50,60 52,66 48,70 C44,74 36,72 34,66 C32,62 34,60 36,60 Z" fill="#C0392B" stroke="#8E2420" stroke-width="0.35"/>' +
      '<ellipse cx="42" cy="64" rx="3.1" ry="2.5" fill="#A32E24"/>' +
      '<path d="M28,66 C26,64 30,62 34,64 C38,66 40,70 36,74 C32,77 26,75 25,70 C24,67 26,66 28,66 Z" fill="#C0392B" stroke="#8E2420" stroke-width="0.35"/>' +
      '<ellipse cx="32" cy="69" rx="2.4" ry="2" fill="#A32E24"/>' +
      halo(50, 32, 'eparterial', { fs: 2.7 }) +
      halo(52, 50, 'PA', { fs: 2.7, fill: '#2E5EAA' }) +
      halo(52, 66, 'PVs', { fs: 2.7, fill: '#C0392B' })
    ),
    pyloric: diagram(
      plate() +
      chip(3, 7, 'Longitudinal section') +
      '<path d="M4,40 C10,28 26,26 40,34 C48,30 58,28 70,34 C78,30 88,32 96,40 L96,62 C88,70 78,72 70,66 C58,72 48,70 40,66 C26,74 10,72 4,60 Z" fill="#E9A9A0" stroke="#8A5040" stroke-width="0.45"/>' +
      '<path d="M4,40 C12,42 26,42 40,38 C40,34 26,26 10,28 C6,32 4,36 4,40 Z" fill="#C9705F"/>' +
      '<path d="M4,60 C12,58 26,58 40,62 C40,66 26,74 10,72 C6,68 4,64 4,60 Z" fill="#C9705F"/>' +
      '<path d="M40,34 C48,26 62,24 74,32 C78,34 78,66 74,68 C62,76 48,74 40,66 Z" fill="#C9705F" stroke="#8A4A40" stroke-width="0.5"/>' +
      '<path d="M44,32 L46,68 M50,28 L52,72 M58,27 L60,73 M66,28 L68,72 M72,32 L73,68" fill="none" stroke="#A85A48" stroke-width="0.35"/>' +
      '<path d="M70,34 C78,30 88,32 96,40 L96,42 C88,36 78,34 70,38 Z" fill="#C9705F"/>' +
      '<path d="M70,66 C78,70 88,68 96,62 L96,60 C88,66 78,68 70,62 Z" fill="#C9705F"/>' +
      '<path d="M8,48 C18,45 30,46 40,49 C52,47 64,47 74,49 C82,47 90,48 94,51 L94,53 C90,50 82,49 74,51 C64,53 52,53 40,51 C30,54 18,53 8,50 Z" fill="#F4E6DC"/>' +
      '<path d="M40,49.2 C52,47.6 64,47.6 74,49.2 L74,50.8 C64,52.4 52,52.4 40,50.8 Z" fill="#FAF8F3"/>' +
      '<path d="M12,46 C20,44 28,47 34,50" fill="none" stroke="#C9705F" stroke-width="0.35"/>' +
      halo(10, 30, 'antrum', { fs: 2.9 }) +
      halo(48, 22, 'olive', { fs: 2.9 }) +
      halo(50, 80, 'string sign', { fs: 2.8 }) +
      halo(74, 24, 'duodenal bulb', { fs: 2.8 }) +
      halo(4, 96, 'Hypertrophic pylorus', { fs: 2.9 })
    ),
    pnaFilm: diagram(
      chestBase() +
      '<defs><filter id="pnaBlur"><feGaussianBlur stdDeviation="1.3"/></filter></defs>' +
      '<path d="M18,56 C22,52 32,54 40,62 C42,70 40,78 34,82 C26,84 18,80 16,72 C16,64 16,58 18,56 Z" fill="#A8ABAF" opacity="0.88" filter="url(#pnaBlur)"/>' +
      '<path d="M24,60 C26,64 28,70 29,76 M27,62 C29,66 31,72 30,78 M22,66 C24,70 26,74 27,80" fill="none" stroke="#2A2C30" stroke-width="0.8" stroke-linecap="round"/>'
    ),
    tbFilm: diagram(
      chestBase() +
      '<defs><filter id="tbBlur"><feGaussianBlur stdDeviation="1.2"/></filter></defs>' +
      '<circle cx="22" cy="26" r="5.2" fill="#1C1E21" stroke="#F2F2F2" stroke-width="1.2"/>' +
      '<circle cx="22" cy="26" r="3.4" fill="#0A0B0D"/>' +
      '<circle cx="18" cy="22" r="2.1" fill="#A8ABAF" opacity="0.7" filter="url(#tbBlur)"/>' +
      '<circle cx="28" cy="30" r="1.8" fill="#A8ABAF" opacity="0.75" filter="url(#tbBlur)"/>' +
      '<circle cx="16" cy="30" r="1.4" fill="#A8ABAF" opacity="0.7" filter="url(#tbBlur)"/>' +
      '<circle cx="76" cy="24" r="4.4" fill="#A8ABAF" opacity="0.8" filter="url(#tbBlur)"/>' +
      '<circle cx="82" cy="30" r="2.6" fill="#A8ABAF" opacity="0.7" filter="url(#tbBlur)"/>'
    ),
    fundusNormal: diagram(fundusBase()),
    fundusDr: diagram(
      fundusBase() +
      '<circle cx="52" cy="64" r="1.4" fill="#7A1A12"/>' +
      '<circle cx="46" cy="58" r="1.1" fill="#7A1A12"/>' +
      '<circle cx="58" cy="70" r="0.9" fill="#7A1A12"/>' +
      '<circle cx="40" cy="62" r="1.2" fill="#7A1A12"/>' +
      '<circle cx="70" cy="44" r="0.85" fill="#7A1A12"/>' +
      '<circle cx="48" cy="42" r="0.5" fill="#C0392B"/>' +
      '<circle cx="56" cy="38" r="0.5" fill="#C0392B"/>' +
      '<circle cx="44" cy="54" r="0.45" fill="#C0392B"/>' +
      '<circle cx="68" cy="58" r="0.5" fill="#C0392B"/>' +
      '<circle cx="36" cy="40" r="0.45" fill="#C0392B"/>' +
      '<circle cx="72" cy="62" r="0.5" fill="#C0392B"/>' +
      '<circle cx="58" cy="48" r="1.1" fill="#F2E08A"/>' +
      '<circle cx="64" cy="44" r="0.9" fill="#F2E08A"/>' +
      '<circle cx="66" cy="52" r="1.0" fill="#F2E08A"/>' +
      '<circle cx="60" cy="56" r="0.8" fill="#F2E08A"/>' +
      '<circle cx="54" cy="46" r="0.7" fill="#F2E08A"/>' +
      '<circle cx="70" cy="48" r="0.75" fill="#F2E08A"/>' +
      '<circle cx="42" cy="32" r="3" fill="#F7F1E4" opacity="0.85" filter="url(#soft)"/>' +
      '<circle cx="74" cy="36" r="2.6" fill="#F7F1E4" opacity="0.8" filter="url(#soft)"/>' +
      '<circle cx="38" cy="68" r="2.8" fill="#F7F1E4" opacity="0.75" filter="url(#soft)"/>' +
      '<path d="M30,50 C32,46 34,44 36,42 C35,47 34,52 35,56 C33,54 31,52 30,50 Z" fill="#E8B4B0" stroke="#C0392B" stroke-width="0.28"/>' +
      '<path d="M30,48 C27,44 24,45 23,49 C25,48 28,49 29,52 M32,50 C35,48 37,50 38,54 C36,52 33,52 32,54 M28,52 C26,54 25,58 27,60" fill="none" stroke="#C0392B" stroke-width="0.38" stroke-linecap="round"/>'
    ),
    ecgNormal: diagramEcg(
      '<path d="' + calPulse() + ' ' + nsrBeat(8) + ' ' + nsrBeat(28) + ' ' + nsrBeat(48) + ' ' + nsrBeat(68) + ' ' + nsrBeat(88) +
      '" fill="none" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<text x="2" y="6.2" font-size="3.6" font-weight="600" fill="#22241F" font-family="' + FONT + '">II</text>'
    ),
    ecgAfib: (function () {
      var rr = [14, 22, 11, 18, 26, 15];
      var x = 8;
      var d = calPulse();
      var i;
      d += fwaves(6, x);
      for (i = 0; i < rr.length; i++) {
        d += qrsOnly(x);
        d += ' ' + fwaves(x + 6.4, x + rr[i]);
        x += rr[i];
      }
      return diagramEcg(
        '<path d="' + d + '" fill="none" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<text x="2" y="6.2" font-size="3.6" font-weight="600" fill="#22241F" font-family="' + FONT + '">V1</text>'
      );
    })(),
    ecgStemi: diagramEcg(
      '<path d="' + calPulse() + ' ' + stemiBeat(8) + ' ' + stemiBeat(28) + ' ' + stemiBeat(48) + ' ' + stemiBeat(68) +
      '" fill="none" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<text x="2" y="6.2" font-size="3.6" font-weight="600" fill="#22241F" font-family="' + FONT + '">V3</text>'
    ),
    gramNeg: diagram(
      '<rect width="100" height="100" rx="10" fill="#F5E6EA"/>' +
      GRAM_RODS.map(function (r) {
        return '<g transform="translate(' + r[0] + ' ' + r[1] + ') rotate(' + r[2] + ')">' +
          '<rect x="-1.5" y="-0.6" width="3" height="1.2" rx="0.6" fill="#D9567A"/>' +
          '</g>';
      }).join('') +
      chip(3, 7, 'Gram stain') +
      halo(4, 96, 'Gram-negative bacilli', { fs: 2.9 })
    ),
    bccHisto: diagram(
      plate() +
      chip(3, 7, 'H&amp;E · BCC') +
      '<path d="M2,22 C12,18 22,24 32,20 C42,16 52,22 62,18 C72,14 82,20 98,16 L98,28 L2,30 Z" fill="#F2C4CF"/>' +
      '<path d="M2,28 L98,26 L98,98 L2,98 Z" fill="#F6D5DC"/>' +
      '<path d="M6,34 C18,36 30,32 44,35 C58,38 72,34 94,36" fill="none" stroke="#E8A0B0" stroke-width="0.45"/>' +
      '<path d="M10,48 C24,50 40,46 54,49 C70,52 84,48 94,50" fill="none" stroke="#E8A0B0" stroke-width="0.4"/>' +
      '<path d="M8,64 C22,62 38,66 52,63 C68,60 82,64 94,62" fill="none" stroke="#E8A0B0" stroke-width="0.4"/>' +
      '<path d="M12,80 C28,78 44,82 60,79 C76,76 88,80 94,78" fill="none" stroke="#E8A0B0" stroke-width="0.35"/>' +
      '<g>' +
      Array.apply(null, { length: 18 }).map(function (_, i) {
        return '<ellipse cx="' + (6 + i * 5.2) + '" cy="' + (20 + (i % 3) * 1.4) + '" rx="0.7" ry="1.15" fill="#4B2C82"/>';
      }).join('') +
      '</g>' +
      '<path d="M34,30 C28,34 24,46 26,58 C28,70 40,76 50,74 C62,72 68,62 66,48 C64,36 56,30 48,28 C42,27 38,28 34,30 Z" fill="#FAF8F3" stroke="none"/>' +
      '<path d="M37,32 C32,36 29,46 31,57 C33,67 42,72 50,70 C60,68 64,58 62,48 C60,38 54,33 47,32 C42,31 39,31 37,32 Z" fill="#6B4A9A"/>' +
      '<g>' +
      [
        [38, 36, -40], [42, 33, -10], [47, 32, 0], [52, 33, 12], [57, 36, 35], [61, 42, 70],
        [63, 50, 90], [62, 58, 120], [58, 65, 150], [52, 69, 175], [46, 69, 190], [40, 65, 210],
        [34, 58, 240], [32, 50, 260], [33, 42, 280], [35, 38, -55]
      ].map(function (n) {
        return '<ellipse transform="translate(' + n[0] + ' ' + n[1] + ') rotate(' + n[2] + ')" rx="0.55" ry="1.35" fill="#2D1B40"/>';
      }).join('') +
      '</g>' +
      '<path d="M70,38 C66,42 64,52 66,60 C68,68 76,70 82,66 C88,62 90,52 86,44 C82,36 76,34 70,38 Z" fill="#FAF8F3"/>' +
      '<path d="M72,40 C69,44 67,52 69,59 C71,65 77,67 82,64 C86,61 87,53 84,46 C81,40 76,38 72,40 Z" fill="#6B4A9A"/>' +
      '<path d="M28,52 C24,56 22,62 26,66 C24,60 24,54 28,52 Z" fill="#FAF8F3"/>' +
      '<circle cx="22" cy="44" r="0.7" fill="none" stroke="#C0392B" stroke-width="0.35"/>' +
      '<path d="M20,46 C26,44 30,48 28,52" fill="none" stroke="#C0392B" stroke-width="0.3"/>' +
      '<g transform="translate(70 6)">' +
      '<rect x="0" y="0" width="27" height="26" rx="2" fill="#FAF8F3" stroke="#E4DED3" stroke-width="0.35"/>' +
      '<path d="M6,16 C6,10 10,7 14,7 C18,7 22,10 22,15 C22,19 18,21 14,21 C10,21 6,19 6,16 Z" fill="#F4C9C0" stroke="#C9705F" stroke-width="1.15"/>' +
      '<path d="M8,11 C10,12.5 12,12 13.5,14 C11.5,13.5 10,15 9,17 M13.5,14 C15,12 17,12.5 19,13.5 M13.5,14 C14.5,16 16,17 18,17.5" fill="none" stroke="#C0392B" stroke-width="0.38" stroke-linecap="round"/>' +
      '<text x="1.4" y="24.6" font-size="2.2" font-weight="600" fill="#22241F" font-family="' + FONT + '">pearly + telang.</text>' +
      '</g>' +
      halo(4, 96, 'Palisade + retraction cleft', { fs: 2.85 })
    ),
    melanomaHisto: diagram(
      plate() +
      chip(3, 7, 'H&amp;E · melanoma') +
      '<path d="M2,8 C18,14 30,4 46,10 C60,16 74,6 98,12 L98,38 L2,40 Z" fill="#E9C4B0"/>' +
      '<path d="M2,38 L98,36 L98,98 L2,98 Z" fill="#F2C4CF"/>' +
      '<path d="M8,50 C22,48 40,52 58,50 C74,48 88,52 94,50" fill="none" stroke="#E8A0B0" stroke-width="0.4"/>' +
      '<path d="M10,68 C28,66 48,70 66,68 C80,66 90,70 94,68" fill="none" stroke="#E8A0B0" stroke-width="0.35"/>' +
      '<path d="M2,36 C20,34 40,38 60,36 C78,34 92,38 98,36" fill="none" stroke="#C49A84" stroke-width="0.55"/>' +
      '<g>' +
      [[30, 34], [36, 35], [42, 33], [48, 35], [54, 34], [60, 36], [66, 34]].map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="1.6" ry="2.1" fill="#6B3A1B"/>';
      }).join('') +
      '</g>' +
      '<ellipse cx="48" cy="14" rx="1.8" ry="2.2" fill="#5A2E14"/>' +
      '<ellipse cx="58" cy="12" rx="2.0" ry="2.4" fill="#5A2E14"/>' +
      '<ellipse cx="40" cy="16" rx="1.5" ry="1.9" fill="#6B3A1B"/>' +
      '<ellipse cx="66" cy="18" rx="1.6" ry="2.0" fill="#4A220F"/>' +
      '<ellipse cx="52" cy="22" rx="1.4" ry="1.8" fill="#6B3A1B"/>' +
      '<ellipse cx="72" cy="14" rx="1.5" ry="1.9" fill="#3A1A0A"/>' +
      '<path d="M40,46 C36,50 38,60 46,64 C56,68 64,60 62,50 C60,42 50,40 40,46 Z" fill="#6B3A1B"/>' +
      '<circle cx="44" cy="52" r="1.1" fill="#F0D2B0"/>' +
      '<circle cx="52" cy="56" r="0.9" fill="#C4A07A"/>' +
      '<circle cx="56" cy="50" r="1.0" fill="#3A1A0A"/>' +
      '<path d="M68,58 C66,64 70,74 78,76 C86,74 88,64 84,58 C80,52 72,52 68,58 Z" fill="#4A220F"/>' +
      '<circle cx="74" cy="64" r="0.9" fill="#C4A07A"/>' +
      '<g transform="translate(72 68)">' +
      '<rect x="0" y="0" width="25" height="26" rx="2" fill="#FAF8F3" stroke="#E4DED3" stroke-width="0.35"/>' +
      '<path d="M4,18 C3,12 7,6 11,7 C13,3 19,6 21,12 C22,16 18,20 14,21 C9,22 5,21 4,18 Z" fill="#6B3A1B"/>' +
      '<path d="M8,12 C11,8 16,10 18,14 C16,16 12,15 8,12 Z" fill="#C4A07A"/>' +
      '<path d="M7,16 C10,18 14,14 17,17 C14,19 10,19 7,16 Z" fill="#3A1A0A"/>' +
      '<path d="M12,9 C14,8 16,10 15,12" fill="#8B5A2B"/>' +
      '<text x="1.6" y="24.8" font-size="2.15" font-weight="600" fill="#22241F" font-family="' + FONT + '">ABCDE lesion</text>' +
      '</g>' +
      halo(4, 96, 'Pagetoid + dermal nests', { fs: 2.85 })
    ),
    brainSag: diagram(
      plate() +
      chip(3, 7, 'Median sagittal') +
      halo(4, 96, 'Frontal', { fs: 2.9 }) +
      halo(78, 96, 'Occipital', { fs: 2.9 }) +
      '<path d="M8,46 C9,40 10,34 12,28 C14,22 18,16 24,14 C22,10 28,8 34,8 C32,6 38,6 44,7 C50,5 56,7 62,10 C68,8 74,12 80,18 C84,22 88,28 90,36 C92,42 93,48 90,52 C84,54 76,50 70,48 C62,46 54,48 46,50 C34,52 22,54 14,52 C10,50 8,48 8,46 Z" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.55" stroke-linejoin="round"/>' +
      '<path d="M16,44 C20,28 32,16 48,14 C64,14 78,24 86,42 C80,40 70,38 60,40 C54,24 40,26 28,40 Z" fill="#F4EDE4"/>' +
      '<path d="M20,36 C28,30 38,26 50,26 C62,26 74,32 80,40" fill="none" stroke="#C7B3A6" stroke-width="2.05" stroke-linecap="round"/>' +
      '<path d="M28,41 C32,32 42,28.5 50,31 C58,32.5 64,36 68,43 C64,46 58,42 50,34.6 C40,31.5 32,35.5 30,43.5 Z" fill="#F4EDE4" stroke="#D8C8B8" stroke-width="0.3"/>' +
      '<path d="M32,42 C34,48 36.5,52.5 38.5,54.5" fill="none" stroke="#F4EDE4" stroke-width="1.45" stroke-linecap="round"/>' +
      '<path d="M40,48 C46,52.5 54,52.5 60,48" fill="none" stroke="#E8D8C8" stroke-width="0.7"/>' +
      '<ellipse cx="54" cy="46" rx="6.1" ry="4.1" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.3"/>' +
      '<path d="M48,50 C50,53 53,56 55,58 C56,60 54.5,62 54.5,64 C52,60 50,56 48,52 Z" fill="#C7B3A6"/>' +
      '<path d="M48,52 C44,58 42.2,64 42,66.5" fill="none" stroke="#C7B3A6" stroke-width="1.15" stroke-linecap="round"/>' +
      '<ellipse cx="42" cy="68" rx="1.7" ry="1.15" fill="#C9705F"/>' +
      '<path d="M62,56 L92,58" fill="none" stroke="#8A7A5C" stroke-width="0.6" stroke-dasharray="1.2 0.7"/>' +
      '<path d="M50,52 C48,56 50.5,61 54.5,64 C52.5,70 54.5,80 58,88 C60.2,80 58.5,72 58.2,66 C62.5,70.5 64.5,68.5 62.2,64 C60,58 56,54 52,54 Z" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.4"/>' +
      '<path d="M50.5,61.5 C48.5,66 54.5,71.2 62.5,70 C64.2,65.5 60,62 54,62 Z" fill="#B9A396"/>' +
      '<path d="M66,60 C74,57.5 86,57.5 91.5,64 C93.5,72 86.5,82.5 76,82.5 C68,82.5 63.5,74 66,66 Z" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.45"/>' +
      '<path d="M70,64 C74.5,61.5 82,63.5 84.5,68 M72,70 C76.5,67.5 82.5,69.5 85,74 M74,76 C78.5,73.8 82.5,75.5 83.5,78" fill="none" stroke="#F4EDE4" stroke-width="0.75" stroke-linecap="round"/>' +
      '<path d="M62,62 L66.5,66.2 L62,70.2 Z" fill="#CFE3F2" stroke="#8AA8C0" stroke-width="0.3"/>' +
      halo(36, 28, 'CC', { fs: 2.8 }) +
      halo(68, 54, 'tentorium', { fs: 2.5 })
    ),
    brainCoronal: diagram(
      plate() +
      chip(3, 7, 'Coronal · thalamus') +
      halo(4, 96, 'Pt R', { fs: 3.05 }) +
      halo(82, 96, 'Pt L', { fs: 3.05 }) +
      '<path d="M50,8 C46,5.8 41,6.4 37,8.6 C33,6.6 28.5,8.2 25,11.5 C21,10 16.5,13.5 13.5,18.5 C9.5,18 6.8,23 5.8,29 C4.6,36 5.2,43 6.8,49 C6,55 7.2,61 11,66 C9.5,71 13,77 19,80 C24.5,83.5 30.5,81.5 34,76.5 C36,72.5 37.2,68 37.6,64 C39,70 42,76 46,80 C48.5,83 50,84.5 50,84.5 C50,84.5 51.5,83 54,80 C58,76 61,70 62.4,64 C62.8,68 64,72.5 66,76.5 C69.5,81.5 75.5,83.5 81,80 C87,77 90.5,71 89,66 C92.8,61 94,55 93.2,49 C94.8,43 95.4,36 94.2,29 C93.2,23 90.5,18 86.5,18.5 C83.5,13.5 79,10 75,11.5 C71.5,8.2 67,6.6 63,8.6 C59,6.4 54,5.8 50,8 Z" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.55" stroke-linejoin="round"/>' +
      '<path d="M50,12 C46,10.4 42,11 38.5,13.5 C34.5,12 30,14.2 27,18 C23.5,17.2 20,20.5 18,25 C16.2,30.5 16.4,37 17.8,43 C18.4,48 18.2,53 20.5,57 C22,61 25,64 28.5,64 C30,60 32,56 34,54 C36,60 40,66 44,70 C47,73 49,74 50,74 C51,74 53,73 56,70 C60,66 64,60 66,54 C68,56 70,60 71.5,64 C75,64 78,61 79.5,57 C81.8,53 81.6,48 82.2,43 C83.6,37 83.8,30.5 82,25 C80,20.5 76.5,17.2 73,18 C70,14.2 65.5,12 61.5,13.5 C58,11 54,10.4 50,12 Z" fill="#F4EDE4"/>' +
      '<path d="M50,8 L50,30" fill="none" stroke="#8A7A5C" stroke-width="0.45"/>' +
      '<path d="M12,48 C18,50 22,50 26,48 C24,52 20,54 16,52" fill="none" stroke="#8A7A5C" stroke-width="0.4"/>' +
      '<path d="M88,48 C82,50 78,50 74,48 C76,52 80,54 84,52" fill="none" stroke="#8A7A5C" stroke-width="0.4"/>' +
      '<path d="M32,30 C40,28 50,27.5 68,30 C70,33 66,35 50,34.5 C34,35 30,33 32,30 Z" fill="#F4EDE4" stroke="#D8C8B8" stroke-width="0.3"/>' +
      '<path d="M38,34 C36,38 38,42 42,42 C46,42 48,38 49.2,35 C46,34 42,33.5 38,34 Z" fill="#CFE3F2" stroke="#8AA8C0" stroke-width="0.25"/>' +
      '<path d="M62,34 C64,38 62,42 58,42 C54,42 52,38 50.8,35 C54,34 58,33.5 62,34 Z" fill="#CFE3F2" stroke="#8AA8C0" stroke-width="0.25"/>' +
      '<line x1="49.4" y1="34" x2="50.6" y2="34" stroke="#C7B3A6" stroke-width="0.7"/>' +
      '<ellipse cx="38" cy="40" rx="3.1" ry="2.6" fill="#C7B3A6"/>' +
      '<ellipse cx="62" cy="40" rx="3.1" ry="2.6" fill="#C7B3A6"/>' +
      '<path d="M34,42 C32,46 33,54 36,58 C38,54 39,48 38,44 Z" fill="#F4EDE4"/>' +
      '<path d="M66,42 C68,46 67,54 64,58 C62,54 61,48 62,44 Z" fill="#F4EDE4"/>' +
      '<path d="M26,42 C24,48 26,56 30,58 C34,56 35,48 34,44 C32,42 28,41 26,42 Z" fill="#B9A396"/>' +
      '<path d="M74,42 C76,48 74,56 70,58 C66,56 65,48 66,44 C68,42 72,41 74,42 Z" fill="#B9A396"/>' +
      '<path d="M32,46 C33,50 34,54 34,56 C33,54 32,50 31.5,47 Z" fill="#D8C8B8"/>' +
      '<path d="M68,46 C67,50 66,54 66,56 C67,54 68,50 68.5,47 Z" fill="#D8C8B8"/>' +
      '<ellipse cx="45" cy="50" rx="4.1" ry="6.1" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.25"/>' +
      '<ellipse cx="55" cy="50" rx="4.1" ry="6.1" fill="#C7B3A6" stroke="#8A7A5C" stroke-width="0.25"/>' +
      '<rect x="49.3" y="44" width="1.4" height="14" rx="0.5" fill="#CFE3F2"/>' +
      '<path d="M28,64 C29,68 31,70 34,69 C32,66 30,64 28,64 Z" fill="#C7B3A6"/>' +
      '<path d="M72,64 C71,68 69,70 66,69 C68,66 70,64 72,64 Z" fill="#C7B3A6"/>' +
      '<path d="M44,62 C45,70 47,76 50,78 C53,76 55,70 56,62 C54,66 50,68 46,64 Z" fill="#B9A396" stroke="#8A7A5C" stroke-width="0.3"/>'
    )
  };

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
            { id: 'a', x: 36, y: 46, label: 'Sickle erythrocyte', detail: 'Deoxygenated HbS polymerizes into a rigid crescent that obstructs microvessels.' },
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
            { id: 'c', x: 46, y: 81, label: 'Applique form', detail: 'A ring flattened against the inner red-cell membrane is a classic falciparum finding.' }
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
            { id: 'b', x: 50, y: 34, label: 'Peripheral palisade', detail: 'Nuclei line up along the nest border.' },
            { id: 'c', x: 28, y: 54, label: 'Retraction cleft', detail: 'A pale gap between the nest and the stroma is a processing artifact that supports BCC.' }
          ]
        }),
        specimen('h-melanoma', 'Melanoma — histology (schematic)', drawn(SVG.melanomaHisto), {
          caption: 'Schematic section: basal atypical melanocytes, cells scattered up through the epidermis, and a dermal nest. Not a clinical photograph.',
          pins: [
            { id: 'a', x: 42, y: 34, label: 'Atypical melanocytes', detail: 'Enlarged pigmented cells along the basal epidermis.' },
            { id: 'b', x: 58, y: 12, label: 'Pagetoid spread', detail: 'Single atypical cells above the basal layer, within the epidermis.' },
            { id: 'c', x: 48, y: 54, label: 'Dermal invasion', detail: 'A nest below the basement membrane. Breslow thickness is measured from the granular layer to the deepest tumor cell.' }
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
            { id: 'a', x: 36, y: 46, label: 'Sickle cell', detail: 'A crescent-shaped red cell that deforms poorly.' },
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
            { id: 'a', x: 30, y: 50, label: 'Optic disc', detail: 'A round disc with a smaller central cup. A healthy cup-to-disc ratio is about 0.3.' },
            { id: 'b', x: 62, y: 50, label: 'Macula', detail: 'The darker spot temporal to the disc, level with the disc, not below it.' }
          ]
        }),
        specimen('e-dr', 'Diabetic fundus (schematic)', drawn(SVG.fundusDr), {
          caption: 'Schematic with dot-blot hemorrhages, microaneurysms, circinate hard exudates, cotton-wool spots, and neovascularization on the disc.',
          pins: [
            { id: 'a', x: 52, y: 64, label: 'Blot hemorrhage', detail: 'A red round hemorrhage. Dot-blot hemorrhages and microaneurysms mark nonproliferative disease.' },
            { id: 'b', x: 30, y: 48, label: 'Neovascular frond', detail: 'A tuft of fine new vessels. Neovascularization defines proliferative diabetic retinopathy.' }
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
            { id: 'a', x: 39.4, y: 58.8, label: 'P wave', detail: 'The small bump of atrial depolarization before each QRS.' },
            { id: 'b', x: 42.4, y: 32.5, label: 'QRS complex', detail: 'The tall narrow spike of ventricular depolarization.' },
            { id: 'c', x: 47.2, y: 55, label: 'T wave', detail: 'The broader bump of ventricular repolarization after the QRS.' }
          ]
        }),
        specimen('c-af', 'Atrial fibrillation (schematic)', drawn(SVG.ecgAfib), {
          pins: [
            { id: 'a', x: 28, y: 62.5, label: 'Fibrillatory baseline', detail: 'An undulating line with no discrete P wave.' },
            { id: 'b', x: 18.4, y: 32.5, label: 'Irregular QRS', detail: 'Ventricular spikes separated by unequal intervals.' }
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
            { id: 'a', x: 44.8, y: 47.5, label: 'Elevated ST segment', detail: 'After the QRS, the tracing stays above the baseline instead of returning to it. Contiguous anterior leads suggest LAD occlusion.' }
          ]
        })
      ],
      compares: [
        ['c-nsr', 'c-af', 'Sinus rhythm versus atrial fibrillation', 'Sinus rhythm has a P wave before each QRS and a steady interval. Fibrillation has a wavy baseline and unequal QRS spacing.'],
        ['c-nsr', 'c-stemi', 'Isoelectric ST versus ST elevation', 'The ST segment stays above the baseline after the QRS and merges into a tall T. The sinus tracing returns to the baseline.']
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
            { id: 'a', x: 48, y: 62, label: 'Right ventricle', detail: 'Forms most of the anterior (sternocostal) surface.' },
            { id: 'b', x: 72, y: 72, label: 'Left ventricle', detail: 'Forms the left border and the apex, on the viewer right.' },
            { id: 'c', x: 46, y: 22, label: 'Aorta', detail: 'The great vessel leaving the top of the heart.' }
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
            { id: 'c', x: 42, y: 64, label: 'Pulmonary vein', detail: 'The veins are the most inferior hilar structures.' }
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
            { id: 'a', x: 58, y: 44, label: 'Thick pyloric muscle', detail: 'A hypertrophied pyloric ring. Infants 3 to 12 weeks old can present with projectile nonbilious vomiting and a palpable olive.' }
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
            { id: 'a', x: 48, y: 31, label: 'Corpus callosum', detail: 'The arched commissure above the thalamus.' },
            { id: 'b', x: 54, y: 46, label: 'Thalamus', detail: 'Deep gray matter below the corpus callosum and above the brainstem.' },
            { id: 'c', x: 80, y: 70, label: 'Cerebellum', detail: 'Posterior fossa structure with folia, behind the brainstem on this view.' }
          ]
        }),
        specimen('b-coronal', 'Coronal section — deep gray (schematic)', drawn(SVG.brainCoronal), {
          caption: 'Coronal schematic. Paired thalami flank a narrow third ventricle. Lateral ventricles are the CSF spaces above them.',
          pins: [
            { id: 'a', x: 45, y: 50, label: 'Thalamus', detail: 'Paired deep gray beside the third ventricle. It relays sensory pathways to the cortex.' },
            { id: 'b', x: 55, y: 50, label: 'Opposite thalamus', detail: 'The matching nucleus on the other side of the midline ventricle.' },
            { id: 'c', x: 50, y: 70, label: 'Midbrain', detail: 'The brainstem at the bottom of this coronal cut.' }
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
            { id: 'a', x: 44, y: 38, label: 'Lateral ventricle', detail: 'The CSF space in the cerebral hemisphere, above the thalamus on this cut.' },
            { id: 'b', x: 50, y: 51, label: 'Third ventricle', detail: 'The midline slit between the thalami. It drains through the cerebral aqueduct.' }
          ]
        })
      ],
      compares: [
        ['b-sag', 'b-coronal', 'Sagittal section versus coronal section', 'The sagittal diagram shows corpus callosum, thalamus, and cerebellum below the tentorium. The coronal diagram shows cortex, corpus callosum, caudate, lentiform nuclei, paired thalami, both lateral ventricles, and the third ventricle.']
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
      wrap.innerHTML = uniqSvg(spec.svg);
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
        } else if (sp.svg) inner.innerHTML = uniqSvg(sp.svg);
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
