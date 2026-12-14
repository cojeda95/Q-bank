/*!
 * lab-phys.js — Interactive Physiology Simulators
 * Standalone classic JS IIFE defining window.labPhys(root, id)
 * IDs: wiggers, guyton, hf, vq, exercise, fasting, pregnancy, oxygen
 */
(function () {
  "use strict";

  var STYLE_ID = "lp-phys-styles";
  var STORAGE_KEY = "lp-phys-scores-v1";
  var SVG_NS = "http://www.w3.org/2000/svg";

  /* ──────────────────────────────────────────────────────────
     CSS INJECTION (strictly scoped under .lp-root)
     Inherits --ink, --paper, --line, --accent from parent shell.
  ────────────────────────────────────────────────────────── */
  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    var css = [
      ".lp-root{",
      "  --lp-ink:var(--ink,#1f2421);",
      "  --lp-paper:var(--paper,#ffffff);",
      "  --lp-line:var(--line,#d6d6ce);",
      "  --lp-accent:var(--accent,#1f6f68);",
      "  --lp-ink2:color-mix(in srgb,var(--lp-ink) 72%,var(--lp-paper));",
      "  --lp-ink3:color-mix(in srgb,var(--lp-ink) 52%,var(--lp-paper));",
      "  --lp-surf2:color-mix(in srgb,var(--lp-ink) 4%,var(--lp-paper));",
      "  --lp-surf3:color-mix(in srgb,var(--lp-ink) 9%,var(--lp-paper));",
      "  --lp-accent-soft:color-mix(in srgb,var(--lp-accent) 14%,var(--lp-paper));",
      "  --lp-red:#c0392b;--lp-blue:#2463a6;--lp-teal:#17796e;--lp-amber:#b46b0e;--lp-purple:#7a4ea3;--lp-green:#2b7a4b;--lp-slate:#5d6b73;",
      "  --lp-red-soft:rgba(192,57,43,0.13);--lp-green-soft:rgba(43,122,75,0.14);--lp-amber-soft:rgba(180,107,14,0.14);",
      "  color:var(--lp-ink);font-family:inherit;line-height:1.48;box-sizing:border-box;max-width:1240px;margin:0 auto;",
      "}",
      ":root[data-theme='dark'] .lp-root,[data-theme='dark'] .lp-root,.dark .lp-root{",
      "  --lp-red:#f07c76;--lp-blue:#7cb7f0;--lp-teal:#59cbb8;--lp-amber:#ebb052;--lp-purple:#c39ef0;--lp-green:#6fc492;--lp-slate:#9aa7af;",
      "  --lp-red-soft:rgba(240,124,118,0.16);--lp-green-soft:rgba(111,196,146,0.16);--lp-amber-soft:rgba(235,176,82,0.16);",
      "}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme='light']) .lp-root{",
      "  --lp-red:#f07c76;--lp-blue:#7cb7f0;--lp-teal:#59cbb8;--lp-amber:#ebb052;--lp-purple:#c39ef0;--lp-green:#6fc492;--lp-slate:#9aa7af;",
      "  --lp-red-soft:rgba(240,124,118,0.16);--lp-green-soft:rgba(111,196,146,0.16);--lp-amber-soft:rgba(235,176,82,0.16);",
      "}}",
      ".lp-root *,.lp-root *::before,.lp-root *::after{box-sizing:border-box;}",
      ".lp-hdr{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:10px 16px;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid var(--lp-line);}",
      ".lp-title{margin:0;font-size:1.3rem;font-weight:700;letter-spacing:-0.015em;color:var(--lp-ink);}",
      ".lp-sub{margin:3px 0 0;font-size:0.88rem;color:var(--lp-ink2);max-width:68ch;}",
      ".lp-hdr-right{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}",
      ".lp-score-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;border:1px solid var(--lp-line);background:var(--lp-surf2);font-size:0.8rem;font-weight:600;font-variant-numeric:tabular-nums;color:var(--lp-ink);}",
      ".lp-score-pill b{color:var(--lp-accent);}",
      ".lp-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 12px;border-radius:8px;border:1px solid var(--lp-line);background:var(--lp-surf2);color:var(--lp-ink);font:inherit;font-size:0.82rem;font-weight:600;cursor:pointer;transition:background .14s,border-color .14s,color .14s;line-height:1.25;}",
      ".lp-btn:hover{background:var(--lp-surf3);border-color:var(--lp-ink3);color:var(--lp-ink);}",
      ".lp-btn:focus-visible,.lp-root input:focus-visible,.lp-root select:focus-visible{outline:2px solid var(--lp-accent);outline-offset:2px;}",
      ".lp-btn.is-on,.lp-btn[aria-pressed='true'],.lp-btn.is-on:hover,.lp-btn[aria-pressed='true']:hover{background:var(--lp-accent);border-color:var(--lp-accent);color:var(--lp-paper);}",
      ".lp-btn.is-primary,.lp-btn.is-primary:hover{background:var(--lp-accent);border-color:var(--lp-accent);color:var(--lp-paper);filter:brightness(1.04);}",
      ".lp-btn:disabled{opacity:0.45;cursor:not-allowed;}",
      ".lp-layout{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(300px,0.98fr);gap:16px;align-items:start;}",
      "@media (max-width:920px){.lp-layout{grid-template-columns:minmax(0,1fr);}}",
      ".lp-col{display:flex;flex-direction:column;gap:14px;min-width:0;}",
      ".lp-card{background:var(--lp-paper);border:1px solid var(--lp-line);border-radius:14px;padding:14px 16px;min-width:0;}",
      ".lp-card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--lp-ink3);}",
      ".lp-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin-bottom:12px;}",
      ".lp-metric{background:var(--lp-surf2);border:1px solid var(--lp-line);border-radius:10px;padding:7px 10px;}",
      ".lp-metric-k{font-size:0.72rem;font-weight:600;color:var(--lp-ink3);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".lp-metric-v{font-size:1.02rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--lp-ink);display:block;margin-top:1px;}",
      ".lp-metric-d{font-size:0.72rem;color:var(--lp-ink2);display:block;font-variant-numeric:tabular-nums;}",
      ".lp-svg-wrap{position:relative;width:100%;}",
      ".lp-svg{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none;}",
      ".lp-svg text{font-family:inherit;font-variant-numeric:tabular-nums;}",
      ".lp-presets{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;}",
      ".lp-sliders{display:flex;flex-direction:column;gap:10px;}",
      ".lp-ctrl{display:flex;flex-direction:column;gap:4px;}",
      ".lp-ctrl-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:0.82rem;}",
      ".lp-ctrl-top label{font-weight:600;color:var(--lp-ink);}",
      ".lp-ctrl-val{font-weight:700;font-variant-numeric:tabular-nums;color:var(--lp-accent);}",
      ".lp-root input[type='range']{width:100%;accent-color:var(--lp-accent);margin:0;padding:0;border:none;border-radius:0;background:transparent;cursor:pointer;height:20px;}",
      ".lp-toggles{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}",
      ".lp-legend{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:8px;font-size:0.78rem;color:var(--lp-ink2);}",
      ".lp-lg-item{display:inline-flex;align-items:center;gap:6px;}",
      ".lp-lg-sw{width:14px;height:3px;border-radius:2px;display:inline-block;}",
      ".lp-lg-sw.is-dash{background:repeating-linear-gradient(90deg,currentColor 0 4px,transparent 4px 7px);height:2px;}",
      ".lp-quiz{border-color:color-mix(in srgb,var(--lp-accent) 42%,var(--lp-line));background:color-mix(in srgb,var(--lp-accent) 4%,var(--lp-paper));}",
      ".lp-quiz-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;}",
      ".lp-quiz-stem{margin:0 0 10px;font-size:0.9rem;color:var(--lp-ink);line-height:1.48;}",
      ".lp-qitems{display:flex;flex-direction:column;gap:8px;margin-bottom:12px;}",
      ".lp-qrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--lp-paper);border:1px solid var(--lp-line);}",
      ".lp-qrow.is-ok{border-color:var(--lp-green);background:var(--lp-green-soft);}",
      ".lp-qrow.is-bad{border-color:var(--lp-red);background:var(--lp-red-soft);}",
      ".lp-qrow-lbl{font-size:0.83rem;font-weight:600;color:var(--lp-ink);flex:1 1 140px;}",
      ".lp-qopts{display:inline-flex;flex-wrap:wrap;gap:4px;}",
      ".lp-qopt{padding:4px 9px;border-radius:7px;border:1px solid var(--lp-line);background:var(--lp-surf2);color:var(--lp-ink2);font:inherit;font-size:0.78rem;font-weight:600;cursor:pointer;}",
      ".lp-qopt:hover{color:var(--lp-ink);border-color:var(--lp-ink3);background:var(--lp-surf3);}",
      ".lp-qopt[aria-pressed='true'],.lp-qopt[aria-pressed='true']:hover{background:var(--lp-accent);border-color:var(--lp-accent);color:var(--lp-paper);}",
      ".lp-qopt.is-ans{outline:2px solid var(--lp-green);outline-offset:1px;}",
      ".lp-quiz-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}",
      ".lp-feedback{margin-top:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--lp-line);background:var(--lp-paper);font-size:0.84rem;line-height:1.5;color:var(--lp-ink);}",
      ".lp-feedback p{margin:0 0 6px;}",
      ".lp-feedback p:last-child{margin-bottom:0;}",
      ".lp-src{font-size:0.76rem;color:var(--lp-ink3);margin-top:6px;display:block;}",
      ".lp-lock-banner{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 11px;margin-bottom:10px;border-radius:9px;border:1px dashed var(--lp-accent);background:var(--lp-accent-soft);font-size:0.8rem;color:var(--lp-ink);}",
      ".lp-edu-list{margin:0;padding-left:18px;font-size:0.84rem;color:var(--lp-ink2);display:flex;flex-direction:column;gap:5px;}",
      ".lp-edu-list b{color:var(--lp-ink);}",
      ".lp-dual-svg{display:grid;grid-template-columns:1fr 1fr;gap:12px;}",
      "@media (max-width:680px){.lp-dual-svg{grid-template-columns:1fr;}}",
      ".lp-bars{display:flex;flex-direction:column;gap:7px;}",
      ".lp-bar-row{display:grid;grid-template-columns:minmax(96px,128px) minmax(0,1fr) 68px;align-items:center;gap:8px;font-size:0.79rem;}",
      ".lp-bar-track{height:10px;border-radius:999px;background:var(--lp-surf3);overflow:hidden;position:relative;}",
      ".lp-bar-fill{height:100%;border-radius:999px;transition:width .18s ease;}",
      ".lp-bar-val{text-align:right;font-weight:700;font-variant-numeric:tabular-nums;color:var(--lp-ink);}",
      ".lp-status-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:0.75rem;font-weight:700;border:1px solid var(--lp-line);background:var(--lp-surf2);}",
      ".lp-status-pill.is-ok{border-color:var(--lp-green);color:var(--lp-green);background:var(--lp-green-soft);}",
      ".lp-status-pill.is-warn{border-color:var(--lp-amber);color:var(--lp-amber);background:var(--lp-amber-soft);}",
      ".lp-status-pill.is-bad{border-color:var(--lp-red);color:var(--lp-red);background:var(--lp-red-soft);}",
      ".lp-index-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;}",
      ".lp-index-card{text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--lp-line);background:var(--lp-paper);cursor:pointer;font:inherit;color:var(--lp-ink);}",
      ".lp-index-card:hover{border-color:var(--lp-accent);background:var(--lp-surf2);}",
      "@media (prefers-reduced-motion:reduce){.lp-bar-fill{transition:none;}}"
    ].join("\n");
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ──────────────────────────────────────────────────────────
     UTILITIES & MATH HELPERS
  ────────────────────────────────────────────────────────── */
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function fmt(v, d) {
    if (!isFinite(v)) return "—";
    var p = Math.pow(10, d || 0);
    return (Math.round(v * p) / p).toFixed(d || 0);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null) continue;
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k === "style") node.style.cssText = attrs[k];
        else if (k.indexOf("on") === 0 && typeof attrs[k] === "function") node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, String(attrs[k]));
      }
    }
    if (children != null) {
      var list = Array.isArray(children) ? children : [children];
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c == null || c === false) continue;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  function svgEl(tag, attrs, children) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null) continue;
        if (k === "text") node.textContent = attrs[k];
        else node.setAttribute(k, String(attrs[k]));
      }
    }
    if (children != null) {
      var list = Array.isArray(children) ? children : [children];
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c == null || c === false) continue;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  /* Fritsch-Carlson monotone piecewise cubic SVG path (no overshoot) */
  function monotonePath(pts, mapX, mapY) {
    if (!pts || pts.length < 2) return "";
    var n = pts.length;
    var xs = new Array(n), ys = new Array(n);
    for (var i = 0; i < n; i++) {
      xs[i] = mapX(pts[i][0]);
      ys[i] = mapY(pts[i][1]);
    }
    var d = ["M" + xs[0].toFixed(1) + "," + ys[0].toFixed(1)];
    if (n === 2) {
      d.push("L" + xs[1].toFixed(1) + "," + ys[1].toFixed(1));
      return d.join(" ");
    }
    var dx = new Array(n - 1), dy = new Array(n - 1), m = new Array(n - 1);
    for (i = 0; i < n - 1; i++) {
      dx[i] = xs[i + 1] - xs[i];
      dy[i] = ys[i + 1] - ys[i];
      m[i] = Math.abs(dx[i]) < 1e-6 ? 0 : dy[i] / dx[i];
    }
    var t = new Array(n);
    t[0] = m[0];
    t[n - 1] = m[n - 2];
    for (i = 1; i < n - 1; i++) {
      if (m[i - 1] * m[i] <= 0) t[i] = 0;
      else {
        var w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
        t[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
      }
    }
    for (i = 0; i < n - 1; i++) {
      var h = dx[i] / 3;
      var c1x = xs[i] + h, c1y = ys[i] + t[i] * h;
      var c2x = xs[i + 1] - h, c2y = ys[i + 1] - t[i + 1] * h;
      d.push("C" + c1x.toFixed(1) + "," + c1y.toFixed(1) + " " + c2x.toFixed(1) + "," + c2y.toFixed(1) + " " + xs[i + 1].toFixed(1) + "," + ys[i + 1].toFixed(1));
    }
    return d.join(" ");
  }

  function polyPath(pts, mapX, mapY, close) {
    if (!pts || !pts.length) return "";
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      out.push((i === 0 ? "M" : "L") + mapX(pts[i][0]).toFixed(1) + "," + mapY(pts[i][1]).toFixed(1));
    }
    if (close) out.push("Z");
    return out.join(" ");
  }

  function interp1(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      if (x <= pts[i][0]) {
        var dx = pts[i][0] - pts[i - 1][0];
        var t = dx === 0 ? 0 : (x - pts[i - 1][0]) / dx;
        return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
      }
    }
    return pts[pts.length - 1][1];
  }

  function hillSat(po2, p50, n) {
    if (po2 <= 0) return 0;
    var nn = n || 2.7;
    var pn = Math.pow(po2, nn);
    return 100 * pn / (pn + Math.pow(p50, nn));
  }

  /* ──────────────────────────────────────────────────────────
     SCORING & PREDICT-BEFORE-REVEAL ENGINE
  ────────────────────────────────────────────────────────── */
  function loadScores() {
    try {
      var raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) { return {}; }
  }
  function saveScores(obj) {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (_) { /* ignore storage restrictions */ }
  }

  function buildPredictCard(ctx, scenarios, onApplyScenario, onRestoreBaseline) {
    var scores = loadScores();
    var simScore = scores[ctx.id] || { done: {}, correct: 0, total: 0 };
    var idx = 0;
    var picks = {};
    var revealed = false;

    var card = el("section", { class: "lp-card lp-quiz", "aria-label": "Predict the change challenge" });
    var header = el("div", { class: "lp-card-h" }, [
      el("span", { text: "Predict Before Revealing" }),
      el("span", { id: "", class: "lp-score-ind" })
    ]);
    var nav = el("div", { class: "lp-quiz-nav" });
    var stem = el("p", { class: "lp-quiz-stem" });
    var qWrap = el("div", { class: "lp-qitems" });
    var actRow = el("div", { class: "lp-quiz-actions" });
    var fbWrap = el("div", { "aria-live": "polite" });

    card.appendChild(header);
    card.appendChild(nav);
    card.appendChild(stem);
    card.appendChild(qWrap);
    card.appendChild(actRow);
    card.appendChild(fbWrap);

    function updateHeaderScore() {
      ctx.updateScorePill(simScore.correct, simScore.total, Object.keys(simScore.done).length, scenarios.length);
    }

    function selectScenario(nextIdx, keepPerturbed) {
      idx = (nextIdx + scenarios.length) % scenarios.length;
      picks = {};
      revealed = false;
      ctx.setPredictLock(true, scenarios[idx].title);
      if (!keepPerturbed && onRestoreBaseline) onRestoreBaseline();
      render();
    }

    function reveal() {
      var sc = scenarios[idx];
      var allChosen = sc.questions.every(function (q, qi) { return picks[qi] !== undefined; });
      if (!allChosen) return;
      revealed = true;
      var gained = 0;
      sc.questions.forEach(function (q, qi) {
        if (picks[qi] === q.ans) gained++;
      });
      if (!simScore.done[sc.id]) {
        simScore.done[sc.id] = { gained: gained, outOf: sc.questions.length };
        simScore.correct += gained;
        simScore.total += sc.questions.length;
        scores[ctx.id] = simScore;
        saveScores(scores);
      }
      ctx.setPredictLock(false, sc.title);
      onApplyScenario(sc.params);
      updateHeaderScore();
      render();
    }

    function render() {
      var sc = scenarios[idx];
      nav.innerHTML = "";
      var pillWrap = el("div", { style: "display:flex;flex-wrap:wrap;gap:4px;" });
      scenarios.forEach(function (s, i) {
        var doneInfo = simScore.done[s.id];
        var label = (i + 1) + ". " + s.short + (doneInfo ? " ✓" : "");
        var b = el("button", {
          type: "button",
          class: "lp-btn" + (i === idx ? " is-on" : ""),
          style: "padding:4px 9px;font-size:0.76rem;",
          text: label,
          onclick: function () { selectScenario(i, false); }
        });
        pillWrap.appendChild(b);
      });
      nav.appendChild(pillWrap);

      stem.textContent = sc.stem;
      qWrap.innerHTML = "";
      sc.questions.forEach(function (q, qi) {
        var isPicked = picks[qi] !== undefined;
        var rowCls = "lp-qrow";
        if (revealed) rowCls += picks[qi] === q.ans ? " is-ok" : " is-bad";
        var row = el("div", { class: rowCls });
        row.appendChild(el("span", { class: "lp-qrow-lbl", text: q.label }));
        var optsDiv = el("div", { class: "lp-qopts", role: "group", "aria-label": q.label });
        var opts = q.opts || ["↓ Decrease", "→ No change", "↑ Increase"];
        opts.forEach(function (optLabel, oi) {
          var btnCls = "lp-qopt";
          if (revealed && oi === q.ans) btnCls += " is-ans";
          var ob = el("button", {
            type: "button",
            class: btnCls,
            "aria-pressed": picks[qi] === oi ? "true" : "false",
            disabled: revealed ? "disabled" : null,
            text: optLabel,
            onclick: function () {
              if (revealed) return;
              picks[qi] = oi;
              render();
            }
          });
          optsDiv.appendChild(ob);
        });
        row.appendChild(optsDiv);
        qWrap.appendChild(row);
      });

      actRow.innerHTML = "";
      var allChosen = sc.questions.every(function (q, qi) { return picks[qi] !== undefined; });
      if (!revealed) {
        actRow.appendChild(el("button", {
          type: "button",
          class: "lp-btn is-primary",
          disabled: allChosen ? null : "disabled",
          text: allChosen ? "Reveal & Score" : "Pick all " + sc.questions.length + " predictions",
          onclick: reveal
        }));
        actRow.appendChild(el("button", {
          type: "button",
          class: "lp-btn",
          text: "Skip to Free Explore",
          onclick: function () {
            ctx.setPredictLock(false, null);
          }
        }));
      } else {
        actRow.appendChild(el("button", {
          type: "button",
          class: "lp-btn is-primary",
          text: "Next Challenge →",
          onclick: function () { selectScenario(idx + 1, false); }
        }));
        actRow.appendChild(el("button", {
          type: "button",
          class: "lp-btn",
          text: "Reset Baseline",
          onclick: function () { selectScenario(idx, false); }
        }));
      }

      fbWrap.innerHTML = "";
      if (revealed) {
        var scoreHere = sc.questions.reduce(function (acc, q, qi) { return acc + (picks[qi] === q.ans ? 1 : 0); }, 0);
        var fb = el("div", { class: "lp-feedback" }, [
          el("p", { html: null }, [
            el("strong", { text: "Result: " + scoreHere + "/" + sc.questions.length + " correct. " }),
            sc.explain
          ]),
          el("span", { class: "lp-src", text: "Source: " + sc.source })
        ]);
        fbWrap.appendChild(fb);
      }
    }

    updateHeaderScore();
    selectScenario(0, false);

    return {
      el: card,
      unlock: function () {
        if (!revealed) ctx.setPredictLock(false, null);
      },
      resetScores: function () {
        simScore = { done: {}, correct: 0, total: 0 };
        scores[ctx.id] = simScore;
        saveScores(scores);
        updateHeaderScore();
        selectScenario(0, false);
      }
    };
  }

  /* ──────────────────────────────────────────────────────────
     SHARED SHELL FACTORY
  ────────────────────────────────────────────────────────── */
  function createShell(root, meta, callbacks) {
    if (typeof root.__lpCleanup === "function") {
      try { root.__lpCleanup(); } catch (_) { /* ignore */ }
    }
    root.innerHTML = "";

    var cleanups = [];
    var wrapper = el("div", { class: "lp-root", "data-sim": meta.id });
    var scorePill = el("span", { class: "lp-score-pill" });
    var modeBtn = el("button", { type: "button", class: "lp-btn" });
    var resetBtn = el("button", { type: "button", class: "lp-btn", text: "Reset" });

    var hdr = el("header", { class: "lp-hdr" }, [
      el("div", {}, [
        el("h2", { class: "lp-title", text: meta.title }),
        el("p", { class: "lp-sub", text: meta.subtitle })
      ]),
      el("div", { class: "lp-hdr-right" }, [scorePill, modeBtn, resetBtn])
    ]);

    var layout = el("div", { class: "lp-layout" });
    var leftCol = el("div", { class: "lp-col" });
    var rightCol = el("div", { class: "lp-col" });
    layout.appendChild(leftCol);
    layout.appendChild(rightCol);
    wrapper.appendChild(hdr);
    wrapper.appendChild(layout);
    root.appendChild(wrapper);

    var predictLocked = false;
    var lockBanner = el("div", { class: "lp-lock-banner", hidden: "hidden" });

    var ctx = {
      id: meta.id,
      wrapper: wrapper,
      leftCol: leftCol,
      rightCol: rightCol,
      lockBanner: lockBanner,
      isLocked: function () { return predictLocked; },
      onCleanup: function (fn) { cleanups.push(fn); },
      updateScorePill: function (c, t, doneN, totalN) {
        scorePill.innerHTML = "";
        scorePill.appendChild(document.createTextNode("Predict Score: "));
        scorePill.appendChild(el("b", { text: c + "/" + t }));
        scorePill.appendChild(document.createTextNode(" (" + doneN + "/" + totalN + ")"));
      },
      setPredictLock: function (locked, scenTitle) {
        predictLocked = !!locked;
        modeBtn.textContent = predictLocked ? "Free Explore" : "Predict Mode";
        modeBtn.setAttribute("aria-pressed", predictLocked ? "false" : "true");
        if (predictLocked && scenTitle) {
          lockBanner.removeAttribute("hidden");
          lockBanner.innerHTML = "";
          lockBanner.appendChild(el("span", {}, [
            el("strong", { text: "Predict Mode (" + scenTitle + "): " }),
            "Baseline is shown. Submit predictions to reveal the perturbed trace."
          ]));
        } else {
          lockBanner.setAttribute("hidden", "hidden");
        }
        if (callbacks && callbacks.onRender) callbacks.onRender();
      }
    };

    modeBtn.addEventListener("click", function () {
      ctx.setPredictLock(!predictLocked, predictLocked ? null : "Active Challenge");
    });
    resetBtn.addEventListener("click", function () {
      if (callbacks && callbacks.onReset) callbacks.onReset();
    });

    root.__lpCleanup = function () {
      for (var i = 0; i < cleanups.length; i++) {
        try { cleanups[i](); } catch (_) { /* ignore */ }
      }
    };

    return ctx;
  }

  function makeSlider(cfg, getVal, setVal) {
    var wrap = el("div", { class: "lp-ctrl" });
    var valSpan = el("span", { class: "lp-ctrl-val" });
    var inputId = "lp-" + cfg.key + "-" + Math.random().toString(36).slice(2, 7);
    var label = el("label", { for: inputId, text: cfg.label });
    var top = el("div", { class: "lp-ctrl-top" }, [label, valSpan]);
    var input = el("input", {
      id: inputId,
      type: "range",
      min: cfg.min,
      max: cfg.max,
      step: cfg.step,
      value: getVal()
    });
    function syncText() {
      var v = getVal();
      input.value = v;
      var txt = cfg.format ? cfg.format(v) : (fmt(v, cfg.dec || 0) + (cfg.unit ? " " + cfg.unit : ""));
      valSpan.textContent = txt;
      input.setAttribute("aria-valuetext", txt);
    }
    input.addEventListener("input", function () {
      setVal(parseFloat(input.value));
      syncText();
    });
    syncText();
    wrap.appendChild(top);
    wrap.appendChild(input);
    return { el: wrap, sync: syncText };
  }

  function makeEduCard(points, sources) {
    return el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "High-Yield Mechanisms & Sources" }),
      el("ul", { class: "lp-edu-list" }, points.map(function (pt) {
        return el("li", {}, [el("b", { text: pt[0] + ": " }), pt[1]]);
      })),
      el("span", { class: "lp-src", text: "Sources: " + sources })
    ]);
  }

  function makeMetricGrid(items) {
    var grid = el("div", { class: "lp-metrics" });
    items.forEach(function (m) {
      grid.appendChild(el("div", { class: "lp-metric" }, [
        el("span", { class: "lp-metric-k", text: m.k }),
        el("span", { class: "lp-metric-v", text: m.v, style: m.color ? "color:" + m.color : null }),
        m.d ? el("span", { class: "lp-metric-d", text: m.d }) : null
      ]));
    });
    return grid;
  }

  /* ──────────────────────────────────────────────────────────
     1. WIGGERS SIMULATOR (wiggers)
  ────────────────────────────────────────────────────────── */
  function initWiggers(root) {
    var PRESETS = {
      normal: { label: "Normal", hr: 75, edv: 120, inotropy: 1.0, afterload: 1.0, lesion: "none", insp: false, afib: false },
      as:     { label: "Aortic Stenosis", hr: 76, edv: 125, inotropy: 1.15, afterload: 1.55, lesion: "as", insp: false, afib: false },
      mr:     { label: "Mitral Regurg", hr: 88, edv: 155, inotropy: 1.1, afterload: 0.78, lesion: "mr", insp: false, afib: false },
      ar:     { label: "Aortic Regurg", hr: 82, edv: 165, inotropy: 1.15, afterload: 0.65, lesion: "ar", insp: false, afib: false },
      ms:     { label: "Mitral Stenosis", hr: 84, edv: 95, inotropy: 1.0, afterload: 1.0, lesion: "ms", insp: false, afib: false },
      hfref:  { label: "HFrEF (S3)", hr: 92, edv: 168, inotropy: 0.55, afterload: 1.25, lesion: "hf", insp: false, afib: false }
    };

    var state = Object.assign({}, PRESETS.normal, { phase: 0.22, playing: true, speed: 0.5, sound: false, preset: "normal" });
    var BASE = Object.assign({}, PRESETS.normal);

    var SCENARIOS = [
      {
        id: "wig-as", short: "Aortic Stenosis", title: "Severe Calcific Aortic Stenosis",
        stem: "A 74-year-old develops severe calcific aortic stenosis (narrowed aortic valve orifice). Before revealing the Wiggers & PV loop traces, predict changes vs normal baseline:",
        params: PRESETS.as,
        questions: [
          { label: "Peak LV systolic pressure", ans: 2 },
          { label: "Peak aortic systolic pressure", ans: 0 },
          { label: "LV–aortic systolic gradient", ans: 2 }
        ],
        explain: "Fixed LV outflow obstruction forces the LV to generate very high systolic pressures (~160–180 mmHg) while aortic peak pressure drops (~100–105 mmHg) and rises slowly (pulsus parvus et tardus). Concentric LV hypertrophy causes a stiff LV and an audible S4 during atrial contraction, plus a crescendo-decrescendo systolic ejection murmur.",
        source: "Guyton ch 23; Costanzo ch 4; First Aid"
      },
      {
        id: "wig-mr", short: "Mitral Regurg", title: "Acute/Chronic Mitral Regurgitation",
        stem: "Mitral valve leaflet prolapse/rupture allows systolic backflow from the LV into the LA. Predict the pressure-volume and atrial wave changes:",
        params: PRESETS.mr,
        questions: [
          { label: "LA pressure v wave", ans: 2 },
          { label: "Isovolumetric contraction duration", ans: 0 },
          { label: "LV end-diastolic volume (EDV)", ans: 2 }
        ],
        explain: "Because the mitral valve fails to seal during systole, blood ejects into the low-pressure LA immediately as LV contraction begins — eliminating true isovolumetric contraction and producing a giant LA 'v' wave and holosystolic blowing murmur. The regurgitant volume returns in diastole, raising preload (EDV).",
        source: "Guyton ch 23; Costanzo ch 4"
      },
      {
        id: "wig-ar", short: "Aortic Regurg", title: "Aortic Regurgitation",
        stem: "Incompetent aortic cusps leak blood back into the LV throughout diastole. Predict the aortic and LV changes:",
        params: PRESETS.ar,
        questions: [
          { label: "Aortic diastolic pressure", ans: 0 },
          { label: "Arterial pulse pressure", ans: 2 },
          { label: "LV end-diastolic volume (EDV)", ans: 2 }
        ],
        explain: "Diastolic runoff back into the LV collapses aortic diastolic pressure (~45 mmHg), while high preload (EDV) increases stroke volume and systolic pressure — creating a wide pulse pressure (bounding water-hammer pulse) and an early decrescendo diastolic murmur.",
        source: "Guyton ch 23; First Aid"
      },
      {
        id: "wig-insp", short: "Inspiration S2", title: "Physiologic Splitting of S2",
        stem: "A healthy subject takes a deep inspiration (negative intrathoracic pressure pulls blood into the right heart). Predict how S2 behaves:",
        params: Object.assign({}, PRESETS.normal, { insp: true }),
        questions: [
          { label: "RV venous return & stroke volume", ans: 2 },
          { label: "Pulmonic valve closure (P2) timing", opts: ["Earlier", "Unchanged", "Delayed"], ans: 2 },
          { label: "A2–P2 split interval", ans: 2 }
        ],
        explain: "Inspiration lowers intrathoracic pressure, increasing systemic venous return to the RV while pooling blood in pulmonary capacitance vessels (transiently reducing LV filling). Increased RV stroke volume prolongs RV ejection, delaying P2 while A2 occurs slightly earlier — producing a wider physiologic S2 split.",
        source: "Costanzo ch 4; First Aid"
      },
      {
        id: "wig-ms", short: "Mitral Stenosis", title: "Rheumatic Mitral Stenosis",
        stem: "Rheumatic scarring narrows the mitral orifice, obstructing diastolic LV filling. Predict the LA pressure & sound changes:",
        params: PRESETS.ms,
        questions: [
          { label: "Mean LA pressure", ans: 2 },
          { label: "LV end-diastolic volume (EDV)", ans: 0 },
          { label: "Sound just after S2", opts: ["S3 gallop", "Opening snap", "S4 gallop"], ans: 1 }
        ],
        explain: "Elevated LA pressure forces the stiffened mitral leaflets open abruptly at MO, creating a high-pitched Opening Snap (OS) right after S2, followed by a low-pitched mid-diastolic rumble. Shorter S2–OS interval correlates with higher LA pressure (more severe stenosis).",
        source: "Guyton ch 23; First Aid"
      }
    ];

    /* Compute one cardiac cycle waveform for a given parameter set */
    function computeCycle(p) {
      var cycleMs = 60000 / p.hr;
      var sysFrac = clamp((170 + 0.16 * cycleMs) / cycleMs, 0.28, 0.48);
      var mc = 0.21;
      var ivc = p.lesion === "mr" ? 0.012 : 0.058;
      var ao = mc + ivc;
      var ac = ao + sysFrac - ivc;
      var ivr = p.lesion === "mr" || p.lesion === "ar" ? 0.025 : 0.078;
      var mo = ac + ivr;

      var edv = p.edv;
      var baseAoDia = p.lesion === "ar" ? 46 : p.lesion === "as" ? 72 : 80 * p.afterload;
      baseAoDia = clamp(baseAoDia, 38, 115);

      var lvSysPeak = 122 * p.inotropy * (0.45 + 0.55 * p.afterload) * (0.75 + 0.25 * (edv / 120));
      if (p.lesion === "as") lvSysPeak += 48;
      if (p.lesion === "mr") lvSysPeak -= 14;
      if (p.lesion === "ar") lvSysPeak += 22;
      lvSysPeak = clamp(lvSysPeak, 82, 195);

      var aoSysPeak = p.lesion === "as" ? lvSysPeak - 58 : lvSysPeak - 3;
      aoSysPeak = clamp(aoSysPeak, baseAoDia + 18, 190);
      var dicrotic = p.lesion === "ar" ? baseAoDia + 12 : lerp(baseAoDia, aoSysPeak, 0.42);

      var sv = (edv - 50) * clamp(p.inotropy, 0.45, 1.45) / (0.65 + 0.35 * p.afterload);
      if (p.lesion === "as") sv *= 0.85;
      if (p.lesion === "ms") sv *= 0.84;
      if (p.lesion === "ar") sv *= 1.25;
      if (p.lesion === "mr") sv *= 1.18;
      sv = clamp(sv, 24, edv - 22);
      var esv = clamp(edv - sv, 22, edv - 20);
      var ef = (sv / edv) * 100;

      var laBase = p.lesion === "ms" ? 22 : p.lesion === "mr" ? 15 : p.lesion === "hf" ? 17 : 7;
      var aKick = p.afib ? 0 : (p.lesion === "as" || p.lesion === "hf" ? 6.5 : 4.0);
      var vWave = p.lesion === "mr" ? 31 : p.lesion === "ms" ? 24 : laBase + 5;
      var lvEdp = p.lesion === "hf" || p.lesion === "as" || p.lesion === "ar" ? 18 : 9;

      var N = 160;
      var ecg = [], aop = [], lvp = [], lap = [], lvv = [], phono = [];

      for (var i = 0; i <= N; i++) {
        var u = i / N;
        /* ECG (mV) */
        var eVal = 0;
        if (!p.afib) {
          eVal += 0.16 * Math.exp(-Math.pow((u - 0.08) / 0.022, 2)); // P wave
        } else {
          eVal += 0.03 * Math.sin(u * 62) + 0.02 * Math.cos(u * 94); // fibrillatory baseline
        }
        eVal -= 0.12 * Math.exp(-Math.pow((u - (mc - 0.024)) / 0.007, 2)); // Q
        eVal += 1.05 * Math.exp(-Math.pow((u - (mc - 0.008)) / 0.008, 2)); // R
        eVal -= 0.28 * Math.exp(-Math.pow((u - (mc + 0.008)) / 0.008, 2)); // S
        eVal += 0.30 * Math.exp(-Math.pow((u - (ac - 0.035)) / 0.036, 2)); // T wave
        ecg.push([u, eVal]);

        /* LV Pressure & Volume & LA Pressure & Ao Pressure */
        var pLV, pAo, pLA, vLV;
        if (u < mc) {
          var tDia = u / mc;
          var kick = p.afib ? 0 : aKick * 0.6 / (1 + Math.exp(-(u - 0.11) / 0.02));
          pLV = (lvEdp - 3) + 3 * tDia + kick;
          pLA = laBase + (p.afib ? 0 : aKick * 1.05 * Math.exp(-Math.pow((u - 0.10) / 0.042, 2)));
          pAo = baseAoDia + (dicrotic - baseAoDia) * Math.exp(-3.2 * (u + 1 - ac));
          var kickVol = p.afib ? 0 : (edv * 0.14) * (1 / (1 + Math.exp(-(u - 0.11) / 0.025)));
          var baseFill = lerp(edv - sv * 0.25, edv - (p.afib ? 0 : edv * 0.14), tDia);
          vLV = clamp(baseFill + kickVol, esv, edv);
        } else if (u < ao) {
          var tIvc = (u - mc) / (ao - mc);
          pLV = lerp(lvEdp + (p.afib ? 0 : aKick * 0.2), baseAoDia, Math.pow(tIvc, 0.85));
          pLA = lerp(laBase + 2, laBase + 4 + (p.lesion === "mr" ? 6 : 0), Math.sin(tIvc * Math.PI));
          pAo = baseAoDia;
          vLV = p.lesion === "mr" ? lerp(edv, edv - sv * 0.08, tIvc) : edv;
        } else if (u < ac) {
          var tEj = (u - ao) / (ac - ao);
          var dome = Math.sin(Math.pow(tEj, 0.78) * Math.PI);
          var endP = lerp(baseAoDia, dicrotic, Math.pow(tEj, 1.5));
          pLV = endP - 1.5 * tEj + (lvSysPeak - baseAoDia) * dome;
          pAo = endP + (aoSysPeak - baseAoDia) * dome;
          pLA = lerp(laBase + 1, vWave, Math.pow(tEj, 1.3));
          if (p.lesion !== "mr") pLA -= 2.5 * Math.sin(tEj * Math.PI); // x descent
          var ejCurve = 0.5 - 0.5 * Math.cos(Math.pow(tEj, 0.82) * Math.PI);
          vLV = lerp(edv, esv, ejCurve);
        } else if (u < mo) {
          var tIvr = (u - ac) / (mo - ac);
          pLV = lerp(dicrotic - 2, laBase - 1, Math.pow(tIvr, 0.65));
          var notch = p.lesion === "ar" ? 0 : -5 * Math.exp(-Math.pow((tIvr - 0.08) / 0.05, 2)) + 2.5 * Math.exp(-Math.pow((tIvr - 0.3) / 0.14, 2));
          pAo = lerp(dicrotic, baseAoDia + (dicrotic - baseAoDia) * 0.75, tIvr) + notch;
          pLA = lerp(vWave, vWave * 0.95, tIvr);
          vLV = p.lesion === "ar" ? lerp(esv, esv + sv * 0.14, tIvr) : esv;
        } else {
          var tFill = (u - mo) / (1 - mo);
          var rapid = 1 - Math.exp(-4.0 * tFill);
          pLV = lerp(laBase - 1, lvEdp - 3, rapid);
          pLA = lerp(vWave * 0.94, laBase, Math.min(1, tFill * (p.lesion === "ms" ? 1.0 : 2.1)));
          pAo = lerp(baseAoDia + (dicrotic - baseAoDia) * 0.72, baseAoDia + 1, tFill);
          var vStart = p.lesion === "ar" ? esv + sv * 0.14 : esv;
          var vTarget = edv - (p.afib ? 0 : edv * 0.14);
          var fillShape = p.lesion === "ms" ? tFill : (1 - Math.exp(-3.4 * tFill)) / (1 - Math.exp(-3.4));
          vLV = lerp(vStart, vTarget, fillShape);
        }

        aop.push([u, pAo]);
        lvp.push([u, pLV]);
        lap.push([u, pLA]);
        lvv.push([u, vLV]);

        /* Phonocardiogram envelope */
        var s1 = 0.85 * Math.exp(-Math.pow((u - mc) / 0.011, 2));
        var a2 = 0.68 * (p.lesion === "as" ? 0.45 : 1) * Math.exp(-Math.pow((u - ac) / 0.009, 2));
        var p2Offset = p.insp ? 0.044 : 0.011;
        var p2 = 0.46 * Math.exp(-Math.pow((u - (ac + p2Offset)) / 0.009, 2));
        var s3 = p.lesion === "hf" || p.lesion === "mr" ? 0.34 * Math.exp(-Math.pow((u - (mo + 0.075)) / 0.013, 2)) : 0;
        var s4 = !p.afib && (p.lesion === "as" || p.lesion === "hf") ? 0.32 * Math.exp(-Math.pow((u - 0.125) / 0.013, 2)) : 0;
        var os = p.lesion === "ms" ? 0.42 * Math.exp(-Math.pow((u - (mo + 0.01)) / 0.007, 2)) : 0;
        var mur = 0;
        if (p.lesion === "as" && u > ao && u < ac) mur = 0.42 * Math.sin(((u - ao) / (ac - ao)) * Math.PI);
        if (p.lesion === "mr" && u > mc && u < ac) mur = 0.38;
        if (p.lesion === "ar" && u > ac && u < 0.92) mur = 0.38 * Math.exp(-3.2 * (u - ac));
        if (p.lesion === "ms" && u > mo + 0.03 && u < 0.94) mur = 0.28 * (0.7 + 0.3 * ((u - mo) / (1 - mo)));
        var carrier = Math.sin(u * 230);
        phono.push([u, (s1 + a2 + p2 + s3 + s4 + os + mur) * carrier]);
      }

      /* Build paired PV loop points */
      var pv = [];
      for (i = 0; i <= N; i++) {
        pv.push([lvv[i][1], lvp[i][1]]);
      }

      return {
        cycleMs: cycleMs, mc: mc, ao: ao, ac: ac, mo: mo, p2Offset: p2Offset,
        edv: edv, esv: esv, sv: sv, ef: ef,
        lvPeak: lvSysPeak, aoPeak: aoSysPeak, aoDia: baseAoDia, laV: vWave,
        ecg: ecg, aop: aop, lvp: lvp, lap: lap, lvv: lvv, phono: phono, pv: pv
      };
    }

    /* Simple Web Audio API S1/S2/S3/S4 synthesizer */
    var audioCtx = null, lastBeatHalf = -1;
    function triggerSound(kind, vol) {
      if (!state.sound || !state.playing) return;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        var now = audioCtx.currentTime;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(kind === "s1" ? 58 : kind === "s2" ? 84 : 42, now);
        osc.frequency.exponentialRampToValueAtTime(28, now + 0.08);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol || 0.22, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (_) { /* ignore blocked audio */ }
    }

    var ctx = createShell(root, {
      id: "wiggers",
      title: "Synchronized Wiggers Diagram, Valves & PV Loop",
      subtitle: "Explore cardiac cycle timing across ECG, aortic/LV/LA pressures, LV volume, valve states, heart sounds, and the live pressure–volume loop."
    }, {
      onRender: render,
      onReset: function () {
        Object.assign(state, PRESETS.normal, { preset: "normal", playing: true });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var wiggersCard = el("section", { class: "lp-card" });
    var wiggersSvgWrap = el("div", { class: "lp-svg-wrap" });
    var scrubBar = el("div", { style: "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px;" });
    var playBtn = el("button", { type: "button", class: "lp-btn is-primary" });
    var soundBtn = el("button", { type: "button", class: "lp-btn" });
    var scrubInput = el("input", { type: "range", min: 0, max: 1, step: 0.005, style: "flex:1 1 160px;accent-color:var(--lp-accent);" });
    var scrubLabel = el("span", { style: "font-size:0.8rem;font-weight:700;font-variant-numeric:tabular-nums;min-width:128px;text-align:right;color:var(--lp-ink2);" });
    scrubBar.appendChild(playBtn);
    scrubBar.appendChild(soundBtn);
    scrubBar.appendChild(scrubInput);
    scrubBar.appendChild(scrubLabel);

    wiggersCard.appendChild(el("h3", { class: "lp-card-h", text: "Cardiac Cycle & PV Loop (Click or drag chart to scrub)" }));
    wiggersCard.appendChild(ctx.lockBanner);
    wiggersCard.appendChild(metricsWrap);
    wiggersCard.appendChild(wiggersSvgWrap);
    wiggersCard.appendChild(scrubBar);

    var ctrlCard = el("section", { class: "lp-card" });
    ctrlCard.appendChild(el("h3", { class: "lp-card-h", text: "Valve Lesions & Hemodynamic Controls" }));
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button",
        class: "lp-btn",
        text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slidersDiv = el("div", { class: "lp-sliders" });
    var slHR = makeSlider({ key: "hr", label: "Heart Rate", min: 50, max: 135, step: 1, unit: "bpm" },
      function () { return state.hr; },
      function (v) { predictCard.unlock(); state.hr = v; state.preset = "custom"; render(); });
    var slEDV = makeSlider({ key: "edv", label: "Preload (LV EDV)", min: 85, max: 185, step: 1, unit: "mL" },
      function () { return state.edv; },
      function (v) { predictCard.unlock(); state.edv = v; state.preset = "custom"; render(); });
    var slIno = makeSlider({ key: "ino", label: "Contractility", min: 0.5, max: 1.5, step: 0.05, format: function (v) { return Math.round(v * 100) + "%"; } },
      function () { return state.inotropy; },
      function (v) { predictCard.unlock(); state.inotropy = v; state.preset = "custom"; render(); });
    var slAft = makeSlider({ key: "aft", label: "Afterload (SVR)", min: 0.6, max: 1.6, step: 0.05, format: function (v) { return Math.round(v * 100) + "%"; } },
      function () { return state.afterload; },
      function (v) { predictCard.unlock(); state.afterload = v; state.preset = "custom"; render(); });
    slidersDiv.appendChild(slHR.el);
    slidersDiv.appendChild(slEDV.el);
    slidersDiv.appendChild(slIno.el);
    slidersDiv.appendChild(slAft.el);
    ctrlCard.appendChild(slidersDiv);

    var toggleRow = el("div", { class: "lp-toggles" });
    var inspBtn = el("button", {
      type: "button", class: "lp-btn", text: "Inspiration (Split S2)",
      onclick: function () { predictCard.unlock(); state.insp = !state.insp; syncControls(); render(); }
    });
    var afibBtn = el("button", {
      type: "button", class: "lp-btn", text: "Atrial Fibrillation (No a-wave)",
      onclick: function () { predictCard.unlock(); state.afib = !state.afib; syncControls(); render(); }
    });
    toggleRow.appendChild(inspBtn);
    toggleRow.appendChild(afibBtn);
    ctrlCard.appendChild(toggleRow);

    var currentData = null, baseData = computeCycle(BASE);
    var playheadLine = null, pvDot = null, valveStatusEl = null;

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.normal, { preset: "normal" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(wiggersCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["S1 & S2", "S1 marks mitral/tricuspid closure (onset of IVC); S2 marks aortic/pulmonic closure (onset of IVR). Deep inspiration widens A2–P2 splitting."],
      ["Atrial Pressure Waves", "'a' = atrial contraction (absent in AFib); 'c' = tricuspid/mitral bulging during IVC; 'v' = passive atrial filling against closed AV valve (giant in MR)."],
      ["Isovolumetric Phases", "Both valves are closed during IVC (MC→AO) and IVR (AC→MO), keeping LV volume flat while pressure changes steeply (lost in MR/AR)."]
    ], "Guyton ch 9, ch 23; Costanzo ch 4; First Aid"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    playBtn.addEventListener("click", function () {
      state.playing = !state.playing;
      syncControls();
    });
    soundBtn.addEventListener("click", function () {
      state.sound = !state.sound;
      syncControls();
    });
    scrubInput.addEventListener("input", function () {
      state.playing = false;
      state.phase = parseFloat(scrubInput.value);
      syncControls();
      updatePlayheadOnly();
    });

    function syncControls() {
      slHR.sync(); slEDV.sync(); slIno.sync(); slAft.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      inspBtn.setAttribute("aria-pressed", state.insp ? "true" : "false");
      afibBtn.setAttribute("aria-pressed", state.afib ? "true" : "false");
      playBtn.textContent = state.playing ? "⏸ Pause" : "▶ Play";
      soundBtn.textContent = state.sound ? "🔊 Sounds On" : "🔇 Sounds Off";
      soundBtn.setAttribute("aria-pressed", state.sound ? "true" : "false");
      scrubInput.value = state.phase;
    }

    function phaseName(d, u) {
      if (u < d.mc) return "Atrial Systole / Late Diastole";
      if (u < d.ao) return "Isovolumetric Contraction";
      if (u < d.ac) return "Ventricular Ejection";
      if (u < d.mo) return "Isovolumetric Relaxation";
      return "Ventricular Filling";
    }

    function updatePlayheadOnly() {
      if (!currentData || !playheadLine || !pvDot) return;
      var u = state.phase;
      var xPos = 54 + u * 494;
      playheadLine.setAttribute("x1", xPos.toFixed(1));
      playheadLine.setAttribute("x2", xPos.toFixed(1));
      var vNow = interp1(currentData.lvv, u);
      var pNow = interp1(currentData.lvp, u);
      var px = 602 + ((vNow - 20) / 170) * 164;
      var py = 352 - (pNow / 200) * 280;
      pvDot.setAttribute("cx", px.toFixed(1));
      pvDot.setAttribute("cy", py.toFixed(1));
      scrubInput.value = u;
      scrubLabel.textContent = Math.round(u * currentData.cycleMs) + " / " + Math.round(currentData.cycleMs) + " ms";
      if (valveStatusEl) {
        var mvOpen = (u < currentData.mc || u >= currentData.mo);
        var avOpen = (u >= currentData.ao && u < currentData.ac);
        valveStatusEl.textContent = phaseName(currentData, u) + " · MV: " + (mvOpen ? "OPEN" : "CLOSED") + " · AV: " + (avOpen ? "OPEN" : "CLOSED");
      }
    }

    function render() {
      var activeParams = ctx.isLocked() ? BASE : state;
      currentData = computeCycle(activeParams);
      var d = currentData;
      var showRef = !ctx.isLocked() && (activeParams.lesion !== "none" || Math.abs(activeParams.edv - 120) > 6 || Math.abs(activeParams.inotropy - 1) > 0.08 || Math.abs(activeParams.afterload - 1) > 0.08);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "LV / Ao Peak", v: Math.round(d.lvPeak) + " / " + Math.round(d.aoPeak) + " mmHg", d: "Grad: " + Math.max(0, Math.round(d.lvPeak - d.aoPeak)) + " mmHg", color: "var(--lp-red)" },
        { k: "Aortic BP", v: Math.round(d.aoPeak) + " / " + Math.round(d.aoDia), d: "PP: " + Math.round(d.aoPeak - d.aoDia) + " mmHg" },
        { k: "EDV / ESV", v: Math.round(d.edv) + " / " + Math.round(d.esv) + " mL", d: "SV: " + Math.round(d.sv) + " mL" },
        { k: "Ejection Frac", v: Math.round(d.ef) + "%", d: "CO: " + fmt((d.sv * activeParams.hr) / 1000, 1) + " L/min", color: "var(--lp-teal)" }
      ]));

      /* Wiggers traces on top, PV loop below, so axis titles stay readable on a phone. */
      wiggersSvgWrap.innerHTML = "";
      var svg = svgEl("svg", {
        class: "lp-svg", viewBox: "0 0 440 780", role: "img",
        "aria-label": "Synchronized Wiggers diagram and LV pressure volume loop"
      });

      var x0 = 72, wW = 348;
      var mapWX = function (u) { return x0 + u * wW; };

      /* Phase background bands */
      var bands = [
        [0, d.mc, "1. Diastole/Atrial", 0.04],
        [d.mc, d.ao, "2. IVC", 0.09],
        [d.ao, d.ac, "3. Ejection", 0.05],
        [d.ac, d.mo, "4. IVR", 0.09],
        [d.mo, 1.0, "5. Filling", 0.04]
      ];
      bands.forEach(function (b) {
        svg.appendChild(svgEl("rect", {
          x: mapWX(b[0]), y: 20, width: mapWX(b[1]) - mapWX(b[0]), height: 374,
          fill: "var(--lp-ink)", "fill-opacity": b[3]
        }));
      });

      /* Track 1: ECG (y: 22..72) */
      svg.appendChild(svgEl("text", { x: 8, y: 48, fill: "var(--lp-ink3)", "font-size": 13, "font-weight": 700, text: "ECG" }));
      svg.appendChild(svgEl("path", { d: monotonePath(d.ecg, mapWX, function (v) { return 55 - v * 26; }), fill: "none", stroke: "var(--lp-green)", "stroke-width": 2 }));

      /* Track 2: Pressures (y: 84..242, 0..200 mmHg) */
      var pTop = 84, pBot = 242;
      var mapPY = function (mm) { return pBot - (clamp(mm, 0, 200) / 200) * (pBot - pTop); };
      [0, 50, 100, 150, 200].forEach(function (tick) {
        var yy = mapPY(tick);
        svg.appendChild(svgEl("line", { x1: x0, y1: yy, x2: x0 + wW, y2: yy, stroke: "var(--lp-line)", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: x0 - 8, y: yy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 13, text: tick }));
      });
      svg.appendChild(svgEl("text", { x: 10, y: 158, fill: "var(--lp-ink3)", "font-size": 13, "font-weight": 700, text: "mmHg" }));

      if (showRef) {
        svg.appendChild(svgEl("path", { d: monotonePath(baseData.aop, mapWX, mapPY), fill: "none", stroke: "var(--lp-red)", "stroke-width": 1.3, "stroke-dasharray": "4 3", opacity: 0.45 }));
        svg.appendChild(svgEl("path", { d: monotonePath(baseData.lvp, mapWX, mapPY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 1.3, "stroke-dasharray": "4 3", opacity: 0.45 }));
      }
      svg.appendChild(svgEl("path", { d: monotonePath(d.lap, mapWX, mapPY), fill: "none", stroke: "var(--lp-purple)", "stroke-width": 2 }));
      svg.appendChild(svgEl("path", { d: monotonePath(d.aop, mapWX, mapPY), fill: "none", stroke: "var(--lp-red)", "stroke-width": 2.3 }));
      svg.appendChild(svgEl("path", { d: monotonePath(d.lvp, mapWX, mapPY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 2.4 }));

      /* Valve event vertical markers + labels */
      [[d.mc, "MC"], [d.ao, "AO"], [d.ac, "AC"], [d.mo, "MO"]].forEach(function (ev) {
        var ex = mapWX(ev[0]);
        svg.appendChild(svgEl("line", { x1: ex, y1: 20, x2: ex, y2: 394, stroke: "var(--lp-ink3)", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0.65 }));
        svg.appendChild(svgEl("text", { x: ex, y: 16, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 12, "font-weight": 700, text: ev[1] }));
      });

      /* Track 3: LV Volume (y: 256..334, 20..190 mL) */
      var vTop = 256, vBot = 334;
      var mapVY = function (ml) { return vBot - ((clamp(ml, 20, 190) - 20) / 170) * (vBot - vTop); };
      [40, 100, 160].forEach(function (tick) {
        var yy = mapVY(tick);
        svg.appendChild(svgEl("line", { x1: x0, y1: yy, x2: x0 + wW, y2: yy, stroke: "var(--lp-line)", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: x0 - 8, y: yy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 13, text: tick }));
      });
      svg.appendChild(svgEl("text", { x: 10, y: 298, fill: "var(--lp-ink3)", "font-size": 13, "font-weight": 700, text: "mL" }));
      if (showRef) {
        svg.appendChild(svgEl("path", { d: monotonePath(baseData.lvv, mapWX, mapVY), fill: "none", stroke: "var(--lp-teal)", "stroke-width": 1.3, "stroke-dasharray": "4 3", opacity: 0.45 }));
      }
      svg.appendChild(svgEl("path", { d: monotonePath(d.lvv, mapWX, mapVY), fill: "none", stroke: "var(--lp-teal)", "stroke-width": 2.3 }));

      /* Track 4: Heart Sounds (y: 344..394) */
      svg.appendChild(svgEl("text", { x: 8, y: 373, fill: "var(--lp-ink3)", "font-size": 13, "font-weight": 700, text: "S1/S2" }));
      svg.appendChild(svgEl("path", { d: polyPath(d.phono, mapWX, function (v) { return 370 - v * 22; }, false), fill: "none", stroke: "var(--lp-amber)", "stroke-width": 1.6 }));
      svg.appendChild(svgEl("text", { x: mapWX(d.mc), y: 392, "text-anchor": "middle", fill: "var(--lp-amber)", "font-size": 9.5, "font-weight": 700, text: "S1" }));
      svg.appendChild(svgEl("text", { x: mapWX(d.ac), y: 392, "text-anchor": "middle", fill: "var(--lp-amber)", "font-size": 9.5, "font-weight": 700, text: activeParams.insp ? "A2 P2" : "S2" }));
      if (activeParams.lesion === "hf" || activeParams.lesion === "mr") {
        svg.appendChild(svgEl("text", { x: mapWX(d.mo + 0.08), y: 392, "text-anchor": "middle", fill: "var(--lp-amber)", "font-size": 9.5, "font-weight": 700, text: "S3" }));
      }
      if (!activeParams.afib && (activeParams.lesion === "as" || activeParams.lesion === "hf")) {
        svg.appendChild(svgEl("text", { x: mapWX(0.125), y: 392, "text-anchor": "middle", fill: "var(--lp-amber)", "font-size": 9.5, "font-weight": 700, text: "S4" }));
      }

      /* Live playhead vertical line */
      playheadLine = svgEl("line", { x1: mapWX(state.phase), y1: 18, x2: mapWX(state.phase), y2: 396, stroke: "var(--lp-accent)", "stroke-width": 2 });
      svg.appendChild(playheadLine);

      /* PV loop under the traces so both axes have room at phone width. */
      var pvX = function (v) { return 96 + ((clamp(v, 20, 190) - 20) / 170) * 300; };
      var pvY = function (p) { return 730 - (clamp(p, 0, 200) / 200) * 230; };
      svg.appendChild(svgEl("rect", { x: 88, y: 478, width: 320, height: 260, fill: "var(--lp-surf2)", stroke: "var(--lp-line)", rx: 6 }));
      svg.appendChild(svgEl("text", { x: 248, y: 468, "text-anchor": "middle", fill: "var(--lp-ink)", "font-size": 14, "font-weight": 700, text: "LV Pressure–Volume Loop" }));
      [50, 100, 150].forEach(function (v) {
        svg.appendChild(svgEl("text", { x: pvX(v), y: 752, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 13, text: v }));
      });
      svg.appendChild(svgEl("text", { x: 248, y: 770, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 13, text: "LV Volume (mL)" }));
      svg.appendChild(svgEl("text", { x: 28, y: 600, transform: "rotate(-90 28 600)", "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 13, text: "LV Pressure (mmHg)" }));
      [0, 50, 100, 150, 200].forEach(function (pr) {
        svg.appendChild(svgEl("text", { x: 84, y: pvY(pr) + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 13, text: pr }));
      });
      if (showRef) {
        svg.appendChild(svgEl("path", { d: polyPath(baseData.pv, pvX, pvY, true), fill: "none", stroke: "var(--lp-ink3)", "stroke-width": 1.3, "stroke-dasharray": "4 3", opacity: 0.55 }));
      }
      svg.appendChild(svgEl("path", { d: polyPath(d.pv, pvX, pvY, true), fill: "var(--lp-accent)", "fill-opacity": 0.14, stroke: "var(--lp-accent)", "stroke-width": 2.3 }));
      pvDot = svgEl("circle", { cx: pvX(d.edv), cy: pvY(10), r: 5, fill: "var(--lp-red)", stroke: "var(--lp-paper)", "stroke-width": 1.8 });
      svg.appendChild(pvDot);

      /* Live Valve Status footer inside SVG */
      valveStatusEl = svgEl("text", { x: 54, y: 416, fill: "var(--lp-ink)", "font-size": 11, "font-weight": 700 });
      svg.appendChild(valveStatusEl);

      /* Scrubbing by clicking/dragging on SVG */
      var dragging = false;
      function scrubFromEvent(e) {
        var rect = svg.getBoundingClientRect();
        var svgX = ((e.clientX - rect.left) / rect.width) * 440;
        if (svgX >= x0 && svgX <= x0 + wW) {
          state.playing = false;
          state.phase = clamp((svgX - x0) / wW, 0, 1);
          syncControls();
          updatePlayheadOnly();
        }
      }
      svg.addEventListener("pointerdown", function (e) { dragging = true; scrubFromEvent(e); });
      svg.addEventListener("pointermove", function (e) { if (dragging) scrubFromEvent(e); });
      window.addEventListener("pointerup", function up() { dragging = false; });

      wiggersSvgWrap.appendChild(svg);
      wiggersSvgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-red);" }), "Aortic P"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "LV P"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-purple);" }), "LA P"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-teal);" }), "LV Volume"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-green);" }), "ECG"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-amber);" }), "Sounds"]),
        showRef ? el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw is-dash" }), "Normal Baseline"]) : null
      ]));

      updatePlayheadOnly();
    }

    var rafId = null, lastTs = 0;
    function tick(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (state.playing && currentData) {
        var prev = state.phase;
        state.phase = (state.phase + (dt * 1000 * state.speed) / currentData.cycleMs) % 1;
        if (prev < currentData.mc && state.phase >= currentData.mc) triggerSound("s1", 0.24);
        if (prev < currentData.ac && state.phase >= currentData.ac) triggerSound("s2", 0.2);
        updatePlayheadOnly();
      }
      rafId = window.requestAnimationFrame(tick);
    }

    syncControls();
    render();
    rafId = window.requestAnimationFrame(tick);
    ctx.onCleanup(function () {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (audioCtx) { try { audioCtx.close(); } catch (_) {} }
    });
  }

  /* ──────────────────────────────────────────────────────────
     2. GUYTON VENOUS RETURN & CARDIAC OUTPUT (guyton)
  ────────────────────────────────────────────────────────── */
  function initGuyton(root) {
    var PRESETS = {
      normal:    { label: "Normal", msfp: 7.0, inotropy: 1.0, tpr: 1.0, peep: 0 },
      saline:    { label: "Saline / Volume+", msfp: 10.5, inotropy: 1.0, tpr: 0.92, peep: 0 },
      hemorrhage:{ label: "Hemorrhage", msfp: 4.2, inotropy: 1.15, tpr: 1.35, peep: 0 },
      avfistula: { label: "AV Fistula (↓TPR)", msfp: 7.0, inotropy: 1.18, tpr: 0.58, peep: 0 },
      symp:      { label: "Sympathetic / Epi", msfp: 8.6, inotropy: 1.5, tpr: 1.1, peep: 0 },
      hf:        { label: "Heart Failure", msfp: 9.2, inotropy: 0.52, tpr: 1.32, peep: 0 },
      vasopres:  { label: "Phenylephrine (↑TPR)", msfp: 7.4, inotropy: 0.95, tpr: 1.65, peep: 0 },
      peep:      { label: "High PEEP (+5)", msfp: 7.0, inotropy: 1.0, tpr: 1.0, peep: 5 }
    };

    var state = Object.assign({}, PRESETS.normal, { preset: "normal" });
    var BASE = Object.assign({}, PRESETS.normal);

    var SCENARIOS = [
      {
        id: "guy-saline", short: "Saline Bolus", title: "Rapid Isotonic Saline Infusion",
        stem: "A patient receives 1.5 L of IV isotonic saline, acutely expanding blood volume without altering ventricular contractility. Predict changes in MSFP, Cardiac Output, and Right Atrial Pressure (RAP):",
        params: PRESETS.saline,
        questions: [
          { label: "Mean systemic filling pressure (MSFP)", ans: 2 },
          { label: "Steady-state Cardiac Output (CO = VR)", ans: 2 },
          { label: "Right Atrial Pressure (RAP)", ans: 2 }
        ],
        explain: "Increased blood volume raises MSFP, shifting the venous return curve rightward/upward (parallel shift). Because the cardiac function curve is unchanged, the new intersection slides up the Frank-Starling curve: both RAP and CO (= VR) increase.",
        source: "Guyton ch 20; Costanzo ch 4"
      },
      {
        id: "guy-avf", short: "AV Fistula", title: "Large Arteriovenous (AV) Fistula",
        stem: "An AV shunt bypasses high-resistance arterioles, sharply lowering total peripheral resistance (TPR) while blood volume is unchanged. Predict the Guyton curve shifts:",
        params: PRESETS.avfistula,
        questions: [
          { label: "Venous return curve slope (1 / R_VR)", opts: ["Flatter (↓ slope)", "Unchanged", "Steeper (↑ slope)"], ans: 2 },
          { label: "Mean systemic filling pressure (MSFP)", ans: 1 },
          { label: "Steady-state Cardiac Output", ans: 2 }
        ],
        explain: "Decreased TPR reduces resistance to venous return (steepening the VR curve counterclockwise around an unchanged MSFP x-intercept) and reduces LV afterload (raising the cardiac function curve). The operating point jumps to a much higher CO.",
        source: "Guyton ch 20; Costanzo ch 4"
      },
      {
        id: "guy-hem", short: "Hemorrhage", title: "Acute Moderate Hemorrhage",
        stem: "Acute blood loss reduces circulating blood volume, triggering compensatory sympathetic arteriolar constriction. Predict MSFP and Cardiac Output:",
        params: PRESETS.hemorrhage,
        questions: [
          { label: "Mean systemic filling pressure (MSFP)", ans: 0 },
          { label: "Venous return curve", opts: ["Shifts left", "Unchanged", "Shifts right"], ans: 0 },
          { label: "Steady-state Cardiac Output", ans: 0 }
        ],
        explain: "Loss of stressed blood volume drops MSFP, shifting the venous return curve leftward. Even with reflex sympathetic venoconstriction and inotropy, CO falls below normal unless volume is restored.",
        source: "Guyton ch 20; Costanzo ch 4"
      },
      {
        id: "guy-hf", short: "Heart Failure", title: "Acute Systolic Heart Failure + Fluid Retention",
        stem: "Myocardial infarction depresses contractility, followed by renal Na+/water retention (raising MSFP). Predict the new equilibrium operating point:",
        params: PRESETS.hf,
        questions: [
          { label: "Cardiac function curve slope", opts: ["Lower / depressed", "Unchanged", "Higher / steeper"], ans: 0 },
          { label: "Right Atrial Pressure (RAP)", ans: 2 },
          { label: "Steady-state Cardiac Output", ans: 0 }
        ],
        explain: "Reduced contractility depresses the cardiac function curve downward. Renal fluid retention raises MSFP, shifting the VR curve rightward to partially rescue CO, but at the cost of a markedly elevated RAP (systemic/jugular venous congestion).",
        source: "Guyton ch 20, ch 22; Costanzo ch 4"
      },
      {
        id: "guy-peep", short: "High PEEP", title: "Positive-Pressure Ventilation (PEEP)",
        stem: "High PEEP raises intrathoracic pressure by +5 mmHg around the heart without changing blood volume. Predict how the cardiac curve and CO shift:",
        params: PRESETS.peep,
        questions: [
          { label: "Cardiac function curve along RAP axis", opts: ["Shifts left", "Unchanged", "Shifts right"], ans: 2 },
          { label: "Right Atrial Pressure (RAP)", ans: 2 },
          { label: "Cardiac Output (CO)", ans: 0 }
        ],
        explain: "Because RAP is referenced to atmospheric pressure, raising intrathoracic pressure shifts the cardiac function curve rightward by +ΔP_IT (higher RAP is needed for the same transmural filling pressure). That pushes the intersection down the VR curve: RAP rises while CO falls.",
        source: "Guyton ch 20"
      }
    ];

    function calcCO(p, rap) {
      var effRap = rap - p.peep;
      var maxCO = 12.6 * p.inotropy / (0.65 + 0.35 * p.tpr);
      if (effRap <= -1.2) return 0;
      var k = 0.255 * Math.pow(p.inotropy, 0.25);
      return Math.max(0, maxCO * (1 - Math.exp(-k * (effRap + 1.2))));
    }

    function calcVR(p, rap) {
      var rvr = 0.45 + 0.55 * p.tpr;
      var effRap = Math.max(0, rap); // great veins collapse when RAP <= 0 mmHg
      return Math.max(0, (p.msfp - effRap) / rvr);
    }

    function solveOperatingPoint(p) {
      var lo = -3.5, hi = 15;
      for (var iter = 0; iter < 48; iter++) {
        var mid = 0.5 * (lo + hi);
        if (calcCO(p, mid) > calcVR(p, mid)) hi = mid;
        else lo = mid;
      }
      var rap = 0.5 * (lo + hi);
      return { rap: rap, co: calcVR(p, rap), rvr: 0.45 + 0.55 * p.tpr };
    }

    var ctx = createShell(root, {
      id: "guyton",
      title: "Guyton Venous Return & Cardiac Function Curves",
      subtitle: "Find the steady-state operating point where Cardiac Output equals Venous Return across MSFP, TPR, contractility, and intrathoracic pressure."
    }, {
      onRender: render,
      onReset: function () {
        Object.assign(state, PRESETS.normal, { preset: "normal" });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-svg-wrap" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Vascular & Cardiac Equilibrium" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Presets & Hemodynamic Parameters" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slMSFP = makeSlider({ key: "msfp", label: "Blood Volume / Venous Tone (MSFP)", min: 3, max: 13, step: 0.2, dec: 1, unit: "mmHg" },
      function () { return state.msfp; },
      function (v) { predictCard.unlock(); state.msfp = v; state.preset = "custom"; render(); });
    var slIno = makeSlider({ key: "gino", label: "Inotropy / Sympathetic Drive", min: 0.4, max: 1.8, step: 0.05, format: function (v) { return Math.round(v * 100) + "%"; } },
      function () { return state.inotropy; },
      function (v) { predictCard.unlock(); state.inotropy = v; state.preset = "custom"; render(); });
    var slTPR = makeSlider({ key: "gtpr", label: "Total Peripheral Resistance (TPR)", min: 0.5, max: 2.0, step: 0.05, format: function (v) { return Math.round(v * 100) + "%"; } },
      function () { return state.tpr; },
      function (v) { predictCard.unlock(); state.tpr = v; state.preset = "custom"; render(); });
    var slPEEP = makeSlider({ key: "gpeep", label: "Intrathoracic Pressure (PEEP)", min: -2, max: 8, step: 0.5, dec: 1, unit: "mmHg" },
      function () { return state.peep; },
      function (v) { predictCard.unlock(); state.peep = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slMSFP.el, slIno.el, slTPR.el, slPEEP.el]));

    var baseOp = solveOperatingPoint(BASE);

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.normal, { preset: "normal" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["MSFP (x-intercept)", "Set by blood volume and venous compliance (venoconstriction ↑ MSFP). Shifts the venous return curve parallel without changing its slope."],
      ["TPR (Slope of both curves)", "↑ TPR flattens the venous return curve (↑ R_VR) and depresses the cardiac curve (↑ afterload); ↓ TPR (AV fistula) steepens both."],
      ["Venous Collapse Plateau", "When RAP falls below 0 mmHg, extrathoracic great veins collapse, capping venous return at MSFP / R_VR."]
    ], "Guyton ch 20; Costanzo ch 4"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slMSFP.sync(); slIno.sync(); slTPR.sync(); slPEEP.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
    }

    function sampleCurve(fn) {
      var pts = [];
      for (var r = -4; r <= 14; r += 0.25) pts.push([r, fn(r)]);
      return pts;
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var op = solveOperatingPoint(p);
      var showRef = !ctx.isLocked() && (Math.abs(p.msfp - 7) > 0.1 || Math.abs(p.inotropy - 1) > 0.02 || Math.abs(p.tpr - 1) > 0.02 || Math.abs(p.peep) > 0.1);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "Cardiac Output (= VR)", v: fmt(op.co, 2) + " L/min", d: "Normal: 5.0 L/min", color: "var(--lp-accent)" },
        { k: "Right Atrial Pressure", v: fmt(op.rap, 1) + " mmHg", d: "Normal: 2.0 mmHg", color: "var(--lp-blue)" },
        { k: "MSFP (x-intercept)", v: fmt(p.msfp, 1) + " mmHg", d: "R_VR: " + fmt(op.rvr, 2) + " units", color: "var(--lp-red)" }
      ]));

      svgWrap.innerHTML = "";
      var svg = svgEl("svg", { class: "lp-svg", viewBox: "0 0 620 380", role: "img", "aria-label": "Guyton venous return and cardiac function curves" });
      var x0 = 58, x1 = 592, y0 = 24, y1 = 330;
      var mapX = function (r) { return x0 + ((r + 4) / 18) * (x1 - x0); };
      var mapY = function (c) { return y1 - (clamp(c, 0, 14) / 14) * (y1 - y0); };

      /* Collapse zone shading (RAP <= 0) */
      svg.appendChild(svgEl("rect", { x: x0, y: y0, width: mapX(0) - x0, height: y1 - y0, fill: "var(--lp-ink)", "fill-opacity": 0.04 }));
      svg.appendChild(svgEl("text", { x: (x0 + mapX(0)) / 2, y: y0 + 16, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 9.5, text: "Vein collapse" }));

      [-4, -2, 0, 2, 4, 6, 8, 10, 12, 14].forEach(function (rx) {
        var gx = mapX(rx);
        svg.appendChild(svgEl("line", { x1: gx, y1: y0, x2: gx, y2: y1, stroke: "var(--lp-line)", "stroke-width": rx === 0 ? 1.5 : 1 }));
        svg.appendChild(svgEl("text", { x: gx, y: y1 + 16, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 10.5, text: rx }));
      });
      [0, 2, 4, 6, 8, 10, 12, 14].forEach(function (cy) {
        var gy = mapY(cy);
        svg.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: x0 - 8, y: gy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 10.5, text: cy }));
      });
      svg.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 368, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11.5, "font-weight": 600, text: "Right Atrial Pressure (RAP, mmHg)" }));
      svg.appendChild(svgEl("text", { x: 16, y: (y0 + y1) / 2, transform: "rotate(-90 16 " + ((y0 + y1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11.5, "font-weight": 600, text: "CO / Venous Return (L/min)" }));

      if (showRef) {
        svg.appendChild(svgEl("path", { d: monotonePath(sampleCurve(function (r) { return calcCO(BASE, r); }), mapX, mapY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 1.6, "stroke-dasharray": "5 4", opacity: 0.45 }));
        svg.appendChild(svgEl("path", { d: polyPath(sampleCurve(function (r) { return calcVR(BASE, r); }), mapX, mapY, false), fill: "none", stroke: "var(--lp-red)", "stroke-width": 1.6, "stroke-dasharray": "5 4", opacity: 0.45 }));
        svg.appendChild(svgEl("circle", { cx: mapX(baseOp.rap), cy: mapY(baseOp.co), r: 4.5, fill: "var(--lp-paper)", stroke: "var(--lp-ink3)", "stroke-width": 2 }));
      }

      svg.appendChild(svgEl("path", { d: monotonePath(sampleCurve(function (r) { return calcCO(p, r); }), mapX, mapY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 2.8 }));
      svg.appendChild(svgEl("path", { d: polyPath(sampleCurve(function (r) { return calcVR(p, r); }), mapX, mapY, false), fill: "none", stroke: "var(--lp-red)", "stroke-width": 2.8 }));

      /* MSFP intercept & operating point */
      svg.appendChild(svgEl("circle", { cx: mapX(p.msfp), cy: mapY(0), r: 5, fill: "var(--lp-red)" }));
      svg.appendChild(svgEl("text", { x: mapX(p.msfp) + 14, y: mapY(0) - 14, "text-anchor": "start", fill: "var(--lp-red)", "font-size": 13, "font-weight": 700, text: "MSFP " + fmt(p.msfp, 1) }));

      svg.appendChild(svgEl("line", { x1: mapX(op.rap), y1: mapY(op.co), x2: mapX(op.rap), y2: y1, stroke: "var(--lp-accent)", "stroke-width": 1.2, "stroke-dasharray": "3 3" }));
      svg.appendChild(svgEl("line", { x1: x0, y1: mapY(op.co), x2: mapX(op.rap), y2: mapY(op.co), stroke: "var(--lp-accent)", "stroke-width": 1.2, "stroke-dasharray": "3 3" }));
      svg.appendChild(svgEl("circle", { cx: mapX(op.rap), cy: mapY(op.co), r: 6.5, fill: "var(--lp-accent)", stroke: "var(--lp-paper)", "stroke-width": 2 }));
      svg.appendChild(svgEl("text", { x: mapX(op.rap) + 10, y: mapY(op.co) - 9, fill: "var(--lp-ink)", "font-size": 11, "font-weight": 700, text: "(" + fmt(op.rap, 1) + ", " + fmt(op.co, 1) + ")" }));

      svgWrap.appendChild(svg);
      svgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "Cardiac Function (Frank-Starling)"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-red);" }), "Venous Return Curve"]),
        showRef ? el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw is-dash" }), "Normal Baseline"]) : null
      ]));
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     3. HEART FAILURE & HEMODYNAMICS (hf)
  ────────────────────────────────────────────────────────── */
  function initHF(root) {
    var PRESETS = {
      normal:   { label: "Normal", ees: 2.2, stiff: 0.016, edv: 120, ea: 1.45, hr: 75, drugs: {} },
      hfref:    { label: "HFrEF", ees: 0.85, stiff: 0.015, edv: 185, ea: 1.95, hr: 95, drugs: {} },
      hfpef:    { label: "HFpEF", ees: 2.25, stiff: 0.032, edv: 108, ea: 1.85, hr: 82, drugs: {} },
      shock:    { label: "Cardiogenic Shock", ees: 0.62, stiff: 0.018, edv: 192, ea: 2.35, hr: 112, drugs: {} },
      highout:  { label: "High-Output HF", ees: 2.3, stiff: 0.016, edv: 162, ea: 0.65, hr: 108, drugs: {} }
    };

    var DRUGS = [
      { key: "acei", label: "ACEi / ARNI" },
      { key: "bb", label: "Beta-Blocker" },
      { key: "loop", label: "Loop Diuretic" },
      { key: "dig", label: "Digoxin" }
    ];

    var state = { ees: 2.2, stiff: 0.016, edv: 120, ea: 1.45, hr: 75, drugs: {}, preset: "normal" };
    var BASE = PRESETS.normal;

    var SCENARIOS = [
      {
        id: "hf-hfref", short: "HFrEF vs Normal", title: "Systolic Heart Failure (HFrEF)",
        stem: "Ischemic cardiomyopathy sharply reduces LV contractility (ESPVR slope E_es) and triggers fluid retention. Predict the PV loop changes:",
        params: PRESETS.hfref,
        questions: [
          { label: "End-systolic volume (ESV)", ans: 2 },
          { label: "Ejection fraction (EF)", ans: 0 },
          { label: "Pulmonary capillary wedge pressure (PCWP)", ans: 2 }
        ],
        explain: "Depressed ESPVR lowers stroke volume and increases ESV; EF falls below 40%. Neurohormonal Na+/water retention shifts EDV rightward along the EDPVR, raising LVEDP and PCWP (pulmonary congestion).",
        source: "Guyton ch 22; Costanzo ch 4; First Aid"
      },
      {
        id: "hf-hfpef", short: "HFpEF", title: "Diastolic Heart Failure (HFpEF)",
        stem: "Longstanding hypertension produces concentric LV hypertrophy and fibrosis, making the ventricle stiff while preserving systolic squeeze. Predict the PV loop & EF:",
        params: PRESETS.hfpef,
        questions: [
          { label: "EDPVR curve slope (ventricular stiffness)", opts: ["Flatter / compliant", "Unchanged", "Steeper / shifted up-left"], ans: 2 },
          { label: "Ejection fraction (EF)", opts: ["Severely reduced (<35%)", "Preserved (≥50%)", "Zero"], ans: 1 },
          { label: "LVEDP / PCWP", ans: 2 }
        ],
        explain: "In HFpEF, impaired relaxation and stiff myocardium shift EDPVR upward and leftward. Even at a normal or smaller EDV, LVEDP and PCWP spike (causing dyspnea and pulmonary edema) while EF remains ≥50%.",
        source: "Costanzo ch 4; Robbins ch 12; First Aid"
      },
      {
        id: "hf-loop", short: "Loop Diuretic", title: "Furosemide in Decompensated HFrEF",
        stem: "A patient in acute decompensated HFrEF (flat Frank-Starling plateau) receives IV furosemide, lowering preload (EDV). Predict PCWP and Stroke Volume:",
        params: Object.assign({}, PRESETS.hfref, { drugs: { loop: true } }),
        questions: [
          { label: "PCWP / pulmonary congestion", ans: 0 },
          { label: "LV end-diastolic volume (EDV)", ans: 0 },
          { label: "Stroke volume (on flat HFrEF plateau)", opts: ["Drops sharply", "Maintained / slight change", "Doubles"], ans: 1 }
        ],
        explain: "Loop diuretics reduce preload (EDV), markedly lowering LVEDP/PCWP and relieving pulmonary edema. Because the failing heart sits on the flat portion of the Starling curve, cardiac output is preserved unless over-diuresed.",
        source: "Katzung ch 13, ch 15; Costanzo ch 4"
      },
      {
        id: "hf-acei", short: "ACEi / ARNI", title: "Afterload Reduction in HFrEF",
        stem: "Adding an ACE inhibitor / ARNI blocks Ang II vasoconstriction and aldosterone in HFrEF. Predict the arterial elastance (E_a) and stroke volume changes:",
        params: Object.assign({}, PRESETS.hfref, { drugs: { acei: true } }),
        questions: [
          { label: "Afterload (TPR / E_a slope)", ans: 0 },
          { label: "Stroke volume", ans: 2 },
          { label: "End-systolic volume (ESV)", ans: 0 }
        ],
        explain: "Reducing afterload (flatter E_a line) makes it easier for the weak LV to eject blood against lower aortic impedance, lowering ESV and increasing stroke volume and EF while curbing RAAS-driven remodeling.",
        source: "Katzung ch 13; Costanzo ch 4"
      },
      {
        id: "hf-high", short: "High-Output HF", title: "High-Output Heart Failure",
        stem: "Severe chronic anemia or a large systemic AV shunt drops systemic vascular resistance (afterload) dramatically. Predict CO and filling pressure (PCWP):",
        params: PRESETS.highout,
        questions: [
          { label: "Afterload (TPR / E_a)", ans: 0 },
          { label: "Resting Cardiac Output", ans: 2 },
          { label: "PCWP / Filling pressure", ans: 2 }
        ],
        explain: "Very low TPR drives high venous return and elevated cardiac output, yet relative arterial underfilling still activates RAAS/SNS salt retention, elevating preload and PCWP — producing signs of congestion despite high CO.",
        source: "Guyton ch 22; First Aid"
      }
    ];

    function effectiveParams(raw) {
      var d = raw.drugs || {};
      var ees = raw.ees * (d.dig ? 1.24 : 1.0) * (d.bb ? 0.94 : 1.0);
      var ea = raw.ea * (d.acei ? 0.72 : 1.0);
      var edv = raw.edv * (d.loop ? 0.83 : 1.0) * (d.acei ? 0.93 : 1.0);
      var hr = raw.hr * (d.bb ? 0.78 : 1.0) * (d.dig ? 0.90 : 1.0);
      return { ees: ees, stiff: raw.stiff, edv: clamp(edv, 72, 220), ea: clamp(ea, 0.45, 2.8), hr: clamp(hr, 48, 130), drugs: d };
    }

    function solvePV(p) {
      var v0 = 15, p0 = 2.6;
      var ped = p0 * (Math.exp(p.stiff * (p.edv - v0)) - 1);
      var vd = 10;
      var esv = clamp((p.ea * p.edv + p.ees * vd) / (p.ees + p.ea), 20, p.edv - 12);
      var pes = p.ees * (esv - vd);
      var sv = p.edv - esv;
      var ef = (sv / p.edv) * 100;
      var co = (sv * p.hr) / 1000;
      var pcwp = clamp(ped + 2.5, 5, 40);
      var sns = clamp((5.2 - co) * 28 + (1.4 - p.ees) * 22 + (p.drugs.bb ? -26 : 0), 10, 98);
      var raas = clamp((5.2 - co) * 30 + (pcwp - 12) * 1.4 + (p.drugs.acei ? -35 : 0), 10, 98);
      var bnp = clamp((pcwp - 8) * 3.4 + (p.drugs.acei ? -10 : 0), 5, 98);
      return { p: p, v0: v0, p0: p0, vd: vd, ped: ped, esv: esv, pes: pes, sv: sv, ef: ef, co: co, pcwp: pcwp, sns: sns, raas: raas, bnp: bnp };
    }

    var ctx = createShell(root, {
      id: "hf",
      title: "Heart Failure, PV Loops & Neurohormonal Compensation",
      subtitle: "Compare HFrEF, HFpEF, shock, and high-output failure on the PV loop and see how GDMT drugs reshape preload, afterload, and RAAS/SNS activation."
    }, {
      onRender: render,
      onReset: function () {
        state = { ees: 2.2, stiff: 0.016, edv: 120, ea: 1.45, hr: 75, drugs: {}, preset: "normal" };
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-svg-wrap" });
    var barsWrap = el("div", { class: "lp-bars", style: "margin-top:12px;" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "LV Pressure–Volume Coupling & Neurohormonal Drive" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap,
      barsWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Phenotypes, Sliders & GDMT Pharmacology" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          var pr = PRESETS[k];
          state = { ees: pr.ees, stiff: pr.stiff, edv: pr.edv, ea: pr.ea, hr: pr.hr, drugs: {}, preset: k };
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slEes = makeSlider({ key: "hfees", label: "Contractility (E_es)", min: 0.5, max: 3.0, step: 0.05, dec: 2, unit: "mmHg/mL" },
      function () { return state.ees; }, function (v) { predictCard.unlock(); state.ees = v; state.preset = "custom"; render(); });
    var slStiff = makeSlider({ key: "hfstiff", label: "Ventricular Stiffness (EDPVR)", min: 0.010, max: 0.036, step: 0.001, dec: 3 },
      function () { return state.stiff; }, function (v) { predictCard.unlock(); state.stiff = v; state.preset = "custom"; render(); });
    var slEDV = makeSlider({ key: "hfedv", label: "Baseline Preload (EDV)", min: 85, max: 210, step: 2, unit: "mL" },
      function () { return state.edv; }, function (v) { predictCard.unlock(); state.edv = v; state.preset = "custom"; render(); });
    var slEa = makeSlider({ key: "hfea", label: "Afterload (Arterial Elastance E_a)", min: 0.55, max: 2.5, step: 0.05, dec: 2 },
      function () { return state.ea; }, function (v) { predictCard.unlock(); state.ea = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slEes.el, slStiff.el, slEDV.el, slEa.el]));

    var drugRow = el("div", { class: "lp-toggles" });
    var drugBtns = {};
    DRUGS.forEach(function (dr) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: dr.label,
        onclick: function () {
          predictCard.unlock();
          state.drugs[dr.key] = !state.drugs[dr.key];
          syncControls();
          render();
        }
      });
      drugBtns[dr.key] = b;
      drugRow.appendChild(b);
    });
    ctrlCard.appendChild(drugRow);

    var baseSol = solvePV(effectiveParams(BASE));

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      state = { ees: params.ees, stiff: params.stiff, edv: params.edv, ea: params.ea, hr: params.hr, drugs: Object.assign({}, params.drugs || {}), preset: "challenge" };
      syncControls();
      render();
    }, function () {
      state = { ees: BASE.ees, stiff: BASE.stiff, edv: BASE.edv, ea: BASE.ea, hr: BASE.hr, drugs: {}, preset: "normal" };
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["HFrEF vs HFpEF", "HFrEF lowers ESPVR (EF < 40%, dilated EDV/ESV); HFpEF steepens EDPVR (EF ≥ 50%, high LVEDP/PCWP)."],
      ["Neurohormonal Trap", "Low CO activates SNS and RAAS (Ang II + aldosterone), acutely supporting MAP but chronically worsening afterload, preload congestion, and remodeling."],
      ["GDMT Mortality Benefit", "ACEi/ARNI, beta-blockers, MRAs, and SGLT2i blunt maladaptive remodeling; loop diuretics relieve congestion without prolonging survival."]
    ], "Guyton ch 22; Costanzo ch 4; Katzung ch 13"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slEes.sync(); slStiff.sync(); slEDV.sync(); slEa.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      DRUGS.forEach(function (dr) {
        drugBtns[dr.key].setAttribute("aria-pressed", !ctx.isLocked() && state.drugs[dr.key] ? "true" : "false");
      });
    }

    function render() {
      var raw = ctx.isLocked() ? BASE : state;
      var sol = solvePV(effectiveParams(raw));
      var p = sol.p;
      var showRef = !ctx.isLocked() && (Math.abs(p.ees - BASE.ees) > 0.05 || Math.abs(p.stiff - BASE.stiff) > 0.001 || Math.abs(p.edv - BASE.edv) > 3 || Math.abs(p.ea - BASE.ea) > 0.05);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "Ejection Fraction", v: fmt(sol.ef, 0) + "%", d: "SV: " + fmt(sol.sv, 0) + " mL", color: sol.ef < 40 ? "var(--lp-red)" : "var(--lp-teal)" },
        { k: "Cardiac Output", v: fmt(sol.co, 1) + " L/min", d: "HR: " + Math.round(p.hr) + " bpm", color: "var(--lp-accent)" },
        { k: "PCWP (Est.)", v: fmt(sol.pcwp, 0) + " mmHg", d: sol.pcwp > 18 ? "Pulm congestion" : "Normal <15", color: sol.pcwp > 18 ? "var(--lp-amber)" : "var(--lp-green)" },
        { k: "EDV / ESV", v: fmt(p.edv, 0) + " / " + fmt(sol.esv, 0), d: "Pes: " + fmt(sol.pes, 0) + " mmHg" }
      ]));

      svgWrap.innerHTML = "";
      var svg = svgEl("svg", { class: "lp-svg", viewBox: "0 0 600 350", role: "img", "aria-label": "LV Pressure Volume loop with ESPVR, EDPVR, and arterial elastance" });
      var x0 = 56, x1 = 576, y0 = 20, y1 = 304;
      var mapX = function (v) { return x0 + (clamp(v, 0, 230) / 230) * (x1 - x0); };
      var mapY = function (pr) { return y1 - (clamp(pr, 0, 180) / 180) * (y1 - y0); };

      [0, 50, 100, 150, 200].forEach(function (vx) {
        var gx = mapX(vx);
        svg.appendChild(svgEl("line", { x1: gx, y1: y0, x2: gx, y2: y1, stroke: "var(--lp-line)", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: gx, y: y1 + 16, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 10.5, text: vx }));
      });
      [0, 40, 80, 120, 160].forEach(function (py) {
        var gy = mapY(py);
        svg.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: x0 - 8, y: gy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 10.5, text: py }));
      });
      svg.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 338, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11.5, "font-weight": 600, text: "LV Volume (mL)" }));
      svg.appendChild(svgEl("text", { x: 16, y: (y0 + y1) / 2, transform: "rotate(-90 16 " + ((y0 + y1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11.5, "font-weight": 600, text: "LV Pressure (mmHg)" }));

      function buildLoopPts(s) {
        var q = s.p;
        var edpPts = [];
        for (var v = s.v0; v <= 220; v += 5) edpPts.push([v, s.p0 * (Math.exp(q.stiff * (v - s.v0)) - 1)]);
        var espPts = [[s.vd, 0], [Math.min(220, s.vd + 175 / q.ees), Math.min(175, q.ees * 205)]];
        var loop = [
          [s.esv, s.p0 * (Math.exp(q.stiff * (s.esv - s.v0)) - 1)],
          [lerp(s.esv, q.edv, 0.5), s.p0 * (Math.exp(q.stiff * (lerp(s.esv, q.edv, 0.5) - s.v0)) - 1)],
          [q.edv, s.ped],
          [q.edv, Math.min(172, s.pes * 0.78)],
          [lerp(q.edv, s.esv, 0.5), Math.min(175, s.pes * 1.12)],
          [s.esv, Math.min(175, s.pes)],
          [s.esv, s.p0 * (Math.exp(q.stiff * (s.esv - s.v0)) - 1)]
        ];
        return { edpPts: edpPts, espPts: espPts, loop: loop };
      }

      if (showRef) {
        var bG = buildLoopPts(baseSol);
        svg.appendChild(svgEl("path", { d: polyPath(bG.loop, mapX, mapY, true), fill: "none", stroke: "var(--lp-ink3)", "stroke-width": 1.6, "stroke-dasharray": "5 4", opacity: 0.55 }));
      }
      var cG = buildLoopPts(sol);
      svg.appendChild(svgEl("path", { d: monotonePath(cG.edpPts, mapX, mapY), fill: "none", stroke: "var(--lp-purple)", "stroke-width": 2 }));
      svg.appendChild(svgEl("path", { d: polyPath(cG.espPts, mapX, mapY, false), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 2 }));
      svg.appendChild(svgEl("line", { x1: mapX(p.edv), y1: mapY(0), x2: mapX(sol.esv), y2: mapY(sol.pes), stroke: "var(--lp-amber)", "stroke-width": 1.6, "stroke-dasharray": "4 3" }));
      svg.appendChild(svgEl("path", { d: monotonePath(cG.loop, mapX, mapY), fill: "var(--lp-accent)", "fill-opacity": 0.16, stroke: "var(--lp-accent)", "stroke-width": 2.6 }));
      svg.appendChild(svgEl("circle", { cx: mapX(sol.esv), cy: mapY(sol.pes), r: 4.5, fill: "var(--lp-red)" }));
      svg.appendChild(svgEl("circle", { cx: mapX(p.edv), cy: mapY(sol.ped), r: 4.5, fill: "var(--lp-purple)" }));

      svgWrap.appendChild(svg);
      svgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-accent);" }), "PV Loop (Stroke Work)"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "ESPVR (Contractility)"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-purple);" }), "EDPVR (Compliance)"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw is-dash", style: "color:var(--lp-amber);" }), "E_a (Afterload)"])
      ]));

      barsWrap.innerHTML = "";
      [
        ["Sympathetic Tone", sol.sns, "var(--lp-red)"],
        ["RAAS (Ang II / Aldo)", sol.raas, "var(--lp-amber)"],
        ["BNP / ANP Stretch", sol.bnp, "var(--lp-teal)"]
      ].forEach(function (b) {
        barsWrap.appendChild(el("div", { class: "lp-bar-row" }, [
          el("span", { text: b[0], style: "font-weight:600;color:var(--lp-ink2);" }),
          el("div", { class: "lp-bar-track" }, [
            el("div", { class: "lp-bar-fill", style: "width:" + Math.round(b[1]) + "%;background:" + b[2] + ";" })
          ]),
          el("span", { class: "lp-bar-val", text: Math.round(b[1]) + "%" })
        ]));
      });
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     4. PULMONARY V/Q MATCHING & GAS EXCHANGE (vq)
  ────────────────────────────────────────────────────────── */
  function initVQ(root) {
    var PRESETS = {
      normal:  { label: "Normal (Upright)", vq: 0.8, shunt: 2, ds: 0, fio2: 21, hpv: true, posture: "upright" },
      pe:      { label: "Pulm Embolism", vq: 2.8, shunt: 4, ds: 38, fio2: 21, hpv: true, posture: "upright" },
      shunt:   { label: "ARDS / Shunt", vq: 0.35, shunt: 32, fio2: 21, hpv: true, posture: "upright" },
      shuntO2: { label: "Shunt + 100% O₂", vq: 0.35, shunt: 32, fio2: 100, hpv: true, posture: "upright" },
      copd:    { label: "COPD (Low V/Q)", vq: 0.32, shunt: 4, ds: 12, fio2: 21, hpv: true, posture: "upright" },
      copdO2:  { label: "Low V/Q + 100% O₂", vq: 0.32, shunt: 4, ds: 12, fio2: 100, hpv: true, posture: "upright" }
    };

    var state = Object.assign({}, PRESETS.normal, { preset: "normal" });
    var BASE = Object.assign({}, PRESETS.normal);

    var SCENARIOS = [
      {
        id: "vq-pe", short: "Pulm Embolism", title: "Acute Pulmonary Embolism (Dead Space)",
        stem: "A saddle embolus blocks blood flow to ventilated lung segments, creating alveolar dead space (V/Q → ∞). Predict the affected zone's alveolar gases and A–a gradient:",
        params: PRESETS.pe,
        questions: [
          { label: "Alveolar PO₂ in occluded zone", ans: 2 },
          { label: "Alveolar PCO₂ in occluded zone", ans: 0 },
          { label: "Alveolar–arterial (A–a) O₂ gradient", ans: 2 }
        ],
        explain: "With perfusion blocked (Q̇ = 0), gas in occluded alveoli cannot exchange with mixed venous blood and approaches inspired air (PAO2 ≈ 150 mmHg, PACO2 ≈ 0 mmHg). Overall V/Q mismatch widens the A–a gradient and causes hypoxemia.",
        source: "Costanzo ch 5; Guyton ch 40; First Aid"
      },
      {
        id: "vq-shunt", short: "Shunt vs 100% O₂", title: "Intrapulmonary Shunt & 100% O₂ Trial",
        stem: "Dense lobar consolidation/ARDS perfuses unventilated alveoli (32% shunt, V/Q = 0). The patient is placed on 100% FiO2. Predict arterial PaO2 normalization and A–a gradient:",
        params: PRESETS.shuntO2,
        questions: [
          { label: "Does PaO2 normalize near ~600 mmHg?", opts: ["Yes (>500 mmHg)", "No — stays depressed", "Falls to 0"], ans: 1 },
          { label: "Alveolar–arterial (A–a) gradient", ans: 2 },
          { label: "Shunted blood O2 content", opts: ["Saturated", "Remains at mixed venous", "Becomes hyperoxic"], ans: 1 }
        ],
        explain: "Shunted blood never contacts alveolar gas, so 100% O2 cannot raise its O2 content. Meanwhile, ventilated capillaries are already ~98% Hb-saturated on room air and gain only tiny dissolved O2 — so mixed PaO2 fails to normalize (classic shunt hallmark!).",
        source: "Costanzo ch 5; Guyton ch 40; First Aid"
      },
      {
        id: "vq-apex", short: "Apex vs Base", title: "Upright Lung: Apex vs Base Gradient",
        stem: "In a healthy upright person at rest, compare the lung APEX to the lung BASE:",
        params: PRESETS.normal,
        questions: [
          { label: "V/Q ratio at the apex vs base", opts: ["Lower at apex (~0.6)", "Equal (~0.8)", "Higher at apex (~3.0)"], ans: 2 },
          { label: "Alveolar PO2 at the apex vs base", opts: ["Lower at apex", "Equal", "Higher at apex"], ans: 2 },
          { label: "Blood flow (Q̇) at the apex vs base", opts: ["Lower at apex", "Equal", "Higher at apex"], ans: 0 }
        ],
        explain: "Gravity pulls blood down to the base much more strongly than it pulls ventilation: both V̇A and Q̇ increase from apex to base, but Q̇ increases far more steeply. Thus the apex has higher V/Q (~3.0) and higher PAO2 (~132 mmHg), favoring M. tuberculosis!",
        source: "Costanzo ch 5; Guyton ch 39; First Aid"
      },
      {
        id: "vq-lowvq", short: "Low V/Q + O₂", title: "Airway Obstruction (Low V/Q) + Supplemental O₂",
        stem: "Chronic bronchitis causes patchy hypoventilation (low V/Q ≈ 0.3, not zero shunt). Compare giving 100% O₂ here vs a true shunt:",
        params: PRESETS.copdO2,
        questions: [
          { label: "Arterial PaO2 response to 100% O₂", opts: ["Minimal rise", "Marked rise (>400 mmHg)", "Drops"], ans: 1 },
          { label: "Room-air alveolar PO2 in low-V/Q unit", ans: 0 },
          { label: "Hypoxic pulmonary vasoconstriction (HPV)", opts: ["Dilates low-V/Q vessels", "Constricts low-V/Q vessels", "No effect"], ans: 1 }
        ],
        explain: "Because low-V/Q alveoli still receive *some* ventilation, 100% O2 washes out N2 and dramatically raises PAO2, saturating Hb and raising PaO2 steeply. Local alveolar hypoxia triggers HPV to divert blood toward better-ventilated alveoli.",
        source: "Costanzo ch 5; Guyton ch 39"
      },
      {
        id: "vq-west", short: "West Zones", title: "Supine Posture & Exercise on West Zones",
        stem: "When a person transitions from upright rest to exercise (or supine posture), pulmonary arterial pressure rises. Predict how West Zone 1 behaves:",
        params: Object.assign({}, PRESETS.normal, { posture: "exercise" }),
        questions: [
          { label: "Zone 1 (PA > Pa > Pv) extent", ans: 0 },
          { label: "Pulmonary vascular resistance (PVR)", ans: 0 },
          { label: "Apical perfusion (Q̇)", ans: 2 }
        ],
        explain: "Higher pulmonary arterial pressure recruits and distends apical capillaries, converting Zone 1/2 toward Zone 2/3, increasing apical perfusion, and lowering overall pulmonary vascular resistance.",
        source: "Costanzo ch 5; Guyton ch 39"
      }
    ];

    /* Compute gas exchange for current V/Q + shunt + dead space + FiO2 */
    function computeGas(p) {
      var pio2 = (p.fio2 / 100) * (760 - 47);
      var paco2 = clamp(40 + (p.ds > 20 ? -3 : 0) + (p.vq < 0.45 ? 5 : 0), 30, 58);
      var pao2Ideal = Math.max(40, pio2 - paco2 / 0.8);

      /* Effective compartment V/Q gas values on Rahn-Fenn O2-CO2 line */
      var u = p.vq / (p.vq + 0.8); // 0 -> shunt (40,45), 0.5 -> normal (100,40), 1 -> deadspace (150,0)
      var unitPO2 = u <= 0.5 ? lerp(40, pao2Ideal, u / 0.5) : lerp(pao2Ideal, pio2, (u - 0.5) / 0.5);
      var unitPCO2 = u <= 0.5 ? 45 - 5 * Math.pow(u / 0.5, 2) : 40 * (1 - Math.pow((u - 0.5) / 0.5, 1.8));
      unitPO2 = clamp(unitPO2, 40, pio2); unitPCO2 = clamp(unitPCO2, 0, 45);

      /* Nonlinear Hb-O2 mixing across shunted vs ventilated blood */
      var hb = 15.0, p50 = 27;
      var cVen = 1.34 * hb * hillSat(40, p50) / 100 + 0.003 * 40;
      var cCap = 1.34 * hb * hillSat(unitPO2, p50) / 100 + 0.003 * unitPO2;
      var fs = p.shunt / 100;
      var cArt = fs * cVen + (1 - fs) * cCap;

      /* Invert O2 content -> PaO2 numerically */
      var lo = 20, hi = pio2;
      for (var iter = 0; iter < 40; iter++) {
        var mid = 0.5 * (lo + hi);
        var cMid = 1.34 * hb * hillSat(mid, p50) / 100 + 0.003 * mid;
        if (cMid < cArt) lo = mid; else hi = mid;
      }
      var paO2 = 0.5 * (lo + hi);
      var sao2 = hillSat(paO2, p50);
      var aaGrad = Math.max(0, pao2Ideal - paO2);

      return {
        pio2: pio2, pao2Ideal: pao2Ideal, paO2: paO2, paco2: paco2,
        sao2: sao2, aaGrad: aaGrad, unitPO2: unitPO2, unitPCO2: unitPCO2
      };
    }

    var ctx = createShell(root, {
      id: "vq",
      title: "Pulmonary V/Q Matching, West Zones & Gas Exchange",
      subtitle: "Explore apex-to-base West zones, the O₂–CO₂ V/Q diagram, hypoxic pulmonary vasoconstriction, and why shunt resists 100% O₂."
    }, {
      onRender: render,
      onReset: function () {
        Object.assign(state, PRESETS.normal, { preset: "normal" });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-dual-svg" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Topographic Lung Zones & O₂–CO₂ Diagram" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Clinical Scenarios & Gas Parameters" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slVQ = makeSlider({ key: "vqr", label: "Regional V̇A / Q̇ Ratio", min: 0.05, max: 4.0, step: 0.05, dec: 2 },
      function () { return state.vq; }, function (v) { predictCard.unlock(); state.vq = v; state.preset = "custom"; render(); });
    var slShunt = makeSlider({ key: "vqs", label: "Intrapulmonary Shunt (%)", min: 0, max: 50, step: 1, unit: "%" },
      function () { return state.shunt; }, function (v) { predictCard.unlock(); state.shunt = v; state.preset = "custom"; render(); });
    var slDS = makeSlider({ key: "vqds", label: "Alveolar Dead Space (%)", min: 0, max: 50, step: 1, unit: "%" },
      function () { return state.ds; }, function (v) { predictCard.unlock(); state.ds = v; state.preset = "custom"; render(); });
    var slFiO2 = makeSlider({ key: "vqfio2", label: "Inspired O₂ (FiO₂)", min: 21, max: 100, step: 1, unit: "%" },
      function () { return state.fio2; }, function (v) { predictCard.unlock(); state.fio2 = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slVQ.el, slShunt.el, slDS.el, slFiO2.el]));

    var toggleRow = el("div", { class: "lp-toggles" });
    var hpvBtn = el("button", {
      type: "button", class: "lp-btn", text: "Hypoxic Pulm Vasoconstriction (HPV)",
      onclick: function () { predictCard.unlock(); state.hpv = !state.hpv; syncControls(); render(); }
    });
    var postBtn = el("button", {
      type: "button", class: "lp-btn",
      onclick: function () {
        predictCard.unlock();
        state.posture = state.posture === "upright" ? "exercise" : "upright";
        syncControls();
        render();
      }
    });
    toggleRow.appendChild(hpvBtn);
    toggleRow.appendChild(postBtn);
    ctrlCard.appendChild(toggleRow);

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.normal, { preset: "normal" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["Extremes of V/Q", "V/Q = 0 is Shunt (airway blocked; PaO2 does NOT normalize with 100% O2). V/Q = ∞ is Dead Space (blood flow blocked; alveolar gas equals inspired air)."],
      ["West Zones (Upright)", "Zone 1 (Apex): PA > Pa > Pv; Zone 2: Pa > PA > Pv; Zone 3 (Base): Pa > Pv > PA. Both V̇A and Q̇ rise toward base, but Q̇ rises steeper."],
      ["HPV (Unique to Lung)", "Alveolar hypoxia causes pulmonary vasoconstriction (shunting blood to well-ventilated alveoli), opposite systemic vessels."]
    ], "Costanzo ch 5; Guyton ch 39, ch 40; First Aid"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slVQ.sync(); slShunt.sync(); slDS.sync(); slFiO2.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      hpvBtn.setAttribute("aria-pressed", state.hpv ? "true" : "false");
      postBtn.textContent = state.posture === "upright" ? "Posture: Upright Rest" : "State: Supine / Exercise";
      postBtn.setAttribute("aria-pressed", state.posture !== "upright" ? "true" : "false");
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var g = computeGas(p);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "Arterial PaO₂", v: fmt(g.paO2, 0) + " mmHg", d: "SaO₂: " + fmt(g.sao2, 1) + "%", color: g.paO2 < 65 ? "var(--lp-red)" : "var(--lp-teal)" },
        { k: "Alveolar PAO₂", v: fmt(g.pao2Ideal, 0) + " mmHg", d: "FiO₂: " + p.fio2 + "%" },
        { k: "A–a Gradient", v: fmt(g.aaGrad, 0) + " mmHg", d: g.aaGrad > 20 ? "Elevated (>15)" : "Normal (5–15)", color: g.aaGrad > 20 ? "var(--lp-amber)" : "var(--lp-green)" },
        { k: "Regional Unit", v: "PO₂ " + fmt(g.unitPO2, 0), d: "PCO₂ " + fmt(g.unitPCO2, 0) + " mmHg", color: "var(--lp-blue)" }
      ]));

      svgWrap.innerHTML = "";

      /* Left SVG: Upright West Zones + Apex-to-Base V/Q */
      var svg1 = svgEl("svg", { class: "lp-svg", viewBox: "0 0 300 300", role: "img", "aria-label": "West zones and apex to base V/Q gradients" });
      var isEx = p.posture !== "upright";
      var lungD = "M 86,18 C 58,24 46,62 48,108 C 50,160 58,206 78,228 C 98,246 124,242 136,214 C 146,184 148,132 142,86 C 136,46 118,20 98,16 C 92,15 88,16 86,18 Z";
      svg1.appendChild(svgEl("defs", {}, [
        svgEl("clipPath", { id: "vq-lung" }, [svgEl("path", { d: lungD })])
      ]));
      svg1.appendChild(svgEl("path", { d: lungD, fill: "var(--lp-surf2)", stroke: "var(--lp-line)", "stroke-width": 1.6 }));
      var z1H = isEx ? 18 : 52;
      svg1.appendChild(svgEl("g", { "clip-path": "url(#vq-lung)" }, [
        svgEl("rect", { x: 40, y: 16, width: 120, height: z1H, fill: "var(--lp-amber)", "fill-opacity": 0.28 }),
        svgEl("rect", { x: 40, y: 16 + z1H, width: 120, height: 100, fill: "var(--lp-blue)", "fill-opacity": 0.22 }),
        svgEl("rect", { x: 40, y: 116 + z1H, width: 120, height: 140, fill: "var(--lp-teal)", "fill-opacity": 0.22 })
      ]));
      svg1.appendChild(svgEl("text", { x: 92, y: 36, "text-anchor": "middle", fill: "var(--lp-ink)", "font-size": 14, "font-weight": 700, text: "1" }));
      svg1.appendChild(svgEl("text", { x: 92, y: 110, "text-anchor": "middle", fill: "var(--lp-ink)", "font-size": 14, "font-weight": 700, text: "2" }));
      svg1.appendChild(svgEl("text", { x: 92, y: 190, "text-anchor": "middle", fill: "var(--lp-ink)", "font-size": 14, "font-weight": 700, text: "3" }));
      svg1.appendChild(svgEl("text", { x: 92, y: 268, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 12, "font-weight": 600, text: "Apex → base" }));

      /* Vertical gradient curves (x = flow/ratio, y = lung height) */
      var gx0 = 152, gx1 = 282, gy0 = 36, gy1 = 256;
      svg1.appendChild(svgEl("rect", { x: gx0, y: gy0, width: gx1 - gx0, height: gy1 - gy0, fill: "var(--lp-surf2)", stroke: "var(--lp-line)", rx: 4 }));
      var vaPts = [[0.28, 0], [0.42, 0.5], [0.60, 1.0]];
      var qPts = isEx ? [[0.42, 0], [0.68, 0.5], [0.92, 1.0]] : [[0.09, 0], [0.45, 0.5], [0.95, 1.0]];
      var vqPts = isEx ? [[0.65, 0], [0.42, 0.5], [0.34, 1.0]] : [[0.92, 0], [0.38, 0.5], [0.22, 1.0]];
      var mGX = function (v) { return gx0 + v * (gx1 - gx0); };
      var mGY = function (h) { return gy0 + h * (gy1 - gy0); };
      svg1.appendChild(svgEl("path", { d: monotonePath(vaPts, mGX, mGY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 2.2 }));
      svg1.appendChild(svgEl("path", { d: monotonePath(qPts, mGX, mGY), fill: "none", stroke: "var(--lp-red)", "stroke-width": 2.2 }));
      svg1.appendChild(svgEl("path", { d: monotonePath(vqPts, mGX, mGY), fill: "none", stroke: "var(--lp-accent)", "stroke-width": 2.4 }));
      svg1.appendChild(svgEl("text", { x: mGX(0.58), y: 248, fill: "var(--lp-blue)", "font-size": 13, "font-weight": 700, text: "V̇A" }));
      svg1.appendChild(svgEl("text", { x: mGX(0.86), y: 224, fill: "var(--lp-red)", "font-size": 13, "font-weight": 700, text: "Q̇" }));
      svg1.appendChild(svgEl("text", { x: mGX(0.80), y: 54, fill: "var(--lp-accent)", "font-size": 13, "font-weight": 700, text: "V/Q" }));
      svg1.appendChild(svgEl("text", { x: (gx0 + gx1) / 2, y: 272, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 12, "font-weight": 600, text: "Flow per unit lung volume" }));
      svg1.appendChild(svgEl("text", { x: gx0 + 6, y: gy0 + 14, fill: "var(--lp-ink)", "font-size": 12, "font-weight": 700, text: "Rib 2" }));
      svg1.appendChild(svgEl("text", { x: gx0 + 6, y: gy1 - 6, fill: "var(--lp-ink)", "font-size": 12, "font-weight": 700, text: "Rib 5" }));

      /* Right SVG: Rahn-Fenn O2-CO2 V/Q line */
      var svg2 = svgEl("svg", { class: "lp-svg", viewBox: "0 0 300 300", role: "img", "aria-label": "Rahn Fenn O2 CO2 V/Q diagram" });
      var rx0 = 46, rx1 = 282, ry0 = 28, ry1 = 248;
      var mRX = function (o2) { return rx0 + ((clamp(o2, 30, 160) - 30) / 130) * (rx1 - rx0); };
      var mRY = function (co2) { return ry1 - (clamp(co2, 0, 50) / 50) * (ry1 - ry0); };
      [40, 80, 120, 160].forEach(function (ox) {
        var gx = mRX(ox);
        svg2.appendChild(svgEl("line", { x1: gx, y1: ry0, x2: gx, y2: ry1, stroke: "var(--lp-line)" }));
        svg2.appendChild(svgEl("text", { x: gx, y: ry1 + 14, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 9.5, text: ox }));
      });
      [0, 15, 30, 45].forEach(function (cy) {
        var gy = mRY(cy);
        svg2.appendChild(svgEl("line", { x1: rx0, y1: gy, x2: rx1, y2: gy, stroke: "var(--lp-line)" }));
        svg2.appendChild(svgEl("text", { x: rx0 - 6, y: gy + 3.5, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 9.5, text: cy }));
      });
      svg2.appendChild(svgEl("text", { x: (rx0 + rx1) / 2, y: 278, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 10.5, "font-weight": 600, text: "PO₂ (mmHg) · O₂–CO₂ V/Q Line" }));
      svg2.appendChild(svgEl("text", { x: 14, y: (ry0 + ry1) / 2, transform: "rotate(-90 14 " + ((ry0 + ry1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 10.5, "font-weight": 600, text: "PCO₂ (mmHg)" }));

      var rfPts = [];
      for (var k = 0; k <= 24; k++) {
        var uu = k / 24;
        rfPts.push([uu <= 0.5 ? lerp(40, 100, uu / 0.5) : lerp(100, 150, (uu - 0.5) / 0.5), uu <= 0.5 ? 45 - 5 * Math.pow(uu / 0.5, 2) : 40 * (1 - Math.pow((uu - 0.5) / 0.5, 1.8))]);
      }
      svg2.appendChild(svgEl("path", { d: monotonePath(rfPts, mRX, mRY), fill: "none", stroke: "var(--lp-accent)", "stroke-width": 2.6 }));
      svg2.appendChild(svgEl("circle", { cx: mRX(40), cy: mRY(45), r: 4.5, fill: "var(--lp-red)" }));
      svg2.appendChild(svgEl("text", { x: mRX(40) + 6, y: mRY(45) - 4, fill: "var(--lp-red)", "font-size": 9.5, "font-weight": 700, text: "Shunt (v̄)" }));
      svg2.appendChild(svgEl("circle", { cx: mRX(150), cy: mRY(0), r: 4.5, fill: "var(--lp-amber)" }));
      svg2.appendChild(svgEl("text", { x: mRX(150) - 4, y: mRY(0) - 8, "text-anchor": "end", fill: "var(--lp-amber)", "font-size": 9.5, "font-weight": 700, text: "Dead Space (I)" }));
      svg2.appendChild(svgEl("circle", { cx: mRX(100), cy: mRY(40), r: 4, fill: "var(--lp-ink3)" }));
      svg2.appendChild(svgEl("text", { x: mRX(100) + 6, y: mRY(40) - 5, fill: "var(--lp-ink3)", "font-size": 12, "font-weight": 700, text: "Normal (V/Q 0.8)" }));

      /* Active unit marker */
      var ux = clamp(g.unitPO2, 40, 158);
      svg2.appendChild(svgEl("circle", { cx: mRX(ux), cy: mRY(g.unitPCO2), r: 6, fill: "var(--lp-blue)", stroke: "var(--lp-paper)", "stroke-width": 2 }));

      svgWrap.appendChild(svg1);
      svgWrap.appendChild(svg2);
      svgWrap.appendChild(el("div", { class: "lp-legend", style: "grid-column:1 / -1" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-amber);" }), "1  PA > Pa > Pv"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "2  Pa > PA > Pv"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-teal);" }), "3  Pa > Pv > PA"]),
        el("span", { class: "lp-lg-item", text: p.hpv ? "HPV active on hypoxia" : "HPV disabled" })
      ]));
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     5. EXERCISE PHYSIOLOGY (exercise)
  ────────────────────────────────────────────────────────── */
  function initExercise(root) {
    var PRESETS = {
      rest:      { label: "Rest (0%)", intensity: 0, mode: "dynamic", trained: false },
      moderate:  { label: "Moderate Dynamic (55%)", intensity: 55, mode: "dynamic", trained: false },
      maximal:   { label: "Maximal Dynamic (100%)", intensity: 100, mode: "dynamic", trained: false },
      isometric: { label: "Isometric Static (60%)", intensity: 60, mode: "isometric", trained: false },
      athlete:   { label: "Endurance Trained (100%)", intensity: 100, mode: "dynamic", trained: true }
    };

    var state = Object.assign({}, PRESETS.rest, { preset: "rest" });
    var BASE = PRESETS.rest;

    var SCENARIOS = [
      {
        id: "ex-dynbp", short: "Dynamic BP/TPR", title: "Moderate-to-Vigorous Dynamic Exercise",
        stem: "A healthy adult runs on a treadmill at 60% VO₂max. Local skeletal muscle metabolites (adenosine, K+, H+, CO₂, NO) override α₁ vasoconstriction (functional sympatholysis). Predict TPR, SBP, and DBP:",
        params: PRESETS.moderate,
        questions: [
          { label: "Total peripheral resistance (TPR)", ans: 0 },
          { label: "Systolic blood pressure (SBP)", ans: 2 },
          { label: "Diastolic blood pressure (DBP)", opts: ["Drops sharply", "Unchanged / slight ↓", "Jumps >120 mmHg"], ans: 1 }
        ],
        explain: "Massive skeletal muscle arteriolar vasodilation lowers overall TPR even though splanchnic and renal beds constrict. Elevated CO drives SBP upward while low TPR keeps DBP unchanged or slightly lower — widening pulse pressure.",
        source: "Costanzo ch 4; Guyton ch 21"
      },
      {
        id: "ex-fick", short: "Fick & Bohr", title: "Fick Principle & O₂ Extraction",
        stem: "During heavy aerobic exercise, active muscle consumes O₂ rapidly and becomes warm and acidic (↑ PCO₂, ↑ H+, ↑ temp). Predict (a−v̄)O₂ difference and mixed venous PO₂:",
        params: PRESETS.maximal,
        questions: [
          { label: "Arteriovenous O₂ diff (CaO₂ − CvO₂)", ans: 2 },
          { label: "O₂-Hb dissociation curve shift", opts: ["Left shift", "No shift", "Right shift (Bohr)"], ans: 2 },
          { label: "Arterial PaO₂ in healthy lungs", opts: ["Falls severely", "Stays ~95–100 mmHg", "Rises to 200"], ans: 1 }
        ],
        explain: "Warmer, acidotic, hypercapnic muscle shifts the O₂-Hb curve rightward (Bohr effect), unloading far more O₂ so (a−v̄)O₂ widens from 5 to ~15 mL/dL. Hyperpnea and pulmonary capillary recruitment keep arterial PaO₂ nearly constant.",
        source: "Costanzo ch 4, ch 5; Guyton ch 42, ch 85"
      },
      {
        id: "ex-iso", short: "Isometric", title: "Isometric Resistance Exercise",
        stem: "A weightlifter holds a maximal static isometric squat/handgrip, mechanically compressing intramuscular vessels. Compare DBP and TPR vs running:",
        params: PRESETS.isometric,
        questions: [
          { label: "Total peripheral resistance (TPR)", ans: 2 },
          { label: "Diastolic blood pressure (DBP)", ans: 2 },
          { label: "Cardiac output rise vs dynamic max", opts: ["Much smaller rise", "Identical", "Much larger"], ans: 0 }
        ],
        explain: "Mechanical compression prevents vasodilation in contracted muscle while intense SNS outflow raises TPR, driving both SBP and DBP markedly higher (steep ↑ MAP) with a smaller CO rise than dynamic exercise.",
        source: "Costanzo ch 4; Guyton ch 21"
      },
      {
        id: "ex-flow", short: "Blood Flow", title: "Regional Cardiac Output Redistribution",
        stem: "At peak dynamic exercise (CO ~22 L/min), compare regional organ blood flows to resting values:",
        params: PRESETS.maximal,
        questions: [
          { label: "Skeletal muscle share of CO", ans: 2 },
          { label: "Renal & splanchnic blood flow (L/min)", ans: 0 },
          { label: "Cerebral blood flow (L/min)", opts: ["Drops 60%", "Maintained (~0.75 L/min)", "Rises 5×"], ans: 1 }
        ],
        explain: "Skeletal muscle climbs from ~20% (~1 L/min) to >80% (~18 L/min) of CO. Sympathetic α₁ constriction reduces splanchnic/renal flow, while cerebral autoregulation preserves constant brain perfusion.",
        source: "Costanzo ch 4; Guyton ch 21"
      },
      {
        id: "ex-train", short: "Trained Athlete", title: "Endurance Training Adaptation",
        stem: "Compare an endurance-trained marathoner to an untrained adult at rest and at peak exercise:",
        params: PRESETS.athlete,
        questions: [
          { label: "Resting heart rate", ans: 0 },
          { label: "Resting & maximal stroke volume", ans: 2 },
          { label: "Maximal cardiac output", ans: 2 }
        ],
        explain: "Eccentric LV hypertrophy increases stroke volume at rest and exercise, allowing resting CO (5 L/min) at a lower resting HR (e.g., 48 bpm) via higher vagal tone, while raising maximal CO to ~30 L/min.",
        source: "Guyton ch 85; Costanzo ch 4"
      }
    ];

    function computeEx(p, pctOverride) {
      var pct = (pctOverride !== undefined ? pctOverride : p.intensity) / 100;
      var iso = p.mode === "isometric";
      var tr = p.trained;
      var hrRest = tr ? 48 : 72;
      var hrMax = iso ? 132 : 192;
      var hr = lerp(hrRest, hrMax, pct);
      var svRest = tr ? 104 : 70;
      var svMax = iso ? (tr ? 112 : 76) : (tr ? 158 : 114);
      var sv = svRest + (svMax - svRest) * (1 - Math.exp(-6 * pct)) / (1 - Math.exp(-6));
      var co = (hr * sv) / 1000;

      var sbp = 118 + (iso ? 68 : 70) * pct;
      var dbp = iso ? (78 + 42 * pct) : (78 - 6 * pct);
      var map = dbp + (sbp - dbp) / 3;
      var tpr = map / co;

      var avDiff = 5.0 + (iso ? 5.2 : 10.2) * Math.pow(pct, 0.85);
      var vo2 = co * avDiff * 10; // mL/min
      var ve = 6.0 + (iso ? 26 : 102) * Math.pow(pct, 1.35);
      var paco2 = pct > 0.72 && !iso ? 40 - 18 * (pct - 0.72) : 40;

      /* Regional blood flows (L/min) */
      var brain = 0.75;
      var heart = 0.25 + (iso ? 0.35 : 0.85) * pct;
      var skin = iso ? 0.35 : (0.4 + 1.5 * Math.sin(Math.min(1, pct * 1.15) * Math.PI * 0.65));
      var giRenal = Math.max(0.8, 2.5 - (iso ? 0.8 : 1.55) * pct);
      var muscle = Math.max(0.9, co - (brain + heart + skin + giRenal));

      return {
        pct: pct * 100, hr: hr, sv: sv, co: co, sbp: sbp, dbp: dbp, map: map, tpr: tpr,
        avDiff: avDiff, vo2: vo2, ve: ve, paco2: paco2,
        flows: [
          { name: "Skeletal Muscle", val: muscle, color: "var(--lp-red)" },
          { name: "GI & Renal", val: giRenal, color: "var(--lp-amber)" },
          { name: "Skin", val: skin, color: "var(--lp-purple)" },
          { name: "Brain", val: brain, color: "var(--lp-blue)" },
          { name: "Coronary", val: heart, color: "var(--lp-teal)" }
        ]
      };
    }

    var ctx = createShell(root, {
      id: "exercise",
      title: "Integrated Exercise Physiology Simulator",
      subtitle: "Compare dynamic aerobic vs isometric resistance exercise across CO, TPR, SBP/DBP, Fick O₂ extraction, ventilation, and organ flow redistribution."
    }, {
      onRender: render,
      onReset: function () {
        Object.assign(state, PRESETS.rest, { preset: "rest" });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-svg-wrap" });
    var flowsWrap = el("div", { class: "lp-bars", style: "margin-top:12px;" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Cardiopulmonary Curve & Regional Blood Flow" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap,
      flowsWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Intensity, Mode & Training Presets" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slInt = makeSlider({ key: "exint", label: "Exercise Intensity (% VO₂max)", min: 0, max: 100, step: 2, unit: "%" },
      function () { return state.intensity; }, function (v) { predictCard.unlock(); state.intensity = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slInt.el]));

    var modeBtn = el("button", {
      type: "button", class: "lp-btn",
      onclick: function () {
        predictCard.unlock();
        state.mode = state.mode === "dynamic" ? "isometric" : "dynamic";
        state.preset = "custom";
        syncControls();
        render();
      }
    });
    var trainBtn = el("button", {
      type: "button", class: "lp-btn", text: "Endurance-Trained Athlete",
      onclick: function () {
        predictCard.unlock();
        state.trained = !state.trained;
        state.preset = "custom";
        syncControls();
        render();
      }
    });
    ctrlCard.appendChild(el("div", { class: "lp-toggles" }, [modeBtn, trainBtn]));

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.rest, { preset: "rest" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["Fick Equation", "VO₂ = CO × (CaO₂ − CvO₂). Both CO (4–5×) and O₂ extraction (3× via Bohr shift) rise together to multiply VO₂ ~12–15×."],
      ["Functional Sympatholysis", "Local metabolites (adenosine, K+, H+, CO₂, lactate, NO) dilate active muscle arterioles despite high systemic SNS tone."],
      ["Lactate Threshold", "Above ~60–70% VO₂max, H+ stimulates hyperventilation (V̇E rises steeply and PaCO₂ falls to compensate lactic acidosis)."]
    ], "Costanzo ch 4, ch 5; Guyton ch 21, ch 85"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slInt.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      modeBtn.textContent = state.mode === "dynamic" ? "Mode: Dynamic Aerobic" : "Mode: Isometric Static";
      modeBtn.setAttribute("aria-pressed", state.mode === "isometric" ? "true" : "false");
      trainBtn.setAttribute("aria-pressed", state.trained ? "true" : "false");
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var d = computeEx(p);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "CO (HR × SV)", v: fmt(d.co, 1) + " L/min", d: Math.round(d.hr) + " bpm × " + Math.round(d.sv) + " mL", color: "var(--lp-accent)" },
        { k: "Blood Pressure", v: Math.round(d.sbp) + " / " + Math.round(d.dbp), d: "MAP: " + Math.round(d.map) + " · TPR: " + fmt(d.tpr, 1), color: "var(--lp-red)" },
        { k: "VO₂ & Fick Diff", v: Math.round(d.vo2) + " mL/min", d: "(a−v̄)O₂: " + fmt(d.avDiff, 1) + " mL/dL", color: "var(--lp-blue)" },
        { k: "Ventilation (V̇E)", v: fmt(d.ve, 0) + " L/min", d: "PaCO₂: " + fmt(d.paco2, 0) + " mmHg", color: "var(--lp-teal)" }
      ]));

      svgWrap.innerHTML = "";
      var svg = svgEl("svg", { class: "lp-svg", viewBox: "0 0 420 310", role: "img", "aria-label": "Cardiovascular response as a percent of the resting value" });
      var x0 = 48, x1 = 300, y0 = 28, y1 = 248;
      var mX = function (v) { return x0 + (v / 100) * (x1 - x0); };
      var mY = function (v) { return y1 - (clamp(v, 0, 500) / 500) * (y1 - y0); };
      var rest = computeEx(p, 0);

      [0, 100, 200, 300, 400, 500].forEach(function (tick) {
        var gy = mY(tick);
        svg.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)", "stroke-width": tick === 100 ? 1.6 : 1 }));
        svg.appendChild(svgEl("text", { x: x0 - 6, y: gy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 12, text: tick }));
      });
      [0, 25, 50, 75, 100].forEach(function (t) {
        var gx = mX(t);
        svg.appendChild(svgEl("line", { x1: gx, y1: y0, x2: gx, y2: y1, stroke: "var(--lp-line)" }));
        svg.appendChild(svgEl("text", { x: gx, y: y1 + 16, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 12, text: t }));
      });
      svg.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 292, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 13, "font-weight": 600, text: "% VO₂max" }));
      svg.appendChild(svgEl("text", { x: 16, y: (y0 + y1) / 2, transform: "rotate(-90 16 " + ((y0 + y1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 13, "font-weight": 600, text: "% of resting value" }));

      var series = [
        { key: "hr", name: "HR", color: "var(--lp-red)" },
        { key: "sv", name: "SV", color: "var(--lp-teal)" },
        { key: "co", name: "CO", color: "var(--lp-accent)" },
        { key: "tpr", name: "TPR", color: "var(--lp-purple)" },
        { key: "map", name: "MAP", color: "var(--lp-amber)" },
        { key: "avDiff", name: "a-vO2", color: "var(--lp-blue)" }
      ];
      var ends = [];
      series.forEach(function (ser) {
        var pts = [];
        var base = rest[ser.key] || 1;
        for (var k = 0; k <= 100; k += 4) {
          var s = computeEx(p, k);
          pts.push([k, 100 * s[ser.key] / base]);
        }
        svg.appendChild(svgEl("path", { d: monotonePath(pts, mX, mY), fill: "none", stroke: ser.color, "stroke-width": 2.4 }));
        ends.push({ name: ser.name, y: mY(pts[pts.length - 1][1]), color: ser.color });
      });
      ends.sort(function (a, b) { return a.y - b.y; });
      var lastY = -999;
      ends.forEach(function (e) {
        var y = Math.max(e.y, lastY + 14);
        if (y > y1) y = y1;
        lastY = y;
        svg.appendChild(svgEl("text", { x: x1 + 6, y: y + 4, fill: e.color, "font-size": 13, "font-weight": 700, text: e.name }));
      });
      svg.appendChild(svgEl("line", { x1: mX(d.pct), y1: y0, x2: mX(d.pct), y2: y1, stroke: "var(--lp-ink)", "stroke-width": 1.6 }));

      svgWrap.appendChild(svg);
      svgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-red);" }), "HR"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-teal);" }), "SV"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-accent);" }), "CO"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-purple);" }), "TPR"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-amber);" }), "MAP"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "a-vO2"])
      ]));

      flowsWrap.innerHTML = "";
      d.flows.forEach(function (fl) {
        var share = (fl.val / d.co) * 100;
        flowsWrap.appendChild(el("div", { class: "lp-bar-row" }, [
          el("span", { text: fl.name, style: "font-weight:600;color:var(--lp-ink2);" }),
          el("div", { class: "lp-bar-track" }, [
            el("div", { class: "lp-bar-fill", style: "width:" + Math.round(share) + "%;background:" + fl.color + ";" })
          ]),
          el("span", { class: "lp-bar-val", text: fmt(fl.val, 1) + " L (" + Math.round(share) + "%)" })
        ]));
      });
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     6. STARVATION / FASTING METABOLISM (fasting)
  ────────────────────────────────────────────────────────── */
  function initFasting(root) {
    /* Non-linear time steps mapped across slider 0..100 -> 1h..720h (30 days) */
    function sliderToHours(s) {
      if (s <= 25) return lerp(1, 12, s / 25);
      if (s <= 50) return lerp(12, 48, (s - 25) / 25);
      if (s <= 75) return lerp(48, 168, (s - 50) / 25);
      return lerp(168, 720, (s - 75) / 25);
    }

    var PRESETS = {
      fed:    { label: "Fed (2 h)", s: 4, cond: "normal" },
      glyco:  { label: "Glycogenolysis (12 h)", s: 25, cond: "normal" },
      early:  { label: "Early GNG (48 h)", s: 50, cond: "normal" },
      prolong:{ label: "Starvation (10 d)", s: 82, cond: "normal" },
      dka:    { label: "T1DM / DKA", s: 55, cond: "dka" },
      etoh:   { label: "Ethanol + Fast", s: 44, cond: "ethanol" },
      mcad:   { label: "MCAD Deficiency", s: 40, cond: "mcad" }
    };

    var state = { s: 4, cond: "normal", preset: "fed" };
    var BASE = PRESETS.fed;

    var SCENARIOS = [
      {
        id: "fast-gly", short: "24h Depletion", title: "Transition from Glycogenolysis to Gluconeogenesis",
        stem: "After 36–48 hours of water-only fasting, hepatic glycogen is exhausted. Predict insulin, hepatic glycogenolysis, and gluconeogenesis:",
        params: PRESETS.early,
        questions: [
          { label: "Hepatic glycogen stores", ans: 0 },
          { label: "Gluconeogenesis rate (alanine/lactate/glycerol)", ans: 2 },
          { label: "Insulin / Glucagon ratio", ans: 0 }
        ],
        explain: "Hepatic glycogen peaks as the primary glucose source between 4–18 h and runs out by ~24–30 h. Low insulin/glucagon drives gluconeogenesis from muscle amino acids (alanine), RBC lactate (Cori cycle), and adipose glycerol.",
        source: "Marks ch 3; First Aid"
      },
      {
        id: "fast-spare", short: "Protein Sparing", title: "Prolonged Starvation (>Day 7–10)",
        stem: "By day 10 of total fasting, ketogenesis is maximal and the brain adapts. Compare day 10 vs day 2 for urinary urea nitrogen and brain glucose use:",
        params: PRESETS.prolong,
        questions: [
          { label: "Plasma ketone bodies (β-OHB)", ans: 2 },
          { label: "Urinary urea nitrogen excretion (vs day 2)", ans: 0 },
          { label: "Brain glucose demand (vs day 2)", ans: 0 }
        ],
        explain: "After ~3 days of starvation, ketone bodies (β-hydroxybutyrate, acetoacetate) become the brain's main fuel (~70%), slashing whole-body glucose demand and sparing muscle protein (urinary nitrogen drops sharply from ~12 g/day to ~3–4 g/day).",
        source: "Marks Table 3.2, ch 3; First Aid"
      },
      {
        id: "fast-etoh", short: "Ethanol Hypoglycemia", title: "Binge Drinking Without Food",
        stem: "A fasting individual drinks heavily for 24–36 hours after glycogen is depleted. Alcohol & aldehyde dehydrogenases flood hepatocytes with NADH. Predict blood glucose and lactate:",
        params: PRESETS.etoh,
        questions: [
          { label: "Gluconeogenesis flux", ans: 0 },
          { label: "Blood glucose", ans: 0 },
          { label: "Blood lactate / pyruvate ratio", ans: 2 }
        ],
        explain: "High NADH/NAD+ drives pyruvate → lactate, oxaloacetate → malate, and DHAP → glycerol-3-phosphate, stripping away gluconeogenic precursors. Once glycogen is gone, profound fasting hypoglycemia ensues.",
        source: "Marks ch 33, ch 28; First Aid"
      },
      {
        id: "fast-mcad", short: "MCAD Deficiency", title: "Medium-Chain Acyl-CoA Dehydrogenase Deficiency",
        stem: "An infant with MCAD deficiency fasts for 18 hours, unable to β-oxidize medium-chain fatty acids. Predict blood ketones and glucose:",
        params: PRESETS.mcad,
        questions: [
          { label: "Hepatic ketogenesis", ans: 0 },
          { label: "Blood glucose", ans: 0 },
          { label: "Lab hallmark", opts: ["Hyperketotic hyperglycemia", "Hypoketotic hypoglycemia", "Lactic alkalosis"], ans: 1 }
        ],
        explain: "Blocked β-oxidation starves the liver of acetyl-CoA (for ketogenesis and allosteric activation of pyruvate carboxylase) and ATP/NADH (for gluconeogenesis) — producing classic hypoketotic hypoglycemia with dicarboxylic aciduria.",
        source: "Marks ch 30; First Aid"
      },
      {
        id: "fast-dka", short: "T1DM / DKA", title: "Absolute Insulin Deficiency (DKA)",
        stem: "Unopposed glucagon in Type 1 diabetes mimics extreme starvation despite high extracellular glucose. Predict lipolysis, ketones, and glucose:",
        params: PRESETS.dka,
        questions: [
          { label: "Adipose lipolysis & FFA delivery", ans: 2 },
          { label: "Hepatic ketogenesis", ans: 2 },
          { label: "Blood glucose", ans: 2 }
        ],
        explain: "Without insulin to restrain hormone-sensitive lipase or suppress CPT-1 (via malonyl-CoA), massive FFA flux floods hepatic β-oxidation into ketone bodies (HAGMA) while unopposed glucagon drives hyperglycemia.",
        source: "Marks ch 3, ch 30; First Aid"
      }
    ];

    /* Cahill-calibrated metabolism curve */
    var EXOG_KP = [[0, 260], [2, 240], [4, 65], [6, 0], [720, 0]];
    var GLYC_KP = [[0, 0], [3, 45], [8, 130], [16, 115], [24, 48], [32, 8], [40, 0], [720, 0]];
    var GNG_KP  = [[0, 10], [8, 28], [24, 96], [48, 145], [72, 130], [168, 72], [336, 52], [720, 44]];
    var KET_KP  = [[0, 0.1], [12, 0.2], [24, 0.8], [48, 2.2], [72, 3.8], [168, 5.8], [336, 6.8], [720, 7.2]];
    var UREA_KP = [[0, 10], [24, 11.5], [48, 12.2], [72, 10.5], [168, 5.8], [336, 3.8], [720, 3.2]];

    function computeFast(p, sOverride) {
      var s = sOverride !== undefined ? sOverride : p.s;
      var h = sliderToHours(s);
      var exog = interp1(EXOG_KP, h);
      var glyco = interp1(GLYC_KP, h);
      var gng = interp1(GNG_KP, h);
      var ket = interp1(KET_KP, h);
      var urea = interp1(UREA_KP, h);
      var glu = clamp(h < 4 ? 115 - 6 * h : (h < 48 ? 88 - 0.3 * (h - 4) : 70), 65, 130);
      var ffa = clamp(0.35 + 1.35 * (1 - Math.exp(-h / 60)), 0.3, 2.1);

      if (p.cond === "dka") {
        glu = 440; ket = 14.5; ffa = 2.6; gng = 195; urea = 15;
      } else if (p.cond === "ethanol") {
        gng *= 0.18; glu = h > 16 ? 42 : 76; ket = Math.max(ket, 2.6);
      } else if (p.cond === "mcad") {
        ket = 0.15; glu = h > 12 ? 38 : 74; ffa = 2.4;
      }

      var brainGluFrac = p.cond === "normal" ? clamp(1 - 0.7 * (1 - Math.exp(-Math.max(0, h - 36) / 110)), 0.28, 1.0) : 0.7;
      var phaseTxt = h < 4 ? "Fed / Absorptive" : h < 24 ? "Postabsorptive (Glycogenolysis)" : h < 72 ? "Early Fasting (Peak Gluconeogenesis)" : "Prolonged Starvation (Ketosis & Protein Sparing)";
      return { h: h, s: s, exog: exog, glyco: glyco, gng: gng, ket: ket, urea: urea, glu: glu, ffa: ffa, brainGluFrac: brainGluFrac, phaseTxt: phaseTxt };
    }

    var ctx = createShell(root, {
      id: "fasting",
      title: "Fasting & Starvation Metabolism (Cahill Timeline)",
      subtitle: "Track fuel switching from dietary glucose to hepatic glycogenolysis, gluconeogenesis, ketogenesis, and protein sparing — plus DKA, ethanol, and MCAD blocks."
    }, {
      onRender: render,
      onReset: function () {
        state = { s: 4, cond: "normal", preset: "fed" };
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-svg-wrap" });
    var barsWrap = el("div", { class: "lp-bars", style: "margin-top:12px;" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Glucose Sources, Ketones & Nitrogen Balance" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap,
      barsWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Fasting Timeline & Metabolic Blocks" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slTime = makeSlider({
      key: "fastt", label: "Duration of Fast", min: 0, max: 100, step: 1,
      format: function (v) {
        var h = sliderToHours(v);
        return h < 48 ? Math.round(h) + " hours" : fmt(h / 24, 1) + " days";
      }
    }, function () { return state.s; }, function (v) { predictCard.unlock(); state.s = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slTime.el]));

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.fed, { preset: "fed" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["RBCs Never Adapt", "Erythrocytes lack mitochondria and remain 100% dependent on glucose → lactate (Cori cycle) at any duration of fasting."],
      ["Renal Gluconeogenesis", "In prolonged starvation, the kidney contributes up to ~45% of total gluconeogenesis (using glutamine while excreting NH₄+ to buffer ketoacids)."],
      ["Why Muscle Spares", "Once plasma ketones exceed ~4–5 mM, the brain shifts ~70% to ketone oxidation, cutting hepatic GNG need and protecting muscle/vital proteins."]
    ], "Marks ch 2, ch 3, ch 28, ch 30; First Aid"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slTime.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var d = computeFast(p);
      var timeStr = d.h < 48 ? Math.round(d.h) + " h" : fmt(d.h / 24, 1) + " d";

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "Time / Phase", v: timeStr, d: d.phaseTxt, color: "var(--lp-accent)" },
        { k: "Blood Glucose", v: Math.round(d.glu) + " mg/dL", d: "GNG: " + Math.round(d.gng) + " g/d", color: d.glu < 55 || d.glu > 200 ? "var(--lp-red)" : "var(--lp-blue)" },
        { k: "Ketones (β-OHB)", v: fmt(d.ket, 1) + " mM", d: "FFA: " + fmt(d.ffa, 1) + " mM", color: d.ket > 10 ? "var(--lp-red)" : "var(--lp-amber)" },
        { k: "Urinary Urea N", v: fmt(d.urea, 1) + " g/d", d: "Brain: " + Math.round((1 - d.brainGluFrac) * 100) + "% ketones", color: "var(--lp-purple)" }
      ]));

      svgWrap.innerHTML = "";
      var svg = svgEl("svg", { class: "lp-svg", viewBox: "0 0 420 320", role: "img", "aria-label": "Fasting fuel curves, glucose supply as a percent of the total" });
      var x0 = 52, x1 = 340, y0 = 36, y1 = 250;
      var mX = function (sv) { return x0 + (sv / 100) * (x1 - x0); };
      var mY = function (v) { return y1 - (clamp(v, 0, 100) / 100) * (y1 - y0); };

      [0, 25, 50, 75, 100].forEach(function (tick) {
        var gy = mY(tick);
        svg.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)" }));
        svg.appendChild(svgEl("text", { x: x0 - 6, y: gy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 12, text: tick }));
      });
      [[0, "0h"], [25, "12h"], [50, "2d"], [75, "7d"], [100, "30d"]].forEach(function (t) {
        var gx = mX(t[0]);
        svg.appendChild(svgEl("line", { x1: gx, y1: y0, x2: gx, y2: y1, stroke: "var(--lp-line)" }));
        svg.appendChild(svgEl("text", { x: gx, y: y1 + 18, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 12, text: t[1] }));
      });
      var br = (mX(50) + mX(75)) / 2;
      svg.appendChild(svgEl("path", { d: "M " + (br - 7) + "," + (y1 + 6) + " l 5,-12 M " + (br - 1) + "," + (y1 + 6) + " l 5,-12", fill: "none", stroke: "var(--lp-ink)", "stroke-width": 1.4 }));

      var rows = [];
      for (var sv = 0; sv <= 100; sv += 2) rows.push(computeFast({ s: sv, cond: "normal" }, sv));
      var ketMax = 1, ureaMax = 1, i;
      for (i = 0; i < rows.length; i++) {
        if (rows[i].ket > ketMax) ketMax = rows[i].ket;
        if (rows[i].urea > ureaMax) ureaMax = rows[i].urea;
      }
      var exPts = [], glPts = [], gnPts = [], kePts = [], urPts = [];
      rows.forEach(function (st, idx) {
        var svi = idx * 2;
        var sum = st.exog + st.glyco + st.gng;
        var g = sum > 0 ? sum : 1;
        exPts.push([svi, 100 * st.exog / g]);
        glPts.push([svi, 100 * st.glyco / g]);
        gnPts.push([svi, 100 * st.gng / g]);
        kePts.push([svi, 100 * st.ket / ketMax]);
        urPts.push([svi, 100 * st.urea / ureaMax]);
      });
      function peakLabel(pts, name, color, dx, dy) {
        var best = pts[0];
        pts.forEach(function (pt) { if (pt[1] > best[1]) best = pt; });
        svg.appendChild(svgEl("text", { x: mX(best[0]) + (dx == null ? 4 : dx), y: mY(best[1]) + (dy == null ? -4 : dy), fill: color, "font-size": 12, "font-weight": 700, text: name }));
      }
      svg.appendChild(svgEl("path", { d: monotonePath(exPts, mX, mY), fill: "none", stroke: "var(--lp-green)", "stroke-width": 2.3 }));
      svg.appendChild(svgEl("path", { d: monotonePath(glPts, mX, mY), fill: "none", stroke: "var(--lp-blue)", "stroke-width": 2.4 }));
      svg.appendChild(svgEl("path", { d: monotonePath(gnPts, mX, mY), fill: "none", stroke: "var(--lp-teal)", "stroke-width": 2.4 }));
      svg.appendChild(svgEl("path", { d: monotonePath(kePts, mX, mY), fill: "none", stroke: "var(--lp-amber)", "stroke-width": 2.2, "stroke-dasharray": "5 3" }));
      svg.appendChild(svgEl("path", { d: monotonePath(urPts, mX, mY), fill: "none", stroke: "var(--lp-purple)", "stroke-width": 2.2, "stroke-dasharray": "2 3" }));
      peakLabel(exPts, "Diet", "var(--lp-green)", 8, -14);
      peakLabel(glPts, "Glycogen", "var(--lp-blue)", 28, 16);
      peakLabel(gnPts, "GNG", "var(--lp-teal)", 8, 16);
      peakLabel(kePts, "Ketones", "var(--lp-amber)", 6, -6);
      peakLabel(urPts, "Protein", "var(--lp-purple)", -58, -8);

      svg.appendChild(svgEl("line", { x1: mX(d.s), y1: y0, x2: mX(d.s), y2: y1, stroke: "var(--lp-red)", "stroke-width": 2 }));
      svg.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 300, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 13, "font-weight": 600, text: "Time  ·  // scale break after 2 d" }));
      svg.appendChild(svgEl("text", { x: 14, y: (y0 + y1) / 2, transform: "rotate(-90 14 " + ((y0 + y1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 12, "font-weight": 600, text: "Glucose supply, or % of own peak" }));

      svgWrap.appendChild(svg);
      svgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-green);" }), "Dietary glucose"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "Glycogenolysis"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-teal);" }), "Gluconeogenesis"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw is-dash", style: "color:var(--lp-amber);" }), "Ketones, % of own peak"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw is-dash", style: "color:var(--lp-purple);" }), "Protein (urea), % of own peak"])
      ]));

      barsWrap.innerHTML = "";
      [
        ["Brain Glucose Share", d.brainGluFrac * 100, "var(--lp-blue)"],
        ["Brain Ketone Share", (1 - d.brainGluFrac) * 100, "var(--lp-amber)"],
        ["RBC Glucose Share", 100, "var(--lp-red)"]
      ].forEach(function (b) {
        barsWrap.appendChild(el("div", { class: "lp-bar-row" }, [
          el("span", { text: b[0], style: "font-weight:600;color:var(--lp-ink2);" }),
          el("div", { class: "lp-bar-track" }, [
            el("div", { class: "lp-bar-fill", style: "width:" + Math.round(b[1]) + "%;background:" + b[2] + ";" })
          ]),
          el("span", { class: "lp-bar-val", text: Math.round(b[1]) + "%" })
        ]));
      });
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     7. PREGNANCY PHYSIOLOGY (pregnancy)
  ────────────────────────────────────────────────────────── */
  function initPregnancy(root) {
    var PRESETS = {
      nonpreg: { label: "Nonpregnant (0 wk)", wk: 0, posture: "left", cond: "normal" },
      first:   { label: "1st Tri (10 wk)", wk: 10, posture: "left", cond: "normal" },
      second:  { label: "2nd Tri (22 wk)", wk: 22, posture: "left", cond: "normal" },
      term:    { label: "Term (38 wk)", wk: 38, posture: "left", cond: "normal" },
      supine:  { label: "Term Supine (IVC)", wk: 38, posture: "supine", cond: "normal" },
      preecl:  { label: "Preeclampsia (34 wk)", wk: 34, posture: "left", cond: "preeclampsia" }
    };

    var state = Object.assign({}, PRESETS.nonpreg, { preset: "nonpreg" });
    var BASE = PRESETS.nonpreg;

    var SCENARIOS = [
      {
        id: "preg-anemia", short: "Physiologic Anemia", title: "Plasma Volume vs RBC Mass at Term",
        stem: "At 34 weeks of normal pregnancy, maternal plasma volume rises ~48% while erythrocyte mass rises ~25%. Predict hematocrit, MCV, and cardiac output:",
        params: PRESETS.term,
        questions: [
          { label: "Hematocrit / Hemoglobin concentration", ans: 0 },
          { label: "RBC Mean Corpuscular Volume (MCV)", ans: 1 },
          { label: "Cardiac output", ans: 2 }
        ],
        explain: "Because plasma volume expands disproportionately more (+45–50%) than RBC mass (+20–30%), physiologic dilutional anemia occurs (lower Hct/Hb with normal MCV unless true iron/folate deficiency coexists).",
        source: "Costanzo ch 10; Guyton ch 83; First Aid"
      },
      {
        id: "preg-resp", short: "Resp Alkalosis", title: "Progesterone-Driven Respiratory Adaptation",
        stem: "Rising placental progesterone directly stimulates the medullary respiratory center in pregnancy. Predict tidal volume, arterial PaCO₂, and renal HCO₃⁻:",
        params: PRESETS.term,
        questions: [
          { label: "Tidal volume (V_T) & minute ventilation", ans: 2 },
          { label: "Arterial PaCO₂", ans: 0 },
          { label: "Serum HCO₃⁻ (renal compensation)", ans: 0 }
        ],
        explain: "Progesterone increases V_T ~40% (respiratory rate changes minimally), producing a compensated respiratory alkalosis (PaCO₂ ~28–32 mmHg, HCO₃⁻ ~18–21 mEq/L, pH ~7.43) that steepens the CO₂ gradient across the placenta from fetus to mother.",
        source: "Costanzo ch 10; First Aid"
      },
      {
        id: "preg-renal", short: "Renal GFR & Cr", title: "Renal Hemodynamics in Pregnancy",
        stem: "Progesterone and relaxin/NO dilate renal afferent and efferent arterioles by mid-to-late pregnancy. Predict GFR, serum creatinine, and BUN:",
        params: PRESETS.term,
        questions: [
          { label: "Glomerular Filtration Rate (GFR)", ans: 2 },
          { label: "Serum creatinine & BUN", ans: 0 },
          { label: "Renal plasma flow (RPF)", ans: 2 }
        ],
        explain: "RPF increases ~65–75% and GFR increases ~45–50%, driving normal pregnancy serum creatinine down to ~0.4–0.6 mg/dL (a 'normal' Cr of 1.0 mg/dL signals renal impairment in pregnancy!). High filtered glucose load can exceed Tm, causing mild physiologic glucosuria.",
        source: "Costanzo ch 10; First Aid"
      },
      {
        id: "preg-supine", short: "Supine IVC", title: "Supine Hypotension in 3rd Trimester",
        stem: "A 38-week pregnant patient lies flat on her back (supine), allowing the gravid uterus to compress the inferior vena cava (IVC). Predict venous return, CO, and HR:",
        params: PRESETS.supine,
        questions: [
          { label: "Venous return to right atrium", ans: 0 },
          { label: "Cardiac output", ans: 0 },
          { label: "Heart rate (baroreceptor reflex)", ans: 2 }
        ],
        explain: "IVC compression drops venous return and cardiac output by ~20–30%, triggering reflex tachycardia and hypotension (supine hypotensive syndrome). Turning to the left lateral decubitus position shifts the uterus off the IVC and restores CO.",
        source: "Costanzo ch 10; First Aid"
      },
      {
        id: "preg-hpl", short: "hPL / Insulin Res", title: "Human Placental Lactogen (hCS) in 2nd–3rd Trimester",
        stem: "As placental mass grows in late pregnancy, hPL (hCS) secretion rises steadily. Predict maternal insulin resistance and fetal nutrient availability:",
        params: PRESETS.term,
        questions: [
          { label: "Maternal insulin resistance", ans: 2 },
          { label: "Maternal lipolysis & FFA use", ans: 2 },
          { label: "Postprandial glucose delivery to fetus", ans: 2 }
        ],
        explain: "hPL (hCS) induces maternal insulin resistance and lipolysis so the mother relies more on fatty acids, sparing glucose and amino acids for transplacental delivery to the growing fetus (and unmasking gestational diabetes if β-cells cannot keep up).",
        source: "Costanzo ch 10; Guyton ch 83; First Aid"
      }
    ];

    var HCG_KP = [[0, 0], [3, 2], [6, 42], [9.5, 100], [14, 52], [20, 22], [40, 20]];
    var PROG_KP = [[0, 5], [8, 14], [14, 24], [24, 52], [32, 76], [40, 95]];
    var EST_KP = [[0, 4], [8, 8], [16, 20], [24, 40], [32, 68], [40, 100]];
    var HPL_KP = [[0, 0], [6, 3], [12, 12], [20, 34], [30, 66], [40, 92]];

    function computePreg(p, wkOverride) {
      var wk = wkOverride !== undefined ? wkOverride : p.wk;
      var u = clamp(wk / 40, 0, 1);
      var pvPct = 48 * Math.sin(Math.min(1, wk / 36) * Math.PI * 0.5);
      var rbcPct = 25 * Math.pow(u, 0.9);
      var hct = 41 * ((1 + rbcPct / 100) / (1 + pvPct / 100));
      var gfrPct = 50 * Math.sin(Math.min(1, wk / 28) * Math.PI * 0.5);
      var cr = 0.90 / (1 + gfrPct / 100);
      var svrPct = -26 * Math.sin(Math.min(1, wk / 24) * Math.PI * 0.5);
      var coPct = 45 * Math.sin(Math.min(1, wk / 30) * Math.PI * 0.5);
      var vePct = 45 * u;
      var paco2 = 40 - 10 * u;
      var hco3 = 24 - 5 * u;
      var hrPct = 18 * u;
      var hr = 72 * (1 + hrPct / 100);
      var bpPct = -8 * Math.sin(Math.PI * u);

      if (p.cond === "preeclampsia" && wk > 20) {
        svrPct = +22;
        pvPct *= 0.55;
        gfrPct *= 0.65;
        cr = 0.90 / (1 + gfrPct / 100);
        coPct *= 0.72;
        bpPct = 12;
      }
      if (p.posture === "supine" && wk >= 22) {
        var comp = 0.25 * clamp((wk - 20) / 18, 0, 1);
        coPct = (100 + coPct) * (1 - comp) - 100;
        hr += 18 * comp * 4;
        bpPct -= 6 * clamp((wk - 20) / 18, 0, 1);
      }

      return {
        wk: wk, pvPct: pvPct, rbcPct: rbcPct, hct: hct, gfrPct: gfrPct, cr: cr,
        svrPct: svrPct, coPct: coPct, hrPct: hrPct, bpPct: bpPct, vePct: vePct, paco2: paco2, hco3: hco3, hr: hr,
        hcg: interp1(HCG_KP, wk), prog: interp1(PROG_KP, wk), est: interp1(EST_KP, wk), hpl: interp1(HPL_KP, wk)
      };
    }

    var ctx = createShell(root, {
      id: "pregnancy",
      title: "Maternal-Fetal & Pregnancy Physiology",
      subtitle: "Simulate gestational changes across endocrine cascades, dilutional anemia, SVR/CO, supine IVC compression, compensated respiratory alkalosis, and renal GFR."
    }, {
      onRender: render,
      onReset: function () {
        Object.assign(state, PRESETS.nonpreg, { preset: "nonpreg" });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-svg-wrap" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Gestational Hormones & Multi-System Adaptation" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Trimester, Posture & Condition Controls" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slWk = makeSlider({ key: "pregwk", label: "Gestational Age", min: 0, max: 40, step: 1, unit: "wk" },
      function () { return state.wk; }, function (v) { predictCard.unlock(); state.wk = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slWk.el]));

    var postBtn = el("button", {
      type: "button", class: "lp-btn",
      onclick: function () {
        predictCard.unlock();
        state.posture = state.posture === "left" ? "supine" : "left";
        state.preset = "custom";
        syncControls();
        render();
      }
    });
    var preeclBtn = el("button", {
      type: "button", class: "lp-btn", text: "Preeclampsia (↑ SVR)",
      onclick: function () {
        predictCard.unlock();
        state.cond = state.cond === "normal" ? "preeclampsia" : "normal";
        state.preset = "custom";
        syncControls();
        render();
      }
    });
    ctrlCard.appendChild(el("div", { class: "lp-toggles" }, [postBtn, preeclBtn]));

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.nonpreg, { preset: "nonpreg" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["Luteal–Placental Shift", "hCG sustains the corpus luteum until weeks 8–12, when the placenta takes over progesterone and estrogen (estriol) synthesis."],
      ["Supine Hypotension", "After ~20 weeks, supine posture lets the uterus compress the IVC (↓ VR, ↓ CO); left lateral tilt relieves compression."],
      ["Renal & Pulmonary Shift", "↑ GFR drops normal serum Cr to ~0.5 mg/dL; progesterone increases V_T (not RR), causing compensated respiratory alkalosis (PaCO₂ ~30)."]
    ], "Costanzo ch 10; Guyton ch 83; First Aid"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slWk.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      postBtn.textContent = state.posture === "left" ? "Posture: Left Lateral" : "Posture: Supine (IVC Comp)";
      postBtn.setAttribute("aria-pressed", state.posture === "supine" ? "true" : "false");
      preeclBtn.setAttribute("aria-pressed", state.cond === "preeclampsia" ? "true" : "false");
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var d = computePreg(p);

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "CO / HR", v: (d.coPct >= 0 ? "+" : "") + fmt(d.coPct, 0) + "%", d: "HR: " + Math.round(d.hr) + " · SVR: " + (d.svrPct >= 0 ? "+" : "") + Math.round(d.svrPct) + "%", color: "var(--lp-red)" },
        { k: "Plasma / RBC / Hct", v: "Hct " + fmt(d.hct, 1) + "%", d: "PV +" + Math.round(d.pvPct) + "% · RBC +" + Math.round(d.rbcPct) + "%", color: "var(--lp-purple)" },
        { k: "ABG (pH / PaCO₂)", v: fmt(d.paco2, 0) + " mmHg", d: "HCO₃⁻ " + fmt(d.hco3, 0) + " · V̇E +" + Math.round(d.vePct) + "%", color: "var(--lp-blue)" },
        { k: "GFR / Serum Cr", v: "+" + fmt(d.gfrPct, 0) + "%", d: "Cr: " + fmt(d.cr, 2) + " mg/dL", color: "var(--lp-teal)" }
      ]));

      svgWrap.innerHTML = "";
      var svg = svgEl("svg", { class: "lp-svg", viewBox: "0 0 420 560", role: "img", "aria-label": "Pregnancy hemodynamics and hormones on separate axes" });
      var x0 = 54, x1 = 330;
      var mX = function (w) { return x0 + (w / 40) * (x1 - x0); };
      function panel(title, yTop, yBot, lo, hi, ticks) {
        svg.appendChild(svgEl("text", { x: x0, y: yTop - 8, fill: "var(--lp-ink)", "font-size": 13, "font-weight": 700, text: title }));
        ticks.forEach(function (yv) {
          var gy = yBot - ((yv - lo) / (hi - lo)) * (yBot - yTop);
          svg.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)", "stroke-width": yv === 0 ? 1.5 : 1 }));
          svg.appendChild(svgEl("text", { x: x0 - 6, y: gy + 4, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 12, text: (yv > 0 ? "+" : "") + yv }));
        });
        [0, 10, 20, 30, 40].forEach(function (w) {
          var gx = mX(w);
          svg.appendChild(svgEl("text", { x: gx, y: yBot + 16, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 12, text: w }));
        });
        return function (v) { return yBot - ((clamp(v, lo, hi) - lo) / (hi - lo)) * (yBot - yTop); };
      }
      var yA = panel("a  Hemodynamics, % change", 36, 230, -40, 60, [-40, -20, 0, 20, 40, 60]);
      var yB = panel("b  Hormones, % of own peak", 310, 500, 0, 100, [0, 50, 100]);
      var rowsP = [];
      for (var wk = 0; wk <= 40; wk += 1) rowsP.push(computePreg(p, wk));
      function drawEnd(pts, mapY, color, name, dy) {
        svg.appendChild(svgEl("path", { d: monotonePath(pts, mX, mapY), fill: "none", stroke: color, "stroke-width": 2.3 }));
        var last = pts[pts.length - 1];
        svg.appendChild(svgEl("text", { x: mX(last[0]) + 4, y: mapY(last[1]) + 4 + (dy || 0), fill: color, "font-size": 12, "font-weight": 700, text: name }));
      }
      var coP = [], pvP = [], hrP = [], svrP = [], bpP = [], gfrP = [];
      var hcgP = [], progP = [], estP = [], hplP = [];
      rowsP.forEach(function (st) {
        coP.push([st.wk, st.coPct]);
        pvP.push([st.wk, st.pvPct]);
        hrP.push([st.wk, st.hrPct]);
        svrP.push([st.wk, st.svrPct]);
        bpP.push([st.wk, st.bpPct]);
        gfrP.push([st.wk, st.gfrPct]);
        hcgP.push([st.wk, 100 * st.hcg / 100]);
        progP.push([st.wk, 100 * st.prog / 95]);
        estP.push([st.wk, 100 * st.est / 100]);
        hplP.push([st.wk, 100 * st.hpl / 92]);
      });
      drawEnd(pvP, yA, "var(--lp-purple)", "PV", -22);
      drawEnd(coP, yA, "var(--lp-red)", "CO", -8);
      drawEnd(hrP, yA, "var(--lp-amber)", "HR", 4);
      drawEnd(svrP, yA, "var(--lp-blue)", "SVR", 4);
      drawEnd(bpP, yA, "var(--lp-ink)", "BP", -14);
      drawEnd(gfrP, yA, "var(--lp-teal)", "GFR", 12);
      drawEnd(hcgP, yB, "var(--lp-amber)", "hCG", 0);
      drawEnd(progP, yB, "var(--lp-purple)", "Prog", -12);
      drawEnd(estP, yB, "var(--lp-red)", "E", 2);
      drawEnd(hplP, yB, "var(--lp-green)", "hPL", 16);
      svg.appendChild(svgEl("line", { x1: mX(d.wk), y1: 36, x2: mX(d.wk), y2: 230, stroke: "var(--lp-ink)", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("line", { x1: mX(d.wk), y1: 310, x2: mX(d.wk), y2: 500, stroke: "var(--lp-ink)", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 548, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 13, "font-weight": 600, text: "Weeks of pregnancy" }));

      svgWrap.appendChild(svg);
      svgWrap.appendChild(el("div", { class: "lp-legend" }, [
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-purple);" }), "Plasma volume"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-red);" }), "Cardiac output"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-amber);" }), "Heart rate"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-blue);" }), "SVR"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-ink);" }), "Blood pressure"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-teal);" }), "GFR"]),
        el("span", { class: "lp-lg-item" }, [el("span", { class: "lp-lg-sw", style: "background:var(--lp-green);" }), "hPL"])
      ]));
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     8. SYSTEMIC & RENAL OXYGEN / TRANSPORT SIMULATOR (oxygen)
  ────────────────────────────────────────────────────────── */
  function initOxygen(root) {
    var PRESETS = {
      normal: { label: "Normal", hb: 15, pao2: 100, co: 5.0, ph: 7.40, bpg: 1.0, cohb: 0, hbf: false, renalMode: "normal" },
      anemia: { label: "Anemia (Hb 7.5)", hb: 7.5, pao2: 100, co: 6.2, ph: 7.40, bpg: 1.25, cohb: 0, hbf: false, renalMode: "normal" },
      co:     { label: "CO Poisoning (40%)", hb: 15, pao2: 100, co: 5.4, ph: 7.40, bpg: 1.0, cohb: 40, hbf: false, renalMode: "normal" },
      alt:    { label: "High Altitude (↑2,3-BPG)", hb: 17.5, pao2: 58, co: 5.8, ph: 7.46, bpg: 1.45, cohb: 0, hbf: false, renalMode: "normal" },
      fetal:  { label: "Fetal Hb (HbF)", hb: 16, pao2: 32, co: 5.0, ph: 7.36, bpg: 1.0, cohb: 0, hbf: true, renalMode: "normal" },
      furo:   { label: "Renal: Loop Diuretic", hb: 15, pao2: 100, co: 5.0, ph: 7.40, bpg: 1.0, cohb: 0, hbf: false, renalMode: "furosemide" },
      nsaid:  { label: "Renal: NSAID + Vol Dep", hb: 15, pao2: 100, co: 3.6, ph: 7.40, bpg: 1.0, cohb: 0, hbf: false, renalMode: "nsaid" }
    };

    var RENAL_MODES = {
      normal:     { label: "Normal Kidney", rbfFrac: 0.22, gfr: 120, reabsFrac: 0.99, medShunt: 1.0 },
      furosemide: { label: "Loop Diuretic (NKCC2 block)", rbfFrac: 0.23, gfr: 118, reabsFrac: 0.78, medShunt: 0.92 },
      nsaid:      { label: "NSAID in Volume Depletion", rbfFrac: 0.14, gfr: 68, reabsFrac: 0.995, medShunt: 1.35 },
      shock:      { label: "Renal Hypoperfusion (ATN risk)", rbfFrac: 0.12, gfr: 55, reabsFrac: 0.99, medShunt: 1.4 }
    };

    var state = Object.assign({}, PRESETS.normal, { yMode: "content", preset: "normal" });
    var BASE = Object.assign({}, PRESETS.normal, { yMode: "content" });

    var SCENARIOS = [
      {
        id: "ox-anemia", short: "Anemia", title: "Severe Iron-Deficiency Anemia (Hb 7.5 g/dL)",
        stem: "A patient has Hb 7.5 g/dL with healthy lungs breathing room air. Predict arterial PaO₂, SaO₂, and total O₂ content (CaO₂):",
        params: PRESETS.anemia,
        questions: [
          { label: "Arterial PaO₂ (dissolved)", ans: 1 },
          { label: "Hemoglobin O₂ saturation (SaO₂)", ans: 1 },
          { label: "Total arterial O₂ content (CaO₂)", ans: 0 }
        ],
        explain: "Healthy lungs equilibrate dissolved PaO₂ normally (~100 mmHg), so the remaining Hb saturates normally (~97.5%). However, because Hb mass is halved, total CaO₂ (1.34 × Hb × SaO₂ + 0.003 × PaO₂) drops ~50%!",
        source: "Costanzo ch 5; First Aid"
      },
      {
        id: "ox-co", short: "CO Poisoning", title: "Carbon Monoxide Poisoning (40% COHb)",
        stem: "CO binds heme with ~250× the affinity of O₂. Predict arterial PaO₂, total O₂ content (CaO₂), and the P50 of remaining bound sites:",
        params: PRESETS.co,
        questions: [
          { label: "Arterial PaO₂", ans: 1 },
          { label: "Total arterial O₂ content (CaO₂)", ans: 0 },
          { label: "P50 of remaining Hb sites", opts: ["Left shift (↓ P50)", "No shift", "Right shift (↑ P50)"], ans: 0 }
        ],
        explain: "CO does not alter dissolved PaO₂ (remains ~100 mmHg), but blocks 40% of heme sites AND allosterically locks the remaining sites in a high-affinity R-state (left shift, ↓ P50), severely impairing tissue O₂ unloading.",
        source: "Costanzo Fig 5.23, ch 5; First Aid"
      },
      {
        id: "ox-furo", short: "Loop Diuretic Renal O₂", title: "Furosemide Effect on Outer Medullary PO₂",
        stem: "The renal outer medulla runs at a low baseline PO₂ (~15 mmHg) due to vasa recta countercurrent O₂ shunting + high TAL Na+/K+-ATPase work. Furosemide blocks NKCC2 in the TAL. Predict medullary O₂ consumption and medullary PO₂:",
        params: PRESETS.furo,
        questions: [
          { label: "Tubular Na+ transport work (T_Na+)", ans: 0 },
          { label: "Outer medullary O₂ consumption", ans: 0 },
          { label: "Outer medullary tissue PO₂", ans: 2 }
        ],
        explain: "Renal VO₂ scales linearly with active Na+ reabsorption (T_Na+). Blocking NKCC2 in the thick ascending limb slashes medullary Na+/K+-ATPase ATP demand, causing outer medullary PO₂ to rise!",
        source: "Guyton ch 26–28; Costanzo ch 6"
      },
      {
        id: "ox-nsaid", short: "NSAID Medulla", title: "NSAID in a Volume-Depleted Patient",
        stem: "A dehydrated patient takes high-dose ibuprofen (blocking renal PGE₂/PGI₂ synthesis). Predict renal blood flow (RBF) and outer medullary PO₂:",
        params: PRESETS.nsaid,
        questions: [
          { label: "Renal blood flow (RBF)", ans: 0 },
          { label: "Outer medullary PO₂", ans: 0 },
          { label: "Most vulnerable nephron segments", opts: ["Glomerulus only", "S3 & TAL (outer medulla)", "Collecting duct cortex"], ans: 1 }
        ],
        explain: "During volume depletion, vasodilatory prostaglandins keep the afferent arteriole and medullary vasa recta open against Ang II/NE. NSAIDs remove this protection, dropping RBF and plunging outer medullary PO₂ into severe hypoxia (ATN/papillary necrosis in S3 & TAL).",
        source: "Costanzo ch 6; Katzung ch 36; First Aid"
      },
      {
        id: "ox-hbf", short: "Fetal Hb (HbF)", title: "HbF vs Maternal HbA Oxygen Affinity",
        stem: "Fetal hemoglobin (α₂γ₂) binds 2,3-BPG much less avidly than adult HbA (α₂β₂). Predict HbF P50 and placental O₂ transfer:",
        params: PRESETS.fetal,
        questions: [
          { label: "HbF P50 vs adult HbA", opts: ["Lower (Left shift)", "Identical (27 mmHg)", "Higher (Right shift)"], ans: 0 },
          { label: "HbF saturation at umbilical PO₂ ~32 mmHg", ans: 2 },
          { label: "Direction of net O₂ transfer", opts: ["Fetus → Mother", "None", "Mother → Fetus"], ans: 2 }
        ],
        explain: "Poor 2,3-BPG binding keeps HbF in a higher-affinity left-shifted state (P50 ~19 vs 27 mmHg), allowing fetal blood to extract O₂ efficiently from maternal blood across the low-PO₂ placenta.",
        source: "Costanzo ch 5, ch 10; First Aid"
      }
    ];

    function computeO2(p) {
      var p50 = p.hbf ? 19 : 27;
      p50 *= Math.pow(10, 0.48 * (7.40 - p.ph)); // Bohr effect
      p50 *= (0.72 + 0.28 * p.bpg);             // 2,3-BPG
      if (p.cohb > 0) p50 *= (1 - 0.42 * (p.cohb / 100)); // CO left-shifts remaining sites
      p50 = clamp(p50, 12, 42);

      var freeFrac = 1 - p.cohb / 100;
      var sao2 = hillSat(p.pao2, p50);
      var cao2 = 1.34 * p.hb * freeFrac * (sao2 / 100) + 0.003 * p.pao2;
      var do2 = p.co * cao2 * 10; // mL/min

      /* Renal oxygen / transport coupling */
      var rm = RENAL_MODES[p.renalMode] || RENAL_MODES.normal;
      var rbf = p.co * 1000 * rm.rbfFrac; // mL/min
      var rpf = rbf * (1 - clamp(p.hb * 0.03, 0.2, 0.58));
      var gfr = rm.gfr * clamp(rbf / 1100, 0.45, 1.25);
      var tNa = (gfr / 1000) * 140 * rm.reabsFrac; // mmol/min filtered & reabsorbed
      var renalDO2 = (rbf / 100) * cao2; // mL O2/min
      var renalVO2 = 3.2 + 0.85 * tNa; // mL O2/min (~18 mL/min normal)
      var cortPO2 = clamp(50 * (renalDO2 / 215) * (sao2 / 97.5), 18, 65);
      var medDemandRatio = (renalVO2 / 17.2) * rm.medShunt;
      var medPO2 = clamp(16 * (renalDO2 / 215) / Math.max(0.45, medDemandRatio), 4, 34);

      return {
        p50: p50, freeFrac: freeFrac, sao2: sao2, cao2: cao2, do2: do2,
        rbf: rbf, rpf: rpf, gfr: gfr, tNa: tNa, renalDO2: renalDO2, renalVO2: renalVO2,
        cortPO2: cortPO2, medPO2: medPO2
      };
    }

    var ctx = createShell(root, {
      id: "oxygen",
      title: "Systemic & Renal Oxygen Transport Simulator",
      subtitle: "Explore the O₂–Hb dissociation / content curve (Bohr, 2,3-BPG, anemia, CO, HbF) alongside renal cortex vs outer-medullary oxygenation and Na+ transport coupling."
    }, {
      onRender: render,
      onReset: function () {
        state = Object.assign({}, PRESETS.normal, { yMode: "content", preset: "normal" });
        syncControls();
        render();
      }
    });

    var metricsWrap = el("div");
    var svgWrap = el("div", { class: "lp-dual-svg" });
    var chartCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Systemic O₂ Delivery & Renal Cortical–Medullary PO₂" }),
      ctx.lockBanner,
      metricsWrap,
      svgWrap
    ]);

    var ctrlCard = el("section", { class: "lp-card" }, [
      el("h3", { class: "lp-card-h", text: "Systemic & Renal Perturbations" })
    ]);
    var presetRow = el("div", { class: "lp-presets" });
    var presetBtns = {};
    Object.keys(PRESETS).forEach(function (k) {
      var b = el("button", {
        type: "button", class: "lp-btn", text: PRESETS[k].label,
        onclick: function () {
          predictCard.unlock();
          Object.assign(state, PRESETS[k], { preset: k });
          syncControls();
          render();
        }
      });
      presetBtns[k] = b;
      presetRow.appendChild(b);
    });
    ctrlCard.appendChild(presetRow);

    var slHb = makeSlider({ key: "oxhb", label: "Hemoglobin [Hb]", min: 5, max: 20, step: 0.5, dec: 1, unit: "g/dL" },
      function () { return state.hb; }, function (v) { predictCard.unlock(); state.hb = v; state.preset = "custom"; render(); });
    var slPaO2 = makeSlider({ key: "oxpo2", label: "Arterial PaO₂", min: 30, max: 120, step: 2, unit: "mmHg" },
      function () { return state.pao2; }, function (v) { predictCard.unlock(); state.pao2 = v; state.preset = "custom"; render(); });
    var slPH = makeSlider({ key: "oxph", label: "Blood pH (Bohr Shift)", min: 7.10, max: 7.60, step: 0.02, dec: 2 },
      function () { return state.ph; }, function (v) { predictCard.unlock(); state.ph = v; state.preset = "custom"; render(); });
    var slCOhb = makeSlider({ key: "oxco", label: "Carboxyhemoglobin (COHb)", min: 0, max: 60, step: 2, unit: "%" },
      function () { return state.cohb; }, function (v) { predictCard.unlock(); state.cohb = v; state.preset = "custom"; render(); });
    ctrlCard.appendChild(el("div", { class: "lp-sliders" }, [slHb.el, slPaO2.el, slPH.el, slCOhb.el]));

    var yModeBtn = el("button", {
      type: "button", class: "lp-btn",
      onclick: function () {
        state.yMode = state.yMode === "content" ? "sat" : "content";
        syncControls();
        render();
      }
    });
    var renalCycleBtn = el("button", {
      type: "button", class: "lp-btn",
      onclick: function () {
        predictCard.unlock();
        var keys = Object.keys(RENAL_MODES);
        state.renalMode = keys[(keys.indexOf(state.renalMode) + 1) % keys.length];
        state.preset = "custom";
        syncControls();
        render();
      }
    });
    ctrlCard.appendChild(el("div", { class: "lp-toggles" }, [yModeBtn, renalCycleBtn]));

    var baseO2 = computeO2(BASE);

    var predictCard = buildPredictCard(ctx, SCENARIOS, function (params) {
      Object.assign(state, params, { preset: "challenge" });
      syncControls();
      render();
    }, function () {
      Object.assign(state, PRESETS.normal, { preset: "normal" });
      syncControls();
      render();
    });

    ctx.leftCol.appendChild(chartCard);
    ctx.leftCol.appendChild(makeEduCard([
      ["O₂ Content Equation", "CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂. Anemia halves CaO₂ despite normal PaO₂ and SaO₂; CO lowers CaO₂ AND left-shifts P50."],
      ["Renal VO₂ Coupling", "Unlike most organs, renal O₂ consumption varies directly with active tubular Na+ reabsorption (T_Na+ via basolateral Na+/K+-ATPase)."],
      ["Outer Medullary Hypoxia", "Vasa recta countercurrent O₂ diffusion + heavy TAL NKCC2 transport leave outer medullary PO₂ at ~10–20 mmHg, making S3 & TAL uniquely vulnerable to NSAIDs and shock."]
    ], "Costanzo ch 5, ch 6; Guyton ch 26–28, ch 41"));
    ctx.rightCol.appendChild(predictCard.el);
    ctx.rightCol.appendChild(ctrlCard);

    function syncControls() {
      slHb.sync(); slPaO2.sync(); slPH.sync(); slCOhb.sync();
      Object.keys(presetBtns).forEach(function (k) {
        presetBtns[k].classList.toggle("is-on", !ctx.isLocked() && state.preset === k);
      });
      yModeBtn.textContent = state.yMode === "content" ? "Y-Axis: O₂ Content (mL/dL)" : "Y-Axis: % Hb Saturation";
      renalCycleBtn.textContent = "Kidney: " + RENAL_MODES[state.renalMode].label;
      renalCycleBtn.setAttribute("aria-pressed", state.renalMode !== "normal" ? "true" : "false");
    }

    function render() {
      var p = ctx.isLocked() ? BASE : state;
      var d = computeO2(p);
      var showSat = state.yMode === "sat";

      metricsWrap.innerHTML = "";
      metricsWrap.appendChild(makeMetricGrid([
        { k: "CaO₂ / DO₂", v: fmt(d.cao2, 1) + " mL/dL", d: "DO₂: " + Math.round(d.do2) + " mL/min", color: d.cao2 < 14 ? "var(--lp-red)" : "var(--lp-teal)" },
        { k: "SaO₂ / P50", v: fmt(d.sao2 * d.freeFrac, 1) + "%", d: "P50: " + fmt(d.p50, 1) + " mmHg", color: "var(--lp-blue)" },
        { k: "Renal blood flow / T(Na⁺)", v: Math.round(d.rbf) + " mL/min", d: "T(Na⁺): " + fmt(d.tNa, 1) + " mmol/min", color: "var(--lp-accent)" },
        { k: "Cortex / Medulla PO₂", v: Math.round(d.cortPO2) + " / " + Math.round(d.medPO2) + " mmHg", d: d.medPO2 < 10 ? "Medullary hypoxia!" : "Renal VO₂: " + fmt(d.renalVO2, 1), color: d.medPO2 < 10 ? "var(--lp-red)" : "var(--lp-amber)" }
      ]));

      svgWrap.innerHTML = "";

      /* Left SVG: O2-Hb Dissociation / O2 Content Curve */
      var svg1 = svgEl("svg", { class: "lp-svg", viewBox: "0 0 300 295", role: "img", "aria-label": "Oxygen hemoglobin dissociation and content curve" });
      var x0 = 46, x1 = 284, y0 = 26, y1 = 248;
      var mX = function (po) { return x0 + (clamp(po, 0, 120) / 120) * (x1 - x0); };
      var maxY = showSat ? 105 : 26;
      var mY = function (v) { return y1 - (clamp(v, 0, maxY) / maxY) * (y1 - y0); };

      [0, 30, 60, 90, 120].forEach(function (px) {
        var gx = mX(px);
        svg1.appendChild(svgEl("line", { x1: gx, y1: y0, x2: gx, y2: y1, stroke: "var(--lp-line)" }));
        svg1.appendChild(svgEl("text", { x: gx, y: y1 + 14, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 9.5, text: px }));
      });
      (showSat ? [0, 25, 50, 75, 100] : [0, 5, 10, 15, 20, 25]).forEach(function (yv) {
        var gy = mY(yv);
        svg1.appendChild(svgEl("line", { x1: x0, y1: gy, x2: x1, y2: gy, stroke: "var(--lp-line)" }));
        svg1.appendChild(svgEl("text", { x: x0 - 6, y: gy + 3.5, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 9.5, text: yv }));
      });
      svg1.appendChild(svgEl("text", { x: (x0 + x1) / 2, y: 280, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 10.5, "font-weight": 600, text: "PO₂ (mmHg)" }));
      svg1.appendChild(svgEl("text", { x: 14, y: (y0 + y1) / 2, transform: "rotate(-90 14 " + ((y0 + y1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 10.5, "font-weight": 600, text: showSat ? "O₂ Saturation (%)" : "O₂ Content (mL/dL)" }));

      function sampleO2Curve(params, sol) {
        var pts = [];
        for (var po = 0; po <= 120; po += 3) {
          var s = hillSat(po, sol.p50);
          var yVal = showSat ? s * sol.freeFrac : (1.34 * params.hb * sol.freeFrac * (s / 100) + 0.003 * po);
          pts.push([po, yVal]);
        }
        return pts;
      }

      svg1.appendChild(svgEl("path", { d: monotonePath(sampleO2Curve(BASE, baseO2), mX, mY), fill: "none", stroke: "var(--lp-ink3)", "stroke-width": 1.6, "stroke-dasharray": "4 3", opacity: 0.6 }));
      svg1.appendChild(svgEl("path", { d: monotonePath(sampleO2Curve(p, d), mX, mY), fill: "none", stroke: "var(--lp-red)", "stroke-width": 2.6 }));

      var yArt = showSat ? d.sao2 * d.freeFrac : d.cao2;
      svg1.appendChild(svgEl("circle", { cx: mX(p.pao2), cy: mY(yArt), r: 5.5, fill: "var(--lp-red)", stroke: "var(--lp-paper)", "stroke-width": 2 }));
      svg1.appendChild(svgEl("text", { x: mX(p.pao2) - 6, y: mY(yArt) - 8, "text-anchor": "end", fill: "var(--lp-ink)", "font-size": 9.5, "font-weight": 700, text: "a (" + fmt(yArt, 1) + ")" }));
      svg1.appendChild(svgEl("text", { x: mX(72), y: y0 + 14, fill: "var(--lp-blue)", "font-size": 9.5, "font-weight": 700, text: "P50 = " + fmt(d.p50, 1) + " mmHg" }));

      /* Right SVG: Renal Cortex vs Outer Medulla PO2 & T_Na+ Coupling */
      var svg2 = svgEl("svg", { class: "lp-svg", viewBox: "0 0 300 295", role: "img", "aria-label": "Renal cortical versus outer medullary oxygenation and Na transport coupling" });
      svg2.appendChild(svgEl("text", { x: 150, y: 18, "text-anchor": "middle", fill: "var(--lp-ink)", "font-size": 10.5, "font-weight": 700, text: "Renal Cortical vs Medullary PO₂ (mmHg)" }));

      /* Two compartment PO2 bars */
      var zones = [
        { name: "Cortex (High RBF)", po2: d.cortPO2, y: 36, color: "var(--lp-teal)" },
        { name: "Outer Medulla (TAL/S3)", po2: d.medPO2, y: 88, color: d.medPO2 < 10 ? "var(--lp-red)" : "var(--lp-amber)" }
      ];
      zones.forEach(function (z) {
        svg2.appendChild(svgEl("text", { x: 24, y: z.y + 10, fill: "var(--lp-ink2)", "font-size": 9.5, "font-weight": 600, text: z.name }));
        svg2.appendChild(svgEl("rect", { x: 24, y: z.y + 15, width: 252, height: 18, rx: 5, fill: "var(--lp-surf2)", stroke: "var(--lp-line)" }));
        svg2.appendChild(svgEl("rect", { x: 24, y: z.y + 15, width: clamp(z.po2 / 65, 0, 1) * 252, height: 18, rx: 5, fill: z.color }));
        svg2.appendChild(svgEl("text", { x: 270, y: z.y + 28, "text-anchor": "end", fill: "var(--lp-ink)", "font-size": 9.5, "font-weight": 700, text: Math.round(z.po2) + " mmHg" }));
      });
      /* Critical hypoxia marker on Medulla bar (10 mmHg) */
      var hx = 24 + (10 / 65) * 252;
      svg2.appendChild(svgEl("line", { x1: hx, y1: 101, x2: hx, y2: 124, stroke: "var(--lp-red)", "stroke-width": 1.6, "stroke-dasharray": "2 2" }));
      svg2.appendChild(svgEl("text", { x: hx + 4, y: 134, fill: "var(--lp-red)", "font-size": 8.5, "font-weight": 700, text: "ATN threshold (~10)" }));

      /* Bottom half: Renal VO2 vs T_Na+ Linear Coupling Plot */
      var rx0 = 48, rx1 = 278, ry0 = 156, ry1 = 252;
      var mTX = function (t) { return rx0 + (clamp(t, 0, 22) / 22) * (rx1 - rx0); };
      var mVY = function (v) { return ry1 - (clamp(v, 0, 24) / 24) * (ry1 - ry0); };
      [0, 10, 20].forEach(function (tx) {
        svg2.appendChild(svgEl("line", { x1: mTX(tx), y1: ry0, x2: mTX(tx), y2: ry1, stroke: "var(--lp-line)" }));
        svg2.appendChild(svgEl("text", { x: mTX(tx), y: ry1 + 13, "text-anchor": "middle", fill: "var(--lp-ink3)", "font-size": 9, text: tx }));
      });
      [0, 10, 20].forEach(function (vy) {
        svg2.appendChild(svgEl("line", { x1: rx0, y1: mVY(vy), x2: rx1, y2: mVY(vy), stroke: "var(--lp-line)" }));
        svg2.appendChild(svgEl("text", { x: rx0 - 5, y: mVY(vy) + 3, "text-anchor": "end", fill: "var(--lp-ink3)", "font-size": 9, text: vy }));
      });
      svg2.appendChild(svgEl("line", { x1: mTX(0), y1: mVY(3.2), x2: mTX(21), y2: mVY(3.2 + 0.85 * 21), stroke: "var(--lp-accent)", "stroke-width": 2.2 }));
      svg2.appendChild(svgEl("circle", { cx: mTX(d.tNa), cy: mVY(d.renalVO2), r: 5, fill: "var(--lp-blue)", stroke: "var(--lp-paper)", "stroke-width": 1.8 }));
      svg2.appendChild(svgEl("text", { x: (rx0 + rx1) / 2, y: 280, "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11, "font-weight": 600, text: "Tubular Na⁺ reabsorbed, T(Na⁺) (mmol/min)" }));
      svg2.appendChild(svgEl("text", { x: 14, y: (ry0 + ry1) / 2, transform: "rotate(-90 14 " + ((ry0 + ry1) / 2) + ")", "text-anchor": "middle", fill: "var(--lp-ink2)", "font-size": 11, "font-weight": 600, text: "Renal VO₂ (mL O₂/min)" }));

      svgWrap.appendChild(svg1);
      svgWrap.appendChild(svg2);
    }

    syncControls();
    render();
  }

  /* ──────────────────────────────────────────────────────────
     PUBLIC ENTRYPOINT: window.labPhys(root, id)
  ────────────────────────────────────────────────────────── */
  var SIMS = {
    wiggers:   { title: "Wiggers Diagram & PV Loop", fn: initWiggers },
    guyton:    { title: "Guyton Venous Return & CO", fn: initGuyton },
    hf:        { title: "Heart Failure & GDMT", fn: initHF },
    vq:        { title: "Pulmonary V/Q & Gas Exchange", fn: initVQ },
    exercise:  { title: "Exercise Physiology", fn: initExercise },
    fasting:   { title: "Starvation & Fasting Metabolism", fn: initFasting },
    pregnancy: { title: "Maternal-Fetal Pregnancy", fn: initPregnancy },
    oxygen:    { title: "Systemic & Renal O₂ Transport", fn: initOxygen }
  };

  window.labPhys = function (root, id) {
    injectStyles();
    var target = typeof root === "string" ? document.querySelector(root) : root;
    if (!target) return;
    var key = String(id || "").toLowerCase().trim();
    if (SIMS[key]) {
      SIMS[key].fn(target);
      return;
    }
    if (typeof target.__lpCleanup === "function") {
      try { target.__lpCleanup(); } catch (_) {}
    }
    target.innerHTML = "";
    var wrap = el("div", { class: "lp-root" }, [
      el("div", { class: "lp-card" }, [
        el("h2", { class: "lp-title", text: "Physiology Simulators" }),
        el("p", { class: "lp-sub", style: "margin-bottom:12px;", text: key ? ("Unknown simulator ID \"" + id + "\". Choose one below:") : "Select a simulator module:" }),
        el("div", { class: "lp-index-grid" }, Object.keys(SIMS).map(function (k) {
          return el("button", {
            type: "button", class: "lp-index-card",
            onclick: function () { window.labPhys(target, k); }
          }, [
            el("strong", { text: SIMS[k].title, style: "display:block;" }),
            el("span", { text: "ID: " + k, style: "font-size:0.78rem;color:var(--lp-ink3);" })
          ]);
        }))
      ])
    ]);
    target.appendChild(wrap);
  };
  // Short transfer drills use the same scoring and feedback as the simulations.
  // Answers are ordinal indices into decrease / unchanged / increase.
  const transfer = [
    ['thyroid-axis','tftsim','Thyroid feedback','Compare untreated overt primary hypothyroidism with normal thyroid function. Assume intact hypothalamic and pituitary function.',
      [['Free T4',0],['TSH',2],['Hypothalamic TRH drive',2]],
      'Loss of thyroid hormone production removes negative feedback on both the pituitary and hypothalamus.','NCBI Bookshelf · Physiology, Thyroid Hormone, NBK500006'],
    ['loop','nephflow','Loop diuretics','Shortly after a loop diuretic reaches the thick ascending limb, predict the changes from baseline.',
      [['NKCC2 transport',0],['Luminal positive potential',0],['Urinary calcium excretion',2]],
      'Reduced potassium recycling makes the lumen less positive. The driving force for paracellular calcium reabsorption falls.','NCBI Bookshelf · Loop Diuretics, NBK546656'],
    ['co2','abtime','Acid–base compensation','Compare chronic compensated CO₂ retention with the acute phase at the same elevated arterial PCO₂. Assume healthy kidneys.',
      [['Arterial PCO₂',1],['Plasma bicarbonate',2],['Arterial pH',2]],
      'Renal adaptation increases bicarbonate over days. At a fixed PCO₂ this raises pH toward normal.','NCBI Bookshelf · Respiratory Acidosis, NBK482430'],
    ['antagonism','pkpd','Competitive antagonism','Add a reversible competitive antagonist to an isolated receptor preparation at equilibrium. The full agonist can be increased without limit.',
      [['Agonist EC₅₀',2],['Maximum response',1],['Apparent agonist potency',0]],
      'Competition shifts the concentration-response curve to the right. A sufficiently high agonist concentration can still achieve the same maximum.','Katzung · Basic & Clinical Pharmacology, Drug Receptors & Pharmacodynamics'],
    ['luteal','mensflow','Ovarian cycle','Compare the mid-luteal phase of a normal ovulatory cycle with the early follicular phase.',
      [['Progesterone',2],['Basal temperature',2],['Cervical mucus viscosity',2]],
      'Corpus luteum progesterone raises the thermoregulatory set point and thickens cervical mucus.','Baker et al. · Temperature regulation in women, PMC7575238 · Costanzo, Reproductive Physiology'],
    ['insulin','betaflow','Insulin signaling','After a carbohydrate meal, insulin rises in a healthy fasting adult. Predict the effects relative to fasting.',
      [['Muscle surface GLUT4',2],['Adipose lipolysis',0],['Hepatic ketogenesis',0]],
      'Insulin recruits GLUT4 and inhibits lipolysis. Reduced fatty acid supply and oxidation suppress ketogenesis.','NCBI Bookshelf · Biochemistry, Ketogenesis, NBK493179']
  ];
  window.labTransfer = transfer.map(([id,map,title,stem,items,explain,source])=>({
    id,map,title,group:'Predict the change',
    render(root){
      injectStyles();
      const wrap=el('div',{class:'lp-root'}),score=el('p',{}),result=el('div',{});
      const ctx={id,setPredictLock(){},updateScorePill(c,t){score.textContent=t?'First attempt: '+c+' / '+t:'Choose one direction in each row.'}};
      const card=buildPredictCard(ctx,[{id,short:title,title,stem,questions:items.map(([label,ans])=>({label,ans})),explain,source}],()=>{
        result.replaceChildren(el('iframe',{class:'frame',title:title+' · Atlas',src:'metabolic-atlas.html#'+map}));
      },()=>result.replaceChildren());
      card.el.querySelector('.lp-quiz-nav').hidden=true;
      // There is no free-running simulation until the atlas is displayed.
      const hideSkip=()=>{for(const b of card.el.querySelectorAll('button'))if(b.textContent.includes('Skip to Free Explore'))b.hidden=true};
      hideSkip();
      card.el.addEventListener('click',hideSkip);
      wrap.append(score,card.el,result);
      root.append(wrap);
    }
  }));
})();
