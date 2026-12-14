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

  function diagram(inner, box, label, bg) {
    var vb = box || '0 0 100 100';
    var parts = vb.split(/\s+/);
    var b = bg || '#FAF8F3';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + label + '" style="background:' + b + '">'
      + '<rect x="0" y="0" width="' + parts[2] + '" height="' + parts[3] + '" fill="' + b + '"/>'
      + '<g stroke-linecap="round" stroke-linejoin="round" font-family="IBM Plex Sans, Segoe UI, sans-serif">' + inner + '</g></svg>';
  }

  function txt(x, y, str, size, anchor, fill, halo) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 3.6) + '" font-weight="600" fill="' + (fill || '#22241F') + '" stroke="' + (halo || '#FAF8F3') + '" stroke-width="0.7" paint-order="stroke">' + str + '</text>';
  }

  function chip(x, y, w, h, label) {
    var fs = Math.max(3.3, h * 0.5);
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.3" fill="#22241F"/>'
      + '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + h * 0.72).toFixed(1) + '" text-anchor="middle" font-size="' + fs.toFixed(2) + '" font-weight="600" fill="#FAF8F3">' + label + '</text>';
  }

  function leader(x1, y1, x2, y2, stroke) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (stroke || '#22241F') + '" stroke-width="0.28"/>';
  }

  function lcg(seed) {
    var a = seed % 2147483647;
    if (a <= 0) a += 2147483646;
    return function () {
      a = (a * 16807) % 2147483647;
      return (a - 1) / 2147483646;
    };
  }

  function smoothClosed(pts) {
    var n = pts.length;
    var d = '';
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n];
      var p1 = pts[i];
      var p2 = pts[(i + 1) % n];
      var p3 = pts[(i + 2) % n];
      var c1x = p1[0] + (p2[0] - p0[0]) / 6;
      var c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6;
      var c2y = p2[1] - (p3[1] - p1[1]) / 6;
      if (i === 0) d += 'M ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1);
      d += ' C ' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d + ' Z';
  }

  function scalePts(pts, cx, cy, k) {
    return pts.map(function (p) {
      return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k];
    });
  }

  /* ---------- smears ---------- */

  function rbc(x, y, r, pallor) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E8A4A4" stroke="#B86B6B" stroke-width="0.28"/>'
      + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * pallor).toFixed(2) + '" fill="#F6D5D5"/>';
  }

  function scatterRbcs(seed, n, r, pallor, avoid) {
    var rnd = lcg(seed);
    var placed = avoid.slice();
    var s = '';
    var count = 0;
    var guard = 0;
    while (count < n && guard < 900) {
      guard++;
      var x = 12 + rnd() * 76;
      var y = 14 + rnd() * 72;
      var rr = r * (0.9 + rnd() * 0.18);
      var hit = false;
      for (var i = 0; i < placed.length; i++) {
        var d = placed[i];
        var dx = x - d.x;
        var dy = y - d.y;
        var need = d.r + rr * 0.92;
        if (dx * dx + dy * dy < need * need) { hit = true; break; }
      }
      if (hit) continue;
      s += rbc(x.toFixed(1), y.toFixed(1), rr.toFixed(2), pallor);
      placed.push({ x: x, y: y, r: rr });
      count++;
    }
    return s;
  }

  function lymphocyte(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="7.5" fill="#BFD8F0" stroke="#6E92B8" stroke-width="0.3"/>'
      + '<circle cx="' + x + '" cy="' + y + '" r="6.7" fill="#5B3F8C"/>';
  }

  function neutrophil(x, y) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#F3D0D0" stroke="#C9898A" stroke-width="0.3"/>';
    [[-3.1, -1.4, -28], [0.4, -2.5, 18], [3.3, -0.2, 42], [-0.4, 2.4, -8]].forEach(function (L) {
      var cx = x + L[0];
      var cy = y + L[1];
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="2.2" ry="1.45" fill="#5B3F8C" transform="rotate(' + L[2] + ' ' + cx + ' ' + cy + ')"/>';
    });
    return s;
  }

  function platelet(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="1.55" fill="#8E6BB8"/>';
  }

  function sickleCell(x, y, rot) {
    return '<path d="M -8.2,-1.1 C -3,-6.2 5.5,-5.6 9.2,-0.4 C 4.6,-2.4 -1.2,-2.2 -7.2,0.4 C -2,1.2 5,0.6 8.4,2.6 C 2.2,0.8 -3.5,1.2 -8.2,-1.1 Z" fill="#C44747" stroke="#8E2E2E" stroke-width="0.25" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"/>';
  }

  function targetCell(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="6.4" fill="#E8A4A4" stroke="#B86B6B" stroke-width="0.28"/>'
      + '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#F6D5D5"/>'
      + '<circle cx="' + x + '" cy="' + y + '" r="1.35" fill="#C45A5A"/>';
  }

  function polyCell(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="8.2" fill="#C5D0E4" stroke="#7E96B4" stroke-width="0.3"/>';
  }

  function pencilCell(x, y, rot) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="2" fill="#F6D5D5" stroke="#E08A8A" stroke-width="0.65" transform="rotate(' + rot + ' ' + x + ' ' + y + ')"/>';
  }

  function normalSmear() {
    var avoid = [{ x: 31, y: 50, r: 9 }, { x: 18, y: 30, r: 10 }, { x: 47, y: 78, r: 6 }, { x: 78, y: 36, r: 12 }];
    var s = scatterRbcs(1101, 22, 7, 0.34, avoid);
    s += neutrophil(78, 36);
    s += lymphocyte(18, 30);
    s += platelet(44, 76) + platelet(49.2, 79.2) + platelet(47, 78) + platelet(50.4, 76.2);
    s += rbc(31, 50, 7, 0.33);
    return s;
  }

  function sickleSmear() {
    var avoid = [{ x: 40, y: 51, r: 10 }, { x: 24, y: 66, r: 8 }, { x: 70, y: 40, r: 10 }];
    var s = scatterRbcs(2202, 16, 6.6, 0.34, avoid);
    [[18, 48, -20], [58, 62, 35], [80, 58, -50], [62, 22, 15], [30, 82, 70]].forEach(function (c) {
      s += sickleCell(c[0], c[1], c[2]);
    });
    s += targetCell(84, 78);
    s += polyCell(84, 24);
    s += targetCell(24, 66);
    s += polyCell(70, 40);
    s += sickleCell(40, 51, -18);
    return s;
  }

  function ringIn(x, y, ox, oy) {
    return '<circle cx="' + (x + ox) + '" cy="' + (y + oy) + '" r="2.15" fill="none" stroke="#4B2C82" stroke-width="0.5"/>'
      + '<circle cx="' + (x + ox + 1.5) + '" cy="' + (y + oy - 0.2) + '" r="0.7" fill="#C0392B"/>';
  }

  function malariaSmear() {
    var avoid = [{ x: 32, y: 38, r: 9 }, { x: 62, y: 52, r: 9 }, { x: 47, y: 64, r: 9 }];
    var s = scatterRbcs(3303, 18, 7, 0.33, avoid);
    s += rbc(32, 38, 7, 0.33) + ringIn(32, 38, 0.2, -0.6);
    s += rbc(62, 52, 7, 0.33) + ringIn(62, 52, -1.6, -1.2) + ringIn(62, 52, 1.7, 1.3);
    s += rbc(47, 64, 7, 0.33);
    s += '<path d="M 43.6,68.2 C 45.4,71.4 49.2,71.6 50.6,68.4" fill="none" stroke="#4B2C82" stroke-width="0.55"/>';
    s += '<circle cx="47" cy="71" r="0.75" fill="#C0392B"/>';
    return s;
  }

  function ironSmear() {
    var avoid = [{ x: 28, y: 50, r: 8 }, { x: 50, y: 48, r: 8 }, { x: 74, y: 70, r: 10 }, { x: 64, y: 24, r: 9 }, { x: 16, y: 74, r: 8 }];
    var s = scatterRbcs(4404, 14, 5.5, 0.52, avoid);
    s += rbc(64, 24, 7, 0.33);
    s += lymphocyte(16, 74);
    s += pencilCell(86, 46, -18);
    s += rbc(28, 50, 5.5, 0.5);
    s += '<circle cx="50" cy="48" r="5.5" fill="#F6D5D5" stroke="#E08A8A" stroke-width="0.7"/>';
    s += pencilCell(74, 70, 12);
    return s;
  }

  function gramRod(x, y, rot, len) {
    var L = len || 3.2;
    return '<rect x="' + (-L / 2).toFixed(2) + '" y="-0.6" width="' + L + '" height="1.2" rx="0.6" fill="#D9567A" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"/>';
  }

  function gramNeg() {
    var rnd = lcg(5505);
    var s = '';
    var i;
    for (i = 0; i < 48; i++) {
      var x = 8 + rnd() * 84;
      var y = 8 + rnd() * 84;
      if ((x - 26) * (x - 26) + (y - 40) * (y - 40) < 16) continue;
      s += gramRod(x.toFixed(1), y.toFixed(1), Math.round(rnd() * 180), 2.6 + rnd() * 1.4);
      if (rnd() > 0.72) s += gramRod((x + 1.1).toFixed(1), (y + 1.3).toFixed(1), Math.round(rnd() * 40), 2.8);
    }
    s += gramRod(26, 40, -12, 3.4);
    return s;
  }

  /* ---------- brain ---------- */

  function brainCoronal() {
    var pts = [
      [50, 14], [43, 11], [36, 13], [28, 9], [20, 13], [13, 20], [9, 30], [8, 40], [7, 50],
      [8, 58], [10, 66], [9, 76], [14, 86], [24, 93], [36, 90], [44, 82], [47, 72], [49, 64],
      [51, 64], [53, 72], [56, 82], [64, 90], [76, 93], [86, 86], [91, 76], [90, 66], [92, 58],
      [93, 50], [92, 40], [91, 30], [87, 20], [80, 13], [72, 9], [64, 13], [57, 11]
    ];
    var outer = smoothClosed(pts);
    var inner = smoothClosed(scalePts(pts, 50, 52, 0.86));
    var s = '<path d="' + outer + '" fill="#C7B3A6"/>';
    s += '<path d="' + inner + '" fill="#F4EDE4"/>';
    pts.forEach(function (p, i) {
      if (i % 2 || p[1] > 78 || (Math.abs(p[0] - 50) < 8 && p[1] > 58)) return;
      var dx = 50 - p[0];
      var dy = 52 - p[1];
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      s += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (p[0] + dx / len * 5).toFixed(1) + '" y2="' + (p[1] + dy / len * 5).toFixed(1) + '" stroke="#FAF8F3" stroke-width="1.15"/>';
    });
    s += '<path d="M 8,52 C 16,54 22,56 26,54" fill="none" stroke="#FAF8F3" stroke-width="1.8"/>';
    s += '<path d="M 92,52 C 84,54 78,56 74,54" fill="none" stroke="#FAF8F3" stroke-width="1.8"/>';
    s += '<ellipse cx="22" cy="56" rx="3.2" ry="2.2" fill="#C7B3A6"/>';
    s += '<ellipse cx="78" cy="56" rx="3.2" ry="2.2" fill="#C7B3A6"/>';
    s += '<path d="M 43,60 C 41,68 43,76 47,84 C 50,88 53,84 53,84 C 57,76 59,68 57,60 C 52,64 48,64 43,60 Z" fill="#B7A396"/>';
    s += '<path d="M 47.2,64 C 46.4,72 47.2,78 50,84 C 52.8,78 53.6,72 52.8,64 C 51,66 49,66 47.2,64 Z" fill="#E7D9CC"/>';
    s += '<path d="M 32,27 C 38,23 62,23 68,27 C 64,32 36,32 32,27 Z" fill="#E4D5C8" stroke="#C7B3A6" stroke-width="0.35"/>';
    s += '<path d="M 32,33 C 36,31 46,31 48.2,34.5 C 47,41 38,43 33,38.5 Z" fill="#CFE3F2" stroke="#8FB4D4" stroke-width="0.25"/>';
    s += '<path d="M 68,33 C 64,31 54,31 51.8,34.5 C 53,41 62,43 67,38.5 Z" fill="#CFE3F2" stroke="#8FB4D4" stroke-width="0.25"/>';
    s += '<ellipse cx="31" cy="40" rx="3.4" ry="2.4" fill="#C7B3A6"/>';
    s += '<ellipse cx="69" cy="40" rx="3.4" ry="2.4" fill="#C7B3A6"/>';
    s += '<path d="M 18,46 C 24,42 32,43 33,50 C 32,58 26,60 18,56 C 16,52 16,48 18,46 Z" fill="#B9A396"/>';
    s += '<path d="M 26,46 C 30,44 33,47 33,52 C 31,57 27,58 24,55 C 23,51 24,47 26,46 Z" fill="#D9CBBE"/>';
    s += '<path d="M 82,46 C 76,42 68,43 67,50 C 68,58 74,60 82,56 C 84,52 84,48 82,46 Z" fill="#B9A396"/>';
    s += '<path d="M 74,46 C 70,44 67,47 67,52 C 69,57 73,58 76,55 C 77,51 76,47 74,46 Z" fill="#D9CBBE"/>';
    s += '<ellipse cx="43" cy="51" rx="6.2" ry="6.4" fill="#CDBEAE" stroke="#B7A396" stroke-width="0.3"/>';
    s += '<ellipse cx="57" cy="51" rx="6.2" ry="6.4" fill="#CDBEAE" stroke="#B7A396" stroke-width="0.3"/>';
    s += '<rect x="49.05" y="44" width="1.9" height="16" rx="0.5" fill="#CFE3F2"/>';
    s += '<path d="M 24,72 C 28,68 34,70 33,75 C 31,79 26,78 25,74" fill="none" stroke="#C7B3A6" stroke-width="1.3"/>';
    s += '<path d="M 76,72 C 72,68 66,70 67,75 C 69,79 74,78 75,74" fill="none" stroke="#C7B3A6" stroke-width="1.3"/>';
    s += '<path d="M 49.3,16 L 49.3,26 M 50.7,16 L 50.7,26" stroke="#FAF8F3" stroke-width="0.9"/>';
    s += chip(2, 2, 22, 6.2, 'Coronal');
    s += txt(16, 12, 'R', 3.5, 'middle');
    s += txt(84, 12, 'L', 3.5, 'middle');
    s += txt(50, 21.5, 'CC', 3.3);
    s += leader(22, 36, 34, 36);
    s += txt(16, 37.2, 'LV', 3.3);
    s += txt(78, 46, 'Put', 3.2);
    s += leader(24, 58, 38, 52);
    s += txt(18, 60, 'Thal', 3.2);
    s += txt(62, 78, 'Ped', 3.3);
    return s;
  }

  function brainSag() {
    var pts = [
      [10, 48], [8, 36], [14, 24], [26, 16], [40, 11], [56, 10], [72, 15], [86, 24], [94, 38], [92, 48],
      [86, 53], [76, 51], [66, 50], [58, 54], [50, 60], [40, 65], [30, 60], [18, 54], [12, 50]
    ];
    var s = '';
    s += '<path d="' + smoothClosed(pts) + '" fill="#C7B3A6"/>';
    s += '<path d="' + smoothClosed(scalePts(pts, 50, 38, 0.8)) + '" fill="#F4EDE4"/>';
    s += '<path d="M 66,58 C 63,66 66,78 76,85 C 88,91 99,80 97,67 C 95,56 84,54 74,56 C 69,56 66,56 66,58 Z" fill="#C7B3A6" stroke="#8A7568" stroke-width="0.4"/>';
    s += '<path d="M 70,62 C 68,70 72,78 80,80 C 88,78 92,70 88,64 C 82,60 74,60 70,62 Z" fill="#F4EDE4"/>';
    s += '<path d="M 72,64 C 78,70 86,74 90,68 M 74,66 C 80,72 84,66 86,62 M 70,70 C 76,74 82,72 84,76" fill="none" stroke="#F7F1EA" stroke-width="0.7"/>';
    s += '<path d="M 46,54 C 44,58 46,63 52,65 C 58,63 60,58 56,54 C 52,52 48,52 46,54 Z" fill="#B7A396"/>';
    s += '<path d="M 42,62 C 34,66 34,76 44,81 C 52,80 58,72 54,64 C 50,60 46,60 42,62 Z" fill="#E7D9CC" stroke="#8A7568" stroke-width="0.4"/>';
    s += '<path d="M 44,79 C 42,86 46,95 54,97 C 60,95 62,86 56,79 C 52,81 48,81 44,79 Z" fill="#C4B0A2"/>';
    s += '<path d="M 54,66 L 66,62 L 64,74 L 52,76 Z" fill="#CFE3F2"/>';
    s += '<path d="M 62,54 C 74,52 90,54 98,58" fill="none" stroke="#8A7A5C" stroke-width="0.8"/>';
    s += '<path d="M 22,40 C 24,32 34,27 46,26.5 C 58,26 68,30 72,37 C 74,43 70,46 64,44 C 56,36 44,33 34,36 C 28,38 24,40 22,40 Z" fill="#E4D5C8" stroke="#C7B3A6" stroke-width="0.35"/>';
    s += '<path d="M 28,42 C 30,36 42,34 54,34.5 C 64,36 68,42 62,44" fill="none" stroke="#CFE3F2" stroke-width="1.6"/>';
    s += '<path d="M 36,40 C 44,44 58,42 62,36" fill="none" stroke="#8A7568" stroke-width="0.45"/>';
    s += '<path d="M 30,28 C 40,22 58,22 70,30" fill="none" stroke="#C7B3A6" stroke-width="3.2"/>';
    s += '<ellipse cx="51" cy="47" rx="8.5" ry="5.6" fill="#CDBEAE" stroke="#B7A396" stroke-width="0.3"/>';
    s += '<path d="M 44,56 C 42,60 40,64 40,67 C 44,70 48,68 46,64 C 46,60 46,57 44,56 Z" fill="#C7B3A6"/>';
    s += '<ellipse cx="40" cy="70" rx="3.2" ry="2.2" fill="#E7A2A2" stroke="#8A5A5A" stroke-width="0.3"/>';
    s += '<path d="M 42,64 L 40,67.5" stroke="#8A5A5A" stroke-width="0.35"/>';
    s += chip(2, 2, 32, 6.2, 'Median sagittal');
    s += txt(12, 44, 'Ant', 3.2);
    s += txt(90, 44, 'Post', 3.2);
    s += txt(34, 22, 'CC', 3.3);
    s += txt(62, 50, 'Thal', 3.1);
    s += txt(38, 74, 'Pons', 3.2);
    s += txt(86, 74, 'Cb', 3.3);
    s += txt(60, 70, '4V', 3);
    return s;
  }

  /* ---------- heart ---------- */

  function heartAnt() {
    var s = '';
    s += '<path d="M 60,32 C 48,30 38,32 32,36" fill="none" stroke="#2E5EAA" stroke-width="4.4" stroke-linecap="round"/>';
    s += '<path d="M 22,44 C 14,50 14,64 22,74 C 30,82 40,78 42,66 C 43,54 36,44 28,42 C 20,46 16,52 18,58 C 16,50 18,44 24,42 Z" fill="#B85E50"/>';
    s += '<path d="M 16,50 C 12,46 14,40 20,40 C 24,44 22,50 18,52 Z" fill="#C9705F"/>';
    s += '<path d="M 30,44 C 26,54 28,68 38,80 C 50,90 62,86 64,72 C 62,58 56,48 50,44 C 42,40 34,40 30,44 Z" fill="#C9705F"/>';
    s += '<path d="M 54,46 C 64,40 76,48 80,62 C 82,74 76,86 66,88 C 56,84 52,72 54,60 C 52,52 52,48 54,46 Z" fill="#D4897A"/>';
    s += '<path d="M 64,38 C 70,34 76,36 76,42 C 72,46 66,44 64,40 Z" fill="#C9705F"/>';
    s += '<path d="M 34,48 C 44,58 54,70 64,82" fill="none" stroke="#F3E1A6" stroke-width="2.2"/>';
    s += '<path d="M 34,48 C 44,58 54,70 64,82" fill="none" stroke="#A32020" stroke-width="0.55"/>';
    s += '<path d="M 40,56 L 48,52 M 48,66 L 56,60" fill="none" stroke="#A32020" stroke-width="0.4"/>';
    s += '<path d="M 26,50 C 24,60 28,72 36,78" fill="none" stroke="#F3E1A6" stroke-width="1.6"/>';
    s += '<path d="M 26,50 C 24,60 28,72 36,78" fill="none" stroke="#A32020" stroke-width="0.45"/>';
    s += '<path d="M 30,8 L 30,54" fill="none" stroke="#2E5EAA" stroke-width="6.4" stroke-linecap="round"/>';
    s += '<path d="M 28,12 L 28,48" fill="none" stroke="#7FA0D8" stroke-width="1.1"/>';
    s += '<path d="M 28,66 L 24,94" fill="none" stroke="#2E5EAA" stroke-width="5.4" stroke-linecap="round"/>';
    s += '<path d="M 48,52 L 49,36 L 50,24 L 50,18 L 54,12 L 62,9 L 70,12 L 76,18 L 78,28 L 76,42" fill="none" stroke="#C0392B" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M 48,48 L 49,34 L 50,22 L 51,16 L 56,12 L 64,10 L 72,14 L 76,22" fill="none" stroke="#E07060" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M 54,14 L 46,5 M 62,9 L 62,2 M 70,12 L 78,4" fill="none" stroke="#C0392B" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M 54,54 Q 58,38 66,28" fill="none" stroke="#2E5EAA" stroke-width="6.6" stroke-linecap="round"/>';
    s += '<path d="M 66,28 Q 76,32 86,38" fill="none" stroke="#2E5EAA" stroke-width="4.6" stroke-linecap="round"/>';
    s += '<path d="M 56,46 Q 60,36 65,30" fill="none" stroke="#7FA0D8" stroke-width="1.1"/>';
    s += chip(2, 2, 22, 6.2, 'Anterior');
    s += txt(10, 14, 'R', 3.6);
    s += leader(20, 18, 27, 16);
    s += txt(14, 20, 'SVC', 3.3);
    s += txt(38, 8, 'Ao', 3.4);
    s += txt(86, 32, 'PT', 3.3);
    s += txt(16, 90, 'IVC', 3.2);
    return s;
  }

  /* ---------- chest films ---------- */

  function cxr(kind) {
    var id = kind === 'pna' ? 'pna' : 'tb';
    var s = '<defs><filter id="' + id + '-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.25"/></filter></defs>';
    s += '<path d="M 8,30 C 4,20 16,12 30,10 L 42,5 H 58 L 70,10 C 84,12 96,20 92,30 C 98,48 98,72 94,88 C 86,98 14,98 6,88 C 2,72 2,48 8,30 Z" fill="#6B6E72"/>';
    s += '<path d="M 32,17 C 20,19 14,30 14,42 L 14,68 L 12,82 Q 28,70 42,76 L 42,38 C 40,26 36,17 32,17 Z" fill="#1C1E21"/>';
    s += '<path d="M 68,17 C 80,19 88,30 88,44 L 90,72 L 92,90 Q 74,78 58,84 L 58,40 C 60,26 64,17 68,17 Z" fill="#1C1E21"/>';
    s += '<path d="M 12,82 Q 28,70 42,76 L 46,98 L 6,98 Z" fill="#D5D8DC"/>';
    s += '<path d="M 58,84 Q 74,78 92,90 L 96,98 L 52,98 Z" fill="#C8CBD0"/>';
    s += '<ellipse cx="74" cy="91" rx="6.5" ry="4.2" fill="#0A0C0E"/>';
    s += '<path d="M 12,82 Q 28,70 42,76" fill="none" stroke="#E6E8EA" stroke-width="1.15"/>';
    s += '<path d="M 58,84 Q 74,78 92,90" fill="none" stroke="#E6E8EA" stroke-width="1.15"/>';
    s += '<path d="M 48,4 H 52.4 V 32" fill="none" stroke="#121416" stroke-width="4"/>';
    s += '<path d="M 50,32 L 38,44 M 50,32 L 62,44" fill="none" stroke="#121416" stroke-width="2.1"/>';
    function marks(x, y, dir) {
      return '<path d="M ' + x + ',' + y + ' L ' + (x + dir * 10) + ',' + (y - 8) + ' L ' + (x + dir * 16) + ',' + (y - 14)
        + ' M ' + (x + dir * 10) + ',' + (y - 8) + ' L ' + (x + dir * 14) + ',' + (y - 4)
        + ' M ' + x + ',' + y + ' L ' + (x + dir * 12) + ',' + (y + 2) + ' L ' + (x + dir * 18) + ',' + (y + 8)
        + ' M ' + x + ',' + y + ' L ' + (x + dir * 8) + ',' + (y + 10) + ' L ' + (x + dir * 12) + ',' + (y + 18)
        + '" fill="none" stroke="#4A4D52" stroke-width="0.45"/>';
    }
    s += marks(36, 48, -1);
    s += marks(64, 50, 1);
    s += '<path d="M 40,48 C 36,58 38,68 43,76 C 52,84 62,80 66,70 C 70,60 68,50 62,44 C 56,38 48,40 40,48 Z" fill="#CFD1D4"/>';
    s += '<path d="M 16,28 Q 30,22 44,29" fill="none" stroke="#B9BCC0" stroke-width="1.15"/>';
    s += '<path d="M 84,28 Q 70,22 56,29" fill="none" stroke="#B9BCC0" stroke-width="1.15"/>';
    [[34, 40], [42, 48], [50, 56], [58, 64], [66, 72]].forEach(function (p) {
      s += '<path d="M 16,' + (p[0] + 4) + ' Q 28,' + p[0] + ' 44,' + p[1] + '" fill="none" stroke="#B9BCC0" stroke-width="0.7"/>';
      s += '<path d="M 84,' + (p[0] + 4) + ' Q 72,' + p[0] + ' 56,' + p[1] + '" fill="none" stroke="#B9BCC0" stroke-width="0.7"/>';
    });
    if (kind === 'pna') {
      s += '<g filter="url(#pna-blur)">';
      s += '<ellipse cx="24" cy="66" rx="9" ry="6" fill="#B7BBC0"/>';
      s += '<ellipse cx="28" cy="74" rx="8" ry="6.5" fill="#C5C8CC"/>';
      s += '<ellipse cx="20" cy="76" rx="6" ry="5" fill="#AEB2B6"/>';
      s += '</g>';
      s += '<path d="M 16,80 C 20,74 22,68 24,62 C 26,58 28,56 30,54 M 22,70 C 26,68 30,66 34,64 M 21,74 C 26,76 30,80 33,84" fill="none" stroke="#1A1C1E" stroke-width="0.7" stroke-linecap="round"/>';
    } else {
      s += '<g filter="url(#tb-blur)">';
      s += '<ellipse cx="18" cy="32" rx="5" ry="3.5" fill="#A8ABAF"/>';
      s += '<ellipse cx="30" cy="22" rx="4" ry="3" fill="#C5C8CC"/>';
      s += '<ellipse cx="28" cy="34" rx="3.5" ry="2.6" fill="#B0B4B8"/>';
      s += '<ellipse cx="76" cy="24" rx="6" ry="4" fill="#A8ABAF"/>';
      s += '<ellipse cx="70" cy="30" rx="3" ry="2.2" fill="#B7BBC0"/>';
      s += '</g>';
      s += '<circle cx="22" cy="26" r="5" fill="#1C1E21" stroke="#F2F4F6" stroke-width="1.2"/>';
    }
    s += txt(12, 14, 'R', 5, 'middle', '#F2F4F6', '#050607');
    return s;
  }

  /* ---------- ECG ---------- */

  function ecgGrid(w, h) {
    var s = '';
    var x, y, major;
    for (x = 0; x <= w; x++) {
      major = x % 5 === 0;
      s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '" stroke="' + (major ? '#E8919B' : '#F5C6CB') + '" stroke-width="' + (major ? 0.22 : 0.08) + '"/>';
    }
    for (y = 0; y <= h; y++) {
      major = y % 5 === 0;
      s += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '" stroke="' + (major ? '#E8919B' : '#F5C6CB') + '" stroke-width="' + (major ? 0.22 : 0.08) + '"/>';
    }
    return s;
  }

  function normalBeat(x0) {
    var end = Math.min(x0 + 20, 124.5);
    return ' L ' + x0 + ',25'
      + ' Q ' + (x0 + 1.25) + ',23.5 ' + (x0 + 2.5) + ',25'
      + ' L ' + (x0 + 4) + ',25'
      + ' L ' + (x0 + 4.4) + ',26'
      + ' L ' + (x0 + 5) + ',13'
      + ' L ' + (x0 + 5.6) + ',28'
      + ' L ' + (x0 + 6) + ',25'
      + ' L ' + (x0 + 8) + ',25'
      + ' C ' + (x0 + 9.5) + ',25 ' + (x0 + 10.6) + ',22 ' + (x0 + 11) + ',22'
      + ' C ' + (x0 + 11.4) + ',22 ' + (x0 + 11.8) + ',25 ' + (x0 + 12) + ',25'
      + ' L ' + end + ',25';
  }

  function ecgNormal() {
    var d = 'M 1,25 L 2,25 L 2,15 L 7,15 L 7,25';
    [8, 28, 48, 68, 88, 108].forEach(function (x0) { d += normalBeat(x0); });
    var s = ecgGrid(125, 40);
    s += '<path d="' + d + '" fill="none" stroke="#1A1A1A" stroke-width="0.45"/>';
    s += txt(3, 6, 'Lead II', 3.8, 'start', '#1A1A1A', '#FFF5F6');
    s += txt(8.4, 13.2, '1 mV', 3.2, 'start', '#1A1A1A', '#FFF5F6');
    return s;
  }

  function fY(x) {
    return 25 + 0.55 * Math.sin(x * 1.7) + 0.35 * Math.sin(x * 2.9 + 1.2) + 0.2 * Math.sin(x * 4.1);
  }

  function fSeg(x1, x2) {
    var d = '';
    var x = x1;
    while (x < x2 - 0.2) {
      d += ' L ' + x.toFixed(2) + ',' + fY(x).toFixed(2);
      x += 0.65;
    }
    d += ' L ' + x2.toFixed(2) + ',' + fY(x2).toFixed(2);
    return d;
  }

  function qrsT(x0) {
    return ' L ' + (x0 + 4) + ',25'
      + ' L ' + (x0 + 4.4) + ',26'
      + ' L ' + (x0 + 5) + ',13'
      + ' L ' + (x0 + 5.6) + ',28'
      + ' L ' + (x0 + 6) + ',25'
      + ' L ' + (x0 + 8) + ',25'
      + ' C ' + (x0 + 9.5) + ',25 ' + (x0 + 10.6) + ',22 ' + (x0 + 11) + ',22'
      + ' C ' + (x0 + 11.4) + ',22 ' + (x0 + 11.8) + ',25 ' + (x0 + 12) + ',25';
  }

  function ecgAfib() {
    var Rs = [16, 30, 52, 63, 81, 107];
    var d = 'M 1,25 L 2,25 L 2,15 L 7,15 L 7,25';
    var cursor = 7;
    Rs.forEach(function (R) {
      var x0 = R - 5;
      d += fSeg(cursor, x0 + 4);
      d += qrsT(x0);
      cursor = x0 + 12;
    });
    d += fSeg(cursor, 124);
    var s = ecgGrid(125, 40);
    s += '<path d="' + d + '" fill="none" stroke="#1A1A1A" stroke-width="0.45"/>';
    s += txt(3, 6, 'Lead II', 3.8, 'start', '#1A1A1A', '#FFF5F6');
    s += txt(8.4, 13.2, '1 mV', 3.2, 'start', '#1A1A1A', '#FFF5F6');
    return s;
  }

  function stemiBeat(x0, by, elev, tAmp, rAmp) {
    var jy = by - elev;
    var ty = by - tAmp;
    return ' L ' + x0 + ',' + by
      + ' L ' + (x0 + 3.5) + ',' + by
      + ' L ' + (x0 + 4.1) + ',' + (by + 1.1)
      + ' L ' + (x0 + 4.7) + ',' + (by - rAmp)
      + ' L ' + (x0 + 5.2) + ',' + jy
      + ' C ' + (x0 + 7) + ',' + (jy - 1.1) + ' ' + (x0 + 8.8) + ',' + (ty - 0.3) + ' ' + (x0 + 10.2) + ',' + ty
      + ' C ' + (x0 + 12.2) + ',' + ty + ' ' + (x0 + 13.8) + ',' + by + ' ' + (x0 + 15.2) + ',' + by;
  }

  function ecgStemi() {
    var rows = [
      { name: 'V2', by: 22, elev: 4, t: 8, r: 3.4 },
      { name: 'V3', by: 44, elev: 3, t: 7, r: 3.6 },
      { name: 'V4', by: 66, elev: 2.2, t: 5.5, r: 4 }
    ];
    var s = ecgGrid(125, 80);
    rows.forEach(function (row, idx) {
      var d = 'M 16,' + row.by;
      if (idx === 0) d += ' L 17,' + row.by + ' L 17,' + (row.by - 10) + ' L 22,' + (row.by - 10) + ' L 22,' + row.by;
      [28, 48, 68, 88].forEach(function (x0) {
        d += stemiBeat(x0, row.by, row.elev, row.t, row.r);
      });
      d += ' L 124,' + row.by;
      s += '<path d="' + d + '" fill="none" stroke="#1A1A1A" stroke-width="0.45"/>';
      s += txt(2, row.by - 7, row.name, 3.8, 'start', '#1A1A1A', '#FFF5F6');
    });
    s += txt(100, 8, '1 mV', 3.2, 'start', '#1A1A1A', '#FFF5F6');
    return s;
  }

  /* ---------- fundus ---------- */

  function fundusBase(prefix) {
    var s = '<defs><radialGradient id="' + prefix + '-ret" cx="62%" cy="50%" r="70%">'
      + '<stop offset="0" stop-color="#D2643C"/><stop offset="1" stop-color="#9E3A20"/></radialGradient></defs>';
    s += '<circle cx="50" cy="50" r="46" fill="url(#' + prefix + '-ret)"/>';
    s += '<circle cx="30" cy="50" r="7" fill="#F4D29A" stroke="#E2B56A" stroke-width="0.35"/>';
    s += '<circle cx="30" cy="50" r="2.5" fill="#FBEFD6"/>';
    function arcade(d, color, w) {
      return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>';
    }
    s += arcade('M 34,46 C 42,30 54,26 72,32', '#7D1F1F', 1.35);
    s += arcade('M 34,54 C 42,70 54,74 72,68', '#7D1F1F', 1.35);
    s += arcade('M 26,46 C 16,32 10,28 6,36', '#7D1F1F', 1.25);
    s += arcade('M 26,54 C 16,68 10,72 6,64', '#7D1F1F', 1.25);
    s += arcade('M 35,45 C 44,32 56,30 70,36', '#C7372F', 0.85);
    s += arcade('M 35,55 C 44,68 56,70 70,64', '#C7372F', 0.85);
    s += arcade('M 25,45 C 16,34 12,32 8,38', '#C7372F', 0.8);
    s += arcade('M 25,55 C 16,66 12,68 8,62', '#C7372F', 0.8);
    s += '<circle cx="62" cy="50" r="8" fill="#A8452E"/>';
    s += '<circle cx="62" cy="50" r="1.15" fill="#F8E2C8"/>';
    return s;
  }

  function fundusDr() {
    var s = fundusBase('fdr');
    s += '<defs><filter id="fdr-cw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7"/></filter></defs>';
    [[44, 58], [52, 64], [58, 70], [40, 66], [70, 58], [48, 40], [36, 62]].forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 2 ? 1.45 : 1.05) + '" fill="#7A1A12"/>';
    });
    [[46, 46], [68, 52], [38, 56], [74, 46], [56, 74]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="0.85" fill="#9E2420"/>';
    });
    [[54, 42], [58, 40], [66, 42], [70, 48], [70, 54], [66, 60], [58, 62], [54, 58], [52, 50]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="0.7" fill="#F2E08A"/>';
    });
    s += '<g filter="url(#fdr-cw)"><ellipse cx="72" cy="36" rx="3.2" ry="2.2" fill="#F7F4F0" opacity="0.9"/>';
    s += '<ellipse cx="46" cy="72" rx="2.8" ry="2" fill="#F7F4F0" opacity="0.85"/></g>';
    s += '<path d="M 30,43 C 27,37 24,34 22,31 M 28,36 L 25,33 M 30,43 C 33,36 36,33 35,29 M 34,35 L 37,32 M 30,43 C 36,39 40,37 43,35" fill="none" stroke="#C7372F" stroke-width="0.42"/>';
    return s;
  }

  /* ---------- hilum, pylorus, skin ---------- */

  function hilum() {
    var s = '';
    s += '<path d="M 58,8 C 74,6 84,16 84,32 C 90,50 90,72 82,88 C 72,100 52,102 38,96 C 22,90 14,76 16,60 C 12,44 16,28 14,18 C 18,8 32,6 46,8 C 52,8 54,8 58,8 Z" fill="#F4EDE4" stroke="#C9B8A4" stroke-width="0.6"/>';
    s += '<path d="M 18,44 C 30,42 44,46 52,44" fill="none" stroke="#C9B8A4" stroke-width="0.45"/>';
    s += '<path d="M 72,26 C 60,40 50,62 40,96" fill="none" stroke="#C9B8A4" stroke-width="0.45"/>';
    s += '<path d="M 30,14 C 26,24 28,34 34,40" fill="none" stroke="#8A7A5C" stroke-width="0.7"/>';
    s += '<path d="M 46,16 C 58,16 66,22 68,32" fill="none" stroke="#8A7A5C" stroke-width="0.65"/>';
    s += '<path d="M 22,40 C 30,36 42,38 46,44 L 46,52 C 40,56 28,56 22,50 Z" fill="#2E5EAA"/>';
    s += '<path d="M 28,42 C 34,40 40,42 44,46" fill="none" stroke="#9BB6E0" stroke-width="0.7"/>';
    s += '<path d="M 30,58 C 36,54 46,55 48,60 L 46,68 C 40,72 30,70 28,64 Z" fill="#C0392B"/>';
    s += '<path d="M 46,66 C 52,63 60,65 62,70 L 58,76 C 52,78 46,75 46,70 Z" fill="#C0392B"/>';
    s += '<path d="M 54,25 C 44,24 43,36 54,35" fill="none" stroke="#EFE6D2" stroke-width="2.3"/>';
    s += '<path d="M 52,27 C 46,26.6 45.6,33.4 52,33" fill="none" stroke="#2A2420" stroke-width="2.2"/>';
    s += '<path d="M 58,44 C 52,46 52,54 58,54" fill="none" stroke="#E7DCC8" stroke-width="1.5"/>';
    s += '<path d="M 56.5,46 C 53,47 53,52 56.5,52" fill="none" stroke="#3A322C" stroke-width="1.5"/>';
    s += chip(2, 2, 36, 6.2, 'Right lung, medial');
    s += txt(14, 16, 'Ant', 3.2);
    s += txt(86, 16, 'Post', 3.2);
    s += leader(70, 28, 56, 30);
    s += txt(76, 27, 'RUL', 3.3);
    s += leader(16, 36, 24, 44);
    s += txt(12, 34, 'PA', 3.3);
    s += leader(18, 70, 32, 62);
    s += txt(14, 74, 'PV', 3.3);
    s += txt(70, 50, 'BI', 3);
    return s;
  }

  function pyloric() {
    var outer = 'M 3,47 C 16,44 34,44 46,45 C 54,38 64,37 74,41 C 84,45 92,47 98,50 L 98,58 C 92,61 84,63 74,66 C 64,69 54,67 46,63 C 34,64 16,64 3,60 Z';
    var lumen = 'M 3,49.2 C 18,47.6 34,47.6 46,49.4 C 54,51.2 60,51.3 80,51.3 C 88,50.2 94,49 98,48.6 L 98,56.2 C 92,58.2 86,52.5 80,52.5 C 60,52.5 54,55.2 46,57.2 C 34,59.2 18,59.2 3,57.4 Z';
    var s = '<defs><clipPath id="pyl-wall"><path fill-rule="evenodd" d="' + outer + ' ' + lumen + '"/></clipPath></defs>';
    s += '<path d="' + outer + '" fill="#C9705F"/>';
    s += '<path d="' + lumen + '" fill="#F7F1EA"/>';
    s += '<g clip-path="url(#pyl-wall)" stroke="#A85A4C" stroke-width="0.28">';
    var i;
    for (i = 0; i < 18; i++) {
      s += '<line x1="' + (50 + i * 2.2) + '" y1="34" x2="' + (46 + i * 2.2) + '" y2="72"/>';
    }
    s += '</g>';
    s += '<path d="' + lumen + '" fill="none" stroke="#E9A9A0" stroke-width="0.55"/>';
    s += '<path d="M 8,51 C 14,49.5 18,53 24,51.5 C 30,50 34,54 40,52" fill="none" stroke="#D98980" stroke-width="0.45"/>';
    s += '<path d="M 8,54.5 C 14,53 20,56.5 28,55 C 34,53.5 38,56 44,55" fill="none" stroke="#D98980" stroke-width="0.4"/>';
    s += chip(2, 2, 28, 6.2, 'Longitudinal');
    s += txt(24, 42, 'Antrum', 3.4);
    s += txt(66, 34, 'Pylorus', 3.4);
    s += txt(90, 44, 'Duodenum', 3.2);
    s += leader(78, 30, 74, 50);
    s += txt(86, 29, 'channel', 3.1);
    return s;
  }

  function skinEpidermis(y0) {
    return '<rect x="0" y="' + y0 + '" width="100" height="8" fill="#F8E6DC"/>'
      + '<rect x="0" y="' + (y0 + 8) + '" width="100" height="14" fill="#F4C7B4"/>'
      + '<rect x="0" y="' + (y0 + 20) + '" width="100" height="5" fill="#E7B39A"/>';
  }

  function collagen(y0, y1) {
    var s = '<rect x="0" y="' + y0 + '" width="100" height="' + (y1 - y0) + '" fill="#F6D0DA"/>';
    var y;
    for (y = y0 + 3; y < y1; y += 4.2) {
      s += '<path d="M 0,' + y + ' C 18,' + (y - 1.4) + ' 36,' + (y + 1.5) + ' 54,' + y + ' C 72,' + (y - 1.2) + ' 86,' + (y + 1) + ' 100,' + y + '" fill="none" stroke="#E7A8B6" stroke-width="0.4"/>';
    }
    return s;
  }

  function bccHisto() {
    var nest = 'M 44,36 L 40,40 C 34,46 32,54 36,62 C 40,68 50,70 60,66 C 68,60 70,50 64,42 C 58,36 54,34 50,33 Z';
    var cleft = 'M 34,42 C 26,48 24,58 30,66 C 36,72 50,74 62,70 C 72,64 74,50 66,42 C 58,36 44,38 34,42 Z';
    var s = '<defs><radialGradient id="bcc-pearl" cx="38%" cy="32%" r="68%"><stop offset="0" stop-color="#FFF8F4"/><stop offset="0.5" stop-color="#F0CBBE"/><stop offset="1" stop-color="#E2A898"/></radialGradient></defs>';
    s += collagen(40, 72);
    s += skinEpidermis(14);
    s += '<path d="' + cleft + '" fill="#FFFcf7"/>';
    s += '<path d="' + nest + '" fill="#6B4A9A"/>';
    [[50, 42, 90], [46, 40, 80], [42, 44, 60], [36, 52, 20], [34, 60, 0], [38, 66, -30], [46, 68, -60], [56, 68, -90], [64, 62, 160], [66, 52, 130], [62, 44, 110]].forEach(function (n) {
      s += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="1.7" ry="0.75" fill="#2E1A52" transform="rotate(' + n[2] + ' ' + n[0] + ' ' + n[1] + ')"/>';
    });
    [[48, 50], [52, 56], [46, 60], [54, 64], [50, 68], [44, 54], [58, 52]].forEach(function (n) {
      s += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="1.15" ry="0.8" fill="#3A2468"/>';
    });
    var nest2 = 'M 78,48 C 74,52 73,60 76,66 C 80,70 88,68 90,62 C 91,54 86,48 82,47 Z';
    s += '<path d="M 74,50 C 70,56 70,66 76,70 C 84,74 94,68 94,60 C 93,52 86,48 74,50 Z" fill="#FFFcf7"/>';
    s += '<path d="' + nest2 + '" fill="#6B4A9A"/>';
    s += '<ellipse cx="40" cy="86" rx="18.2" ry="10.2" fill="#C48478"/>';
    s += '<ellipse cx="40" cy="86" rx="15.2" ry="8" fill="url(#bcc-pearl)" stroke="#FFF6F2" stroke-width="0.7"/>';
    s += '<path d="M 28,84 C 34,81 42,86 50,82 M 30,88 C 38,85 46,91 54,86 M 34,80 C 42,82 50,78 56,81 M 36,90 C 44,88 50,92 56,89" fill="none" stroke="#A32020" stroke-width="0.55" stroke-linecap="round"/>';
    s += chip(2, 2, 16, 6, 'H&amp;E');
    s += chip(62, 74, 22, 5.6, 'Clinical');
    return s;
  }

  function melanomaHisto() {
    var s = collagen(34, 72);
    s += skinEpidermis(6);
    var i;
    for (i = 8; i <= 92; i += 4.2) {
      s += '<ellipse cx="' + i + '" cy="28" rx="1.05" ry="0.7" fill="#4B2C82"/>';
    }
    [[42, 28], [36, 28.5], [48, 28]].forEach(function (c) {
      s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="2.1" ry="1.5" fill="#6B3A1B" stroke="#3A2418" stroke-width="0.2"/>';
    });
    [[58, 12], [70, 18], [28, 16]].forEach(function (c) {
      s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="1.9" ry="1.45" fill="#5C3317" stroke="#2A1A10" stroke-width="0.2"/>';
      s += '<circle cx="' + (c[0] + 0.4) + '" cy="' + c[1] + '" r="0.45" fill="#1A1A1A"/>';
    });
    s += '<path d="M 40,44 C 36,48 36,60 42,64 C 50,70 60,64 60,54 C 60,46 52,42 46,42 Z" fill="#5C3317"/>';
    [[44, 50, '#3A2418'], [50, 48, '#1A1A1A'], [52, 56, '#8E3A4A'], [46, 58, '#6B3A1B'], [56, 52, '#4A5568']].forEach(function (c) {
      s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="1.5" fill="' + c[2] + '"/>';
    });
    s += '<defs><clipPath id="mel-skin"><path d="M 16,86 C 20,78 26,82 32,76 C 40,74 38,84 46,78 C 54,74 52,88 60,84 C 68,80 66,92 72,94 C 60,100 36,100 24,96 C 14,92 12,90 16,86 Z"/></clipPath></defs>';
    s += '<path d="M 16,86 C 20,78 26,82 32,76 C 40,74 38,84 46,78 C 54,74 52,88 60,84 C 68,80 66,92 72,94 C 60,100 36,100 24,96 C 14,92 12,90 16,86 Z" fill="#C4A574" stroke="#3A2418" stroke-width="0.6"/>';
    s += '<g clip-path="url(#mel-skin)">';
    s += '<ellipse cx="30" cy="86" rx="8" ry="5" fill="#3A2418"/>';
    s += '<ellipse cx="48" cy="82" rx="7" ry="4" fill="#1A1A1A"/>';
    s += '<ellipse cx="58" cy="90" rx="8" ry="4" fill="#8E3A4A"/>';
    s += '<ellipse cx="40" cy="92" rx="6" ry="3.5" fill="#4A5568"/>';
    s += '<ellipse cx="36" cy="80" rx="4" ry="2.5" fill="#6B3A1B"/>';
    s += '</g>';
    s += chip(2, 2, 16, 5.6, 'H&amp;E');
    s += chip(74, 74, 22, 5.4, 'Clinical');
    return s;
  }

  var SVG = {
    normalSmear: diagram(normalSmear(), '0 0 100 100', 'Normal peripheral blood smear', '#F7EFEA'),
    sickleSmear: diagram(sickleSmear(), '0 0 100 100', 'Sickle cell blood smear', '#F7EFEA'),
    malariaSmear: diagram(malariaSmear(), '0 0 100 100', 'Malaria thin smear with ring forms', '#F7EFEA'),
    ironSmear: diagram(ironSmear(), '0 0 100 100', 'Iron deficiency blood smear', '#F7EFEA'),
    gramNeg: diagram(gramNeg(), '0 0 100 100', 'Gram-negative rods', '#F5E6EA'),
    bccHisto: diagram(bccHisto(), '0 0 100 100', 'Basal cell carcinoma, clinical papule and histology'),
    melanomaHisto: diagram(melanomaHisto(), '0 0 100 100', 'Melanoma, clinical lesion and histology'),
    pnaFilm: diagram(cxr('pna'), '0 0 100 100', 'PA chest radiograph schematic, right lower lobe opacity', '#050607'),
    tbFilm: diagram(cxr('tb'), '0 0 100 100', 'PA chest radiograph schematic, apical cavity', '#050607'),
    fundusNormal: diagram(fundusBase('fn'), '0 0 100 100', 'Normal fundus, disc and temporal macula'),
    fundusDr: diagram(fundusDr(), '0 0 100 100', 'Diabetic retinopathy with neovascularization of the disc'),
    ecgNormal: diagram(ecgNormal(), '0 0 125 40', 'Lead II sinus rhythm at 25 millimeters per second', '#FFF5F6'),
    ecgAfib: diagram(ecgAfib(), '0 0 125 40', 'Lead II atrial fibrillation', '#FFF5F6'),
    ecgStemi: diagram(ecgStemi(), '0 0 125 80', 'Anterior ST elevation in leads V2, V3, and V4', '#FFF5F6'),
    heartAnt: diagram(heartAnt(), '0 0 100 100', 'Anterior heart with aorta, pulmonary trunk, and venae cavae'),
    hilum: diagram(hilum(), '0 0 100 100', 'Mediastinal surface of the right lung'),
    pyloric: diagram(pyloric(), '0 0 100 100', 'Longitudinal section of the pylorus'),
    brainSag: diagram(brainSag(), '0 0 100 100', 'Median sagittal brain'),
    brainCoronal: diagram(brainCoronal(), '0 0 100 100', 'Coronal brain section at the thalami')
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
          caption: 'Upper panel is the H and E pattern: a basaloid nest hanging from the epidermis, peripheral palisading, and a retraction cleft. The lower panel is the clinical papule: pearly, with a rolled border and telangiectasia.',
          pins: [
            { id: 'a', x: 50, y: 56, label: 'Tumor nest', detail: 'Basaloid cells in a dermal nest. BCC is locally invasive and rarely metastasizes.' },
            { id: 'b', x: 50, y: 42, label: 'Peripheral palisade', detail: 'Nuclei line up along the nest border.' },
            { id: 'c', x: 30, y: 58, label: 'Retraction cleft', detail: 'A pale gap between the nest and the stroma is a processing artifact that supports BCC.' }
          ]
        }),
        specimen('h-melanoma', 'Melanoma — histology (schematic)', drawn(SVG.melanomaHisto), {
          caption: 'Upper panel is the H and E pattern: atypical melanocytes at the basal layer, cells higher in the epidermis, and a dermal nest. The lower panel is the clinical lesion: asymmetric, with an irregular border and more than one color.',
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
            { id: 'a', x: 30, y: 50, label: 'Optic disc', detail: 'A round disc with a smaller central cup. A healthy cup-to-disc ratio is about 0.3.' },
            { id: 'b', x: 62, y: 50, label: 'Macula', detail: 'The darker spot temporal to the disc, level with the disc, not below it.' }
          ]
        }),
        specimen('e-dr', 'Diabetic fundus (schematic)', drawn(SVG.fundusDr), {
          caption: 'Schematic fundus. Dot-blot hemorrhages, microaneurysms, and hard exudates sit in the retina. Fine neovascular fronds arise on the disc.',
          pins: [
            { id: 'a', x: 52, y: 64, label: 'Blot hemorrhage', detail: 'A red round hemorrhage. Dot-blot hemorrhages and microaneurysms mark nonproliferative disease.' },
            { id: 'b', x: 30, y: 42, label: 'Neovascular frond', detail: 'A tuft of fine new vessels on the disc. Neovascularization defines proliferative diabetic retinopathy.' }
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
      subtitle: 'Tracings at 25 mm/s. Pins sit on the named wave, or on the fibrillatory baseline between beats.',
      specimens: [
        specimen('c-nsr', 'Normal sinus rhythm (schematic)', drawn(SVG.ecgNormal), {
          pins: [
            { id: 'a', x: 7.4, y: 58.8, label: 'P wave', detail: 'The small rounded bump of atrial depolarization before each QRS.' },
            { id: 'b', x: 26.4, y: 32.5, label: 'QRS complex', detail: 'The tall narrow spike of ventricular depolarization.' },
            { id: 'c', x: 47.2, y: 55, label: 'T wave', detail: 'The broader rounded bump of ventricular repolarization after the QRS.' }
          ]
        }),
        specimen('c-af', 'Atrial fibrillation (schematic)', drawn(SVG.ecgAfib), {
          pins: [
            { id: 'a', x: 33.6, y: 63.4, label: 'Fibrillatory baseline', detail: 'An undulating line on the same tracing, with no discrete P wave.' },
            { id: 'b', x: 41.6, y: 32.5, label: 'Irregular QRS', detail: 'Ventricular spikes separated by unequal intervals.' }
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
            { id: 'a', x: 42.6, y: 51.3, label: 'Elevated ST segment', detail: 'After the QRS, the tracing stays above the baseline instead of returning to it. Elevation in contiguous leads V2 to V4 suggests LAD occlusion.' }
          ]
        })
      ],
      compares: [
        ['c-nsr', 'c-af', 'Sinus rhythm versus atrial fibrillation', 'Sinus rhythm has a P wave before each QRS and a steady interval. Fibrillation has a wavy baseline and unequal QRS spacing.'],
        ['c-nsr', 'c-stemi', 'Isoelectric ST versus ST elevation', 'In V2 to V4 the ST segment stays above the baseline after the QRS. The sinus tracing returns to the baseline.']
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
      subtitle: 'Anterior heart and the right hilum, plus a licensed infarct illustration. Chamber names are not printed on the heart.',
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
            { id: 'a', x: 49, y: 30, label: 'RUL bronchus', detail: 'The right upper-lobe bronchus is eparterial: it sits above the pulmonary artery.' },
            { id: 'b', x: 34, y: 46, label: 'Pulmonary artery', detail: 'On the right, the artery is anterior to the main bronchus and below the upper-lobe bronchus.' },
            { id: 'c', x: 38, y: 63, label: 'Pulmonary vein', detail: 'The veins are the most anterior and inferior hilar structures, and they carry oxygenated blood.' }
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
            { id: 'a', x: 66, y: 45, label: 'Thick pyloric muscle', detail: 'A hypertrophied pyloric ring. Infants 3 to 12 weeks old can present with projectile nonbilious vomiting and a palpable olive.' }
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
      subtitle: 'Sagittal and coronal sections. Deep gray, ventricles, and the posterior fossa are separate shapes.',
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
            { id: 'a', x: 43, y: 51, label: 'Thalamus', detail: 'Paired deep gray beside the third ventricle. It relays sensory pathways to the cortex.' },
            { id: 'b', x: 57, y: 51, label: 'Opposite thalamus', detail: 'The matching nucleus on the other side of the midline ventricle.' },
            { id: 'c', x: 50, y: 80, label: 'Midbrain', detail: 'The cerebral peduncles continue the midbrain below this cut, outside the hemispheres.' }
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
            { id: 'a', x: 40, y: 36, label: 'Lateral ventricle', detail: 'The CSF space in the cerebral hemisphere, above the thalamus on this cut.' },
            { id: 'b', x: 50, y: 50, label: 'Third ventricle', detail: 'The midline slit between the thalami. It drains through the cerebral aqueduct.' }
          ]
        })
      ],
      compares: [
        ['b-sag', 'b-coronal', 'Sagittal section versus coronal section', 'The sagittal diagram shows the corpus callosum and thalamus, with the cerebellum and brainstem below the tentorium. The coronal diagram shows paired thalami, both lateral ventricles, the third ventricle, and the cerebral peduncles.']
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
