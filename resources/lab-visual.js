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

  function diagram(inner, vb, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 100 100') + '" role="img" aria-label="' + (label || 'Schematic diagram') + '">' + inner + '</svg>';
  }

  function chip(x, y, text) {
    var w = Math.max(16, text.length * 1.72 + 2.4);
    return '<g font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif">' +
      '<rect x="' + x + '" y="' + (y - 3.15) + '" width="' + w.toFixed(1) + '" height="4.5" rx="1.15" fill="#1F6F68"/>' +
      '<text x="' + (x + 1.2) + '" y="' + (y + 0.15) + '" fill="#FAF8F3" font-size="2.55" font-weight="600">' + text + '</text></g>';
  }

  function sideMarks() {
    return '<text x="3.2" y="6.2" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.15" font-weight="600" stroke="#FAF8F3" stroke-width="0.55" paint-order="stroke">Pt R</text>' +
      '<text x="96.8" y="6.2" text-anchor="end" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.15" font-weight="600" stroke="#FAF8F3" stroke-width="0.55" paint-order="stroke">Pt L</text>';
  }

  function plate() {
    return '<rect width="100" height="100" fill="#FAF8F3"/>';
  }

  var RBC_POS = [
    [14, 14], [28, 16], [44, 14], [58, 18], [74, 14], [88, 20],
    [12, 32], [46, 30], [60, 34], [86, 36],
    [14, 48], [48, 46], [64, 52], [84, 50],
    [16, 66], [34, 68], [52, 70], [68, 66], [86, 68],
    [22, 84], [40, 86], [58, 84], [74, 86], [90, 82],
    [36, 36], [70, 44]
  ];

  function rbcGradient(id, pallorFrac) {
    var p = Math.round(pallorFrac * 100);
    return '<radialGradient id="' + id + '" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="#F6D5D5"/>' +
      '<stop offset="' + p + '%" stop-color="#F6D5D5"/>' +
      '<stop offset="' + Math.min(100, p + 16) + '%" stop-color="#E8A4A4"/>' +
      '<stop offset="100%" stop-color="#E8A4A4"/></radialGradient>';
  }

  function rbc(cx, cy, r, gid) {
    var j = ((((cx * 7 + cy * 3) % 5) - 2) * 0.12);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + j).toFixed(2) + '" fill="url(#' + gid + ')" stroke="#B86B6B" stroke-width="0.3"/>';
  }

  function lymphocyte(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="7.5" fill="#BFD8F0" stroke="#7E9BB8" stroke-width="0.35"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="6.7" fill="#5B3F8C"/>';
  }

  function neutrophil(cx, cy) {
    var lobes = [[-3.2, -1.2, 2.5], [0.2, -2.4, 2.3], [3.4, -0.6, 2.4], [1.2, 2.2, 2.1]];
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#F4D5D8" stroke="#C48A90" stroke-width="0.35"/>';
    lobes.forEach(function (L) {
      s += '<ellipse cx="' + (cx + L[0]) + '" cy="' + (cy + L[1]) + '" rx="' + L[2] + '" ry="' + (L[2] * 0.82) + '" fill="#5B3F8C"/>';
    });
    return s;
  }

  function platelets(pts) {
    return pts.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#8E6BB8"/>';
    }).join('');
  }

  function fieldCells(gid, skipNear) {
    var s = '';
    RBC_POS.forEach(function (p) {
      var blocked = skipNear.some(function (q) {
        var dx = p[0] - q[0], dy = p[1] - q[1];
        return dx * dx + dy * dy < q[2] * q[2];
      });
      if (!blocked) s += rbc(p[0], p[1], 7, gid);
    });
    return s;
  }

  function sicklePath(x, y, rot) {
    return '<path d="M -7,0 C -4,-2.3 4,-2.3 7,0 C 4,1.15 -4,1.15 -7,0 Z" fill="#A33B3B" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"/>';
  }

  function targetCell(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#E8A4A4" stroke="#B86B6B" stroke-width="0.45"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4.3" fill="#F6D5D5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="1.45" fill="#A33B3B"/>';
  }

  function malariaRing(cx, cy, angles) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="none" stroke="#6B3FA0" stroke-width="0.5"/>';
    angles.forEach(function (a) {
      var rad = a * Math.PI / 180;
      s += '<circle cx="' + (cx + Math.cos(rad) * 2.5).toFixed(2) + '" cy="' + (cy + Math.sin(rad) * 2.5).toFixed(2) + '" r="0.62" fill="#6B3FA0"/>';
    });
    return s;
  }

  function ecgGrid() {
    var s = '<rect width="125" height="40" fill="#FFF6F7"/>';
    var x, y;
    for (x = 0; x <= 125; x++) {
      var major = x % 5 === 0;
      s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="40" stroke="' + (major ? '#E8919B' : '#F5C6CB') + '" stroke-width="' + (major ? 0.25 : 0.1) + '"/>';
    }
    for (y = 0; y <= 40; y++) {
      var majorY = y % 5 === 0;
      s += '<line x1="0" y1="' + y + '" x2="125" y2="' + y + '" stroke="' + (majorY ? '#E8919B' : '#F5C6CB') + '" stroke-width="' + (majorY ? 0.25 : 0.1) + '"/>';
    }
    return s;
  }

  function leadLabel(text) {
    return '<text x="1.4" y="3.5" fill="#1A1A1A" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.5" font-weight="600">' + text + '</text>';
  }

  function calPulse() {
    return 'M 1.5,25 L 1.5,15 L 6.5,15 L 6.5,25 ';
  }

  function nsrBeat(x0) {
    return 'M ' + x0 + ',25 Q ' + (x0 + 1.25) + ',23.5 ' + (x0 + 2.5) + ',25 L ' + (x0 + 4) + ',25 L ' + (x0 + 4.4) + ',26 L ' + (x0 + 5) + ',13 L ' + (x0 + 5.6) + ',28 L ' + (x0 + 6) + ',25 L ' + (x0 + 8) + ',25 C ' + (x0 + 9.5) + ',25 ' + (x0 + 10.6) + ',22 ' + (x0 + 11) + ',22 C ' + (x0 + 11.4) + ',22 ' + (x0 + 11.8) + ',25 ' + (x0 + 12) + ',25 L ' + (x0 + 20) + ',25';
  }

  function trace(d) {
    return '<path d="' + d + '" fill="none" stroke="#1A1A1A" stroke-width="0.48" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  function normalEcg() {
    var d = calPulse();
    [10, 30, 50, 70, 90].forEach(function (x0) { d += nsrBeat(x0); });
    d += ' L 123,25';
    return ecgGrid() + leadLabel('II') + trace(d);
  }

  function afibWave(x) {
    var a = 0.55 + 0.35 * Math.sin(x * 0.63);
    return 25 + a * Math.sin(x * 1.75) + 0.32 * Math.sin(x * 2.85 + 0.8);
  }

  function afibEcg() {
    var starts = [11, 25, 47, 58, 76, 102];
    var pts = [];
    var x;
    for (x = 8; x <= 123; x += 0.45) {
      var onQrs = false;
      var y = afibWave(x);
      for (var i = 0; i < starts.length; i++) {
        var x0 = starts[i];
        if (x >= x0 + 4 && x <= x0 + 6.05) {
          onQrs = true;
          var u = x - x0;
          if (u < 4.4) y = 25 + (u - 4) / 0.4 * 1;
          else if (u < 5) y = 26 + (u - 4.4) / 0.6 * (13 - 26);
          else if (u < 5.6) y = 13 + (u - 5) / 0.6 * (28 - 13);
          else y = 28 + (u - 5.6) / 0.4 * (25 - 28);
        }
      }
      pts.push(x.toFixed(2) + ',' + y.toFixed(2));
    }
    var d = calPulse() + 'L 8,25 L ' + pts.join(' L ');
    return ecgGrid() + leadLabel('II') + trace(d);
  }

  function stemiBeat(x0) {
    return 'M ' + x0 + ',25 Q ' + (x0 + 1.1) + ',23.8 ' + (x0 + 2.2) + ',25 L ' + (x0 + 3.8) + ',25 L ' + (x0 + 4.35) + ',21.6 L ' + (x0 + 5.05) + ',22 C ' + (x0 + 6.3) + ',16.6 ' + (x0 + 8.6) + ',16.4 ' + (x0 + 10.4) + ',17.6 C ' + (x0 + 12.4) + ',19 ' + (x0 + 14.2) + ',25 ' + (x0 + 15.4) + ',25 L ' + (x0 + 20) + ',25';
  }

  function stemiEcg() {
    var d = calPulse();
    [12, 32, 52, 72].forEach(function (x0) { d += stemiBeat(x0); });
    d += ' L 122,25';
    return ecgGrid() + leadLabel('V3') + trace(d);
  }

  function chestFilm(kind) {
    var s = '<rect width="100" height="100" fill="#050607"/>' +
      '<defs>' +
      '<filter id="' + kind + '-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.25"/></filter>' +
      '</defs>' +
      '<path d="M8,20 C6,28 6,48 8,72 C12,88 24,94 50,94 C76,94 88,88 92,72 C94,48 94,28 92,20 C78,14 68,12 60,14 L56,10 L44,10 L40,14 C32,12 22,14 8,20 Z" fill="#6B6E72"/>' +
      '<path d="M16,30 C14,40 14,54 16,66 C18,74 26,78 36,76 C42,74 44,64 44,52 C44,40 40,32 32,28 C24,26 18,26 16,30 Z" fill="#1C1E21"/>' +
      '<path d="M56,30 C58,40 56,52 56,64 C56,74 64,80 74,78 C82,76 86,68 86,56 C86,42 82,32 74,28 C66,26 58,26 56,30 Z" fill="#1C1E21"/>' +
      '<path d="M18,74 C24,70 32,69 40,72" fill="none" stroke="#6B6E72" stroke-width="1.1"/>' +
      '<path d="M60,76 C68,72 78,72 86,78" fill="none" stroke="#6B6E72" stroke-width="1.1"/>' +
      '<rect x="48" y="16" width="4" height="16" rx="1.2" fill="#141618"/>' +
      '<path d="M48,32 L42,36 M52,32 L58,36" fill="none" stroke="#141618" stroke-width="1.1" stroke-linecap="round"/>';
    var rib;
    for (rib = 0; rib < 8; rib++) {
      var y = 36 + rib * 5.2;
      s += '<path d="M16,' + (y + 3).toFixed(1) + ' C24,' + (y - 2).toFixed(1) + ' 34,' + (y - 1).toFixed(1) + ' 43,' + (y + 2).toFixed(1) + '" fill="none" stroke="#B9BCC0" stroke-width="0.85" stroke-linecap="round"/>';
      s += '<path d="M57,' + (y + 2.4).toFixed(1) + ' C66,' + (y - 1.4).toFixed(1) + ' 76,' + (y - 2).toFixed(1) + ' 86,' + (y + 2.6).toFixed(1) + '" fill="none" stroke="#B9BCC0" stroke-width="0.85" stroke-linecap="round"/>';
    }
    s += '<path d="M18,26 C28,20 40,19 46,22" fill="none" stroke="#B9BCC0" stroke-width="1.15" stroke-linecap="round"/>' +
      '<path d="M54,22 C62,19 74,20 84,26" fill="none" stroke="#B9BCC0" stroke-width="1.15" stroke-linecap="round"/>' +
      '<path d="M30,40 C26,46 24,52 28,58 M32,42 C36,48 34,54 30,60 M34,44 L30,56" fill="none" stroke="#4A4D52" stroke-width="0.45" stroke-linecap="round"/>' +
      '<path d="M70,40 C74,48 76,54 72,60 M68,42 C64,50 66,56 70,62 M66,44 L70,56" fill="none" stroke="#4A4D52" stroke-width="0.45" stroke-linecap="round"/>' +
      '<path d="M40,50 C40,44 46,42 50,46 C56,42 64,46 68,54 C72,64 70,76 64,82 C56,88 46,84 42,76 C38,68 38,58 40,50 Z" fill="#CFD1D4"/>' +
      '<circle cx="74" cy="86" r="3.6" fill="#050607"/>' +
      '<text x="8" y="16" fill="#E8E6E1" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.3" font-weight="600">Pt R</text>' +
      '<text x="92" y="16" text-anchor="end" fill="#E8E6E1" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.3" font-weight="600">Pt L</text>';
    if (kind === 'pna') {
      s += '<g filter="url(#pna-blur)">' +
        '<path d="M17,58 C20,54 30,53 36,58 C38,66 36,74 30,77 C22,79 16,74 16,66 Z" fill="#A8ABAF"/>' +
        '</g>' +
        '<path d="M22,62 C26,66 24,72 28,76 M20,68 C24,70 27,66 32,70 M24,64 L27,74" fill="none" stroke="#2A2C30" stroke-width="0.8" stroke-linecap="round"/>';
    } else {
      s += '<g filter="url(#tb-blur)">' +
        '<circle cx="18" cy="30" r="4.2" fill="#8E9298"/>' +
        '<circle cx="27" cy="24" r="2.6" fill="#9AA0A6"/>' +
        '<circle cx="16" cy="22" r="2.2" fill="#8B9096"/>' +
        '<circle cx="74" cy="22" r="3.4" fill="#A8ABAF"/>' +
        '<circle cx="80" cy="28" r="2.4" fill="#969BA2"/>' +
        '</g>' +
        '<circle cx="22" cy="26" r="5" fill="#1C1E21" stroke="#F2F3F4" stroke-width="1.2"/>' +
        '<circle cx="22" cy="26" r="3.1" fill="#0A0C0E"/>';
    }
    return s;
  }

  function vesselArc(d, color, w) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function fundusBase(id) {
    return '<defs>' +
      '<radialGradient id="' + id + '-bg" cx="62%" cy="50%" r="68%">' +
      '<stop offset="0%" stop-color="#D2643C"/><stop offset="100%" stop-color="#9E3A20"/></radialGradient>' +
      '<filter id="' + id + '-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="0.7"/></filter>' +
      '</defs>' +
      '<circle cx="50" cy="50" r="46" fill="url(#' + id + '-bg)"/>' +
      '<circle cx="30" cy="50" r="7" fill="#F4D29A"/>' +
      '<circle cx="30" cy="50" r="2.5" fill="#FBEFD6"/>' +
      vesselArc('M30,50 C34,42 40,34 48,28 C54,24 58,30 52,36', '#7D1F1F', 1.3) +
      vesselArc('M30,50 C36,44 44,36 52,32', '#C7372F', 0.9) +
      vesselArc('M30,50 C36,56 44,66 54,74 C60,78 66,70 58,64', '#7D1F1F', 1.3) +
      vesselArc('M30,50 C38,58 46,66 56,70', '#C7372F', 0.9) +
      vesselArc('M30,50 C26,42 20,36 16,32', '#7D1F1F', 1.3) +
      vesselArc('M30,50 C24,44 18,40 14,38', '#C7372F', 0.9) +
      vesselArc('M30,50 C26,58 20,66 16,72', '#7D1F1F', 1.3) +
      vesselArc('M30,50 C24,60 18,66 14,70', '#C7372F', 0.9) +
      '<circle cx="62" cy="50" r="8" fill="#A8452E"/>' +
      '<circle cx="62" cy="50" r="1.15" fill="#F8E7C0"/>';
  }

  function dot(cx, cy, r, fill) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>';
  }

  function fundusDr() {
    var exud = [[58, 44], [60, 42], [63, 43], [66, 46], [68, 50], [67, 54], [64, 56], [60, 55], [57, 52], [56, 48]];
    var s = fundusBase('dr');
    s += '<g filter="url(#dr-soft)">' +
      dot(48, 36, 2.8, '#F7F4EF') +
      dot(70, 58, 2.6, '#F4F1EA') +
      dot(40, 66, 2.4, '#F7F4EF') +
      '</g>';
    [[52, 64, 1.35], [46, 60, 0.9], [58, 68, 1.15], [44, 72, 0.85], [66, 62, 1.05], [38, 58, 0.8]].forEach(function (h) {
      s += dot(h[0], h[1], h[2], '#7A1A12');
    });
    [[40, 46], [36, 42], [48, 40], [34, 56], [55, 38], [28, 44]].forEach(function (m) {
      s += dot(m[0], m[1], 0.5, '#E23B32');
    });
    exud.forEach(function (e) { s += dot(e[0], e[1], 0.85, '#F2E08A'); });
    s += '<path d="M30,46 C32,42 34,44 33,48 C36,44 38,47 34,50" fill="none" stroke="#F6D2CC" stroke-width="0.7"/>' +
      '<path d="M74,34 C78,30 82,33 79,37 C83,34 86,30 82,28 C80,34 76,36 74,34 Z" fill="#F3C2BA" stroke="#E7B0A8" stroke-width="0.35"/>';
    return s;
  }

  function brainOutline(side) {
    var d = side === 'L'
      ? 'M49.2,11 C40,8 30,11 22,18 C16,14 12,18 10,24 C8,32 8,40 11,46 C9,50 8,54 11,58 C9,64 10,72 16,78 C22,84 32,84 38,78 C42,74 44,68 42,62 C36,60 28,62 22,66 C16,64 12,56 14,50 C18,46 24,46 28,50 C34,46 40,40 44,34 C46,28 48,22 49.2,18 Z'
      : 'M50.8,11 C60,8 70,11 78,18 C84,14 88,18 90,24 C92,32 92,40 89,46 C91,50 92,54 89,58 C91,64 90,72 84,78 C78,84 68,84 62,78 C58,74 56,68 58,62 C64,60 72,62 78,66 C84,64 88,56 86,50 C82,46 76,46 72,50 C66,46 60,40 56,34 C54,28 52,22 50.8,18 Z';
    return '<path d="' + d + '" fill="#F4EDE4" stroke="#C7B3A6" stroke-width="3.1" stroke-linejoin="round"/>';
  }

  function curl(cx, cy, flip) {
    var s = flip ? -1 : 1;
    return '<path d="M ' + cx + ',' + cy + ' C ' + (cx + 3 * s) + ',' + (cy - 3) + ' ' + (cx + 5 * s) + ',' + (cy + 1) + ' ' + (cx + 2 * s) + ',' + (cy + 2) + ' C ' + (cx + 1 * s) + ',' + (cy + 1) + ' ' + (cx + 2 * s) + ',' + (cy - 1) + ' ' + (cx + 3 * s) + ',' + cy + '" fill="none" stroke="#8A7268" stroke-width="0.45"/>';
  }

  function brainCoronalArt() {
    return plate() + sideMarks() + chip(58, 5.2, 'Coronal') +
      brainOutline('L') + brainOutline('R') +
      '<path d="M49.4,11 L49.4,30 M50.6,11 L50.6,30" stroke="#FAF8F3" stroke-width="1.3"/>' +
      '<path d="M14,50 C20,48 26,50 28,54" fill="none" stroke="#8A7268" stroke-width="0.45"/>' +
      '<path d="M86,50 C80,48 74,50 72,54" fill="none" stroke="#8A7268" stroke-width="0.45"/>' +
      '<path d="M32,33.2 C42,30.2 58,30.2 68,33.2 L68,35.2 C58,33.4 42,33.4 32,35.2 Z" fill="#F7F3EE" stroke="#C7B3A6" stroke-width="0.35"/>' +
      '<path d="M40,34.2 C46,33.6 49.2,36 49.2,39.5 C49.2,42.2 46,41.4 42.5,40.6 C39,39.6 38,37 40,34.2 Z" fill="#CFE3F2"/>' +
      '<path d="M60,34.2 C54,33.6 50.8,36 50.8,39.5 C50.8,42.2 54,41.4 57.5,40.6 C61,39.6 62,37 60,34.2 Z" fill="#CFE3F2"/>' +
      '<path d="M49.6,34 L49.6,42" stroke="#E7D5CC" stroke-width="0.35"/>' +
      '<ellipse cx="38" cy="40" rx="3" ry="2.6" fill="#B9A396"/>' +
      '<ellipse cx="62" cy="40" rx="3" ry="2.6" fill="#B9A396"/>' +
      '<path d="M34,43 C36,48 36,54 34,58 L39,56 C37.5,51 37.5,47 39,43 Z" fill="#F4EDE4"/>' +
      '<path d="M66,43 C64,48 64,54 66,58 L61,56 C62.5,51 62.5,47 61,43 Z" fill="#F4EDE4"/>' +
      '<path d="M26,44 L33,42 L33,58 L26,55 Z" fill="#B9A396"/>' +
      '<path d="M30,43 L33,42.4 L33,57.4 L30,56 Z" fill="#D9C8BC"/>' +
      '<path d="M67,44 L74,42 L74,55 L67,58 Z" fill="#B9A396"/>' +
      '<path d="M67,43 L70,43.4 L70,56 L67,57 Z" fill="#D9C8BC"/>' +
      '<ellipse cx="45" cy="50" rx="4" ry="6" fill="#C7B3A6" stroke="#A8988C" stroke-width="0.3"/>' +
      '<ellipse cx="55" cy="50" rx="4" ry="6" fill="#C7B3A6" stroke="#A8988C" stroke-width="0.3"/>' +
      '<rect x="49.3" y="44" width="1.4" height="14" rx="0.4" fill="#CFE3F2"/>' +
      curl(30, 66, 1) + curl(70, 66, -1) +
      '<path d="M44,62 C45,68 46,74 47,78 L49,76 C48,70 47,66 47,62 Z" fill="#C7B3A6"/>' +
      '<path d="M56,62 C55,68 54,74 53,78 L51,76 C52,70 53,66 53,62 Z" fill="#C7B3A6"/>';
  }

  function brainSagArt() {
    return plate() +
      '<text x="4" y="6.2" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.05" font-weight="600" stroke="#FAF8F3" stroke-width="0.5" paint-order="stroke">Frontal</text>' +
      '<text x="96" y="6.2" text-anchor="end" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="3.05" font-weight="600" stroke="#FAF8F3" stroke-width="0.5" paint-order="stroke">Occipital</text>' +
      chip(34, 97, 'Median sagittal') +
      '<path d="M8,46 C10,32 20,16 34,11 C46,7 60,8 72,14 C82,20 90,32 92,46 C93,54 86,58 76,56 C68,54 62,56 58,58 C48,62 34,60 22,56 C14,52 8,50 8,46 Z" fill="#F4EDE4" stroke="#C7B3A6" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M18,40 C28,28 40,24 52,26 C64,28 74,36 80,46" fill="none" stroke="#C7B3A6" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M16,34 C26,24 44,20 58,24" fill="none" stroke="#B7A496" stroke-width="0.4"/>' +
      '<path d="M22,48 C34,42 48,40 60,44" fill="none" stroke="#B7A496" stroke-width="0.35"/>' +
      '<path d="M28,42 C24,36 27,30 34,29 C46,27 58,28.5 66,33 C74,37 73,45 66,46 C56,42 46,40 38,42 C32,44 30,44 28,42 Z" fill="#F7F3EE" stroke="#C7B3A6" stroke-width="0.4"/>' +
      '<path d="M36,44 C44,50 52,50 58,45" fill="none" stroke="#A8988C" stroke-width="0.7" stroke-linecap="round"/>' +
      '<ellipse cx="54" cy="46" rx="6" ry="4" fill="#C7B3A6" stroke="#A8988C" stroke-width="0.35"/>' +
      '<path d="M50,50 C46,56 44,62 42,66" fill="none" stroke="#C7B3A6" stroke-width="1.1" stroke-linecap="round"/>' +
      '<ellipse cx="40" cy="68" rx="3.2" ry="2.1" fill="#E7C8BE" stroke="#C7B3A6" stroke-width="0.35"/>' +
      '<path d="M62,56 L92,58" fill="none" stroke="#8A7A5C" stroke-width="0.7"/>' +
      '<path d="M54,54 C52,58 50,60 52,62 C56,66 62,66 64,62 C66,58 62,54 58,54 Z" fill="#C7B3A6"/>' +
      '<path d="M50,62 C46,64 46,70 52,72 L62,69 C66,66 64,60 58,59 Z" fill="#D7B5A8" stroke="#C49A8C" stroke-width="0.35"/>' +
      '<path d="M54,71 C52,78 54,84 58,88 L63,84 C64,78 62,72 59,70 Z" fill="#C7B3A6" stroke="#A8988C" stroke-width="0.35"/>' +
      '<path d="M60,62 L68,67 L60,71 Z" fill="#CFE3F2"/>' +
      '<path d="M66,62 C64,70 66,80 76,84 C88,87 96,78 94,68 C92,60 82,57 72,59 C68,60 66,60 66,62 Z" fill="#EAD6C8" stroke="#C7B3A6" stroke-width="0.7"/>' +
      '<path d="M78,64 L78,80 M78,70 L70,75 M78,70 L88,76 M78,76 L72,81 M78,76 L88,82 M74,68 L82,66" fill="none" stroke="#C7B3A6" stroke-width="0.45" stroke-linecap="round"/>';
  }

  function heartArt() {
    return plate() + sideMarks() + chip(62, 5.2, 'Anterior') +
      '<path d="M26,8 H34 V34 H26 Z" fill="#2E5EAA"/>' +
      '<path d="M24,78 H31 V94 H24 Z" fill="#2E5EAA"/>' +
      '<path d="M42,40 L42,22 C42,14 50,9 58,10 C68,11 76,16 78,24 L78,36 L72,36 L72,26 C70,20 64,16 56,16 C50,16 47,20 47,26 L47,40 Z" fill="#C0392B"/>' +
      '<path d="M52,12 L47,3 M60,11 L63,2 M69,14 L78,4" fill="none" stroke="#C0392B" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M58,32 C48,34 38,36 30,38" fill="none" stroke="#2E5EAA" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M66,30 C76,28 84,32 90,36" fill="none" stroke="#2E5EAA" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M52,42 C55,32 58,26 58,24 L66,24 C66,28 64,34 60,42 Z" fill="#2E5EAA"/>' +
      '<path d="M24,40 C16,48 16,64 22,74 C28,82 36,80 38,72 C36,60 34,50 36,44 C32,36 28,34 24,40 Z" fill="#D4897C" stroke="#A85A4E" stroke-width="0.4"/>' +
      '<path d="M28,36 C22,30 30,26 38,33 C34,38 30,40 28,36 Z" fill="#E0988C"/>' +
      '<path d="M34,46 C36,38 48,34 58,42 L62,56 C66,68 70,76 74,82 C62,90 44,88 34,78 C26,68 26,54 34,46 Z" fill="#C9705F" stroke="#A85A4E" stroke-width="0.45"/>' +
      '<path d="M56,46 C64,40 74,46 78,58 C80,70 78,80 72,84 L66,80 C62,70 58,58 56,50 Z" fill="#B85C4E"/>' +
      '<path d="M60,38 C62,32 72,31 74,38 C70,43 64,43 60,38 Z" fill="#E0988C"/>' +
      '<path d="M24,52 C36,46 50,44 66,46" fill="none" stroke="#F3E1A6" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M26,53 C34,49 42,50 48,54" fill="none" stroke="#C0392B" stroke-width="0.7" stroke-linecap="round"/>' +
      '<path d="M54,44 C58,56 64,68 72,80" fill="none" stroke="#F3E1A6" stroke-width="2.3" stroke-linecap="round"/>' +
      '<path d="M55,46 C59,58 65,70 71,78" fill="none" stroke="#C0392B" stroke-width="0.75" stroke-linecap="round"/>';
  }

  function hilumArt() {
    return plate() + chip(4, 6.2, 'Right lung, medial') +
      '<path d="M68,12 C86,16 94,34 92,52 C90,72 82,90 66,96 C44,102 24,90 18,72 C14,56 16,36 26,24 C36,14 52,10 68,12 Z" fill="#F0D2C6" stroke="#8A5A4A" stroke-width="0.7"/>' +
      '<path d="M28,22 C36,18 42,16 46,18" fill="none" stroke="#2E5EAA" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M24,28 C34,24 40,26 44,32" fill="none" stroke="#2E5EAA" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="M62,48 C78,46 88,52 90,60" fill="none" stroke="#C4A090" stroke-width="0.55"/>' +
      '<path d="M58,62 C74,78 82,86 78,92" fill="none" stroke="#C4A090" stroke-width="0.55"/>' +
      '<circle cx="40" cy="34" r="4.6" fill="#FAF8F3" stroke="#EFE6D2" stroke-width="1.5"/>' +
      '<path d="M40,29.6 A4.6,4.6 0 1 1 36.2,37.2" fill="none" stroke="#8A7A5C" stroke-width="0.45"/>' +
      '<circle cx="44" cy="48" r="4.2" fill="#FAF8F3" stroke="#EFE6D2" stroke-width="1.35"/>' +
      '<circle cx="38" cy="50" r="4.3" fill="#2E5EAA"/>' +
      '<circle cx="34" cy="62" r="3.3" fill="#C0392B"/>' +
      '<circle cx="42" cy="66" r="3.6" fill="#C0392B"/>' +
      '<text x="4" y="96" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="2.7" font-weight="600" stroke="#FAF8F3" stroke-width="0.45" paint-order="stroke">Ant</text>' +
      '<text x="78" y="96" fill="#22241F" font-family="IBM Plex Sans, ui-sans-serif, system-ui, sans-serif" font-size="2.7" font-weight="600" stroke="#FAF8F3" stroke-width="0.45" paint-order="stroke">Post</text>';
  }

  function pyloricArt() {
    return plate() + chip(4, 6.2, 'Longitudinal') +
      '<defs><pattern id="pyl-hatch" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0,2.4 L2.4,0" stroke="#8E4A3E" stroke-width="0.28"/></pattern></defs>' +
      '<path d="M4,42 C8,28 22,26 36,30 L44,40 L44,60 L36,70 C22,74 8,72 4,58 Z" fill="#E9A9A0" stroke="#C4847C" stroke-width="0.45"/>' +
      '<path d="M8,46 C18,43 30,45 46,49.4 L46,50.6 C30,55 18,57 8,54 Z" fill="#FAF6F1"/>' +
      '<path d="M8,40 C16,36 26,38 34,42 M8,46 C18,42 28,44 36,48 M8,54 C18,58 28,56 36,52 M10,62 C20,66 30,64 38,58" fill="none" stroke="#C4847C" stroke-width="0.45"/>' +
      '<path d="M40,34 C48,24 72,24 80,36 C86,46 86,54 80,64 C72,76 48,76 40,66 C34,56 34,44 40,34 Z" fill="#C9705F"/>' +
      '<path d="M40,34 C48,24 72,24 80,36 C86,46 86,54 80,64 C72,76 48,76 40,66 C34,56 34,44 40,34 Z" fill="url(#pyl-hatch)"/>' +
      '<path d="M46,49.4 L74,49.4 L74,50.6 L46,50.6 Z" fill="#FAF6F1"/>' +
      '<path d="M74,46 C82,40 94,42 96,50 C94,58 82,60 74,54 Z" fill="#E9A9A0" stroke="#C4847C" stroke-width="0.4"/>' +
      '<path d="M4,36 C10,32 20,32 28,36" fill="none" stroke="#A86A62" stroke-width="0.7"/>' +
      '<path d="M4,64 C12,70 24,70 34,64" fill="none" stroke="#A86A62" stroke-width="0.7"/>';
  }

  function skinEpidermis() {
    return '<rect width="100" height="100" fill="#F7E4EA"/>' +
      '<path d="M0,8 C12,5 20,12 28,8 C36,4 44,11 52,7 C62,3 70,10 78,6 C88,3 94,8 100,6 L100,26 C90,30 80,22 70,28 C60,32 50,24 40,30 C28,34 16,26 8,30 C4,28 0,30 0,28 Z" fill="#F2C4CF"/>' +
      '<path d="M0,6 C16,3 24,9 36,5 C48,2 58,8 70,4 C84,1 92,6 100,4 L100,8 C88,11 76,6 64,10 C52,13 40,7 28,11 C16,14 8,8 0,10 Z" fill="#F8E0D4"/>' +
      '<path d="M0,24 C10,28 18,22 28,27 C38,31 46,24 56,28 C68,32 76,24 86,28 C92,30 100,26 100,26" fill="none" stroke="#4B2C82" stroke-width="1.15"/>';
  }

  function collagen() {
    var s = '', i;
    for (i = 0; i < 9; i++) {
      var y = 38 + i * 6.4;
      s += '<path d="M4,' + y + ' C20,' + (y - 2) + ' 36,' + (y + 2) + ' 52,' + y + ' C68,' + (y - 2) + ' 84,' + (y + 2) + ' 98,' + y + '" fill="none" stroke="#E7B0C0" stroke-width="0.45"/>';
    }
    return s;
  }

  function palisade(cx, cy, rx, ry, n, a0, a1) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var a = a0 + (n === 1 ? 0 : (i / (n - 1)) * (a1 - a0));
      var x = cx + Math.cos(a) * rx;
      var y = cy + Math.sin(a) * ry;
      var deg = (a * 180 / Math.PI);
      s += '<ellipse cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" rx="0.72" ry="1.65" fill="#2A1848" transform="rotate(' + deg.toFixed(1) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ')"/>';
    }
    return s;
  }

  function bccArt() {
    return skinEpidermis() + collagen() +
      '<ellipse cx="36" cy="58" rx="9.2" ry="11" fill="#FFFDF8"/>' +
      '<ellipse cx="50" cy="56" rx="14.5" ry="16.2" fill="#FFFDF8"/>' +
      '<path d="M44,26 C46,34 47,40 46,46 L56,46 C55,40 56,34 58,26 Z" fill="#4B2C82"/>' +
      '<ellipse cx="50" cy="56" rx="12" ry="14" fill="#4B2C82"/>' +
      '<path d="M32,26 C34,36 34,46 33,52 L40,50 C40,42 38,34 36,26 Z" fill="#4B2C82"/>' +
      '<ellipse cx="36" cy="58" rx="6.2" ry="8" fill="#4B2C82"/>' +
      palisade(50, 56, 10.6, 12.4, 18, Math.PI * 0.15, Math.PI * 1.85) +
      palisade(36, 58, 5.2, 6.8, 10, 0.2, Math.PI * 1.7);
  }

  function melanomaArt() {
    var s = skinEpidermis() + collagen();
    var basals = [[34, 28, 2.1, '#4A2E18'], [42, 28, 2.5, '#6B3A1B'], [50, 27.5, 2.2, '#3B2412'], [66, 28, 1.8, '#8B5A2B']];
    basals.forEach(function (c) {
      s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + (c[2] * 0.85) + '" fill="' + c[3] + '"/>';
    });
    [[48, 16, 1.7, '#5A2E14'], [58, 12, 2.05, '#3B2412'], [70, 18, 1.6, '#8B5A2B'], [38, 14, 1.5, '#6B3A1B']].forEach(function (c) {
      s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + c[3] + '"/>';
    });
    s += '<ellipse cx="48" cy="52" rx="9" ry="7.2" fill="#5C3317"/>' +
      '<circle cx="43" cy="49" r="1.5" fill="#C4A574"/>' +
      '<circle cx="51" cy="55" r="1.7" fill="#3B2412"/>' +
      '<circle cx="54" cy="48" r="1.1" fill="#8B5A2B"/>' +
      '<circle cx="46" cy="56" r="1.2" fill="#A97848"/>' +
      '<ellipse cx="70" cy="66" rx="4.2" ry="3.2" fill="#6B3A1B"/>';
    return s;
  }

  function gramArt() {
    var s = '<rect width="100" height="100" fill="#F5E6EA"/>';
    var seed = 11;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    var rods = [[26, 40, 18]];
    var i;
    for (i = 0; i < 48; i++) {
      var x = 8 + rnd() * 84;
      var y = 8 + rnd() * 84;
      var a = rnd() * 180;
      rods.push([x, y, a]);
      if (rnd() < 0.28) {
        var rad = a * Math.PI / 180;
        rods.push([x + Math.cos(rad) * 3.3, y + Math.sin(rad) * 3.3, a]);
      }
    }
    rods.forEach(function (p) {
      s += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="1.5" ry="0.6" fill="#D9567A" transform="rotate(' + p[2].toFixed(0) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"/>';
    });
    return s;
  }

  function normalSmearArt() {
    var skip = [[31, 50, 10], [18, 30, 12], [72, 24, 13], [47, 78, 4]];
    return '<rect width="100" height="100" fill="#F7EFEA"/><defs>' + rbcGradient('rbcN', 0.33) + '</defs>' +
      fieldCells('rbcN', skip) +
      rbc(31, 50, 7, 'rbcN') + rbc(62, 38, 7, 'rbcN') + rbc(78, 68, 7, 'rbcN') +
      lymphocyte(18, 30) + neutrophil(72, 24) +
      platelets([[47, 78, 1.4], [53, 74, 1.15], [44, 84, 1.3], [58, 80, 1.2], [40, 76, 1.05]]);
  }

  function sickleSmearArt() {
    var s = '<rect width="100" height="100" fill="#F7EFEA"/><defs>' + rbcGradient('rbcS', 0.33) + '</defs>';
    [[16, 24], [84, 76], [55, 18], [12, 84], [88, 48]].forEach(function (p) { s += rbc(p[0], p[1], 7, 'rbcS'); });
    [[40, 51, -18], [58, 68, 24], [22, 48, -40], [74, 36, 12], [48, 28, 36], [30, 78, -8], [66, 84, 50], [18, 62, 16]].forEach(function (c) {
      s += sicklePath(c[0], c[1], c[2]);
    });
    s += targetCell(24, 66);
    s += '<circle cx="70" cy="40" r="8" fill="#C5D0E4" stroke="#7E8EAE" stroke-width="0.35"/>';
    return s;
  }

  function malariaSmearArt() {
    var s = '<rect width="100" height="100" fill="#F7EFEA"/><defs>' + rbcGradient('rbcM', 0.33) + '</defs>';
    var skip = [[32, 40, 10], [62, 52, 10], [42, 76, 10], [72, 28, 10]];
    s += fieldCells('rbcM', skip);
    s += rbc(32, 40, 7, 'rbcM') + malariaRing(32, 38, [-40]);
    s += rbc(62, 52, 7, 'rbcM') + malariaRing(57, 48, [-30]) + malariaRing(66, 55, [20]);
    s += rbc(42, 76, 7, 'rbcM') + malariaRing(47, 71, [210]);
    s += rbc(72, 28, 7, 'rbcM') + malariaRing(72, 28, [-20, 160]);
    return s;
  }

  function ironSmearArt() {
    var s = '<rect width="100" height="100" fill="#F7EFEA"/><defs>' + rbcGradient('rbcI', 0.5) + rbcGradient('rbcIn', 0.33) + '</defs>';
    var micros = [[28, 50], [50, 48], [16, 62], [38, 22], [64, 30], [22, 40], [58, 58], [40, 74], [80, 58], [12, 28], [34, 88], [70, 78], [88, 40], [46, 14], [60, 88], [18, 88], [82, 18], [90, 70], [8, 48], [52, 36]];
    micros.forEach(function (p) { s += rbc(p[0], p[1], 5.5, 'rbcI'); });
    s += rbc(86, 86, 7, 'rbcIn');
    s += '<ellipse cx="74" cy="70" rx="8" ry="2" fill="#E8A4A4" stroke="#B86B6B" stroke-width="0.3"/>';
    s += '<ellipse cx="30" cy="16" rx="8" ry="2" transform="rotate(-28 30 16)" fill="#E8A4A4" stroke="#B86B6B" stroke-width="0.3"/>';
    s += lymphocyte(14, 74);
    return s;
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
    normalSmear: diagram(normalSmearArt(), '0 0 100 100', 'Normal peripheral smear'),
    sickleSmear: diagram(sickleSmearArt(), '0 0 100 100', 'Sickle cell smear'),
    malariaSmear: diagram(malariaSmearArt(), '0 0 100 100', 'Malaria ring forms'),
    bccHisto: diagram(bccArt(), '0 0 100 100', 'Basal cell carcinoma histology'),
    melanomaHisto: diagram(melanomaArt(), '0 0 100 100', 'Melanoma histology'),
    ironSmear: diagram(ironSmearArt(), '0 0 100 100', 'Iron deficiency smear'),
    heartAnt: diagram(heartArt(), '0 0 100 100', 'Anterior heart'),
    hilum: diagram(hilumArt(), '0 0 100 100', 'Right lung hilum'),
    pyloric: diagram(pyloricArt(), '0 0 100 100', 'Pyloric stenosis, longitudinal section'),
    pnaFilm: diagram(chestFilm('pna'), '0 0 100 100', 'Schematic chest film, right lower lobe opacity'),
    tbFilm: diagram(chestFilm('tb'), '0 0 100 100', 'Schematic chest film, apical cavity'),
    fundusNormal: diagram(fundusBase('fn'), '0 0 100 100', 'Normal fundus'),
    fundusDr: diagram(fundusDr(), '0 0 100 100', 'Diabetic retinopathy fundus'),
    ecgNormal: diagram(normalEcg(), '0 0 125 40', 'Normal sinus rhythm'),
    ecgAfib: diagram(afibEcg(), '0 0 125 40', 'Atrial fibrillation'),
    ecgStemi: diagram(stemiEcg(), '0 0 125 40', 'Anterior ST elevation, lead V3'),
    gramNeg: diagram(gramArt(), '0 0 100 100', 'Gram-negative rods'),
    brainSag: diagram(brainSagArt(), '0 0 100 100', 'Median sagittal brain'),
    brainCoronal: diagram(brainCoronalArt(), '0 0 100 100', 'Coronal brain at the thalamus')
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
            { id: 'a', x: 30, y: 50, label: 'Optic disc', detail: 'A round disc with a smaller central cup. A healthy cup-to-disc ratio is about 0.3. Arteries are thinner and lighter than veins.' },
            { id: 'b', x: 62, y: 50, label: 'Macula', detail: 'The darker spot temporal to the disc, level with the disc, with a small bright foveal reflex.' }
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
            { id: 'a', x: 41, y: 60.6, label: 'P wave', detail: 'The small rounded bump of atrial depolarization before each QRS. The PR segment is the flat line that follows it.' },
            { id: 'b', x: 44, y: 32.5, label: 'QRS complex', detail: 'The tall narrow spike of ventricular depolarization. One small square is 1 mm.' },
            { id: 'c', x: 48.6, y: 55, label: 'T wave', detail: 'The broader asymmetric bump of ventricular repolarization. The ST segment between QRS and T is isoelectric.' }
          ]
        }),
        specimen('c-af', 'Atrial fibrillation (schematic)', drawn(SVG.ecgAfib), {
          pins: [
            { id: 'a', x: 75, y: 62, label: 'Fibrillatory baseline', detail: 'Fine irregular undulations of the baseline itself, with no discrete P wave.' },
            { id: 'b', x: 24, y: 32.5, label: 'Irregular QRS', detail: 'Ventricular spikes of one morphology, separated by unequal R-R intervals.' }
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
            { id: 'a', x: 48, y: 43.5, label: 'Elevated ST segment', detail: 'In V3 the J point sits about 3 mm above the baseline and the ST segment is convex as it merges into a tall T wave. The same pattern in neighboring precordial leads is an anterior STEMI.' }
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
            { id: 'a', x: 48, y: 62, label: 'Right ventricle', detail: 'Forms most of the anterior (sternocostal) surface.' },
            { id: 'b', x: 72, y: 72, label: 'Left ventricle', detail: 'Forms the left border and the apex, on the viewer right.' },
            { id: 'c', x: 46, y: 22, label: 'Aorta', detail: 'The ascending aorta rises and arches up and back, with the brachiocephalic, left carotid, and left subclavian branches.' }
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
            { id: 'a', x: 60, y: 40, label: 'Thick pyloric muscle', detail: 'Hypertrophied circular muscle elongates the pyloric channel into a string-like lumen. Infants 3 to 12 weeks old can present with projectile nonbilious vomiting and a palpable olive.' }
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
            { id: 'a', x: 48, y: 31, label: 'Corpus callosum', detail: 'The arched commissure above the thalamus. Genu is anterior, splenium posterior.' },
            { id: 'b', x: 54, y: 46, label: 'Thalamus', detail: 'Deep gray matter below the corpus callosum and above the brainstem.' },
            { id: 'c', x: 80, y: 70, label: 'Cerebellum', detail: 'Posterior fossa structure with an arbor vitae, below the tentorium and behind the brainstem.' }
          ]
        }),
        specimen('b-coronal', 'Coronal section — deep gray (schematic)', drawn(SVG.brainCoronal), {
          caption: 'Coronal schematic. Paired thalami flank a narrow third ventricle. Lateral ventricles are the CSF spaces above them.',
          pins: [
            { id: 'a', x: 45, y: 50, label: 'Thalamus', detail: 'Paired deep gray beside the third ventricle. It relays sensory pathways to the cortex.' },
            { id: 'b', x: 55, y: 50, label: 'Opposite thalamus', detail: 'The matching nucleus on the other side of the midline ventricle.' },
            { id: 'c', x: 30, y: 50, label: 'Putamen', detail: 'The lateral part of the lentiform nucleus. The paler globus pallidus sits medial to it, with the internal capsule between the lentiform and the thalamus.' }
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
            { id: 'a', x: 44, y: 38, label: 'Lateral ventricle', detail: 'The CSF space in the cerebral hemisphere, just under the corpus callosum on this cut.' },
            { id: 'b', x: 50, y: 51, label: 'Third ventricle', detail: 'The midline slit between the thalami. It drains through the cerebral aqueduct.' }
          ]
        })
      ],
      compares: [
        ['b-sag', 'b-coronal', 'Sagittal section versus coronal section', 'The sagittal diagram shows the corpus callosum, thalamus, and the cerebellum below the tentorium. The coronal diagram shows paired thalami, lateral ventricles under the corpus callosum, the third ventricle, and the lentiform nucleus.']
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
