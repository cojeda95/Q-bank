# Study Lab heavy QC — 2026-12-14 (commits edc3330…9bbd80f)

Read-only review. Clone: /workspace/qc-studylab @ 9bbd80f. Nothing was committed, pushed or opened as a PR.
Fix list (machine-readable): /workspace/pipeline/reviews_studylab_heavyqc_2026-12-14.json. It has 65 entries: 44 exact find/replace (each find occurs once, verified against 9bbd80f) and 21 manual (redraw/spec).
Severity: 19 must · 38 should · 8 nit. Items from reviews_site_studylab_2026-12-14.md are not repeated.

---

## 1. MEDICAL DIAGRAMS (priority)

### 1.1 Inventory: 35 generated figures

| # | File | Activity (Study Lab id) | Figure | Grade | Action |
|---|---|---|---|---|---|
| 1 | resources/lab-visual.js:359 SVG.brainCoronal | brain (b-coronal, b-vent) | coronal brain | F | **Redraw** |
| 2 | lab-visual.js:349 SVG.brainSag | brain (b-sag) | median sagittal brain | F | **Redraw** |
| 3 | lab-visual.js:265 SVG.heartAnt | anatomy (a-heart) | anterior heart | F | **Redraw** |
| 4 | lab-visual.js SVG.pnaFilm | radiology | lobar pneumonia CXR | F | **Redraw** |
| 5 | lab-visual.js SVG.tbFilm | radiology | cavitary TB CXR | F | **Redraw** |
| 6 | lab-visual.js SVG.ecgAfib | ecg | atrial fibrillation strip | F | **Redraw** |
| 7 | lab-visual.js SVG.ecgStemi | ecg | anterior STEMI | D | **Redraw** |
| 8 | lab-visual.js SVG.ecgNormal + ecgPaper() | ecg | normal sinus | D | **Redraw** |
| 9 | lab-omm.js viscera canvas | viscera | viscerosomatic reflex | D | **Redraw** |
| 10 | lab-omm.js safety canvas | safety | contraindication columns | D | **Remove** |
| 11 | lab-visual.js SVG.pyloric | gross | pyloric stenosis | D | **Redraw** |
| 12 | lab-omm.js body canvas | body | regional body map | D | **Redraw** |
| 13 | lab-visual.js SVG.bccHisto | skin | BCC histology | D | **Redraw** |
| 14 | lab-visual.js SVG.melanomaHisto | skin | melanoma histology | D | **Redraw** |
| 15 | lab-visual.js SVG.fundusDr | eye | diabetic retinopathy | D | **Redraw** |
| 16 | lab-visual.js SVG.hilum | anatomy (a-hilum) | right lung hilum | D | **Redraw** |
| 17 | lab-phys.js vq (O2–CO2 line + West zones) | vq | V/Q line, lung zones | D (wrong curve) | **Fix** (D-1..3) |
| 18 | lab-phys.js wiggers | wiggers | Wiggers + PV loop | C− (wrong incisura) | **Fix** (D-4,5,9,10) |
| 19 | lab-visual.js SVG.sickleSmear | smear | sickle smear | C− | Fix |
| 20 | lab-visual.js SVG.normalSmear | smear | normal smear | C− | Fix |
| 21 | lab-visual.js SVG.malariaSmear | smear | P. falciparum | C | Fix |
| 22 | lab-visual.js SVG.ironSmear | smear | iron deficiency | C | Fix |
| 23 | lab-omm.js chapman canvas | chapman | Chapman points | C | Fix |
| 24 | lab-omm.js integrated canvas | integrated | case body map | C | Fix |
| 25 | lab-phys.js pregnancy | pregnancy | % change chart | C | Fix |
| 26 | lab-phys.js fasting | fasting | fuel-use timeline | C | Fix |
| 27 | lab-phys.js exercise | exercise | CV response chart | C | Fix |
| 28 | lab-omm.js spine canvas | spine | 3D vertebrae (Fryette) | C | Fix |
| 29 | lab-omm.js sacrum canvas | sacrum | sacral torsion | C+ (correct) | Fix (labels) |
| 30 | lab-visual.js SVG.fundusNormal | eye | normal fundus | C+ | Fix |
| 31 | lab-visual.js SVG.gramNeg | micro | gram-negative rods | C+ | Fix |
| 32 | lab-omm.js gait canvas | gait | gait cycle | B− | Fix (minor) |
| 33 | lab-phys.js oxygen (ODC + renal O2) | oxygen | ODC; renal VO2 | B | Fix (D-6..8 units) |
| 34 | lab-phys.js guyton | guyton | VR/CO curves | B+ | Fix (nit, label) |
| 35 | lab-phys.js hf | hf | PV loop, ESPVR/EDPVR | A− | Keep |

**Totals: 15 redraw · 18 fix · 1 remove · 1 keep as is.** All 19 lab-visual.js schematics are the core of Carlos's complaint: flat circles in a 100×100 box with no line weight, shading or anatomic form. The lab-phys simulators are the strongest work. Two of them (V/Q line, Wiggers) plot physiologically wrong curves. Fixes are in the JSON and were verified by rendering.
Real licensed photos (lab-photos/lab-specimens, CDC PHIL/Blausen) were not graded as "generated".

### 1.2 Ten worst, in plain words (before images)
1. **Coronal brain**: looks like a cartoon face. The ventricles are "eyes", the 3rd ventricle a "nose", the thalami "cheeks". No cortex, corpus callosum or basal ganglia. → diagrams/svg-brainCoronal.png
2. **Sagittal brain**: the cerebellum and brainstem sit *inside* the cerebrum oval, and a purple disc floats unlabeled. → svg-brainSag.png
3. **Anterior heart**: a pile of circles with an "aorta" that hooks *down into* the heart. No pulmonary trunk or SVC. → svg-heartAnt.png
4. **Pneumonia / TB chest films**: densities are inverted. Lungs are lighter than the chest wall, the heart isn't white, there's no diaphragm or ribs, and air bronchograms are drawn as an asterisk. → svg-pnaFilm.png, svg-tbFilm.png
5. **AFib ECG**: the fibrillatory waves are a separate brown strip floating above the QRS strip instead of being the baseline of one tracing. → svg-ecgAfib.png
6. **STEMI / normal ECG**: triangle P and T waves, no PR/ST segments, a STEMI with no T wave, no 1 mm/5 mm grid, no lead labels. → svg-ecgStemi.png, svg-ecgNormal.png
7. **V/Q line (simulator)**: the O2–CO2 curve runs ~13 mmHg below the "normal" point, and at V/Q 0.8 the readout says PCO2 27. Wrong physiology, but fixable in code (D-1/2). → crops/vq-1.png (after: after-fix/vq-1.png)
8. **Wiggers (simulator)**: aortic pressure falls to 80 at valve closure and then *jumps up* (an upside-down dicrotic notch). The PV loop has a hump at EDV and no pressure-axis title. Fixed by D-4/5/9/10. → crops/wiggers-0.png (after: after-fix/wiggers-0.png)
9. **Viscerosomatic reflex & safety (OMM)**: three plain boxes ("Organ / Cord / Body wall") and three empty boxes. These are placeholders, not diagrams. → crops/viscera-0.png, crops/safety-0.png
10. **Pyloric stenosis / BCC / melanoma / DR fundus**: an ellipse plus a donut, a purple blob, brown dots, random dots. None of them shows the teachable feature. → svg-pyloric.png, svg-bccHisto.png, svg-melanomaHisto.png, svg-fundusDr.png

All before images: /workspace/qc-studylab-shots/diagrams/
- svg-<key>.png: each SVG alone at 620 px.
- act-<id>_1280-light.png: whole activity at 1280.
- act-<id>_390-light.png (wiggers, guyton, vq, chapman, sacrum, ecg, brain, anatomy) and act-<id>_1280-dark.png (wiggers, hf, chapman, ecg, radiology).
- crops/<id>-<n>.png: 2× crops of each simulator/canvas.
- after-fix/: wiggers-0, vq-0/1, oxygen-0/1 rendered with D-1..D-10 applied.

### 1.3 FIX specs (keep the figure, correct it)
Code fixes D-1…D-10 are exact find/replace in the JSON. These were rendered and confirmed:
- V/Q curve passes through v̄ 40/45 → normal 100/40 → I 150/0.
- The unit dot lands on "Normal (V/Q 0.8)".
- Wiggers aortic valve closure is at ~97 mmHg with an incisura dip and dicrotic rebound.
- The PV loop has a clean EDV corner and a "LV Pressure (mmHg)" title.

Normal values the redrawn/fixed cardiac figures must use (Guyton/Costanzo):
- Aorta 120/80, aortic valve closure ~100 with a 3–5 mmHg incisura.
- LV 120/0–10 (LVEDP 8–10).
- LA: a 8–10, c, v 10–12 mmHg.
- EDV 120 mL, ESV 50 mL (EF ~58%).
- PV loop corners: MC (120 mL, 10) → AO (120, 80) → peak (~90, 120) → AC (50, ~100) → MO (50, ~5).

- **F1 Smears** (normalSmear, sickleSmear, malariaSmear, ironSmear):
  - Fill the field with 22–30 RBCs. RBC r = 7 units (≈7.5 µm), fill #E8A4A4 with a central-pallor radial gradient to #F6D5D5 over the inner ⅓, stroke #B86B6B 0.3. Slight size variance ±0.5, light overlap allowed.
  - Background #F7EFEA.
  - normal: the small lymphocyte is r ≈ 7.5 (same as or slightly larger than an RBC, currently smaller). Nucleus #5B3F8C fills ~90% with a thin sky-blue rim #BFD8F0. Add one neutrophil (r 10, 3–4 lobes) and 3–5 platelets (r 1–1.5, #8E6BB8).
  - sickle: crescents 14×4 units with tapered ends drawn as a path, not thick strokes. Remove the stray bump at ~(42,51). Target cell = central dark spot + pale ring + dark rim. Keep 4–6 normal RBCs.
  - malaria: 3–4 infected cells. Ring forms are 2.5-unit rings with 1 chromatin dot, stroke #6B3FA0 0.5. One headphone (2 dots) and one appliqué form **sitting on the RBC edge** (it currently floats inside). Add a banana gametocyte only if the caption mentions it.
  - iron: microcytic RBCs r 5.5 with an enlarged pallor (inner ½), one normal RBC r 7 for reference, 2 pencil cells 16×4, and a small lymphocyte for scale.
- **F2 gramNeg**: 40–60 rods 3×1.2 units, rx 0.6, fill #D9567A, random angles, some in pairs. Background a pale pink smear #F5E6EA, not a white card.
- **F3 fundusNormal**:
  - Disc at (30,50) r 7, #F4D29A, cup r 2.5 (C/D 0.3) #FBEFD6.
  - Four arcades (superior/inferior temporal and nasal). Arteries thinner and lighter (#C7372F, 0.9) than veins (#7D1F1F, 1.3), branching paths arching around the macula.
  - Macula: a darker zone at (62,50) r 8 #A8452E with a bright foveal dot.
  - Background radial #D2643C→#9E3A20.
- **F4 chapman**:
  - Label every line as an intercostal space (2nd–6th ICS). The current "2nd/5th/7th" are ambiguous and don't line up with the lines.
  - Draw the sternum (x 47–53) and thigh outlines where the IT-band points are. Four points currently float outside the body.
  - Add a "Front (anterior) view · R on viewer left" caption chip.
  - Points r 6 with stroke 2; the hover label is a leader line plus a 12 px label.
- **F5 integrated**: posterior views are not labeled, yet L/R are mirrored relative to the anterior canvases. Add a "Posterior view" chip, spine (x=50) and scapulae outlines. Keep target dots inside the body outline (the T2 dot is half off the shoulder).
- **F6 sacrum**: the anatomy logic is correct: deep R sulcus + posterior L ILA + L oblique axis = L-on-L.
  - Move the labels outside the circles: "shallow" and "deep" go above the sulcus circles (y −18), "ILA post" and "ILA ant" go below (y +22).
  - Draw the axis line under the circles with an arrowhead and the label "Left oblique axis".
  - Draw the sacrum as a curved inverted triangle with S1 foramina dots, and the ilia with PSIS bumps.
- **F7 spine**: the vertebrae are bricks. Replace each with a body (rounded rect) plus a spinous process pointing posteriorly plus transverse processes, in 2 tones (#5E9E97 body, #2F6F68 processes). Mark rotation with a curved arrow and the side-bending concavity with a bracket. The "dot = front" dots are invisible, so make them white with a dark stroke.
- **F8 gait**: add a pelvis line and torso, the contralateral arm swinging opposite the lead leg, and a phase bar (stance 60% / swing 40%) under the ground with the current % marker.
- **F9 exercise**:
  - Add a y-axis "% of resting value" with ticks.
  - End each line with a direct label (HR, SV, CO, TPR, MAP, a-vO2) in that line's color.
  - SV should rise and plateau by ~40–60% VO2max rather than stay linear. Check the model.
- **F10 fasting**: add a y-axis "Relative contribution to glucose supply (%)". Label curves at their peaks (dietary, glycogenolysis, gluconeogenesis, ketones, protein breakdown). Mark the x-axis break between 2 d and 7 d with the standard "//" symbol.
- **F11 pregnancy**: hCG/progesterone on a "% change" axis is meaningless (hCG rises >1000×).
  - Split into two panels: (a) haemodynamics as % change from baseline: plasma volume +45–50%, RBC mass +20–30%, CO +30–50%, HR +15–20%, SVR −20–30%, BP nadir in the 2nd trimester. (b) Hormones normalized to their own peak (0–100%).
  - Label each line at its end.
- **F12 V/Q West zones**: replace the tilted blob with a proper upright lung outline (apex at top, diaphragmatic dome at bottom). Give the V̇/Q̇ vs height chart its axes ("Flow per unit lung volume" vs "Rib number 2→5"). Move "HPV active on hypoxia" into the legend.
- **F13 Guyton**: offset the "MSFP x.x" label 12 px above and right of the x-intercept so it doesn't sit on the curve.

### 1.4 REDRAW design specs
All new drawings follow the style guide in §1.5. Pins keep percentage coordinates, so update pin x/y to match.

- **R1 brainCoronal** (thalamic level, viewBox 0 0 100 100):
  - Hemispheres: outline with gyral scallops (cortex band 3 units, #C7B3A6 gray over #F4EDE4 white matter). Interhemispheric fissure at x=50 from the top down to the corpus callosum. Temporal lobes inferolateral (x 10–32 / 68–90, y 58–82) separated by the Sylvian fissure running in to the insula (x≈24).
  - Corpus callosum: arched band x 32–68, y 30–34.
  - Lateral ventricles: paired crescents directly beneath the CC, medial, x 38–49.5 / 50.5–62, y 34–42, CSF #CFE3F2, separated by the septum pellucidum.
  - Caudate: ovals on the lateral ventricle wall (38,40)/(62,40) r 3.
  - Thalami: ovals x 41–49 / 51–59, y 44–56.
  - Third ventricle: slit x 49.3–50.7, y 44–58.
  - Internal capsule: white band x 34–40.
  - Lentiform: wedge x 26–34, y 42–58 (putamen #B9A396, globus pallidus paler medially).
  - Hippocampi: small curls in the temporal horns (30,66)/(70,66).
  - Delete the "midbrain" circle; if needed, show the cerebral peduncles tapering below (x 44–56, y 60–78).
  - Pins: thalamus (45,50)/(55,50), 3rd ventricle (50,51), lateral ventricle (44,38), plus optional caudate (38,40) and putamen (30,50). Update the b-coronal and b-vent pins and the compare text.
- **R2 brainSag** (median section, frontal left):
  - Cerebral outline from the frontal pole (8,46) over the vertex (50,10) to the occipital pole (90,48), with a medial-surface gyral pattern and a cingulate band above the CC.
  - CC: C-shaped band with genu (30,40), body y≈31, thick splenium (66,40). Fornix arc below it.
  - Thalamus: oval x 48–60, y 42–50. Hypothalamus/pituitary stalk to (42,66).
  - Tentorium line from (62,56) to (92,58).
  - Brainstem: midbrain (55,55) → pons anterior bulge x 52–62, y 58–70 → medulla tapering to (58,88).
  - Cerebellum **below the tentorium, behind the brainstem**: x 66–92, y 60–82, with an arbor-vitae branching pattern. 4th ventricle: triangle between the pons and cerebellum at (64,66).
  - Remove the floating purple disc.
  - Pins: CC (48,31), thalamus (54,46), cerebellum (80,70).
- **R3 heartAnt** (anterior view, apex toward viewer right/down):
  - Outline: cone from the base (28–66, y 34) to the apex (74,82).
  - RA forms the right border (viewer left, x 22–34, y 36–70) with a right auricle.
  - RV is the large anterior triangle (30–68, y 40–80).
  - LV is the narrow left border plus apex strip (64–76, y 46–82). The left auricle peeks at (66,40).
  - Great vessels: SVC into the RA top (30,14→30,36), IVC at the bottom-left, ascending aorta from (46,40) up to an arch at y≈18 curving to viewer-right/posterior with three branches. The pulmonary trunk arises from the RV outflow (56,40), anterior-left of the aorta, and bifurcates at (60,26) under the arch.
  - Grooves: anterior interventricular groove with LAD, right AV groove with RCA, fat #F3E1A6.
  - Colors: myocardium #C9705F, aorta #C0392B, SVC/IVC/pulmonary trunk #2E5EAA.
  - Pins: RV (48,62), LV (72,72), aorta (46,22).
- **R4 Chest film base** (shared by pnaFilm/tbFilm):
  - Outside the body #050607. Soft tissue #6B6E72 (x 6–94).
  - Lungs #1C1E21 with fine branching vascular markings #4A4D52 tapering from the hila. The right dome is 2–3 units higher than the left; costophrenic angles are sharp.
  - Mediastinum/heart #CFD1D4, cardiothoracic ratio ~0.45 (right border x 40, left border x 66 at y 70). Trachea is a dark tube x 48–52 to the carina at y 32.
  - Clavicles and posterior ribs as white #B9BCC0 strokes 0.8. Gastric bubble under the left dome.
  - pna: RLL feathered (blurred-edge) opacity #A8ABAF from y 55 to the diaphragm. The right heart border stays visible (RLL, not RML). Air bronchograms are dark branching tubes (#2A2C30, 0.8).
  - tb: right apical thick-walled cavity (wall 1.2, white) at (22,26) r 5 with surrounding nodular/patchy opacities. Hilar node fullness optional.
  - Use a feGaussianBlur filter (stdDeviation 1–1.5) for opacities, not hard circles.
- **R5 ECG** (viewBox 0 0 125 40 in mm = 5 s at 25 mm/s):
  - ecgPaper(): minor lines every 1 mm (#F5C6CB, 0.1), major every 5 mm (#E8919B, 0.25). One tracing color (#1A1A1A, 0.45) for all three. Lead label top-left (12 px). A 1 mV calibration pulse (5 mm wide × 10 mm tall) at the start.
  - Normal beat at baseline y=25, HR 75 (RR 20 mm), x0 = beat start:
    `M x0,25 Q x0+1.25,23.5 x0+2.5,25 L x0+4,25 L x0+4.4,26 L x0+5,13 L x0+5.6,28 L x0+6,25 L x0+8,25 C x0+9.5,25 x0+10.6,22 x0+11,22 C x0+11.4,22 x0+11.8,25 x0+12,25 L x0+20,25`
  - That gives P 0.10 s/1.5 mm, PR 0.16 s, QRS 0.08 s, R 12 mm, ST isoelectric, asymmetric T 3 mm, QT ≈0.38 s.
  - AFib: no P waves; same QRS morphology. RR irregularly irregular (14, 22, 11, 18, 26, 15 mm). The baseline itself is a fine irregular undulation (0.5–1 mm amplitude, period 3–4 mm) on the same path.
  - STEMI: lead "V3". Small r, ST elevation 3 mm at the J point, convex upward and merging into a tall T (7 mm), 4 beats, single color.
- **R6 pyloric**: longitudinal section left→right: antrum with rugae (mucosa #E9A9A0, wall 2 units) → pylorus "olive" with a muscle layer 7–8 units thick (#C9705F, fibre hatching) and a narrow elongated channel 1.2 units ("string sign") → duodenal bulb. Pin on the muscle.
- **R7 hilum**: medial surface of the right lung with lobes (horizontal and oblique fissures), plus impressions for the SVC/azygos arch above the hilum. Hilar structures:
  - Eparterial RUL bronchus superior/posterior (open ring with white cartilage).
  - Pulmonary artery anterior to the main bronchus (#2E5EAA, deoxygenated).
  - Two pulmonary veins anterior-inferior (#C0392B).
  - Pins stay as captioned.
- **R8 skin histo**: draw epidermis (stratified band with basal layer), dermis (pink collagen #F2C4CF with wavy fibres).
  - BCC: basaloid nests hanging from the epidermis with **peripheral palisading** (nuclei aligned perpendicular at the edges) and a clear **retraction cleft** hugging each nest. Currently it's a detached white circle.
  - Melanoma: atypical melanocytes in pagetoid spread through the epidermis plus dermal nests with brown pigment.
  - If that's too heavy, use licensed photomicrographs (PEIR/Wikimedia CC-BY) through the existing photo pipeline.
- **R9 fundusDr**: on the F3 base, add dot-blot haemorrhages (#7A1A12 r 0.8–1.5), microaneurysms (r 0.5 red dots by the vessels), hard exudates (#F2E08A clusters in a circinate ring around the macula), 2–3 cotton-wool spots (soft white feathered r 3), and optional NVD fronds on the disc for proliferative disease.
- **R10 viscerosomatic reflex** (replaces the 3 boxes): a cross-section of the spinal cord at T5 (butterfly gray matter) on the left.
  - Visceral afferent (blue, dashed) from the organ (stomach icon, lower right) via the sympathetic chain ganglion to the dorsal horn.
  - Interneuron, then two efferents: back to the organ (red) and to the paraspinal muscle/skin dermatome at the same level (red).
  - Arrowheads show direction. The "Choose a direction" interaction highlights afferent or efferent paths.
- **R11 body map**: a front/back pair of anatomical outlines (Netter-style silhouette: neck, shoulders, arms, pelvis, legs, light #EFE6D2 fill, #8A7A5C stroke 1.2). The rib cage is drawn as 12 faint arcs plus the sternum, the vertebral column as a dashed line on the back view. View chip "Anterior" / "Posterior". Hit regions are drawn on these outlines.

### 1.5 Style guide for every generated figure
- **Canvas**: viewBox 0 0 100 100 (ECG: mm units). Rendered at 620 px desktop, 100% width on phone, never under 320 px.
- **Plate**: #FAF8F3 with a 1 px #E4DED3 border, radius 10. In dark mode keep the light plate (don't invert anatomy). Exceptions: radiographs keep black, and simulator charts use the existing --lp-* tokens.
- **Palette**: ink #22241F · teal accent #1F6F68 · artery/oxygenated #C0392B · vein/deoxygenated #2E5EAA · nerve #E2B33C · lymph #6BAA75 · bone #EFE6D2 / stroke #8A7A5C · muscle #C9705F · mucosa #E9A9A0 · fat #F3E1A6 · CSF #CFE3F2 · gray matter #C7B3A6 · white matter #F4EDE4 · H&E nuclei #4B2C82 / eosin #F2C4CF.
- **Strokes** (viewBox units): outline 0.6 · internal structure 0.35 · fine detail and leader lines 0.2 · emphasis 1.0. Use round line caps and joins. One stroke color per structure type, not per drawing.
- **Shapes**: paths with Bézier curves; no bare circles for organs. Use gradients sparingly (one radial per structure max) for depth.
- **Text**: on-figure labels ≥12 px rendered (≈2 units at 620 px), IBM Plex Sans 600. Leader lines end in a 0.8-unit dot. Labels never overlap strokes; use a white halo (paint-order stroke, 0.6, #FAF8F3).
- **Arrows**: one marker id "arr": a filled triangle 2.4×2.4 units, refX at the tip, fill = currentColor.
- **Charts**: every axis has a title with units and ≥3 ticks. Label each line directly at its end in its color, with the legend only as a fallback. Grid #E6E3DC 0.5 px.
- **Orientation**: every anatomical figure carries a view chip ("Anterior view", "Posterior view", "Median sagittal", "Coronal"). Mark patient R/L as "Pt R"/"Pt L".
- **Phone**: at 390 px, pins are ≥24 px tap targets and labels stay ≥11 px; check that nothing clips.

---

## 2. Visual-atlas page chrome (wrapped up from steer 1)
JSON ids VA-1…VA-20 and VA-T. These were applied together in /workspace/qc-studylab-after (worktree, uncommitted).
- tools/test-study.py passes there. test-site.py --quick was started but not completed because of the time limit, so the cloud agent must run it.
- At 390 px the phone header no longer overflows (docW 390 on cardap, nephflow, gitract, quiz/moving).

Summary:
- **VA-1** (tools/build-atlas.py:268 + resources/metabolic-atlas.html:831): phone nav links overlapped (regression), and #tabCtl overflowed by 598–718 px.
- **VA-2…5b** (shared/study-tools.js): Save / Full screen / Predict move from the nav into .hdr-right as buttons, and the duplicate Focus button is removed.
- **VA-6** (manual): the kit-map Fit view shrinks in-SVG tables to 4–5 px.
- **VA-7**: "—" placeholders in readouts.
- **VA-8**: "Rib Motion in Motion".
- **VA-9** (manual): replace resources/atlas-library.js with /workspace/pipeline/reviews_studylab_heavyqc_2026-12-14_atlas-library.js, a system-card landing with search and an empty state.
- **VA-10…20**: study.css tiles, headers, nav, type scale and select chevron.
- **VA-T**: test-study.py selector updates.

Before: /workspace/qc-studylab-shots/visual-atlas/. After: /workspace/qc-studylab-shots/visual-atlas/after-proposed/. Pre-upgrade baseline: …/baseline-3d0c2c8/.

## 3. Medical / writing QC of Study Lab text (secondary)
All entries are in resources/lab-cases.js and are exact find/replace in the JSON (SL-*):
- ectopic ACTH "completely autonomous" (padded absolute)
- garbled exogenous-steroid rationale
- AML blast threshold ">20%" → "≥20%" (WHO)
- OTC mechanism wording
- giveaway "(X-linked family pattern)" in a stem
- "permanently corrected"
- Na⁺ "rules out" logic
- ethosuximide absolutes
- "regardless of"
- "COMPLETELY INTACT"
- "flat JVP at 6 cm" (contradiction)
- "< 10–50%" → "< 50%; here 5%"

Also spotted, not in the JSON: the b-coronal vignette distractor "Cerebral cortex only" is a weak option. Replace it with "Putamen" once R1 adds the lentiform nucleus.

## 4. Notes for the applying agent
- Apply the JSON find/replace in order. Each find occurs once at 9bbd80f. "manual": true entries need hand work per §1.3/§1.4 and VA-6/9/19.
- After editing lab-*.js, run tools/test-study.py and test-site.py, then re-render with /workspace/qc-studylab-work/crops.py and svgshots.py and compare against the before images.
- Leftovers on the box (mine, safe to delete):
  - /workspace/qc-studylab (clone; the temporary resources/__qc was removed)
  - /workspace/qc-studylab-base and /workspace/qc-studylab-after (git worktrees)
  - /workspace/qc-studylab-work (scripts)
