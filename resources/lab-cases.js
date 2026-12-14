(function () {
  'use strict';

  var STYLE_ID = 'lc-lab-cases-styles';

  function injectStyles(root) {
    var doc = (root && root.ownerDocument) || document;
    var rootNode = root && root.getRootNode ? root.getRootNode() : doc;
    var host = rootNode === doc ? doc.head : rootNode;
    if (!host) return;
    if (host.querySelector && host.querySelector('#' + STYLE_ID)) return;

    var css = [
      '.lc-case{--lc-ink:var(--ink,#172e46);--lc-paper:var(--paper,#ffffff);--lc-line:var(--line,#cfdee5);--lc-accent:var(--accent,#00695e);--lc-muted:color-mix(in srgb,var(--lc-ink) 66%,var(--lc-paper));--lc-soft:color-mix(in srgb,var(--lc-ink) 4%,var(--lc-paper));--lc-soft-2:color-mix(in srgb,var(--lc-ink) 8%,var(--lc-paper));--lc-accent-bg:color-mix(in srgb,var(--lc-accent) 13%,var(--lc-paper));--lc-accent-bd:color-mix(in srgb,var(--lc-accent) 45%,var(--lc-paper));--lc-ok:color-mix(in srgb,#2ea664 74%,var(--lc-ink));--lc-ok-bg:color-mix(in srgb,#2ea664 14%,var(--lc-paper));--lc-bad:color-mix(in srgb,#e04858 76%,var(--lc-ink));--lc-bad-bg:color-mix(in srgb,#e04858 14%,var(--lc-paper));--lc-warn:color-mix(in srgb,#e0941b 74%,var(--lc-ink));--lc-warn-bg:color-mix(in srgb,#e0941b 15%,var(--lc-paper));color:var(--lc-ink);font-family:inherit;line-height:1.55;max-width:920px;margin:0 auto}',
      '.lc-case *,.lc-case *::before,.lc-case *::after{box-sizing:border-box}',
      '.lc-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
      '.lc-case button:focus-visible{outline:2px solid var(--lc-accent);outline-offset:2px}',
      '.lc-head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--lc-line);margin-bottom:16px}',
      '.lc-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px}',
      '.lc-badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:.74rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;background:var(--lc-accent-bg);color:var(--lc-accent);border:1px solid var(--lc-accent-bd)}',
      '.lc-map-tag{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:.75rem;font-weight:600;background:var(--lc-soft);color:var(--lc-muted);border:1px solid var(--lc-line)}',
      '.lc-title{margin:0;font-size:1.38rem;line-height:1.25;font-weight:700;color:var(--lc-ink)}',
      '.lc-sub{margin:4px 0 0;font-size:.9rem;color:var(--lc-muted)}',
      '.lc-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.lc-step-pill{font-size:.78rem;font-weight:600;padding:5px 10px;border-radius:8px;background:var(--lc-soft);border:1px solid var(--lc-line);color:var(--lc-muted)}',
      '.lc-case .lc-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:7px 14px;border-radius:9px;border:1px solid var(--lc-line);background:var(--lc-paper);color:var(--lc-ink);font:inherit;font-size:.88rem;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s,color .15s}',
      '.lc-case .lc-btn:hover:not(:disabled){background:var(--lc-soft-2);border-color:var(--lc-accent);color:var(--lc-accent)}',
      '.lc-case .lc-btn-primary{background:var(--lc-accent);border-color:var(--lc-accent);color:var(--lc-paper)}',
      '.lc-case .lc-btn-primary:hover:not(:disabled){filter:brightness(1.06);background:var(--lc-accent);border-color:var(--lc-accent);color:var(--lc-paper)}',
      '.lc-case .lc-btn:disabled{opacity:.48;cursor:not-allowed}',
      '.lc-sec{background:var(--lc-paper);border:1px solid var(--lc-line);border-radius:12px;padding:16px 18px;margin-bottom:14px}',
      '.lc-sec-h{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 10px}',
      '.lc-sec-title{margin:0;font-size:.78rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--lc-muted)}',
      '.lc-vignette{margin:0 0 12px;font-size:.97rem;color:var(--lc-ink)}',
      '.lc-vitals{display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:8px;margin-bottom:12px}',
      '.lc-vital{padding:8px 10px;border-radius:9px;background:var(--lc-soft);border:1px solid var(--lc-line)}',
      '.lc-vital-k{display:block;font-size:.72rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--lc-muted)}',
      '.lc-vital-v{display:block;font-size:.92rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--lc-ink)}',
      '.lc-vital.is-abn{background:var(--lc-warn-bg);border-color:color-mix(in srgb,var(--lc-warn) 40%,var(--lc-paper))}',
      '.lc-exam-list{margin:0;padding-left:18px;font-size:.92rem;color:var(--lc-ink)}',
      '.lc-exam-list li{margin:3px 0}',
      '.lc-reveal-box{margin-top:12px;padding:11px 13px;border-radius:10px;background:var(--lc-accent-bg);border:1px solid var(--lc-accent-bd);font-size:.91rem}',
      '.lc-diff-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:12px;padding-top:10px;border-top:1px dashed var(--lc-line)}',
      '.lc-diff-lbl{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--lc-muted);margin-right:4px}',
      '.lc-diff-chip{font-size:.8rem;font-weight:600;padding:3px 9px;border-radius:999px;border:1px solid var(--lc-line);background:var(--lc-soft);color:var(--lc-ink)}',
      '.lc-diff-chip.is-dim{opacity:.48;text-decoration:line-through}',
      '.lc-diff-chip.is-lead{background:var(--lc-accent-bg);border-color:var(--lc-accent);color:var(--lc-accent)}',
      '.lc-prompt{margin:0 0 10px;font-size:.96rem;font-weight:600;color:var(--lc-ink)}',
      '.lc-branch-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}',
      '.lc-case .lc-opt{display:flex;align-items:flex-start;gap:9px;width:100%;min-height:42px;padding:10px 12px;border-radius:10px;border:1px solid var(--lc-line);background:var(--lc-soft);color:var(--lc-ink);font:inherit;font-size:.9rem;font-weight:500;text-align:left;cursor:pointer;transition:background .15s,border-color .15s}',
      '.lc-case .lc-opt:hover:not(:disabled){background:var(--lc-soft-2);border-color:var(--lc-accent);color:var(--lc-ink)}',
      '.lc-case .lc-opt[aria-pressed="true"],.lc-case .lc-opt[aria-checked="true"]{background:var(--lc-accent-bg);border-color:var(--lc-accent);color:var(--lc-ink);font-weight:600}',
      '.lc-case .lc-opt.is-correct,.lc-case .lc-opt.is-correct:hover{background:var(--lc-ok-bg);border-color:var(--lc-ok);color:var(--lc-ink)}',
      '.lc-case .lc-opt.is-wrong,.lc-case .lc-opt.is-wrong:hover{background:var(--lc-bad-bg);border-color:var(--lc-bad);color:var(--lc-ink)}',
      '.lc-case .lc-opt:disabled{cursor:default;opacity:1}',
      '.lc-opt-dot{flex:none;width:18px;height:18px;margin-top:2px;border-radius:50%;border:2px solid var(--lc-muted);display:inline-flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700}',
      '.lc-opt[aria-checked="true"] .lc-opt-dot,.lc-opt[aria-pressed="true"] .lc-opt-dot{border-color:var(--lc-accent);background:var(--lc-accent);color:var(--lc-paper)}',
      '.lc-opt.is-correct .lc-opt-dot{border-color:var(--lc-ok);background:var(--lc-ok);color:var(--lc-paper)}',
      '.lc-opt.is-wrong .lc-opt-dot{border-color:var(--lc-bad);background:var(--lc-bad);color:var(--lc-paper)}',
      '.lc-branch-fb{margin-top:10px;padding:11px 13px;border-radius:10px;background:var(--lc-soft);border-left:3px solid var(--lc-accent);font-size:.9rem}',
      '.lc-lab-toolbar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}',
      '.lc-case .lc-lab-btn{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:6px 12px;border-radius:9px;border:1px solid var(--lc-line);background:var(--lc-paper);color:var(--lc-ink);font:inherit;font-size:.85rem;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s}',
      '.lc-case .lc-lab-btn:hover{background:var(--lc-soft-2);border-color:var(--lc-accent);color:var(--lc-accent)}',
      '.lc-case .lc-lab-btn[aria-pressed="true"]{background:var(--lc-accent-bg);border-color:var(--lc-accent);color:var(--lc-accent)}',
      '.lc-lab-cat{font-size:.72rem;font-weight:600;color:var(--lc-muted);text-transform:uppercase;letter-spacing:.04em}',
      '.lc-lab-results{display:flex;flex-direction:column;gap:8px}',
      '.lc-lab-row{padding:10px 12px;border-radius:10px;border:1px solid var(--lc-line);background:var(--lc-soft)}',
      '.lc-lab-row-top{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 12px}',
      '.lc-lab-name{font-weight:700;font-size:.92rem;color:var(--lc-ink)}',
      '.lc-lab-val{font-weight:700;font-size:.92rem;font-variant-numeric:tabular-nums}',
      '.lc-flag{display:inline-block;padding:1px 7px;border-radius:6px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-left:6px}',
      '.lc-flag-high,.lc-flag-low,.lc-flag-abnormal{background:var(--lc-warn-bg);color:var(--lc-warn)}',
      '.lc-flag-critical{background:var(--lc-bad-bg);color:var(--lc-bad)}',
      '.lc-flag-normal{background:var(--lc-ok-bg);color:var(--lc-ok)}',
      '.lc-lab-ref{font-size:.8rem;color:var(--lc-muted);margin-top:2px}',
      '.lc-lab-pearl{font-size:.86rem;color:var(--lc-ink);margin-top:6px;padding-top:6px;border-top:1px dashed var(--lc-line)}',
      '.lc-commit-list{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}',
      '.lc-commit-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px}',
      '.lc-verdict{padding:14px 16px;border-radius:12px;border:1px solid var(--lc-line);margin-top:12px}',
      '.lc-verdict.is-ok{background:var(--lc-ok-bg);border-color:var(--lc-ok)}',
      '.lc-verdict.is-bad{background:var(--lc-bad-bg);border-color:var(--lc-bad)}',
      '.lc-verdict-h{margin:0 0 6px;font-size:1.02rem;font-weight:700}',
      '.lc-mech-block{margin-top:12px;padding-top:12px;border-top:1px solid var(--lc-line)}',
      '.lc-mech-h{margin:0 0 6px;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--lc-muted)}',
      '.lc-mech-p{margin:0 0 8px;font-size:.92rem}',
      '.lc-rationale-list{margin:6px 0 0;padding-left:18px;font-size:.88rem}',
      '.lc-rationale-list li{margin:4px 0}',
      '.lc-pearl-box{margin-top:10px;padding:10px 12px;border-radius:9px;background:var(--lc-paper);border:1px solid var(--lc-line);font-size:.89rem}',
      '.lc-sources{margin-top:10px;font-size:.8rem;color:var(--lc-muted)}',
      '.lc-empty{font-size:.88rem;color:var(--lc-muted);font-style:italic;margin:4px 0}',
      '@media (max-width:640px){.lc-sec{padding:13px 14px}.lc-branch-grid{grid-template-columns:1fr}.lc-vitals{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media (prefers-reduced-motion:reduce){.lc-case *{transition:none!important}}'
    ].join('');

    var style = doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    host.appendChild(style);
  }

  function el(doc, tag, cls, text) {
    var node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function getMapLabel(mapKey) {
    var terms = typeof window !== 'undefined' ? window.ATLAS_TERMS : null;
    if (terms && terms.maps && terms.maps[mapKey]) {
      return terms.maps[mapKey][0] + ' (' + mapKey + ')';
    }
    return mapKey;
  }

  function renderCase(c, root) {
    if (!root) return;
    var doc = root.ownerDocument || document;
    injectStyles(root);

    var state = {
      examRevealed: false,
      branch1Id: null,
      orderedLabs: {},
      branch2Unlocked: false,
      branch2Id: null,
      selectedOptionId: null,
      committed: false,
      liveMsg: ''
    };

    function orderedCount() {
      var n = 0;
      for (var i = 0; i < c.labs.length; i++) {
        if (state.orderedLabs[c.labs[i].id]) n++;
      }
      return n;
    }

    function keyOrderedCount() {
      var n = 0;
      for (var i = 0; i < c.labs.length; i++) {
        if (c.labs[i].key && state.orderedLabs[c.labs[i].id]) n++;
      }
      return n;
    }

    function canUnlockBranch2() {
      return state.branch2Unlocked || keyOrderedCount() >= 1 || orderedCount() >= 2;
    }

    function currentStageLabel() {
      if (state.committed) return 'Completed';
      if (state.branch2Id) return 'Stage 4 of 4 · Commit';
      if (canUnlockBranch2()) return 'Stage 3 of 4 · Synthesize';
      if (state.branch1Id || orderedCount() > 0) return 'Stage 2 of 4 · Workup';
      return 'Stage 1 of 4 · Presentation';
    }

    function computeDifferentialStatus() {
      var ruledOut = {};
      var leading = null;
      var i, opt;
      if (state.branch1Id) {
        for (i = 0; i < c.branch1.options.length; i++) {
          opt = c.branch1.options[i];
          if (opt.id === state.branch1Id) {
            if (opt.ruleOut) {
              for (var r = 0; r < opt.ruleOut.length; r++) ruledOut[opt.ruleOut[r]] = true;
            }
            if (opt.lead) leading = opt.lead;
          }
        }
      }
      if (state.branch2Id) {
        for (i = 0; i < c.branch2.options.length; i++) {
          opt = c.branch2.options[i];
          if (opt.id === state.branch2Id) {
            if (opt.ruleOut) {
              for (var r2 = 0; r2 < opt.ruleOut.length; r2++) ruledOut[opt.ruleOut[r2]] = true;
            }
            if (opt.lead) leading = opt.lead;
          }
        }
      }
      if (state.committed) {
        leading = c.commit.answer;
        for (i = 0; i < c.commit.options.length; i++) {
          if (c.commit.options[i].id !== c.commit.answer) {
            ruledOut[c.commit.options[i].id] = true;
          }
        }
      }
      return { ruledOut: ruledOut, leading: leading };
    }

    function draw() {
      root.innerHTML = '';
      var wrap = el(doc, 'section', 'lc-case');
      wrap.setAttribute('aria-label', c.title + ' interactive case');

      var live = el(doc, 'div', 'lc-sr');
      live.setAttribute('aria-live', 'polite');
      live.textContent = state.liveMsg;
      wrap.appendChild(live);

      // Header
      var head = el(doc, 'header', 'lc-head');
      var headLeft = el(doc, 'div');
      var meta = el(doc, 'div', 'lc-meta');
      meta.appendChild(el(doc, 'span', 'lc-badge', c.group));
      meta.appendChild(el(doc, 'span', 'lc-map-tag', 'Map: ' + getMapLabel(c.map)));
      headLeft.appendChild(meta);
      headLeft.appendChild(el(doc, 'h2', 'lc-title', c.title));
      if (c.subtitle) headLeft.appendChild(el(doc, 'p', 'lc-sub', c.subtitle));
      head.appendChild(headLeft);

      var headRight = el(doc, 'div', 'lc-head-actions');
      headRight.appendChild(el(doc, 'span', 'lc-step-pill', currentStageLabel()));
      var resetBtn = el(doc, 'button', 'lc-btn', 'Reset case');
      resetBtn.type = 'button';
      resetBtn.addEventListener('click', function () {
        state.examRevealed = false;
        state.branch1Id = null;
        state.orderedLabs = {};
        state.branch2Unlocked = false;
        state.branch2Id = null;
        state.selectedOptionId = null;
        state.committed = false;
        state.liveMsg = 'Case reset to Stage 1.';
        draw();
      });
      headRight.appendChild(resetBtn);
      head.appendChild(headRight);
      wrap.appendChild(head);

      // Stage 1: Presentation, Vitals, Exam, Progressive Clue
      var s1 = el(doc, 'section', 'lc-sec');
      var s1h = el(doc, 'div', 'lc-sec-h');
      s1h.appendChild(el(doc, 'h3', 'lc-sec-title', '1 · Presentation & Focused Exam'));
      s1.appendChild(s1h);
      s1.appendChild(el(doc, 'p', 'lc-vignette', c.vignette));

      if (c.vitals && c.vitals.length) {
        var vgrid = el(doc, 'div', 'lc-vitals');
        for (var vi = 0; vi < c.vitals.length; vi++) {
          var vt = c.vitals[vi];
          var vc = el(doc, 'div', 'lc-vital' + (vt[2] ? ' is-abn' : ''));
          vc.appendChild(el(doc, 'span', 'lc-vital-k', vt[0]));
          vc.appendChild(el(doc, 'span', 'lc-vital-v', vt[1]));
          vgrid.appendChild(vc);
        }
        s1.appendChild(vgrid);
      }

      if (c.exam && c.exam.length) {
        var ul = el(doc, 'ul', 'lc-exam-list');
        for (var ei = 0; ei < c.exam.length; ei++) {
          ul.appendChild(el(doc, 'li', '', c.exam[ei]));
        }
        s1.appendChild(ul);
      }

      if (c.progressiveExam) {
        if (!state.examRevealed) {
          var revExamBtn = el(doc, 'button', 'lc-btn', c.progressiveExam.btn || 'Reveal Focused Maneuver / Additional Clue');
          revExamBtn.type = 'button';
          revExamBtn.style.marginTop = '12px';
          revExamBtn.addEventListener('click', function () {
            state.examRevealed = true;
            state.liveMsg = 'Additional clinical finding revealed.';
            draw();
          });
          s1.appendChild(revExamBtn);
        } else {
          var revBox = el(doc, 'div', 'lc-reveal-box');
          var b = el(doc, 'strong', '', (c.progressiveExam.label || 'Focused Finding') + ': ');
          revBox.appendChild(b);
          revBox.appendChild(doc.createTextNode(c.progressiveExam.text));
          s1.appendChild(revBox);
        }
      }

      // Active differential tracker
      var diffState = computeDifferentialStatus();
      var diffBar = el(doc, 'div', 'lc-diff-bar');
      diffBar.appendChild(el(doc, 'span', 'lc-diff-lbl', 'Working Differential:'));
      for (var di = 0; di < c.commit.options.length; di++) {
        var dopt = c.commit.options[di];
        var dcls = 'lc-diff-chip';
        if (diffState.ruledOut[dopt.id]) dcls += ' is-dim';
        else if (diffState.leading === dopt.id) dcls += ' is-lead';
        diffBar.appendChild(el(doc, 'span', dcls, dopt.short || dopt.label));
      }
      s1.appendChild(diffBar);
      wrap.appendChild(s1);

      // Stage 2A: Initial Branching Differential
      var s2 = el(doc, 'section', 'lc-sec');
      var s2h = el(doc, 'div', 'lc-sec-h');
      s2h.appendChild(el(doc, 'h3', 'lc-sec-title', '2 · Initial Branching Differential'));
      s2.appendChild(s2h);
      s2.appendChild(el(doc, 'p', 'lc-prompt', c.branch1.prompt));

      var b1grid = el(doc, 'div', 'lc-branch-grid');
      var selectedB1 = null;
      for (var b1i = 0; b1i < c.branch1.options.length; b1i++) {
        (function (opt) {
          var isSel = state.branch1Id === opt.id;
          if (isSel) selectedB1 = opt;
          var btn = el(doc, 'button', 'lc-opt');
          btn.type = 'button';
          btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
          var dot = el(doc, 'span', 'lc-opt-dot', isSel ? '✓' : '');
          dot.setAttribute('aria-hidden', 'true');
          btn.appendChild(dot);
          btn.appendChild(el(doc, 'span', '', opt.label));
          btn.addEventListener('click', function () {
            state.branch1Id = opt.id;
            state.liveMsg = 'Initial branch selected: ' + opt.label;
            draw();
          });
          b1grid.appendChild(btn);
        })(c.branch1.options[b1i]);
      }
      s2.appendChild(b1grid);
      if (selectedB1) {
        var fb1 = el(doc, 'div', 'lc-branch-fb');
        fb1.appendChild(el(doc, 'strong', '', 'Branch reasoning: '));
        fb1.appendChild(doc.createTextNode(selectedB1.feedback));
        s2.appendChild(fb1);
      }
      wrap.appendChild(s2);

      // Stage 2B: Selectable Labs & Diagnostic Workup
      var s3 = el(doc, 'section', 'lc-sec');
      var s3h = el(doc, 'div', 'lc-sec-h');
      s3h.appendChild(el(doc, 'h3', 'lc-sec-title', '3 · Selectable Labs & Diagnostic Tests (' + orderedCount() + '/' + c.labs.length + ' ordered)'));
      var revealAllBtn = el(doc, 'button', 'lc-btn', 'Reveal all tests');
      revealAllBtn.type = 'button';
      revealAllBtn.disabled = orderedCount() === c.labs.length;
      revealAllBtn.addEventListener('click', function () {
        for (var li = 0; li < c.labs.length; li++) {
          state.orderedLabs[c.labs[li].id] = true;
        }
        state.liveMsg = 'All diagnostic tests revealed.';
        draw();
      });
      s3h.appendChild(revealAllBtn);
      s3.appendChild(s3h);

      var toolbar = el(doc, 'div', 'lc-lab-toolbar');
      toolbar.setAttribute('role', 'group');
      toolbar.setAttribute('aria-label', 'Orderable diagnostic tests');
      for (var li = 0; li < c.labs.length; li++) {
        (function (lab) {
          var isOrd = !!state.orderedLabs[lab.id];
          var lbtn = el(doc, 'button', 'lc-lab-btn');
          lbtn.type = 'button';
          lbtn.setAttribute('aria-pressed', isOrd ? 'true' : 'false');
          lbtn.appendChild(el(doc, 'span', '', (isOrd ? '✓ ' : '+ ') + lab.name));
          if (lab.cat) lbtn.appendChild(el(doc, 'span', 'lc-lab-cat', lab.cat));
          lbtn.addEventListener('click', function () {
            state.orderedLabs[lab.id] = !state.orderedLabs[lab.id];
            state.liveMsg = lab.name + (state.orderedLabs[lab.id] ? ' ordered: ' + lab.result : ' hidden.');
            draw();
          });
          toolbar.appendChild(lbtn);
        })(c.labs[li]);
      }
      s3.appendChild(toolbar);

      var resWrap = el(doc, 'div', 'lc-lab-results');
      var anyOrdered = false;
      for (var ri = 0; ri < c.labs.length; ri++) {
        var rlab = c.labs[ri];
        if (!state.orderedLabs[rlab.id]) continue;
        anyOrdered = true;
        var row = el(doc, 'div', 'lc-lab-row');
        var top = el(doc, 'div', 'lc-lab-row-top');
        top.appendChild(el(doc, 'span', 'lc-lab-name', rlab.name + (rlab.key ? ' ★' : '')));
        var valWrap = el(doc, 'span', 'lc-lab-val', rlab.result);
        if (rlab.flag) {
          var flagText = rlab.flag === 'high' ? 'High' : rlab.flag === 'low' ? 'Low' : rlab.flag === 'critical' ? 'Critical' : rlab.flag === 'abnormal' ? 'Abnormal' : 'Normal';
          valWrap.appendChild(el(doc, 'span', 'lc-flag lc-flag-' + rlab.flag, flagText));
        }
        top.appendChild(valWrap);
        row.appendChild(top);
        if (rlab.ref) row.appendChild(el(doc, 'div', 'lc-lab-ref', 'Ref: ' + rlab.ref));
        if (rlab.pearl) row.appendChild(el(doc, 'div', 'lc-lab-pearl', rlab.pearl));
        resWrap.appendChild(row);
      }
      if (!anyOrdered) {
        resWrap.appendChild(el(doc, 'p', 'lc-empty', 'Select tests above to reveal results and diagnostic pearls.'));
      }
      s3.appendChild(resWrap);
      wrap.appendChild(s3);

      // Stage 3: Second Branching Synthesis (progressive reveal)
      var s4 = el(doc, 'section', 'lc-sec');
      var s4h = el(doc, 'div', 'lc-sec-h');
      s4h.appendChild(el(doc, 'h3', 'lc-sec-title', '4 · Data Synthesis & Branching Next Step'));
      if (!canUnlockBranch2()) {
        var unlockBtn = el(doc, 'button', 'lc-btn', 'Synthesize without more labs');
        unlockBtn.type = 'button';
        unlockBtn.addEventListener('click', function () {
          state.branch2Unlocked = true;
          state.liveMsg = 'Synthesis stage unlocked.';
          draw();
        });
        s4h.appendChild(unlockBtn);
      }
      s4.appendChild(s4h);

      if (!canUnlockBranch2()) {
        s4.appendChild(el(doc, 'p', 'lc-empty', 'Order at least 1 key test (or 2 tests) above to unlock the branching synthesis question, or click "Synthesize without more labs".'));
      } else {
        s4.appendChild(el(doc, 'p', 'lc-prompt', c.branch2.prompt));
        var b2grid = el(doc, 'div', 'lc-branch-grid');
        var selectedB2 = null;
        for (var b2i = 0; b2i < c.branch2.options.length; b2i++) {
          (function (opt) {
            var isSel = state.branch2Id === opt.id;
            if (isSel) selectedB2 = opt;
            var btn = el(doc, 'button', 'lc-opt');
            btn.type = 'button';
            btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
            var dot = el(doc, 'span', 'lc-opt-dot', isSel ? '✓' : '');
            dot.setAttribute('aria-hidden', 'true');
            btn.appendChild(dot);
            btn.appendChild(el(doc, 'span', '', opt.label));
            btn.addEventListener('click', function () {
              state.branch2Id = opt.id;
              state.liveMsg = 'Synthesis branch selected: ' + opt.label;
              draw();
            });
            b2grid.appendChild(btn);
          })(c.branch2.options[b2i]);
        }
        s4.appendChild(b2grid);
        if (selectedB2) {
          var fb2 = el(doc, 'div', 'lc-branch-fb');
          fb2.appendChild(el(doc, 'strong', '', 'Synthesis feedback: '));
          fb2.appendChild(doc.createTextNode(selectedB2.feedback));
          s4.appendChild(fb2);
        }
      }
      wrap.appendChild(s4);

      // Stage 4: Commit Final Answer & Mechanism Feedback
      var s5 = el(doc, 'section', 'lc-sec');
      var s5h = el(doc, 'div', 'lc-sec-h');
      s5h.appendChild(el(doc, 'h3', 'lc-sec-title', '5 · Commit Answer & Mechanism'));
      s5.appendChild(s5h);
      s5.appendChild(el(doc, 'p', 'lc-prompt', c.commit.prompt || 'Commit your final diagnosis:'));

      var clist = el(doc, 'div', 'lc-commit-list');
      clist.setAttribute('role', 'radiogroup');
      clist.setAttribute('aria-label', c.commit.prompt || 'Final diagnosis options');

      for (var oi = 0; oi < c.commit.options.length; oi++) {
        (function (opt, idx) {
          var isSel = state.selectedOptionId === opt.id;
          var ocls = 'lc-opt';
          if (state.committed) {
            if (opt.id === c.commit.answer) ocls += ' is-correct';
            else if (isSel) ocls += ' is-wrong';
          }
          var obtn = el(doc, 'button', ocls);
          obtn.type = 'button';
          obtn.setAttribute('role', 'radio');
          obtn.setAttribute('aria-checked', isSel ? 'true' : 'false');
          obtn.disabled = state.committed;
          var marker = String.fromCharCode(65 + idx);
          if (state.committed && opt.id === c.commit.answer) marker = '✓';
          else if (state.committed && isSel) marker = '✕';
          var dot = el(doc, 'span', 'lc-opt-dot', marker);
          dot.setAttribute('aria-hidden', 'true');
          obtn.appendChild(dot);
          obtn.appendChild(el(doc, 'span', '', opt.label));
          obtn.addEventListener('click', function () {
            if (state.committed) return;
            state.selectedOptionId = opt.id;
            state.liveMsg = 'Selected option: ' + opt.label + '. Press Commit Answer to lock in.';
            draw();
          });
          clist.appendChild(obtn);
        })(c.commit.options[oi], oi);
      }
      s5.appendChild(clist);

      if (!state.committed) {
        var cactions = el(doc, 'div', 'lc-commit-actions');
        var commitBtn = el(doc, 'button', 'lc-btn lc-btn-primary', 'Commit Answer');
        commitBtn.type = 'button';
        commitBtn.disabled = !state.selectedOptionId;
        commitBtn.addEventListener('click', function () {
          if (!state.selectedOptionId) return;
          state.committed = true;
          for (var li = 0; li < c.labs.length; li++) {
            state.orderedLabs[c.labs[li].id] = true;
          }
          var correct = state.selectedOptionId === c.commit.answer;
          root.dispatchEvent(new CustomEvent('lab-answer', {bubbles: true, detail: {ok: correct}}));
          state.liveMsg = correct ? 'Correct answer committed. Mechanism feedback unlocked.' : 'Incorrect answer committed. Review the mechanism feedback below.';
          draw();
        });
        cactions.appendChild(commitBtn);
        s5.appendChild(cactions);
      } else {
        var isRight = state.selectedOptionId === c.commit.answer;
        var verdict = el(doc, 'div', 'lc-verdict ' + (isRight ? 'is-ok' : 'is-bad'));
        var ansLabel = '';
        for (var ai = 0; ai < c.commit.options.length; ai++) {
          if (c.commit.options[ai].id === c.commit.answer) ansLabel = c.commit.options[ai].label;
        }
        verdict.appendChild(el(doc, 'h4', 'lc-verdict-h', (isRight ? 'Correct: ' : 'Incorrect — Correct diagnosis: ') + ansLabel));
        verdict.appendChild(el(doc, 'p', 'lc-mech-p', c.mechanism.summary));

        var mblock = el(doc, 'div', 'lc-mech-block');
        mblock.appendChild(el(doc, 'h5', 'lc-mech-h', 'Pathophysiologic Mechanism'));
        mblock.appendChild(el(doc, 'p', 'lc-mech-p', c.mechanism.pathway));

        mblock.appendChild(el(doc, 'h5', 'lc-mech-h', 'Differential Resolution'));
        var rlist = el(doc, 'ul', 'lc-rationale-list');
        for (var rli = 0; rli < c.commit.options.length; rli++) {
          var ropt = c.commit.options[rli];
          var ritem = el(doc, 'li');
          ritem.appendChild(el(doc, 'strong', '', ropt.label + ': '));
          ritem.appendChild(doc.createTextNode(ropt.rationale));
          rlist.appendChild(ritem);
        }
        mblock.appendChild(rlist);

        if (c.mechanism.pearl) {
          var pbox = el(doc, 'div', 'lc-pearl-box');
          pbox.appendChild(el(doc, 'strong', '', 'High-Yield Pearl: '));
          pbox.appendChild(doc.createTextNode(c.mechanism.pearl));
          mblock.appendChild(pbox);
        }

        var srcs = c.sources || (c.mechanism && c.mechanism.sources);
        if (srcs && srcs.length) {
          var sbox = el(doc, 'div', 'lc-sources');
          sbox.appendChild(el(doc, 'strong', '', 'Sources: '));
          sbox.appendChild(doc.createTextNode(srcs.join(' · ')));
          mblock.appendChild(sbox);
        }

        verdict.appendChild(mblock);
        s5.appendChild(verdict);
      }

      wrap.appendChild(s5);
      root.appendChild(wrap);
    }

    draw();
  }

  var CASES = [
    // ── CLINICAL REASONING (10) ───────────────────────────────────────────
    {
      id: 'case-electrolyte-detective',
      title: 'Electrolyte Detective',
      group: 'Clinical reasoning',
      map: 'acidbase',
      subtitle: '28F · Muscle cramps, normotension & hypokalemic metabolic alkalosis',
      vignette: 'A 28-year-old woman presents with 4 months of intermittent carpopedal spasm, nocturia, salt craving, and progressive muscle weakness. She denies vomiting, diarrhea, laxative use, or prescription diuretics. She takes no medications.',
      vitals: [
        ['BP', '100/62 mmHg', false],
        ['HR', '84 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.8 °C', false]
      ],
      exam: [
        'Mucous membranes moist; no peripheral edema.',
        'Chvostek sign mildly positive; symmetric 4+/5 proximal strength.',
        'Normal cardiopulmonary and abdominal exams.'
      ],
      progressiveExam: {
        btn: 'Reveal Medication & Diet Verification',
        label: 'Focused History',
        text: 'Patient has a normal BMI (22 kg/m²), normal dental enamel (no perimylolysis), and negative urine diuretic screen by liquid chromatography-mass spectrometry.'
      },
      branch1: {
        prompt: 'Which blood-pressure and volume branch best frames this hypokalemic metabolic alkalosis?',
        options: [
          {
            id: 'htn',
            label: 'Hypertensive mineralocorticoid excess (e.g., Conn, Liddle, 11β-HSD2)',
            feedback: 'Mineralocorticoid excess causes volume expansion and hypertension. Her BP is 100/62 mmHg, pointing instead toward renal or GI NaCl/fluid wasting with secondary RAAS activation.',
            ruleOut: ['conn']
          },
          {
            id: 'normo',
            label: 'Normotensive salt-wasting tubulopathy or GI loss with secondary hyperaldosteronism',
            feedback: 'Correct framing: low-normal BP activates RAAS secondarily, driving distal Na⁺ delivery/reabsorption and K⁺/H⁺ wasting. Urine Cl⁻ and urine Ca²⁺ will separate GI vomiting from loop/Bartter vs DCT/Gitelman.',
            lead: 'gitelman'
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'Basic Metabolic Panel', cat: 'Serum', result: 'Na⁺ 137 · K⁺ 2.6 · Cl⁻ 92 · HCO₃⁻ 33 mEq/L', ref: 'K⁺ 3.5–5.0, HCO₃⁻ 22–26', flag: 'low', key: false, pearl: 'Confirms hypokalemic, hypochloremic metabolic alkalosis.' },
        { id: 'mg', name: 'Serum Mg²⁺ & Ca²⁺', cat: 'Serum', result: 'Mg²⁺ 1.2 mg/dL · Ca²⁺ 9.3 mg/dL', ref: 'Mg²⁺ 1.7–2.2', flag: 'low', key: true, pearl: 'Significant hypomagnesemia points strongly toward a DCT (NCC) defect or thiazide effect.' },
        { id: 'ucl', name: 'Spot Urine Chloride', cat: 'Urine', result: '54 mEq/L', ref: '< 20 in GI loss / vomiting', flag: 'high', key: true, pearl: 'Urine Cl⁻ > 20 mEq/L proves renal chloride wasting (saline-resistant pattern) and argues against occult vomiting.' },
        { id: 'uca', name: '24-Hr Urine Calcium / Cr', cat: 'Urine', result: 'Hypocalciuria (Ca:Cr < 0.05 mg/mg)', ref: 'Normal 0.1–0.2', flag: 'low', key: true, pearl: 'Low urinary calcium is the signature discriminator separating Gitelman (DCT) from Bartter (TAL, hypercalciuria).' },
        { id: 'aldo', name: 'Renin & Aldosterone', cat: 'Endo', result: 'PRA ↑ 9.5 ng/mL/h · Aldosterone ↑ 32 ng/dL', ref: 'Both elevated', flag: 'high', key: false, pearl: 'Secondary hyperaldosteronism from chronic volume contraction.' }
      ],
      branch2: {
        prompt: 'Urine Cl⁻ is 54 mEq/L (renal salt wasting), Mg²⁺ is low, and urine Ca²⁺ is markedly low. Which nephron segment is defective?',
        options: [
          {
            id: 'tal',
            label: 'Thick ascending limb (NKCC2 / Bartter)',
            feedback: 'NKCC2 blockade abolishes the lumen-positive paracellular voltage, causing HYPERcalciuria (renal Ca²⁺ wasting), not hypocalciuria.',
            ruleOut: ['bartter']
          },
          {
            id: 'dct',
            label: 'Distal convoluted tubule (NCC / Gitelman)',
            feedback: 'Exact match: losing apical Na⁺-Cl⁻ cotransport lowers intracellular Na⁺, accelerating basolateral Na⁺/Ca²⁺ exchange and reclaiming Ca²⁺ (hypocalciuria) while wasting Mg²⁺ via TRPM6 downregulation.',
            lead: 'gitelman',
            ruleOut: ['bartter', 'vomiting', 'conn']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'gitelman',
        options: [
          { id: 'gitelman', short: 'Gitelman syndrome', label: 'Gitelman syndrome (NCC loss-of-function)', rationale: 'Matches normotension, hypokalemic metabolic alkalosis, hypomagnesemia, urine Cl⁻ > 20 mEq/L, negative diuretic screen, and hallmark hypocalciuria.' },
          { id: 'bartter', short: 'Bartter syndrome', label: 'Bartter syndrome (NKCC2 / TAL defect)', rationale: 'Causes hypercalciuria and nephrocalcinosis because TAL NKCC2 drives the lumen-positive potential for paracellular Ca²⁺ reabsorption.' },
          { id: 'vomiting', short: 'Occult vomiting', label: 'Surreptitious vomiting', rationale: 'Extrarenal Cl⁻ loss triggers avid renal NaCl retention, yielding urine Cl⁻ < 15–20 mEq/L (urine Cl⁻ here is 54 mEq/L).' },
          { id: 'conn', short: 'Conn syndrome', label: 'Primary hyperaldosteronism (Conn syndrome)', rationale: 'Presents with hypertension and suppressed plasma renin activity, whereas this patient is normotensive with high renin.' }
        ]
      },
      mechanism: {
        summary: 'Gitelman syndrome is an autosomal recessive loss-of-function mutation in SLC12A3 encoding the thiazide-sensitive Na⁺-Cl⁻ cotransporter (NCC) in the distal convoluted tubule.',
        pathway: 'Impaired DCT NaCl reabsorption causes mild volume contraction, secondary RAAS activation, and increased Na⁺ delivery to cortical collecting duct principal cells—driving K⁺ and H⁺ secretion (hypokalemic metabolic alkalosis, high urine Cl⁻). Reduced intracellular [Na⁺] in DCT cells steepens the basolateral Na⁺ gradient, enhancing Na⁺/Ca²⁺ exchange and apical TRPV5 Ca²⁺ uptake (hypocalciuria), while TRPM6 downregulation produces renal Mg²⁺ wasting.',
        pearl: 'Thiazides and Gitelman conserve Ca²⁺ (hypocalciuria); Loops and Bartter lose Ca²⁺ (hypercalciuria).',
        sources: ['First Aid (Step 1) — Renal', 'Costanzo Physiology ch 6', 'Katzung Basic & Clinical Pharmacology ch 15']
      }
    },

    {
      id: 'case-hyponatremia',
      title: 'Hyponatremia',
      group: 'Clinical reasoning',
      map: 'watersim',
      subtitle: '64M · Confusion, Na⁺ 118 mEq/L & concentrated urine',
      vignette: 'A 64-year-old man with a 45-pack-year smoking history is brought in by his daughter for 5 days of worsening lethargy, mild nausea, and unsteady gait. He takes only atorvastatin and denies vomiting, diarrhea, or diuretic use.',
      vitals: [
        ['BP', '126/78 mmHg (no orthostasis)', false],
        ['HR', '76 bpm', false],
        ['RR', '16/min', false],
        ['SpO2', '96% RA', false]
      ],
      exam: [
        'Lethargic but oriented to person and place; no focal motor deficits.',
        'Mucous membranes moist, normal skin turgor, flat JVP at 6 cm H₂O.',
        'No peripheral edema or ascites; mild expiratory wheeze in right hilar field.'
      ],
      progressiveExam: {
        btn: 'Reveal Volume & Neurological Check',
        label: 'Focused Assessment',
        text: 'Clinically euvolemic (normal orthostatics, normal JVP, no edema). No asterixis, no myoclonus, no seizures.'
      },
      branch1: {
        prompt: 'What is your first diagnostic step when encountering serum Na⁺ of 118 mEq/L?',
        options: [
          {
            id: 'hypertonic',
            label: 'Assume hypertonic translocation or pseudohyponatremia without checking osmolality',
            feedback: 'Checking serum osmolality first is mandatory to exclude hypertonic hyponatremia (hyperglycemia/mannitol) and isotonic pseudohyponatremia (severe hyperlipidemia/paraproteinemia).',
            ruleOut: ['pseudo']
          },
          {
            id: 'posm',
            label: 'Verify true hypotonicity with serum osmolality, then pair with urine osmolality & urine Na⁺',
            feedback: 'Correct: once true hypotonic hyponatremia is confirmed, urine osmolality (> 100 vs < 100 mOsm/kg) separates ADH-mediated free water retention from primary polydipsia/tea-and-toast.',
            lead: 'siadh'
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'Serum BMP & Glucose', cat: 'Serum', result: 'Na⁺ 118 · K⁺ 4.1 · Cl⁻ 86 · HCO₃⁻ 24 · Glucose 96 mg/dL · BUN 7', ref: 'Na⁺ 135–145', flag: 'critical', key: true, pearl: 'Low BUN and low uric acid (< 4 mg/dL) reflect mild volume expansion from water retention.' },
        { id: 'posm', name: 'Serum Osmolality', cat: 'Serum', result: '246 mOsm/kg', ref: '275–295 mOsm/kg', flag: 'low', key: true, pearl: 'Confirms true hypotonic hyponatremia (rules out hyperglycemia & pseudohyponatremia).' },
        { id: 'uosm', name: 'Urine Osmolality', cat: 'Urine', result: '540 mOsm/kg', ref: 'Should be < 100 in hyponatremia', flag: 'high', key: true, pearl: 'Inappropriately concentrated urine (> 100 mOsm/kg) proves persistent ADH activity despite hypotonicity.' },
        { id: 'una', name: 'Urine Sodium', cat: 'Urine', result: '68 mEq/L', ref: '< 20 in hypovolemia', flag: 'high', key: true, pearl: 'High urine Na⁺ (> 30–40 mEq/L) in a euvolemic patient reflects natriuretic peptide response and suppressed aldosterone.' },
        { id: 'endo', name: 'TSH & Morning Cortisol', cat: 'Endo', result: 'TSH 1.9 mIU/L · AM Cortisol 18 µg/dL', ref: 'Normal', flag: 'normal', key: true, pearl: 'Normal thyroid and adrenal axes are required before diagnosing SIADH.' },
        { id: 'cxr', name: 'Chest Radiograph / CT', cat: 'Imaging', result: 'Right central perihilar mass (3.8 cm) with mediastinal adenopathy', ref: 'Normal clear lungs', flag: 'abnormal', key: false, pearl: 'Classic ectopic ADH source: small cell lung carcinoma.' }
      ],
      branch2: {
        prompt: 'Hypotonic euvolemic hyponatremia with Uosm 540, UNa 68, normal TSH/cortisol, and a hilar mass. What governs safe Na⁺ correction?',
        options: [
          {
            id: 'fast',
            label: 'Rapidly normalize Na⁺ to 135 mEq/L over 12 hours using 3% NaCl',
            feedback: 'Dangerous! In chronic (>48h) hyponatremia, brain cells have exported organic osmolytes; rapid Na⁺ rise shrinks astrocytes/oligodendrocytes and triggers osmotic demyelination syndrome (ODS).',
            ruleOut: ['hypov', 'polydipsia']
          },
          {
            id: 'slow',
            label: 'Restrict correction to ≤ 6–8 mEq/L per 24 hours (fluid restriction ± cautious hypertonic bolus only if severe neuro symptoms)',
            feedback: 'Correct: limiting Na⁺ rise to ≤ 8 mEq/L in 24 h prevents central pontine myelinolysis / osmotic demyelination syndrome.',
            lead: 'siadh',
            ruleOut: ['pseudo', 'hypov', 'polydipsia']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'siadh',
        options: [
          { id: 'siadh', short: 'SIADH (SCLC)', label: 'SIADH secondary to small cell lung carcinoma', rationale: 'True hypotonic euvolemic hyponatremia with Uosm > 100 mOsm/kg, UNa > 40 mEq/L, normal TSH/cortisol, low BUN, and a central lung mass.' },
          { id: 'polydipsia', short: 'Primary polydipsia', label: 'Primary polydipsia', rationale: 'Suppresses endogenous ADH, producing maximally dilute urine (Uosm < 100 mOsm/kg), not 540 mOsm/kg.' },
          { id: 'hypov', short: 'Hypovolemic hypoNa', label: 'Hypovolemic hyponatremia from GI loss', rationale: 'Volume depletion triggers avid RAAS Na⁺ retention (UNa < 20 mEq/L) and orthostasis/dry mucosa.' },
          { id: 'pseudo', short: 'Pseudohyponatremia', label: 'Isotonic pseudohyponatremia', rationale: 'Measured serum osmolality is normal (275–295 mOsm/kg), whereas here Posm is 246 mOsm/kg.' }
        ]
      },
      mechanism: {
        summary: 'Ectopic vasopressin (ADH) secretion from small cell lung carcinoma locks collecting-duct water reabsorption on even when plasma is hypotonic.',
        pathway: 'Excess ADH binds basolateral V2 receptors (Gs → cAMP → PKA) on principal cells, inserting aquaporin-2 channels into the apical membrane. Free water retention expands ECF slightly, activating ANP/BNP and suppressing aldosterone—producing natriuresis (UNa > 40) while preserving clinical euvolemia. Rapid overcorrection outpaces astrocyte osmolyte re-accumulation, causing osmotic demyelination (locked-in syndrome).',
        pearl: 'To diagnose SIADH: hypotonicity + euvolemia + Uosm > 100 + UNa > 30–40 + normal TSH and cortisol.',
        sources: ['First Aid (Step 1) — Renal & Endocrine', 'Costanzo Physiology ch 6', 'Katzung Pharmacology ch 15']
      }
    },

    {
      id: 'case-bleeding-mixing',
      title: 'Bleeding Disorders & Mixing Study',
      group: 'Clinical reasoning',
      map: 'coagflow',
      subtitle: '68M · Spontaneous deep hematomas & isolated prolonged aPTT',
      vignette: 'A 68-year-old man with no personal or family history of bleeding presents with spontaneous painful swelling of his right calf and large ecchymoses across his trunk over 1 week. He takes no anticoagulants.',
      vitals: [
        ['BP', '118/74 mmHg', false],
        ['HR', '92 bpm', false],
        ['RR', '16/min', false],
        ['T', '36.9 °C', false]
      ],
      exam: [
        'Large tense ecchymoses over torso and right posterior calf hematoma.',
        'No petechiae, no mucosal telangiectasias, no splenomegaly.'
      ],
      progressiveExam: {
        btn: 'Reveal Prior Surgical & Medication Check',
        label: 'Focused History',
        text: 'Underwent uncomplicated cholecystectomy 5 years ago without excessive bleeding. Negative heparin/DOAC exposure.'
      },
      branch1: {
        prompt: 'Large deep-tissue hematomas without petechiae suggest which hemostatic defect?',
        options: [
          {
            id: 'platelet',
            label: 'Primary hemostasis (platelet number/function or vWF)',
            feedback: 'Primary hemostasis defects typically cause mucocutaneous bleeding (petechiae, epistaxis, menorrhagia). Deep soft-tissue/muscle hematomas indicate a secondary coagulation cascade defect.',
            ruleOut: ['vwd']
          },
          {
            id: 'coag',
            label: 'Secondary hemostasis (coagulation factor deficiency or acquired inhibitor)',
            feedback: 'Correct: deep muscle/soft-tissue bleeds localize to coagulation factors. An adult with no prior bleeding history raises strong suspicion for an acquired factor inhibitor.',
            lead: 'acq_f8'
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Platelets', cat: 'Heme', result: 'Hb 9.6 g/dL · WBC 7.4k · Platelets 248,000/µL', ref: 'Plt 150–400k', flag: 'normal', key: false, pearl: 'Normal platelet count excludes thrombocytopenia.' },
        { id: 'coags', name: 'PT/INR & aPTT', cat: 'Coag', result: 'PT 11.4 s (INR 1.0) · aPTT 82 s', ref: 'aPTT 25–35 s', flag: 'critical', key: true, pearl: 'Isolated prolonged aPTT localizes the defect to the intrinsic pathway (Factors XII, XI, IX, VIII) or lupus anticoagulant.' },
        { id: 'mix0', name: '1:1 Mixing Study (Immediate)', cat: 'Coag', result: 'aPTT drops from 82 s → 39 s (near normal)', ref: 'Normal < 35 s', flag: 'abnormal', key: true, pearl: 'Careful! Factor VIII autoantibodies are often time- and temperature-dependent and may nearly correct immediately at 0 min.' },
        { id: 'mix2', name: '1:1 Mixing Study (2-hr at 37°C)', cat: 'Coag', result: 'aPTT re-prolongs from 39 s → 76 s', ref: 'Remains corrected in deficiency', flag: 'critical', key: true, pearl: 'Re-prolongation after 2-hour incubation at 37°C is classic for a time- and temperature-dependent Factor VIII inhibitor!' },
        { id: 'f8', name: 'Factor VIII Activity & Bethesda Assay', cat: 'Coag', result: 'FVIII activity 1% · Bethesda titer 48 BU (high)', ref: 'FVIII 50–150%', flag: 'critical', key: true, pearl: 'Confirms neutralizing IgG autoantibody against Factor VIII (acquired hemophilia A).' }
      ],
      branch2: {
        prompt: 'Why did the 1:1 mix initially shorten to 39 s, then prolong back to 76 s after 2 hours at 37°C?',
        options: [
          {
            id: 'deficiency',
            label: 'Simple inherited Factor VIII deficiency (Hemophilia A)',
            feedback: 'In factor deficiency, 50% normal plasma supplies enough factor to stay corrected both immediately and after 2-hour incubation.',
            ruleOut: ['hema', 'f12']
          },
          {
            id: 'inhibitor',
            label: 'Time- and temperature-dependent IgG inhibitor (Acquired Hemophilia A)',
            feedback: 'Correct: anti-FVIII IgG binds and inactivates donor Factor VIII slowly at 37°C, causing the incubated aPTT to re-prolong.',
            lead: 'acq_f8',
            ruleOut: ['hema', 'f12', 'vwd', 'lupus']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'acq_f8',
        options: [
          { id: 'acq_f8', short: 'Acquired FVIII inhibitor', label: 'Acquired Hemophilia A (Factor VIII autoantibody)', rationale: 'Late-onset severe deep-tissue bleeding, isolated prolonged aPTT, immediate partial correction, and 2-hour 37°C incubation re-prolongation with 1% FVIII.' },
          { id: 'hema', short: 'Congenital Hemophilia A', label: 'Congenital Hemophilia A', rationale: 'Presents in childhood (hemarthroses), and a 1:1 mixing study stays corrected on 2-hour incubation.' },
          { id: 'lupus', short: 'Lupus anticoagulant', label: 'Antiphospholipid syndrome (Lupus anticoagulant)', rationale: 'Fails to correct immediately (and causes thrombosis, not spontaneous bleeding).' },
          { id: 'f12', short: 'Factor XII deficiency', label: 'Factor XII (Hageman factor) deficiency', rationale: 'Prolongs aPTT markedly in vitro and corrects on mixing, but causes NO clinical bleeding.' },
          { id: 'vwd', short: 'von Willebrand disease', label: 'von Willebrand disease', rationale: 'Causes mucocutaneous bleeding, prolonged bleeding time/PFA-100, and corrects on 1:1 mixing.' }
        ]
      },
      mechanism: {
        summary: 'Acquired hemophilia A results from polyclonal IgG autoantibodies directed against endogenous Factor VIII (often idiopathic in older adults, or associated with autoimmune disease, malignancy, or postpartum state).',
        pathway: 'Factor VIIIa is the essential cofactor for Factor IXa to activate Factor X on phospholipid surfaces in the intrinsic tenase complex. Autoantibodies neutralize FVIII slowly in vitro—so an immediate 1:1 mix with normal plasma can appear to correct, whereas incubating at 37°C for 1–2 hours reveals progressive FVIII inactivation and re-prolongation of aPTT. Treat acute bleeding with bypassing agents (rFVIIa or aPCC) and eradicate the inhibitor with immunosuppression.',
        pearl: 'Always check a 2-hour incubated 1:1 mix at 37°C when an immediate mix corrects in an older adult with new severe bleeding.',
        sources: ['First Aid (Step 1) — Heme/Onc', 'Robbins Pathologic Basis ch 14', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-peripheral-smear',
      title: 'Peripheral Smear Interpretation',
      group: 'Clinical reasoning',
      map: 'anemsim',
      subtitle: '52F · Macrocytosis, hypersegmented neutrophils & paresthesias',
      vignette: 'A 52-year-old woman with vitiligo presents with 6 months of progressive fatigue, burning tongue soreness, numbness in both feet, and difficulty walking in the dark.',
      vitals: [
        ['BP', '116/70 mmHg', false],
        ['HR', '94 bpm', false],
        ['RR', '16/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Pale conjunctivae with mild scleral icterus; smooth, beefy-red tongue (atrophic glossitis).',
        'Loss of vibration and proprioception at toes and ankles; positive Romberg sign; symmetric ankle hyporeflexia with upgoing toes.'
      ],
      progressiveExam: {
        btn: 'Reveal Dietary & GI History',
        label: 'Focused History',
        text: 'Eats a standard omnivorous diet; no alcohol use; no prior gastric surgery. Mother had Hashimoto thyroiditis.'
      },
      branch1: {
        prompt: 'Combined dorsal-column + corticospinal tract signs with glossitis point toward which category?',
        options: [
          {
            id: 'folate',
            label: 'Pure folate (B9) deficiency',
            feedback: 'Folate deficiency causes megaloblastic anemia identical on smear, but it does NOT cause demyelination or subacute combined degeneration.',
            ruleOut: ['folate']
          },
          {
            id: 'b12',
            label: 'Megaloblastic process with neurologic involvement (Vitamin B12 deficiency)',
            feedback: 'Correct: Vitamin B12 is required for methylmalonyl-CoA mutase in addition to methionine synthase; its absence causes both megaloblastic hematopoiesis and dorsal column + lateral CST demyelination.',
            lead: 'pernicious'
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Reticulocytes', cat: 'Heme', result: 'Hb 7.6 g/dL · MCV 118 fL · WBC 3.1k · Plt 112k · Retic 0.7%', ref: 'MCV 80–100 fL', flag: 'critical', key: true, pearl: 'Pancytopenia with marked macrocytosis and inappropriately low reticulocytes indicates ineffective erythropoiesis.' },
        { id: 'smear', name: 'Peripheral Blood Smear', cat: 'Smear', result: 'Macro-ovalocytes · Hypersegmented neutrophils (6–8 lobes)', ref: 'Normal neutrophils 3–5 lobes', flag: 'abnormal', key: true, pearl: 'Even a single neutrophil with ≥ 6 lobes (or >5% with 5 lobes) + macro-ovalocytes is diagnostic of megaloblastic maturation.' },
        { id: 'hemol', name: 'LDH & Indirect Bilirubin', cat: 'Chem', result: 'LDH 980 U/L · Indirect Bilirubin 2.4 mg/dL', ref: 'LDH 120–240 U/L', flag: 'high', key: false, pearl: 'Fragile megaloblastic precursors die inside the marrow ("intramedullary hemolysis"), mimicking hemolytic anemia with a LOW retic count!' },
        { id: 'mma', name: 'Serum B12, MMA & Homocysteine', cat: 'Metab', result: 'B12 95 pg/mL [L] · MMA 1.8 µmol/L [H] · Homocysteine 34 µmol/L [H]', ref: 'B12 > 300, MMA < 0.4', flag: 'high', key: true, pearl: 'Elevated methylmalonic acid (MMA) separates B12 deficiency from folate deficiency (normal MMA, high homocysteine).' },
        { id: 'ifab', name: 'Anti-Intrinsic Factor Antibodies', cat: 'Immune', result: 'Positive', ref: 'Negative', flag: 'abnormal', key: true, pearl: 'Confirms pernicious anemia (autoimmune destruction of gastric parietal cells).' }
      ],
      branch2: {
        prompt: 'The smear shows macro-ovalocytes and hypersegmented neutrophils, with LDH 980 U/L and Retic 0.7%. Why is LDH high despite low reticulocytes?',
        options: [
          {
            id: 'periph',
            label: 'Peripheral intravascular hemolysis',
            feedback: 'Peripheral hemolysis stimulates a brisk bone marrow response with high reticulocytes (> 2–3%).',
            ruleOut: ['mds', 'etoh']
          },
          {
            id: 'intra',
            label: 'Ineffective erythropoiesis (intramedullary apoptosis of fragile megaloblasts)',
            feedback: 'Correct: arrested nuclear DNA synthesis causes marrow precursors to lyse before exiting, releasing LDH and unconjugated bilirubin while peripheral reticulocytes remain low.',
            lead: 'pernicious',
            ruleOut: ['folate', 'mds', 'etoh']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'pernicious',
        options: [
          { id: 'pernicious', short: 'Pernicious anemia (B12)', label: 'Vitamin B12 deficiency due to pernicious anemia', rationale: 'Macro-ovalocytes + hypersegmented neutrophils + subacute combined degeneration + high MMA & homocysteine + positive anti-IF antibody.' },
          { id: 'folate', short: 'Folate deficiency', label: 'Dietary folate (B9) deficiency', rationale: 'Identical peripheral smear and high homocysteine, but normal MMA and NO neurologic deficits.' },
          { id: 'mds', short: 'Myelodysplastic syndrome', label: 'Myelodysplastic syndrome (MDS)', rationale: 'Causes macrocytic cytopenias with Pelger-Huët (hyposegmented) neutrophils and ringed sideroblasts, not hypersegmented neutrophils + high MMA.' },
          { id: 'etoh', short: 'Alcohol/liver macrocytosis', label: 'Non-megaloblastic macrocytosis (alcohol/liver disease)', rationale: 'Produces round macrocytes and target cells with normal neutrophil segmentation and MCV usually < 110 fL.' }
        ]
      },
      mechanism: {
        summary: 'Autoantibodies against gastric parietal cells and intrinsic factor block ileal cobalamin absorption, arresting both thymidylate (DNA) synthesis and odd-chain fatty acid metabolism.',
        pathway: 'Without B12, methionine synthase cannot convert homocysteine to methionine or recycle N⁵-methyl-THF back to THF ("methyl-folate trap"), starving dTMP synthesis—cytoplasm matures while the nucleus lags (macro-ovalocytes, hypersegmented neutrophils, intramedullary lysis). Independently, B12 deficiency blocks methylmalonyl-CoA mutase, accumulating methylmalonic acid and propionyl-CoA, which incorporate into abnormal branched fatty acids that destabilize myelin (dorsal columns + lateral CST).',
        pearl: 'Giving folate alone to a B12-deficient patient fixes the smear/anemia but allows neurologic demyelination to progress silently!',
        sources: ['First Aid (Step 1) — Heme & Biochem', 'Robbins Pathologic Basis ch 14', 'Marks Basic Medical Biochemistry ch 38']
      }
    },

    {
      id: 'case-hemolytic-anemia',
      title: 'Hemolytic Anemia',
      group: 'Clinical reasoning',
      map: 'rbc',
      subtitle: '34F · Acute jaundice, dark urine, spherocytes & positive DAT',
      vignette: 'A 34-year-old woman with systemic lupus erythematosus presents with 3 days of rapidly worsening dyspnea on exertion, dizziness, and tea-colored urine.',
      vitals: [
        ['BP', '104/66 mmHg', false],
        ['HR', '114 bpm', true],
        ['RR', '20/min', false],
        ['T', '37.4 °C', false]
      ],
      exam: [
        'Marked conjunctival pallor and scleral icterus.',
        'Spleen tip palpable 3 cm below the left costal margin.',
        'No petechiae, purpura, or focal neurologic deficits.'
      ],
      progressiveExam: {
        btn: 'Reveal Exposure & Temperature History',
        label: 'Focused History',
        text: 'No recent fava beans, dapsone, or TMP-SMX exposure. Symptoms do not worsen in cold environments (no acrocyanosis).'
      },
      branch1: {
        prompt: 'Anemia + icterus + splenomegaly points toward hemolysis. Which initial lab triad confirms active RBC destruction?',
        options: [
          {
            id: 'hemolysis',
            label: 'Elevated reticulocyte index + elevated LDH/indirect bilirubin + low haptoglobin',
            feedback: 'Correct: accelerated RBC turnover raises LDH, unconjugated bilirubin, and marrow reticulocytes while depleting serum haptoglobin. Smear + DAT then identify the exact mechanism.',
            lead: 'waiha'
          },
          {
            id: 'marrow',
            label: 'Low ferritin + high TIBC + low reticulocyte count',
            feedback: 'That pattern indicates underproduction (iron deficiency), which does not cause acute icterus or splenomegaly.',
            ruleOut: ['g6pd']
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Reticulocyte Count', cat: 'Heme', result: 'Hb 6.9 g/dL · MCV 103 fL · Retic 12.4% · Plt 215k', ref: 'Retic 0.5–2.0%', flag: 'critical', key: true, pearl: 'Mild macrocytosis here is from huge numbers of large polychromatophilic reticulocytes, not B12 deficiency.' },
        { id: 'hemol', name: 'LDH, Haptoglobin & Bilirubin', cat: 'Chem', result: 'LDH 740 U/L · Haptoglobin < 8 mg/dL · Total/Direct Bili 4.2 / 0.4', ref: 'Haptoglobin 30–200', flag: 'abnormal', key: true, pearl: 'Classic hemolytic signature: ↑ LDH, ↑ indirect bilirubin, undetectable haptoglobin.' },
        { id: 'smear', name: 'Peripheral Blood Smear', cat: 'Smear', result: 'Numerous microspherocytes · Polychromasia · No schistocytes', ref: 'Normal biconcave discs', flag: 'abnormal', key: true, pearl: 'Spherocytes reflect partial membrane biting by splenic macrophages (AIHA or Hereditary Spherocytosis). Absence of schistocytes rules out TTP/HUS/DIC.' },
        { id: 'dat', name: 'Direct Antiglobulin Test (Coombs)', cat: 'Immune', result: 'Positive for anti-IgG · Negative for C3d', ref: 'Negative', flag: 'critical', key: true, pearl: 'IgG-positive DAT at 37°C is diagnostic of warm autoimmune hemolytic anemia and separates it from hereditary spherocytosis (DAT−).' },
        { id: 'cold', name: 'Cold Agglutinin Titer & G6PD', cat: 'Spec', result: 'Cold agglutinin < 1:16 (normal) · G6PD normal', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes IgM cold agglutinin disease and G6PD deficiency.' }
      ],
      branch2: {
        prompt: 'Smear shows spherocytes (no schistocytes), and DAT is strongly positive for IgG only. What is the dominant site of RBC destruction?',
        options: [
          {
            id: 'extra',
            label: 'Extravascular hemolysis in splenic red pulp (FcγR macrophages)',
            feedback: 'Correct: splenic macrophages bind the Fc tail of IgG-coated RBCs, nibbling off membrane patches (creating spherocytes) until rigid spherocytes trap and lyse in the spleen.',
            lead: 'waiha',
            ruleOut: ['hs', 'ttp', 'cold', 'g6pd']
          },
          {
            id: 'intra',
            label: 'Intravascular complement-mediated MAC lysis or fibrin shearing',
            feedback: 'IgM cold agglutinins fix complement (C3d+ DAT) and microangiopathy creates schistocytes with low platelets—neither fits IgG+ DAT with normal platelets.',
            ruleOut: ['ttp', 'cold']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'waiha',
        options: [
          { id: 'waiha', short: 'Warm AIHA', label: 'Warm autoimmune hemolytic anemia (IgG-mediated)', rationale: 'SLE association, spherocytes, brisk reticulocytosis, ↑ LDH/indirect bili, undetectable haptoglobin, and IgG+ / C3d− DAT.' },
          { id: 'hs', short: 'Hereditary spherocytosis', label: 'Hereditary spherocytosis', rationale: 'Also shows spherocytes and splenomegaly, but DAT is NEGATIVE and MCHC is typically elevated from lifelong spectrin/ankyrin loss.' },
          { id: 'cold', short: 'Cold agglutinin disease', label: 'Cold agglutinin disease (IgM)', rationale: 'IgM fixes complement at cold temperatures, causing C3d+ / IgG− DAT, RBC agglutination on smear, and acrocyanosis.' },
          { id: 'ttp', short: 'TTP / MAHA', label: 'Thrombotic thrombocytopenic purpura (TTP)', rationale: 'Shows schistocytes and severe thrombocytopenia, whereas platelets here are 215k and DAT is positive.' },
          { id: 'g6pd', short: 'G6PD deficiency', label: 'G6PD deficiency', rationale: 'DAT-negative oxidative intravascular hemolysis showing bite cells and Heinz bodies, not IgG+ DAT spherocytes.' }
        ]
      },
      mechanism: {
        summary: 'Warm AIHA is a Type II hypersensitivity reaction driven by IgG autoantibodies (classic associations: SLE, CLL, α-methyldopa) that bind RBC surface antigens maximally at 37°C.',
        pathway: 'IgG-opsonized erythrocytes pass through splenic cords where macrophages carrying Fcγ receptors phagocytose fragments of the RBC membrane. Losing surface area relative to volume turns biconcave discs into rigid, fragile spherocytes that cannot deform through 3-µm splenic slits and are cleared extravascularly. First-line therapy is systemic glucocorticoids (to blunt macrophage FcR clearance and antibody production) ± rituximab or splenectomy.',
        pearl: 'Spherocytes + DAT(+) = Warm AIHA; Spherocytes + DAT(−) + ↑ MCHC = Hereditary Spherocytosis.',
        sources: ['First Aid (Step 1) — Heme/Onc', 'Robbins Pathologic Basis ch 14', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-adrenal-testing',
      title: 'Adrenal Testing & Localization',
      group: 'Clinical reasoning',
      map: 'axisflow',
      subtitle: '39F · Central obesity, purple striae & sequential dexamethasone testing',
      vignette: 'A 39-year-old woman presents with 14 months of 16-kg truncal weight gain, facial rounding, easy bruising, wide violaceous abdominal striae, and difficulty rising from a low chair.',
      vitals: [
        ['BP', '158/94 mmHg', true],
        ['HR', '80 bpm', false],
        ['RR', '14/min', false],
        ['BMI', '33.4 kg/m²', false]
      ],
      exam: [
        'Plethoric moon facies, supraclavicular fat pads, dorsocervical fat pad.',
        'Wide (>1 cm) purple striae on abdomen; thin skin with ecchymoses; 4/5 proximal hip flexor strength.'
      ],
      progressiveExam: {
        btn: 'Reveal Medication & Skin Check',
        label: 'Focused Assessment',
        text: 'Denies oral, inhaled, topical, or intra-articular glucocorticoid use. No diffuse hyperpigmentation of palmar creases.'
      },
      branch1: {
        prompt: 'What is the proper first step in evaluating suspected endogenous Cushing syndrome?',
        options: [
          {
            id: 'screen',
            label: 'Confirm true hypercortisolism first (overnight 1 mg dexamethasone, 24h UFC, or late-night salivary cortisol)',
            feedback: 'Correct: do not jump straight to ACTH or MRI before proving autonomous hypercortisolism with at least two screening tests (pseudo-Cushing from obesity, depression, or alcohol needs to be excluded).',
            lead: 'cushing_dz'
          },
          {
            id: 'mri_first',
            label: 'Order immediate pituitary MRI and adrenal CT before biochemical confirmation',
            feedback: 'Pitfall! Incidentalomas exist in ~10% of pituitary MRIs and ~5% of adrenal CTs—biochemistry precedes imaging.',
            ruleOut: ['exog']
          }
        ]
      },
      labs: [
        { id: 'ufc', name: '24-Hr Urine Free Cortisol & Salivary Cortisol', cat: 'Screen', result: '24h UFC 240 µg/24h (3× ULN) · Midnight salivary cortisol elevated', ref: 'UFC < 50 µg/24h', flag: 'high', key: true, pearl: 'Two abnormal screening tests establish true endogenous hypercortisolism.' },
        { id: 'lddst', name: 'Low-Dose (1 mg) Overnight Dexamethasone', cat: 'Screen', result: '8 AM serum cortisol 16.4 µg/dL (not suppressed)', ref: 'Normal suppresses < 1.8 µg/dL', flag: 'high', key: true, pearl: 'Failure to suppress confirms autonomous cortisol excess.' },
        { id: 'acth', name: 'Plasma ACTH', cat: 'Localize', result: '96 pg/mL (markedly elevated)', ref: '10–60 pg/mL (< 5 = ACTH-independent)', flag: 'high', key: true, pearl: 'Elevated ACTH rules out a primary adrenal adenoma/carcinoma (which suppresses ACTH via negative feedback).' },
        { id: 'hddst', name: 'High-Dose (8 mg) Dexamethasone Test', cat: 'Localize', result: 'AM cortisol drops from 24 → 6 µg/dL (> 75% suppression)', ref: '> 50% suppression = pituitary', flag: 'normal', key: true, pearl: 'Pituitary corticotroph adenomas retain partial glucocorticoid-receptor feedback and suppress at high dexamethasone doses; ectopic ACTH tumors do not.' },
        { id: 'mri', name: 'Pituitary MRI with Gadolinium', cat: 'Imaging', result: '6-mm hypoenhancing pituitary microadenoma', ref: 'Normal pituitary', flag: 'abnormal', key: false, pearl: 'Matches biochemical localization (Cushing disease); if equivocal, inferior petrosal sinus sampling (IPSS) with CRH is used.' }
      ],
      branch2: {
        prompt: 'ACTH is 96 pg/mL (ACTH-dependent), and 8 mg dexamethasone suppresses cortisol by > 50%. Where is the lesion?',
        options: [
          {
            id: 'pit',
            label: 'Pituitary corticotroph adenoma (Cushing disease)',
            feedback: 'Correct: ACTH is elevated, and the partial responsiveness to high-dose dexamethasone confirms a pituitary corticotroph source rather than ectopic SCLC.',
            lead: 'cushing_dz',
            ruleOut: ['adrenal', 'ectopic', 'exog']
          },
          {
            id: 'ectopic',
            label: 'Ectopic ACTH syndrome (e.g., small cell lung cancer)',
            feedback: 'Ectopic ACTH tumors are autonomous—high-dose (8 mg) dexamethasone fails to suppress cortisol (< 50% drop), and patients often present with severe hypokalemia and hyperpigmentation.',
            ruleOut: ['adrenal', 'exog']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'cushing_dz',
        options: [
          { id: 'cushing_dz', short: 'Cushing disease (pituitary)', label: 'Cushing disease (ACTH-secreting pituitary microadenoma)', rationale: 'Elevated UFC/salivary cortisol + failed 1 mg dex + elevated ACTH + > 50% suppression on 8 mg dex + 6-mm pituitary microadenoma.' },
          { id: 'adrenal', short: 'Adrenal adenoma', label: 'Primary adrenal cortisol-producing adenoma', rationale: 'Produces ACTH-independent hypercortisolism with suppressed plasma ACTH (< 5 pg/mL) and contralateral adrenal atrophy.' },
          { id: 'ectopic', short: 'Ectopic ACTH (SCLC)', label: 'Ectopic ACTH secretion (small cell lung carcinoma)', rationale: 'Elevated ACTH that does NOT suppress on high-dose (8 mg) dexamethasone.' },
          { id: 'exog', short: 'Exogenous steroids', label: 'Exogenous glucocorticoid administration', rationale: 'Suppresses BOTH endogenous ACTH and endogenous cortisol (except when cross-reacting on assay), with negative steroid exposure history.' }
        ]
      },
      mechanism: {
        summary: 'A benign pituitary corticotroph adenoma secretes excess ACTH, driving bilateral adrenocortical hyperplasia and sustained hypercortisolism.',
        pathway: 'Chronic cortisol excess catabolizes peripheral muscle and dermal collagen (proximal myopathy, thin skin, purple striae), promotes hepatic gluconeogenesis and visceral adipogenesis (truncal obesity, buffalo hump), and potentiates vascular α₁ catecholamine responsiveness plus mineralocorticoid receptor spillover when cortisol overwhelms 11β-HSD2 (hypertension). Unlike ectopic tumors, pituitary adenomas express functional glucocorticoid receptors and remain partially suppressible by high-dose (8 mg) dexamethasone.',
        pearl: 'Screen (1 mg dex / 24h UFC / midnight salivary) → ACTH (low = adrenal; high = ACTH-dependent) → High-dose 8 mg dex (suppresses = pituitary; fails = ectopic).',
        sources: ['First Aid (Step 1) — Endocrine', 'Costanzo Physiology ch 9', 'Robbins Pathologic Basis ch 24']
      }
    },

    {
      id: 'case-mixed-metabolic-acidosis',
      title: 'Mixed Metabolic Acidosis',
      group: 'Clinical reasoning',
      map: 'acidbase',
      subtitle: '47M · Tachypnea, tinnitus, anion gap 22 & PaCO₂ lower than Winter’s prediction',
      vignette: 'A 47-year-old man with chronic knee osteoarthritis and depression is brought to the ED with 6 hours of confusion, nausea, ringing in his ears (tinnitus), and rapid deep breathing.',
      vitals: [
        ['BP', '112/70 mmHg', false],
        ['HR', '110 bpm', true],
        ['RR', '30/min', true],
        ['T', '38.1 °C', true]
      ],
      exam: [
        'Agitated and diaphoretic; rapid hyperpnea without crackles or wheezes.',
        'Mild epigastric tenderness; normal cranial nerves.'
      ],
      progressiveExam: {
        btn: 'Reveal Pill-Bottle & Bedside Clue',
        label: 'Focused Clue',
        text: 'EMS found an empty bottle of enteric-coated aspirin (325 mg) on his nightstand. Pupils 4 mm, bowel sounds present.'
      },
      branch1: {
        prompt: 'Before checking the ABG/BMP, what two independent acid-base actions does aspirin exert?',
        options: [
          {
            id: 'single',
            label: 'Pure high-anion-gap metabolic acidosis only',
            feedback: 'Incomplete—salicylates ALSO directly stimulate the medullary respiratory center, driving primary hyperventilation independent of metabolic acidosis.',
            ruleOut: ['dka']
          },
          {
            id: 'mixed',
            label: 'Direct medullary respiratory center stimulation (respiratory alkalosis) + uncoupled oxidative phosphorylation (HAGMA)',
            feedback: 'Correct: salicylates produce a signature mixed primary respiratory alkalosis + primary high-anion-gap metabolic acidosis, so pH may look near-normal or slightly alkalemic initially!',
            lead: 'salicylate'
          }
        ]
      },
      labs: [
        { id: 'abg', name: 'Arterial Blood Gas', cat: 'ABG', result: 'pH 7.45 · PaCO₂ 20 mmHg · PaO₂ 106 mmHg · HCO₃⁻ 14 mEq/L', ref: 'pH 7.35–7.45, PaCO₂ 35–45', flag: 'critical', key: true, pearl: 'Despite HCO₃⁻ 14, pH is 7.45 (alkalemic)! Winter’s expected PaCO₂ = 1.5(14) + 8 ± 2 = 29 ± 2 mmHg; actual PaCO₂ 20 is far lower → concurrent PRIMARY respiratory alkalosis.' },
        { id: 'bmp', name: 'Basic Metabolic Panel', cat: 'Serum', result: 'Na⁺ 139 · K⁺ 3.3 · Cl⁻ 103 · HCO₃⁻ 14 · Cr 1.1 · Glucose 88', ref: 'Anion gap 8–12', flag: 'high', key: true, pearl: 'Anion gap = 139 − (103 + 14) = 22 mEq/L → primary high-anion-gap metabolic acidosis!' },
        { id: 'lact', name: 'Serum Lactate & Ketones', cat: 'Metab', result: 'Lactate 3.1 mmol/L · Ketones mild positive', ref: 'Lactate < 2.0', flag: 'high', key: false, pearl: 'Reflects uncoupled oxidative phosphorylation and accelerated glycolysis/lipolysis.' },
        { id: 'sal', name: 'Serum Salicylate Level', cat: 'Tox', result: '68 mg/dL', ref: 'Therapeutic 15–30 mg/dL', flag: 'critical', key: true, pearl: 'Confirms severe acute salicylate intoxication; treat with IV NaHCO₃ (alkalinizes serum & urine to trap salicylate ionically) and consider hemodialysis.' },
        { id: 'etoh', name: 'Serum Osmolar Gap & Acetaminophen', cat: 'Tox', result: 'Osmolar gap 6 mOsm/kg (normal) · Acetaminophen undetectable', ref: 'Osm gap < 10', flag: 'normal', key: false, pearl: 'Normal osmolar gap argues against toxic alcohols (methanol, ethylene glycol).' }
      ],
      branch2: {
        prompt: 'HCO₃⁻ = 14, AG = 22, Winter’s formula predicts PaCO₂ = 29 ± 2 mmHg, and actual PaCO₂ = 20 mmHg. How do you classify the disorder?',
        options: [
          {
            id: 'comp',
            label: 'Simple compensated HAGMA',
            feedback: 'Physiologic respiratory compensation never overcorrects pH past 7.40 or drops PaCO₂ 9 mmHg below Winter’s prediction.',
            ruleOut: ['dka', 'eg']
          },
          {
            id: 'mixed_dx',
            label: 'Mixed primary HAGMA + primary respiratory alkalosis',
            feedback: 'Correct! PaCO₂ < Winter’s lower limit (27 mmHg) proves an independent primary respiratory alkalosis on top of the AG = 22 HAGMA.',
            lead: 'salicylate',
            ruleOut: ['dka', 'eg', 'diarrhea']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis & primary management principle:',
        answer: 'salicylate',
        options: [
          { id: 'salicylate', short: 'Salicylate toxicity', label: 'Acute salicylate toxicity (mixed HAGMA + primary respiratory alkalosis) → IV NaHCO₃ ion trapping', rationale: 'Tinnitus + fever + AG 22 + PaCO₂ 20 (< Winter’s 29 ± 2) + level 68 mg/dL. Alkalinizing blood & urine converts salicylate to its charged form so it cannot cross the BBB or be reabsorbed.' },
          { id: 'eg', short: 'Ethylene glycol', label: 'Ethylene glycol poisoning', rationale: 'Produces HAGMA + elevated osmolar gap (> 10) + calcium oxalate crystals, NOT primary respiratory alkalosis or tinnitus.' },
          { id: 'dka', short: 'DKA + vomiting', label: 'DKA with concurrent vomiting (HAGMA + metabolic alkalosis)', rationale: 'Adds metabolic alkalosis (high delta-delta), whereas here HCO₃⁻ is low (14) and PaCO₂ is driven below Winter’s prediction by medullary stimulation.' },
          { id: 'diarrhea', short: 'Severe diarrhea', label: 'Severe secretory diarrhea (NAGMA)', rationale: 'Causes a normal anion gap (hyperchloremic) metabolic acidosis, not AG 22.' }
        ]
      },
      mechanism: {
        summary: 'Salicylates uncouple mitochondrial oxidative phosphorylation and directly stimulate the brainstem respiratory center, generating a mixed primary respiratory alkalosis and high-anion-gap metabolic acidosis.',
        pathway: '1) Salicylic acid directly triggers medullary chemoreceptors → hyperventilation → primary respiratory alkalosis (low PaCO₂). 2) Salicylates act as protonophores across the inner mitochondrial membrane, uncoupling oxidative phosphorylation → heat (fever), ATP depletion, accelerated anaerobic glycolysis (lactate), and fatty-acid ketogenesis (HAGMA). Because salicylic acid is a weak acid (pKa ~3.0), raising serum and urine pH with IV sodium bicarbonate deprotonates it to charged salicylate⁻, trapping it out of the brain and preventing renal tubular reabsorption.',
        pearl: 'Never sedate/intubate a salicylate-toxic patient lightly—losing compensatory hyperventilation drops blood pH, protonates salicylate into uncharged salicylic acid, and drives it straight into the brain!',
        sources: ['First Aid (Step 1) — Renal & Pharm', 'Katzung Pharmacology ch 36', 'Costanzo Physiology ch 7']
      }
    },

    {
      id: 'case-pancytopenia',
      title: 'Pancytopenia',
      group: 'Clinical reasoning',
      map: 'hemeonc',
      subtitle: '26M · Fatigue, mucosal bleeding, severe cytopenias & empty marrow',
      vignette: 'A 26-year-old previously healthy carpenter presents with 3 weeks of progressive fatigue, gingival bleeding while brushing his teeth, and recurrent painful mouth ulcers.',
      vitals: [
        ['BP', '112/68 mmHg', false],
        ['HR', '104 bpm', true],
        ['RR', '16/min', false],
        ['T', '37.8 °C', false]
      ],
      exam: [
        'Conjunctival pallor, wet oral mucosal purpura, scattered petechiae on shins.',
        'NO cervical/axillary/inguinal lymphadenopathy; NO hepatosplenomegaly.'
      ],
      progressiveExam: {
        btn: 'Reveal Exposure & Medication History',
        label: 'Focused History',
        text: 'Uses paint strippers/solvents at work; took a 10-day course of chloramphenicol abroad 3 months ago for severe traveler’s diarrhea.'
      },
      branch1: {
        prompt: 'Pancytopenia WITHOUT splenomegaly or lymphadenopathy suggests which primary mechanism?',
        options: [
          {
            id: 'hypersplen',
            label: 'Peripheral splenic sequestration (portal hypertension / hypersplenism)',
            feedback: 'Splenic sequestration requires an enlarged spleen and causes compensatory reticulocytosis, whereas spleen exam here is normal.',
            ruleOut: ['hypersplen']
          },
          {
            id: 'marrow_fail',
            label: 'Bone marrow failure or marrow replacement (production defect)',
            feedback: 'Correct: absence of organomegaly points to a primary marrow production failure (aplastic anemia, acute leukemia, MDS, or myelophthisis). Smear and marrow biopsy will discriminate.',
            lead: 'aplastic'
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Reticulocytes', cat: 'Heme', result: 'Hb 6.8 g/dL · MCV 91 fL · WBC 1.2k (ANC 310) · Plt 14k · Retic 0.1%', ref: 'Retic 0.5–2.0%', flag: 'critical', key: true, pearl: 'Severe trilineage pancytopenia with profound reticulocytopenia confirms marrow production failure.' },
        { id: 'smear', name: 'Peripheral Blood Smear', cat: 'Smear', result: 'Normocytic normochromic RBCs · Marked paucity of WBCs/Plts · NO blasts · NO teardrop cells · NO hypersegmented PMNs', ref: 'Normal morphology', flag: 'abnormal', key: true, pearl: 'Absence of circulating blasts argues against overt AML; absence of teardrop cells (dacrocytes) argues against myelofibrosis.' },
        { id: 'b12', name: 'Vitamin B12 & Folate', cat: 'Chem', result: 'B12 520 pg/mL · Folate 14 ng/mL', ref: 'Normal', flag: 'normal', key: false, pearl: 'Rules out megaloblastic pancytopenia.' },
        { id: 'viral', name: 'HIV, HBV/HCV, Parvovirus B19, PNH Flow', cat: 'Spec', result: 'HIV/HBV/HCV/Parvo negative · CD55/CD59 normal', ref: 'Negative', flag: 'normal', key: false, pearl: 'Parvovirus B19 targets erythroid precursors selectively (pure red cell aplasia), not all three lines.' },
        { id: 'bmbx', name: 'Bone Marrow Biopsy', cat: 'Path', result: 'Markedly hypocellular (< 10% cellularity), replaced by fat spaces · No blasts, fibrosis, or granulomas', ref: 'Normal cellularity ~70%', flag: 'critical', key: true, pearl: 'Diagnostic of aplastic anemia: empty, fat-filled marrow spaces with normal residual morphology.' }
      ],
      branch2: {
        prompt: 'Marrow biopsy shows < 10% cellularity replaced by adipocytes with no blasts or fibrosis. Which diagnosis fits best?',
        options: [
          {
            id: 'aml',
            label: 'Acute myeloid leukemia or myelofibrosis',
            feedback: 'AML shows > 20% hypercellular marrow blasts; myelofibrosis causes massive splenomegaly, teardrop RBCs, and dense marrow reticulin fibrosis.',
            ruleOut: ['aml', 'mf']
          },
          {
            id: 'aa',
            label: 'Acquired aplastic anemia (CD8⁺ T-cell / toxic stem cell injury)',
            feedback: 'Correct: empty fat-filled marrow + pancytopenia + reticulocytopenia + chloramphenicol/benzene exposure = acquired aplastic anemia.',
            lead: 'aplastic',
            ruleOut: ['aml', 'mf', 'hypersplen', 'b12']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'aplastic',
        options: [
          { id: 'aplastic', short: 'Aplastic anemia', label: 'Acquired aplastic anemia', rationale: 'Trilineage pancytopenia, Retic 0.1%, absence of hepatosplenomegaly/blasts/teardrops, benzene/chloramphenicol history, and hypocellular fatty marrow.' },
          { id: 'aml', short: 'Acute myeloid leukemia', label: 'Acute myeloid leukemia (AML)', rationale: 'Marrow is hypercellular with ≥ 20% myeloblasts (often Auer rods), not < 10% hypocellular fat.' },
          { id: 'mf', short: 'Myelofibrosis', label: 'Primary myelofibrosis', rationale: 'Features extramedullary hematopoiesis with massive splenomegaly, leukoerythroblastic smear, and teardrop RBCs.' },
          { id: 'hypersplen', short: 'Hypersplenism', label: 'Splenic sequestration (hypersplenism)', rationale: 'Presents with palpable splenomegaly and compensatory marrow hyperplasia with elevated reticulocytes.' }
        ]
      },
      mechanism: {
        summary: 'Aplastic anemia is caused by direct toxic injury or autoimmune (CD8⁺ T-cell / IFN-γ / TNF-α) destruction of pluripotent CD34⁺ hematopoietic stem cells.',
        pathway: 'Exposure to benzene solvents, chloramphenicol, carbamazepine, radiation, or viral triggers exposes/alters stem cell antigens, inducing cytotoxic T-cell destruction of marrow progenitors. Without multipotent stem cells, all three myeloid lineages fail simultaneously (anemia → fatigue, neutropenia → oral ulcers/infections, thrombocytopenia → wet purpura/gingival bleeding), and marrow stroma fills with adipocytes. Treat with HLA-matched stem cell transplant (young) or immunosuppressive therapy (ATG + cyclosporine + eltrombopag).',
        pearl: 'Aplastic anemia = pancytopenia + EMPTY fatty marrow + NO splenomegaly.',
        sources: ['First Aid (Step 1) — Heme/Onc', 'Robbins Pathologic Basis ch 14', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-polyuria-workup',
      title: 'Polyuria Diagnostic Workup',
      group: 'Clinical reasoning',
      map: 'watersim',
      subtitle: '41F · Lithium therapy, 7 L/day dilute urine & desmopressin challenge',
      vignette: 'A 41-year-old woman with bipolar I disorder maintained on lithium carbonate for 7 years presents with 4 months of passing 6–7 L/day of pale urine, waking 4 times nightly to void, and intense thirst for ice water.',
      vitals: [
        ['BP', '118/72 mmHg', false],
        ['HR', '82 bpm', false],
        ['RR', '15/min', false],
        ['T', '36.8 °C', false]
      ],
      exam: [
        'Alert and oriented; slightly dry oral mucosa.',
        'No peripheral edema; bladder non-distended post-void.'
      ],
      progressiveExam: {
        btn: 'Reveal 24-Hr Urine Volume & Medication Check',
        label: 'Focused Assessment',
        text: '24-hour urine output measured at 6.8 L/24h (normal < 3 L). Lithium level 0.9 mEq/L (therapeutic).'
      },
      branch1: {
        prompt: 'Once true polyuria (> 3 L/day) is verified, what separates osmotic diuresis from water diuresis?',
        options: [
          {
            id: 'uosm',
            label: 'Measure urine osmolality: > 300 mOsm/kg = osmotic diuresis; < 150–250 mOsm/kg = water diuresis',
            feedback: 'Correct: glucose, mannitol, or urea carry solute out with water (Uosm > 300 mOsm/kg). Pure free-water diuresis (DI or primary polydipsia) shows markedly dilute urine.',
            lead: 'ndi'
          },
          {
            id: 'glucose_only',
            label: 'Assume central diabetes insipidus whenever urine output exceeds 5 L/day',
            feedback: 'Polyuria > 5 L/day occurs equally in primary polydipsia, central DI, and nephrogenic DI—water deprivation + desmopressin testing is required to separate them.',
            ruleOut: ['osmotic']
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'BMP, Ca²⁺ & Glucose', cat: 'Serum', result: 'Na⁺ 146 mEq/L · K⁺ 4.1 · Ca²⁺ 9.3 mg/dL · Glucose 90 mg/dL', ref: 'Na⁺ 135–145', flag: 'high', key: true, pearl: 'High-normal/elevated Na⁺ (146) argues against primary polydipsia (which lowers Na⁺/Posm) and rules out hypercalcemia/hypokalemia/diabetes mellitus.' },
        { id: 'osm', name: 'Baseline Serum & Urine Osmolality', cat: 'Osm', result: 'Serum Osm 303 mOsm/kg [H] · Urine Osm 112 mOsm/kg [L]', ref: 'Posm 275–295', flag: 'critical', key: true, pearl: 'Hyperosmolar serum with maximally dilute urine proves a water-conservation defect (diabetes insipidus).' },
        { id: 'wdt', name: 'Supervised Water Deprivation (3 hr)', cat: 'Dynamic', result: 'Posm rises to 310 mOsm/kg · Uosm remains 118 mOsm/kg', ref: 'Normal concentrates > 600', flag: 'abnormal', key: true, pearl: 'In primary polydipsia, withholding water triggers ADH and concentrates urine sharply; failure confirms true DI.' },
        { id: 'ddavp', name: 'Desmopressin (DDAVP) Challenge', cat: 'Dynamic', result: 'Uosm changes from 118 → 124 mOsm/kg (+5%)', ref: 'Central DI rises > 50%', flag: 'abnormal', key: true, pearl: 'Minimal response (< 10–50% rise) after exogenous V2 agonist proves renal resistance (nephrogenic DI).' },
        { id: 'adh', name: 'Plasma ADH / Copeptin', cat: 'Endo', result: 'Markedly elevated', ref: 'Low in central DI', flag: 'high', key: false, pearl: 'The hypothalamus and posterior pituitary are firing normally—the collecting duct is deaf to ADH.' }
      ],
      branch2: {
        prompt: 'During water deprivation, Uosm stayed 118 mOsm/kg; after DDAVP, Uosm rose only 5% (to 124 mOsm/kg) while plasma ADH is high. What is the diagnosis?',
        options: [
          {
            id: 'cdi',
            label: 'Central diabetes insipidus',
            feedback: 'Central DI lacks endogenous ADH but has intact renal V2 receptors—so DDAVP concentrates urine by > 50%.',
            ruleOut: ['cdi', 'poly']
          },
          {
            id: 'ndi',
            label: 'Nephrogenic diabetes insipidus (lithium-induced)',
            feedback: 'Correct: lithium enters principal cells via ENaC and impairs Gs/cAMP signaling and AQP2 transcription, blunting the DDAVP response.',
            lead: 'ndi',
            ruleOut: ['cdi', 'poly', 'osmotic']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis & mechanism-targeted therapy:',
        answer: 'ndi',
        options: [
          { id: 'ndi', short: 'Lithium nephrogenic DI', label: 'Lithium-induced nephrogenic DI → amiloride (or thiazide + low-Na diet)', rationale: 'Hyperosmolar serum + Uosm 112 + failed water deprivation + < 10% response to DDAVP + high ADH. Amiloride blocks ENaC to stop lithium entry into principal cells.' },
          { id: 'cdi', short: 'Central DI', label: 'Central diabetes insipidus', rationale: 'Shows low ADH and > 50% rise in urine osmolality after desmopressin.' },
          { id: 'poly', short: 'Primary polydipsia', label: 'Primary polydipsia', rationale: 'Presents with low serum Na⁺ / Posm (< 280) and concentrates urine when water is withheld.' },
          { id: 'osmotic', short: 'Osmotic diuresis', label: 'Osmotic diuresis (glycosuria)', rationale: 'Serum glucose is 90 mg/dL and urine osmolality in osmotic diuresis exceeds 300 mOsm/kg.' }
        ]
      },
      mechanism: {
        summary: 'Lithium accumulates inside renal collecting-duct principal cells via apical ENaC channels, inhibiting GSK-3β and adenylyl cyclase to downregulate aquaporin-2 expression and trafficking.',
        pathway: 'Normally, hypertonicity triggers hypothalamic osmoreceptors → posterior pituitary ADH release → principal cell V2 receptor (Gs) → ↑ cAMP → PKA phosphorylates AQP2 vesicles into the apical membrane. Lithium enters principal cells through ENaC faster than it can exit, blunting cAMP generation and reducing AQP2 synthesis. Without apical AQP2, water cannot equilibrate with the hyperosmotic medullary interstitium, causing massive dilute polyuria unresponsive to DDAVP. Amiloride selectively blocks ENaC, preventing further lithium entry.',
        pearl: 'Desmopressin test separates Central DI (> 50% Uosm rise) from Nephrogenic DI (< 10–50% Uosm rise); amiloride blocks lithium’s door (ENaC) into principal cells.',
        sources: ['First Aid (Step 1) — Renal & Psych', 'Costanzo Physiology ch 6', 'Katzung Pharmacology ch 15 & 29']
      }
    },

    {
      id: 'case-infant-metabolic-crisis',
      title: 'Infant Metabolic Crisis',
      group: 'Clinical reasoning',
      map: 'iemlab',
      subtitle: '4-day-old male · Lethargy, hyperammonemia, respiratory alkalosis & orotic aciduria',
      vignette: 'A 4-day-old full-term male neonate, discharged home healthy on day 2 while breastfeeding, returns to the ED with 12 hours of poor feeding, vomiting, progressive lethargy, hypotonia, and rapid breathing.',
      vitals: [
        ['BP', '68/42 mmHg', false],
        ['HR', '158 bpm', true],
        ['RR', '62/min', true],
        ['T', '36.2 °C', false]
      ],
      exam: [
        'Lethargic, weak cry, generalized hypotonia; anterior fontanelle soft and flat.',
        'No hepatomegaly, no peculiar sweaty-feet or maple-syrup odor, no dysmorphic features.'
      ],
      progressiveExam: {
        btn: 'Reveal Family Pedigree Clue',
        label: 'Focused History',
        text: 'Parents are non-consanguineous; mother’s brother died in the first week of life of "unexplained neonatal sepsis and coma" (X-linked family pattern).'
      },
      branch1: {
        prompt: 'After ruling out sepsis and hypoglycemia in an encephalopathic newborn, which two immediate labs triage an inborn error of metabolism?',
        options: [
          {
            id: 'nh3_abg',
            label: 'Plasma ammonia + blood gas / anion gap',
            feedback: 'Correct: severe hyperammonemia WITH respiratory alkalosis and NO acidosis points to a urea cycle disorder; hyperammonemia WITH high-anion-gap metabolic acidosis and ketosis points to an organic acidemia.',
            lead: 'otc'
          },
          {
            id: 'tsh_only',
            label: 'TSH and sweat chloride test alone',
            feedback: 'Congenital hypothyroidism and CF do not cause acute day-4 hyperammonemic encephalopathy.',
            ruleOut: ['gal']
          }
        ]
      },
      labs: [
        { id: 'glu', name: 'Point-of-Care Glucose', cat: 'Stat', result: '82 mg/dL', ref: '60–100 mg/dL', flag: 'normal', key: false, pearl: 'Normal glucose argues against fatty acid oxidation defects (which cause hypoketotic hypoglycemia) and GSD I.' },
        { id: 'nh3', name: 'Serum Ammonia (Stat)', cat: 'Metab', result: '780 µmol/L', ref: '< 50–80 µmol/L in neonates', flag: 'critical', key: true, pearl: 'Severe hyperammonemia directly causes cerebral edema (via astrocyte glutamine accumulation) and stimulates brainstem hyperventilation.' },
        { id: 'abg', name: 'Venous Blood Gas & Anion Gap', cat: 'ABG', result: 'pH 7.50 · PCO₂ 24 mmHg · HCO₃⁻ 18 · Anion gap 11', ref: 'pH 7.35–7.45', flag: 'abnormal', key: true, pearl: 'Primary respiratory alkalosis with a NORMAL anion gap separates urea cycle defects from organic acidemias (which have severe HAGMA).' },
        { id: 'oro', name: 'Urine Orotic Acid & Organic Acids', cat: 'Urine', result: 'Urine orotic acid markedly ELEVATED · No methylmalonic/propionic acid', ref: 'Orotic acid minimal', flag: 'critical', key: true, pearl: 'Elevated orotic acid is the crucial branch point: carbamoyl phosphate accumulates behind OTC and spills into cytosolic pyrimidine synthesis!' },
        { id: 'aa', name: 'Plasma Amino Acids', cat: 'Metab', result: 'Glutamine ↑↑ · Alanine ↑ · Citrulline undetectable/very low', ref: 'Normal citrulline', flag: 'abnormal', key: true, pearl: 'Low citrulline confirms the block is proximal to citrulline synthesis (OTC or CPS-1), and high orotic acid pinpoints OTC.' }
      ],
      branch2: {
        prompt: 'Hyperammonemia (780 µmol/L) + respiratory alkalosis + low citrulline + HIGH urine orotic acid. Where is the enzymatic block?',
        options: [
          {
            id: 'cps1',
            label: 'CPS-1 (Carbamoyl phosphate synthetase I) deficiency',
            feedback: 'CPS-1 sits BEFORE carbamoyl phosphate—so no carbamoyl phosphate is made and urine orotic acid is LOW/absent.',
            ruleOut: ['cps1', 'oa', 'gal']
          },
          {
            id: 'otc',
            label: 'OTC (Ornithine transcarbamylase) deficiency',
            feedback: 'Correct! CPS-1 makes carbamoyl phosphate normally in mitochondria, but blocked OTC forces it out into the cytosol where CAD converts it into excess orotic acid.',
            lead: 'otc',
            ruleOut: ['cps1', 'oa', 'gal']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'otc',
        options: [
          { id: 'otc', short: 'OTC deficiency', label: 'Ornithine transcarbamylase (OTC) deficiency', rationale: 'X-linked male neonate after protein feeds with severe hyperammonemia, respiratory alkalosis, normal anion gap, low citrulline, and elevated urine orotic acid.' },
          { id: 'cps1', short: 'CPS-1 deficiency', label: 'Carbamoyl phosphate synthetase I (CPS-1) deficiency', rationale: 'Autosomal recessive urea cycle block with hyperammonemia and low citrulline, but NO orotic aciduria.' },
          { id: 'oa', short: 'Organic acidemia', label: 'Propionic or methylmalonic acidemia', rationale: 'Inhibits NAGS causing hyperammonemia, but presents with severe high-anion-gap metabolic acidosis and ketosis, not respiratory alkalosis.' },
          { id: 'gal', short: 'Classic galactosemia', label: 'Classic galactosemia (GALT deficiency)', rationale: 'Causes jaundice, hepatomegaly, E. coli sepsis, reducing substances in urine, and hypoglycemia—not isolated hyperammonemia with orotic aciduria.' }
        ]
      },
      mechanism: {
        summary: 'OTC deficiency is the most common urea cycle disorder and the only X-linked one; loss of mitochondrial OTC blocks conversion of carbamoyl phosphate + ornithine into citrulline.',
        pathway: 'Once dietary protein feeding begins, nitrogen floods the urea cycle. Ammonia cannot enter the cycle past ornithine, causing hyperammonemia (which enters astrocytes, converts to glutamine, and causes osmotic cerebral edema + respiratory alkalosis). Excess mitochondrial carbamoyl phosphate leaks into the cytosol, feeding aspartate transcarbamoylase and driving de novo pyrimidine synthesis—spilling excess orotic acid into the urine. Stop protein, give IV dextrose + ammonia scavengers (sodium phenylbutyrate/benzoate) + arginine (or hemodialysis).',
        pearl: 'Hyperammonemia + respiratory alkalosis + ↑ orotic acid + X-linked boy = OTC deficiency (vs CPS-1 = no orotic acid).',
        sources: ['First Aid (Step 1) — Biochemistry', 'Marks Basic Medical Biochemistry ch 37', 'Nelson Textbook of Pediatrics']
      }
    }
  ];

  // ── PRESENTATIONS (1–14 of 27) ────────────────────────────────────────
  CASES.push(
    {
      id: 'case-acute-weakness',
      title: 'Acute Weakness',
      group: 'Presentations',
      map: 'weakness',
      subtitle: '32M · Rapidly ascending flaccid weakness & areflexia after diarrhea',
      vignette: 'A 32-year-old man presents with 3 days of progressive tingling in his toes and symmetric leg weakness that now makes it hard to climb stairs or rise from a chair. Two weeks ago he had 4 days of crampy watery diarrhea.',
      vitals: [
        ['BP', '142/88 mmHg', false],
        ['HR', '106 bpm', true],
        ['RR', '22/min', true],
        ['SpO2', '95% RA', false]
      ],
      exam: [
        'Bilateral symmetric hip flexor/quadriceps strength 2/5, distal legs 3/5, upper arms 4/5.',
        'Patellar and Achilles deep tendon reflexes are 0/4 bilaterally; plantar responses flexor.',
        'Mild stocking-distribution loss to light touch; cranial nerves intact except mild bilateral facial weakness.'
      ],
      progressiveExam: {
        btn: 'Reveal Respiratory & Autonomic Bedside Check',
        label: 'Bedside Pulmonary & Autonomic Exam',
        text: 'Single-breath count is 12 (normal > 20); labile blood pressure fluctuating between 165/95 and 98/60 mmHg.'
      },
      branch1: {
        prompt: 'Symmetric ascending weakness with AREFLEXIA and normal plantar responses localizes to which level?',
        options: [
          {
            id: 'umn',
            label: 'Upper motor neuron / spinal cord compression',
            feedback: 'Acute spinal cord compression or transverse myelitis usually yields a sensory level, bowel/bladder dysfunction, and eventually hyperreflexia/Babinski signs.',
            ruleOut: ['cord']
          },
          {
            id: 'pns',
            label: 'Peripheral nerve roots / myelin (lower motor neuron polyradiculoneuropathy)',
            feedback: 'Correct: symmetric ascending weakness + absent DTRs + mild sensory tingling + recent GI infection points squarely to acute inflammatory demyelinating polyneuropathy (GBS).',
            lead: 'gbs'
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'Serum Electrolytes (K⁺, Mg²⁺, PO₄³⁻)', cat: 'Serum', result: 'Na⁺ 139 · K⁺ 4.2 · Mg²⁺ 2.0 · PO₄³⁻ 3.4', ref: 'K⁺ 3.5–5.0', flag: 'normal', key: false, pearl: 'Normal K⁺ rules out hypokalemic periodic paralysis.' },
        { id: 'ck', name: 'Serum Creatine Kinase', cat: 'Serum', result: '135 U/L', ref: '30–200 U/L', flag: 'normal', key: false, pearl: 'Normal CK rules out acute myositis/rhabdomyolysis.' },
        { id: 'csf', name: 'Lumbar Puncture (CSF)', cat: 'CSF', result: 'Protein 148 mg/dL · WBC 2/µL (lymphs) · Glucose 66 mg/dL', ref: 'Protein 15–45, WBC < 5', flag: 'critical', key: true, pearl: 'Albuminocytologic dissociation (high protein, normal WBC) is the hallmark CSF finding in Guillain-Barré syndrome.' },
        { id: 'ncs', name: 'Nerve Conduction Studies', cat: 'Neuro', result: 'Prolonged F-wave latencies · Slowed conduction velocity · Conduction block', ref: 'Normal velocity > 50 m/s', flag: 'abnormal', key: true, pearl: 'Confirms multifocal peripheral demyelination (AIDP).' },
        { id: 'pft', name: 'Bedside Spirometry (FVC & NIF)', cat: 'Resp', result: 'FVC 1.3 L (17 mL/kg) · NIF −24 cm H₂O', ref: 'Intubate if FVC < 15–20 mL/kg or NIF > −30', flag: 'critical', key: true, pearl: 'CRITICAL! Pulse oximetry drops late—declining FVC/NIF mandates immediate ICU monitoring and readiness for intubation.' }
      ],
      branch2: {
        prompt: 'CSF shows albuminocytologic dissociation and FVC is 17 mL/kg. What is the immediate priority alongside IVIG/plasmapheresis?',
        options: [
          {
            id: 'steroids',
            label: 'Start high-dose IV corticosteroids and discharge if SpO2 is 95%',
            feedback: 'Corticosteroids are INEFFECTIVE in GBS, and normal SpO2 gives false reassurance—hypercapnic respiratory arrest occurs abruptly once diaphragm strength falls.',
            ruleOut: ['mg', 'bot']
          },
          {
            id: 'airway',
            label: 'Serial FVC/NIF monitoring in ICU for impending respiratory failure + IVIG or plasmapheresis',
            feedback: 'Correct: monitor FVC (< 15–20 mL/kg) and NIF (weaker than −30 cm H₂O) closely and initiate IVIG or plasma exchange.',
            lead: 'gbs',
            ruleOut: ['mg', 'bot', 'cord']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'gbs',
        options: [
          { id: 'gbs', short: 'Guillain-Barré syndrome', label: 'Guillain-Barré syndrome (AIDP) post-Campylobacter jejuni', rationale: 'Symmetric ascending weakness, areflexia, facial diplegia, autonomic lability, demyelinating NCS, and CSF albuminocytologic dissociation.' },
          { id: 'mg', short: 'Myasthenia gravis', label: 'Myasthenia gravis crisis', rationale: 'Causes fatigable ocular/bulbar weakness with PRESERVED DTRs, normal sensation, and normal CSF protein.' },
          { id: 'bot', short: 'Botulism', label: 'Botulism', rationale: 'Causes descending paralysis starting with cranial nerves (diplopia, dysarthria, fixed dilated pupils), not ascending sensory-motor polyneuropathy.' },
          { id: 'cord', short: 'Spinal cord compression', label: 'Acute cervical myelopathy', rationale: 'Produces a discrete sensory level, urinary retention, and UMN signs rather than albuminocytologic dissociation and slowed peripheral NCS.' }
        ]
      },
      mechanism: {
        summary: 'Guillain-Barré syndrome is an autoimmune polyradiculoneuropathy triggered by molecular mimicry—most classically between Campylobacter jejuni lipooligosaccharides and peripheral nerve gangliosides (GM1).',
        pathway: 'Cross-reactive IgG antibodies and macrophages strip Schwann-cell myelin along spinal nerve roots and peripheral nerves. Loss of saltatory conduction causes conduction block, symmetric ascending flaccid paralysis, and lost stretch reflexes (areflexia). Inflammation of spinal roots leaks plasma protein into CSF without recruiting leukocytes (albuminocytologic dissociation). Autonomic demyelination causes BP swings and arrhythmias; phrenic nerve involvement causes neuromuscular respiratory failure.',
        pearl: 'Remember: in GBS, check FVC/NIF (not SpO₂) for intubation timing, and NEVER use steroids (only IVIG or plasmapheresis).',
        sources: ['First Aid (Step 1) — Neurology', 'Robbins Pathologic Basis ch 27', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-dizziness',
      title: 'Dizziness',
      group: 'Presentations',
      map: 'vestsim',
      subtitle: '58M · Acute continuous vertigo, dysphagia, Horner syndrome & crossed pain/temp loss',
      vignette: 'A 58-year-old man with hypertension and a 35-pack-year smoking history develops sudden, severe spinning vertigo, projectile vomiting, hoarseness, and difficulty swallowing while watching television.',
      vitals: [
        ['BP', '186/104 mmHg', true],
        ['HR', '90 bpm', false],
        ['RR', '18/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Left ptosis and 2-mm miosis (right pupil 4 mm); bidirectional gaze-evoked nystagmus.',
        'Hoarse voice, absent left gag reflex, uvula deviates to the RIGHT.',
        'Left finger-to-nose dysmetria; falls to the LEFT on standing.'
      ],
      progressiveExam: {
        btn: 'Reveal Pinprick & HINTS Bedside Exam',
        label: 'Focused Neurologic Exam',
        text: 'Pinprick/temperature lost on LEFT face and RIGHT trunk/limbs (crossed sensory loss); normal limb motor strength (5/5). HINTS exam shows normal head impulse test and vertical skew deviation.'
      },
      branch1: {
        prompt: 'In acute continuous vertigo, how does the HINTS exam + cranial nerve deficits classify this presentation?',
        options: [
          {
            id: 'periph',
            label: 'Peripheral vestibulopathy (BPPV or vestibular neuronitis)',
            feedback: 'Peripheral vertigo gives unidirectional horizontal nystagmus, an abnormal head impulse test, NO skew deviation, and NEVER causes dysphagia, Horner syndrome, or crossed sensory deficits.',
            ruleOut: ['bppv', 'vest']
          },
          {
            id: 'central',
            label: 'Central posterior-circulation brainstem/cerebellar stroke',
            feedback: 'Correct: normal head impulse test + bidirectional nystagmus + skew deviation + brainstem cranial nerve signs mandates immediate acute stroke evaluation.',
            lead: 'wallenberg'
          }
        ]
      },
      labs: [
        { id: 'glu', name: 'Point-of-Care Glucose', cat: 'Stat', result: '112 mg/dL', ref: '70–110', flag: 'normal', key: false, pearl: 'Always exclude hypoglycemia immediately in acute focal neurologic deficits.' },
        { id: 'ct', name: 'Non-Contrast Head CT', cat: 'Imaging', result: 'No acute intracranial hemorrhage', ref: 'Negative for bleed', flag: 'normal', key: true, pearl: 'Rules out cerebellar hemorrhage before thrombolysis/stroke pathway, though CT poorly visualizes early posterior fossa ischemia.' },
        { id: 'mri', name: 'Brain MRI (DWI) & CTA Head/Neck', cat: 'Imaging', result: 'Acute left dorsolateral medullary diffusion restriction · Left vertebral/PICA occlusion', ref: 'Normal DWI', flag: 'critical', key: true, pearl: 'Confirms lateral medullary (Wallenberg) infarction from PICA / vertebral artery occlusion.' },
        { id: 'dix', name: 'Dix-Hallpike Positional Test', cat: 'Bedside', result: 'Not indicated / continuous resting vertigo', ref: 'Triggered in BPPV', flag: 'normal', key: false, pearl: 'BPPV causes brief (< 1 min) positional episodes with fatigable torsional nystagmus, not continuous vertigo with bulbar palsy.' },
        { id: 'ecg', name: 'ECG & Troponin', cat: 'Cardio', result: 'Sinus rhythm with LVH · Troponin negative', ref: 'Normal', flag: 'normal', key: false, pearl: 'Evaluates cardioembolic AFib and hypertensive end-organ changes.' }
      ],
      branch2: {
        prompt: 'Which specific structure explains dysphagia + hoarseness + absent gag reflex in this left lateral medullary infarct?',
        options: [
          {
            id: 'na',
            label: 'Nucleus ambiguus (CN IX/X motor)',
            feedback: 'Correct! Nucleus ambiguus distinguishes lateral medullary (PICA) syndrome from lateral pontine (AICA) syndrome (which hits CN VII facial droop and CN VIII deafness instead).',
            lead: 'wallenberg',
            ruleOut: ['aica', 'bppv', 'vest']
          },
          {
            id: 'hypo',
            label: 'Hypoglossal nucleus (CN XII)',
            feedback: 'CN XII sits medially (ASA medial medullary syndrome) alongside the corticospinal pyramid and medial lemniscus—all spared here.',
            ruleOut: ['aica']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'wallenberg',
        options: [
          { id: 'wallenberg', short: 'Wallenberg (PICA) stroke', label: 'Left lateral medullary (Wallenberg) syndrome — PICA / vertebral infarct', rationale: 'Vertigo + dysphagia/hoarseness (nucleus ambiguus) + ipsilateral Horner + ipsilateral ataxia (ICP) + crossed pain/temp (spinal trigeminal + spinothalamic).' },
          { id: 'aica', short: 'Lateral pontine (AICA)', label: 'Lateral pontine (AICA) infarction', rationale: 'Features ipsilateral facial paralysis (CN VII) and sensorineural deafness/tinnitus (CN VIII), rather than dysphagia/hoarseness.' },
          { id: 'vest', short: 'Vestibular neuritis', label: 'Acute vestibular neuritis', rationale: 'Abnormal head impulse test, unidirectional nystagmus, and NO brainstem signs (Horner, dysphagia, crossed sensory loss).' },
          { id: 'bppv', short: 'BPPV', label: 'Benign paroxysmal positional vertigo', rationale: 'Brief (< 60 s) head-movement-triggered vertigo without focal cranial nerve or long-tract deficits.' }
        ]
      },
      mechanism: {
        summary: 'Occlusion of the posterior inferior cerebellar artery (PICA) or parent vertebral artery infarcts the dorsolateral medulla, damaging five tightly packed structures while sparing medial motor pathways.',
        pathway: '1) Vestibular nuclei → severe vertigo, nausea, nystagmus. 2) Inferior cerebellar peduncle → ipsilateral limb dysmetria and falling toward the lesion. 3) Nucleus ambiguus (CN IX/X) → dysphagia, hoarseness, absent ipsilateral gag. 4) Descending sympathetic tract → ipsilateral Horner syndrome (ptosis, miosis, anhidrosis). 5) Uncrossed spinal trigeminal nucleus (ipsilateral facial pain/temp loss) + already-decussated spinothalamic tract (contralateral body pain/temp loss).',
        pearl: 'PICA = "Don’t PI-C-A horse (hoarseness/dysphagia = nucleus ambiguus)" vs AICA = "Facial droop (CN VII) + deafness".',
        sources: ['First Aid (Step 1) — Neurology', 'Blumenfeld Neuroanatomy through Clinical Cases', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-vision-loss',
      title: 'Vision Loss',
      group: 'Presentations',
      map: 'visfield',
      subtitle: '27F · Subacute painful monocular vision loss, red desaturation & RAPD',
      vignette: 'A 27-year-old woman presents with 4 days of progressively blurred vision in her right eye accompanied by a dull ache behind the globe that worsens whenever she looks left or right.',
      vitals: [
        ['BP', '114/70 mmHg', false],
        ['HR', '74 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.8 °C', false]
      ],
      exam: [
        'Visual acuity: 20/200 OD, 20/20 OS; marked red color desaturation in the right eye.',
        'Swinging flashlight test: right eye dilates paradoxically when light swings from left to right (right RAPD / Marcus Gunn pupil).',
        'Fundoscopy: normal optic disc bilaterally (no pallor, no papilledema, no cherry-red spot).'
      ],
      progressiveExam: {
        btn: 'Reveal Prior Neurologic Symptom History',
        label: 'Focused History',
        text: 'Recalls a 2-week episode of tingling numbness in her left arm 18 months ago that resolved spontaneously; blurred vision worsens slightly after hot showers (Uhthoff phenomenon).'
      },
      branch1: {
        prompt: 'Painful monocular vision loss + red desaturation + RAPD + normal fundus localizes to which lesion?',
        options: [
          {
            id: 'retina',
            label: 'Retinal arterial occlusion (CRAO) or retinal detachment',
            feedback: 'CRAO causes painless abrupt vision loss with a pale retina and cherry-red macula; neither causes pain with extraocular eye movements.',
            ruleOut: ['crao', 'gca']
          },
          {
            id: 'retro',
            label: 'Retrobulbar optic nerve demyelination (optic neuritis)',
            feedback: 'Correct! Inflammation behind the optic disc ("patient sees nothing, doctor sees nothing") stretches dural pain fibers during eye movement and disrupts afferent pupillary conduction (RAPD).',
            lead: 'ms_on'
          }
        ]
      },
      labs: [
        { id: 'ishihara', name: 'Color Vision (Ishihara) & Visual Field', cat: 'Exam', result: 'OD 1/14 plates · Central scotoma OD · OS normal', ref: '14/14 plates', flag: 'abnormal', key: false, pearl: 'Disproportionate loss of color saturation (dyschromatopsia) is classic for optic nerve demyelination.' },
        { id: 'esr', name: 'ESR & CRP', cat: 'Inflam', result: 'ESR 10 mm/hr · CRP 0.3 mg/dL', ref: 'ESR < 20', flag: 'normal', key: false, pearl: 'Normal inflammatory markers and young age exclude giant cell arteritis (arteritic AION).' },
        { id: 'mri', name: 'MRI Brain & Orbits with Gadolinium', cat: 'Imaging', result: 'Right optic nerve T2/enhancement + multiple ovoid periventricular white-matter lesions ("Dawson fingers"), 2 enhancing', ref: 'Normal brain/orbit', flag: 'critical', key: true, pearl: 'Demonstrates dissemination in space AND time (McDonald criteria) for Multiple Sclerosis.' },
        { id: 'csf', name: 'CSF Analysis', cat: 'CSF', result: 'WBC 8/µL (lymphs) · IgG index elevated · Positive oligoclonal bands', ref: 'No oligoclonal bands', flag: 'abnormal', key: true, pearl: 'Intrathecal IgG synthesis (oligoclonal bands absent in matched serum) supports MS.' },
        { id: 'aqp4', name: 'Anti-AQP4 & Anti-MOG Antibodies', cat: 'Immune', result: 'Negative', ref: 'Negative', flag: 'normal', key: false, pearl: 'Rules out neuromyelitis optica spectrum disorder (NMOSD), which typically causes severe bilateral/chiasmal optic neuritis and longitudinally extensive myelitis.' }
      ],
      branch2: {
        prompt: 'MRI shows right optic nerve enhancement plus ovoid periventricular Dawson fingers (enhancing + non-enhancing). What is the immediate treatment?',
        options: [
          {
            id: 'oral_pred',
            label: 'Low-dose oral prednisone monotherapy',
            feedback: 'Caution! The Optic Neuritis Treatment Trial showed low-dose oral prednisone alone increases recurrence risk without speeding recovery.',
            ruleOut: ['crao', 'gca', 'glaucoma']
          },
          {
            id: 'ivmp',
            label: 'High-dose IV methylprednisolone (pulse steroid) + disease-modifying therapy evaluation for MS',
            feedback: 'Correct: high-dose IV corticosteroids accelerate visual recovery, and dissemination in space/time warrants MS disease-modifying therapy.',
            lead: 'ms_on',
            ruleOut: ['crao', 'gca', 'glaucoma']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'ms_on',
        options: [
          { id: 'ms_on', short: 'MS optic neuritis', label: 'Retrobulbar optic neuritis secondary to Multiple Sclerosis', rationale: 'Young woman with painful eye-movement vision loss, red desaturation, RAPD, normal disc, Uhthoff phenomenon, Dawson fingers on MRI, and CSF oligoclonal bands.' },
          { id: 'gca', short: 'Giant cell arteritis', label: 'Arteritic anterior ischemic optic neuropathy (GCA)', rationale: 'Affects adults > 50 with painless sudden blindness, chalky-white swollen disc, jaw claudication, and markedly elevated ESR/CRP.' },
          { id: 'crao', short: 'CRAO', label: 'Central retinal artery occlusion', rationale: 'Painless seconds-to-minutes vision loss with pale ischemic retina and cherry-red fovea.' },
          { id: 'glaucoma', short: 'Angle-closure glaucoma', label: 'Acute angle-closure glaucoma', rationale: 'Presents with halos, mid-dilated nonreactive pupil, rock-hard globe, corneal edema, and nausea/vomiting.' }
        ]
      },
      mechanism: {
        summary: 'T-cell–mediated autoimmune demyelination of CNS oligodendrocytes damages the optic nerve (CN II), slowing conduction along retinal ganglion cell axons.',
        pathway: 'CN II is a CNS tract myelinated by oligodendrocytes rather than Schwann cells. Demyelination blocks high-frequency impulse conduction, producing central vision loss, washed-out color perception, and reduced afferent input to the pretectal nucleus (producing a relative afferent pupillary defect on the swinging flashlight test). Heating (Uhthoff phenomenon) further slows conduction across demyelinated internodes. Periventricular venular inflammation produces perpendicular "Dawson fingers" on T2/FLAIR MRI.',
        pearl: 'Retrobulbar optic neuritis ("doctor sees nothing, patient sees nothing") + painful eye movement + RAPD + Uhthoff = think MS; treat with IV (not low-dose oral) steroids.',
        sources: ['First Aid (Step 1) — Neurology & Ophthalmology', 'Robbins Pathologic Basis ch 28', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-numbness',
      title: 'Numbness',
      group: 'Presentations',
      map: 'cordsim',
      subtitle: '44M · Cape-like pain/temperature loss, painless finger burns & hand atrophy',
      vignette: 'A 44-year-old man presents with 10 months of progressive numbness across both shoulders and hands. Last week he noticed painless blisters on his fingers after lifting a hot pan. He also drops coffee mugs frequently.',
      vitals: [
        ['BP', '122/76 mmHg', false],
        ['HR', '72 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.6 °C', false]
      ],
      exam: [
        'Bilateral intrinsic hand muscle wasting (first dorsal interosseous, thenar/hypothenar) with weak grip (3/5) and absent biceps/triceps reflexes.',
        'Bilateral loss of pinprick and cold sensation in a shawl/cape distribution (C5–T1).',
        'Vibration, joint position sense, and light touch are intact in hands and feet; lower-limb strength 5/5 with mild hyperreflexia.'
      ],
      progressiveExam: {
        btn: 'Reveal Neck & Headache Clues',
        label: 'Focused History',
        text: 'Reports dull occipital headaches triggered by coughing or straining (Valsalva) for the past several years.'
      },
      branch1: {
        prompt: 'Loss of pain/temperature in a bilateral C5–T1 cape distribution with PRESERVED vibration/proprioception localizes to which spinal structure?',
        options: [
          {
            id: 'dcml',
            label: 'Dorsal columns (fasciculus cuneatus/gracilis)',
            feedback: 'Dorsal column disease (e.g., B12 deficiency, tabes dorsalis) destroys vibration and proprioception while sparing pain and temperature.',
            ruleOut: ['b12', 'tabes']
          },
          {
            id: 'awc',
            label: 'Central spinal cord / anterior white commissure (decussating spinothalamic fibers)',
            feedback: 'Correct! An expanding central cord cavity first severs crossing spinothalamic fibers at C5–T1 (bilateral cape-like pain/temp loss), then expands outward into anterior horn cells (hand LMN atrophy).',
            lead: 'syrinx'
          }
        ]
      },
      labs: [
        { id: 'mri', name: 'Cervical & Brain MRI (Sagittal T2)', cat: 'Imaging', result: 'Central fluid-filled syrinx cavity C4–T1 + cerebellar tonsils herniating 8 mm below foramen magnum', ref: 'Normal cord & tonsils', flag: 'critical', key: true, pearl: 'Diagnostic of syringomyelia secondary to Chiari I malformation obstructing CSF outflow at the foramen magnum.' },
        { id: 'b12', name: 'Serum Vitamin B12 & HbA1c', cat: 'Chem', result: 'B12 480 pg/mL · HbA1c 5.3%', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes subacute combined degeneration and diabetic distal symmetric polyneuropathy.' },
        { id: 'rpr', name: 'Serum RPR & FTA-ABS', cat: 'ID', result: 'Nonreactive', ref: 'Nonreactive', flag: 'normal', key: false, pearl: 'Rules out neurosyphilis (tabes dorsalis).' },
        { id: 'ncs', name: 'Upper Limb EMG / NCS', cat: 'Neuro', result: 'Normal sensory nerve action potentials · Chronic denervation in C8–T1 myotomes', ref: 'Normal', flag: 'abnormal', key: false, pearl: 'Normal SNAPs confirm a pre-ganglionic central cord/anterior horn process rather than peripheral neuropathy.' },
        { id: 'xray', name: 'Cervical Spine Radiographs', cat: 'Imaging', result: 'Mild scoliosis; no acute fracture or dislocation', ref: 'Normal alignment', flag: 'normal', key: false, pearl: 'Thoracic scoliosis commonly accompanies long-standing syringomyelia.' }
      ],
      branch2: {
        prompt: 'Why are upper-extremity sensory nerve action potentials (SNAPs) normal despite complete anesthesia to pinprick in the hands?',
        options: [
          {
            id: 'pregang',
            label: 'The lesion is central to the dorsal root ganglion (spinal cord anterior white commissure)',
            feedback: 'Correct: peripheral sensory axons and DRG cell bodies remain intact, so SNAPs are preserved even though central pain/temperature pathways are severed.',
            lead: 'syrinx',
            ruleOut: ['b12', 'tabes', 'peripheral']
          },
          {
            id: 'demye',
            label: 'Peripheral Schwann cells are selectively destroyed',
            feedback: 'Peripheral demyelination slows NCS velocities and diminishes SNAP amplitudes, and does not produce dissociated cape-like sensory loss.',
            ruleOut: ['peripheral']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'syrinx',
        options: [
          { id: 'syrinx', short: 'Syringomyelia (Chiari I)', label: 'Syringomyelia associated with Chiari I malformation', rationale: 'Dissociated bilateral C5–T1 cape-like pain/temp loss (anterior white commissure) + LMN hand wasting (anterior horns) + Valsalva headache + MRI syrinx with tonsillar ectopia.' },
          { id: 'b12', short: 'Subacute combined degen', label: 'Subacute combined degeneration (B12 deficiency)', rationale: 'Involves dorsal columns (vibration/proprioception loss) and lateral CST symmetrically, sparing anterior white commissure.' },
          { id: 'tabes', short: 'Tabes dorsalis', label: 'Tabes dorsalis (tertiary syphilis)', rationale: 'Destroys dorsal roots and dorsal columns (ataxia, lightning pains, Argyll Robertson pupils), not cape-like pain/temp loss.' },
          { id: 'peripheral', short: 'Diabetic neuropathy', label: 'Diabetic peripheral polyneuropathy', rationale: 'Length-dependent stocking-glove loss starting in the feet affecting all modalities with reduced SNAPs.' }
        ]
      },
      mechanism: {
        summary: 'Syringomyelia is a CSF-filled cavitation (syrinx) within the central spinal canal, most commonly caused by Chiari I cerebellar tonsillar ectopia impairing foramen magnum CSF flow.',
        pathway: 'As the central syrinx expands radially in the cervical cord, it first interrupts second-order spinothalamic fibers decussating in the anterior white commissure—producing bilateral, suspended "cape-like" loss of pain and temperature (painless finger burns) while dorsal column fibers (vibration/proprioception) remain intact ("dissociated sensory loss"). Further expansion damages adjacent anterior horn α-motor neurons (LMN intrinsic hand atrophy, absent arm reflexes) and later compresses lateral corticospinal tracts (leg spasticity/hyperreflexia).',
        pearl: 'Painless hand burns + cape-like pain/temp loss + hand wasting + Valsalva headaches = Syringomyelia + Chiari I.',
        sources: ['First Aid (Step 1) — Neurology', 'Blumenfeld Neuroanatomy', 'Robbins Pathologic Basis ch 28']
      }
    },

    {
      id: 'case-ataxia',
      title: 'Ataxia',
      group: 'Presentations',
      map: 'cbsim',
      subtitle: '16M · Progressive gait ataxia, absent DTRs, Babinski+, pes cavus & HCM',
      vignette: 'A 16-year-old boy presents with 4 years of progressively clumsy gait, frequent tripping, slurred staccato speech, and recent exertional dyspnea. He has no history of alcohol use or chronic diarrhea.',
      vitals: [
        ['BP', '110/68 mmHg', false],
        ['HR', '96 bpm', false],
        ['RR', '18/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Broad-based ataxic gait, positive Romberg sign, scanning dysarthria.',
        'Loss of vibration and proprioception in feet; ABSENT patellar and Achilles reflexes; BILATERAL UPGOING plantar responses (Babinski+).',
        'High-arched feet (pes cavus), thoracic kyphoscoliosis, and a prominent S4 gallop.'
      ],
      progressiveExam: {
        btn: 'Reveal Fundoscopic & Family History Check',
        label: 'Focused Assessment',
        text: 'No retinitis pigmentosa on fundoscopy; no ocular telangiectasias. An older brother had similar gait difficulties and died suddenly at age 22.'
      },
      branch1: {
        prompt: 'The paradoxical triad of gait ataxia + ABSENT deep tendon reflexes + UPGOING Babinski signs suggests pathology involving which combination?',
        options: [
          {
            id: 'pure_cb',
            label: 'Isolated cerebellar hemisphere stroke or tumor',
            feedback: 'Pure cerebellar lesions do not abolish deep tendon reflexes, knock out dorsal column vibration sense, or produce Babinski signs.',
            ruleOut: ['vit_e']
          },
          {
            id: 'sc_degen',
            label: 'Inherited spinocerebellar degeneration affecting spinocerebellar tracts, dorsal columns, corticospinal tracts & peripheral sensory nerves',
            feedback: 'Correct! Simultaneous involvement of dorsal roots/columns (areflexia + vibration loss), lateral CST (Babinski+), and spinocerebellar tracts (ataxia), plus cardiomyopathy & pes cavus, is classic for Friedreich ataxia.',
            lead: 'friedreich'
          }
        ]
      },
      labs: [
        { id: 'echo', name: 'Transthoracic Echocardiogram & ECG', cat: 'Cardio', result: 'Concentric left ventricular hypertrophy (septum 19 mm), EF 65% · ECG: lateral T-wave inversions', ref: 'Normal wall < 11 mm', flag: 'critical', key: true, pearl: 'Hypertrophic cardiomyopathy is the leading cause of premature death in Friedreich ataxia!' },
        { id: 'fxn', name: 'FXN Gene Trinucleotide Repeat Assay', cat: 'Genetics', result: 'Biallelic GAA repeat expansions (> 600 repeats) in intron 1 of FXN', ref: 'Normal < 33 GAA repeats', flag: 'critical', key: true, pearl: 'Diagnostic of autosomal recessive Friedreich ataxia (impaired frataxin mitochondrial iron-sulfur cluster assembly).' },
        { id: 'lipid', name: 'Lipid Panel & Peripheral Smear', cat: 'Metab', result: 'Total cholesterol 165 mg/dL · Triglycerides 92 · No acanthocytes', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes abetalipoproteinemia (which mimics Friedreich ataxia via vitamin E malabsorption + acanthocytes + retinitis pigmentosa).' },
        { id: 'b12e', name: 'Serum Vitamin B12 & Vitamin E', cat: 'Chem', result: 'B12 510 pg/mL · Vitamin E 11 mg/L', ref: 'Normal', flag: 'normal', key: false, pearl: 'Rules out acquired nutritional vitamin E or B12 deficiency.' },
        { id: 'mri', name: 'Brain & Cervical Spine MRI', cat: 'Imaging', result: 'Cervical spinal cord thinning; mild cerebellar vermian atrophy', ref: 'Normal', flag: 'abnormal', key: false, pearl: 'Early spinal cord atrophy reflects prominent dorsal column and spinocerebellar degeneration.' }
      ],
      branch2: {
        prompt: 'Genetic testing shows biallelic GAA expansions in FXN. What is the direct cellular consequence of losing frataxin?',
        options: [
          {
            id: 'fe_s',
            label: 'Impaired mitochondrial iron-sulfur cluster synthesis → iron overload, oxidative stress & ATP failure',
            feedback: 'Correct: frataxin chaperones iron into iron-sulfur clusters for Complexes I–III and aconitase; losing it starves energy-hungry spinocerebellar neurons, dorsal root ganglia, and cardiomyocytes.',
            lead: 'friedreich',
            ruleOut: ['abeta', 'at', 'vit_e']
          },
          {
            id: 'atm',
            label: 'Defective DNA double-strand break sensing (ATM kinase)',
            feedback: 'ATM kinase loss causes ataxia-telangiectasia (oculocutaneous telangiectasias, IgA deficiency, extreme radiation sensitivity, elevated AFP)—not hypertrophic cardiomyopathy or pes cavus.',
            ruleOut: ['at']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'friedreich',
        options: [
          { id: 'friedreich', short: 'Friedreich ataxia', label: 'Friedreich ataxia (FXN GAA repeat expansion)', rationale: 'Adolescent gait ataxia, absent DTRs + Babinski+, dorsal column loss, pes cavus, kyphoscoliosis, and hypertrophic cardiomyopathy.' },
          { id: 'at', short: 'Ataxia-telangiectasia', label: 'Ataxia-telangiectasia', rationale: 'Presents in early childhood with conjunctival telangiectasias, recurrent sinopulmonary infections (low IgA), and elevated AFP, without HCM.' },
          { id: 'abeta', short: 'Abetalipoproteinemia', label: 'Abetalipoproteinemia (MTP deficiency)', rationale: 'Causes steatorrhea, near-zero serum lipids/apoB, acanthocytes, and retinitis pigmentosa—all absent here.' },
          { id: 'vit_e', short: 'Vitamin E deficiency', label: 'Isolated vitamin E deficiency', rationale: 'Serum vitamin E is normal and does not cause biallelic FXN GAA expansions or classic HCM.' }
        ]
      },
      mechanism: {
        summary: 'Friedreich ataxia is an autosomal recessive GAA trinucleotide repeat expansion in intron 1 of FXN, silencing expression of the mitochondrial iron-chaperone protein frataxin.',
        pathway: 'Without frataxin, mitochondria cannot assemble iron-sulfur clusters for the electron transport chain (Complexes I, II, III) or aconitase. Free mitochondrial iron accumulates and generates toxic reactive oxygen species via Fenton chemistry. Degeneration hits: (1) dorsal root ganglia & dorsal columns → absent DTRs, vibration/proprioception loss, positive Romberg; (2) spinocerebellar tracts → staggering gait and dysarthria; (3) lateral corticospinal tracts → Babinski signs; and (4) myocardium → concentric hypertrophic cardiomyopathy and fatal arrhythmias.',
        pearl: '"Ataxia + Absent DTRs + Babinski + Pes cavus + Kyphoscoliosis + HCM" = Friedreich ataxia (GAA = "Go Away Ataxia").',
        sources: ['First Aid (Step 1) — Neurology', 'Robbins Pathologic Basis ch 28', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-tremor',
      title: 'Tremor',
      group: 'Presentations',
      map: 'basal',
      subtitle: '22M · Asymmetric wing-beating tremor, behavioral change, hepatitis & corneal rings',
      vignette: 'A 22-year-old college senior is brought in by his parents for 6 months of declining grades, emotional lability, slurred speech, and an embarrassing tremor that worsens when he holds his arms outstretched.',
      vitals: [
        ['BP', '116/72 mmHg', false],
        ['HR', '78 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.8 °C', false]
      ],
      exam: [
        'Mild scleral icterus and palmar erythema; liver edge palpable 2 cm below costal margin.',
        'Coarse proximal "wing-beating" postural tremor on shoulder abduction; mild resting pill-rolling component and dysarthria.',
        'Slit-lamp exam: golden-brown circumferential pigment rings along the peripheral cornea (Descemet membrane).'
      ],
      progressiveExam: {
        btn: 'Reveal Family & Medication History',
        label: 'Focused History',
        text: 'No antipsychotic or metoclopramide exposure; rarely drinks alcohol. Sister was recently evaluated for unexplained elevated transaminases.'
      },
      branch1: {
        prompt: 'A young adult (< 40) presenting with BOTH a basal ganglia movement/psychiatric disorder AND unexplained liver injury immediately prioritizes which etiology?',
        options: [
          {
            id: 'pd',
            label: 'Idiopathic Parkinson disease or essential tremor',
            feedback: 'Idiopathic PD and essential tremor do not cause chronic hepatitis, hemolysis, or golden-brown corneal rings in a 22-year-old.',
            ruleOut: ['pd', 'et']
          },
          {
            id: 'copper',
            label: 'Hepatic copper overload (Wilson disease)',
            feedback: 'Correct: always test for Wilson disease in any patient under 40 with unexplained liver disease plus neuropsychiatric or movement symptoms.',
            lead: 'wilson'
          }
        ]
      },
      labs: [
        { id: 'lft', name: 'Hepatic Panel & Coombs-Negative Hemolysis Screen', cat: 'Chem', result: 'AST 118 U/L · ALT 142 U/L · Alk Phos 48 [L] · Total Bili 2.6 · Hb 11.4', ref: 'AST/ALT < 40', flag: 'abnormal', key: false, pearl: 'Low alkaline phosphatase relative to bilirubin and mild Coombs-negative hemolysis (free copper toxicity) are classic hepatic clues in Wilson disease.' },
        { id: 'cerulo', name: 'Serum Ceruloplasmin', cat: 'Metab', result: '7 mg/dL (markedly low)', ref: '20–35 mg/dL', flag: 'low', key: true, pearl: 'Failure of ATP7B to incorporate copper into apoceruloplasmin leaves unstable apoceruloplasmin that degrades rapidly.' },
        { id: 'ucopper', name: '24-Hour Urinary Copper', cat: 'Urine', result: '365 µg/24h (markedly elevated)', ref: '< 40 µg/24h', flag: 'critical', key: true, pearl: 'Excess non-ceruloplasmin ("free") serum copper filters into the urine—confirming total-body copper overload.' },
        { id: 'mri', name: 'Brain MRI', cat: 'Imaging', result: 'Symmetric T2 hyperintensity in putamen, globus pallidus & midbrain ("face of the giant panda")', ref: 'Normal basal ganglia', flag: 'abnormal', key: true, pearl: 'Copper deposition and spongy degeneration of the lentiform nuclei explain parkinsonism, dystonia, and wing-beating tremor.' },
        { id: 'tsh', name: 'TSH & Urine Drug Screen', cat: 'Screen', result: 'TSH 1.7 mIU/L · Tox screen negative', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes thyrotoxic tremor and stimulant abuse.' }
      ],
      branch2: {
        prompt: 'Low ceruloplasmin, high 24h urinary copper, Kayser-Fleischer rings, and putaminal T2 hyperintensity. What is the primary mechanism of treatment?',
        options: [
          {
            id: 'chelate',
            label: 'Copper chelation (penicillamine or trientine) + oral zinc (blocks gut copper absorption via metallothionein)',
            feedback: 'Correct: chelators mobilize tissue copper for urinary excretion, while zinc induces enterocyte metallothionein to trap dietary copper in shed gut cells.',
            lead: 'wilson',
            ruleOut: ['pd', 'hd', 'et']
          },
          {
            id: 'phleb',
            label: 'Serial phlebotomy and deferoxamine',
            feedback: 'Phlebotomy/deferoxamine treats iron overload (hemochromatosis), not copper overload.',
            ruleOut: ['pd']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'wilson',
        options: [
          { id: 'wilson', short: 'Wilson disease', label: 'Wilson disease (ATP7B copper transporter defect)', rationale: 'Young adult with liver injury, psychiatric decline, wing-beating tremor, Kayser-Fleischer rings, low ceruloplasmin, and high 24h urinary copper.' },
          { id: 'pd', short: 'Parkinson disease', label: 'Early-onset idiopathic Parkinson disease', rationale: 'Does not cause hepatitis, low ceruloplasmin, high urine copper, or Kayser-Fleischer rings.' },
          { id: 'hd', short: 'Huntington disease', label: 'Huntington disease', rationale: 'Autosomal dominant CAG repeat causing chorea and caudate atrophy, without hepatic dysfunction or corneal copper rings.' },
          { id: 'et', short: 'Essential tremor', label: 'Essential tremor', rationale: 'Isolated bilateral action tremor relieved by ethanol, without neuropsychiatric collapse, liver disease, or corneal rings.' }
        ]
      },
      mechanism: {
        summary: 'Wilson disease is an autosomal recessive mutation in ATP7B, a hepatocyte P-type copper-transporting ATPase needed both to load copper onto ceruloplasmin and to excrete copper into bile.',
        pathway: 'Blocked biliary excretion traps copper inside hepatocytes, generating Fenton free radicals → hepatocyte necrosis, cirrhosis, and spilling of unbound ("free") copper into plasma. Free copper deposits in the lentiform basal ganglia (wing-beating tremor, dysarthria, dystonia, psychosis), Descemet membrane of the cornea (Kayser-Fleischer rings), RBC membranes (Coombs-negative hemolysis), and proximal renal tubules (Fanconi syndrome).',
        pearl: 'Remember: Zinc blocks gut copper uptake (via metallothionein); Penicillamine/Trientine chelate copper out in urine.',
        sources: ['First Aid (Step 1) — GI & Neurology', 'Robbins Pathologic Basis ch 18', 'Katzung Pharmacology ch 57']
      }
    },

    {
      id: 'case-memory-loss',
      title: 'Memory Loss',
      group: 'Presentations',
      map: 'demsim',
      subtitle: '72M · Fluctuating cognition, visual hallucinations, REM behavior disorder & neuroleptic sensitivity',
      vignette: 'A 72-year-old retired accountant is brought in by his wife for 9 months of progressive cognitive decline. Unlike typical forgetfulness, his alertness fluctuates dramatically from hour to hour, and he vividly describes small silent children sitting in his living room.',
      vitals: [
        ['BP', '114/68 mmHg (drops to 92/58 standing)', true],
        ['HR', '70 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.6 °C', false]
      ],
      exam: [
        'Mild masked facies, symmetric cogwheel rigidity at wrists, shuffling narrow-based gait.',
        'Severe difficulty copying intersecting pentagons and drawing a clock; relatively better cued word recall.',
        'Orthostatic hypotension without compensatory tachycardia.'
      ],
      progressiveExam: {
        btn: 'Reveal Sleep & Medication Sensitivity History',
        label: 'Focused History',
        text: 'Wife reports 3 years of punching and shouting during vivid dreams (acting out dreams). Last month, a single small dose of haloperidol in urgent care triggered extreme rigidity and near-catatonia.'
      },
      branch1: {
        prompt: 'Which feature cluster most strongly separates this presentation from Alzheimer disease?',
        options: [
          {
            id: 'ad_like',
            label: 'Early hippocampal amnesia with preserved gait and normal sleep',
            feedback: 'Early severe episodic memory loss with intact motor exam until late disease characterizes Alzheimer disease, not this picture.',
            ruleOut: ['ad']
          },
          {
            id: 'dlb_like',
            label: 'Fluctuating attention + early formed visual hallucinations + spontaneous parkinsonism + REM sleep behavior disorder',
            feedback: 'Correct! Dementia with motor parkinsonism beginning within 1 year of cognitive decline, visual hallucinations, and extreme neuroleptic sensitivity is the hallmark of Dementia with Lewy bodies.',
            lead: 'dlb'
          }
        ]
      },
      labs: [
        { id: 'rev', name: 'Reversible Dementia Screen (TSH, B12, RPR, BMP)', cat: 'Screen', result: 'TSH 2.1 · B12 460 · RPR nonreactive · Ca²⁺ 9.4 · Na⁺ 139', ref: 'Normal', flag: 'normal', key: true, pearl: 'Always exclude hypothyroidism, B12 deficiency, neurosyphilis, and metabolic derangements in every dementia workup.' },
        { id: 'mri', name: 'Brain MRI (T1/FLAIR)', cat: 'Imaging', result: 'Mild diffuse cortical atrophy · Relative preservation of medial temporal lobes · No hydrocephalus or mass', ref: 'No focal lesion', flag: 'abnormal', key: true, pearl: 'Relative hippocampal preservation helps distinguish DLB from Alzheimer disease; normal ventricles rule out NPH.' },
        { id: 'dat', name: 'DaTscan (Striatal Dopamine Transporter SPECT)', cat: 'Imaging', result: 'Markedly reduced bilateral striatal dopamine transporter uptake', ref: 'Normal comma-shaped uptake', flag: 'critical', key: true, pearl: 'Confirms nigrostriatal dopaminergic degeneration (present in DLB/PD, normal in Alzheimer disease).' },
        { id: 'psg', name: 'Polysomnography (Sleep Study)', cat: 'Sleep', result: 'Loss of normal REM sleep skeletal muscle atonia (REM without atonia)', ref: 'Normal REM atonia', flag: 'abnormal', key: false, pearl: 'Confirms REM sleep behavior disorder, a core synucleinopathy prodrome.' },
        { id: 'csf', name: 'CSF Routine Studies', cat: 'CSF', result: 'Protein 38 · WBC 1 · 14-3-3 negative', ref: 'Normal', flag: 'normal', key: false, pearl: 'Normal 14-3-3 and 9-month subacute course argue against Creutzfeldt-Jakob disease.' }
      ],
      branch2: {
        prompt: 'How should you manage his distressing visual hallucinations given his severe sensitivity to haloperidol?',
        options: [
          {
            id: 'haldol',
            label: 'Switch to risperidone or increase D2 blockade',
            feedback: 'Danger! High-potency D2 antagonists precipitate life-threatening rigidity, autonomic instability, and NMS-like collapse in DLB.',
            ruleOut: ['ad', 'nph', 'cjd']
          },
          {
            id: 'achei',
            label: 'Avoid typical/high-potency antipsychotics; start an acetylcholinesterase inhibitor (e.g., rivastigmine/donepezil)',
            feedback: 'Correct: AChE inhibitors improve both cognitive fluctuations and visual hallucinations safely in DLB; if an antipsychotic is ever unavoidable, only low-dose quetiapine or pimavanserin is considered.',
            lead: 'dlb',
            ruleOut: ['ad', 'nph', 'cjd']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'dlb',
        options: [
          { id: 'dlb', short: 'Dementia with Lewy bodies', label: 'Dementia with Lewy bodies (cortical α-synucleinopathy)', rationale: 'Fluctuating cognition, formed visual hallucinations, REM sleep behavior disorder, spontaneous parkinsonism (abnormal DaTscan), orthostasis, and severe neuroleptic sensitivity.' },
          { id: 'ad', short: 'Alzheimer disease', label: 'Alzheimer disease', rationale: 'Begins with prominent medial temporal episodic memory loss; lacks early parkinsonism, RBD, and abnormal DaTscan.' },
          { id: 'nph', short: 'Normal pressure hydrocephalus', label: 'Normal pressure hydrocephalus (NPH)', rationale: 'Classic "wet, wobbly, wacky" triad with ventriculomegaly out of proportion to sulcal atrophy on MRI—not visual hallucinations or abnormal DaTscan.' },
          { id: 'cjd', short: 'Creutzfeldt-Jakob disease', label: 'Creutzfeldt-Jakob disease (CJD)', rationale: 'Rapidly progressive dementia over weeks–months with startle myoclonus, periodic sharp waves on EEG, and cortical ribboning/14-3-3 positivity.' }
        ]
      },
      mechanism: {
        summary: 'Dementia with Lewy bodies is an α-synucleinopathy characterized by eosinophilic intraneuronal Lewy bodies distributed throughout the neocortex, limbic system, brainstem nuclei, and substantia nigra.',
        pathway: 'Cortical cholinergic loss (often worse than in Alzheimer disease) drives fluctuating alertness, visuospatial impairment, and vivid visual hallucinations—making acetylcholinesterase inhibitors highly effective. Concurrent substantia nigra α-synuclein degeneration depletes striatal dopamine (parkinsonism, reduced DaTscan), explaining why D2-blocking antipsychotics precipitate catastrophic akinesia and autonomic collapse. Pontomedullary degeneration abolishes REM muscle atonia (REM sleep behavior disorder).',
        pearl: 'Visual hallucinations + fluctuating cognition + parkinsonism (within 1 year) + RBD + severe haloperidol sensitivity = Dementia with Lewy bodies.',
        sources: ['First Aid (Step 1) — Neurology & Psychiatry', 'Robbins Pathologic Basis ch 28', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-seizures',
      title: 'Seizures',
      group: 'Presentations',
      map: 'seizhead',
      subtitle: '28M · Epigastric rising aura, lip-smacking automatisms & postictal confusion',
      vignette: 'A 28-year-old man is brought to the ED after his coworkers witnessed him suddenly stare blankly for 45 seconds, smack his lips repeatedly, pick at his shirt collar, and then stiffen and shake all four limbs for 90 seconds.',
      vitals: [
        ['BP', '134/82 mmHg', false],
        ['HR', '102 bpm', true],
        ['RR', '18/min', false],
        ['T', '37.0 °C', false]
      ],
      exam: [
        'Initially drowsy and disoriented for 20 minutes (postictal state), then oriented with normal cranial nerves, 5/5 strength, and intact sensation.',
        'Lateral tongue bite present; no nuchal rigidity or rash.'
      ],
      progressiveExam: {
        btn: 'Reveal Aura & Childhood History',
        label: 'Focused History',
        text: 'Patient recalls a strange rising "roller-coaster" feeling in his stomach and an intense sense of déjà vu just before losing awareness. Had a prolonged febrile seizure at age 2.'
      },
      branch1: {
        prompt: 'An aura (déjà vu + rising epigastric sensation) followed by impaired awareness, oral automatisms, and secondary tonic-clonic generalization classifies as:',
        options: [
          {
            id: 'absence',
            label: 'Childhood absence seizure (generalized non-motor)',
            feedback: 'Absence seizures begin abruptly WITHOUT aura or postictal confusion, last 5–15 seconds, show 3-Hz spike-and-wave EEG, and rarely start de novo at age 28.',
            ruleOut: ['absence']
          },
          {
            id: 'focal',
            label: 'Focal impaired-awareness seizure progressing to bilateral tonic-clonic seizure',
            feedback: 'Correct! Déjà vu, epigastric aura, and lip-smacking automatisms localize cleanly to the mesial temporal lobe before secondary generalization.',
            lead: 'mtle'
          }
        ]
      },
      labs: [
        { id: 'glu_lytes', name: 'Fingerstick Glucose, BMP, Mg²⁺ & Tox Screen', cat: 'Stat', result: 'Glucose 104 · Na⁺ 140 · Ca²⁺ 9.3 · Mg²⁺ 2.0 · Urine tox negative', ref: 'Normal', flag: 'normal', key: false, pearl: 'Always exclude acute provoked metabolic seizures (hypoglycemia, hyponatremia, hypocalcemia, toxins) first.' },
        { id: 'lactate', name: 'Serum Lactate & Prolactin (30 min post-event)', cat: 'Chem', result: 'Lactate 4.6 mmol/L [H] (normalizes in 2 hr) · Prolactin 32 ng/mL [H]', ref: 'Lactate < 2.0', flag: 'high', key: false, pearl: 'Transient postictal lactic acidosis and elevated prolactin support a true epileptic seizure over functional psychogenic nonepileptic event.' },
        { id: 'eeg', name: 'Electroencephalogram (EEG)', cat: 'Neuro', result: 'Left anterior temporal sharp waves and focal slowing', ref: 'Normal background', flag: 'abnormal', key: true, pearl: 'Focal epileptiform discharges over the anterior temporal electrode localize the seizure focus.' },
        { id: 'mri', name: 'Brain MRI (Epilepsy Protocol)', cat: 'Imaging', result: 'Left hippocampal volume loss and T2/FLAIR hyperintensity (mesial temporal sclerosis)', ref: 'Symmetric hippocampi', flag: 'critical', key: true, pearl: 'Hippocampal sclerosis (linked to early prolonged febrile seizures) is the classic structural cause of mesial temporal lobe epilepsy.' },
        { id: 'lp', name: 'Lumbar Puncture', cat: 'CSF', result: 'Deferred — afebrile, immunocompetent, returned to baseline without meningismus', ref: 'Not indicated', flag: 'normal', key: false, pearl: 'Without fever, immunosuppression, or persistent encephalopathy, LP is unnecessary.' }
      ],
      branch2: {
        prompt: 'Focal-onset epilepsy from mesial temporal sclerosis is confirmed. Which medication is appropriate first-line vs ineffective?',
        options: [
          {
            id: 'etho',
            label: 'Ethosuximide (T-type Ca²⁺ channel blocker)',
            feedback: 'Ethosuximide treats generalized absence seizures and does not treat focal-onset seizures.',
            ruleOut: ['absence', 'pnes', 'etoh']
          },
          {
            id: 'focal_rx',
            label: 'Levetiracetam, lamotrigine, or carbamazepine (focal-onset antiseizure therapy)',
            feedback: 'Correct: focal-onset seizures respond to SV2A modulators (levetiracetam) or voltage-gated Na⁺ channel stabilizers (carbamazepine, lamotrigine).',
            lead: 'mtle',
            ruleOut: ['absence', 'pnes', 'etoh']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'mtle',
        options: [
          { id: 'mtle', short: 'Mesial temporal lobe epilepsy', label: 'Mesial temporal lobe epilepsy (hippocampal sclerosis)', rationale: 'Rising epigastric aura, déjà vu, oral automatisms, postictal confusion, childhood prolonged febrile seizure, anterior temporal EEG spikes, and hippocampal atrophy/T2 hyperintensity.' },
          { id: 'absence', short: 'Absence epilepsy', label: 'Generalized absence epilepsy', rationale: 'No aura, no automatisms lasting 45s with postictal confusion, 3-Hz spike-and-wave EEG, treated with ethosuximide.' },
          { id: 'pnes', short: 'Psychogenic nonepileptic event', label: 'Functional (psychogenic) nonepileptic seizure', rationale: 'Usually shows waxing/waning asynchronous thrashing, forced eye closure, no lateral tongue bite, normal postictal lactate/prolactin, and normal EEG/MRI.' },
          { id: 'etoh', short: 'Alcohol withdrawal seizure', label: 'Alcohol withdrawal seizure', rationale: 'Generalized tonic-clonic seizure 12–48h after cessation without focal temporal aura or hippocampal sclerosis.' }
        ]
      },
      mechanism: {
        summary: 'Mesial temporal lobe epilepsy arises from neuronal loss and mossy-fiber synaptic reorganization in the hippocampus (mesial temporal sclerosis), creating a hyperexcitable limbic circuit.',
        pathway: 'Early prolonged febrile seizures injure vulnerable hippocampal CA1/CA3 pyramidal neurons and hilar interneurons; reactive gliosis and aberrant axonal sprouting create recurrent excitatory loops. Focal seizure firing in the amygdala/hippocampus triggers experiential phenomena (déjà vu, rising epigastric aura), spreads to impair awareness with automatisms, and may recruit thalamocortical networks to produce a bilateral tonic-clonic seizure. Voltage-gated Na⁺ channel blockers (carbamazepine, lamotrigine) prolong inactivated Na⁺ states, limiting high-frequency firing.',
        pearl: 'Déjà vu + rising epigastric aura + lip-smacking + postictal confusion = Mesial temporal lobe epilepsy (NEVER treat with ethosuximide).',
        sources: ['First Aid (Step 1) — Neurology', 'Katzung Pharmacology ch 24', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-acute-headache',
      title: 'Acute Headache',
      group: 'Presentations',
      map: 'bleedsim',
      subtitle: '49F · Maximal-in-seconds thunderclap headache, meningismus & photophobia',
      vignette: 'A 49-year-old woman with poorly controlled hypertension and polycystic kidney disease experiences a sudden, explosive occipital headache ("worst headache of my life") while straining to lift a heavy box, reaching peak intensity within 5 seconds.',
      vitals: [
        ['BP', '194/106 mmHg', true],
        ['HR', '94 bpm', false],
        ['RR', '18/min', false],
        ['T', '37.3 °C', false]
      ],
      exam: [
        'Markedly photophobic and nauseated; neck stiffness (positive Kernig and Brudzinski signs).',
        'No focal limb weakness; symmetric 2+ reflexes.'
      ],
      progressiveExam: {
        btn: 'Reveal Fundoscopic & History Clues',
        label: 'Focused Assessment',
        text: 'Brief 30-second loss of consciousness at onset; small subhyaloid preretinal hemorrhage visible on fundoscopy (Terson syndrome). Brother had a brain aneurysm.'
      },
      branch1: {
        prompt: 'A thunderclap headache reaching maximal intensity instantaneously during Valsalva demands ruling out which emergency first?',
        options: [
          {
            id: 'migraine',
            label: 'Migraine with aura or tension headache',
            feedback: 'Migraine builds gradually over minutes to hours and does not cause Kernig/Brudzinski signs or subhyaloid retinal hemorrhage; never dismiss a thunderclap headache as migraine.',
            ruleOut: ['migraine']
          },
          {
            id: 'sah',
            label: 'Subarachnoid hemorrhage (ruptured saccular aneurysm)',
            feedback: 'Correct: thunderclap onset + ADPKD/HTN risk + meningismus = subarachnoid hemorrhage until proven otherwise by immediate non-contrast Head CT.',
            lead: 'sah'
          }
        ]
      },
      labs: [
        { id: 'ct', name: 'Non-Contrast Head CT (Stat)', cat: 'Imaging', result: 'Diffuse hyperdensity filling the basal cisterns, Sylvian fissures, and interhemispheric fissure', ref: 'CSF spaces normally hypodense', flag: 'critical', key: true, pearl: 'Non-contrast CT is > 95% sensitive within 6 hours; star-shaped hyperdense blood in basal cisterns confirms SAH.' },
        { id: 'cta', name: 'CT Angiography (CTA) Head', cat: 'Imaging', result: '7-mm saccular (berry) aneurysm at the anterior communicating artery (ACom)', ref: 'Normal Circle of Willis', flag: 'critical', key: true, pearl: 'ACom is the single most common site of ruptured saccular aneurysm (associated with ADPKD and hypertension).' },
        { id: 'lp', name: 'Lumbar Puncture Protocol', cat: 'CSF', result: 'Deferred (CT already diagnostic). Note: if CT were negative, LP checks for xanthochromia & non-clearing RBCs', ref: 'Clear, colorless CSF', flag: 'normal', key: false, pearl: 'Only perform LP when CT is negative despite high suspicion; xanthochromia peaks ~12 hours post-bleed.' },
        { id: 'coag', name: 'CBC, BMP & Coagulation Panel', cat: 'Serum', result: 'Plt 230k · INR 1.0 · Na⁺ 136', ref: 'Normal', flag: 'normal', key: false, pearl: 'Monitor Na⁺ closely over days 3–10 for SIADH or cerebral salt wasting.' },
        { id: 'ecg', name: '12-Lead ECG', cat: 'Cardio', result: 'Deep symmetric T-wave inversions in V2–V5', ref: 'Normal', flag: 'abnormal', key: false, pearl: 'Neurogenic T-wave inversions reflect hypothalamic catecholamine surge after SAH (not necessarily primary ACS).' }
      ],
      branch2: {
        prompt: 'Once the ACom aneurysm is secured (coiling/clipping), what drug prevents delayed cerebral ischemia (vasospasm) on days 4–14?',
        options: [
          {
            id: 'nimod',
            label: 'Oral nimodipine (dihydropyridine Ca²⁺ channel blocker)',
            feedback: 'Correct: nimodipine crosses the blood-brain barrier and improves neurologic outcomes by preventing vasospasm-related cerebral ischemia.',
            lead: 'sah',
            ruleOut: ['migraine', 'meningitis', 'sdh']
          },
          {
            id: 'nitro',
            label: 'IV nitroprusside bolus to drop SBP < 90 mmHg',
            feedback: 'Overly aggressive hypotension reduces cerebral perfusion pressure and worsens vasospasm ischemia!',
            ruleOut: ['meningitis', 'sdh']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'sah',
        options: [
          { id: 'sah', short: 'Subarachnoid hemorrhage', label: 'Aneurysmal subarachnoid hemorrhage (ruptured ACom berry aneurysm)', rationale: 'Instantaneous thunderclap headache during Valsalva, ADPKD/HTN risk factors, meningismus, and hyperdense blood in basal cisterns on non-contrast CT.' },
          { id: 'meningitis', short: 'Bacterial meningitis', label: 'Acute bacterial meningitis', rationale: 'Presents with high fever, subacute headache over hours–days, and normal non-contrast CT before LP.' },
          { id: 'sdh', short: 'Subdural hematoma', label: 'Acute subdural hematoma', rationale: 'Crescent-shaped extra-axial collection crossing suture lines after head trauma (bridging veins), not blood filling basal cisterns.' },
          { id: 'migraine', short: 'Migraine headache', label: 'Severe migraine attack', rationale: 'Gradual throbbing unilateral headache without meningismus, Terson hemorrhage, or cisternal blood on CT.' }
        ]
      },
      mechanism: {
        summary: 'Saccular ("berry") aneurysms form at Circle of Willis arterial bifurcations where tunica media smooth muscle and internal elastic lamina are congenitally thin (accentuated in ADPKD, Ehlers-Danlos, and hypertension).',
        pathway: 'Sudden spikes in transmural arterial pressure (Valsalva/lifting) rupture the aneurysm dome into the subarachnoid CSF space, causing abrupt intracranial pressure elevation (transient LOC) and chemical irritation of pain-sensitive basal meninges (thunderclap headache, photophobia, nuchal rigidity). Over days 4–14, hemoglobin breakdown products scavenge endothelial nitric oxide and trigger endothelin-mediated arterial vasospasm—prevented with nimodipine.',
        pearl: 'First test for thunderclap headache = Non-contrast Head CT (NOT LP first); if CT negative → LP for xanthochromia; give nimodipine to prevent vasospasm.',
        sources: ['First Aid (Step 1) — Neurology', 'Robbins Pathologic Basis ch 28', 'Katzung Pharmacology ch 12']
      }
    },

    {
      id: 'case-anemia',
      title: 'Anemia',
      group: 'Presentations',
      map: 'anemiasim',
      subtitle: '63M · Microcytic anemia, elevated RDW, koilonychia & occult blood loss',
      vignette: 'A 63-year-old man presents with 4 months of fatigue, exertional shortness of breath when walking up one flight of stairs, and a new compulsion to chew ice cubes throughout the day.',
      vitals: [
        ['BP', '118/72 mmHg', false],
        ['HR', '98 bpm', false],
        ['RR', '16/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Pale palmar creases and conjunctivae.',
        'Spoon-shaped concave fingernails (koilonychia) and mild angular cheilitis.',
        'Normal spleen size; mild 2/6 systolic flow murmur at left sternal border.'
      ],
      progressiveExam: {
        btn: 'Reveal Diet & Bowel Habit History',
        label: 'Focused History',
        text: 'Eats red meat regularly; no NSAID use; reports 5-kg unintentional weight loss and mildly darker stools over 3 months; has never had a colonoscopy.'
      },
      branch1: {
        prompt: 'What is the very first branching classification step in evaluating any anemia?',
        options: [
          {
            id: 'mcv',
            label: 'Check MCV + reticulocyte count to separate microcytic (< 80), normocytic (80–100), and macrocytic (> 100) causes',
            feedback: 'Correct: MCV and reticulocyte index immediately narrow the differential. Pagophagia (ice craving) and koilonychia strongly point toward microcytic iron deficiency.',
            lead: 'ida_crc'
          },
          {
            id: 'epo',
            label: 'Start empiric oral iron + vitamin B12 without checking iron studies or GI source',
            feedback: 'Never treat unexplained iron deficiency in an older adult empirically without confirming iron studies and investigating occult GI malignancy!',
            ruleOut: ['thal']
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Reticulocytes', cat: 'Heme', result: 'Hb 8.2 g/dL · MCV 68 fL · RDW 18.8% [H] · Plt 445k [H] · Retic 0.8%', ref: 'MCV 80–100, RDW < 14.5%', flag: 'critical', key: true, pearl: 'Low MCV + HIGH RDW + reactive thrombocytosis + low reticulocytes is classic for iron deficiency.' },
        { id: 'smear', name: 'Peripheral Blood Smear', cat: 'Smear', result: 'Microcytic hypochromic RBCs (central pallor > 1/3) · Pencil cells · Anisopoikilocytosis', ref: 'Normal normocytic', flag: 'abnormal', key: false, pearl: 'Hypochromia reflects impaired hemoglobin synthesis.' },
        { id: 'iron', name: 'Iron Panel', cat: 'Chem', result: 'Serum Iron 21 µg/dL [L] · Ferritin 7 ng/mL [L] · TIBC 468 µg/dL [H] · Sat 4.5% [L]', ref: 'Ferritin 30–300', flag: 'critical', key: true, pearl: 'Low ferritin + high TIBC definitively separates iron deficiency from anemia of chronic disease (high ferritin, low TIBC) and thalassemia (normal/high ferritin, normal TIBC).' },
        { id: 'fobt', name: 'Fecal Occult Blood & Colonoscopy', cat: 'GI', result: 'FOBT positive → Colonoscopy: exophytic ulcerated mass in cecum/ascending colon (adenocarcinoma)', ref: 'Normal mucosa', flag: 'critical', key: true, pearl: 'Right-sided (ascending) colon cancers grow exophytically and bleed silently without obstructing, presenting as unexplained IDA in adults > 50!' },
        { id: 'hbelec', name: 'Hemoglobin Electrophoresis', cat: 'Spec', result: 'Normal HbA 97%, HbA₂ 2.4%', ref: 'HbA₂ < 3.5%', flag: 'normal', key: false, pearl: 'Normal HbA₂ rules out β-thalassemia minor (though note severe IDA can slightly lower HbA₂).' }
      ],
      branch2: {
        prompt: 'Ferritin is 7 ng/mL, TIBC is 468 µg/dL, MCV is 68 fL, and RDW is 18.8%. Why does an older man with these labs require urgent colonoscopy?',
        options: [
          {
            id: 'diet',
            label: 'Adult men commonly develop iron deficiency from poor dietary intake alone',
            feedback: 'False! Adult men and postmenopausal women lose minimal iron physiologically—new IDA is occult GI bleeding (often right-sided colon cancer) until proven otherwise.',
            ruleOut: ['acd', 'thal', 'sidero']
          },
          {
            id: 'crc',
            label: 'Occult GI blood loss from right-sided colorectal adenocarcinoma needs to be excluded',
            feedback: 'Correct: ascending colon tumors cause chronic silent blood loss that exhausts bone marrow iron stores over months.',
            lead: 'ida_crc',
            ruleOut: ['acd', 'thal', 'sidero']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'ida_crc',
        options: [
          { id: 'ida_crc', short: 'IDA (colon cancer)', label: 'Iron deficiency anemia secondary to occult ascending colon carcinoma', rationale: 'Microcytic hypochromic anemia, elevated RDW, koilonychia/pagophagia, ferritin 7, high TIBC, and positive FOBT/cecal mass.' },
          { id: 'acd', short: 'Anemia of chronic disease', label: 'Anemia of chronic inflammation', rationale: 'Hepcidin traps iron inside macrophages, yielding LOW TIBC and NORMAL/HIGH ferritin—the opposite of this iron panel.' },
          { id: 'thal', short: 'β-Thalassemia minor', label: 'β-Thalassemia trait', rationale: 'Shows normal RDW, normal/elevated ferritin, high RBC count (Mentzer index < 13), and elevated HbA₂.' },
          { id: 'sidero', short: 'Sideroblastic anemia', label: 'Sideroblastic anemia', rationale: 'Defect in protoporphyrin heme synthesis causes IRON OVERLOAD (high ferritin, high serum iron, low TIBC) and ringed sideroblasts.' }
        ]
      },
      mechanism: {
        summary: 'Chronic occult GI bleeding depletes hepatic/macrophage ferritin stores, starving erythroid precursors of iron needed for ferrochelatase to insert Fe²⁺ into protoporphyrin IX.',
        pathway: 'Iron deficiency unfolds sequentially: (1) marrow hemosiderin & serum ferritin fall first; (2) serum iron falls and hepatic transferrin synthesis upregulates (↑ TIBC, ↓ transferrin saturation); (3) normocytic anemia; (4) microcytic hypochromic anemia with wide RDW as new smaller RBCs mix with older normocytes. Reactive thrombocytosis occurs because EPO cross-stimulates megakaryocytes or iron deficiency alters megakaryocyte differentiation.',
        pearl: 'IDA in an adult man or postmenopausal woman = colonoscopy to rule out right-sided colon cancer!',
        sources: ['First Aid (Step 1) — Heme/Onc & GI', 'Robbins Pathologic Basis ch 14 & 17', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-hypertension',
      title: 'Hypertension',
      group: 'Presentations',
      map: 'htnsim',
      subtitle: '31F · Resistant severe HTN, abdominal bruit & beaded renal artery',
      vignette: 'A 31-year-old woman presents for evaluation of refractory hypertension (182/106 mmHg despite amlodipine, hydrochlorothiazide, and labetalol) and throbbing headaches. She has no family history of hypertension and does not smoke.',
      vitals: [
        ['BP', '184/106 mmHg (equal in both arms)', true],
        ['HR', '78 bpm', false],
        ['RR', '14/min', false],
        ['BMI', '22.5 kg/m²', false]
      ],
      exam: [
        'Grade II hypertensive arteriolar narrowing on fundoscopy; no moon facies or striae.',
        'High-pitched systolic-diastolic bruit auscultated 3 cm right of the umbilicus.',
        'Femoral pulses 2+ bilaterally without radial-femoral delay.'
      ],
      progressiveExam: {
        btn: 'Reveal Medication & Palpitation Check',
        label: 'Focused Assessment',
        text: 'No episodic sweating/palpitations; no licorice intake or OCP-induced mild HTN; previously normotensive 3 years ago.'
      },
      branch1: {
        prompt: 'Age < 35 with sudden severe resistant hypertension and an epigastric/flank systolic-diastolic bruit points toward which secondary hypertension cause?',
        options: [
          {
            id: 'coarc',
            label: 'Coarctation of the aorta',
            feedback: 'Coarctation causes upper-extremity hypertension with diminished/delayed femoral pulses (radial-femoral delay), not normal femoral pulses and a lateral abdominal bruit.',
            ruleOut: ['coarc']
          },
          {
            id: 'ras',
            label: 'Renovascular hypertension (renal artery stenosis)',
            feedback: 'Correct! In a young woman without atherosclerosis risk factors, fibromuscular dysplasia (FMD) is the classic cause of renal artery stenosis.',
            lead: 'fmd'
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'Basic Metabolic Panel', cat: 'Serum', result: 'Na⁺ 140 · K⁺ 3.2 mEq/L [L] · Cl⁻ 100 · HCO₃⁻ 28 [H] · Cr 0.9 mg/dL', ref: 'K⁺ 3.5–5.0', flag: 'low', key: true, pearl: 'Secondary hyperaldosteronism wastes K⁺ and H⁺, mimicking Conn syndrome on BMP—renin separates them!' },
        { id: 'raas', name: 'Plasma Renin Activity & Aldosterone', cat: 'Endo', result: 'PRA 12.4 ng/mL/h [H] · Aldosterone 34 ng/dL [H]', ref: 'PRA 0.6–3.0', flag: 'high', key: true, pearl: 'HIGH renin + HIGH aldosterone confirms secondary hyperaldosteronism (unlike primary Conn syndrome where renin is suppressed).' },
        { id: 'cta', name: 'Renal Duplex US & CT Angiography', cat: 'Imaging', result: 'Elevated right renal artery velocity · Alternating stenoses & aneurysms ("string-of-beads") in mid/distal right renal artery', ref: 'Smooth caliber', flag: 'critical', key: true, pearl: 'Classic "string-of-beads" appearance of medial fibroplasia (fibromuscular dysplasia).' },
        { id: 'meta', name: 'Plasma Free Metanephrines', cat: 'Endo', result: 'Normal', ref: 'Normal', flag: 'normal', key: false, pearl: 'Rules out pheochromocytoma.' },
        { id: 'ua', name: 'Urinalysis', cat: 'Urine', result: 'No RBC casts, trace protein', ref: 'Normal', flag: 'normal', key: false, pearl: 'Argues against intrinsic glomerulonephritis.' }
      ],
      branch2: {
        prompt: 'CTA confirms unilateral right renal artery FMD; left renal artery is normal. Why can an ACE inhibitor still be hazardous if bilateral RAS were present?',
        options: [
          {
            id: 'efferent',
            label: 'Angiotensin II maintains efferent arteriolar tone to preserve GFR when afferent flow drops; blocking it bilaterally crashes GFR',
            feedback: 'Correct! In unilateral RAS, ACEi/ARBs can treat BP (while the contralateral kidney maintains clearance), but in bilateral RAS (or solitary kidney), efferent vasodilation precipitates acute renal failure.',
            lead: 'fmd',
            ruleOut: ['conn', 'pheo', 'coarc']
          },
          {
            id: 'afferent',
            label: 'ACE inhibitors constrict the afferent arteriole like NSAIDs',
            feedback: 'NSAIDs constrict the afferent arteriole; ACE inhibitors dilate the EFFERENT arteriole by removing Ang II.',
            ruleOut: ['conn']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'fmd',
        options: [
          { id: 'fmd', short: 'Fibromuscular dysplasia', label: 'Renovascular hypertension due to fibromuscular dysplasia (FMD)', rationale: 'Young woman with resistant HTN, lateral abdominal systolic-diastolic bruit, high renin + high aldosterone, and "string-of-beads" distal renal artery.' },
          { id: 'conn', short: 'Primary aldosteronism', label: 'Primary hyperaldosteronism (Conn syndrome)', rationale: 'Also gives HTN + hypokalemia + metabolic alkalosis, but plasma renin activity is SUPPRESSED (< 0.6), not 12.4.' },
          { id: 'pheo', short: 'Pheochromocytoma', label: 'Pheochromocytoma', rationale: 'Presents with paroxysmal headache/diaphoresis/palpitations and elevated metanephrines, without a renal bruit or string-of-beads.' },
          { id: 'coarc', short: 'Aortic coarctation', label: 'Coarctation of the aorta', rationale: 'Causes weak/delayed femoral pulses and rib notching, whereas femoral pulses here are brisk and symmetric.' }
        ]
      },
      mechanism: {
        summary: 'Medial fibroplasia (the most common subtype of fibromuscular dysplasia) causes alternating fibrous ridges and aneurysmal dilations of the renal artery in young women, starving the kidney of perfusion pressure.',
        pathway: 'Reduced afferent arteriolar stretch and lower macula densa NaCl delivery trigger juxtaglomerular renin hypersecretion → ↑ Angiotensin II (systemic vasoconstriction + efferent arteriolar constriction to defend GFR) → ↑ Aldosterone (cortical collecting duct Na⁺ retention + K⁺/H⁺ wasting). Balloon angioplasty without stenting is typically curative in FMD.',
        pearl: 'Young woman + resistant HTN + abdominal bruit + ↑ renin + ↑ aldosterone + string-of-beads = Fibromuscular Dysplasia.',
        sources: ['First Aid (Step 1) — Renal & Cardio', 'Robbins Pathologic Basis ch 11 & 20', 'Costanzo Physiology ch 4 & 6']
      }
    },

    {
      id: 'case-hypotension',
      title: 'Hypotension',
      group: 'Presentations',
      map: 'shocksim',
      subtitle: '66M · Post-MI hypotension, JVD, muffled heart sounds & pulsus paradoxus',
      vignette: 'A 66-year-old man recovering in the step-down unit 6 days after an anterior STEMI (treated late) develops sudden dizziness, air hunger, and cold clammy skin.',
      vitals: [
        ['BP', '74/48 mmHg', true],
        ['HR', '126 bpm', true],
        ['RR', '26/min', true],
        ['SpO2', '93% on 4L NC', false]
      ],
      exam: [
        'Marked jugular venous distension (JVD to angle of jaw at 45°) that fails to fall with inspiration.',
        'Heart sounds distant and muffled; lungs clear bilaterally (no basilar crackles).',
        'Radial pulse weakens noticeably on deep inspiration.'
      ],
      progressiveExam: {
        btn: 'Reveal Bedside Cuff Maneuver',
        label: 'Pulsus Paradoxus Measurement',
        text: 'Korotkoff sounds first appear at 74 mmHg in expiration and 54 mmHg throughout the cycle → pulsus paradoxus = 20 mmHg (normal < 10 mmHg).'
      },
      branch1: {
        prompt: 'Hypotension + JVD + CLEAR lungs + muffled heart sounds (Beck triad) classifies into which category of shock?',
        options: [
          {
            id: 'cardio',
            label: 'Cardiogenic shock from acute mitral regurgitation (papillary muscle rupture)',
            feedback: 'Acute papillary muscle rupture produces a harsh holosystolic murmur and severe PULMONARY EDEMA (wet crackles), whereas these lungs are clear.',
            ruleOut: ['papillary']
          },
          {
            id: 'obstr',
            label: 'Obstructive shock (pericardial tamponade from ventricular free wall rupture)',
            feedback: 'Correct! Blood fills the stiff pericardial sac 5–14 days post-MI when macrophage phagocytosis softens necrotic myocardium, compressing all four chambers equally.',
            lead: 'tamponade'
          }
        ]
      },
      labs: [
        { id: 'echo', name: 'Bedside Transthoracic Echo (POCUS)', cat: 'Stat', result: 'Large circumferential pericardial effusion with clots · Diastolic collapse of RA and RV · Plethoric IVC', ref: 'No effusion', flag: 'critical', key: true, pearl: 'Diagnostic! Diastolic chamber collapse occurs because intrapericardial pressure exceeds intracardiac filling pressure.' },
        { id: 'ecg', name: '12-Lead ECG', cat: 'Cardio', result: 'Sinus tachycardia · Diffuse low QRS voltage · Beat-to-beat alternating QRS amplitude (electrical alternans)', ref: 'Normal voltage', flag: 'abnormal', key: true, pearl: 'Electrical alternans reflects the heart swinging pendulum-like inside a fluid-filled pericardial sac.' },
        { id: 'swan', name: 'Right Heart Cath / Hemodynamics', cat: 'Hemo', result: 'RA 20 mmHg · RV diastolic 20 mmHg · PAWP 21 mmHg · Cardiac Index 1.5 [L] · SVR 2100 [H]', ref: 'RA 2–6, PAWP 8–12', flag: 'critical', key: true, pearl: 'Equalization of diastolic pressures (RA = RVedp = PAWP ~ 20 mmHg) is the hemodynamic hallmark of cardiac tamponade!' },
        { id: 'lact', name: 'Arterial Lactate & ABG', cat: 'Chem', result: 'Lactate 5.1 mmol/L [H] · pH 7.29', ref: 'Lactate < 2.0', flag: 'high', key: false, pearl: 'Confirms severe tissue hypoperfusion from obstructive low cardiac output.' },
        { id: 'cxr', name: 'Portable Chest X-ray', cat: 'Imaging', result: 'Enlarged globular ("water-bottle") cardiac silhouette · Clear lung fields', ref: 'Normal CTR', flag: 'abnormal', key: false, pearl: 'Clear lungs distinguish tamponade from LV cardiogenic pulmonary edema.' }
      ],
      branch2: {
        prompt: 'Why does systolic BP drop > 10 mmHg during inspiration (pulsus paradoxus) in cardiac tamponade?',
        options: [
          {
            id: 'septal',
            label: 'Increased venous return expands the RV and pushes the interventricular septum LEFTWARD inside the fixed pericardial space, cutting LV preload & stroke volume',
            feedback: 'Correct! Inside a noncompliant fluid-filled pericardium, total cardiac volume is fixed—so inspiratory RV expansion directly compresses the LV, dropping systolic BP > 10 mmHg.',
            lead: 'tamponade',
            ruleOut: ['papillary', 'rvmi', 'pe']
          },
          {
            id: 'vagal',
            label: 'Inspiration triggers a vagal drop in heart rate',
            feedback: 'Tamponade causes reflex tachycardia; pulsus paradoxus is a mechanical ventricular interdependence effect across the interventricular septum.',
            ruleOut: ['rvmi']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis & immediate life-saving step:',
        answer: 'tamponade',
        options: [
          { id: 'tamponade', short: 'Cardiac tamponade', label: 'Obstructive shock due to cardiac tamponade (post-MI free wall rupture) → urgent pericardiocentesis / surgical repair', rationale: 'Day 6 post-MI, Beck triad (hypotension, JVD, muffled heart sounds), clear lungs, pulsus paradoxus 20 mmHg, electrical alternans, and diastolic RV collapse.' },
          { id: 'rvmi', short: 'RV myocardial infarction', label: 'Isolated right ventricular myocardial infarction', rationale: 'Also causes hypotension + JVD + clear lungs (after inferior MI), but shows ST elevations in V4R, NO electrical alternans, and NO large pericardial effusion.' },
          { id: 'papillary', short: 'Papillary muscle rupture', label: 'Acute mitral regurgitation from papillary muscle rupture', rationale: 'Causes flash pulmonary edema (bilateral crackles), a new holosystolic murmur, and giant V waves on PAWP without pericardial effusion.' },
          { id: 'pe', short: 'Massive PE', label: 'Massive pulmonary embolism', rationale: 'Causes RV strain and high RA/PA pressure, but PAWP is normal/low (not equalized at 20 mmHg) and there is no pericardial effusion.' }
        ]
      },
      mechanism: {
        summary: 'Between days 5–14 post-MI, macrophage clearing of necrotic myocardium leaves the ventricular wall maximally weak and prone to free-wall rupture into the pericardial space.',
        pathway: 'Rapid accumulation of blood in the inelastic fibrous pericardium raises intrapericardial pressure until it compresses all cardiac chambers, equalizing diastolic pressures (RA = RVEDP = PAWP). Restricted diastolic filling plunges stroke volume and cardiac output (obstructive shock), triggering sympathetic vasoconstriction (↑ SVR) and tachycardia. During inspiration, negative intrathoracic pressure augments systemic venous return into the RV; because the pericardium prevents outward expansion, the septum bows into the LV, slashing LV stroke volume (pulsus paradoxus > 10 mmHg).',
        pearl: 'Days 5–14 post-MI + Beck triad + pulsus paradoxus + electrical alternans + equalized diastolic pressures = Tamponade (free wall rupture).',
        sources: ['First Aid (Step 1) — Cardiology', 'Costanzo Physiology ch 4', 'Robbins Pathologic Basis ch 12']
      }
    },

    {
      id: 'case-palpitations',
      title: 'Palpitations',
      group: 'Presentations',
      map: 'ecgsim',
      subtitle: '24M · Recurrent abrupt SVT, baseline short PR + delta wave & irregular wide-complex AFib risk',
      vignette: 'A 24-year-old medical student comes to the ED after 40 minutes of sudden-onset racing palpitations ("heart pounding at 190 bpm") and lightheadedness while drinking coffee. He has had brief self-limited episodes since age 16 that sometimes stop when he bears down.',
      vitals: [
        ['BP', '108/70 mmHg', false],
        ['HR', '188 bpm', true],
        ['RR', '18/min', false],
        ['SpO2', '99% RA', false]
      ],
      exam: [
        'Alert, anxious, mildly diaphoretic; rapid regular heart rate without murmurs.',
        'Lungs clear; no thyromegaly or exophthalmos.'
      ],
      progressiveExam: {
        btn: 'Reveal Prior Baseline ECG From Clinic',
        label: 'Prior Sinus-Rhythm ECG',
        text: 'Last year’s sports physical ECG showed sinus rhythm at 68 bpm with a short PR interval (98 ms) and a slurred initial upstroke of the QRS complex (delta wave).'
      },
      branch1: {
        prompt: 'What is the anatomic substrate connecting the atrium and ventricle in this patient’s baseline ECG?',
        options: [
          {
            id: 'av_dual',
            label: 'Dual slow/fast pathways inside the AV node (AVNRT)',
            feedback: 'AVNRT causes regular narrow-complex SVT, but baseline sinus ECG in AVNRT has a NORMAL PR interval and NO delta wave.',
            ruleOut: ['avnrt']
          },
          {
            id: 'kent',
            label: 'An accessory myocardial atrioventricular pathway bypassing the AV node (Bundle of Kent / WPW)',
            feedback: 'Correct! During sinus rhythm, impulses conduct faster down the Bundle of Kent than through the slow AV node, pre-exciting the ventricle (short PR + delta wave).',
            lead: 'wpw'
          }
        ]
      },
      labs: [
        { id: 'ecg_now', name: '12-Lead ECG (Current Tachycardia)', cat: 'Cardio', result: 'Regular narrow-complex tachycardia at 188 bpm · Retrograde P waves after QRS (orthodromic AVRT)', ref: 'Normal sinus 60–100', flag: 'critical', key: true, pearl: 'In orthodromic AVRT, impulse travels anterograde down the AV node (narrow QRS) and retrograde up the Bundle of Kent.' },
        { id: 'ecg_base', name: 'Post-Conversion Sinus ECG', cat: 'Cardio', result: 'Sinus rhythm 72 bpm · PR 98 ms [L] · Slurred QRS upstroke (delta wave)', ref: 'PR 120–200 ms', flag: 'abnormal', key: true, pearl: 'Pre-excitation pattern confirms Wolff-Parkinson-White syndrome.' },
        { id: 'lytes', name: 'BMP, Mg²⁺ & TSH', cat: 'Chem', result: 'K⁺ 4.2 · Mg²⁺ 2.1 · TSH 1.6 mIU/L', ref: 'Normal', flag: 'normal', key: false, pearl: 'Rules out thyrotoxicosis and electrolyte triggers.' },
        { id: 'trop', name: 'Serum Troponin I', cat: 'Cardio', result: '< 0.01 ng/mL', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes acute myocardial injury.' },
        { id: 'ep', name: 'Electrophysiology Study (Outpatient)', cat: 'Proc', result: 'Left lateral accessory pathway mapped → cured with radiofrequency catheter ablation', ref: 'Normal AV conduction', flag: 'normal', key: false, pearl: 'Catheter ablation of the Bundle of Kent is definitive curative therapy.' }
      ],
      branch2: {
        prompt: 'CRITICAL SAFETY CHECK: What happens if a WPW patient develops ATRIAL FIBRILLATION (irregularly irregular WIDE-complex tachycardia) and you give IV verapamil, diltiazem, adenosine, or digoxin?',
        options: [
          {
            id: 'safe',
            label: 'The AV node blocker safely slows the ventricular rate to 80 bpm',
            feedback: 'Lethal error! In pre-excited AFib, blocking the AV node removes its protective delay and forces all 400+ atrial impulses down the accessory pathway → ventricular fibrillation!',
            ruleOut: ['avnrt', 'vtach', 'afib_lone']
          },
          {
            id: 'vfib',
            label: 'Blocking the AV node channels chaotic atrial impulses preferentially down the Bundle of Kent → degenerates into ventricular fibrillation (use procainamide or cardioversion instead)',
            feedback: 'Correct! Regular narrow orthodromic AVRT can use vagal/adenosine, but IRREGULAR WIDE pre-excited AFib requires procainamide (blocks Kent pathway) or synchronized DC cardioversion—NEVER AV nodal blockers.',
            lead: 'wpw',
            ruleOut: ['avnrt', 'vtach', 'afib_lone']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'wpw',
        options: [
          { id: 'wpw', short: 'Wolff-Parkinson-White', label: 'Wolff-Parkinson-White (WPW) syndrome (orthodromic AVRT)', rationale: 'Abrupt SVT responsive to vagal maneuvers plus baseline short PR (< 120 ms) and slurred QRS delta wave from a Bundle of Kent.' },
          { id: 'avnrt', short: 'AVNRT', label: 'AV nodal re-entrant tachycardia (AVNRT)', rationale: 'Causes regular narrow SVT, but baseline sinus ECG lacks a short PR and delta wave.' },
          { id: 'afib_lone', short: 'Lone atrial fibrillation', label: 'Lone atrial fibrillation', rationale: 'Irregularly irregular rhythm with absent P waves, whereas his current tachycardia is regular at 188 bpm with baseline delta waves.' },
          { id: 'vtach', short: 'Ventricular tachycardia', label: 'Monomorphic ventricular tachycardia', rationale: 'Wide-complex tachycardia (> 120 ms) with AV dissociation, typically in structural heart disease.' }
        ]
      },
      mechanism: {
        summary: 'Wolff-Parkinson-White syndrome is caused by a congenital accessory muscular bridge (Bundle of Kent) between atrium and ventricle that lacks the physiological decremental delay of the AV node.',
        pathway: 'In sinus rhythm, atrial depolarization rushes down the Bundle of Kent prematurely (short PR < 120 ms) and slowly spreads cell-to-cell into adjacent ventricular myocardium (slurred delta wave) before normal His-Purkinje activation finishes the QRS. A premature atrial beat can catch one limb refractory and establish a macro-reentrant circuit (most often anterograde down AV node → retrograde up Kent = narrow regular orthodromic AVRT). If AFib occurs, AV nodal blockers (ABCD: Adenosine, β-blockers, CCBs, Digoxin) can precipitate VF by funneling impulses directly down the accessory tract.',
        pearl: 'WPW in sinus = short PR + delta wave. If WPW + AFib (irregularly irregular wide QRS) → Procainamide or Cardioversion, NEVER AV nodal blockers!',
        sources: ['First Aid (Step 1) — Cardiology', 'Katzung Pharmacology ch 14', 'Costanzo Physiology ch 4']
      }
    },

    {
      id: 'case-chronic-cough',
      title: 'Chronic Cough',
      group: 'Presentations',
      map: 'lungdz',
      subtitle: '29F · Dry cough, bilateral hilar adenopathy, erythema nodosum & hypercalcemia',
      vignette: 'A 29-year-old Black woman presents with 4 months of a nonproductive cough, mild exertional dyspnea, fatigue, and tender red bumps on both shins. She has never smoked and works as a librarian.',
      vitals: [
        ['BP', '118/74 mmHg', false],
        ['HR', '82 bpm', false],
        ['RR', '18/min', false],
        ['SpO2', '96% RA', false]
      ],
      exam: [
        'Tender, warm, poorly demarcated erythematous nodules on both anterior shins (erythema nodosum).',
        'Slit-lamp exam ordered for mild eye redness reveals anterior uveitis.',
        'Fine dry inspiratory crackles bilaterally; no wheezing or clubbing.'
      ],
      progressiveExam: {
        btn: 'Reveal Occupational & Travel History',
        label: 'Focused Exposure History',
        text: 'Born in Georgia; no TB contacts, no bird/mold exposure, no asbestos/silica work, no ACE inhibitor use.'
      },
      branch1: {
        prompt: 'Chronic dry cough + erythema nodosum + anterior uveitis in a young woman points toward which systemic process?',
        options: [
          {
            id: 'copd_asthma',
            label: 'Obstructive airway disease (asthma or chronic bronchitis)',
            feedback: 'Asthma/COPD do not explain erythema nodosum, anterior uveitis, or systemic granulomatous manifestations.',
            ruleOut: ['tb']
          },
          {
            id: 'granuloma',
            label: 'Systemic granulomatous interstitial lung disease (sarcoidosis vs TB/endemic mycosis)',
            feedback: 'Correct: Erythema nodosum with bilateral hilar adenopathy favors sarcoidosis. Löfgren syndrome is erythema nodosum, bilateral hilar adenopathy, and arthritis or fever. Uveitis is a separate sarcoid finding, not part of Löfgren. Uveitis with parotid enlargement, facial palsy, and fever is Heerfordt syndrome. Tuberculosis and fungal infection still need to be excluded before steroids.',
            lead: 'sarcoid'
          }
        ]
      },
      labs: [
        { id: 'cxr', name: 'Chest X-ray & High-Res Chest CT', cat: 'Imaging', result: 'Symmetric bilateral hilar & right paratracheal lymphadenopathy + upper-lobe reticular opacities', ref: 'Clear hila', flag: 'critical', key: true, pearl: 'Symmetric bilateral hilar adenopathy ("potato nodes") is the classic radiographic hallmark of pulmonary sarcoidosis.' },
        { id: 'pft', name: 'Pulmonary Function Tests', cat: 'Resp', result: 'FVC 66% pred [L] · TLC 68% pred [L] · FEV₁/FVC 86% [H/N] · DLCO 62% pred [L]', ref: 'FVC/TLC > 80%', flag: 'abnormal', key: true, pearl: 'Classic restrictive lung disease pattern with reduced diffusing capacity (interstitial thickening).' },
        { id: 'ca', name: 'Serum Calcium, PTH & Vitamin D', cat: 'Chem', result: 'Ca²⁺ 11.7 mg/dL [H] · PTH 8 pg/mL [L] · 1,25-(OH)₂ Vit D 98 pg/mL [H] · ACE 92 U/L [H]', ref: 'Ca²⁺ 8.5–10.2', flag: 'high', key: true, pearl: 'Activated epithelioid macrophages inside granulomas express ectopic 1α-hydroxylase (CYP27B1) without PTH feedback, causing hypercalcemia!' },
        { id: 'biopsy', name: 'Endobronchial / Transbronchial Biopsy', cat: 'Path', result: 'Tightly clustered NON-caseating epithelioid granulomas with Schaumann & asteroid bodies · AFB & GMS stains negative', ref: 'Normal lung', flag: 'critical', key: true, pearl: 'Non-caseating granulomas with negative infectious stains confirm sarcoidosis (a diagnosis of exclusion).' },
        { id: 'tb', name: 'QuantiFERON-TB Gold & Histoplasma Urine Ag', cat: 'ID', result: 'Negative', ref: 'Negative', flag: 'normal', key: false, pearl: 'Crucial before starting systemic glucocorticoids!' }
      ],
      branch2: {
        prompt: 'Why is 1,25-(OH)₂ Vitamin D elevated while PTH is suppressed in this patient?',
        options: [
          {
            id: 'mac_1a',
            label: 'Epithelioid macrophages inside granulomas autonomously express 1α-hydroxylase',
            feedback: 'Correct! Macrophage 1α-hydroxylase ignores normal PTH/FGF23 regulation, converting 25-OH-D to active calcitriol → hypercalcemia + suppressed PTH.',
            lead: 'sarcoid',
            ruleOut: ['tb', 'ipf', 'hp']
          },
          {
            id: 'pthrp',
            label: 'Tumor secretion of PTH-related peptide (PTHrP)',
            feedback: 'PTHrP suppresses BOTH PTH and 1,25-(OH)₂ Vitamin D (seen in squamous cell lung cancer, not sarcoidosis).',
            ruleOut: ['ipf']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'sarcoid',
        options: [
          { id: 'sarcoid', short: 'Sarcoidosis', label: 'Pulmonary & systemic sarcoidosis', rationale: 'Young Black woman with dry cough, bilateral hilar adenopathy, erythema nodosum, anterior uveitis, restrictive PFTs, high 1,25-(OH)₂D hypercalcemia, and non-caseating granulomas.' },
          { id: 'tb', short: 'Tuberculosis', label: 'Pulmonary tuberculosis', rationale: 'Produces CASEATING granulomas with positive AFB/QuantiFERON and unilateral/apical cavitary disease rather than symmetric bilateral hilar adenopathy.' },
          { id: 'ipf', short: 'Idiopathic pulmonary fibrosis', label: 'Idiopathic pulmonary fibrosis (IPF)', rationale: 'Affects older adults (> 60) with basal/subpleural honeycombing, clubbing, and NO hilar adenopathy, uveitis, or granulomas.' },
          { id: 'hp', short: 'Hypersensitivity pneumonitis', label: 'Hypersensitivity pneumonitis', rationale: 'Linked to organic antigen exposure (birds/farmer’s hay) with poorly formed granulomas, without symmetric hilar nodes or uveitis.' }
        ]
      },
      mechanism: {
        summary: 'Sarcoidosis is an idiopathic CD4⁺ Th1-mediated multisystem granulomatous disorder featuring non-caseating granulomas predominantly in lungs, mediastinal nodes, skin, and eyes.',
        pathway: 'An unknown inhaled antigen triggers alveolar macrophages and CD4⁺ Th1 cells to release IL-12, IFN-γ, and TNF-α, assembling compact epithelioid non-caseating granulomas. Interstitial granulomas stiffen lung compliance (↓ FVC, ↓ TLC, preserved/high FEV₁/FVC) and thicken the alveolar-capillary membrane (↓ DLCO). Activated granuloma macrophages autonomously express 1α-hydroxylase, generating excess 1,25-(OH)₂ Vitamin D and hypercalcemia/hypercalciuria. Systemic corticosteroids are first-line when symptomatic/organ-threatening.',
        pearl: 'Non-caseating granulomas + bilateral hilar adenopathy + uveitis + erythema nodosum + ↑ ACE + ↑ 1,25-(OH)₂ Vit D hypercalcemia = Sarcoidosis.',
        sources: ['First Aid (Step 1) — Pulm', 'Robbins Pathologic Basis ch 15', 'Harrison Principles of Internal Medicine']
      }
    }
  );

  // ── PRESENTATIONS (15–27 of 27) ───────────────────────────────────────
  CASES.push(
    {
      id: 'case-polyuria-presentation',
      title: 'Polyuria (Metabolic Presentation)',
      group: 'Presentations',
      map: 'pancreas',
      subtitle: '15M · Polyuria, weight loss, abdominal pain, Kussmaul breathing & total-body K⁺ deficit',
      vignette: 'A 15-year-old previously healthy boy presents to the ED with 3 weeks of worsening daytime frequency, nocturia, intense thirst, and a 5-kg weight loss despite eating constantly. Over the last 24 hours he developed nausea, diffuse abdominal pain, and rapid deep breathing.',
      vitals: [
        ['BP', '96/58 mmHg', true],
        ['HR', '122 bpm', true],
        ['RR', '30/min (deep)', true],
        ['T', '37.1 °C', false]
      ],
      exam: [
        'Dry mucous membranes, sunken eyes, prolonged capillary refill (3 s); sweet fruity odor on breath.',
        'Deep, rapid Kussmaul respirations; lungs clear bilaterally.',
        'Diffuse abdominal tenderness without rebound or guarding.'
      ],
      progressiveExam: {
        btn: 'Reveal Recent Trigger & Family History',
        label: 'Focused History',
        text: 'Had a mild viral URI 4 weeks ago; maternal aunt has Hashimoto thyroiditis. No lithium or diuretic use.'
      },
      branch1: {
        prompt: 'Polyuria + polydipsia + weight loss + hyperphagia + Kussmaul tachypnea + abdominal pain points toward which emergency?',
        options: [
          {
            id: 'di_only',
            label: 'Central diabetes insipidus',
            feedback: 'Central DI causes pure water diuresis without weight loss despite hyperphagia, abdominal pain, fruity breath, or Kussmaul metabolic acidosis.',
            ruleOut: ['di']
          },
          {
            id: 'dka',
            label: 'Osmotic diuresis & ketoacidosis (new-onset Type 1 Diabetes Mellitus / DKA)',
            feedback: 'Correct: glycosuria exceeds renal SGLT2 Tm (~300–350 mg/min), dragging water and electrolytes into urine while absolute insulin deficiency drives uncontrolled ketogenesis.',
            lead: 'dka'
          }
        ]
      },
      labs: [
        { id: 'glu', name: 'Point-of-Care Glucose & VBG', cat: 'Stat', result: 'Glucose 492 mg/dL · pH 7.12 · PCO₂ 22 mmHg · HCO₃⁻ 8 mEq/L', ref: 'Glu 70–100, pH 7.35–7.45', flag: 'critical', key: true, pearl: 'Severe high-anion-gap metabolic acidosis with respiratory compensation (Winter’s expected PCO₂ = 1.5(8)+8 = 20 ± 2).' },
        { id: 'bmp', name: 'Basic Metabolic Panel', cat: 'Serum', result: 'Na⁺ 130 (corrected ~136) · K⁺ 5.4 mEq/L · Cl⁻ 95 · HCO₃⁻ 8 · AG 27 · BUN 28 · Cr 1.3', ref: 'AG 8–12', flag: 'critical', key: true, pearl: 'TRAP! Measured serum K⁺ is 5.4 due to transcellular H⁺/K⁺ exchange and lack of insulin—yet TOTAL BODY K⁺ is severely depleted from osmotic diuresis!' },
        { id: 'ket', name: 'Serum β-Hydroxybutyrate & Urinalysis', cat: 'Chem', result: 'β-Hydroxybutyrate 6.8 mmol/L [H] · UA: 4+ glucose, 3+ acetoacetate ketones', ref: 'β-HB < 0.4', flag: 'critical', key: true, pearl: 'β-Hydroxybutyrate is the predominant ketoacid in DKA (note: nitroprusside urine dipsticks detect acetoacetate, not β-HB).' },
        { id: 'ab', name: 'GAD65 & IA-2 Autoantibodies', cat: 'Immune', result: 'Both strongly positive', ref: 'Negative', flag: 'abnormal', key: false, pearl: 'Confirms autoimmune β-cell destruction (Type 1A diabetes).' },
        { id: 'lip', name: 'Serum Lipase', cat: 'Chem', result: '42 U/L', ref: '10–140 U/L', flag: 'normal', key: false, pearl: 'Normal lipase excludes acute pancreatitis (though DKA itself causes abdominal pain and mild nonspecific amylase/lipase bumps).' }
      ],
      branch2: {
        prompt: 'Serum K⁺ is 5.4 mEq/L, glucose is 492 mg/dL, and pH is 7.12. What is the correct fluid-insulin-potassium sequence?',
        options: [
          {
            id: 'ins_now',
            label: 'Push IV insulin bolus immediately without fluids or potassium monitoring',
            feedback: 'Caution! IV insulin drives K⁺ rapidly back into cells alongside falling extracellular osmotic drag, risking sudden hypokalemia and fatal arrhythmia if K⁺ drops < 3.3!',
            ruleOut: ['di', 'hhs', 'aka']
          },
          {
            id: 'fluids_first',
            label: 'Isotonic 0.9% NaCl fluid resuscitation first → continuous IV regular insulin (once K⁺ ≥ 3.3) → add KCl once K⁺ < 5.2 and patient urinates',
            feedback: 'Correct! Restoring intravascular volume lowers counter-regulatory hormones and glucose even before insulin, and adding K⁺ prevents insulin-induced hypokalemic arrest.',
            lead: 'dka',
            ruleOut: ['di', 'hhs', 'aka']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'dka',
        options: [
          { id: 'dka', short: 'Diabetic ketoacidosis', label: 'Diabetic ketoacidosis (new-onset Type 1 Diabetes Mellitus)', rationale: 'Adolescent with polyuria/polydipsia/weight loss, glucose 492, pH 7.12, AG 27, elevated β-hydroxybutyrate, Kussmaul respirations, and total-body K⁺ depletion.' },
          { id: 'hhs', short: 'HHS', label: 'Hyperosmolar hyperglycemic state (HHS)', rationale: 'Typically older Type 2 DM patients with glucose > 600 mg/dL, serum Osm > 320, minimal ketosis, and pH > 7.30.' },
          { id: 'aka', short: 'Alcoholic ketoacidosis', label: 'Alcoholic ketoacidosis', rationale: 'Presents with low/normal glucose in chronic alcohol use after binge/starvation, not glucose 492 with 4+ glycosuria.' },
          { id: 'di', short: 'Diabetes insipidus', label: 'Diabetes insipidus', rationale: 'Dilute urine without glycosuria, ketonemia, or high-anion-gap metabolic acidosis.' }
        ]
      },
      mechanism: {
        summary: 'T-cell–mediated autoimmune destruction of pancreatic β-cells produces absolute insulin deficiency plus unopposed glucagon excess, triggering simultaneous osmotic diuresis and hepatic ketogenesis.',
        pathway: 'Without insulin, skeletal muscle/adipose GLUT4 translocation fails → severe hyperglycemia exceeds proximal tubular SGLT2 capacity (~180–200 mg/dL threshold), causing osmotic polyuria and dehydration. Unopposed glucagon + catecholamines activate hormone-sensitive lipase → free fatty acids flood hepatocyte mitochondria; low malonyl-CoA unlocks CPT-1 → acetyl-CoA condenses via HMG-CoA synthase-2 into acetoacetate and β-hydroxybutyrate (HAGMA → Kussmaul breathing). Lack of insulin + acidemia shift K⁺ out of cells despite massive urinary K⁺ losses.',
        pearl: 'In DKA, serum K⁺ looks high/normal, but TOTAL BODY K⁺ is depleted—always check K⁺ before starting insulin and add K⁺ once < 5.2!',
        sources: ['First Aid (Step 1) — Endocrine', 'Robbins Pathologic Basis ch 24', 'Marks Basic Medical Biochemistry ch 30']
      }
    },

    {
      id: 'case-fatigue',
      title: 'Fatigue',
      group: 'Presentations',
      map: 'tftsim',
      subtitle: '43F · Cold intolerance, bradycardia, delayed DTR relaxation & high LDL',
      vignette: 'A 43-year-old woman presents with 7 months of worsening fatigue, sleeping 11 hours a day, cold intolerance, dry coarse hair, constipation, heavy prolonged menstrual bleeding, and a 5-kg weight gain despite poor appetite.',
      vitals: [
        ['BP', '132/88 mmHg (narrow pulse pressure)', false],
        ['HR', '52 bpm', true],
        ['RR', '14/min', false],
        ['T', '36.0 °C', false]
      ],
      exam: [
        'Mild periorbital puffiness without exophthalmos; cool, dry doughy skin; outer third of eyebrows thinned.',
        'Symmetric, painless, firm, diffusely enlarged thyroid gland (goiter).',
        'Normal strength, but Achilles deep tendon reflexes show a markedly prolonged relaxation ("hung-up") phase.'
      ],
      progressiveExam: {
        btn: 'Reveal Comorbidity & Medication Check',
        label: 'Focused History',
        text: 'No lithium or amiodarone use; no neck irradiation; has celiac disease diagnosed 5 years ago.'
      },
      branch1: {
        prompt: 'Fatigue + bradycardia + delayed DTR relaxation + menorrhagia + firm painless goiter prioritizes testing which axis first?',
        options: [
          {
            id: 'thyroid',
            label: 'Serum TSH + Free T4 (thyroid axis)',
            feedback: 'Correct: TSH is the most sensitive first-line screen; pairing with Free T4 separates primary hypothyroidism (↑ TSH, ↓ FT4) from central hypothyroidism (↓/N TSH, ↓ FT4).',
            lead: 'hashimoto'
          },
          {
            id: 'cortisol',
            label: 'Random afternoon cortisol alone',
            feedback: 'Adrenal insufficiency causes weight LOSS, hypotension, and hyperpigmentation—here she has weight gain, bradycardia, goiter, and hung-up reflexes.',
            ruleOut: ['central']
          }
        ]
      },
      labs: [
        { id: 'tsh', name: 'Serum TSH & Free T4', cat: 'Endo', result: 'TSH 48 mIU/L [H] · Free T4 0.38 ng/dL [L]', ref: 'TSH 0.4–4.0, FT4 0.8–1.8', flag: 'critical', key: true, pearl: 'High TSH + low Free T4 confirms primary thyroid gland failure.' },
        { id: 'ab', name: 'Anti-TPO & Anti-Thyroglobulin Antibodies', cat: 'Immune', result: 'Anti-TPO 840 IU/mL (strongly positive) · Anti-Tg positive', ref: '< 35 IU/mL', flag: 'critical', key: true, pearl: 'Confirms Hashimoto (chronic autoimmune) thyroiditis.' },
        { id: 'lipids', name: 'Fasting Lipid Panel', cat: 'Chem', result: 'Total Cholesterol 296 mg/dL · LDL 212 mg/dL · TG 180', ref: 'LDL < 100', flag: 'high', key: false, pearl: 'Hypothyroidism downregulates hepatic LDL receptors, causing reversible secondary hypercholesterolemia!' },
        { id: 'cbc_bmp', name: 'CBC & Basic Metabolic Panel', cat: 'Serum', result: 'Hb 10.5 g/dL (MCV 88) · Na⁺ 132 mEq/L [L] · CK 340 U/L [H]', ref: 'Na⁺ 135–145', flag: 'abnormal', key: false, pearl: 'Hypothyroidism causes mild euvolemic hyponatremia (impaired free-water clearance) and mild CK elevation.' },
        { id: 'fna', name: 'Thyroid Ultrasound / Biopsy Note', cat: 'Path', result: 'Diffuse heterogeneous enlargement; biopsy (if done) shows dense lymphocytic infiltrate, germinal centers & Hürthle cells', ref: 'Normal homogeneous gland', flag: 'abnormal', key: false, pearl: 'Increased risk of primary thyroid B-cell lymphoma (MALT/DLBCL) if a chronic Hashimoto goiter suddenly enlarges rapidly.' }
      ],
      branch2: {
        prompt: 'TSH is 48 mIU/L, Free T4 is 0.38 ng/dL, and Anti-TPO is positive. Why is her LDL 212 mg/dL?',
        options: [
          {
            id: 'ldl_rec',
            label: 'Thyroid hormone is needed to upregulate hepatic LDL receptor transcription; deficiency stalls LDL clearance',
            feedback: 'Correct! Treating with levothyroxine restores hepatic LDL receptors and normalizes lipids—always check TSH before starting a statin for unexplained hyperlipidemia.',
            lead: 'hashimoto',
            ruleOut: ['central', 'subacute', 'iodine']
          },
          {
            id: 'lpl',
            label: 'Autoantibodies directly bind ApoB-100 in plasma',
            feedback: 'Anti-TPO targets thyroid peroxidase in thyroid follicles, not lipoproteins.',
            ruleOut: ['subacute']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'hashimoto',
        options: [
          { id: 'hashimoto', short: 'Hashimoto thyroiditis', label: 'Primary hypothyroidism due to Hashimoto thyroiditis', rationale: 'Classic hypothyroid symptoms, hung-up DTRs, firm painless goiter, TSH 48, low FT4, positive anti-TPO, and secondary hypercholesterolemia/hyponatremia.' },
          { id: 'central', short: 'Central hypothyroidism', label: 'Secondary (pituitary) hypothyroidism', rationale: 'Shows LOW or inappropriately normal TSH alongside low Free T4 and lacks anti-TPO goiter.' },
          { id: 'subacute', short: 'Subacute (de Quervain) thyroiditis', label: 'Subacute granulomatous thyroiditis', rationale: 'Presents after a viral URI with a exquisitely TENDER goiter, high ESR, and transient thyrotoxicosis first.' },
          { id: 'iodine', short: 'Wolff-Chaikoff effect', label: 'Iodine-induced hypothyroidism', rationale: 'Triggered by acute excess iodine load (e.g., amiodarone/contrast) without strong anti-TPO autoimmune history.' }
        ]
      },
      mechanism: {
        summary: 'Hashimoto thyroiditis is an autoimmune destruction of thyroid follicles driven by CD8⁺ cytotoxic T cells, Th1 cytokines, and anti-TPO / anti-thyroglobulin antibodies (associated with HLA-DR3/DR5 and other autoimmune diseases).',
        pathway: 'Loss of T3/T4 drops basal metabolic rate, β-adrenergic receptor expression (bradycardia, narrow pulse pressure), sarcoplasmic reticulum Ca²⁺-ATPase activity in muscle (delayed "hung-up" relaxation of DTRs), and hepatic LDL receptor expression (high LDL). Accumulation of hydrophilic glycosaminoglycans (hyaluronic acid) in dermis causes non-pitting myxedema. Treat with oral levothyroxine (T4); check steady-state TSH after 6 weeks (half-life ~7 days).',
        pearl: 'Check TSH before treating unexplained hyperlipidemia, hyponatremia, or menorrhagia; rapid painless growth of a chronic Hashimoto goiter = rule out thyroid lymphoma.',
        sources: ['First Aid (Step 1) — Endocrine', 'Robbins Pathologic Basis ch 24', 'Costanzo Physiology ch 9']
      }
    },

    {
      id: 'case-lymphadenopathy',
      title: 'Lymphadenopathy',
      group: 'Presentations',
      map: 'bcellsim',
      subtitle: '26F · Painless supraclavicular node, B symptoms, alcohol-induced pain & mediastinal mass',
      vignette: 'A 26-year-old woman presents with a 3-month history of a firm, painless lump above her left collarbone, drenching night sweats soaking her sheets, a 7-kg unintentional weight loss, and severe generalized itching.',
      vitals: [
        ['BP', '114/70 mmHg', false],
        ['HR', '92 bpm', false],
        ['RR', '16/min', false],
        ['T', '38.3 °C (Pel-Ebstein pattern)', true]
      ],
      exam: [
        'Two firm, rubbery, nontender 2.5-cm lymph nodes in the left supraclavicular fossa.',
        'No tonsillar exudates; no hepatosplenomegaly; skin shows excoriations without primary rash.'
      ],
      progressiveExam: {
        btn: 'Reveal Characteristic Trigger Clue',
        label: 'Focused History',
        text: 'Patient volunteers that her left collarbone mass throbs with sharp aching pain within 15 minutes of drinking a glass of wine.'
      },
      branch1: {
        prompt: 'Painless supraclavicular adenopathy + B symptoms + alcohol-induced nodal pain points toward which malignancy?',
        options: [
          {
            id: 'reactive',
            label: 'Reactive viral lymphadenitis (EBV infectious mononucleosis)',
            feedback: 'Mono causes painful posterior cervical nodes, pharyngitis, atypical lymphocytosis, and splenomegaly—not firm painless supraclavicular nodes lasting 3 months with alcohol pain.',
            ruleOut: ['ebv']
          },
          {
            id: 'hodgkin',
            label: 'Hodgkin lymphoma (evaluate with excisional lymph node biopsy)',
            feedback: 'Correct! Contiguous nodal spread, young woman, B symptoms, pruritus, and alcohol-induced nodal pain are classic for Hodgkin lymphoma (especially nodular sclerosis subtype).',
            lead: 'hl'
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC, ESR & LDH', cat: 'Heme', result: 'WBC 11.2k (eosinophils 9%, lymphocytes 12%) · Hb 11.1 · ESR 74 mm/h [H] · LDH 320 U/L [H]', ref: 'ESR < 20', flag: 'abnormal', key: false, pearl: 'Eosinophilia (from IL-5 secreted by Reed-Sternberg cells) + lymphopenia + elevated ESR.' },
        { id: 'ct', name: 'Chest X-ray & CT Chest/Abd/Pelvis', cat: 'Imaging', result: '7.5-cm anterior mediastinal mass + contiguous left supraclavicular and paratracheal lymphadenopathy', ref: 'Clear mediastinum', flag: 'critical', key: true, pearl: 'Anterior mediastinal mass in a young woman is classic for Nodular Sclerosis Hodgkin lymphoma ("the 4 Ts": Thymoma, Teratoma, Thyroid, Terrible lymphoma).' },
        { id: 'bx', name: 'Excisional Lymph Node Biopsy', cat: 'Path', result: 'Broad collagen bands dividing lymphoid nodules · Lacunar & classic binucleated Reed-Sternberg cells ("owl’s eyes")', ref: 'Normal node architecture', flag: 'critical', key: true, pearl: 'Always perform an EXCISIONAL biopsy (not fine-needle aspiration) so nodal architecture and collagen bands can be seen!' },
        { id: 'ihc', name: 'Immunohistochemistry', cat: 'Path', result: 'RS cells: CD15⁺ · CD30⁺ · PAX5 (weak) · CD45⁻ · CD20⁻', ref: 'Reactive B cells CD20⁺/CD45⁺', flag: 'critical', key: true, pearl: 'CD15⁺ / CD30⁺ Reed-Sternberg cells distinguish classic Hodgkin lymphoma from Non-Hodgkin lymphomas.' },
        { id: 'mono', name: 'Monospot & HIV Screen', cat: 'ID', result: 'Negative', ref: 'Negative', flag: 'normal', key: false, pearl: 'Rules out acute EBV mononucleosis and HIV-associated lymphadenopathy.' }
      ],
      branch2: {
        prompt: 'Why are eosinophils elevated (9%) and fibrotic collagen bands present despite Reed-Sternberg cells making up < 2% of the tumor mass?',
        options: [
          {
            id: 'cytokine',
            label: 'Reed-Sternberg cells secrete IL-5, TGF-β, and TNF/chemokines that recruit reactive eosinophils, lymphocytes, and fibroblasts',
            feedback: 'Correct: classic Hodgkin lymphoma is mostly a cytokine-driven reactive inflammatory infiltrate orchestrated by neoplastic germinal-center B-cell-derived RS cells.',
            lead: 'hl',
            ruleOut: ['nhl', 'tb', 'ebv']
          },
          {
            id: 'clonal_eo',
            label: 'All eosinophils and fibroblasts are malignant clones derived from the same BCR-ABL stem cell',
            feedback: 'Eosinophils and fibroblasts in Hodgkin lymphoma are polyclonal reactive bystanders summoned by RS cytokines (unlike CML).',
            ruleOut: ['nhl']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'hl',
        options: [
          { id: 'hl', short: 'Hodgkin lymphoma (NS)', label: 'Classic Hodgkin lymphoma — Nodular Sclerosis subtype', rationale: 'Young woman with painless supraclavicular node, B symptoms, alcohol-induced pain, anterior mediastinal mass, collagen bands, lacunar cells, and CD15⁺/CD30⁺ Reed-Sternberg cells.' },
          { id: 'nhl', short: 'Diffuse large B-cell lymphoma', label: 'Non-Hodgkin lymphoma (DLBCL)', rationale: 'Sheets of large CD20⁺/CD45⁺ malignant B cells lacking CD15⁺/CD30⁺ Reed-Sternberg cells, more often extranodal and non-contiguous.' },
          { id: 'tb', short: 'Tuberculous scrofula', label: 'Tuberculous lymphadenitis (scrofula)', rationale: 'Shows caseating granulomas with AFB positivity, not CD15⁺/CD30⁺ Reed-Sternberg cells.' },
          { id: 'ebv', short: 'Infectious mononucleosis', label: 'EBV infectious mononucleosis', rationale: 'Acute self-limited pharyngitis with atypical CD8⁺ T cells and positive Monospot.' }
        ]
      },
      mechanism: {
        summary: 'Classic Hodgkin lymphoma arises from crippled germinal-center B cells that avoid apoptosis (often via NF-κB activation) and transform into binucleated/multinucleated Reed-Sternberg cells (CD15⁺, CD30⁺).',
        pathway: 'Although RS cells represent a small fraction of the node, they flood the microenvironment with IL-5 (eosinophilia), TGF-β (broad collagen fibrosis bands in Nodular Sclerosis), and IL-1/IL-6/TNF-α (constitutional B symptoms: fever > 38°C, night sweats, > 10% weight loss). RS cells in Nodular Sclerosis contract in formalin fixation to sit inside clear spaces ("lacunar cells"). ABVD chemotherapy carries high cure rates.',
        pearl: 'CD15⁺/CD30⁺ "owl-eye" RS cells + young female + anterior mediastinal mass + alcohol-painful node = Nodular Sclerosis Hodgkin Lymphoma.',
        sources: ['First Aid (Step 1) — Heme/Onc', 'Robbins Pathologic Basis ch 13', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-electrolyte-abnormalities',
      title: 'Electrolyte Abnormalities',
      group: 'Presentations',
      map: 'pthsim',
      subtitle: '57M · Hypercalcemia, hypophosphatemia, nephrolithiasis & Ca:Cr clearance > 0.02',
      vignette: 'A 57-year-old man is referred after a routine chemistry panel showed Ca²⁺ 12.4 mg/dL. He admits to 6 months of constipation, mild polyuria, vague aching in his shins, low mood, and passing two kidney stones over the past year.',
      vitals: [
        ['BP', '138/84 mmHg', false],
        ['HR', '76 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Mildly dry mucous membranes; normal neck palpation (no palpable neck mass).',
        'Normal cardiopulmonary and abdominal exam; intact strength and cognition.'
      ],
      progressiveExam: {
        btn: 'Reveal Medication & Family Screening Check',
        label: 'Focused History',
        text: 'Takes no thiazides, lithium, or calcium/vitamin D supplements; no family history of asymptomatic lifelong hypercalcemia.'
      },
      branch1: {
        prompt: 'What is the single most important first hormone test to branch the evaluation of confirmed hypercalcemia?',
        options: [
          {
            id: 'pth',
            label: 'Intact serum PTH (separates PTH-dependent vs PTH-independent hypercalcemia)',
            feedback: 'Correct! High or inappropriately normal PTH points to primary hyperparathyroidism (or FHH); suppressed PTH (< 20 pg/mL) points to malignancy (PTHrP/osteolytic), vitamin D toxicity, or granulomatous disease.',
            lead: 'phpt'
          },
          {
            id: 'sestamibi',
            label: 'Order neck sestamibi scan before checking PTH',
            feedback: 'Never localize before confirming PTH-mediated hypercalcemia biochemically!',
            ruleOut: ['malig']
          }
        ]
      },
      labs: [
        { id: 'bmp', name: 'Serum Ca²⁺, Phosphate & Albumin', cat: 'Chem', result: 'Ca²⁺ 12.4 mg/dL [H] · PO₄³⁻ 1.9 mg/dL [L] · Albumin 4.1 · Cl⁻ 108 · HCO₃⁻ 22', ref: 'Ca²⁺ 8.5–10.2, PO₄³⁻ 2.5–4.5', flag: 'critical', key: true, pearl: 'High Ca²⁺ + LOW phosphate + mild hyperchloremic acidosis reflects PTH phosphaturia and proximal HCO₃⁻ wasting.' },
        { id: 'pth', name: 'Intact PTH & PTHrP', cat: 'Endo', result: 'Intact PTH 146 pg/mL [H] · PTHrP undetectable', ref: 'PTH 10–65 pg/mL', flag: 'critical', key: true, pearl: 'Elevated PTH in the face of hypercalcemia confirms PTH-driven hypercalcemia (PHPT vs FHH).' },
        { id: 'vitd', name: '25-OH & 1,25-(OH)₂ Vitamin D', cat: 'Endo', result: '25-OH Vit D 32 ng/mL [N] · 1,25-(OH)₂ Vit D 88 pg/mL [H]', ref: '1,25-OH₂ D 18–64', flag: 'high', key: false, pearl: 'PTH directly stimulates renal 1α-hydroxylase, elevating active calcitriol.' },
        { id: 'uca', name: '24-Hr Urine Ca²⁺ & Ca:Cr Clearance Ratio', cat: 'Urine', result: 'Urine Ca²⁺ 390 mg/24h [H] · Fractional excretion (FECa) = 0.032', ref: 'FHH < 0.01; PHPT > 0.02', flag: 'high', key: true, pearl: 'FECa > 0.02 (hypercalciuria) definitively separates Primary Hyperparathyroidism from Familial Hypocalciuric Hypercalcemia (FECa < 0.01)!' },
        { id: 'scan', name: '99mTc-Sestamibi Scan & DEXA', cat: 'Imaging', result: 'Single left inferior parathyroid adenoma · DEXA: osteopenia at distal 1/3 radius', ref: 'Normal', flag: 'abnormal', key: false, pearl: 'Cortical bone (distal 1/3 radius) loses density early in PTH excess.' }
      ],
      branch2: {
        prompt: 'Both PHPT and FHH have elevated Ca²⁺ and non-suppressed PTH. How did the 24-hr urine calcium / FECa (0.032) settle the diagnosis?',
        options: [
          {
            id: 'fhh_opt',
            label: 'FECa > 0.02 proves defective renal CaSR (FHH)',
            feedback: 'Opposite! In FHH, mutated CaSR tricks the thick ascending limb into reabsorbing Ca²⁺ avidly → very LOW urine Ca²⁺ (FECa < 0.01) and no kidney stones.',
            ruleOut: ['fhh', 'malig', 'vitd']
          },
          {
            id: 'phpt_opt',
            label: 'High filtered Ca²⁺ load overwhelms DCT reabsorption despite PTH → hypercalciuria (FECa > 0.02) and calcium stones',
            feedback: 'Correct! In primary hyperparathyroidism, filtered Ca²⁺ load exceeds maximal tubular reabsorption, producing hypercalciuria (FECa > 0.02) and nephrolithiasis.',
            lead: 'phpt',
            ruleOut: ['fhh', 'malig', 'vitd']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'phpt',
        options: [
          { id: 'phpt', short: 'Primary hyperparathyroidism', label: 'Primary hyperparathyroidism (single parathyroid adenoma)', rationale: 'Hypercalcemia ("stones, bones, groans, psychiatric overtones"), hypophosphatemia, elevated intact PTH, elevated 1,25-(OH)₂D, and hypercalciuria (FECa > 0.02).' },
          { id: 'fhh', short: 'FHH', label: 'Familial hypocalciuric hypercalcemia (FHH)', rationale: 'Benign autosomal dominant CaSR loss-of-function with mild asymptomatic hypercalcemia, normal/mildly high PTH, and LOW urine Ca²⁺ (FECa < 0.01).' },
          { id: 'malig', short: 'Humoral hypercalcemia (PTHrP)', label: 'Malignancy-associated hypercalcemia (PTHrP)', rationale: 'Suppresses intact PTH (< 20 pg/mL) and suppresses 1,25-(OH)₂ Vitamin D, with elevated PTHrP.' },
          { id: 'vitd', short: 'Vitamin D intoxication', label: 'Exogenous vitamin D toxicity', rationale: 'Markedly elevated 25-OH Vitamin D, HIGH serum phosphate, and suppressed intact PTH.' }
        ]
      },
      mechanism: {
        summary: 'A solitary benign parathyroid adenoma (~85% of cases) secretes PTH autonomously without suppression by ionized serum calcium.',
        pathway: 'PTH acts on: (1) Osteoblasts → ↑ RANKL / ↓ OPG → activates osteoclast bone resorption, releasing Ca²⁺ and PO₄³⁻ (subperiosteal resorption, brown tumors); (2) Proximal tubule → internalizes NaPi-IIa cotransporters → phosphaturia (hypophosphatemia) and upregulates 1α-hydroxylase → ↑ calcitriol → ↑ gut Ca²⁺ absorption; (3) Distal tubule → increases Ca²⁺ reabsorption, though massive hypercalcemia still spills Ca²⁺ into urine (FECa > 0.02 → calcium oxalate/phosphate stones). Parathyroidectomy is curative.',
        pearl: 'Always check Urine Ca:Cr clearance ratio (FECa) to separate PHPT (> 0.02, surgery!) from FHH (< 0.01, NO surgery!).',
        sources: ['First Aid (Step 1) — Endocrine', 'Costanzo Physiology ch 9', 'Robbins Pathologic Basis ch 24']
      }
    },

    {
      id: 'case-abnormal-uterine-bleeding',
      title: 'Abnormal Uterine Bleeding',
      group: 'Presentations',
      map: 'repro',
      subtitle: '29F · Oligomenorrhea → heavy unpredictable bleeding, hirsutism & insulin resistance',
      vignette: 'A 29-year-old nulligravid woman presents with 2 years of increasingly erratic menstrual cycles occurring every 50–90 days, followed by prolonged heavy bleeding lasting 12 days. She also notes worsening chin/upper-lip coarse hair and acne.',
      vitals: [
        ['BP', '128/80 mmHg', false],
        ['HR', '78 bpm', false],
        ['BMI', '33.6 kg/m²', true],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Terminal coarse hairs on chin and upper lip; inflammatory facial acne.',
        'Velvety hyperpigmented plaques on the posterior neck and axillae (acanthosis nigricans).',
        'No galactorrhea, no clitoromegaly or deep voice (no rapid virilization).'
      ],
      progressiveExam: {
        btn: 'Reveal Pregnancy & Thyroid/Prolactin Screen',
        label: 'First-Step Rule-Outs',
        text: 'Urine β-hCG is NEGATIVE; TSH 1.8 mIU/L (normal); serum prolactin 13 ng/mL (normal).'
      },
      branch1: {
        prompt: 'Why is a urine pregnancy test ALWAYS the mandatory first step in reproductive-age abnormal uterine bleeding, and what does the remainder of the picture suggest?',
        options: [
          {
            id: 'preg_tumor',
            label: 'Exclude pregnancy first; rapid virilization with clitoromegaly points to an ovarian Sertoli-Leydig tumor',
            feedback: 'Yes to ruling out pregnancy first, but Sertoli-Leydig or adrenal tumors cause rapid virilization (clitoromegaly, voice deepening, testosterone > 150–200 ng/dL), NOT gradual hirsutism + acanthosis nigricans.',
            ruleOut: ['tumor']
          },
          {
            id: 'pcos_branch',
            label: 'Exclude pregnancy first; irregular anovulatory bleeding + hyperandrogenism + insulin resistance fits PCOS',
            feedback: 'Correct! Chronic anovulation exposes the endometrium to continuous unopposed estrogen without progesterone withdrawal, producing erratic heavy breakthrough bleeding.',
            lead: 'pcos'
          }
        ]
      },
      labs: [
        { id: 'hcg', name: 'Urine β-hCG & CBC', cat: 'Stat', result: 'β-hCG Negative · Hb 11.2 g/dL · MCV 79 fL', ref: 'Negative β-hCG', flag: 'abnormal', key: true, pearl: 'Always exclude pregnancy/ectopic/miscarriage first in any reproductive-age woman with AUB.' },
        { id: 'andro', name: 'Total Testosterone, DHEA-S & 17-OHP', cat: 'Endo', result: 'Total Testosterone 78 ng/dL [mild H] · DHEA-S normal · 8 AM 17-OHP normal', ref: 'Testosterone < 60', flag: 'high', key: true, pearl: 'Mildly elevated testosterone (< 150) with normal DHEA-S and normal 17-OHP rules out androgen-secreting tumors and nonclassic 21-OHase CAH.' },
        { id: 'lh', name: 'LH, FSH & Estradiol', cat: 'Endo', result: 'LH 21 IU/L · FSH 7 IU/L (LH:FSH = 3:1) · Estradiol 68 pg/mL', ref: 'LH:FSH ~1:1', flag: 'abnormal', key: true, pearl: 'Rapid GnRH pulse frequency favors LH secretion, driving ovarian theca cell androgen synthesis.' },
        { id: 'metab', name: '2-Hr OGTT / HbA1c & Lipid Panel', cat: 'Metab', result: 'HbA1c 6.1% (prediabetes) · Fasting insulin 28 µIU/mL [H] · HDL 36 [L]', ref: 'HbA1c < 5.7%', flag: 'high', key: false, pearl: 'Hyperinsulinemia directly synergizes with LH on theca cells and suppresses hepatic SHBG, raising FREE testosterone!' },
        { id: 'us', name: 'Transvaginal Pelvic Ultrasound', cat: 'Imaging', result: 'Bilateral enlarged ovaries (> 10 mL) with ≥ 12 peripheral 2–9 mm follicles ("string of pearls") · Endometrial stripe 13 mm', ref: 'Normal ovaries', flag: 'abnormal', key: true, pearl: 'Meets Rotterdam criteria (2 of 3: oligo/anovulation, clinical/biochemical hyperandrogenism, polycystic ovaries) after excluding mimics.' }
      ],
      branch2: {
        prompt: 'Why does PCOS cause heavy irregular bleeding AND heighten long-term risk of endometrial adenocarcinoma?',
        options: [
          {
            id: 'unopp_e2',
            label: 'Lack of ovulation prevents corpus luteum progesterone formation → unopposed estrogen proliferates endometrium continuously',
            feedback: 'Correct! Without luteal progesterone to mature and stabilize the endometrium (and trigger orderly shedding), the lining proliferates out of control → heavy breakthrough bleeding and endometrial hyperplasia/cancer.',
            lead: 'pcos',
            ruleOut: ['cah', 'tumor', 'hypothyroid']
          },
          {
            id: 'high_p4',
            label: 'Excess luteal progesterone causes endometrial atrophy',
            feedback: 'Anovulatory cycles LACK a corpus luteum and therefore lack progesterone.',
            ruleOut: ['cah']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'pcos',
        options: [
          { id: 'pcos', short: 'PCOS', label: 'Polycystic ovary syndrome (chronic anovulatory AUB)', rationale: 'Negative β-hCG, oligomenorrhea with heavy breakthrough bleeding, hirsutism, acanthosis nigricans, LH:FSH 3:1, mild testosterone elevation, and polycystic ovaries.' },
          { id: 'cah', short: 'Nonclassic CAH', label: 'Late-onset nonclassic 21-hydroxylase deficiency', rationale: 'Presents similarly with hirsutism and irregular menses, but 8 AM 17-hydroxyprogesterone is markedly elevated (> 200 ng/dL).' },
          { id: 'tumor', short: 'Ovarian androgen tumor', label: 'Sertoli-Leydig cell tumor', rationale: 'Causes rapid severe virilization (clitoromegaly, balding, deep voice) with serum testosterone > 150–200 ng/dL.' },
          { id: 'hypothyroid', short: 'Hypothyroid AUB', label: 'Primary hypothyroidism', rationale: 'Serum TSH is normal (1.8 mIU/L) and prolactin is normal.' }
        ]
      },
      mechanism: {
        summary: 'PCOS is a self-reinforcing endocrine loop of insulin resistance, rapid GnRH pulsatility (↑ LH:FSH), ovarian theca-cell androgen excess, and follicular arrest.',
        pathway: 'High LH stimulates ovarian theca cells to overproduce androstenedione and testosterone; concurrently, hyperinsulinemia (acting via IGF-1/insulin receptors on theca cells) amplifies androgen synthesis AND suppresses hepatic SHBG production—raising bioavailable free testosterone. Peripheral adipose aromatase converts excess androgens to estrone (E1), suppressing FSH and arresting follicles mid-maturation (no dominant follicle, no LH surge, no ovulation). Unopposed estrogen drives endometrial hyperplasia and irregular heavy AUB; treat with weight loss, combined OCPs (raises SHBG + supplies progestin), metformin, or clomiphene/letrozole for fertility.',
        pearl: 'PCOS = Rotterdam (2/3: oligo-anovulation, hyperandrogenism, polycystic ovaries) after excluding pregnancy, thyroid, prolactin, and 17-OHP CAH; give progestin/OCPs to protect the endometrium!',
        sources: ['First Aid (Step 1) — Repro', 'Williams Gynecology', 'Robbins Pathologic Basis ch 22']
      }
    },

    {
      id: 'case-infertility',
      title: 'Infertility',
      group: 'Presentations',
      map: 'hpgsim',
      subtitle: '30M · Azoospermia, tall eunuchoid habitus, gynecomastia, small firm testes & ↑ FSH/LH',
      vignette: 'A 30-year-old man and his 28-year-old wife present for evaluation of 18 months of primary infertility. Her menstrual cycles and tubal patency are normal. He reports normal libido but shaved only once weekly as a teenager and has had mild breast enlargement since puberty.',
      vitals: [
        ['BP', '120/76 mmHg', false],
        ['HR', '74 bpm', false],
        ['Height', '192 cm (arm span > height)', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Tall stature with long lower extremities (eunuchoid proportions); sparse facial and chest hair.',
        'Bilateral nontender gynecomastia.',
        'Small, firm testes bilaterally (2 mL each; normal adult 15–25 mL); normal phallus and palpable vasa deferentia.'
      ],
      progressiveExam: {
        btn: 'Reveal Smell & Developmental History',
        label: 'Focused Assessment',
        text: 'Sense of smell is intact (identifies coffee and mint easily); mild reading difficulty in elementary school; no prior mumps orchitis or chemotherapy.'
      },
      branch1: {
        prompt: 'Azoospermia + small firm testes + tall eunuchoid habitus + intact olfaction points toward which level of HPG axis failure?',
        options: [
          {
            id: 'hypo_hypo',
            label: 'Hypogonadotropic hypogonadism (hypothalamic/pituitary, e.g., Kallmann)',
            feedback: 'Kallmann syndrome causes anosmia (absent GnRH neuron migration) and LOW LH/FSH; check LH/FSH first to separate primary testicular failure from hypothalamic failure.',
            ruleOut: ['kallmann']
          },
          {
            id: 'hyper_hypo',
            label: 'Hypergonadotropic hypogonadism (primary testicular failure)',
            feedback: 'Correct! Fibrosed/dysgenetic testes cannot make testosterone or inhibin B, removing negative feedback so LH and FSH rise markedly (classic for 47,XXY Klinefelter syndrome).',
            lead: 'klinefelter'
          }
        ]
      },
      labs: [
        { id: 'sa', name: 'Semen Analysis (×2)', cat: 'Repro', result: 'Normal ejaculate volume (2.8 mL) · Azoospermia (0 sperm/mL)', ref: '> 15 million/mL', flag: 'critical', key: true, pearl: 'Normal ejaculate volume with palpable vasa deferentia excludes seminal vesicle/vas deferens absence (CFTR).' },
        { id: 'horm', name: 'Morning Total Testosterone, LH, FSH & Estradiol', cat: 'Endo', result: 'Testosterone 148 ng/dL [L] · LH 24 IU/L [H] · FSH 42 IU/L [HH] · Estradiol 48 pg/mL [H]', ref: 'T 300–1000, FSH 1–12', flag: 'critical', key: true, pearl: 'Low testosterone + high LH/FSH = hypergonadotropic hypogonadism! High LH also stimulates aromatase, raising estradiol → gynecomastia.' },
        { id: 'karyo', name: 'Peripheral Blood Karyotype', cat: 'Genetics', result: '47,XXY (Barr body present in buccal/neutrophil prep)', ref: '46,XY', flag: 'critical', key: true, pearl: 'Diagnostic of Klinefelter syndrome (most commonly maternal or paternal meiotic nondisjunction).' },
        { id: 'tsh_prl', name: 'Serum Prolactin & TSH', cat: 'Endo', result: 'Prolactin 9 ng/mL · TSH 1.8 mIU/L', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes hyperprolactinemia.' },
        { id: 'cftr', name: 'CFTR Mutation Panel', cat: 'Genetics', result: 'Negative', ref: 'Negative', flag: 'normal', key: false, pearl: 'CFTR congenital bilateral absence of vas deferens causes obstructive azoospermia with NORMAL testes and NORMAL FSH/LH.' }
      ],
      branch2: {
        prompt: 'Why is FSH disproportionately higher than LH, and why does gynecomastia develop despite low total testosterone?',
        options: [
          {
            id: 'sertoli_aroma',
            label: 'Sertoli cell loss abolishes inhibin B (skyrocketing FSH), while elevated LH upregulates Leydig aromatase → ↑ estradiol:testosterone ratio',
            feedback: 'Correct! Fibrosis destroys seminiferous tubules (Sertoli cells → no inhibin B → huge FSH) while high LH drives residual Leydig aromatase conversion of testosterone to estradiol (gynecomastia).',
            lead: 'klinefelter',
            ruleOut: ['kallmann', 'cftr', 'ais']
          },
          {
            id: 'receptor',
            label: 'Complete loss of androgen receptors prevents any feedback',
            feedback: 'Complete androgen insensitivity syndrome (46,XY) produces a phenotypic female with absent uterus/blind vagina and high testosterone, not a tall phenotypic male.',
            ruleOut: ['ais']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'klinefelter',
        options: [
          { id: 'klinefelter', short: 'Klinefelter (47,XXY)', label: 'Klinefelter syndrome (47,XXY primary testicular dysgenesis)', rationale: 'Tall eunuchoid habitus, gynecomastia, small firm 2-mL testes, azoospermia, low testosterone, markedly elevated FSH/LH, and 47,XXY karyotype with Barr body.' },
          { id: 'kallmann', short: 'Kallmann syndrome', label: 'Kallmann syndrome (hypogonadotropic hypogonadism)', rationale: 'Presents with anosmia and LOW GnRH/LH/FSH, not FSH 42 / LH 24.' },
          { id: 'cftr', short: 'CBAVD (CFTR)', label: 'Congenital bilateral absence of vas deferens (CF)', rationale: 'Obstructive azoospermia with LOW ejaculate volume, impalpable vasa deferentia, and NORMAL FSH/LH/testosterone.' },
          { id: 'ais', short: 'Androgen insensitivity', label: 'Complete androgen insensitivity syndrome (46,XY)', rationale: 'Phenotypic female with primary amenorrhea, scant axillary/pubic hair, and elevated testosterone.' }
        ]
      },
      mechanism: {
        summary: 'Klinefelter syndrome (47,XXY) arises from meiotic nondisjunction of sex chromosomes; the extra X chromosome causes progressive hyalinization and fibrosis of seminiferous tubules starting in puberty.',
        pathway: 'Tubular dysgenesis destroys Sertoli and germ cells (small firm testes, azoospermia, loss of inhibin B → uninhibited pituitary FSH). Partial Leydig cell failure lowers serum testosterone → delayed epiphyseal closure (tall eunuchoid limbs) and sparse secondary hair. High compensatory LH stimulates residual Leydig aromatase, elevating estradiol relative to testosterone (gynecomastia + elevated male breast cancer risk).',
        pearl: 'Klinefelter (47,XXY) = Barr body(+) male + small firm testes + ↑↑ FSH/LH + ↓ T + gynecomastia + eunuchoid proportions.',
        sources: ['First Aid (Step 1) — Repro & Genetics', 'Costanzo Physiology ch 10', 'Robbins Pathologic Basis ch 21']
      }
    },

    {
      id: 'case-amenorrhea',
      title: 'Amenorrhea',
      group: 'Presentations',
      map: 'mensflow',
      subtitle: '26F · Secondary amenorrhea, galactorrhea, suppressed LH/FSH & sellar mass',
      vignette: 'A 26-year-old woman presents with 8 months of absent menses after previously regular 28-day cycles. She also reports milky discharge from both nipples when she squeezes her bra and mild frontal headaches over the past 3 months.',
      vitals: [
        ['BP', '114/72 mmHg', false],
        ['HR', '72 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Expressible milky white bilateral nipple discharge; no breast masses or skin dimpling.',
        'Visual field testing by confrontation suggests subtle loss in both superior temporal quadrants.',
        'Normal thyroid palpation; normal BMI (23 kg/m²); no hirsutism.'
      ],
      progressiveExam: {
        btn: 'Reveal Medication & Pregnancy Check',
        label: 'Focused History',
        text: 'Takes NO antipsychotics (risperidone/haloperidol), NO metoclopramide, NO verapamil, and NO opioids. Urine β-hCG is NEGATIVE.'
      },
      branch1: {
        prompt: 'After ruling out pregnancy first in secondary amenorrhea, what two baseline hormone tests immediately triage galactorrhea-amenorrhea?',
        options: [
          {
            id: 'prl_tsh',
            label: 'Serum Prolactin + Serum TSH (remembering primary hypothyroidism raises TRH, which stimulates prolactin!)',
            feedback: 'Correct! Always pair Prolactin with TSH (and rule out pregnancy + dopamine-blocking drugs) before ordering a pituitary MRI.',
            lead: 'prolactinoma'
          },
          {
            id: 'testo_only',
            label: 'Serum testosterone and DHEA-S alone',
            feedback: 'She has galactorrhea and bitemporal quadrantanopia without hirsutism—prolactin and TSH come first.',
            ruleOut: ['pcos']
          }
        ]
      },
      labs: [
        { id: 'hcg', name: 'Urine/Serum β-hCG', cat: 'Stat', result: 'Negative', ref: 'Negative', flag: 'normal', key: true, pearl: 'Always the first test in secondary amenorrhea.' },
        { id: 'prl', name: 'Serum Prolactin & TSH', cat: 'Endo', result: 'Prolactin 210 ng/mL [HH] · TSH 1.6 mIU/L [N]', ref: 'Prolactin < 25 ng/mL', flag: 'critical', key: true, pearl: 'Prolactin > 200 ng/mL with normal TSH and no D2-blocker use strongly indicates a lactotroph pituitary adenoma (macroprolactinoma) rather than stalk effect.' },
        { id: 'gonad', name: 'LH, FSH & Estradiol', cat: 'Endo', result: 'LH 1.4 IU/L [L] · FSH 2.1 IU/L [L] · Estradiol 18 pg/mL [L]', ref: 'Low', flag: 'low', key: true, pearl: 'Hypogonadotropic hypogonadism: excess prolactin suppresses hypothalamic GnRH pulsatility.' },
        { id: 'mri', name: 'Pituitary MRI with Gadolinium', cat: 'Imaging', result: '1.4-cm sellar mass extending suprasellarly and elevating the optic chiasm', ref: 'Normal pituitary < 10 mm', flag: 'critical', key: true, pearl: 'Explains the superior bitemporal field defect (chiasmal compression).' },
        { id: 'igf1', name: 'Serum IGF-1 & AM Cortisol', cat: 'Endo', result: 'IGF-1 normal · AM Cortisol 15 µg/dL', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes co-secretion of GH and hypopituitary adrenal insufficiency.' }
      ],
      branch2: {
        prompt: 'MRI shows a 1.4-cm prolactinoma compressing the optic chiasm. What is first-line treatment—even for macroprolactinomas with visual field loss?',
        options: [
          {
            id: 'surgery',
            label: 'Immediate transsphenoidal resection as first-line for all macroprolactinomas',
            feedback: 'Unlike all other pituitary adenomas, prolactinomas shrink dramatically with medical dopamine agonist therapy—reserve surgery for dopamine-agonist resistance or apoplexy!',
            ruleOut: ['hypothyroid', 'sheehan', 'pof']
          },
          {
            id: 'd2ag',
            label: 'Oral dopamine D2-receptor agonist (cabergoline or bromocriptine)',
            feedback: 'Correct! Dopamine inhibits lactotroph proliferation and prolactin synthesis via Gi-coupled D2 receptors, rapidly shrinking the tumor off the optic chiasm and restoring GnRH/ovulation.',
            lead: 'prolactinoma',
            ruleOut: ['hypothyroid', 'sheehan', 'pof', 'pcos']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'prolactinoma',
        options: [
          { id: 'prolactinoma', short: 'Prolactinoma', label: 'Pituitary prolactinoma (lactotroph macroadenoma)', rationale: 'Negative β-hCG, secondary amenorrhea + galactorrhea, prolactin 210 ng/mL, normal TSH, low LH/FSH/estradiol, and 1.4-cm sellar mass compressing the chiasm.' },
          { id: 'hypothyroid', short: 'Primary hypothyroidism', label: 'TRH-driven hyperprolactinemia from primary hypothyroidism', rationale: 'Serum TSH is normal (1.6 mIU/L) and primary hypothyroidism rarely raises prolactin > 100 ng/mL.' },
          { id: 'sheehan', short: 'Sheehan syndrome', label: 'Sheehan syndrome (postpartum pituitary necrosis)', rationale: 'Presents after postpartum hemorrhage with FAILURE to lactate (low prolactin), not galactorrhea and prolactin 210.' },
          { id: 'pof', short: 'Primary ovarian insufficiency', label: 'Primary ovarian insufficiency (menopause < 40)', rationale: 'Causes HYPERgonadotropic hypogonadism (markedly elevated FSH > 30–40 IU/L) without galactorrhea or sellar mass.' },
          { id: 'pcos', short: 'PCOS', label: 'Polycystic ovary syndrome', rationale: 'Features hyperandrogenism and elevated LH:FSH, not prolactin 210 and suppressed LH/FSH.' }
        ]
      },
      mechanism: {
        summary: 'Prolactinomas are benign lactotroph pituitary adenomas that hypersecrete prolactin autonomously, overriding tonic tuberoinfundibular dopamine inhibition.',
        pathway: 'Circulating prolactin stimulates mammary alveolar milk synthesis (galactorrhea) and inhibits kisspeptin/GnRH neurons in the arcuate nucleus of the hypothalamus → loss of pulsatile GnRH → low LH/FSH → anovulation, hypoestrogenism (amenorrhea, bone loss). Suprasellar expansion compresses central crossing nasal retinal fibers in the optic chiasm → bitemporal hemianopia/quadrantanopia. Cabergoline (long-acting D2 agonist) activates lactotroph Gi receptors, dropping cAMP, halting prolactin release, and shrinking the tumor.',
        pearl: 'Prolactinoma is the ONE pituitary adenoma treated medically first-line (cabergoline/bromocriptine), even when compressing the chiasm!',
        sources: ['First Aid (Step 1) — Endocrine & Repro', 'Katzung Pharmacology ch 37', 'Costanzo Physiology ch 9']
      }
    },

    {
      id: 'case-developmental-delay',
      title: 'Developmental Delay',
      group: 'Presentations',
      map: 'neurodevsim',
      subtitle: '6M · Intellectual disability, hand-flapping, long face, large ears & macroorchidism',
      vignette: 'A 6-year-old boy is brought in by his mother for speech delay, hyperactivity, and difficulty in first grade. He avoids eye contact, flaps his hands when excited, and chews his shirt sleeves.',
      vitals: [
        ['BP', '98/62 mmHg', false],
        ['HR', '90 bpm', false],
        ['Height/Weight', '65th / 60th percentile', false],
        ['Head Circ', '85th percentile', false]
      ],
      exam: [
        'Elongated narrow face, prominent forehead and jaw, large everted (protruding) ears.',
        'Hyperextensible finger joints and soft velvety skin; systolic click on cardiac auscultation.',
        'Genitourinary exam (or early signs): testicular volume enlarged for age (macroorchidism, more pronounced post-puberty).'
      ],
      progressiveExam: {
        btn: 'Reveal Maternal Pedigree History',
        label: 'Family History',
        text: 'Maternal uncle has lifelong intellectual disability; maternal grandfather recently developed progressive intention tremor and gait ataxia in his 60s (FXTAS!).'
      },
      branch1: {
        prompt: 'Intellectual disability + autistic behaviors + elongated face + large ears + family history on the maternal side prioritizes which test?',
        options: [
          {
            id: 'fmr1',
            label: 'FMR1 CGG trinucleotide repeat PCR / Southern blot (methylation analysis)',
            feedback: 'Correct! Fragile X syndrome is the most common inherited cause of intellectual disability; standard karyotypes and chromosomal microarrays MISS CGG repeat expansions!',
            lead: 'fragilex'
          },
          {
            id: 'microarray_only',
            label: 'Chromosomal microarray alone (and reassure if normal)',
            feedback: 'Pitfall! Microarrays detect copy-number variants (deletions/duplications) like 22q11 or Williams, NOT trinucleotide repeat expansions like Fragile X.',
            ruleOut: ['down']
          }
        ]
      },
      labs: [
        { id: 'fmr1', name: 'FMR1 Gene CGG Repeat & Methylation', cat: 'Genetics', result: 'Full mutation: > 250 CGG repeats in 5′-UTR with CpG promoter hypermethylation', ref: 'Normal 5–44 CGG repeats', flag: 'critical', key: true, pearl: 'Diagnostic of Fragile X syndrome! Premutation carriers (55–200 repeats) risk FXTAS (grandfather’s tremor/ataxia) and premature ovarian insufficiency.' },
        { id: 'cma', name: 'Chromosomal Microarray & Karyotype', cat: 'Genetics', result: '46,XY · No pathogenic microdeletions or duplications', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes DiGeorge (22q11.2), Williams (7q11.23), Prader-Willi/Angelman (15q11–13), and Down syndrome.' },
        { id: 'echo', name: 'Echocardiogram (for systolic click)', cat: 'Cardio', result: 'Mild mitral valve prolapse without significant regurgitation', ref: 'Normal valves', flag: 'abnormal', key: false, pearl: 'Connective tissue abnormalities (MVP, joint hyperextensibility) are common in Fragile X syndrome.' },
        { id: 'metab', name: 'TSH, Lead Level & Newborn Screen Review', cat: 'Screen', result: 'TSH 2.0 · Lead < 2 µg/dL · Normal newborn screen (PKU negative)', ref: 'Normal', flag: 'normal', key: false, pearl: 'Always exclude treatable causes of developmental delay (hypothyroidism, lead poisoning, PKU).' },
        { id: 'mri', name: 'Brain MRI', cat: 'Imaging', result: 'Mildly enlarged ventricles, nonspecific mild vermian hypoplasia', ref: 'Normal', flag: 'normal', key: false, pearl: 'No structural cortical malformation.' }
      ],
      branch2: {
        prompt: 'Why did the maternal grandfather have adult-onset tremor/ataxia while the grandson has severe intellectual disability?',
        options: [
          {
            id: 'anticipation',
            label: 'Grandfather carries an FMR1 premutation (55–200 repeats → toxic mRNA gain-of-function FXTAS); maternal oogenesis expanded it to > 200 repeats (CpG silencing → Fragile X)',
            feedback: 'Correct! Genetic anticipation during female meiosis expands a premutation (55–200) into a full mutation (> 200), switching from mRNA toxicity (FXTAS) to transcriptional silencing (loss of FMRP).',
            lead: 'fragilex',
            ruleOut: ['down', 'rett', 'prader']
          },
          {
            id: 'imprint',
            label: 'Paternal genomic imprinting of chromosome 15q11–13',
            feedback: '15q11–13 imprinting causes Prader-Willi (paternal loss) or Angelman (maternal loss), not FMR1 CGG expansion.',
            ruleOut: ['prader']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'fragilex',
        options: [
          { id: 'fragilex', short: 'Fragile X syndrome', label: 'Fragile X syndrome (FMR1 CGG repeat expansion & methylation)', rationale: 'Boy with developmental delay, autistic features, long face, large protruding ears, hyperextensible joints/MVP, macroorchidism, maternal uncle/grandfather pattern, and > 250 CGG repeats.' },
          { id: 'down', short: 'Down syndrome', label: 'Trisomy 21 (Down syndrome)', rationale: 'Shows flat facial profile, upslanting palpebral fissures, epicanthal folds, single palmar crease, and 47,XY,+21 karyotype.' },
          { id: 'rett', short: 'Rett syndrome', label: 'Rett syndrome (MECP2)', rationale: 'Affects girls almost exclusively with normal development until 6–18 months, then regression, stereotypic hand-wringing, and microcephaly.' },
          { id: 'prader', short: 'Prader-Willi syndrome', label: 'Prader-Willi syndrome', rationale: 'Neonatal hypotonia progressing to hyperphagia, severe obesity, small hands/feet, and hypogonadism (small testes, NOT macroorchidism).' }
        ]
      },
      mechanism: {
        summary: 'Fragile X syndrome is an X-linked dominant trinucleotide repeat disorder (CGG) in the 5′-untranslated region of the FMR1 gene on Xq27.3.',
        pathway: 'When maternal meiotic expansion pushes CGG repeats above 200, DNA methyltransferases hypermethylate the FMR1 promoter CpG island, silencing transcription of FMRP (Fragile X Mental Retardation Protein). FMRP normally acts as a dendritic mRNA-binding translational repressor at synapses; without it, unregulated mGluR5-dependent synaptic protein synthesis produces immature, elongated dendritic spines, intellectual disability, autism-spectrum behaviors, and connective-tissue/testicular overgrowth.',
        pearl: 'Fragile X = X-linked CGG > 200 → methylation/silencing of FMR1 → long face, big ears, macroorchidism, MVP (Chromosomal microarray misses it—order FMR1 PCR!).',
        sources: ['First Aid (Step 1) — Genetics & Psychiatry', 'Robbins Pathologic Basis ch 5', 'Nelson Textbook of Pediatrics']
      }
    },

    {
      id: 'case-failure-to-thrive',
      title: 'Failure to Thrive',
      group: 'Presentations',
      map: 'gutabs',
      subtitle: '14-month-old boy · Weight/height drop after wheat solids, steatorrhea & tTG-IgA+',
      vignette: 'A 14-month-old boy is evaluated for poor weight gain. He tracked along the 50th percentile for weight and length until 8 months of age, when his trajectory flattened and fell below the 5th percentile. His mother notes 4–5 bulky, foul-smelling, greasy stools daily and marked irritability.',
      vitals: [
        ['BP', '88/54 mmHg', false],
        ['HR', '118 bpm', false],
        ['Weight', '< 3rd percentile (dropped from 50th)', true],
        ['Length', '10th percentile', false]
      ],
      exam: [
        'Pale, irritable toddler with thin extremities, wasted gluteal folds, and a protuberant tympanitic abdomen.',
        'Normal heart/lung exam; no digital clubbing or recurrent pneumonia; no perianal dermatitis.'
      ],
      progressiveExam: {
        btn: 'Reveal Dietary Timeline Clue',
        label: 'Focused Feeding History',
        text: 'Exclusively breastfed until 6 months; symptoms began 6 weeks after introducing barley-wheat infant cereals, crackers, and pasta.'
      },
      branch1: {
        prompt: 'Onset of steatorrhea and growth faltering shortly after starting wheat/barley cereals—with NO recurrent sinopulmonary infections—favors which mechanism?',
        options: [
          {
            id: 'cf_pan',
            label: 'Exocrine pancreatic insufficiency (cystic fibrosis)',
            feedback: 'CF causes steatorrhea from birth or infancy, with or without wheat in the diet, and usually includes recurrent respiratory infections or meconium ileus—still worth excluding with sweat chloride.',
            ruleOut: ['cf']
          },
          {
            id: 'celiac',
            label: 'Immune-mediated proximal small-bowel enteropathy triggered by dietary gluten (celiac disease)',
            feedback: 'Correct! The timeline matching gluten introduction plus abdominal distension, gluteal wasting, and proximal iron malabsorption strongly suggests celiac disease.',
            lead: 'celiac'
          }
        ]
      },
      labs: [
        { id: 'cbc_fe', name: 'CBC & Ferritin', cat: 'Heme', result: 'Hb 9.2 g/dL · MCV 69 fL · Ferritin 6 ng/mL [L]', ref: 'Hb > 11.0', flag: 'low', key: false, pearl: 'Iron is absorbed specifically in the DUODENUM—so proximal villous atrophy causes refractory iron deficiency anemia!' },
        { id: 'iga', name: 'Total Serum IgA & Anti-tTG IgA', cat: 'Immune', result: 'Total IgA normal (88 mg/dL) · Anti-tTG IgA > 128 U/mL [HH] · Anti-EMA IgA positive', ref: 'tTG-IgA < 4', flag: 'critical', key: true, pearl: 'Always order TOTAL IgA alongside tTG-IgA because selective IgA deficiency (10× commoner in celiac!) causes a false-negative tTG-IgA!' },
        { id: 'sweat', name: 'Sweat Chloride Test', cat: 'Spec', result: '16 mmol/L (normal)', ref: '< 30 normal, ≥ 60 CF', flag: 'normal', key: false, pearl: 'Rules out cystic fibrosis.' },
        { id: 'bx', name: 'Duodenal Biopsy (EGD)', cat: 'Path', result: 'Blunting/villous atrophy · Crypt hyperplasia · Dense intraepithelial CD8⁺ lymphocytosis (> 30 IELs/100 enterocytes)', ref: 'Normal tall villi', flag: 'critical', key: true, pearl: 'Performed while the patient is still eating gluten. Confirms Marsh 3 celiac enteropathy.' },
        { id: 'hla', name: 'HLA-DQ2 / DQ8 & Stool Studies', cat: 'Genetics', result: 'HLA-DQ2 positive · Stool ova/parasites & Giardia antigen negative', ref: 'Negative parasites', flag: 'abnormal', key: false, pearl: 'HLA-DQ2 or DQ8 is necessary (high negative predictive value) for celiac disease.' }
      ],
      branch2: {
        prompt: 'Why did we check TOTAL serum IgA alongside anti-tTG IgA, and what is the ONLY definitive treatment?',
        options: [
          {
            id: 'gf_diet',
            label: 'Total IgA prevents false-negative tTG-IgA in IgA deficiency; strict lifelong gluten-free diet (no wheat, barley, rye)',
            feedback: 'Correct! Removing gliadin stops tTG deamidation and CD4⁺ T-cell activation, restoring villi, iron absorption, and growth.',
            lead: 'celiac',
            ruleOut: ['cf', 'lactose', 'cows_milk']
          },
          {
            id: 'enzymes',
            label: 'Oral pancrelipase replacement with meals',
            feedback: 'Pancrelipase treats exocrine pancreatic insufficiency (CF), not mucosal villous atrophy.',
            ruleOut: ['cf']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'celiac',
        options: [
          { id: 'celiac', short: 'Celiac disease', label: 'Celiac disease (gluten-sensitive enteropathy)', rationale: 'Onset after wheat/barley solids, FTT, steatorrhea, gluteal wasting, duodenal iron deficiency, high anti-tTG IgA (normal total IgA), HLA-DQ2+, and villous atrophy with crypt hyperplasia + IELs.' },
          { id: 'cf', short: 'Cystic fibrosis', label: 'Cystic fibrosis (pancreatic insufficiency)', rationale: 'Normal sweat chloride (16 mmol/L), no respiratory symptoms, and positive tTG-IgA/villous atrophy rule out CF.' },
          { id: 'lactose', short: 'Lactose intolerance', label: 'Primary lactase deficiency', rationale: 'Causes watery osmotic diarrhea after dairy, not greasy steatorrhea after wheat or duodenal villous atrophy.' },
          { id: 'cows_milk', short: 'Cow milk protein allergy', label: 'Cow’s milk protein enterocolitis', rationale: 'Presents in young infants after cow’s milk formula with bloody mucousy stools, not tTG-IgA positivity after wheat.' }
        ]
      },
      mechanism: {
        summary: 'Celiac disease is an HLA-DQ2/DQ8–restricted autoimmune enteropathy driven by alcohol-soluble gliadin peptides from wheat, barley, and rye.',
        pathway: 'Undigested α-gliadin crosses the epithelium into the lamina propria where tissue transglutaminase (tTG) deamidates neutral glutamine residues into negatively charged glutamate. Negatively charged gliadin binds tightly into positively charged pockets of HLA-DQ2/DQ8 on APCs, activating CD4⁺ T cells (IFN-γ) and stimulating B cells (anti-tTG/anti-EMA IgA) plus enterocyte IL-15 → intraepithelial CD8⁺ T-cell killing of enterocytes → flattened duodenal villi, crypt hyperplasia, and malabsorption of iron, folate, fat, and fat-soluble vitamins.',
        pearl: 'Remember: Duodenum is hit hardest → IDA + FTT; check Total IgA with tTG-IgA; biopsy BEFORE starting a gluten-free diet!',
        sources: ['First Aid (Step 1) — GI', 'Robbins Pathologic Basis ch 17', 'Nelson Textbook of Pediatrics']
      }
    },

    {
      id: 'case-neonatal-jaundice',
      title: 'Neonatal Jaundice',
      group: 'Presentations',
      map: 'biliflow',
      subtitle: '4-week-old · Persistent jaundice, acholic stools, dark urine & conjugated hyperbilirubinemia',
      vignette: 'A 4-week-old full-term female infant is brought to clinic because her skin and eyes remain yellow. She feeds vigorously on formula and gains weight adequately, but her mother noticed her urine stains the diaper dark tea-brown and her stools have turned pale clay-white.',
      vitals: [
        ['BP', '76/48 mmHg', false],
        ['HR', '134 bpm', false],
        ['RR', '34/min', false],
        ['T', '36.9 °C', false]
      ],
      exam: [
        'Diffuse scleral and cutaneous icterus.',
        'Firm liver edge palpable 3.5 cm below the right costal margin; spleen tip just palpable.',
        'Pale, chalk-white (acholic) stool in the diaper.'
      ],
      progressiveExam: {
        btn: 'Reveal Newborn Screen & Birth History',
        label: 'Focused History',
        text: 'Born at 39 weeks, Apgars 9/9, passed meconium on day 1. State newborn screen negative for galactosemia and congenital hypothyroidism.'
      },
      branch1: {
        prompt: 'Jaundice persisting past 2–3 weeks of age with DARK urine and ACHOLIC stools immediately dictates checking what first?',
        options: [
          {
            id: 'phototx',
            label: 'Start home phototherapy assuming benign breast-milk/physiologic jaundice',
            feedback: 'DANGEROUS! Physiologic and breast-milk jaundice cause UNCONJUGATED hyperbilirubinemia with yellow stools and colorless urine. Acholic stools + dark urine means conjugated cholestasis—missing biliary atresia past 60 days causes irreversible cirrhosis!',
            ruleOut: ['physio', 'crigler']
          },
          {
            id: 'frac_bili',
            label: 'Fractionated (Total AND Direct/Conjugated) bilirubin immediately',
            feedback: 'Correct! Direct bilirubin > 1–2 mg/dL (or > 20% of total) proves cholestatic conjugated hyperbilirubinemia and triggers urgent evaluation for extrahepatic biliary atresia.',
            lead: 'biliary_atresia'
          }
        ]
      },
      labs: [
        { id: 'bili', name: 'Fractionated Bilirubin & Hepatic Panel', cat: 'Chem', result: 'Total Bili 9.6 mg/dL · Direct (Conjugated) 6.5 mg/dL [HH] · GGT 640 U/L [HH] · AST 145 · ALT 118', ref: 'Direct < 0.3, GGT < 120', flag: 'critical', key: true, pearl: '68% direct bilirubin + markedly elevated GGT confirms extrahepatic biliary obstruction/cholestasis.' },
        { id: 'us', name: 'Right Upper Quadrant Ultrasound', cat: 'Imaging', result: 'Small/atretic gallbladder that fails to contract · Echogenic fibrous band at porta hepatis ("triangular cord" sign)', ref: 'Normal gallbladder', flag: 'critical', key: true, pearl: '"Triangular cord" sign represents the fibrotic remnant of the obliterated extrahepatic bile duct!' },
        { id: 'hida', name: 'HIDA Hepatobiliary Scintigraphy', cat: 'Imaging', result: 'Brisk hepatic radiotracer uptake · ZERO excretion into duodenum at 24 hours', ref: 'Bowel activity < 1 hr', flag: 'critical', key: true, pearl: 'Proves complete extrahepatic biliary obstruction.' },
        { id: 'bx', name: 'Percutaneous Liver Biopsy & Cholangiogram', cat: 'Path', result: 'Portal tract edema · Bile ductular proliferation · Bile plugs · Intraoperative cholangiogram confirms atretic common bile duct', ref: 'Patent bile tree', flag: 'abnormal', key: false, pearl: 'Distinguishes biliary atresia from neonatal hepatitis or Alagille syndrome (bile duct paucity).' },
        { id: 'a1at', name: 'α₁-Antitrypsin Phenotype & TORCH Screen', cat: 'Spec', result: 'PiMM (normal) · TORCH negative', ref: 'Normal', flag: 'normal', key: false, pearl: 'Excludes α₁-antitrypsin deficiency and congenital TORCH cholestasis.' }
      ],
      branch2: {
        prompt: 'Extrahepatic biliary atresia is confirmed at 4 weeks of age. What is the urgent surgical procedure and why is timing critical?',
        options: [
          {
            id: 'kasai',
            label: 'Urgent Kasai hepatoportoenterostomy BEFORE 60 days of life (anastomosing Roux-en-Y jejunum directly to porta hepatis)',
            feedback: 'Correct! Performing the Kasai portoenterostomy before 60 days (ideally < 45 days) restores bile drainage and delays/prevents biliary cirrhosis and liver transplant.',
            lead: 'biliary_atresia',
            ruleOut: ['physio', 'crigler', 'gal']
          },
          {
            id: 'wait',
            label: 'Observe until 6 months for spontaneous recanalization',
            feedback: 'Waiting past 2–3 months allows irreversible progressive biliary cirrhosis and portal hypertension.',
            ruleOut: ['physio', 'crigler']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'biliary_atresia',
        options: [
          { id: 'biliary_atresia', short: 'Biliary atresia', label: 'Extrahepatic biliary atresia (requiring early Kasai portoenterostomy)', rationale: '4-week-old with persistent jaundice, dark urine (conjugated bilirubinuria), acholic stools, Direct bili 6.5, GGT 640, triangular cord sign on US, and absent bowel excretion on HIDA.' },
          { id: 'physio', short: 'Physiologic / breast-milk jaundice', label: 'Physiologic or breast-milk jaundice', rationale: 'Causes UNCONJUGATED hyperbilirubinemia, normal yellow stools, normal urine color, and normal GGT.' },
          { id: 'crigler', short: 'Crigler-Najjar syndrome', label: 'Crigler-Najjar syndrome (UGT1A1 absence)', rationale: 'Absent glucuronidation causes extreme UNCONJUGATED hyperbilirubinemia (kernicterus risk) with pale bile and zero direct bilirubin.' },
          { id: 'gal', short: 'Classic galactosemia', label: 'Classic galactosemia', rationale: 'Presents in week 1 after milk feeds with vomiting, hypoglycemia, E. coli sepsis, and positive newborn screen.' }
        ]
      },
      mechanism: {
        summary: 'Extrahepatic biliary atresia is an idiopathic perinatal fibro-obliterative cholangiopathy that destroys and scars the extrahepatic biliary tree.',
        pathway: 'Obliteration of the common/hepatic bile ducts blocks bile flow from liver to duodenum. Water-soluble conjugated bilirubin regurgitates into blood and filters into urine (dark tea-colored urine), while absence of bile pigments in the gut leaves stools pale/acholic and impairs fat/vitamin K micellar absorption. Upstream canalicular pressure triggers bile ductular proliferation, portal fibrosis, and rapid progression to biliary cirrhosis unless decompressed early via Kasai hepatoportoenterostomy.',
        pearl: 'Persistent neonatal jaundice > 2 weeks → ALWAYS check Direct Bilirubin; dark urine + acholic stools + ↑↑ GGT = Biliary Atresia → Kasai < 60 days!',
        sources: ['First Aid (Step 1) — GI', 'Robbins Pathologic Basis ch 18', 'Nelson Textbook of Pediatrics']
      }
    },

    {
      id: 'case-back-pain',
      title: 'Back Pain',
      group: 'Presentations',
      map: 'lbp',
      subtitle: '64M · Nighttime thoracic/lumbar bone pain, anemia, AKI, hypercalcemia & wide globulin gap',
      vignette: 'A 64-year-old man presents with 4 months of worsening deep, boring mid-thoracic and lower back pain that wakes him up at night and is NOT relieved by lying flat. He also reports profound fatigue and two hospitalizations for pneumococcal pneumonia over the past year.',
      vitals: [
        ['BP', '128/76 mmHg', false],
        ['HR', '86 bpm', false],
        ['RR', '16/min', false],
        ['T', '36.8 °C', false]
      ],
      exam: [
        'Pale conjunctivae; focal percussion tenderness over T10 and L2 spinous processes.',
        'Straight-leg raise negative; normal lower extremity strength (5/5), DTRs, and perianal sensation/rectal tone.'
      ],
      progressiveExam: {
        btn: 'Reveal Red-Flag & Urinalysis Dipstick Clue',
        label: 'Focused Assessment',
        text: 'Red flags present (age > 50, nocturnal/rest pain, focal vertebral tenderness, recurrent encapsulated infections). Urine dipstick is NEGATIVE for albumin despite 24h urine protein of 3.2 g!'
      },
      branch1: {
        prompt: 'Why did the urine dipstick read NEGATIVE despite 3.2 g/day of proteinuria, and which malignancy does this triad suggest?',
        options: [
          {
            id: 'mech_lbp',
            label: 'Benign mechanical lumbar strain',
            feedback: 'Mechanical back strain improves with rest, does not wake patients at night, and never causes anemia, recurrent pneumococcal pneumonia, or 3.2 g proteinuria.',
            ruleOut: ['strain']
          },
          {
            id: 'myeloma_branch',
            label: 'Multiple myeloma (dipsticks detect negatively charged albumin, missing cationic monoclonal κ/λ light chains!)',
            feedback: 'Correct! Bence Jones free light chains escape routine albumin dipsticks and only show up on sulfosalicylic acid testing, UPEP, or serum free light chain assays.',
            lead: 'mm'
          }
        ]
      },
      labs: [
        { id: 'cbc', name: 'CBC & Peripheral Smear', cat: 'Heme', result: 'Hb 8.9 g/dL · MCV 90 fL · Smear: stacks of RBCs like coins (rouleaux formation)', ref: 'Hb 13.5–17.5', flag: 'low', key: true, pearl: 'High serum paraprotein neutralizes negative RBC sialic-acid repulsion, causing RBCs to stack into rouleaux!' },
        { id: 'cmp', name: 'Comprehensive Metabolic Panel', cat: 'Chem', result: 'Ca²⁺ 11.8 mg/dL [H] · Cr 2.4 mg/dL [H] · Total Protein 10.6 g/dL [HH] · Albumin 3.0 g/dL [L]', ref: 'Protein 6.0–8.3', flag: 'critical', key: true, pearl: 'CRAB features (Calcium↑, Renal injury, Anemia, Bone pain) + Total Protein − Albumin = 7.6 g/dL globulin gap!' },
        { id: 'spep', name: 'SPEP, Immunofixation & Free Light Chains', cat: 'Spec', result: 'Sharp monoclonal IgG-κ M-spike (4.8 g/dL) · Serum κ/λ ratio 140:1 · Positive urine Bence Jones κ light chains', ref: 'Polyclonal normal', flag: 'critical', key: true, pearl: 'Confirms monoclonal plasma cell gammopathy.' },
        { id: 'xray', name: 'Skeletal Survey / Low-Dose CT & Spine MRI', cat: 'Imaging', result: 'Multiple sharply demarcated "punched-out" lytic lesions in skull, ribs, and T10/L2 without osteoblastic rim · No cord compression', ref: 'Normal bone density', flag: 'critical', key: true, pearl: 'Osteoclast activation WITHOUT osteoblast repair explains why bone scans (Tc-99m) are often FALSE-NEGATIVE in myeloma!' },
        { id: 'bmbx', name: 'Bone Marrow Biopsy', cat: 'Path', result: '38% clonal plasma cells (eccentric "clock-face" nuclei, perinuclear Golgi halo / Dutcher bodies)', ref: '< 5% plasma cells', flag: 'critical', key: true, pearl: '≥ 10% clonal marrow plasma cells + ≥ 1 CRAB criterion diagnoses Multiple Myeloma.' }
      ],
      branch2: {
        prompt: 'Why is a nuclear medicine bone scan (Tc-99m) often FALSE-NEGATIVE in multiple myeloma despite widespread punched-out lytic lesions?',
        options: [
          {
            id: 'ob_suppress',
            label: 'Myeloma cells secrete RANKL (activating osteoclasts) AND DKK1/sclerostin (suppressing osteoblasts), so osteoblastic bone uptake is absent',
            feedback: 'Correct! Tc-99m bisphosphonate bone scans require active osteoblastic mineralization; pure osteolytic myeloma lesions appear "cold" (use skeletal survey / low-dose whole-body CT instead).',
            lead: 'mm',
            ruleOut: ['met_prostate', 'strain', 'osteomyelitis']
          },
          {
            id: 'blastic',
            label: 'Myeloma produces purely osteoblastic sclerotic metastases',
            feedback: 'Osteoblastic sclerotic lesions occur in prostate cancer (elevated Alk Phos + hot bone scan), whereas myeloma is purely lytic (normal Alk Phos!).',
            ruleOut: ['met_prostate']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'mm',
        options: [
          { id: 'mm', short: 'Multiple myeloma', label: 'Multiple myeloma (CRAB + IgG-κ M-spike)', rationale: 'Red-flag nocturnal bone pain, CRAB (Ca²⁺ 11.8, Cr 2.4, Hb 8.9, lytic lesions), rouleaux, wide globulin gap, dipstick-negative Bence Jones proteinuria, and 38% marrow plasma cells.' },
          { id: 'met_prostate', short: 'Metastatic prostate cancer', label: 'Osteoblastic bone metastases (prostate cancer)', rationale: 'Causes sclerotic pelvic/lumbar lesions with markedly elevated alkaline phosphatase and PSA, without M-spike or Bence Jones proteinuria.' },
          { id: 'osteomyelitis', short: 'Vertebral osteomyelitis', label: 'Vertebral osteomyelitis / discitis', rationale: 'Presents with fever, elevated WBC/ESR/CRP, and endplate destruction crossing the intervertebral disc space on MRI, not punched-out lytic lesions and an M-spike.' },
          { id: 'strain', short: 'Mechanical back pain', label: 'Degenerative disc / mechanical strain', rationale: 'Lacks systemic red flags, CRAB abnormalities, and monoclonal gammopathy.' }
        ]
      },
      mechanism: {
        summary: 'Multiple myeloma is a malignant proliferation of post-germinal-center clonal plasma cells in the bone marrow producing a monoclonal immunoglobulin (M-protein) and/or free light chains.',
        pathway: 'Marrow plasma cells secrete IL-6 (autocrine/paracrine growth) and RANKL while inhibiting osteoblasts (DKK1) → purely lytic bone destruction, severe pain, and hypercalcemia (normal Alk Phos). Excess filtered κ/λ light chains precipitate with Tamm-Horsfall uromodulin in distal tubules → myeloma cast nephropathy (AKI). Monoclonal IgG crowds out normal polyclonal Ig diversity → recurrent encapsulated bacterial infections (S. pneumoniae).',
        pearl: 'Back pain + Anemia + ↑ Cr + ↑ Ca²⁺ + Wide protein-albumin gap + Dipstick-negative proteinuria = Multiple Myeloma (order SPEP + free light chains + whole-body low-dose CT, NOT a bone scan).',
        sources: ['First Aid (Step 1) — Heme/Onc & MSK', 'Robbins Pathologic Basis ch 13', 'Harrison Principles of Internal Medicine']
      }
    },

    {
      id: 'case-muscle-cramps',
      title: 'Muscle Cramps',
      group: 'Presentations',
      map: 'muscle',
      subtitle: '19M · Exercise-induced cramps, myoglobinuria, "second wind" & flat forearm lactate',
      vignette: 'A 19-year-old man presents with lifelong painful muscle cramps and stiffness that begin within 90 seconds of sprinting, carrying heavy boxes, or doing push-ups. Twice after pushing through severe cramps he noticed dark cola-colored urine.',
      vitals: [
        ['BP', '118/72 mmHg', false],
        ['HR', '76 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Normal resting muscle bulk and 5/5 strength; no hepatomegaly or cardiomegaly.',
        'Normal fasting blood glucose; no fasciculations or myotonia.'
      ],
      progressiveExam: {
        btn: 'Reveal Characteristic Exercise Recovery Clue',
        label: 'Second-Wind Phenomenon',
        text: 'Patient notes that if he slows down or rests briefly when cramping starts after 2 minutes, the pain subsides and he can suddenly resume moderate exercise easily ("second wind").'
      },
      branch1: {
        prompt: 'Cramps within MINUTES of anaerobic/high-intensity exercise + myoglobinuria + "second wind" localizes to which fuel pathway?',
        options: [
          {
            id: 'fao',
            label: 'Mitochondrial fatty acid β-oxidation (CPT-II deficiency)',
            feedback: 'Fatty acid oxidation defects (CPT-II) cause rhabdomyolysis after PROLONGED fasting or sustained endurance exercise (> 30–60 min), and have NO second-wind phenomenon.',
            ruleOut: ['cpt2']
          },
          {
            id: 'glycogen',
            label: 'Skeletal muscle glycogenolysis (McArdle disease / GSD Type V)',
            feedback: 'Correct! During the first minutes of intense exertion, muscle relies on anaerobic glycogenolysis; once blood flow dilates and delivers plasma glucose and free fatty acids, the "second wind" kicks in!',
            lead: 'mcardle'
          }
        ]
      },
      labs: [
        { id: 'ck', name: 'Serum Creatine Kinase (Post-Exercise)', cat: 'Chem', result: '16,400 U/L (markedly elevated)', ref: '30–200 U/L', flag: 'critical', key: true, pearl: 'Exercise-induced rhabdomyolysis from ATP depletion in contracting myofibers.' },
        { id: 'ua', name: 'Urinalysis (Dipstick + Microscopy)', cat: 'Urine', result: 'Dipstick 3+ blood · Microscopy 0–1 RBC/hpf (myoglobinuria)', ref: 'Negative blood', flag: 'critical', key: true, pearl: 'Positive heme on dipstick with absent RBCs under the microscope = myoglobinuria (or hemoglobinuria).' },
        { id: 'lac', name: 'Non-Ischemic Forearm Exercise Test', cat: 'Metab', result: 'Serum NH₃ rises robustly · Serum LACTATE FAILS to rise (flat curve)', ref: 'Lactate rises 3–5×', flag: 'critical', key: true, pearl: 'Diagnostic! Muscle cannot break down glycogen to pyruvate/lactate, while AMP deaminase still generates ammonia normally.' },
        { id: 'acyl', name: 'Plasma Acylcarnitines & Fasting Ketones', cat: 'Metab', result: 'Normal acylcarnitine profile · Normal fasting ketogenesis', ref: 'Normal', flag: 'normal', key: false, pearl: 'Rules out CPT-II / fatty acid oxidation defects; liver glycogen phosphorylase (Hers disease) is intact too.' },
        { id: 'bx', name: 'Muscle Biopsy & PYGM Sequencing', cat: 'Path', result: 'Subsarcolemmal PAS-positive glycogen vacuoles · Absent myophosphorylase stain · Biallelic PYGM mutations', ref: 'Normal enzyme activity', flag: 'abnormal', key: false, pearl: 'Confirms McArdle disease (skeletal muscle isoform PYGM deficiency).' }
      ],
      branch2: {
        prompt: 'Why do fasting blood glucose and liver size remain normal in McArdle disease (GSD V) unlike von Gierke (GSD I)?',
        options: [
          {
            id: 'isoform',
            label: 'Skeletal muscle uses a distinct myophosphorylase gene (PYGM), whereas liver glycogenolysis (PYGL) and gluconeogenesis are intact',
            feedback: 'Correct! Muscle glycogen cannot export glucose to blood anyway (muscle lacks glucose-6-phosphatase); hepatic glycogenolysis maintains normal fasting glucose.',
            lead: 'mcardle',
            ruleOut: ['cpt2', 'vongierke', 'pompe']
          },
          {
            id: 'g6pase',
            label: 'Glucose-6-phosphatase in muscle compensates for lost glycogen phosphorylase',
            feedback: 'Skeletal muscle does NOT express glucose-6-phosphatase—muscle glycogen fuels muscle contraction locally.',
            ruleOut: ['vongierke']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'mcardle',
        options: [
          { id: 'mcardle', short: 'McArdle disease (GSD V)', label: 'McArdle disease (GSD Type V — muscle glycogen phosphorylase deficiency)', rationale: 'Early exercise cramps, myoglobinuria, "second wind" phenomenon, flat lactate with normal ammonia rise on forearm exercise test, and normal fasting glucose.' },
          { id: 'cpt2', short: 'CPT-II deficiency', label: 'Carnitine palmitoyltransferase II (CPT-II) deficiency', rationale: 'Triggered by prolonged fasting or > 30-min endurance exercise, shows normal lactate rise on forearm test, and lacks a second wind.' },
          { id: 'pompe', short: 'Pompe disease (GSD II)', label: 'Pompe disease (acid α-glucosidase deficiency)', rationale: 'Lysosomal glycogen accumulation causing severe infantile/progressive cardiomegaly, hypotonia, and respiratory muscle weakness—not sprint-induced cramps with second wind.' },
          { id: 'vongierke', short: 'von Gierke (GSD I)', label: 'von Gierke disease (GSD Type I)', rationale: 'Hepatic glucose-6-phosphatase deficiency presenting in infancy with severe fasting hypoglycemia, lactic acidosis, hyperuricemia, and massive hepatomegaly.' }
        ]
      },
      mechanism: {
        summary: 'McArdle disease is an autosomal recessive deficiency of skeletal muscle glycogen phosphorylase (PYGM), blocking the rate-limiting step of muscle glycogenolysis.',
        pathway: 'At the onset of anaerobic burst exercise, contracting myocytes depend on breaking down intramuscular glycogen into glucose-1-phosphate → glycolysis → ATP (and lactate). Without PYGM, ATP falls rapidly, stalling SERCA Ca²⁺ reuptake and myosin release → painful contractures, sarcolemmal breakdown, CK surge, and myoglobinuria (risking ATN). Resting briefly allows hyperemia to deliver blood-borne glucose and free fatty acids, producing the signature "second wind" (enhanced by pre-exercise sucrose).',
        pearl: 'McArdle = Muscle (GSD V): painful cramps in first minutes + myoglobinuria + "second wind" + flat lactate on forearm test!',
        sources: ['First Aid (Step 1) — Biochemistry', 'Marks Basic Medical Biochemistry ch 28', 'Robbins Pathologic Basis ch 5']
      }
    },

    {
      id: 'case-pruritus',
      title: 'Pruritus',
      group: 'Presentations',
      map: 'immlivsim',
      subtitle: '48F · Generalized nocturnal itching, xanthelasma, ↑ Alk Phos & positive AMA',
      vignette: 'A 48-year-old woman presents with 9 months of severe, generalized itching—worst on her palms, soles, and legs at night—plus profound daytime fatigue. She has no primary skin rash, no new soaps or drugs, and takes no oral contraceptives or anabolic steroids.',
      vitals: [
        ['BP', '118/74 mmHg', false],
        ['HR', '74 bpm', false],
        ['RR', '14/min', false],
        ['T', '36.7 °C', false]
      ],
      exam: [
        'Soft yellowish plaques around medial upper eyelids (xanthelasma); linear scratch excoriations without primary urticaria or burrows.',
        'Mild scleral icterus; smooth hepatomegaly 2 cm below costal margin; dry eyes and mouth (Sicca symptoms).'
      ],
      progressiveExam: {
        btn: 'Reveal Autoimmune & Bowel History',
        label: 'Focused History',
        text: 'Has Hashimoto thyroiditis and dry gritty eyes (Sjögren overlap); NO history of ulcerative colitis or bloody diarrhea.'
      },
      branch1: {
        prompt: 'Generalized pruritus without a primary rash + xanthelasma + fatigue in a middle-aged woman prioritizes checking which organ system?',
        options: [
          {
            id: 'cholestasis',
            label: 'Cholestatic liver disease (hepatic panel: Alk Phos, GGT, bilirubin)',
            feedback: 'Correct! Intrahepatic or extrahepatic cholestasis retains bile acids and pruritogenic lysophosphatidic acid/autotaxin, causing severe nocturnal pruritus and hypercholesterolemic xanthelasma before frank jaundice.',
            lead: 'pbc'
          },
          {
            id: 'histamine',
            label: 'Treat empirically with antihistamines for chronic idiopathic urticaria',
            feedback: 'Cholestatic pruritus is NOT primarily histamine-mediated (antihistamines fail; cholestyramine/rifampin work)—always check LFTs in unexplained persistent generalized pruritus!',
            ruleOut: ['scabies']
          }
        ]
      },
      labs: [
        { id: 'lft', name: 'Hepatic Panel', cat: 'Chem', result: 'Alk Phos 610 U/L [HH] · GGT 425 U/L [HH] · AST 68 · ALT 74 · Total Bili 1.9 mg/dL', ref: 'Alk Phos 40–130', flag: 'critical', key: true, pearl: 'Disproportionately elevated Alk Phos + GGT confirms cholestatic (biliary) hepatobiliary injury rather than hepatocellular necrosis.' },
        { id: 'us', name: 'RUQ Abdominal Ultrasound', cat: 'Imaging', result: 'Normal common bile duct (4 mm) · No gallstones, mass, or intrahepatic ductal dilation', ref: 'CBD < 6 mm', flag: 'normal', key: true, pearl: 'Normal bile ducts exclude extrahepatic mechanical obstruction (stones/pancreatic head mass) and point to intrahepatic small-duct cholestasis.' },
        { id: 'ama', name: 'Anti-Mitochondrial Antibodies (AMA) & IgM', cat: 'Immune', result: 'AMA strongly positive (1:640) · Serum IgM markedly elevated · p-ANCA negative', ref: 'AMA negative', flag: 'critical', key: true, pearl: 'AMA (against mitochondrial pyruvate dehydrogenase E2) is > 95% sensitive and specific for Primary Biliary Cholangitis!' },
        { id: 'lipid', name: 'Fasting Lipid Panel', cat: 'Chem', result: 'Total Cholesterol 385 mg/dL [HH] (lipoprotein-X)', ref: '< 200 mg/dL', flag: 'high', key: false, pearl: 'Biliary stasis regurgitates biliary lipids into blood (lipoprotein-X), producing xanthelasma and xanthomas.' },
        { id: 'bx', name: 'Liver Biopsy Note', cat: 'Path', result: 'Lymphocytic & granulomatous destruction of small interlobular bile ducts ("florid duct lesion")', ref: 'Intact portal bile ducts', flag: 'abnormal', key: false, pearl: 'Granulomatous destruction of small intrahepatic ducts separates PBC from PSC (fibrous "onion-skinning" of medium/large ducts).' }
      ],
      branch2: {
        prompt: 'Cholestatic LFTs + normal ultrasound + strongly positive AMA (1:640) + elevated IgM. What separates PBC from PSC and what is first-line therapy?',
        options: [
          {
            id: 'udca',
            label: 'PBC (female, AMA+, small-duct florid lesion) vs PSC (male + UC, p-ANCA+, MRCP beading) → treat with Ursodeoxycholic acid (UDCA)',
            feedback: 'Correct! UDCA displaces toxic hydrophobic bile acids, stimulates choleresis, and slows progression to cirrhosis; cholestyramine binds gut bile acids to relieve pruritus.',
            lead: 'pbc',
            ruleOut: ['psc', 'aih', 'choledocho', 'scabies']
          },
          {
            id: 'steroids',
            label: 'High-dose prednisone + azathioprine as in autoimmune hepatitis',
            feedback: 'Steroids + azathioprine treat hepatocellular Autoimmune Hepatitis (anti-smooth muscle / ANA, sky-high AST/ALT), NOT PBC!',
            ruleOut: ['aih']
          }
        ]
      },
      commit: {
        prompt: 'Commit your final diagnosis:',
        answer: 'pbc',
        options: [
          { id: 'pbc', short: 'Primary biliary cholangitis', label: 'Primary biliary cholangitis (PBC)', rationale: 'Middle-aged woman with severe pruritus, xanthelasma, Sjögren/Hashimoto overlap, cholestatic LFTs, normal CBD on US, elevated IgM, and strongly positive AMA.' },
          { id: 'psc', short: 'Primary sclerosing cholangitis', label: 'Primary sclerosing cholangitis (PSC)', rationale: 'Predominantly affects men with ulcerative colitis, shows p-ANCA positivity, and exhibits alternating strictures/dilations ("beading") on MRCP—AMA is negative.' },
          { id: 'aih', short: 'Autoimmune hepatitis', label: 'Autoimmune hepatitis (AIH)', rationale: 'Presents with a hepatocellular pattern (AST/ALT 500–1000+), elevated IgG, and ANA/anti-smooth muscle antibodies.' },
          { id: 'choledocho', short: 'Choledocholithiasis', label: 'Extrahepatic biliary obstruction (choledocholithiasis)', rationale: 'Causes acute RUQ pain, dilated common bile duct on ultrasound, and negative AMA.' },
          { id: 'scabies', short: 'Primary dermatosis', label: 'Scabies / primary allergic dermatitis', rationale: 'Produces burrows/papules on webspaces and normal hepatic panel.' }
        ]
      },
      mechanism: {
        summary: 'Primary biliary cholangitis is a T-cell–mediated autoimmune destruction of small intrahepatic interlobular bile ducts strongly associated with anti-mitochondrial antibodies (AMA) targeting the E2 subunit of pyruvate dehydrogenase.',
        pathway: 'Portal lymphoplasmacytic infiltrates and non-caseating granulomas destroy small bile ducts ("florid duct lesion"), impairing bile salt excretion into the duodenum. Accumulated bile salts and autotaxin/lysophosphatidic acid deposit in skin (severe nocturnal pruritus), biliary cholesterol refluxes into plasma (lipoprotein-X → xanthelasma), and lack of luminal bile salts impairs fat-soluble vitamin absorption (osteopenia/osteomalacia, bruising). Ursodeoxycholic acid (UDCA) enriches the bile pool with hydrophilic cytoprotective bile acid.',
        pearl: 'Middle-aged woman + pruritus + xanthelasma + ↑↑ Alk Phos + AMA(+) + ↑ IgM = PBC (treat with UDCA; pruritus with cholestyramine).',
        sources: ['First Aid (Step 1) — GI', 'Robbins Pathologic Basis ch 18', 'Harrison Principles of Internal Medicine']
      }
    }
  );

  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffleDeterministic(arr, seedKey) {
    var out = arr.slice();
    var s = hashSeed(seedKey) || 1;
    for (var i = out.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var j = s % (i + 1);
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function makeCase(c) {
    c.branch1.options = shuffleDeterministic(c.branch1.options, c.id + ':b1');
    c.branch2.options = shuffleDeterministic(c.branch2.options, c.id + ':b2');
    c.commit.options = shuffleDeterministic(c.commit.options, c.id + ':commit');
    return {
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      group: c.group,
      map: c.map,
      render: function (root) {
        return renderCase(c, root);
      }
    };
  }

  var exported = [];
  for (var i = 0; i < CASES.length; i++) {
    exported.push(makeCase(CASES[i]));
  }
  window.labCases = exported;
})();
