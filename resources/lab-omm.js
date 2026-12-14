/* Osteopathic lab. Classic IIFE. window.labOmm(root, id)
   ids: body, chapman, viscera, sacrum, spine, gait, safety, integrated
   Schematic study aid. Not a treatment protocol. L and R denote patient sides. */
(function (window, document) {
  "use strict";

  var CSS = [
    ".lab-omm{color:var(--ink,#1b1915);width:100%;font:15px/1.5 ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif}",
    ".lab-omm *,.lab-omm *::before,.lab-omm *::after{box-sizing:border-box}",
    ".lab-omm h2{font-size:1.15rem;line-height:1.3;margin:0 0 .2rem;font-weight:650}",
    ".lab-omm h3{font-size:1rem;margin:.8rem 0 .3rem;font-weight:650}",
    ".lab-omm p{margin:.35rem 0}",
    ".lab-omm .omm-lead{max-width:70ch}",
    ".lab-omm .omm-grid{display:grid;grid-template-columns:minmax(220px,1fr) minmax(240px,1.05fr);gap:1rem;align-items:start}",
    "@media(max-width:800px){.lab-omm .omm-grid{grid-template-columns:1fr}}",
    ".lab-omm .omm-stage{position:relative;border:1px solid var(--line,#d8d2c6);border-radius:12px;background:var(--paper,#f6f3ec);min-height:240px}",
    ".lab-omm canvas.omm-cv{width:100%;height:420px;display:block;touch-action:none;border-radius:12px}",
    "@media(max-width:800px){.lab-omm canvas.omm-cv{height:320px}}",
    ".lab-omm .omm-drag{cursor:grab}.lab-omm .omm-drag:active{cursor:grabbing}",
    ".lab-omm .omm-row{display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;margin:.45rem 0}",
    ".lab-omm .omm-choices{display:flex;flex-direction:column;align-items:stretch;gap:.4rem;margin:.45rem 0}",
    ".lab-omm .omm-choices button{text-align:left}",
    ".lab-omm .omm-seg{display:flex;flex-wrap:wrap;gap:.35rem}",
    ".lab-omm button[aria-pressed='true']{outline:2px solid var(--accent,#0e6b52);outline-offset:2px}",
    ".lab-omm button.omm-hot{position:absolute;width:24px;height:24px;min-width:24px;min-height:24px;padding:0;border-radius:50%;border:2px solid var(--accent,#0e6b52);background:var(--paper,#fff);color:var(--ink,#1b1915);transform:translate(-50%,-50%);z-index:2}",
    ".lab-omm button.omm-hot[aria-pressed='true']{background:var(--accent,#0e6b52);color:var(--paper,#fff)}",
    ".lab-omm button.omm-hot.omm-bad{box-shadow:0 0 0 2px var(--ink,#1b1915)}",
    ".lab-omm .omm-fig{position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:5/7}",
    ".lab-omm .omm-fig svg{position:absolute;inset:0;width:100%;height:100%}",
    ".lab-omm svg.omm-draw{color:var(--ink,#1b1915)}",
    ".lab-omm svg.omm-draw path,.lab-omm svg.omm-draw ellipse,.lab-omm svg.omm-draw line,.lab-omm svg.omm-draw circle,.lab-omm svg.omm-draw polyline,.lab-omm svg.omm-draw rect{fill:none;stroke:currentColor;stroke-width:1.75;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}",
    ".lab-omm svg.omm-draw .omm-fill{fill:var(--accent,#0e6b52);stroke:var(--accent,#0e6b52)}",
    ".lab-omm svg.omm-draw polyline.omm-fill,.lab-omm svg.omm-draw line.omm-fill{fill:none;stroke:var(--accent,#0e6b52);stroke-width:4}",
    ".lab-omm svg.omm-draw polyline.omm-soft{fill:none;stroke-width:2.5}",
    ".lab-omm svg.omm-draw .omm-soft{stroke:currentColor;opacity:.45}",
    ".lab-omm svg.omm-draw text{fill:currentColor;stroke:none;font-family:ui-sans-serif,system-ui,sans-serif}",
    ".lab-omm .omm-fb{border-left:4px solid var(--line,#ccc);padding:.5rem .7rem;margin:.55rem 0}",
    ".lab-omm .omm-fb.ok{border-left-color:var(--accent,#0e6b52)}",
    ".lab-omm .omm-fb.no{border-left-color:var(--ink,#1b1915)}",
    ".lab-omm .omm-src{font-size:.78rem;opacity:.82;margin-top:.85rem;max-width:78ch}",
    ".lab-omm .omm-kpis{display:flex;flex-wrap:wrap;gap:.7rem;font-size:.85rem}",
    ".lab-omm .omm-cap{font-size:.8rem;opacity:.85;margin:.25rem 0 .5rem}",
    ".lab-omm .omm-tally{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}",
    "@media(max-width:800px){.lab-omm .omm-tally{grid-template-columns:1fr}}",
    ".lab-omm .omm-tally-col{background:#FAF8F3;color:#22241F;border:1px solid #E4DED3;border-radius:10px;padding:8px 10px;min-height:88px}",
    ".lab-omm .omm-tally-col h3{margin:0 0 6px;font-size:.92rem;color:#1F6F68}",
    ".lab-omm .omm-tally-col p{margin:0 0 6px;font-size:.84rem;line-height:1.35}",
    ".lab-omm .omm-chip{display:inline-block;background:#1F6F68;color:#FAF8F3;font-size:12px;font-weight:600;border-radius:6px;padding:3px 8px;margin:0 0 6px}",
    ".lab-omm label.omm-lab{display:flex;flex-direction:column;gap:.15rem;font-size:.85rem;margin:.3rem 0}",
    ".lab-omm input[type=range]{width:100%}",
    ".lab-omm .omm-read{min-height:4.5rem}",
    ".lab-omm :focus-visible{outline:2px solid var(--accent,#0e6b52);outline-offset:2px}",
    ".lab-omm .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}",
    "@media(prefers-reduced-motion:reduce){.lab-omm *{animation:none!important;transition:none!important}}"
  ].join("\n");

  var SRC = {
    body: "Foundations of Osteopathic Medicine, 5e, ch. 6, 31, 35, 37, and 38. Atlas of Osteopathic Techniques, 4e, ch. 5.",
    chapman: "An Osteopathic Approach to Diagnosis and Treatment, 4e, ch. 22, and the OCOM Week 5 Chapman chart. Osmosis often places the posterior point on one transverse process; the lab chart uses the intertransverse space. Palpate anterior, then confirm posterior. Treat anterior, then posterior.",
    viscera: "Foundations of Osteopathic Medicine, 5e, ch. 6 and ch. 43. Wide-dynamic-range interneurons are the shared dorsal-horn cells Louisa Burns and later authors used to explain the reflex.",
    sacrum: "Foundations of Osteopathic Medicine, 5e, ch. 38 (Table 38.1) and ch. 31; Atlas of Osteopathic Techniques, 4e, ch. 10. Where those two differ, both are noted. The oblique axes are a teaching model.",
    spine: "Foundations of Osteopathic Medicine, 5e, ch. 31. Atlas of Osteopathic Techniques, 4e, ch. 5. Fryette described thoracic and lumbar coupling. The cervical rules follow joint shape.",
    gait: "Stance is about 60% of the cycle and swing about 40% (Perry, Gait Analysis). Sacral walking: Foundations of Osteopathic Medicine, 5e, ch. 38. A short right leg favors extra left stance and a left-on-left torsion.",
    safety: "Foundations of Osteopathic Medicine, 5e, ch. 93, plus the visceral contraindications used in standard OMM teaching (splenic pump, liver pump, surgical abdomen, aortic aneurysm).",
    integrated: "Composite teaching cases from the same sources. They are not retired licensing items. Emergency care comes before OMT."
  };

  function ensureCss() {
    if (document.getElementById("lab-omm-css")) return;
    var s = document.createElement("style");
    s.id = "lab-omm-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null) return;
      if (k === "class") el.className = attrs[k];
      else el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function svg(tag, attrs, kids) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null) return;
      el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c == null) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function colors(node) {
    var s = getComputedStyle(node);
    function v(name, fb) {
      var x = (s.getPropertyValue(name) || "").trim();
      return x || fb;
    }
    return {
      ink: v("--ink", "#1b1915"),
      paper: v("--paper", "#f6f3ec"),
      line: v("--line", "#d8d2c6"),
      accent: v("--accent", "#0e6b52")
    };
  }

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function shuffle(list) {
    var a = list.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fitCanvas(canvas) {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = Math.max(1, r.width);
    var cssH = Math.max(1, r.height);
    var bw = Math.round(cssW * dpr);
    var bh = Math.round(cssH * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: cssW, h: cssH };
  }

  function source(text) {
    return h("p", { class: "omm-src" }, [text]);
  }

  function btn(label, fn) {
    var b = h("button", { type: "button" }, [label]);
    b.addEventListener("click", fn);
    return b;
  }

  function liveBox() {
    return h("div", { class: "omm-fb", role: "status", "aria-live": "polite" });
  }

  /* ---------- body ---------- */

  var JOINTS = [
    ["head", 0, 6.55, 0.05],
    ["neck", 0, 5.65, 0],
    ["c7", 0, 5.25, -0.22],
    ["stern", 0, 4.65, 0.42],
    ["t7", 0, 4.15, -0.28],
    ["abd", 0, 3.45, 0.4],
    ["l3", 0, 3.05, -0.22],
    ["sac", 0, 2.4, -0.12],
    ["shL", -1.2, 5.15, 0],
    ["shR", 1.2, 5.15, 0],
    ["elL", -1.75, 4.05, 0.08],
    ["elR", 1.75, 4.05, 0.08],
    ["wrL", -1.9, 3.05, 0.12],
    ["wrR", 1.9, 3.05, 0.12],
    ["hipL", -0.58, 2.25, 0],
    ["hipR", 0.58, 2.25, 0],
    ["knL", -0.62, 1.15, 0.04],
    ["knR", 0.62, 1.15, 0.04],
    ["anL", -0.62, 0.12, 0],
    ["anR", 0.62, 0.12, 0],
    ["ftL", -0.62, 0.02, 0.42],
    ["ftR", 0.62, 0.02, 0.42]
  ];

  var BONES = [
    ["neck", "head", 5], ["c7", "neck", 5], ["t7", "c7", 7], ["l3", "t7", 6], ["sac", "l3", 6],
    ["shL", "c7", 4], ["shR", "c7", 4], ["elL", "shL", 3.5], ["elR", "shR", 3.5],
    ["wrL", "elL", 3], ["wrR", "elR", 3],
    ["hipL", "sac", 5], ["hipR", "sac", 5], ["knL", "hipL", 4], ["knR", "hipR", 4],
    ["anL", "knL", 3.5], ["anR", "knR", 3.5], ["ftL", "anL", 3], ["ftR", "anR", 3]
  ];

  var REGIONS = [
    { id: "cranium", name: "Head and OA", at: "head", face: "any", yaw: 0.35,
      text: "The occipitoatlantal joint couples sidebending and rotation to opposite sides in flexion, extension, and neutral. It is named for the position that frees it. The vagus leaves through the jugular foramen, so tissue change at OA, C1, and C2 tracks vagal afferents from the heart, lungs, and gut as far as the distal third of the transverse colon. Suboccipital release is aimed at that tone. Abrupt cervical rotation is a relative contraindication when vertebral-artery or carotid disease is a concern." },
    { id: "cervical", name: "Cervical spine", at: "c7", face: "back", yaw: Math.PI,
      text: "The atlantoaxial joint is tested in rotation and accounts for about half of cervical rotation. C2 through C6 couple sidebending and rotation to the same side whether the neck is flexed, neutral, or extended. C7 has thoracic-type inferior facets and tends to follow Fryette. Head and neck sympathetics come from about T1 to T4 and climb the cervical chain. Most posterior Chapman points for the head and neck sit on C1 or C2." },
    { id: "thorax", name: "Thorax and ribs", at: "t7", face: "back", yaw: Math.PI * 0.92,
      text: "On boards, ribs 1 to 5 are pump handle (the chest deepens), ribs 6 to 10 are bucket handle (the chest widens), and ribs 11 to 12 are caliper. An inhaled rib stops first on exhalation. An exhaled rib stops first on inhalation. The key rib is the bottom of an inhaled group and the top of an exhaled group (BITE). The sympathetic trunk lies just in front of the rib heads. Rib raising briefly stimulates sympathetic firing, then lowers it; a long hold inhibits. Open the thoracic inlet, T1 and the first ribs and the manubrium, before a lymphatic pump." },
    { id: "lumbar", name: "Lumbar spine", at: "l3", face: "back", yaw: Math.PI,
      text: "In the neutral thoracic and lumbar spine, sidebending and rotation go to opposite sides, usually as a group, with rotation toward the convexity (Type I). A single flexed or extended segment couples them to the same side (Type II). Segments are named for ease: L5 F RR SR is flexed, rotated right, sidebent right. An extended Type II segment can be the mark of a viscerosomatic reflex. In psoas syndrome the key lesion is an L1 or L2 flexed segment rotated toward the tight psoas. Treat that segment or the lower findings return. Acute spasm prefers cold, not heat. Do not use HVLA at an acute disc with radicular pain, a fracture, metastasis, or infection." },
    { id: "pelvis", name: "Sacrum and pelvis", at: "sac", face: "back", yaw: Math.PI * 0.85,
      text: "Standing flexion lets the legs pull on the pelvis, so the side that rides farther points to an innominate. Seated, the femurs brace the innominates, so the test points to the sacrum. Nutation carries the sacral base forward and comes with lumbar extension. The middle transverse axis is the postural one. Innominates rotate about the inferior transverse axis in gait. Oblique axes are the torsion axes: left stance drives a left-on-left pattern. A positive spring test means the base does not move forward." },
    { id: "abdomen", name: "Abdomen and ganglia", at: "abd", face: "front", yaw: 0,
      text: "The celiac ganglion, near the upper border of L1, carries T5 to T9 to the stomach, liver, gallbladder, pancreas, and spleen. The superior mesenteric ganglion, about L1 to L2, supplies the small bowel and proximal colon. The inferior mesenteric ganglion, about L3, supplies the distal colon and rectum (T12 to L2). The vagus reaches only through the proximal two-thirds of the transverse colon. Pelvic splanchnics, S2 to S4, take over after that. Do not do abdominal work over a known or suspected aortic aneurysm, or on a surgical abdomen: appendicitis, obstruction, a strangulated hernia, or a silent ileus." },
    { id: "arm", name: "Upper limb", at: "elR", face: "any", yaw: -0.9,
      text: "The arms receive sympathetics from about T2 to T7, sometimes charted through T8. There is no parasympathetic supply to either limb. The anterior Chapman point for the upper extremity is the 3rd intercostal space, with the posterior point at T3 to T4. First-rib and scalene restriction can narrow the thoracic inlet above this region." },
    { id: "leg", name: "Lower limb", at: "knL", face: "any", yaw: 1.05,
      text: "The legs receive sympathetics from about T11 to L2, and no parasympathetics. A short leg unlevels the sacral base. A short right leg means more time in left stance and favors a left-on-left forward torsion if that motion sticks. Chapman points for the colon run the iliotibial band, cecum at the right greater trochanter and sigmoid at the left. Lower-limb sciatica points are described on the thigh and leg, with a posterior point on the upper sacrum inside the SI joint." }
  ];

  function renderBody(root, offs) {
    var state = { yaw: 0.5, pitch: 0.15, id: "cranium", hits: [] };
    var stage = h("div", { class: "omm-stage", tabindex: "0", role: "application",
      "aria-label": "Rotatable body. Arrow keys turn it. Choose a region from the list or click the figure." });
    var canvas = h("canvas", { class: "omm-cv omm-drag", "aria-hidden": "true" });
    stage.appendChild(canvas);
    var read = h("div", { class: "omm-read" });
    var row = h("div", { class: "omm-row" });
    [["Front", 0.15], ["Left side", Math.PI / 2], ["Back", Math.PI], ["Right side", -Math.PI / 2]].forEach(function (pair) {
      row.appendChild(btn(pair[0], function () { state.yaw = pair[1]; state.pitch = 0.12; draw(); }));
    });
    var list = h("div", { class: "omm-row", role: "group", "aria-label": "Regions" });
    var regionBtns = {};
    REGIONS.forEach(function (r) {
      var b = h("button", { type: "button", "aria-pressed": r.id === state.id ? "true" : "false" }, [r.name]);
      b.addEventListener("click", function () { select(r.id, true); });
      regionBtns[r.id] = b;
      list.appendChild(b);
    });
    function select(id, turn) {
      state.id = id;
      Object.keys(regionBtns).forEach(function (k) {
        regionBtns[k].setAttribute("aria-pressed", k === id ? "true" : "false");
      });
      var r = REGIONS.filter(function (x) { return x.id === id; })[0];
      if (turn && r) { state.yaw = r.yaw; state.pitch = 0.12; }
      read.textContent = "";
      read.appendChild(h("h3", {}, [r.name]));
      read.appendChild(h("p", {}, [r.text]));
      draw();
    }
    function project(p) {
      var yaw = state.yaw, pitch = state.pitch;
      var c = Math.cos(yaw), s = Math.sin(yaw);
      var x1 = -(p[0] * c + p[2] * s);
      var z1 = -p[0] * s + p[2] * c;
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      var y2 = p[1] * cp - z1 * sp;
      var z2 = p[1] * sp + z1 * cp;
      return { x1: x1, y: y2, z: z2 };
    }
    function draw() {
      var boxc = fitCanvas(canvas);
      var ctx = boxc.ctx, w = boxc.w, hh = boxc.h;
      var col = colors(stage);
      ctx.clearRect(0, 0, w, hh);
      ctx.fillStyle = "#FAF8F3";
      ctx.fillRect(0, 0, w, hh);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      var gap = 16;
      var pw = (w - 28 - gap) / 2;
      var top = 8;
      var sc = Math.min(pw / 100, (hh - 36) / 176);
      var panels = [
        { name: "Anterior", ox: 14 + (pw - 100 * sc) / 2, posterior: false },
        { name: "Posterior", ox: 14 + pw + gap + (pw - 100 * sc) / 2, posterior: true }
      ];
      state.hits = [];
      function sil(ox) {
        ctx.save();
        ctx.translate(ox, top + 8);
        ctx.scale(sc, sc);
        ctx.fillStyle = "#EFE6D2";
        ctx.strokeStyle = "#8A7A5C";
        ctx.lineWidth = 1.2 / Math.max(sc, 0.2);
        ctx.beginPath();
        ctx.ellipse(50, 16, 11, 13.5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(44, 28);
        ctx.bezierCurveTo(36, 34, 22, 38, 14, 46);
        ctx.bezierCurveTo(6, 52, 6, 66, 12, 82);
        ctx.bezierCurveTo(14, 96, 16, 104, 18, 112);
        ctx.lineTo(26, 112);
        ctx.bezierCurveTo(22, 96, 20, 80, 24, 66);
        ctx.lineTo(32, 54);
        ctx.bezierCurveTo(34, 72, 34, 90, 32, 106);
        ctx.bezierCurveTo(28, 116, 26, 122, 30, 128);
        ctx.lineTo(28, 158);
        ctx.bezierCurveTo(26, 168, 30, 172, 36, 172);
        ctx.lineTo(44, 172);
        ctx.lineTo(46, 150);
        ctx.lineTo(50, 132);
        ctx.lineTo(54, 150);
        ctx.lineTo(56, 172);
        ctx.lineTo(64, 172);
        ctx.bezierCurveTo(70, 172, 74, 168, 72, 158);
        ctx.lineTo(70, 128);
        ctx.bezierCurveTo(74, 122, 72, 116, 68, 106);
        ctx.bezierCurveTo(66, 90, 66, 72, 68, 54);
        ctx.lineTo(76, 66);
        ctx.bezierCurveTo(80, 80, 78, 96, 74, 112);
        ctx.lineTo(82, 112);
        ctx.bezierCurveTo(84, 104, 86, 96, 88, 82);
        ctx.bezierCurveTo(94, 66, 94, 52, 86, 46);
        ctx.bezierCurveTo(78, 38, 64, 34, 56, 28);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      function local(ox, x, y) {
        return { x: ox + x * sc, y: top + 8 + y * sc };
      }
      panels.forEach(function (panel) {
        sil(panel.ox);
        ctx.save();
        ctx.translate(panel.ox, top + 8);
        ctx.scale(sc, sc);
        ctx.lineWidth = 0.7;
        if (!panel.posterior) {
          ctx.strokeStyle = "rgba(138,122,92,0.55)";
          var i;
          for (i = 0; i < 12; i++) {
            var y = 50 + i * 4.15;
            ctx.beginPath();
            ctx.moveTo(34, y);
            ctx.quadraticCurveTo(50, y - 2.2, 66, y);
            ctx.stroke();
          }
          ctx.fillStyle = "#F7F1E4";
          ctx.strokeStyle = "#8A7A5C";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.rect(47.2, 50, 5.6, 46);
          ctx.fill(); ctx.stroke();
        } else {
          ctx.setLineDash([1.4, 1.2]);
          ctx.strokeStyle = "#8A7A5C";
          ctx.beginPath();
          ctx.moveTo(50, 36);
          ctx.lineTo(50, 124);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "rgba(239,230,210,0.2)";
          ctx.strokeStyle = "#8A7A5C";
          ctx.beginPath();
          ctx.moveTo(34, 52);
          ctx.quadraticCurveTo(28, 70, 36, 86);
          ctx.quadraticCurveTo(42, 74, 44, 58);
          ctx.closePath();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(66, 52);
          ctx.quadraticCurveTo(72, 70, 64, 86);
          ctx.quadraticCurveTo(58, 74, 56, 58);
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle = "#1F6F68";
        ctx.font = "600 12px IBM Plex Sans, ui-sans-serif, system-ui, sans-serif";
        ctx.fillText(panel.name + " view", panel.ox, top + 6);
        ctx.fillStyle = "#22241F";
        ctx.font = "600 12px IBM Plex Sans, ui-sans-serif, system-ui, sans-serif";
        var ptR = local(panel.ox, panel.posterior ? 82 : 18, 20);
        var ptL = local(panel.ox, panel.posterior ? 18 : 82, 20);
        ctx.fillText("Pt R", ptR.x - 12, ptR.y);
        ctx.fillText("Pt L", ptL.x - 10, ptL.y);
      });
      var spots = {
        cranium: { ant: [50, 16] },
        cervical: { post: [50, 42] },
        thorax: { post: [50, 72] },
        lumbar: { post: [50, 102] },
        pelvis: { post: [50, 120] },
        abdomen: { ant: [50, 90] },
        arm: { ant: [16, 86], post: [16, 86] },
        leg: { ant: [71, 146], post: [71, 146] }
      };
      REGIONS.forEach(function (r) {
        var spot = spots[r.id];
        if (!spot) return;
        ["ant", "post"].forEach(function (side) {
          if (!spot[side]) return;
          var panel = panels[side === "post" ? 1 : 0];
          var p = local(panel.ox, spot[side][0], spot[side][1]);
          var on = r.id === state.id;
          ctx.beginPath();
          ctx.arc(p.x, p.y, on ? 9 : 7, 0, Math.PI * 2);
          ctx.fillStyle = on ? col.accent : "#FAF8F3";
          ctx.strokeStyle = col.accent;
          ctx.lineWidth = 2;
          ctx.fill(); ctx.stroke();
          state.hits.push({ id: r.id, x: p.x, y: p.y });
        });
      });
    }
    canvas.addEventListener("click", function (e) {
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left, y = e.clientY - rect.top;
      var best = null, bestD = 28;
      state.hits.forEach(function (hit) {
        var d = Math.hypot(hit.x - x, hit.y - y);
        if (d < bestD) { bestD = d; best = hit; }
      });
      if (best) select(best.id, false);
    });
    function dragOn() {
      var drag = false, lx = 0, ly = 0;
      function down(e) {
        if (e.button != null && e.button !== 0) return;
        drag = true; lx = e.clientX; ly = e.clientY;
        if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      }
      function move(e) {
        if (!drag) return;
        state.yaw += (e.clientX - lx) * 0.01;
        state.pitch = Math.max(-0.8, Math.min(0.8, state.pitch + (e.clientY - ly) * 0.008));
        lx = e.clientX; ly = e.clientY;
        draw();
      }
      function up() { drag = false; }
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      offs.push(function () {
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
      });
    }
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { state.yaw -= 0.28; draw(); e.preventDefault(); }
      if (e.key === "ArrowRight") { state.yaw += 0.28; draw(); e.preventDefault(); }
    });
    dragOn();
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { draw(); });
      ro.observe(canvas);
      offs.push(function () { ro.disconnect(); });
    }
    root.appendChild(h("h2", {}, ["Regional navigation"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Anterior and posterior outlines. The rib cage and sternum are on the front; the vertebral column and scapulae are on the back. The dots are the regions you can select."]));
    var grid = h("div", { class: "omm-grid" });
    var left = h("div");
    left.appendChild(stage);
    left.appendChild(h("p", { class: "omm-cap" }, ["Anterior view on the left, posterior view on the right. In the anterior view, patient right is on your left."]));
    left.appendChild(row);
    grid.appendChild(left);
    var right = h("div");
    right.appendChild(list);
    right.appendChild(read);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.body));
    select("cranium", false);
  }

  /* ---------- Chapman ---------- */

  var POINTS = [
    { id: "beth", view: "ant", x: 40, y: 34, organ: "BETH: bronchi, esophagus, thyroid, and heart",
      loc: "2nd intercostal space beside the sternum",
      post: "Posterior points cluster at T2 to T3. The heart is often left-sided, T2-T3 intertransverse (Osmosis often says the T3 transverse process).",
      pearl: "Four organs share this anterior neighborhood. The history and the posterior point separate them. Chest pressure requires clinical assessment even when the point is tender." },
    { id: "lungU", view: "ant", x: 63, y: 41, organ: "Upper lung",
      loc: "3rd intercostal space",
      post: "T3-T4 intertransverse spaces.",
      pearl: "Upper lung is the 3rd intercostal space. Lower lung is the 4th, beside the sternum. Both are bilateral." },
    { id: "lungL", view: "ant", x: 37, y: 47, organ: "Lower lung",
      loc: "4th intercostal space beside the sternum",
      post: "T4-T5 intertransverse spaces.",
      pearl: "Do not swap this with the upper lung point one space above (3rd intercostal space), the heart point two spaces above (2nd intercostal space), or the stomach point one space below on the left." },
    { id: "stomach", view: "ant", x: 34, y: 54, organ: "Stomach acidity",
      loc: "Left 5th intercostal space, midclavicular line toward the sternum",
      post: "Left T5-T6 intertransverse spaces. Peristalsis is the left 6th intercostal space, T6-T7. The pylorus is on the sternum, posterior at the T10 tip and 10th rib (Osmosis often says T9).",
      pearl: "Left 5th is acidity. Right 5th is the liver." },
    { id: "liver", view: "ant", x: 64, y: 54, organ: "Liver",
      loc: "Right 5th intercostal space",
      post: "T5-T6 intertransverse spaces. An extra reflex is described along the right deltoid.",
      pearl: "Right-sided midthoracic change with right-upper-quadrant pain fits liver or gallbladder, not the stomach." },
    { id: "gb", view: "ant", x: 72, y: 61, organ: "Gallbladder",
      loc: "Right 6th intercostal space, midclavicular line toward the sternum",
      post: "Right T6-T7.",
      pearl: "Gallbladder or diaphragm irritation can also refer to the shoulder. The Chapman point itself is the 6th intercostal space." },
    { id: "spleen", view: "ant", x: 28, y: 67, organ: "Spleen",
      loc: "Left 7th intercostal space",
      post: "T7-T8 intertransverse spaces.",
      pearl: "Left 7th is spleen. Right 7th is pancreas. Do not use a splenic pump if the spleen is enlarged." },
    { id: "panc", view: "ant", x: 74, y: 68, organ: "Pancreas",
      loc: "Right 7th intercostal space",
      post: "Right T7-T8.",
      pearl: "Pancreatitis also shows vagal findings at OA, C1, and C2. That is a different reflex from this Chapman point." },
    { id: "app", view: "ant", x: 84, y: 76, organ: "Appendix",
      loc: "Tip of the right 12th rib",
      post: "Right T11 intertransverse space.",
      pearl: "The chart notes that this point may mimic the right ovary. Do not press it when acute appendicitis is on the table. That abdomen is a surgical abdomen." },
    { id: "adrenal", view: "ant", x: 58, y: 74, organ: "Adrenal",
      loc: "About 2 to 2.5 inches above the kidney point, near 11 and 1 o'clock",
      post: "T11-T12 intertransverse spaces (Osmosis often says the T11 transverse process).",
      pearl: "Mannino (JAOA, 1979) reported lower aldosterone after treatment of the posterior adrenal points. Texts do not agree on whether blood pressure fell." },
    { id: "kidney", view: "ant", x: 66, y: 82, organ: "Kidney",
      loc: "About 1 inch lateral to the umbilicus, at 10 and 2 o'clock",
      post: "T12-L1 intertransverse spaces (Osmosis often says L1).",
      pearl: "The kidney point is periumbilical. The bladder point is the umbilicus itself." },
    { id: "bladder", view: "ant", x: 50, y: 82, organ: "Bladder",
      loc: "Umbilicus",
      post: "Superior edge of the posterior L2 transverse process.",
      pearl: "Sympathetic levels are about T12 to L2. Parasympathetic drive to the detrusor is S2 to S4." },
    { id: "ovary", view: "ant", x: 40, y: 91, organ: "Ovary",
      loc: "Upper to lower border of the pubic bone",
      post: "Inner ovary T9-T10, outer ovary T10-T11 (Osmosis often says T10).",
      pearl: "The uterus is nearby, at the junction of the upper pubic ramus and the ischium, with a posterior point between the PSIS and the L5 spinous process." },
    { id: "sigmoid", view: "ant", x: 22, y: 104, organ: "Sigmoid colon",
      loc: "Left greater trochanter, along the iliotibial band",
      post: "A triangle from L2-L4 out to the iliac crest. The colon points march down the band: cecum at the right trochanter, sigmoid at the left.",
      pearl: "Distal colon sympathetics are T12 to L2 through the inferior mesenteric ganglion. Parasympathetics are pelvic splanchnics, S2 to S4." },
    { id: "cecum", view: "ant", x: 78, y: 104, organ: "Cecum",
      loc: "Right greater trochanter, along the iliotibial band",
      post: "Same lumbar triangle, L2 to L4 toward the iliac crest.",
      pearl: "Proximal colon is still vagal, with sympathetics about T10 to T11 through the superior mesenteric ganglion. The split is the distal third of the transverse colon." },
    { id: "prostate", view: "ant", x: 16, y: 116, organ: "Prostate",
      loc: "Outer lateral thigh",
      post: "Between the PSIS and the L5 spinous process (Osmosis often says the posterior iliotibial band and the PSIS).",
      pearl: "Most pelvic organs share that PSIS-to-L5 posterior neighborhood: uterus, fallopian tube, prostate, and vagina." },
    { id: "heartP", view: "post", x: 40, y: 36, organ: "Heart",
      loc: "T2-T3 intertransverse space, left of midline",
      post: "Anterior: 2nd intercostal space beside the sternum.",
      pearl: "Cardiac viscerosomatic findings are left-sided in more than 70% of cases, most often T2-T3, often with OA and C2." },
    { id: "appP", view: "post", x: 64, y: 78, organ: "Appendix",
      loc: "Right T11",
      post: "Anterior: tip of the right 12th rib.",
      pearl: "Confirm the anterior point. Do not treat through an acute appendicitis." },
    { id: "adrP", view: "post", x: 58, y: 70, organ: "Adrenal",
      loc: "T11-T12 intertransverse space",
      post: "Anterior: just above the periumbilical kidney point.",
      pearl: "This is the posterior point used in the Mannino hypertension study." },
    { id: "kidP", view: "post", x: 62, y: 86, organ: "Kidney",
      loc: "T12-L1 intertransverse space",
      post: "Anterior: about 1 inch lateral to the umbilicus.",
      pearl: "A ureteral stone can present as a rigid lumbar group curve. Treat the stone, not only the spasm." },
    { id: "colonP", view: "post", x: 36, y: 96, organ: "Colon",
      loc: "Triangle from L2-L4 to the iliac crest",
      post: "Anterior points lie along the iliotibial band.",
      pearl: "Cecal restriction is linked with diarrhea. Sigmoid or rectal restriction is linked with constipation." },
    { id: "pelvicP", view: "post", x: 34, y: 108, organ: "Pelvic organs (uterus, prostate, broad ligament)",
      loc: "Between the PSIS and the L5 spinous process",
      post: "Anterior points sit on the pubic ramus, the lateral thigh, or the inner thigh, depending on the organ.",
      pearl: "One posterior neighborhood serves several pelvic organs. The anterior point is what separates them." }
  ];

  const pairedPoints = new Set(["lungU", "lungL", "kidney", "adrenal", "ovary", "prostate", "adrP", "kidP", "colonP", "pelvicP"]);
  POINTS.forEach(function (point) {
    if (pairedPoints.has(point.id)) point.loc += " (bilateral)";
  });

  function renderChapman(root) {
    var view = "ant";
    var mode = "find";
    var current = null;
    var lastId = "";
    var score = { n: 0, ok: 0 };
    var locked = false;

    root.appendChild(h("h2", {}, ["Chapman point challenge"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Chapman points are small, tender, gangliform nodules, about 2 to 3 mm, described by Frank Chapman and Charles Owens in the 1930s. These traditional associations have limited research support and cannot diagnose visceral disease. Anterior points are mostly in intercostal spaces. Posterior points sit near the transverse processes."]));

    var fig = h("div", { class: "omm-fig" });
    var picture = svg("svg", { class: "omm-draw", viewBox: "0 0 100 140", "font-size": "3.6", role: "img", "aria-label": "Schematic torso for Chapman points. L and R indicate the patient’s sides." });
    fig.appendChild(picture);
    var hotLayer = h("div");
    fig.appendChild(hotLayer);

    var prompt = h("p", {});
    var choices = h("div", { class: "omm-choices" });
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });
    var cap = h("p", { class: "omm-cap" }, ["Front (anterior) view · R on viewer left"]);
    var tipLine = null;
    var tipText = null;

    function pool() {
      return POINTS.filter(function (p) { return p.view === view; });
    }

    function inkShape(tag, attrs) {
      attrs.style = (attrs.style || "") + ";fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.1";
      return svg(tag, attrs);
    }

    function drawTorso() {
      while (picture.firstChild) picture.removeChild(picture.firstChild);
      picture.appendChild(svg("rect", { width: "100", height: "140", style: "fill:#FAF8F3;stroke:none" }));
      var chip = view === "ant" ? "Anterior · Pt R on viewer left" : "Posterior · Pt L on viewer left";
      picture.appendChild(svg("rect", { x: "18", y: "1.2", width: "64", height: "5.2", rx: "1.4", style: "fill:#1F6F68;stroke:none" }));
      picture.appendChild(svg("text", { x: "50", y: "5", "text-anchor": "middle", "font-size": "2.7", "font-weight": "600", style: "fill:#FAF8F3;stroke:none" }, [chip]));
      picture.appendChild(inkShape("ellipse", { cx: "50", cy: "16", rx: "8", ry: "7" }));
      picture.appendChild(inkShape("path", { d: "M43,21 L41,31 L59,31 L57,21 Z" }));
      var trunk = "M34,30 C16,36 10,54 12,76 C16,96 28,108 40,114 L60,114 C72,108 88,96 88,76 C90,54 84,36 66,30 C58,26 42,26 34,30 Z";
      picture.appendChild(inkShape("path", { d: trunk }));
      picture.appendChild(inkShape("path", { d: "M40,110 C16,108 6,120 8,138 C14,152 30,150 38,138 L48,114 Z" }));
      picture.appendChild(inkShape("path", { d: "M60,110 C84,108 94,120 92,138 C86,152 70,150 62,138 L52,114 Z" }));
      if (view === "ant") {
        picture.appendChild(svg("rect", { x: "47", y: "34", width: "6", height: "42", rx: "1", style: "fill:#F7F1E4;stroke:#8A7A5C;stroke-width:0.6" }));
        ["2nd ICS", "3rd ICS", "4th ICS", "5th ICS", "6th ICS"].forEach(function (name, i) {
          var y = 36 + i * 8;
          picture.appendChild(svg("line", { x1: "22", y1: String(y), x2: "78", y2: String(y), style: "stroke:#C4B49A;stroke-width:0.45" }));
          picture.appendChild(svg("text", { x: "1.2", y: String(y + 1), "font-size": "3.1", "font-weight": "600", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:0.45;paint-order:stroke" }, [name]));
        });
      } else {
        picture.appendChild(svg("line", { x1: "50", y1: "30", x2: "50", y2: "112", "stroke-dasharray": "1.4 1.1", style: "stroke:#8A7A5C;stroke-width:0.7" }));
        picture.appendChild(svg("path", { d: "M36,46 Q28,62 38,78 Q44,66 46,52 Z", style: "fill:none;stroke:#8A7A5C;stroke-width:0.7" }));
        picture.appendChild(svg("path", { d: "M64,46 Q72,62 62,78 Q56,66 54,52 Z", style: "fill:none;stroke:#8A7A5C;stroke-width:0.7" }));
        picture.appendChild(svg("text", { x: "54", y: "40", "font-size": "3.1", "font-weight": "600", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:0.4;paint-order:stroke" }, ["T2"]));
        picture.appendChild(svg("text", { x: "54", y: "78", "font-size": "3.1", "font-weight": "600", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:0.4;paint-order:stroke" }, ["T11"]));
        picture.appendChild(svg("text", { x: "54", y: "100", "font-size": "3.1", "font-weight": "600", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:0.4;paint-order:stroke" }, ["L3"]));
      }
      pool().forEach(function (pt) {
        var xs = pairedPoints.has(pt.id) ? [view === "ant" ? 100 - pt.x : pt.x, view === "ant" ? pt.x : 100 - pt.x] : [view === "ant" ? 100 - pt.x : pt.x];
        xs.forEach(function (x) {
          picture.appendChild(svg("circle", { cx: String(x), cy: String(pt.y), r: "2.6", style: "fill:#FAF8F3;stroke:#1F6F68;stroke-width:0.7" }));
        });
      });
      tipLine = svg("line", { x1: "0", y1: "0", x2: "0", y2: "0", visibility: "hidden", style: "stroke:#1F6F68;stroke-width:0.35" });
      tipText = svg("text", { x: "0", y: "0", "font-size": "3.3", "font-weight": "600", visibility: "hidden", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:0.55;paint-order:stroke" });
      picture.appendChild(tipLine);
      picture.appendChild(tipText);
      cap.textContent = view === "ant" ? "Front (anterior) view · R on viewer left" : "Posterior view · L on viewer left";
    }

    function placeHots() {
      hotLayer.textContent = "";
      pool().forEach(function (p) {
        var x = view === "ant" ? 100 - p.x : p.x;
        var positions = pairedPoints.has(p.id) ? [x, 100 - x] : [x];
        positions.forEach(function (position) {
          var side = (position < 50) === (view === "ant") ? "right" : "left";
          var b = h("button", {
            type: "button",
            class: "omm-hot",
            style: "left:" + position + "%;top:" + (p.y / 140 * 100) + "%",
            "data-point": p.id,
            "aria-label": (mode === "find" ? p.loc : "Highlighted point") +
              (positions.length > 1 ? ", patient’s " + side : ""),
            "aria-pressed": mode === "name" && current.id === p.id ? "true" : "false"
          });
          if (mode === "name" && current.id !== p.id) b.hidden = true;
          b.addEventListener("mouseenter", function () {
            if (!tipText) return;
            var ly = Math.max(10, p.y - 7);
            var lx = position < 55 ? position + 6 : position - 6;
            tipLine.setAttribute("x1", position);
            tipLine.setAttribute("y1", p.y);
            tipLine.setAttribute("x2", lx);
            tipLine.setAttribute("y2", ly);
            tipLine.setAttribute("visibility", "visible");
            tipText.setAttribute("x", lx);
            tipText.setAttribute("y", ly - 0.6);
            tipText.setAttribute("text-anchor", position < 55 ? "start" : "end");
            tipText.textContent = p.organ.length > 22 ? p.organ.slice(0, 20) + "…" : p.organ;
            tipText.setAttribute("visibility", "visible");
          });
          b.addEventListener("mouseleave", function () {
            if (!tipText) return;
            tipText.setAttribute("visibility", "hidden");
            tipLine.setAttribute("visibility", "hidden");
          });
          b.addEventListener("click", function () { onHot(p); });
          hotLayer.appendChild(b);
        });
      });
    }

    function setScore() {
      kpis.textContent = "Score " + score.ok + " of " + score.n + (score.n ? " (" + Math.round(100 * score.ok / score.n) + "%)" : "");
    }

    function explain(p, ok) {
      fb.className = "omm-fb " + (ok ? "ok" : "no");
      fb.textContent = (ok ? "Correct. " : "Not quite. ") + p.organ + " — " + p.loc + ". " + p.post + " " + p.pearl;
    }

    function onHot(p) {
      if (locked || mode !== "find" || !current) return;
      locked = true;
      score.n++;
      var ok = p.id === current.id;
      if (ok) score.ok++;
      setScore();
      explain(current, ok);
      Array.prototype.forEach.call(hotLayer.querySelectorAll("button"), function (b) {
        if (b.dataset.point === current.id) b.setAttribute("aria-pressed", "true");
        if (!ok && b.dataset.point === p.id) b.classList.add("omm-bad");
      });
      fb.appendChild(document.createTextNode(" "));
      fb.appendChild(btn("Next point", next));
    }

    function ask() {
      locked = false;
      var list = pool().filter(function (p) { return p.id !== lastId; });
      current = list[Math.floor(Math.random() * list.length)];
      lastId = current.id;
      drawTorso();
      placeHots();
      choices.textContent = "";
      fb.className = "omm-fb";
      fb.textContent = "";
      if (mode === "find") {
        prompt.textContent = (view === "ant" ? "Anterior. " : "Posterior. ") + "Select the point for: " + current.organ + ".";
      } else {
        prompt.textContent = (view === "ant" ? "Anterior. " : "Posterior. ") + "The marked point is at " + current.loc + ". Which organ?";
        var opts = shuffle(pool().filter(function (p) { return p.id !== current.id; })).slice(0, 3).concat([current]);
        shuffle(opts).forEach(function (p) {
          choices.appendChild(btn(p.organ, function () {
            if (locked) return;
            locked = true;
            score.n++;
            var ok = p.id === current.id;
            if (ok) score.ok++;
            setScore();
            explain(current, ok);
            fb.appendChild(document.createTextNode(" "));
            fb.appendChild(btn("Next point", next));
          }));
        });
      }
    }

    function next() { ask(); }

    var row = h("div", { class: "omm-row" });
    row.appendChild(btn("Anterior", function () { view = "ant"; ask(); }));
    row.appendChild(btn("Posterior", function () { view = "post"; ask(); }));
    row.appendChild(btn("Find the point", function () { mode = "find"; ask(); }));
    row.appendChild(btn("Name the organ", function () { mode = "name"; ask(); }));

    var grid = h("div", { class: "omm-grid" });
    var left = h("div");
    left.appendChild(fig);
    left.appendChild(cap);
    left.appendChild(row);
    grid.appendChild(left);
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(prompt);
    right.appendChild(choices);
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.chapman));
    setScore();
    ask();
  }

  /* ---------- viscera ---------- */

  var SCENARIOS = [
    { id: "mi", dir: "vs", para: "vagus", core: ["T2", "T3"], allow: ["T1", "T2", "T3", "T4", "T5"],
      symLabel: "T1-T5, heaviest at left T2-T3",
      title: "Chest pressure and a hot left upper back",
      stem: "Crushing substernal pressure, sweating, and left T2-T3 paraspinal heat, moisture, and fusiform spasm. Rib 3 is restricted in the same direction as T3.",
      why: "This is viscerosomatic. Shared wide-dynamic-range interneurons let the cord read cardiac afferents as body-wall pain, then drive paraspinal motor neurons and sympathetic skin changes. Same-direction rib and vertebra is costal linkage. A purely somatic rib tends to mirror the vertebra. OA and C2 are the vagal end of the same illness. More than 70% of cardiac somatic findings are left T1-T5." },
    { id: "rib", dir: "sv", para: "vagus", core: ["T2", "T3"], allow: ["T1", "T2", "T3", "T4", "T5"],
      symLabel: "T1-T5, here driven by a 2nd rib",
      title: "Palpitations and a clean heart workup",
      stem: "Episodic palpitations. ECG, troponin, and exam of the heart are unrevealing. The right 2nd rib is restricted and tender, and the palpitations ease when that rib is treated.",
      why: "This is somatovisceral: a somatic driver alters the viscus that shares the segment. The course example is a 2nd rib dysfunction linked with arrhythmia. Treat the rib. Louisa Burns showed the reverse experiment as well: stimulating deep paraspinal muscle changed heart rate and visceral blood flow." },
    { id: "gb", dir: "vs", para: "vagus", core: ["T6", "T7"], allow: ["T5", "T6", "T7", "T8", "T9"],
      symLabel: "T5-T9 on the right, through the celiac ganglion",
      title: "Right-upper-quadrant pain after a fatty meal",
      stem: "Colicky right-upper-quadrant pain, a positive Murphy sign, and right T6-T7 tissue change with a tender right 6th intercostal Chapman point.",
      why: "Gallbladder sympathetics travel with the liver through the celiac ganglion, about T5-T9, findings on the right. The vagus is the parasympathetic limb, so OA, C1, and C2 may be involved. Shoulder pain can be referred from the diaphragm, which is a different route from the Chapman point." },
    { id: "lung", dir: "vs", para: "vagus", core: ["T2", "T3", "T4"], allow: ["T1", "T2", "T3", "T4", "T5", "T6"],
      symLabel: "T1-T6, most at T2-T4",
      title: "Pneumonia and a stiff upper back",
      stem: "Fever, cough, and a right-lower-lobe infiltrate. T2-T4 paraspinals are hypertonic and the upper ribs barely move.",
      why: "Lung and bronchial afferents facilitate the upper thoracics. The vagus sets bronchial tone. The phrenic nerve, C3 to C5, is the diaphragm's motor, separate from this sympathetic reflex. Rib raising and a diaphragm release are adjuncts. They do not replace antibiotics." },
    { id: "app", dir: "vs", para: "vagus", core: ["T11", "T12"], allow: ["T11", "T12"],
      symLabel: "about T11-T12 on the right",
      title: "Migratory pain and a tender 12th rib tip",
      stem: "Periumbilical pain that moved to the right lower quadrant, with fever. There is a tender nodule at the tip of the right 12th rib and change at right T11.",
      why: "Both common charts put the appendix Chapman point at the tip of the right 12th rib, posterior at right T11. The reflex is real. Pressing or manipulating an acute appendicitis is not. That is a surgical abdomen." },
    { id: "sigmoid", dir: "vs", para: "pelvic", core: ["T12", "L1", "L2"], allow: ["T12", "L1", "L2"],
      symLabel: "T12-L2 through the inferior mesenteric ganglion",
      title: "Left-lower-quadrant pain and sacral tissue change",
      stem: "Diverticulitis with left-lower-quadrant pain, a Chapman point at the left greater trochanter, lumbar change from T12 to L2, and sacral paraspinal edema.",
      why: "The distal third of the transverse colon is the vagus-pelvic split. Distal colon sympathetics are T12-L2. Parasympathetics are the pelvic splanchnics, S2-S4, so the sacrum shows tissue change. Proximal colon would still be vagal, with OA-C2 findings instead." },
    { id: "bladder", dir: "vs", para: "pelvic", core: ["L1", "L2"], allow: ["T11", "T12", "L1", "L2"],
      symLabel: "about T12-L2",
      title: "Cystitis and a low lumbar segment",
      stem: "Dysuria and frequency, a tender umbilical Chapman point, and tissue change at L2. No thoracic heat.",
      why: "Bladder sympathetics are about T12-L2. Sustained sympathetic tone contracts the trigone and relaxes the detrusor, which favors retention. Voiding parasympathetics are S2-S4. The umbilicus is the anterior Chapman point. The urethra, on some charts, is the superior pubic ramus." },
    { id: "vv", dir: "vv", para: "vagus", core: [], allow: [],
      symLabel: "no new somatic segment",
      title: "A full stomach and a slow pulse",
      stem: "After a very large meal the heart rate falls. There is no new paraspinal heat, moisture, or spasm, and no rib restriction.",
      why: "Viscerovisceral: one organ changes another through shared ganglia or the vagus, without a somatic link. Do not invent a facilitated segment that the exam does not show. If T2-T3 were hot and moist, you would be looking at a viscerosomatic reflex instead." }
  ];

  var SEGMENTS = ["OA", "C2", "T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12", "L1", "L2", "L3", "L5", "S2-S4"];

  function renderViscera(root) {
    var order = shuffle(SCENARIOS);
    var idx = 0;
    var picked = {};
    var dir = "";
    var para = "";
    var score = { n: 0, ok: 0 };
    var locked = false;

    root.appendChild(h("h2", {}, ["Viscerosomatic drill"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Visceral afferents and body-wall afferents meet on the same dorsal-horn interneurons. A facilitated segment then fires paraspinal muscles and sympathetic skin change: heat, moisture, and edema. The arrow reverses for a somatovisceral reflex. Two organs can also talk through ganglia with no somatic finding at all."]));

    var diagram = svg("svg", { class: "omm-draw", viewBox: "0 0 360 200", role: "img", "aria-label": "Viscerosomatic reflex arc at T5" });
    var stem = h("p");
    var dirRow = h("div", { class: "omm-row", role: "group", "aria-label": "Direction of the reflex" });
    var paraRow = h("div", { class: "omm-row", role: "group", "aria-label": "Parasympathetic pathway" });
    var segRow = h("div", { class: "omm-seg", role: "group", "aria-label": "Sympathetic segments" });
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });
    var segBtns = {};
    var dirBtns = {};
    var paraBtns = {};

    function paintArc() {
      while (diagram.firstChild) diagram.removeChild(diagram.firstChild);
      diagram.appendChild(svg("defs", {}, [
        svg("marker", { id: "arrBlue", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto" }, [
          svg("path", { d: "M0,1 L10,5 L0,9 Z", style: "fill:#2E5EAA;stroke:none" })
        ]),
        svg("marker", { id: "arrRed", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto" }, [
          svg("path", { d: "M0,1 L10,5 L0,9 Z", style: "fill:#C0392B;stroke:none" })
        ])
      ]));
      diagram.appendChild(svg("rect", { width: "360", height: "200", style: "fill:#FAF8F3;stroke:none" }));
      var labels = { vs: "Viscerosomatic: organ → cord → body wall", sv: "Somatovisceral: body wall → cord → organ", vv: "Viscerovisceral: organ to organ" };
      diagram.appendChild(svg("text", { x: "12", y: "18", "font-size": "13", "font-weight": "600", style: "fill:#22241F;stroke:none" }, [labels[dir] || "Choose a direction"]));
      diagram.appendChild(svg("ellipse", { cx: "86", cy: "108", rx: "48", ry: "54", style: "fill:#F4EDE4;stroke:#C7B3A6;stroke-width:1.5" }));
      diagram.appendChild(svg("path", { d: "M86,108 C68,82 50,74 48,94 C46,112 66,118 86,112 C106,118 126,112 124,94 C122,74 104,82 86,108 C70,132 54,148 64,158 C76,164 86,146 86,132 C86,146 96,164 108,158 C118,148 102,132 86,108 Z", style: "fill:#C7B3A6;stroke:#8A7268;stroke-width:0.8" }));
      diagram.appendChild(svg("circle", { cx: "86", cy: "114", r: "2.4", style: "fill:#CFE3F2;stroke:none" }));
      diagram.appendChild(svg("text", { x: "86", y: "182", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Spinal cord T5"]));
      diagram.appendChild(svg("ellipse", { cx: "158", cy: "136", rx: "16", ry: "11", style: "fill:#E2B33C;stroke:#8A6A20;stroke-width:1.1" }));
      diagram.appendChild(svg("text", { x: "158", y: "162", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Chain ganglion"]));
      diagram.appendChild(svg("path", { d: "M248,146 C232,124 252,104 282,110 C312,116 322,146 302,164 C280,180 250,168 248,146 Z", style: "fill:#E9A9A0;stroke:#C4847C;stroke-width:1.2" }));
      diagram.appendChild(svg("text", { x: "284", y: "190", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Stomach"]));
      diagram.appendChild(svg("path", { d: "M214,48 C236,36 286,40 304,62 C286,76 236,78 216,66 Z", style: "fill:#C9705F;stroke:#A85A4E;stroke-width:1.1" }));
      diagram.appendChild(svg("path", { d: "M208,42 C236,28 292,32 314,56", style: "fill:none;stroke:#E7C8A0;stroke-width:4;stroke-linecap:round" }));
      diagram.appendChild(svg("text", { x: "260", y: "28", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Paraspinal muscle / skin"]));
      function arc(d, color, dashed, on, marker) {
        diagram.appendChild(svg("path", {
          d: d,
          "marker-end": "url(#" + marker + ")",
          style: "fill:none;stroke:" + color + ";stroke-width:" + (on ? "2.6" : "1.2") + ";opacity:" + (on ? "1" : "0.35") + (dashed ? ";stroke-dasharray:5 3" : "")
        }));
      }
      var showAff = dir !== "sv" && dir !== "vv";
      var showBack = dir === "vs" || dir === "";
      var showWall = dir !== "vv";
      if (dir === "sv") {
        arc("M214,62 C170,74 130,88 96,92", "#C0392B", false, true, "arrRed");
        arc("M96,96 C118,112 136,124 150,132", "#2E5EAA", true, true, "arrBlue");
        arc("M168,140 C196,150 230,156 250,152", "#C0392B", false, true, "arrRed");
      } else if (dir === "vv") {
        diagram.appendChild(svg("ellipse", { cx: "318", cy: "96", rx: "24", ry: "15", style: "fill:#F3E1A6;stroke:#C4A060;stroke-width:1" }));
        diagram.appendChild(svg("text", { x: "318", y: "100", "text-anchor": "middle", "font-size": "11", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["2nd organ"]));
        arc("M300,146 C318,128 324,116 318,108", "#1F6F68", false, true, "arrBlue");
      } else {
        arc("M250,148 C214,152 184,146 166,138", "#2E5EAA", true, showAff, "arrBlue");
        arc("M146,128 C128,112 108,96 92,90", "#2E5EAA", true, showAff, "arrBlue");
        arc("M96,96 C140,86 190,74 214,60", "#C0392B", false, showWall, "arrRed");
        arc("M150,146 C190,160 230,162 252,156", "#C0392B", false, showBack, "arrRed");
      }
    }

    function pressMap(map, key) {
      Object.keys(map).forEach(function (k) {
        map[k].setAttribute("aria-pressed", k === key ? "true" : "false");
      });
    }

    [["vs", "Viscerosomatic"], ["sv", "Somatovisceral"], ["vv", "Viscerovisceral"]].forEach(function (pair) {
      var b = h("button", { type: "button", "aria-pressed": "false" }, [pair[1]]);
      b.addEventListener("click", function () {
        if (locked) return;
        dir = pair[0];
        pressMap(dirBtns, dir);
        paintArc();
      });
      dirBtns[pair[0]] = b;
      dirRow.appendChild(b);
    });
    [["vagus", "Vagus (OA, C1, C2)"], ["pelvic", "Pelvic splanchnics (S2-S4)"], ["none", "No parasympathetic limb"]].forEach(function (pair) {
      var b = h("button", { type: "button", "aria-pressed": "false" }, [pair[1]]);
      b.addEventListener("click", function () {
        if (locked) return;
        para = pair[0];
        pressMap(paraBtns, para);
      });
      paraBtns[pair[0]] = b;
      paraRow.appendChild(b);
    });
    SEGMENTS.forEach(function (seg) {
      var b = h("button", { type: "button", "aria-pressed": "false" }, [seg]);
      b.addEventListener("click", function () {
        if (locked) return;
        picked[seg] = !picked[seg];
        b.setAttribute("aria-pressed", picked[seg] ? "true" : "false");
      });
      segBtns[seg] = b;
      segRow.appendChild(b);
    });

    function selected() {
      return Object.keys(picked).filter(function (k) { return picked[k]; });
    }

    function show() {
      locked = false;
      picked = {};
      dir = "";
      para = "";
      pressMap(dirBtns, "");
      pressMap(paraBtns, "");
      Object.keys(segBtns).forEach(function (k) { segBtns[k].setAttribute("aria-pressed", "false"); });
      var sc = order[idx];
      stem.textContent = "";
      stem.appendChild(h("strong", {}, [sc.title]));
      stem.appendChild(document.createTextNode(" " + sc.stem));
      fb.className = "omm-fb";
      fb.textContent = "";
      paintArc();
      kpis.textContent = "Case " + (idx + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
    }

    function grade() {
      if (locked) return;
      var sc = order[idx];
      if (!dir || !para) {
        fb.className = "omm-fb no";
        fb.textContent = "Choose a direction and a parasympathetic pathway, then check.";
        return;
      }
      locked = true;
      var segs = selected();
      var notes = [];
      var ok = true;
      if (dir !== sc.dir) { ok = false; notes.push("Direction should be " + { vs: "viscerosomatic", sv: "somatovisceral", vv: "viscerovisceral" }[sc.dir] + "."); }
      else notes.push("Direction is right.");
      if (sc.dir === "vv") {
        if (segs.length) { ok = false; notes.push("No sympathetic segment should be selected."); }
      } else {
        var missing = sc.core.filter(function (s) { return segs.indexOf(s) < 0; });
        var extra = segs.filter(function (s) { return sc.allow.indexOf(s) < 0; });
        if (missing.length || extra.length) {
          ok = false;
          notes.push("Sympathetic range: " + sc.symLabel + ".");
        } else notes.push("Sympathetic segments are inside the range.");
      }
      if (para !== sc.para) {
        ok = false;
        notes.push("Parasympathetic pathway: " + { vagus: "vagus at OA, C1, and C2", pelvic: "pelvic splanchnics, S2-S4", none: "none" }[sc.para] + ".");
      } else notes.push("Parasympathetic pathway is right.");
      score.n++;
      if (ok) score.ok++;
      fb.className = "omm-fb " + (ok ? "ok" : "no");
      fb.textContent = (ok ? "Correct. " : "Not quite. ") + notes.join(" ") + " " + sc.why;
      fb.appendChild(document.createTextNode(" "));
      fb.appendChild(btn(idx < order.length - 1 ? "Next case" : "Restart", function () {
        idx++;
        if (idx >= order.length) { idx = 0; order = shuffle(SCENARIOS); }
        show();
      }));
      kpis.textContent = "Case " + (idx + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
    }

    var grid = h("div", { class: "omm-grid" });
    var left = h("div", { class: "omm-stage" });
    left.appendChild(diagram);
    grid.appendChild(left);
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(stem);
    right.appendChild(h("h3", {}, ["Direction"]));
    right.appendChild(dirRow);
    right.appendChild(h("h3", {}, ["Sympathetic segments"]));
    right.appendChild(h("p", { class: "omm-cap" }, ["Select the facilitated sympathetic levels only. Include the key segments. Stay inside the organ's range. OA, C2, and S2-S4 are not sympathetic levels."]));
    right.appendChild(segRow);
    right.appendChild(h("h3", {}, ["Parasympathetic pathway"]));
    right.appendChild(paraRow);
    right.appendChild(h("div", { class: "omm-row" }, [btn("Check", grade)]));
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.viscera));
    show();
  }

  /* ---------- sacrum ---------- */

  function sac(id, name, axis, sulL, sulR, ilaL, ilaR, sft, spring, sphinx, l5, rule) {
    return { id: id, name: name, axis: axis, sul: { L: sulL, R: sulR }, ila: { L: ilaL, R: ilaR }, sft: sft, spring: spring, sphinx: sphinx, l5: l5, rule: rule };
  }

  var SAC = [
    sac("lol", "Left-on-left forward torsion", "left",
      "shallow", "deep", "post", "ant", "R", "Negative", "More symmetric",
      "L5 neutral, sidebent left, rotated right (N SL RR)",
      "Seated flexion is positive on the right, opposite the left oblique axis. Deep sulcus and posterior ILA are on opposite sides, so this is a torsion. A negative spring and a sphinx test that becomes more symmetric mark it forward. L5 is neutral and rotated opposite the sacrum. Left stance produces this pattern. A short right leg, with extra time in left stance, favors it if the motion sticks."),
    sac("ror", "Right-on-right forward torsion", "right",
      "deep", "shallow", "ant", "post", "L", "Negative", "More symmetric",
      "L5 neutral, sidebent right, rotated left (N SR RL)",
      "Mirror of left-on-left. Seated flexion is positive on the left, opposite the right oblique axis. Spring is negative and the sphinx test improves. Forward torsions are the physiologic gait patterns."),
    sac("lor", "Left-on-right backward torsion", "right",
      "shallow", "deep", "post", "ant", "L", "Positive", "More asymmetric",
      "L5 non-neutral, rotated right (for example F RR SR). Atlas ch. 10 prints one L5 line under both backward examples. Foundations: non-neutral, rotated opposite the sacrum.",
      "The static sulci and ILAs match left-on-left: deep right sulcus, posterior left ILA. Seated flexion positive on the left is opposite a right oblique axis, so the rotation is to the left: left on right. A positive spring and a sphinx test that gets worse mark it backward. Backward torsions are not part of normal gait."),
    sac("rol", "Right-on-left backward torsion", "left",
      "deep", "shallow", "ant", "post", "R", "Positive", "More asymmetric",
      "L5 non-neutral, sidebent left, rotated left (E/F SL RL)",
      "Mirror of left-on-right. Static landmarks match right-on-right. Seated flexion is positive on the right, opposite the left oblique axis. Spring is positive and the sphinx test worsens."),
    sac("ufl", "Left unilateral sacral flexion", "shear-L",
      "deep", "shallow", "post", "ant", "L", "Negative", "Sources differ",
      "Not part of the diagnosis",
      "Deep sulcus and posterior ILA are on the same side, so this is a shear, not a torsion. The left ILA is more inferior than posterior. Seated flexion is positive on the left. Spring is negative. Atlas ch. 10: the sulci become less asymmetric. Foundations ch. 38: the sphinx test may stay asymmetric or be unaffected."),
    sac("ufr", "Right unilateral sacral flexion", "shear-R",
      "shallow", "deep", "ant", "post", "R", "Negative", "Sources differ",
      "Not part of the diagnosis",
      "Same-side deep sulcus and posterior ILA on the right, ILA more inferior than posterior, seated flexion positive on the right, spring negative. Sphinx wording differs between Atlas ch. 10 and Foundations ch. 38, as on the left."),
    sac("uel", "Left unilateral sacral extension", "shear-L",
      "shallow", "deep", "ant", "post", "L", "Positive", "Sources differ",
      "Not part of the diagnosis",
      "The left sulcus is shallow and the left ILA is anterior and superior. Seated flexion is positive on the left. Spring is positive. Atlas ch. 10: the sulci become more asymmetric. Foundations ch. 38: the test may not change."),
    sac("uer", "Right unilateral sacral extension", "shear-R",
      "deep", "shallow", "post", "ant", "R", "Positive", "Sources differ",
      "Not part of the diagnosis",
      "Mirror of left unilateral extension. Right sulcus shallow, right ILA anterior, seated flexion positive on the right, spring positive."),
    sac("bf", "Bilateral sacral flexion", "middle",
      "deep", "deep", "post", "post", "both", "Negative", "Not used to separate this one",
      "May be neutral, non-neutral, or normal",
      "Both sulci are deep and both ILAs are posterior and inferior. Spring is negative and the lumbar curve is increased or normal. Seated flexion is equivocal when the problem is bilateral. Foundations: suspect it when the PSISs rise early. Atlas ch. 10 calls the test positive on both sides."),
    sac("be", "Bilateral sacral extension", "middle",
      "shallow", "shallow", "ant", "ant", "both", "Positive", "Not used to separate this one",
      "Not required for the name",
      "Both sulci are shallow and both ILAs are anterior. Spring is positive and lordosis is reduced. Low-back pain is worse bending backward. Think of this after lithotomy positioning or repeated forward bending. Seated flexion is equivocal for the same reason as bilateral flexion.")
  ];

  function renderSacrum(root) {
    var mode = "study";
    var dx = SAC[0];
    var revealed = { sul: true, ila: true, sft: true, spring: true, sphinx: true, l5: true, axis: true };
    var examIndex = 0;
    var order = shuffle(SAC);
    var score = { n: 0, ok: 0 };
    var locked = false;
    var picture = svg("svg", { class: "omm-draw", viewBox: "0 0 300 320", "font-size": "11", "aria-hidden": "true" });
    var findings = h("div");
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });
    var choiceBox = h("div", { class: "omm-choices" });

    function sideWord(s) {
      if (s === "L") return "patient's left";
      if (s === "R") return "patient's right";
      if (s === "both") return "both sides, or equivocal";
      return s;
    }

    function paint() {
      while (picture.firstChild) picture.removeChild(picture.firstChild);
      picture.appendChild(svg("defs", {}, [
        svg("marker", { id: "arrSac", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "8", markerHeight: "8", orient: "auto" }, [
          svg("path", { d: "M0,1 L10,5 L0,9 Z", style: "fill:#1F6F68;stroke:none" })
        ])
      ]));
      picture.appendChild(svg("rect", { width: "300", height: "320", style: "fill:#FAF8F3;stroke:none" }));
      picture.appendChild(svg("text", { x: "16", y: "22", "font-size": "13", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Patient L"]));
      picture.appendChild(svg("text", { x: "200", y: "22", "font-size": "13", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Patient R"]));
      picture.appendChild(svg("rect", { x: "78", y: "30", width: "144", height: "16", rx: "4", style: "fill:#1F6F68;stroke:none" }));
      picture.appendChild(svg("text", { x: "150", y: "42", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#FAF8F3;stroke:none" }, ["Posterior view"]));
      picture.appendChild(svg("path", { d: "M36,92 C28,64 52,46 78,70 C70,52 58,48 52,64 C48,78 40,84 36,92 L70,250 L104,268 Z", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.4" }));
      picture.appendChild(svg("path", { d: "M264,92 C272,64 248,46 222,70 C230,52 242,48 248,64 C252,78 260,84 264,92 L230,250 L196,268 Z", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.4" }));
      picture.appendChild(svg("circle", { cx: "70", cy: "62", r: "5", style: "fill:#F7F1E4;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("circle", { cx: "230", cy: "62", r: "5", style: "fill:#F7F1E4;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("path", { d: "M112,84 C132,70 168,70 188,84 L204,228 C190,268 150,292 96,228 Z", style: "fill:#F4E7D4;stroke:#8A7A5C;stroke-width:1.6" }));
      picture.appendChild(svg("circle", { cx: "136", cy: "118", r: "3.2", style: "fill:#8A7A5C;stroke:none" }));
      picture.appendChild(svg("circle", { cx: "164", cy: "118", r: "3.2", style: "fill:#8A7A5C;stroke:none" }));
      var axisName = { left: "Left oblique axis", right: "Right oblique axis", middle: "Middle transverse axis", "shear-L": "Left vertical axis", "shear-R": "Right vertical axis" };
      if (revealed.axis && dx.axis === "left") picture.appendChild(svg("line", { x1: "124", y1: "108", x2: "196", y2: "248", "marker-end": "url(#arrSac)", style: "stroke:#1F6F68;stroke-width:2.4" }));
      if (revealed.axis && dx.axis === "right") picture.appendChild(svg("line", { x1: "176", y1: "108", x2: "104", y2: "248", "marker-end": "url(#arrSac)", style: "stroke:#1F6F68;stroke-width:2.4" }));
      if (revealed.axis && dx.axis === "middle") picture.appendChild(svg("line", { x1: "108", y1: "168", x2: "196", y2: "168", "marker-end": "url(#arrSac)", style: "stroke:#1F6F68;stroke-width:2.4" }));
      if (revealed.axis && dx.axis === "shear-L") picture.appendChild(svg("line", { x1: "124", y1: "120", x2: "124", y2: "230", "marker-end": "url(#arrSac)", style: "stroke:#1F6F68;stroke-width:2.4" }));
      if (revealed.axis && dx.axis === "shear-R") picture.appendChild(svg("line", { x1: "176", y1: "120", x2: "176", y2: "230", "marker-end": "url(#arrSac)", style: "stroke:#1F6F68;stroke-width:2.4" }));
      function mark(x, y, kind, on, below) {
        var deep = kind === "deep" || kind === "post";
        picture.appendChild(svg("circle", { cx: String(x), cy: String(y), r: "14", style: "fill:" + (on && deep ? "#1F6F68" : "#FAF8F3") + ";stroke:#1F6F68;stroke-width:2" }));
        if (!on) return;
        var label = kind === "deep" ? "deep" : kind === "shallow" ? "shallow" : kind === "post" ? "ILA post" : "ILA ant";
        var ly = below ? y + 22 : y - 18;
        picture.appendChild(svg("text", { x: String(x), y: String(ly), "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#22241F;stroke:#FAF8F3;stroke-width:3;paint-order:stroke" }, [label]));
      }
      mark(124, 108, revealed.sul ? dx.sul.L : "even", revealed.sul, false);
      mark(176, 108, revealed.sul ? dx.sul.R : "even", revealed.sul, false);
      mark(118, 236, revealed.ila ? dx.ila.L : "even", revealed.ila, true);
      mark(182, 236, revealed.ila ? dx.ila.R : "even", revealed.ila, true);
      picture.appendChild(svg("text", { x: "150", y: "314", "text-anchor": "middle", "font-size": "13", "font-weight": "700", style: "fill:#1F6F68;stroke:none" }, [revealed.axis ? axisName[dx.axis] : "Axis hidden"]));
    }

    function writeFindings() {
      findings.textContent = "";
      function line(show, label, value) {
        findings.appendChild(h("p", {}, [show ? (label + ": " + value) : (label + ": not tested yet")]));
      }
      line(revealed.sul, "Sulci", "left " + dx.sul.L + ", right " + dx.sul.R);
      line(revealed.ila, "ILAs", "left " + (dx.ila.L === "post" ? "posterior" : "anterior") + ", right " + (dx.ila.R === "post" ? "posterior" : "anterior"));
      line(revealed.sft, "Seated flexion", "positive on " + sideWord(dx.sft));
      line(revealed.spring, "Spring test", dx.spring);
      line(revealed.sphinx, "Sphinx test", dx.sphinx);
      line(revealed.l5, "L5", dx.l5);
      if (mode === "study") findings.appendChild(h("p", {}, [dx.rule]));
    }

    function setStudy(d) {
      mode = "study";
      dx = d;
      revealed = { sul: true, ila: true, sft: true, spring: true, sphinx: true, l5: true, axis: true };
      locked = false;
      fb.className = "omm-fb";
      fb.textContent = "";
      choiceBox.textContent = "";
      kpis.textContent = "Study mode. The rule under the tests is the one to memorize.";
      paint();
      writeFindings();
    }

    function startExam() {
      mode = "exam";
      dx = order[examIndex % order.length];
      revealed = { sul: false, ila: false, sft: false, spring: false, sphinx: false, l5: false, axis: false };
      locked = false;
      fb.className = "omm-fb";
      fb.textContent = "";
      kpis.textContent = "Exam " + ((examIndex % order.length) + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
      choiceBox.textContent = "";
      shuffle(SAC).forEach(function (opt) {
        choiceBox.appendChild(btn(opt.name, function () { grade(opt); }));
      });
      paint();
      writeFindings();
    }

    function reveal(key) {
      if (mode !== "exam") return;
      revealed[key] = true;
      paint();
      writeFindings();
    }

    function grade(opt) {
      if (mode !== "exam" || locked) return;
      locked = true;
      score.n++;
      var ok = opt.id === dx.id;
      if (ok) score.ok++;
      revealed = { sul: true, ila: true, sft: true, spring: true, sphinx: true, l5: true, axis: true };
      paint();
      writeFindings();
      fb.className = "omm-fb " + (ok ? "ok" : "no");
      fb.textContent = (ok ? "Correct. " : "Not quite. It is " + dx.name + ". ") + dx.rule;
      fb.appendChild(document.createTextNode(" "));
      fb.appendChild(btn("Next case", function () { examIndex++; startExam(); }));
      kpis.textContent = "Exam " + ((examIndex % order.length) + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
    }

    root.appendChild(h("h2", {}, ["Sacral diagnosis"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Opposite sides for the deep sulcus and the posterior ILA means a torsion. The same side means a unilateral shear. A negative spring test goes with forward torsion, unilateral flexion, or bilateral flexion. A positive spring test goes with backward torsion or extension. Seated flexion is positive opposite the oblique axis. L and R indicate the patient’s sides. Filled marks are deep sulci and posterior ILAs."]));
    var tests = h("div", { class: "omm-row" });
    [["Sulci", "sul"], ["ILAs", "ila"], ["Seated flexion", "sft"], ["Spring", "spring"], ["Sphinx", "sphinx"], ["L5", "l5"]].forEach(function (pair) {
      tests.appendChild(btn(pair[0], function () { reveal(pair[1]); }));
    });
    var presets = h("div", { class: "omm-row" });
    SAC.forEach(function (d) {
      presets.appendChild(btn(d.name, function () { setStudy(d); }));
    });
    var grid = h("div", { class: "omm-grid" });
    var left = h("div");
    left.appendChild(h("div", { class: "omm-stage" }, [picture]));
    left.appendChild(h("p", { class: "omm-cap" }, ["Posterior view. The heavy line, once the diagnosis is known, is the axis: oblique for a torsion, horizontal for a bilateral problem, vertical for a shear."]));
    grid.appendChild(left);
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(h("div", { class: "omm-row" }, [
      btn("Study a diagnosis", function () { setStudy(dx); }),
      btn("Exam: hidden diagnosis", startExam)
    ]));
    right.appendChild(tests);
    right.appendChild(findings);
    right.appendChild(choiceBox);
    right.appendChild(fb);
    right.appendChild(h("h3", {}, ["Or open a named diagnosis"]));
    right.appendChild(presets);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.sacrum));
    setStudy(SAC[0]);
  }

  /* ---------- spine ---------- */

  function mechanics(region, sag, sb) {
    var opp = sb === "L" ? "R" : "L";
    var sagLetter = sag === "F" ? "F" : sag === "E" ? "E" : "N";
    if (region === "oa") {
      return { type: "OA", rot: opp, group: false, sag: sag,
        name: "OA " + sagLetter + " S" + sb + " R" + opp,
        why: "The occiput sidebends and rotates to opposite sides in any sagittal position. Name it for the position that frees it. This is joint shape, not Fryette's thoracic rule. The front of the occiput turns away from the sidebending. The spinous side, what you feel in the suboccipital tissues, is not the named rotation." };
    }
    if (region === "aa") {
      return { type: "AA", rot: sb, group: false, sag: "N",
        name: "AA rotated " + (sb === "L" ? "left" : "right"),
        why: "The atlantoaxial joint is named for rotation. Sidebending is not the coupled motion you test here. About half of cervical rotation is AA. Do not apply a lumbar Type I or Type II rule to it." };
    }
    if (region === "cerv") {
      return { type: "C2-C6", rot: sb, group: false, sag: sag,
        name: "C4 " + sagLetter + " S" + sb + " R" + sb,
        why: "Typical cervical segments couple sidebending and rotation to the same side in flexion, neutral, and extension. C7 tends to follow thoracic Fryette rules because its inferior facets are thoracic. Whether a true neutral cervical dysfunction exists is still debated. The drawing uses C4 as the example." };
    }
    if (sag === "N") {
      return { type: "I", rot: opp, group: true, sag: "N",
        name: (region === "lum" ? "L1-L5 " : "T5-T9 ") + "N S" + sb + " R" + opp,
        why: "Type I, neutral: sidebending and rotation to opposite sides, usually a group held by long restrictors, rotation of the vertebral bodies toward the convexity. Sidebending right closes the right side, so the convexity is left and the bodies rotate left. Spinous processes then deviate toward the concavity, to the right. Fryette's third principle, often credited to Nelson: motion introduced in one plane changes what is left in the others." };
    }
    return { type: "II", rot: sb, group: false, sag: sag,
      name: (region === "lum" ? "L3 " : "T6 ") + sagLetter + " S" + sb + " R" + sb,
      why: "Type II, flexed or extended: one segment, sidebending and rotation to the same side, held by short restrictors. It usually sits at the top, the apex, or the bottom of a Type I group. The spinous process deviates away from the sidebending. An extended Type II segment can be a viscerosomatic clue. Diagnosis is named for ease. If rotation becomes more symmetric in extension, the segment is extended." };
  }

  function renderSpine(root, offs) {
    var state = {
      region: "thor", sag: "N", sb: "R",
      yaw: 0.45, pitch: 0.28,
      show: true, picked: null, locked: false,
      q: null, score: { n: 0, ok: 0 }
    };
    var canvas = h("canvas", { class: "omm-cv omm-drag", "aria-hidden": "true" });
    var read = h("div", { class: "omm-read" });
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });
    var choices = h("div", { class: "omm-choices" });

    function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }
    function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
    function rotZ(a) { var c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
    function mul(a, b) {
      var o = [];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
        o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
      }
      return o;
    }
    function apply(m, p) {
      return [
        m[0] * p[0] + m[1] * p[1] + m[2] * p[2],
        m[3] * p[0] + m[4] * p[1] + m[5] * p[2],
        m[6] * p[0] + m[7] * p[1] + m[8] * p[2]
      ];
    }
    function box(w, hgt, d, z0) {
      var x = w / 2, y = hgt / 2, z1 = z0, z2 = z0 + d;
      var v = [
        [-x, -y, z1], [x, -y, z1], [x, y, z1], [-x, y, z1],
        [-x, -y, z2], [x, -y, z2], [x, y, z2], [-x, y, z2]
      ];
      var f = [[4, 5, 6, 7], [0, 3, 2, 1], [0, 4, 7, 3], [1, 2, 6, 5], [3, 7, 6, 2], [0, 1, 5, 4]];
      return { v: v, f: f };
    }

    function poseList(m, revealRot) {
      var rotSide = revealRot ? m.rot : null;
      var list = [];
      var i;
      if (m.type === "AA") {
        var ang = (m.rot === "R" ? 1 : -1) * 0.55;
        list.push({ y: 0, flex: 0, sb: 0, rot: 0, on: false, label: "C2" });
        list.push({ y: 1.15, flex: 0, sb: 0, rot: ang, on: true, label: "C1" });
        return list;
      }
      if (m.group) {
        for (i = -2; i <= 2; i++) {
          var mag = 1 - Math.abs(i) / 3;
          var sbA = (state.sb === "L" ? 1 : -1) * 0.42 * mag;
          var rotA = 0;
          if (revealRot) rotA = (m.rot === "R" ? 1 : -1) * 0.62 * mag;
          list.push({ y: i * 1.15, flex: 0, sb: sbA, rot: rotA, on: true, label: i === 0 ? "apex" : "" });
        }
        return list;
      }
      for (i = -1; i <= 1; i++) {
        var on = i === 0;
        var flex = 0, sbA2 = 0, rotA2 = 0;
        if (on) {
          flex = m.sag === "F" ? 0.55 : m.sag === "E" ? -0.55 : 0;
          if (m.type !== "AA") sbA2 = (state.sb === "L" ? 1 : -1) * 0.48;
          if (revealRot && rotSide) rotA2 = (rotSide === "R" ? 1 : -1) * 0.62;
        }
        list.push({ y: i * 1.35, flex: flex, sb: sbA2, rot: rotA2, on: on, label: on ? "named" : "" });
      }
      return list;
    }

    function draw() {
      var m = state.q || mechanics(state.region, state.sag, state.sb);
      var reveal = state.q ? true : state.show;
      var boxc = fitCanvas(canvas);
      var ctx = boxc.ctx, w = boxc.w, viewH = boxc.h;
      var col = colors(canvas.parentNode);
      ctx.clearRect(0, 0, w, viewH);
      ctx.fillStyle = "#FAF8F3";
      ctx.fillRect(0, 0, w, viewH);
      var segs = poseList(m, reveal);
      var faces = [];
      var cam = mul(rotX(state.pitch), rotY(state.yaw));
      segs.forEach(function (seg) {
        var local = mul(rotY(seg.rot), mul(rotZ(seg.sb), rotX(seg.flex)));
        var body = box(1.7, 0.58, 1.05, -0.08);
        var spin = box(0.28, 0.24, 0.95, -1.05);
        var tp = box(2.55, 0.2, 0.28, -0.42);
        [body, spin, tp].forEach(function (shape, si) {
          shape.f.forEach(function (face) {
            var pts = face.map(function (vi) {
              var p = apply(local, shape.v[vi]);
              p[1] += seg.y;
              return apply(cam, p);
            });
            var ax = pts[1][0] - pts[0][0], ay = pts[1][1] - pts[0][1], az = pts[1][2] - pts[0][2];
            var bx = pts[2][0] - pts[0][0], by = pts[2][1] - pts[0][1], bz = pts[2][2] - pts[0][2];
            var nz = ax * by - ay * bx;
            if (nz <= 0.02) return;
            var depth = (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4;
            faces.push({ pts: pts, depth: depth, on: seg.on, part: si === 0 ? "body" : "proc", shade: Math.min(1, nz * 0.85 + 0.25), y: seg.y, label: seg.label });
          });
        });
        var nose = apply(local, [0, 0.1, 1.05]);
        nose[1] += seg.y;
        var flagP = apply(cam, nose);
        faces.push({ dot: flagP, depth: flagP[2] + 0.01, on: seg.on });
      });
      var lFlag = apply(cam, [-2.1, 1.4, 0]);
      var rFlag = apply(cam, [2.1, 1.4, 0]);
      faces.sort(function (a, b) { return a.depth - b.depth; });
      var scale = Math.min(w, viewH) * 0.16;
      var cx = w * 0.5, cy = viewH * 0.55;
      function toScreen(p) { return [cx + p[0] * scale, cy - p[1] * scale]; }
      faces.forEach(function (face) {
        if (face.dot) {
          var d = toScreen(face.dot);
          ctx.beginPath();
          ctx.arc(d[0], d[1], face.on ? 5 : 3, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = "#22241F";
          ctx.lineWidth = 1.6;
          ctx.fill();
          ctx.stroke();
          return;
        }
        ctx.beginPath();
        face.pts.forEach(function (p, i) {
          var s = toScreen(p);
          if (i === 0) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]);
        });
        ctx.closePath();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = face.part === "body" ? (face.on ? "#7EBEB6" : "#5E9E97") : "#2F6F68";
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = face.on ? "#1F4F4A" : "#245852";
        ctx.lineWidth = face.on ? 1.6 : 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
      ctx.fillStyle = "#22241F";
      ctx.font = "600 13px IBM Plex Sans, ui-sans-serif, system-ui, sans-serif";
      var ls = toScreen(lFlag), rs = toScreen(rFlag);
      ctx.fillText("Patient L", ls[0] - 24, ls[1]);
      ctx.fillText("Patient R", rs[0] - 24, rs[1]);
      ctx.font = "600 12px IBM Plex Sans, ui-sans-serif, system-ui, sans-serif";
      ctx.fillText("White dot = front of the vertebral body", 12, viewH - 16);
      if (reveal && m.rot) {
        ctx.strokeStyle = "#1F6F68";
        ctx.fillStyle = "#1F6F68";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w - 58, 70, 24, m.rot === "R" ? Math.PI * 0.15 : Math.PI * 0.85, m.rot === "R" ? Math.PI * 1.2 : Math.PI * 1.9, m.rot !== "R");
        ctx.stroke();
        ctx.beginPath();
        var tipX = w - 40, tipY = 54;
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - 10, tipY + 8);
        ctx.lineTo(tipX - 2, tipY + 12);
        ctx.fill();
        ctx.fillText("Rot " + m.rot, w - 92, 34);
      }
      ctx.strokeStyle = "#8A7A5C";
      ctx.lineWidth = 2;
      var concLeft = state.sb === "L";
      var bx = concLeft ? 26 : w - 26;
      ctx.beginPath();
      ctx.moveTo(bx + (concLeft ? 14 : -14), viewH * 0.34);
      ctx.lineTo(bx, viewH * 0.34);
      ctx.lineTo(bx, viewH * 0.66);
      ctx.lineTo(bx + (concLeft ? 14 : -14), viewH * 0.66);
      ctx.stroke();
      ctx.fillStyle = "#22241F";
      ctx.fillText("SB " + state.sb, concLeft ? 6 : w - 52, viewH * 0.3);
      var shown = state.q ? state.q : mechanics(state.region, state.sag, state.sb);
      read.textContent = "";
      if (state.q) {
        read.appendChild(h("p", {}, ["Hidden diagnosis. The motion is already coupled. Read the front dots, then name it. Patient's left stays on the model's left as you turn it."]));
      } else if (!state.show) {
        read.appendChild(h("p", {}, ["Sidebending is on. Rotation is held until you predict it or choose Show coupling. The front dot is the vertebral body. Rotated right means that dot moves toward the patient's right, and the spinous process moves left."]));
      } else {
        read.appendChild(h("h3", {}, [shown.name]));
        read.appendChild(h("p", {}, [shown.why]));
      }
    }

    function orbit() {
      var drag = false, x = 0, y = 0;
      function down(e) {
        drag = true; x = e.clientX; y = e.clientY;
        if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      }
      function move(e) {
        if (!drag) return;
        state.yaw += (e.clientX - x) * 0.01;
        state.pitch = Math.max(-1, Math.min(1, state.pitch + (e.clientY - y) * 0.008));
        x = e.clientX; y = e.clientY;
        draw();
      }
      function up() { drag = false; }
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      offs.push(function () {
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
      });
    }

    function setRegion(id) { state.region = id; state.q = null; state.show = true; draw(); }
    function controls() {
      var box = h("div");
      var regions = h("div", { class: "omm-row" });
      [["thor", "Thoracic"], ["lum", "Lumbar"], ["oa", "OA"], ["aa", "AA"], ["cerv", "C2-C6"]].forEach(function (p) {
        regions.appendChild(btn(p[1], function () { setRegion(p[0]); }));
      });
      var sags = h("div", { class: "omm-row" });
      [["F", "Flexed"], ["N", "Neutral"], ["E", "Extended"]].forEach(function (p) {
        sags.appendChild(btn(p[1], function () { state.sag = p[0]; state.q = null; state.show = true; draw(); }));
      });
      var sbs = h("div", { class: "omm-row" });
      [["L", "Sidebend left"], ["R", "Sidebend right"]].forEach(function (p) {
        sbs.appendChild(btn(p[1], function () { state.sb = p[0]; state.q = null; state.show = true; draw(); }));
      });
      box.appendChild(h("h3", {}, ["Region"]));
      box.appendChild(regions);
      box.appendChild(h("h3", {}, ["Sagittal position"]));
      box.appendChild(sags);
      box.appendChild(h("h3", {}, ["Sidebending"]));
      box.appendChild(h("p", { class: "omm-cap" }, ["For AA, this control is the rotation you are testing, not lumbar sidebending."]));
      box.appendChild(sbs);
      return box;
    }

    function predict() {
      state.q = null;
      state.show = false;
      state.locked = false;
      choices.textContent = "";
      fb.className = "omm-fb";
      fb.textContent = "";
      var m = mechanics(state.region, state.sag, state.sb);
      var prompt = state.region === "aa"
        ? "AA is restricted. The dysfunction is named for which motion?"
        : "Sidebending is to the patient's " + (state.sb === "L" ? "left" : "right") + ". Coupled rotation of the vertebral body goes to the:";
      choices.appendChild(h("p", {}, [prompt]));
      var opts = state.region === "aa"
        ? [["Rotation", true], ["Sidebending, opposite a lumbar Type I", false], ["Flexion only", false]]
        : [["Patient's left", m.rot === "L"], ["Patient's right", m.rot === "R"], ["No coupled rotation", false]];
      opts.forEach(function (o) {
        choices.appendChild(btn(o[0], function () {
          if (state.locked) return;
          state.locked = true;
          state.show = true;
          state.score.n++;
          if (o[1]) state.score.ok++;
          kpis.textContent = "Coupling checks: " + state.score.ok + " of " + state.score.n;
          fb.className = "omm-fb " + (o[1] ? "ok" : "no");
          fb.textContent = (o[1] ? "Correct. " : "Not quite. ") + m.name + ". " + m.why;
          draw();
        }));
      });
      draw();
    }

    function quiz() {
      var regions = ["thor", "lum", "oa", "aa", "cerv"];
      var region = regions[Math.floor(Math.random() * regions.length)];
      var sag = region === "aa" ? "N" : ["F", "N", "E"][Math.floor(Math.random() * 3)];
      if (region === "thor" || region === "lum") {
        if (Math.random() < 0.5) sag = "N";
      }
      var sb = Math.random() < 0.5 ? "L" : "R";
      state.region = region;
      state.sag = sag;
      state.sb = sb;
      state.q = mechanics(region, sag, sb);
      state.show = true;
      state.locked = false;
      var m = state.q;
      var wrong = [
        mechanics(region, sag === "N" ? "F" : "N", sb).name,
        mechanics(region, sag, sb === "L" ? "R" : "L").name,
        mechanics(region === "oa" ? "cerv" : "oa", sag, sb).name
      ];
      var names = [m.name];
      wrong.forEach(function (n) { if (n && names.indexOf(n) < 0) names.push(n); });
      var opts = shuffle(names.slice(0, 4));
      choices.textContent = "";
      fb.className = "omm-fb";
      fb.textContent = "";
      choices.appendChild(h("p", {}, ["Name the motion drawn. Use the front dots and the L and R flags."]));
      opts.forEach(function (name) {
        choices.appendChild(btn(name, function () {
          if (state.locked) return;
          state.locked = true;
          var ok = name === m.name;
          state.score.n++;
          if (ok) state.score.ok++;
          kpis.textContent = "Coupling checks: " + state.score.ok + " of " + state.score.n;
          fb.className = "omm-fb " + (ok ? "ok" : "no");
          fb.textContent = (ok ? "Correct. " : "Not quite. ") + m.name + ". " + m.why;
        }));
      });
      draw();
    }

    orbit();
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { draw(); });
      ro.observe(canvas);
      offs.push(function () { ro.disconnect(); });
    }
    root.appendChild(h("h2", {}, ["Spinal mechanics"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Drag to orbit. The dot is the front of the vertebral body. Rotated right means that dot turns toward the patient's right and the spinous process deviates left. Patient L and Patient R travel with the model."]));
    var grid = h("div", { class: "omm-grid" });
    grid.appendChild(h("div", { class: "omm-stage" }, [canvas]));
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(controls());
    right.appendChild(h("div", { class: "omm-row" }, [
      btn("Show coupling", function () { state.q = null; state.show = true; choices.textContent = ""; fb.textContent = ""; draw(); }),
      btn("Predict the rotation", predict),
      btn("Name a random motion", quiz)
    ]));
    right.appendChild(read);
    right.appendChild(choices);
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.spine + " Naming example from the same chapters: position of ease, written F, E, or N, then sidebending and rotation."));
    kpis.textContent = "Coupling checks: 0 of 0";
    draw();
  }

  /* ---------- gait ---------- */

  function gaitPose(t) {
    var keys = [
      { t: 0, hip: 22, knee: 4, ank: 0 },
      { t: 0.1, hip: 16, knee: 18, ank: -8 },
      { t: 0.3, hip: 0, knee: 6, ank: 6 },
      { t: 0.46, hip: -18, knee: 8, ank: 10 },
      { t: 0.58, hip: -8, knee: 42, ank: 16 },
      { t: 0.7, hip: 12, knee: 62, ank: 2 },
      { t: 0.84, hip: 26, knee: 28, ank: 2 },
      { t: 0.94, hip: 24, knee: 6, ank: 0 },
      { t: 1, hip: 22, knee: 4, ank: 0 }
    ];
    var u = ((t % 1) + 1) % 1;
    var i = 0;
    while (i < keys.length - 1 && keys[i + 1].t < u) i++;
    var a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    var span = b.t - a.t || 1;
    var k = (u - a.t) / span;
    return {
      hip: a.hip + (b.hip - a.hip) * k,
      knee: a.knee + (b.knee - a.knee) * k,
      ank: a.ank + (b.ank - a.ank) * k
    };
  }

  function limbPath(ox, oy, pose, len) {
    var L1 = len, L2 = len * 0.96, ft = len * 0.42;
    var hip = pose.hip * Math.PI / 180;
    var kx = ox + Math.sin(hip) * L1;
    var ky = oy + Math.cos(hip) * L1;
    var kang = hip - pose.knee * Math.PI / 180;
    var ax = kx + Math.sin(kang) * L2;
    var ay = ky + Math.cos(kang) * L2;
    var tx = ax + Math.cos(kang) * ft;
    var ty = ay + ft * 0.22 - Math.sin(pose.ank * Math.PI / 180) * ft * 0.45;
    return [ox, oy, kx, ky, ax, ay, tx, ty];
  }

  function gaitPhase(t) {
    var u = ((t % 1) + 1) % 1;
    if (u < 0.12) return { name: "Initial contact and loading", support: "Double-limb support", sacral: "Weight is moving onto the left foot. The left oblique axis is engaging. The left oblique axis runs from the upper left SI joint to the lower right." };
    if (u < 0.5) return { name: "Midstance to terminal stance", support: "Left single-limb stance", sacral: "Left stance drives left-on-left: the sacrum rotates left on the left oblique axis. If L5 stays neutral it sidebends left and rotates right, Type I, convexity to the right." };
    if (u < 0.62) return { name: "Pre-swing", support: "Double-limb support", sacral: "Weight is transferring to the right foot. The sacral axis is changing. Backward torsion is still not part of this cycle." };
    return { name: "Swing of the left limb", support: "Right single-limb stance", sacral: "Right stance drives right-on-right. A short right leg does the opposite of this moment: it lengthens left stance and favors a stuck left-on-left torsion." };
  }

  function renderGait(root, offs) {
    var state = { t: 0, short: false, play: false };
    var raf = 0;
    var t0 = 0;
    var picture = svg("svg", { class: "omm-draw", viewBox: "0 0 640 310", "font-size": "18", role: "img", "aria-label": "Side-view gait cycle. The near limb is the patient's left." });
    var inset = svg("svg", { class: "omm-draw", viewBox: "0 0 220 180", "font-size": "11", role: "img", "aria-label": "Posterior pelvis and sacral axis" });
    var read = h("div", { class: "omm-read" });
    var slider = h("input", { class: "omm-slider", type: "range", min: "0", max: "1000", value: "0", "aria-valuemin": "0", "aria-valuemax": "100", "aria-label": "Point in the gait cycle" });
    var fb = liveBox();
    var qBox = h("div");

    function paintInset(ph) {
      while (inset.firstChild) inset.removeChild(inset.firstChild);
      var tilt = state.short ? 8 : 0;
      inset.appendChild(svg("text", { x: "16", y: "18" }, ["Patient L"]));
      inset.appendChild(svg("text", { x: "150", y: "18" }, ["Patient R"]));
      inset.appendChild(svg("path", { d: "M30," + (40 + tilt) + " L70,78 L78,150 L40,160 Z", class: "omm-soft" }));
      inset.appendChild(svg("path", { d: "M190," + (48 - tilt) + " L150,78 L142,150 L180,160 Z", class: "omm-soft" }));
      inset.appendChild(svg("path", { d: "M78,70 L142,70 L150,150 L110,166 L70,150 Z" }));
      var leftStance = ph.support.indexOf("Left single") === 0;
      var rightStance = ph.support.indexOf("Right single") === 0;
      if (leftStance) inset.appendChild(svg("line", { x1: "78", y1: "74", x2: "148", y2: "150", class: "omm-fill" }));
      if (rightStance) inset.appendChild(svg("line", { x1: "142", y1: "74", x2: "72", y2: "150", class: "omm-fill" }));
      inset.appendChild(svg("text", { x: "16", y: "176" }, [leftStance ? "Left oblique axis" : rightStance ? "Right oblique axis" : "Axis changing"]));
    }

    function paint() {
      var u = state.t;
      var ph = gaitPhase(u);
      var bob = Math.sin(u * Math.PI * 2) * 4;
      var hipX = 250 + u * 90, hipY = 118 + bob;
      var near = gaitPose(u);
      var far = gaitPose(u + 0.5);
      var n = limbPath(hipX, hipY, near, 70);
      var f = limbPath(hipX + 8, hipY, far, 70);
      function poly(pts) {
        return pts[0] + "," + pts[1] + " " + pts[2] + "," + pts[3] + " " + pts[4] + "," + pts[5] + " " + pts[6] + "," + pts[7];
      }
      var arm = -near.hip;
      var armFar = -far.hip;
      var shx = hipX - 6, shy = hipY - 62;
      var hx = shx + Math.sin(arm * Math.PI / 180) * 48;
      var hy = shy + Math.cos(arm * Math.PI / 180) * 48;
      var hxf = shx + 10 + Math.sin(armFar * Math.PI / 180) * 46;
      var hyf = shy + Math.cos(armFar * Math.PI / 180) * 46;
      var pelv = Math.sin(u * Math.PI * 2) * 6;
      while (picture.firstChild) picture.removeChild(picture.firstChild);
      picture.appendChild(svg("rect", { width: "640", height: "310", style: "fill:#FAF8F3;stroke:none" }));
      picture.appendChild(svg("line", { x1: "40", y1: "250", x2: "600", y2: "250", style: "stroke:#8A7A5C;stroke-width:2" }));
      picture.appendChild(svg("rect", { x: "40", y: "262", width: "336", height: "16", style: "fill:#1F6F68;stroke:none" }));
      picture.appendChild(svg("rect", { x: "376", y: "262", width: "224", height: "16", style: "fill:#C7B3A6;stroke:none" }));
      picture.appendChild(svg("text", { x: "208", y: "274", "text-anchor": "middle", "font-size": "14", "font-weight": "600", style: "fill:#FAF8F3;stroke:none" }, ["Stance 60%"]));
      picture.appendChild(svg("text", { x: "488", y: "274", "text-anchor": "middle", "font-size": "14", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Swing 40%"]));
      var markX = 40 + u * 560;
      picture.appendChild(svg("line", { x1: String(markX), y1: "256", x2: String(markX), y2: "282", style: "stroke:#C0392B;stroke-width:2.5" }));
      picture.appendChild(svg("polyline", { points: poly(f), class: "omm-soft" }));
      picture.appendChild(svg("line", { x1: String(hipX - 26), y1: String(hipY + pelv), x2: String(hipX + 18), y2: String(hipY - pelv), style: "stroke:#8A7A5C;stroke-width:3" }));
      picture.appendChild(svg("line", { x1: String(hipX), y1: String(hipY), x2: String(shx), y2: String(shy), style: "stroke:#22241F;stroke-width:2.4" }));
      picture.appendChild(svg("circle", { cx: String(shx), cy: String(shy - 16), r: "12", style: "fill:#EFE6D2;stroke:#22241F;stroke-width:1.6" }));
      picture.appendChild(svg("line", { x1: String(shx), y1: String(shy), x2: String(hx), y2: String(hy), style: "stroke:#22241F;stroke-width:2.2" }));
      picture.appendChild(svg("line", { x1: String(shx + 8), y1: String(shy), x2: String(hxf), y2: String(hyf), style: "stroke:#8A7A5C;stroke-width:2.2" }));
      picture.appendChild(svg("polyline", { points: poly(n), class: "omm-fill" }));
      picture.appendChild(svg("text", { x: "24", y: "28", "font-size": "18", "font-weight": "600", style: "fill:#22241F;stroke:none" }, ["Left limb in front. Facing right."]));
      picture.appendChild(svg("text", { x: "24", y: "50", "font-size": "18", "font-weight": "600", style: "fill:#22241F;stroke:none" }, [Math.round(u * 100) + "% of the cycle"]));
      paintInset(ph);
      slider.value = String(Math.round(u * 1000));
      slider.setAttribute("aria-valuenow", String(Math.round(u * 100)));
      slider.setAttribute("aria-valuetext", ph.name + ", " + Math.round(u * 100) + " percent");
      read.textContent = "";
      read.appendChild(h("h3", {}, [ph.name]));
      read.appendChild(h("p", {}, [ph.support + ". " + ph.sacral]));
      if (state.short) {
        read.appendChild(h("p", {}, ["Short right leg is on. The right innominate sits lower. More of the cycle is spent in left stance, which is the setup for a left-on-left forward torsion if that rotation does not return."]));
      }
    }

    function stop() {
      state.play = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function tick(now) {
      if (!state.play || !root.isConnected) { stop(); return; }
      if (!t0) t0 = now;
      state.t = ((now - t0) / 9000) % 1;
      paint();
      raf = requestAnimationFrame(tick);
    }
    offs.push(stop);

    slider.addEventListener("input", function () {
      stop();
      state.t = Number(slider.value) / 1000;
      paint();
    });

    var phases = [
      ["Heel strike", 0.02],
      ["Midstance", 0.3],
      ["Terminal stance", 0.46],
      ["Pre-swing", 0.55],
      ["Midswing", 0.78],
      ["Terminal swing", 0.92]
    ];
    var row = h("div", { class: "omm-row" });
    phases.forEach(function (p) {
      row.appendChild(btn(p[0], function () { stop(); state.t = p[1]; paint(); }));
    });
    var playBtn = btn(reduced() ? "Next phase" : "Play", function () {
      if (reduced()) {
        var steps = [0.02, 0.12, 0.3, 0.46, 0.55, 0.7, 0.84, 0.94];
        var nxt = steps.filter(function (s) { return s > state.t + 0.01; })[0];
        state.t = nxt == null ? 0.02 : nxt;
        paint();
        return;
      }
      if (state.play) { stop(); playBtn.textContent = "Play"; return; }
      state.play = true;
      playBtn.textContent = "Pause";
      t0 = 0;
      raf = requestAnimationFrame(tick);
    });

    var qs = [
      { q: "About how much of a walking cycle is stance?", choices: ["About 60%", "About 20%", "About 90%", "Stance and swing are equal"], answer: 0,
        why: "Stance is about 60% and swing about 40%. Double-limb support happens twice, at the start and end of stance. Running removes double-limb support." },
      { q: "During left single-limb stance the sacrum tends to:", choices: ["Rotate left on the left oblique axis (left-on-left)", "Rotate right on the left oblique axis (right-on-left)", "Extend on a middle transverse axis only", "Form a backward torsion"], answer: 0,
        why: "Left stance drives left-on-left. Right stance drives right-on-right. Those are forward torsions. Backward torsions are nonphysiologic and are not the walking cycle." },
      { q: "A short right leg favors which stuck pattern?", choices: ["Left-on-left forward torsion", "Right-on-right forward torsion", "Left unilateral extension", "Bilateral extension"], answer: 0,
        why: "The short right leg spends more time in left stance. If that forward rotation sticks, the diagnosis is left-on-left. Supine, the left leg can look short in that pattern." },
      { q: "The innominates, during gait, rotate about which sacral axis?", choices: ["Inferior transverse axis", "Left oblique axis only", "Superior transverse axis, because of the dura", "They do not rotate"], answer: 0,
        why: "Innominate rotation in walking is about the inferior transverse axis. The middle transverse axis is the postural flexion-extension axis of the sacrum. The superior transverse axis is the one taught with cranial motion, because the dura attaches at S2. Oblique axes belong to the torsions." }
    ];
    var qi = 0, qLocked = false, qScore = { n: 0, ok: 0 };
    function showQ() {
      qLocked = false;
      var item = qs[qi];
      qBox.textContent = "";
      qBox.appendChild(h("h3", {}, ["Check"]));
      qBox.appendChild(h("p", {}, [(qi + 1) + " of " + qs.length + ". " + item.q]));
      var col = h("div", { class: "omm-choices" });
      item.choices.forEach(function (c, n) {
        col.appendChild(btn(c, function () {
          if (qLocked) return;
          qLocked = true;
          qScore.n++;
          var ok = n === item.answer;
          if (ok) qScore.ok++;
          fb.className = "omm-fb " + (ok ? "ok" : "no");
          fb.textContent = (ok ? "Correct. " : "Not quite. ") + item.why + " Score " + qScore.ok + " of " + qScore.n + ".";
          fb.appendChild(document.createTextNode(" "));
          fb.appendChild(btn(qi < qs.length - 1 ? "Next" : "Review from the start", function () {
            qi = qi < qs.length - 1 ? qi + 1 : 0;
            if (qi === 0) qScore = { n: 0, ok: 0 };
            fb.textContent = "";
            showQ();
          }));
        }));
      });
      qBox.appendChild(col);
    }

    root.appendChild(h("h2", {}, ["Gait cycle"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["The near limb is the patient's left. Stance on that limb is when a left-on-left pattern is supposed to happen, then let go. The inset is a posterior pelvis: patient's left is on the left, and the heavy line is the oblique axis of single-limb stance."]));
    var grid = h("div", { class: "omm-grid" });
    var left = h("div");
    left.appendChild(h("div", { class: "omm-stage" }, [picture]));
    left.appendChild(slider);
    left.appendChild(h("div", { class: "omm-row" }, [playBtn, btn(state.short ? "Short right leg: on" : "Short right leg: off", function (e) {
      state.short = !state.short;
      e.currentTarget.textContent = state.short ? "Short right leg: on" : "Short right leg: off";
      e.currentTarget.setAttribute("aria-pressed", state.short ? "true" : "false");
      paint();
    })]));
    left.appendChild(row);
    grid.appendChild(left);
    var right = h("div");
    right.appendChild(inset);
    right.appendChild(read);
    right.appendChild(qBox);
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.gait));
    paint();
    showQ();
  }

  /* ---------- safety ---------- */

  var SAFETY = [
    { zone: "absolute", title: "Mononucleosis and a splenic pump",
      stem: "A 19-year-old with fever, pharyngitis, and a palpable spleen. A classmate offers a rhythmic splenic pump of ribs 8 to 12.",
      choices: ["Absolutely contraindicated", "Appropriate first treatment", "Only relatively contraindicated, so a light thrust is fine", "Required, because the Chapman point is the left 7th intercostal space"],
      answer: 0,
      why: "Splenic pump is absolutely contraindicated in splenomegaly, including mononucleosis and hematologic malignancy, because the spleen can rupture. The left 7th intercostal Chapman point can still be a useful finding. It is not a reason to pump the spleen." },
    { zone: "absolute", title: "A wide aorta and a mesenteric lift",
      stem: "A 70-year-old man has low-back pain. The aorta is pulsatile and wider than expected, and there is an abdominal bruit. The plan is a deep mesenteric lift and celiac ganglion inhibition.",
      choices: ["Do not do abdominal OMT until the aorta is evaluated", "Proceed if the pain is mechanical", "HVLA of L3 is safer than soft tissue here", "The bruit is a Chapman point"],
      answer: 0,
      why: "A ruptured or dissecting aneurysm is an absolute contraindication. An aorta wider than about an inch, or a bruit, is evaluated before any abdominal technique. Ganglion inhibition and mesenteric lifts are deep anterior pressure. They do not go over a suspect aneurysm." },
    { zone: "absolute", title: "Suspected appendicitis",
      stem: "Right-lower-quadrant pain, fever, and rebound tenderness. Someone wants to inhibit the Chapman point at the tip of the right 12th rib.",
      choices: ["No. This is a surgical abdomen", "Yes. Anterior points are always treated first", "Yes, if the spring test is negative", "Only the posterior T11 point is forbidden"],
      answer: 0,
      why: "Appendicitis, obstruction, a strangulated hernia, and a silent ileus are surgical abdomens. Visceral technique and point inhibition are contraindicated. The Chapman point can support the diagnosis. It is not a treatment target while the abdomen is surgical." },
    { zone: "absolute", title: "Osteomyelitis at L3",
      stem: "Back pain, fever, and MRI showing osteomyelitis and discitis at L3-L4. The restricted segment is L3, extended, rotated right, sidebent right. HVLA is proposed at L3.",
      choices: ["Absolutely contraindicated at the infected segment", "Appropriate, because the barrier is localized", "Safe if the thrust is very short", "Only contraindicated when the spring test is positive"],
      answer: 0,
      why: "Acute osteomyelitis, discitis, bony metastasis, fracture, and instability are absolute contraindications at that segment. Infection and cancer are not 'relative, so use a smaller thrust' problems. Gentle work elsewhere does not treat the infection." },
    { zone: "absolute", title: "Saddle anesthesia",
      stem: "Low-back pain, saddle anesthesia, and new urinary retention after lifting. HVLA of L5 is proposed to 'decompress the disc' before imaging.",
      choices: ["Emergency. This is cauda equina, not an OMT visit", "HVLA is the treatment of choice", "Counterstrain of L5 replaces surgical decompression", "A positive spring test should be treated first"],
      answer: 0,
      why: "Cauda equina syndrome is an absolute contraindication and a surgical emergency. OMT does not come first, and it does not replace decompression. New bowel or bladder change with saddle anesthesia is the pattern to recognize." },
    { zone: "absolute", title: "Rheumatoid arthritis and the neck",
      stem: "Longstanding rheumatoid arthritis, known atlantoaxial instability, and a headache. Cervical HVLA into rotation is offered for an AA restriction.",
      choices: ["Absolutely contraindicated because the segment is unstable", "Appropriate if the rotation is only 10 degrees", "Only the lumbar spine is contraindicated in RA", "Still technique with a high-velocity finish is safer"],
      answer: 0,
      why: "Instability is an absolute contraindication to thrust, and AA instability in rheumatoid arthritis is the classic neck example. Down syndrome raises the same concern. Abrupt cervical rotation is also relatively contraindicated when vertebral-artery or carotid disease is present, even without known AA instability." },
    { zone: "relative", title: "Severe osteoporosis",
      stem: "An 80-year-old woman with a T-score of -3.4 and a localized T8 extension restriction. No fracture, no neurologic deficit, she is comfortable. Lumbar and thoracic HVLA is proposed.",
      choices: ["No HVLA at that region. Indirect technique can still be reasonable", "HVLA is preferred because the segment is single", "All OMT is absolutely contraindicated for life", "A splenic pump is the specific substitute"],
      answer: 0,
      why: "Severe osteoporosis is a relative contraindication to HVLA at the fragile levels. It does not forbid a gentle indirect technique. Metastasis, acute fracture, and infection at the same segment would be absolute. The distinction is whether the bone can take a thrust." },
    { zone: "relative", title: "Disc herniation with foot pain",
      stem: "Pain from the low back into the right foot, a positive straight-leg raise, and an MRI protrusion at L5-S1. HVLA at L5 is proposed. Strength is otherwise stable and there is no saddle anesthesia.",
      choices: ["No HVLA at that disc. Counterstrain or other indirect work may treat the spasm", "HVLA is required to reduce the protrusion", "Absolute ban on touching the thorax or ribs as well", "Force the lumbar spine into extension to open the canal"],
      answer: 0,
      why: "Acute herniation with radiculopathy is a relative contraindication to HVLA at that level. Indirect technique for the guarding spasm is the usual choice. Pain that stops at the knee is more like piriformis referral. Pain into the foot is radicular. Stenosis adds a second rule: do not force extension. Cauda equina would move this case into the absolute column." },
    { zone: "appropriate", title: "A stable Type II segment",
      stem: "A healthy 30-year-old has a T5 extended, rotated right, sidebent right restriction after a day of desk work. Neurologic exam is normal. There is no fever, no history of cancer, and no trauma. Muscle energy into the barrier is proposed.",
      choices: ["Appropriate", "Absolutely contraindicated because it is Type II", "Only a splenic pump is allowed", "HVLA is forbidden in every thoracic segment"],
      answer: 0,
      why: "A stable patient and a localized, non-inflamed segment can be treated with muscle energy. HVLA is not automatically forbidden just because a segment is thoracic. It is forbidden when the bone, the cord, or the medical status cannot tolerate it. Nearby cautions that are easy to mix in: decompensated heart failure gets a gradual lymphatic pump, not a vigorous one, and acute hepatitis gets no liver pump." },
    { zone: "appropriate", title: "Heart failure and the lymphatic pump",
      stem: "A patient with known heart failure is compensated today, breathing comfortably, on his usual medicines. After the thoracic inlet is opened, a gentle thoracic lymphatic pump is proposed, with reassessment between cycles. He is not in pulmonary edema.",
      choices: ["Reasonable if it stays gradual and the inlet is open", "Always absolutely contraindicated in any heart history", "Start with a vigorous pump to move the most fluid", "Replace the diuretic with the pump"],
      answer: 0,
      why: "The inlet is opened first because that is where the ducts empty. In heart failure the pump is gradual so a bolus of fluid does not overwhelm the heart. Decompensated pulmonary edema is a medical problem first. The pump is an adjunct, not a diuretic." }
  ];

  function renderSafety(root) {
    var idx = 0, locked = false, score = { n: 0, ok: 0 };
    var order = shuffle(SAFETY);
    var answered = [];
    var tally = h("div", { class: "omm-tally", role: "img", "aria-label": "Answered cases listed under absolute, relative, and appropriate" });
    var stem = h("div");
    var choices = h("div", { class: "omm-choices" });
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });

    function paint() {
      tally.textContent = "";
      [["absolute", "Absolute"], ["relative", "Relative"], ["appropriate", "Appropriate"]].forEach(function (z) {
        var col = h("div", { class: "omm-tally-col" });
        col.appendChild(h("h3", {}, [z[1]]));
        var items = answered.filter(function (a) { return a.zone === z[0]; });
        if (!items.length) col.appendChild(h("p", {}, ["None yet"]));
        items.forEach(function (a) { col.appendChild(h("p", {}, [a.title])); });
        tally.appendChild(col);
      });
    }

    function show() {
      locked = false;
      var item = order[idx];
      paint();
      stem.textContent = "";
      stem.appendChild(h("h3", {}, [item.title]));
      stem.appendChild(h("p", {}, [item.stem]));
      choices.textContent = "";
      fb.className = "omm-fb";
      fb.textContent = "";
      kpis.textContent = "Case " + (idx + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
      item.choices.forEach(function (c, n) {
        choices.appendChild(btn(c, function () {
          if (locked) return;
          locked = true;
          var ok = n === item.answer;
          score.n++;
          if (ok) score.ok++;
          answered.push({ zone: item.zone, title: item.title });
          paint();
          fb.className = "omm-fb " + (ok ? "ok" : "no");
          fb.textContent = (ok ? "Correct. " : "Not quite. ") + item.why;
          fb.appendChild(document.createTextNode(" "));
          fb.appendChild(btn(idx < order.length - 1 ? "Next case" : "Start over", function () {
            idx++;
            if (idx >= order.length) { idx = 0; order = shuffle(SAFETY); score = { n: 0, ok: 0 }; answered = []; }
            show();
          }));
          kpis.textContent = "Case " + (idx + 1) + " of " + order.length + " · score " + score.ok + " of " + score.n;
        }));
      });
    }

    root.appendChild(h("h2", {}, ["OMT contraindications"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Absolute means do not put force through that structure, and sometimes do not treat at all until the emergency is handled. Relative means skip high-velocity work at the fragile level. A gentle indirect technique nearby can still be reasonable. After you answer, the case title is listed under its category."]));
    var grid = h("div", { class: "omm-grid" });
    grid.appendChild(h("div", { class: "omm-stage" }, [tally]));
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(stem);
    right.appendChild(choices);
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.safety));
    show();
  }

  /* ---------- integrated ---------- */

  var CASES = [
    { id: "acs", region: "A left upper thoracic segment is lit. OA is included because of the vagus.",
      title: "Chest pressure",
      stem: "A 58-year-old man has 40 minutes of crushing substernal pressure, sweating, and nausea. Palpation does not reproduce the pain. On the left, T2 and T3 are warm, moist, and splinted, and rib 3 is restricted in the same direction as T3. A small, sharply tender nodule sits in the left 2nd intercostal space beside the sternum. OA and C2 are restricted.",
      steps: [
        { q: "The rib and the vertebra are restricted in the same direction. The best reading is:",
          choices: ["Costal linkage from a viscerosomatic reflex", "A purely somatic rib, which would mirror the vertebra", "A bucket-handle key rib at rib 12", "Proof that HVLA of T3 should come before an ECG"],
          answer: 0,
          why: "Same direction is costal linkage of a viscerosomatic reflex. A purely somatic rib dysfunction tends to be the mirror image of its vertebra. The reflex does not decide the emergency. The story does." },
        { q: "The nodule in the 2nd intercostal space is the anterior Chapman point shared by:",
          choices: ["Bronchi, esophagus, thyroid, and heart", "Liver and gallbladder only", "The appendix and the right ovary", "The colon along the iliotibial band"],
          answer: 0,
          why: "That neighborhood is BETH. With this history the heart is the organ that matters. Its posterior point is T2-T3. Cardiac findings are left-sided in most patients." },
        { q: "OA and C2 restriction in this setting most likely reflects:",
          choices: ["Vagal afferents", "Pelvic splanchnic afferents from the distal colon", "A Type I lumbar group", "The inferior transverse sacral axis"],
          answer: 0,
          why: "The vagus carries cardiac parasympathetic fibers and the afferents show up at OA, C1, and C2. Pelvic splanchnics would show up at the sacrum. Inferior-wall ischemia is especially associated with these upper cervical findings." },
        { q: "What happens first?",
          choices: ["Emergency care of acute coronary syndrome. OMT is not the opening move.", "HVLA of T3", "A vigorous thoracic lymphatic pump", "Inhibition of the splenic Chapman point"],
          answer: 0,
          why: "Treat the coronary syndrome. If he later has heart failure and is stable enough for adjunctive OMT, the usual sequence is thoracic inlet, then suboccipital release, rib raising from about T1 to T6, diaphragm release, and a gradual lymphatic pump. The pump is gradual so returned fluid does not overwhelm the heart." }
      ] },
    { id: "limp", region: "The sacrum is the lit region. The left knee started the limp.",
      title: "A limp and a sacral torsion",
      stem: "A 52-year-old man has three weeks of right low-back pain that began when a left-knee meniscus injury made him limp. Seated flexion is positive on the left. The right sulcus is deep, the left sulcus is shallow, and the left ILA is posterior. The spring test is positive, and in the sphinx position the sulci become more asymmetric. L5 is flexed, rotated right, and sidebent right. Pain now runs into the right foot. Straight-leg raise on the right is positive. There is no saddle anesthesia.",
      steps: [
        { q: "The sacral diagnosis is:",
          choices: ["Left-on-right backward torsion", "Left-on-left forward torsion", "Right unilateral sacral flexion", "Bilateral sacral extension"],
          answer: 0,
          why: "Deep right sulcus and posterior left ILA are the static landmarks of both left-on-left and left-on-right. A positive spring and a sphinx test that worsens mean backward. Seated flexion on the left is opposite a right oblique axis, so the sacrum is rotated left: left-on-right. L5 non-neutral and rotated right fits a backward torsion. Left-on-left would have a negative spring and a sphinx test that improves." },
        { q: "Is this the torsion produced by ordinary walking?",
          choices: ["No. Walking produces forward torsions. Backward torsions are nonphysiologic.", "Yes. Every step is a left-on-right torsion.", "Yes. Right stance produces left-on-right.", "No. Walking produces only bilateral extension."],
          answer: 0,
          why: "Left stance produces left-on-left. Right stance produces right-on-right. Both are forward. A backward torsion is a locked counternutation, often after the lumbar spine was flexed and sidebent. This limp did not stick in the forward gait pattern." },
        { q: "Pain into the foot and a positive straight-leg raise. HVLA at L5-S1 is:",
          choices: ["Relatively contraindicated at that disc. Indirect work can treat the spasm.", "The first technique, before a neurologic exam", "Absolutely contraindicated in the entire body, including distant counterstrain", "Required because L5 is Type II"],
          answer: 0,
          why: "Radiculopathy makes HVLA at that level a relative contraindication. Piriformis referral tends to stop at the knee. Pain into the foot does not. Cauda equina, fracture, infection, metastasis, or instability would make thrust absolutely contraindicated. None of those is in this stem. Muscle energy of the torsion itself is a separate decision from thrusting the disc." },
        { q: "Which model owns the limp, the torsion, and L5?",
          choices: ["Biomechanical", "Behavioral alone", "Respiratory-circulatory alone", "Metabolic alone"],
          answer: 0,
          why: "Biomechanical: the knee changed the gait, the sacrum locked, L5 followed. The other models still apply. Neurologic: follow the root, and do not thrust a symptomatic disc. Metabolic: a short course of an anti-inflammatory is reasonable, and bed rest beyond a few days is not. Respiratory-circulatory: diaphragm and rib motion still move fluid. Behavioral: most uncomplicated back pain improves over weeks, and the goal is a return to activity. Reassurance does not replace the foot-pain workup." }
      ] },
    { id: "mono", region: "The left lower chest is lit: the splenic Chapman point.",
      title: "Fever, fatigue, and a left 7th intercostal point",
      stem: "A 19-year-old student has a week of fever, a severe sore throat, and exhaustion. The spleen is palpable. A tender pea-sized nodule sits in the left 7th intercostal space, and T7-T8 is edematous posteriorly. A friend on the OMM team wants to practice a splenic pump.",
      steps: [
        { q: "The anterior point corresponds to the:",
          choices: ["Spleen", "Pancreas", "Appendix", "Heart"],
          answer: 0,
          why: "Left 7th intercostal space is the spleen. Right 7th is the pancreas. The heart is the 2nd intercostal space, a BETH point. The appendix is the tip of the right 12th rib." },
        { q: "The splenic pump is:",
          choices: ["Absolutely contraindicated", "The treatment of choice for mononucleosis", "Only contraindicated if the spring test is positive", "Safe because the posterior point is T7, which is a vagus segment"],
          answer: 0,
          why: "An enlarged spleen, from mononucleosis or a hematologic malignancy, can rupture under a splenic pump. Posterior T7-T8 confirms the Chapman pair. It does not make the pump safe. T7 is sympathetic, not vagal. Vagal findings would be at OA, C1, and C2." },
        { q: "The right 7th intercostal space would have pointed to the:",
          choices: ["Pancreas", "Spleen", "Cecum", "Prostate"],
          answer: 0,
          why: "Pancreas on the right, spleen on the left, both at the 7th intercostal space, posterior about T7-T8. The cecum is the right greater trochanter. The prostate is the lateral thigh, posterior between the PSIS and L5." },
        { q: "What is appropriate OMT around this illness?",
          choices: ["Nothing that compresses the spleen. The infection is treated medically.", "HVLA of C1 because posterior head points live there", "Liver pump, since hepatitis is unlikely", "Mesenteric lift to shrink the spleen"],
          answer: 0,
          why: "Medical care of the infection comes first. Avoid the enlarged spleen. A liver pump is a poor substitute: it is itself avoided in acute hepatitis, and this patient did not present with hepatitis. Cervical HVLA is not a treatment for pharyngitis, and the neck has its own contraindications." }
      ] },
    { id: "pna", region: "Upper ribs and the thoracic inlet are lit.",
      title: "Pneumonia and an inhaled rib group",
      stem: "A 76-year-old woman is in the hospital with fever, cough, and a right-lower-lobe pneumonia. Antibiotics have started. She is awake, perfusing well, and has no fracture, mass, or neurologic deficit. T2 to T4 are hypertonic. Ribs 2 through 5 on the right rise easily and stop together on exhalation. The diaphragm barely descends.",
      steps: [
        { q: "The sympathetic levels most responsible for the lung are:",
          choices: ["T2-T4, inside a T1-T6 field", "S2-S4", "T12-L2 only", "The inferior mesenteric ganglion"],
          answer: 0,
          why: "Lung and bronchial sympathetics are upper thoracic, most prominent at T2-T4, within about T1-T6. The vagus is the parasympathetic limb. S2-S4 is pelvic. T12-L2 is distal colon, bladder, and lower limb." },
        { q: "Ribs 2 through 5 stop first on exhalation. The key rib is:",
          choices: ["Rib 5, the bottom of an inhaled group", "Rib 2, the top of an inhaled group", "Rib 12, always the key rib", "There is no key rib unless the group is exhaled"],
          answer: 0,
          why: "BITE: bottom inhaled, top exhaled. A group that will not come down is inhaled, and the bottom rib, rib 5 here, is the one to treat first. An exhaled group is held by its top rib. Recheck the thoracic spine before blaming the ribs alone." },
        { q: "In a lymphatic sequence, what is opened first?",
          choices: ["The thoracic inlet", "A splenic pump", "HVLA of T4", "Colonic stimulation"],
          answer: 0,
          why: "The thoracic duct and the right lymphatic duct empty at the inlet, T1, the first ribs, and the manubrium. Open the drain before you pump. Colonic stimulation and a splenic pump are the wrong region, and the splenic pump is irrelevant here." },
        { q: "Rib raising held on the order of 90 seconds, rather than a brief 30, is used to:",
          choices: ["Inhibit facilitated sympathetic tone", "Replace the antibiotic", "Thrust an inhaled rib through its barrier", "Produce a sustained rise in sympathetic tone"],
          answer: 0,
          why: "A short rib raising can stimulate the chain. A longer hold inhibits it. That is the point in a facilitated upper thorax. OMT in pneumonia is an adjunct. The MOPSE trial (Noll and colleagues, 2010) found no length-of-stay difference in the intention-to-treat analysis when OMT was added to usual care in older adults. Only the per-protocol analysis showed a shorter stay. Antibiotics stay first. She is stable, so this is not an absolute contraindication. HVLA is unnecessary for the plan above." }
      ] }
  ];

  function renderIntegrated(root) {
    var cIdx = 0, sIdx = 0, locked = false;
    var score = { n: 0, ok: 0 };
    var picture = svg("svg", { class: "omm-draw", viewBox: "0 0 220 280", "font-size": "12", role: "img", "aria-label": "Schematic body highlighting the region of the current case" });
    var stem = h("div");
    var qBox = h("div");
    var fb = liveBox();
    var kpis = h("p", { class: "omm-kpis" });

    var lights = [
      { id: "acs", cx: 78, cy: 78 },
      { id: "limp", cx: 110, cy: 168 },
      { id: "mono", cx: 78, cy: 118 },
      { id: "pna", cx: 142, cy: 96 }
    ];

    function paint(id) {
      while (picture.firstChild) picture.removeChild(picture.firstChild);
      picture.appendChild(svg("rect", { width: "220", height: "280", style: "fill:#FAF8F3;stroke:none" }));
      picture.appendChild(svg("rect", { x: "48", y: "6", width: "124", height: "18", rx: "5", style: "fill:#1F6F68;stroke:none" }));
      picture.appendChild(svg("text", { x: "110", y: "19", "text-anchor": "middle", "font-size": "12", "font-weight": "600", style: "fill:#FAF8F3;stroke:none" }, ["Posterior view"]));
      picture.appendChild(svg("ellipse", { cx: "110", cy: "48", rx: "16", ry: "18", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.4" }));
      picture.appendChild(svg("path", { d: "M50,74 C38,102 46,158 68,196 L110,208 L152,196 C174,158 182,102 170,74 C156,64 126,72 110,76 C94,72 64,64 50,74 Z", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.4" }));
      picture.appendChild(svg("path", { d: "M78,204 L64,262 L92,262 L110,208", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("path", { d: "M142,204 L156,262 L128,262 L110,208", style: "fill:#EFE6D2;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("line", { x1: "110", y1: "70", x2: "110", y2: "200", "stroke-dasharray": "3 2.4", style: "stroke:#8A7A5C;stroke-width:1.4" }));
      picture.appendChild(svg("path", { d: "M78,96 Q62,118 80,142 Q96,124 98,104 Z", style: "fill:none;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("path", { d: "M142,96 Q158,118 140,142 Q124,124 122,104 Z", style: "fill:none;stroke:#8A7A5C;stroke-width:1.2" }));
      picture.appendChild(svg("text", { x: "14", y: "40", "font-size": "14", "font-weight": "700", style: "fill:#22241F;stroke:none" }, ["Pt L"]));
      picture.appendChild(svg("text", { x: "168", y: "40", "font-size": "14", "font-weight": "700", style: "fill:#22241F;stroke:none" }, ["Pt R"]));
      var hit = lights.filter(function (l) { return l.id === id; })[0];
      if (hit) picture.appendChild(svg("circle", { cx: String(hit.cx), cy: String(hit.cy), r: "10", style: "fill:#1F6F68;stroke:#FAF8F3;stroke-width:2" }));
    }

    function show() {
      locked = false;
      var item = CASES[cIdx];
      var step = item.steps[sIdx];
      paint(item.id);
      kpis.textContent = "Case " + (cIdx + 1) + " of " + CASES.length + ", question " + (sIdx + 1) + " of " + item.steps.length + " · score " + score.ok + " of " + score.n;
      stem.textContent = "";
      stem.appendChild(h("h3", {}, [item.title]));
      stem.appendChild(h("p", {}, [item.stem]));
      stem.appendChild(h("p", { class: "omm-cap" }, [item.region]));
      qBox.textContent = "";
      fb.className = "omm-fb";
      fb.textContent = "";
      qBox.appendChild(h("p", {}, [step.q]));
      var col = h("div", { class: "omm-choices" });
      step.choices.forEach(function (c, n) {
        col.appendChild(btn(c, function () {
          if (locked) return;
          locked = true;
          var ok = n === step.answer;
          score.n++;
          if (ok) score.ok++;
          fb.className = "omm-fb " + (ok ? "ok" : "no");
          fb.textContent = (ok ? "Correct. " : "Not quite. ") + step.why;
          var lastStep = sIdx === item.steps.length - 1;
          var lastCase = cIdx === CASES.length - 1;
          fb.appendChild(document.createTextNode(" "));
          fb.appendChild(btn(lastStep && lastCase ? "See score" : "Continue", function () {
            if (!lastStep) { sIdx++; show(); return; }
            if (!lastCase) { cIdx++; sIdx = 0; show(); return; }
            qBox.textContent = "";
            stem.textContent = "";
            fb.className = "omm-fb ok";
            fb.textContent = "Finished. " + score.ok + " of " + score.n + " on the first try. Emergency presentations in these cases, chest pressure and a surgical or unstable neurologic picture, are handled before any technique.";
            fb.appendChild(document.createTextNode(" "));
            fb.appendChild(btn("Start over", function () {
              cIdx = 0; sIdx = 0; score = { n: 0, ok: 0 }; show();
            }));
          }));
          kpis.textContent = "Case " + (cIdx + 1) + " of " + CASES.length + ", question " + (sIdx + 1) + " of " + item.steps.length + " · score " + score.ok + " of " + score.n;
        }));
      });
      qBox.appendChild(col);
    }

    root.appendChild(h("h2", {}, ["Integrated cases"]));
    root.appendChild(h("p", { class: "omm-lead" }, ["Four cases. Each one uses more than one OMM idea: reflex direction, a Chapman point, a sacral diagnosis, rib mechanics, or a contraindication. The dot marks the region under discussion. L and R indicate the patient’s sides."]));
    var grid = h("div", { class: "omm-grid" });
    grid.appendChild(h("div", { class: "omm-stage" }, [picture]));
    var right = h("div");
    right.appendChild(kpis);
    right.appendChild(stem);
    right.appendChild(qBox);
    right.appendChild(fb);
    grid.appendChild(right);
    root.appendChild(grid);
    root.appendChild(source(SRC.integrated));
    show();
  }

  var MODS = {
    body: renderBody,
    chapman: renderChapman,
    viscera: renderViscera,
    sacrum: renderSacrum,
    spine: renderSpine,
    gait: renderGait,
    safety: renderSafety,
    integrated: renderIntegrated
  };

  function labOmm(root, id) {
    if (!root || typeof root.appendChild !== "function") return;
    if (typeof root._ommOff === "function") root._ommOff();
    var offs = [];
    root._ommOff = function () {
      offs.splice(0).forEach(function (fn) {
        try { fn(); } catch (e) { /* ignore cleanup errors */ }
      });
      root._ommOff = null;
    };
    ensureCss();
    root.textContent = "";
    root.classList.add("lab-omm");
    var key = String(id || "").trim();
    root.setAttribute("data-lab", key);
    var fn = MODS[key];
    if (!fn) {
      root.appendChild(h("p", {}, ["Unknown OMM lab. Expected one of: body, chapman, viscera, sacrum, spine, gait, safety, integrated."]));
      return;
    }
    fn(root, offs);
  }

  window.labOmm = labOmm;
})(window, document);
