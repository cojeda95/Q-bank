# Diagram arena: cross-judge report (2026-12-14)

I only read the repo: nothing was pushed, merged or commented on GitHub. I cloned the repo fresh to /workspace/arena/repo, with worktrees /workspace/arena/{S,A,B,C}. S is diagram-redraw-spec, which matches main (c6c6efb) plus docs, and it is the "before" column. /workspace/Q-bank was not touched.

| Candidate | PR | Branch | Diff vs spec |
|---|---|---|---|
| A | #56 | arena/grok-4.7-xhigh | 4 files, +1180/−642 (lab-visual, lab-phys, lab-omm, study.js) |
| B | #54 | arena/grok-4.6 | 3 files, +1172/−576 (no study.js) |
| C | #55 | arena/grok-4.7 | 4 files, +1094/−503 |

## Recommendation
**Use A (#56) as the base.** Graft 15 figures (8 from B, 7 from C; 3 of them optional) and make 4 small fixes on A.

Why A:
- It wins 16 of 35 figures, B wins 8, C wins 7 and 4 are ties. A also wins every chest film and ECG.
- Both test suites pass on A.
- A's Quick Five fix is the more robust one, because it adds a guard against navigating away.
- A's lab-visual.js is built from one named function per figure (brainCoronal(), heartAnt(), cxr(), ecgGrid()/normalBeat(), hilum(), pyloric()...), plus small shared helpers (diagram, txt, chip, leader, smoothClosed). Swapping a single figure is a clean function replacement.
- B builds most figures inline inside the SVG = {...} literal and depends on its own helpers (diagram(inner, extraDefs), halo, rbcGrad, fieldRbcs, uniqSvg). B is the hardest to graft from and the riskiest base.

## Per-figure winners
Scores are A / B / C, each as (a) accuracy, (b) teaching, (c) legibility at 390 and in dark mode, (d) style guide, (e) pins.

| # | id | Winner | A | B | C | Reason |
|---|---|---|---|---|---|---|
| 1 | brainCoronal | **A** | 3.5/4/4/4/5 | 3.5/3.5/4/4/5 | 3/3/3.5/3/5 | A has the most structures (CC, LV, caudate, thalami, 3rd V, lentiform, hippocampi, peduncles, R/L). C is blocky. |
| 2 | brainSag | **B** | 3/4/4/4/3 | 3.5/3.5/4/3.5/5 | 3.5/3.5/4/3.5/3 | B has a labeled tentorium, cerebellum behind and below the brainstem, and the pituitary on its stalk. A's CC pin sits on an unlabeled lens under the arch its "CC" text points to, and A puts a pink oval on the pons. C's CC pin lands in empty space. |
| 3 | heartAnt | **B** | 2.5/3/4/3.5/4 | 4/4/4/4/5 | 3.5/3/4/2.5/5 | B has the right shape: RV anterior, LV left border, both auricles, LAD and RCA in fat, an arch with 3 branches. A has anatomic errors (see below). C uses rectangle vessels. |
| 4 | pnaFilm | **A** | 3.5/3.5/4/3.5/5 | 3/3/3/3/5 | 3.5/3.5/4/4/5 | A has the right dome higher, sharp CP angles, gastric bubble, feathered RLL opacity with bronchograms and a visible right heart border. C has no diaphragm domes. B's opacity is square-edged and its "Pt R/Pt L" text renders as a smeared stencil. |
| 5 | tbFilm | **A** | 4/4/4/3.5/5 | 3/3/3/3/5 | 2.5/3/4/4/5 | A has a thick-walled R apical cavity with satellite nodules. **C has an error:** the cavity and infiltrate sit above the lung apices. B shows square blur blocks. |
| 6 | ecgNormal | **A** | 4.5/4.5/4/4.5/4.5 | 4.5/4/3.5/4/4.5 | 4.5/4/3.5/4/4.5 | All use the spec beat (75 bpm, R ≈11–12 mm, PR/ST segments). A has the clearest "Lead II" and "1 mV" labels. |
| 7 | ecgAfib | **A** | 4.5/4.5/4/4.5/5 | 4.5/4.5/3.5/4/5 | 4.5/4/3.5/4/5 | All have a fibrillatory baseline on one tracing and irregular RR. A is the cleanest. |
| 8 | ecgStemi | **A** (fix pin) | 4.5/5/4/4.5/2 | 3.5/3.5/3.5/4/4 | 4/3.5/3.5/4/4 | A shows V2–V4, contiguous leads with a convex tombstone. **A's pin "Elevated ST segment" lands on the isoelectric baseline between V3 beats**, so it needs a fix. B's last beat looks odd and the strip ends early. |
| 9 | pyloric | **B** | 4/4/3.5/4/5 | 4/4.5/4/4/5 | 3.5/3/4/3.5/5 | B labels olive, "string sign" and duodenal bulb. A is close (it has fibre hatching), but its "Duodenum" label runs into the wall. Grafting this is optional. |
| 10 | bccHisto | **C** | 3.5/3.5/4/4/5 | 3/3.5/4/4/5 | 4/4/4/3.5/5 | C has basaloid nests budding from the epidermis with palisading and clefts, the most faithful version. B's nests float free in the dermis. |
| 11 | melanomaHisto | **B** | 3.5/3.5/4/4/4 | 4/4/4/4/5 | 3/3/4/3.5/4 | B shows the most pagetoid cells, basal atypia, two dermal nests and an ABCDE inset. |
| 12 | fundusDr | **A** | 4/4.5/4/4/5 | 3/4/3/3/5 | 3.5/4/4/3.5/2 | A has arcades around the macula plus dot-blot hemorrhages, a circinate exudate ring, cotton-wool spots and NVD. B's vessels cross the macula. C's "Neovascular frond" pin is off the disc, at the upper right. |
| 13 | fundusNormal | **A** | 4/4/4/4/5 | 2.5/3/3/3/5 | 3/3/4/3.5/5 | A has four arcades arching around the macula. **B's vessels run straight across the macula (error).** C's vessels make odd loops. |
| 14 | hilum | **A** | 4/4/4/4/5 | 3.5/3.5/3.5/4/5 | 2.5/2.5/4/2/5 | A is marked Ant/Post, with the PA anterior, eparterial RUL bronchus, bronchus intermedius, inferior PVs and fissures. C uses bare circles. |
| 15 | sickleSmear | **B** | 3/3/4/3.5/4 | 4.5/4.5/4/4.5/5 | 4/4/4/4/5 | B has tapered crescents, a target cell and a polychromatophilic cell. A's crescents are scribbled, overlapping arcs. |
| 16 | normalSmear | A (tie) | 4.5/4.5/4/4.5/5 | 4.5/4.5/4/4.5/5 | 4.5/4.5/4/4.5/5 | All three meet F1. |
| 17 | malariaSmear | **B** | 3.5/3.5/4/4/5 | 4.5/4.5/4/4.5/5 | 3.5/3.5/4/4/5 | B has rings, a headphone form, an appliqué form and a caption. |
| 18 | ironSmear | A (≈C) | 4/4/4/4/5 | 3.5/3.5/4/4/5 | 4/4/4/4/5 | A has microcytes with wide pallor, pencil cells and a lymphocyte for scale. |
| 19 | gramNeg | A (tie) | 4.5/4/4/4.5/5 | 4.5/4/4/4.5/5 | 4.5/4/4/4.5/5 | All three meet F2. A shows a few more pairs. |
| 20 | viscera | **C** | 3.5/3.5/4/4/– | 3.5/3/2.5/3/– | 4.5/4.5/4/4/– | C has a T5 butterfly cord, a chain ganglion, a dashed blue afferent and red efferents to both the paraspinal muscle/skin and the organ. A has no efferent back to the organ. B is tiny and faint and turns its plate dark in dark mode. |
| 21 | body | **C** | 3.5/3.5/3.5/3.5/4 | 2/2/3.5/3/2 | 4/4/3.5/4/4.5 | C has an anterior/posterior pair side by side with ribs and spine. A stacks two very tall canvases. B is one bloated silhouette with a hit target outside the body. |
| 22 | chapman | **B** | 3.5/3.5/4/3.5/4 | 4/4/4/4/4 | 3.5/3.5/4/4/4 | B labels 2nd–7th ICS, draws the sternum and thighs, and has a view chip. C dropped the 7th ICS label but still has points at that level. |
| 23 | integrated | **C** | 4/3.5/4/3.5/5 | 3.5/3.5/4/3.5/5 | 4/4/4/4/5 | C has a "Posterior view" chip, Pt L/Pt R, scapulae and spine. |
| 24 | spine | **C** | 3.5/3.5/4/3.5/– | 3.5/3.5/4/3.5/– | 3.5/4/4/3.5/– | All still draw blocks with process tabs. C adds explicit "Rot L" and "SB R" markers. |
| 25 | sacrum | **B** | 3.5/3/4/3/– | 4/4.5/4/4/– | 4/4/4/3.5/– | B has the oblique axis line with an arrowhead (L superior to R ILA), PSIS bumps and foramina. **A has no axis line**, only the text "Left oblique axis". |
| 26 | gait | A (≈C) | 4/4/4/4/– | 3.5/3.5/3/3.5/– | 4/4/4/4/– | A has torso, pelvis and a stance 60 / swing 40 bar. |
| 27 | vq | **C** | 4/3.5/4/3.5/– | 3.5/3.5/3.5/3/– | 4.5/4.5/3.5/4/– | All three share the corrected O2–CO2 line (v̄ 40/45 → 100/40 → I 150/0). C adds an upright lung, Zone 1–3 pressure inequalities, and apex V/Q ~3 vs base 0.6. B's zone fills spill outside the lung outline. A's lung is an egg shape. |
| 28 | wiggers | **A** | 4.5/4.5/4.5/4/– | 4.5/4.5/3.5/4/– | 4.5/4.5/3/4/– | All have aorta 120/80, closure ~100 with a true incisura and rebound, EDV ~120 / ESV ~50, and a "LV Pressure (mmHg)" title. A stacks the PV loop under the Wiggers trace, which reads best on a phone. C's PV y-axis title is drawn over the Wiggers panel edge. |
| 29 | pregnancy | **C** (≈A) | 4/4/4.5/4/– | 4/3.5/2/3.5/– | 4.5/4.5/4/4/– | Two panels with direct labels. C includes RBC mass and a note that the BP nadir falls in the 2nd trimester. A has PV/CO/GFR/HR/BP/SVR but no RBC mass. B's fonts are tiny. |
| 30 | fasting | **A** | 4/4/4.5/4/– | 4/3.5/2/3.5/– | 4/4/4/4/– | Axis title, "//" break, labels at curve peaks. B's fonts are tiny. |
| 31 | exercise | A (≈C) | 4.5/4.5/4.5/4.5/– | 4.5/4/2/3.5/– | 4.5/4.5/4/4.5/– | % of resting axis, SV plateau, TPR falls, direct labels. |
| 32 | oxygen | tie | – | – | – | Units fixed the same way in all three. |
| 33 | guyton | tie | – | – | – | MSFP label is offset in all three. |
| 34 | hf | tie (keep) | – | – | – | Unchanged. |
| 35 | safety | tie | – | – | – | Removed in all three, as the spec asks. |

## Graft list onto A (#56)
| Figure | From | Port this |
|---|---|---|
| heartAnt | B #54 | resources/lab-visual.js, the inline heartAnt: diagram(...) entry in var SVG (~line 381). Wrap it as function heartAnt() in A. Copy B's a-heart pins (RV, LV, aorta). |
| brainSag | B #54 | lab-visual.js, the inline brainSag: diagram(...) (~line 602) plus B's b-sag pins (CC, thalamus, cerebellum). |
| pyloric (optional) | B #54 | lab-visual.js, inline pyloric: diagram(...) (~line 431). Or keep A's and move its "Duodenum" label inward. |
| melanomaHisto | B #54 | lab-visual.js, inline melanomaHisto: diagram(...) (~line 567) plus its h-melanoma pins. |
| sickleSmear | B #54 | lab-visual.js, inline sickleSmear: diagram(...) (~line 313). It needs B's rbcGrad/rbcAt/fieldRbcs helpers, or redraw on A's rbc()/scatterRbcs() using B's crescent path. |
| malariaSmear | B #54 | lab-visual.js, inline malariaSmear: diagram(...) (~line 338) plus the same helpers. |
| chapman | B #54 | resources/lab-omm.js renderChapman() (B ~line 469), the drawing part only: sternum, thighs, ICS labels. |
| sacrum | B #54 | lab-omm.js renderSacrum() (B ~line 980): axis line with arrowhead, PSIS bumps, foramina. |
| bccHisto | C #55 | lab-visual.js bccArt() plus palisade() (C's skinEpidermis()/collagen() match A's names, so check for clashes). Add a chip in A's style. |
| viscera | C #55 | lab-omm.js renderViscera() (C ~line 811), drawing block (cord, chain ganglion, afferent and both efferents). Keep A's direction-chooser logic. |
| body | C #55 | lab-omm.js renderBody(root, offs) (C ~line 216): side-by-side anterior/posterior silhouettes and hit regions. |
| integrated | C #55 | lab-omm.js renderIntegrated() (C ~line 2037): posterior chip, Pt labels, scapulae. Optional, since A's is fine. |
| spine | C #55 | lab-omm.js renderSpine(root, offs) (C ~line 1246): only the "Rot L" / "SB R" markers. Optional. |
| vq (lung panel) | C #55 | lab-phys.js initVQ(root) (C line 1720): the West-zone lung outline and zone-inequality labels. The O2–CO2 line is the same in all three. |
| pregnancy | C #55 | lab-phys.js initPregnancy(root) (C line 2627): add the RBC-mass series and the 2nd-trimester BP-nadir note to A's two-panel chart. |

Fixes on A itself:
1. ecgStemi pin a (lab-visual.js c-stemi): move it onto the ST segment of a V3 beat, just after the J point.
2. pnaFilm/tbFilm: optionally add clavicles and shift the cardiac silhouette slightly to patient left.
3. pyloric: move the "Duodenum" label so it doesn't collide with the wall (only if B's pyloric isn't grafted).
4. sacrum: if B's renderSacrum is not grafted, draw the axis line with an arrowhead.

## Medical errors found
**A (recommended base)**
- heartAnt:
  - The descending aorta comes down anterior to the heart; it should be posterior and hidden.
  - The IVC is drawn across the front of the RA.
  - A horizontal blue vessel leaves the SVC, so it reads as the SVC feeding the pulmonary artery.
  - Replace with B's version.
- ecgStemi: the "Elevated ST segment" pin lands on the isoelectric baseline.
- brainSag: the CC pin sits on an unlabeled lens under the arch labeled "CC". A pink oval sits on the anterior pons (looks like a misplaced pituitary or mammillary body). Replace with B's version.
- sacrum: the oblique axis is named but not drawn. The diagnosis logic itself is right: deep R sulcus plus posterior L ILA = L-on-L.
- viscera: there is no efferent limb back to the organ, so the reflex is drawn half-complete.
- vq: the lung is an egg shape with no apex or diaphragm, so spec F12 is not met.
- pregnancy: RBC mass is missing, so the physiologic anemia (PV +50% vs RBC +25%) isn't shown.

**B**
- fundusNormal and fundusDr: retinal vessels run straight across the macula instead of arching around it.
- body: a hit target sits outside the body outline.
- vq: zone shading spills outside the lung outline.
- pnaFilm and tbFilm: square blur artifacts (a filter-region problem), and the stencil-style "Pt R/Pt L" labels.

**C**
- tbFilm: the apical cavity and the contralateral infiltrate are drawn above the lung apices, in soft tissue.
- fundusDr: the "Neovascular frond" pin is far from the disc while its text says NVD.
- brainSag: the CC pin lands in empty space.
- chapman: the 7th ICS label is gone but points are still drawn at that level.
- heartAnt and hilum: built from bare rectangles and circles (style guide 1.5).

**All three:** the O2–CO2 line, Wiggers incisura (~100 → dip → rebound), aorta 120/80, EDV 120 / ESV 50 and PV loop corners are correct. A's V/Q readout at baseline shows a regional unit of PO2 100 / PCO2 40, and the A–a gradient is 5.

## Tests
I ran the full test-site.py, then test-study.py, on each branch.

| Branch | test-site.py | test-study.py |
|---|---|---|
| main (S) | 531 pass / 0 fail | **FAIL**: Quick Five, line 174 (null .click()) |
| A #56 | 531 / 0 | PASS (87 activities at 1280 and at 390) |
| B #54 | 531 / 0 | **FAIL**: same Quick Five error as main |
| C #55 | 531 / 0 | PASS |

- B's reported "Predict on aasim: no guess chips" did not reproduce. It passed on B, A, C and main, so it looks flaky.
- test-study is currently red on main, because of the Quick Five lazy-load bug from 9bbd80f. A and C fix it and B doesn't, so a B base would stay red.

## Code quality
- **study.js Quick Five fix:**
  - Both A and C load lab-cases.js and lab-pairs.js before the deal.
  - A checks that the items are real (render is a function, not a stub), then re-enters quickFive(). It also adds "if(location.hash!=='#quick-five')return;", so a late load can't draw Quick Five over another page. **A's version is better.**
  - C wraps the body in begin(). It only checks labCases[0].render and has no navigation guard.
- **SVG ids:**
  - A scopes ids per figure (prefix + '-ret', id + '-blur'; fixed ids are unique per figure).
  - C does the same.
  - B fixes collisions globally with uniqSvg(). That's sound, but B's figures depend on it.
  - I found no cross-figure id collisions in any of the three.
- **Scope:** all three only touch lab-visual, lab-phys and lab-omm (plus study.js in A and C). No risky changes outside diagrams. B's lab-omm diff is the largest (+416/−219).

## Contact sheets
- Per figure: /workspace/arena/sheets/<id>.png (before | A | B | C at 1280 light).
- Other variants of each sheet:
  - <id>_pins.png: pin labels overlaid; SVG figures only.
  - <id>_dark.png: 1280 dark.
  - <id>_390.png: 390 light.
- Top 12 combined: /workspace/arena/sheets/_top12.png.
- Raw renders: /workspace/arena/shots/{S,A,B,C}/
- Scripts: /workspace/arena/render.py, /workspace/arena/sheets.py
- Test logs: /workspace/arena/ts_*.txt, /workspace/arena/tst_*.txt
