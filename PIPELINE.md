# How work reaches the live site

Live: https://cojeda95.github.io/Q-bank/

## The one rule

**This clone (`~/Developer/Q-bank`) is the only source of truth.**

The old hub paths on the external drive are now **symlinks pointing here**:

    /Volumes/OCOM/OMS 2/OMS2 Semester 1/Psych Block/Question Bank Hub  ->  ~/Developer/Q-bank
    /Volumes/OCOM/OMS 2/OMS2 Semester 1/Neuro Block/Question Bank Hub  ->  ~/Developer/Q-bank

So writing to either old path writes *here* — same file, same inode, not a copy. There is no
longer a wrong place to write. Do not replace those symlinks with real folders; a second copy
silently drifts, and git on a drive that unmounts mid-write corrupts the working tree.

`sync_hub_data.js` and `new_hub_block.js` additionally refuse to run if `HUB_ROOT` is not a
git clone, so a mistake fails loudly instead of writing questions somewhere they never
publish from.

## Where things live

| | |
|---|---|
| Question generation pipeline | `/Volumes/OCOM/OMS 2/OMS2 Semester 1/<Block>/_pipeline/` — stays on the external drive (~20 GB of PDFs, caches, generated files) |
| The website | this clone, ~21 MB |
| Handoff | `sync_hub_data.js` writes `data.js` straight into this clone |

The pipeline reads `$QBANK_HUB` (set in `~/.zshrc` to this directory). If it is ever unset,
the scripts fall back to their old relative path, so nothing breaks — it just writes to the
wrong place. Check `echo $QBANK_HUB` first if a sync seems to vanish.

## Publishing

    ./ship "what changed"     # commit everything, then push
    ./ship                    # push commits already made

Pushing to `main` triggers `.github/workflows/static.yml`, which deploys to GitHub Pages in
about 20-30 seconds. **A commit alone publishes nothing** — it has to be pushed.

### When a push says the repo is locked

A cowork session commits to this same clone, so a brief lock during a push is normal and
`./ship` just waits it out. Twice now that session has died mid-operation and left a lock
behind that nothing would ever clear, blocking every later push until it was moved by hand.

`./ship` now clears such a lock itself, but only one it can prove is abandoned — **all four**
of these must hold, or it leaves it alone and keeps waiting:

1. no `git` process is running at all
2. the lock file is **zero bytes** (git writes into a lock it is really using)
3. it is more than `STALE_AFTER` seconds old (120 by default)
4. nothing holds it open for writing — a read-only handle is Spotlight indexing, not git

Locks are **renamed, never deleted**, so even a wrong call is recoverable, and anything
cleared more than a day ago is tidied away on the next run. If you see the message about a
git process running, that is the guard doing its job: wait for the other session rather than
forcing it.

## The Lesion Atlas

`resources/metabolic-atlas.html` is a **build artifact — never hand-edit it.** It is the
standalone atlas wrapped in the hub shell: the blue "All Blocks" topbar, the site meta and
og tags, the mobile safe-area reset and the accent overrides that match the rest of the site.
Editing the deployed file directly, or copying the standalone over it, silently strips all of
that and the page loses its navigation.

The standalone source lives in the repo at **`tools/atlas-src.html`** — edit that, then rebuild:

    python3 tools/build-atlas.py

(Before 2026-09-22 the source lived only in a Claude session's temporary scratchpad, which a
reboot or a new session loses. Keep it in the repo.)

The script derives the map and lesion counts from the artifact itself, so the meta tags stay
honest. The hub's home page reads its counts from `resources/atlas-home.js` (below), so there
is nothing to update by hand there either.

### What the build refuses

Every check below is a fault that shipped, or nearly shipped, before. They are silent at
runtime, so the build **refuses** rather than warns:

- **Markup in an escaped field.** `n`, `alias`, `enz`, `inh` and `buzz` go through `esc()`
  at render time, so a `<b>` in any of them prints as literal `<b>`. `mech`, `find`, `labs`
  and `tx` are rendered as HTML and keep their emphasis.
- **Orphan cards and dangling pins.** A card is invisible unless some node or edge pins it,
  and a pin naming a card that does not exist is a dead click.
- **Duplicate keys.** A JavaScript object keeps the *last* of two identical keys without a
  word, so a pasted-in duplicate card, map or pathway silently replaces the original.
- **Broken wiring**, found by `tools/atlas-check.js`, which the build runs under
  JavaScriptCore (`jsc`, built into macOS) or Node (`node`) against the real data: edges
  that end at a missing node, duplicate node ids, unknown pathway keys, ghost nodes that
  point at a missing map, maps with no tab, nodes or boxes off the canvas, unbalanced or
  stray tags in the HTML fields.
- **An unknown source.** Every `src` entry must start with a known textbook or course
  name (`KNOWN_SRC` in the build — Robbins, Katzung, … `OCOM OMM`, `OCOM Ortho`,
  `OCOM Psych`, `OCOM Rheum`, `Osmosis`). Add a new course's prefix there when its first card ships.
- **A card's first home moving.** A card pinned on several maps opens on its first home
  (the earliest map in `MAPS` definition order) from the Index and from `#card` links —
  including every question-bank link. **Define new maps last**, just before `const VIEWS`.
  `tools/atlas-homes.json` snapshots every card's home; if a build moves one, it stops and
  names it. Rebuild with `--accept-homes` only if the move is intended.

### Where a pin goes

A pin marks the step where a disease or drug **acts**. A drug's *side effect* goes on the
off-target mechanism that causes it, never on the drug's therapeutic target. The first
Antimicrobials map broke this — Long QT sat on the macrolide ribosome step (macrolides
prolong QT by blocking cardiac hERG channels, and clindamycin, which shares that step, does
not prolong QT at all). Those maps now carry a "Side effects — where they actually come
from" section with one node per real mechanism (hERG block, proximal tubule injury, MAO
inhibition, aldehyde dehydrogenase, UGT1A1, …) listing every drug that shares it.

### Topics in the top bar

The top bar shows broad topics (`TOPICS`, defined right after `VIEWS`); choosing one shows
its maps in a row beneath. A new map needs a `VIEWS` entry **and** a place in exactly one
topic — the build refuses a map that is in no topic or in two.

Add each new map to `NEW_MAPS` (next to `renderNav()`) with the date it goes live: for
three weeks it carries a "New" pill on its tab and a dot on its topic until the person
opens it (`mla-seen`, per device), and the Index lists it under What's new. A new feature
worth announcing gets a line in `WHATSNEW` the same way.

### Graphs on a map

A map can carry `plots:[{x,y,w,h,kind,t}]` — a schematic graph drawn by the engine, with a
row of variants (tap a chip to shift the curve). The kinds live in `PLOTS` in
`tools/atlas-src.html` (`pvloop`, `starling`, `odc`, `lungpv`, `glucose`, `doseresp`, `elim`, `mm`,
`lb`, `flowvol`, `cofunc`, the action potentials `apnerve`, `apcond`, `apnodal`, `apventric`, and `wiggers`,
`menstrual`, `titration`, `lentension`, `forcevel`);
`tools/atlas-check.js` keeps the same list and refuses an unknown kind or a plot off the
canvas. Every graph says on its face that it is schematic; its caption carries the sourced
facts, so check each caption against the map's sources like any card line.

Layout (`plotSVG`): the chart takes the left ~62% of the frame (about 2.5:1, with light
gridlines at the ticks); a column on the right holds the variant chips (they wrap), the
caption (wrapped by `wrapWords`) and a legend. The chosen variant's curves get distinct
colours from `PSER` and their `lab` becomes the legend entry — label curves through `lab`,
not by placing text on the chart. Marker labels (`marks`, `drop`, `corners`, `x`/`y` lines)
carry a surface-coloured halo and flip to the left near the right edge.

A variant can also carry `bands: [[x0, x1, label]]` — shaded, numbered time windows drawn
behind the curves (alternate bands a shade darker), used for the phases of an action
potential — and `key: [[label, text]]`, rows under the caption with the label in a circle,
used to say which ions move through which channels in each numbered phase. Smooth curves
through a few keypoints come from `mono()`, a monotone cubic (Fritsch–Carlson), so a curve
never overshoots between points; the nerve, SA-node and ventricular shapes are built that
way (`AP_NERVE`, `nodal()`, `ventric()`). The key text is a sourced claim like any card line.
A key label longer than two characters ("ECG", "Vmax", "3–4") is drawn as a pill instead of a
circle.

A kind can add **strips**: `strips: [{yl, yr, h, d: V => [...]}]` — smaller charts stacked
under the main one that share its x axis (`h` px each; `yl` is a short label, about 10
characters, written in the left margin). `d(V)` gets the chosen variant and returns curves
(`{pts, lab, col}` — `col` overrides the colour, e.g. `var(--ink-2)` for an ECG) and text
(`{txt: [[x, label, y?]]}` — wave names, heart sounds). Bands span the whole stack, the x
ticks sit under the last strip, and strip curves join the legend. A variant can also carry
`events: [[x, label]]` — dashed lines through every strip, labeled at the top (valve
opening and closing on the Wiggers diagram). Place events where the drawn pressures actually
cross: the m29 batch computed them from the curves, since `mono()` smoothing moves a crossing
a little from its keypoints. Strips are used by `wiggers` (LV volume, ECG, heart sounds),
`apventric` (an ECG under the action potential, on a time axis starting at −150 ms so the P
wave shows) and `menstrual` (basal body temperature).
The Wiggers diagram shows three consecutive beats, as conventional diagrams do: each curve
is written as one 0.8-s beat of keypoints and repeated by `cyc()`; `wigMid()` moves the phase
bands and valve events onto the middle beat, and `wigEach()` repeats the ECG wave names and
heart sounds on every beat.

A kind can name its x ticks with `xtl: [...]` (one label per entry of `xt`) for a category
axis — the oxygen cascade's Air · Trachea · Alveoli · Arteries · Tissue fluid · Cells — or for
ends of a distance axis ("afferent end", "efferent end"). The m30 kinds: `glomcap` (Starling
pressures along the glomerular capillary from `glomP()`, Costanzo's 45/10/19→35 mm Hg, with
efferent and afferent constriction, more plasma flow, low plasma protein and obstruction),
`ecglytes` (one ECG beat from `ecgB()` for normal, high and low K⁺, high and low Ca²⁺, with
`events` marking the QRS start and T end), `pregweeks` (hCG, estrogens, progesterone and hCS by
week, plus corpus luteum vs placental progesterone), `vco2` and `vo2` (Guyton's ventilation
response curves), `o2cascade` (PO₂ from air to the cell at sea level, 20,000 ft and 30,000 ft —
points joined by straight lines, no `mono()`), `pthca` (PTH and calcitonin against plasma
calcium, Guyton Fig 80.14, with FHH, primary hyperparathyroidism and hypoparathyroidism) and
`hcvsero` (HCV RNA, ALT and anti-HCV after infection: clears, chronic, chronic then cured).
The m31 kinds: `hbvsero` (HBsAg, HBeAg, IgM and IgG anti-HBc and anti-HBs: resolving with the
window period, chronic, vaccinated), `abresp` (primary vs secondary antibody response, IgM and
IgG), `cones` (Gaussian absorption curves from `coneC()` peaking at 445, 535 and 570 nm, rods
at 505, with protanopia, deuteranopia and blue weakness), `cbfmap` and `cbfgas` (cerebral
autoregulation against mean pressure; flow against PaCO₂ and tissue PO₂), `o2content`
(content = 1.34 × Hb × SaO₂ + 0.003 × PO₂ from `o2cont()` for anemia, polycythemia and CO),
`gtt` (Guyton's glucose tolerance curves plus First Aid cut-offs), `dditest` (urine
osmolality through water restriction and desmopressin) and `dexsupp` (cortisol and ACTH at
baseline, low-dose and high-dose dexamethasone — a category axis whose `xr` is padded to
[−0.35, 2.35] so the end labels stay inside the chart). Curves are clipped at the top of the
chart but not at the sides: keep every point inside `xr` (a shifted curve that runs past the
right edge draws into the text column). `PSER` has six series colours for graphs with five or
six curves.
The m32 kinds: `phh` ([H⁺] = 10^(9 − pH) from `phH()`, with the ±0.2 steps Costanzo quotes, the
0.3-unit doubling and the normal range as bands), `ccprof` (tubular fluid osmolality along the
nephron with high ADH, no ADH and a loop diuretic — a category axis of nephron segments, points
joined by straight lines), `gradap` (passive decay e^(−x/λ) from `decay()` for strong and weak
graded potentials, the flat action potential, myelin and a Cl⁻ shunt), `co2dc` (Guyton's CO₂
dissociation curves at PO₂ 40 and 100 with points A and B, without the Haldane shift, and
dissolved CO₂), `eyetrace` (eye position over time — saccade step, pursuit ramp, optokinetic
sawtooth and vergence — from the speeds and latencies of Fundamental Neuroscience Table 28.1)
and `cortrhythm` (plasma cortisol over the day: normal, night shift, Cushing syndrome, chronic
steroids). A mark can put its label under the point with a fourth element, `[x, y, "B",
"below"]` — for two curves only a few pixels apart.
The m33 kinds: `spiro` (a spirogram trace from `spiro(rv, frc, vt, tlc)` — tidal breaths, one
maximal breath, tidal again — with TLC, FRC and RV lines for normal, obstructive and
restrictive), `paco2va` (PaCO₂ = V̇CO₂ × 0.863 / V̇A from `paco2()`, which starts where the
curve is under the top of the chart — a curve whose first point is above the top draws
nothing), `davenport` (four PCO₂ isobars from `isobar()`, the disorder points riding as marks
on the first one, values from Costanzo Table 7.3), `ghday` (pulses from `ghday(scale, every)`,
with sleep as a band), `insglu` (glucose, insulin and glucagon as multiples of fasting) and
`nephmin` (% of the filtered Ca²⁺, phosphate and Mg²⁺ by segment, a category axis).
The m34 kinds: `thyfb` (log TSH against free T4 from `thyfb()`, with primary, subclinical and
central points — off-curve points are plain marks on the same series; the y ticks use `ytl`,
labels for `yt` exactly as `xtl` labels `xt`), `thycourse` (free T4, TSH and iodine uptake over
weeks for de Quervain thyroiditis, Graves disease and thyroid hormone ingestion), `rbfpress`
(GFR, renal blood flow and urine flow as % of the value at 100 mm Hg, Guyton Fig 27.10, with
the autoregulatory range as a band), `presnat` (Guyton's acute and chronic renal output curves
with intake lines and equilibrium points; `pshift()` moves a curve right), `fuelphase` (fuel use
on a category axis from fed to "fat gone") and `a1c` (eAG = 28.7 × HbA1c − 46.7, Nathan 2008).
A band that only one version carries shows during a quiz even though its label is hidden — so a
band must either be shared by every version or be the thing the quiz asks about (the a1c
thresholds); `thycourse` keeps its phases in the key instead.
The m35 kinds: `dyannet` (Darrow–Yannet boxes from `DYB(icf, ecf, osm)` — closed paths, `close:true`, which skip
`clipTop`; `ref:true` draws the normal boxes dashed), `clearance` (inulin, creatinine, glucose and PAH clearance on a
relative concentration axis), `difflim` (capillary partial pressure as % of alveolar, `capp(p0, k)`), `kpot` (E_K and a
Goldman-form resting potential on a log K⁺ axis via `xtl`), `aldoesc` (Na⁺ excretion, ECF volume and pressure over days)
and `catbolus` (systolic, diastolic and heart rate after a bolus, `bol(base, peak)`).

**Graph quiz and gallery.** Any kind with three or more versions shows a **Quiz me** chip.
`PLOTQ["view:index"]` holds `{ans, pick, n, right}`; `plotQuiz()` starts, answers, moves on
and finishes (Done leaves the answer selected in `PLOTVAR`). While a quiz is unanswered,
`plotSVG()` hides the caption, key, reference curve, band and event labels, and any curve or
mark label that only that version carries (`told()` counts labels across versions) — so name
curves by what they measure ("Blood glucose", "Cortisol"), not by the version, or the legend
gives the answer away. The Index page lists every graph by system (`graphsIdxHtml()`); a
button calls `goPlot(view, i)`, which frames the graph on its map and flashes its border.

**Graph mix, graph search and compare (m32).** Quiz → **Graph mix** (`setQuiz("graphs")`)
takes ten random graphs with two or more versions (`graphPool()`), and for each sets a
`PLOTQ` entry flagged `mix:true` and calls `goPlot()`; the score lives in `GQ` `{list, k, n,
right}` and shows in the quiz bar, and the plot's own chips become **Next graph** and **End
mix**. `clearGraphQ()` removes mix entries whenever the mode changes. Search finds graphs:
`graphMatches(q)` needs every word in the title, axis labels or one version's name, caption
or key, and opens on the version whose name matches best (`goPlot(view, i, version)`); hits
show on the Index page and in the side panel. **Compare** (any graph with two or more
versions) opens a row of overlay chips; `PLOTCMP["view:index"]` `{open, j}` draws version `j`
dashed (`.pcmp`) over the chosen one, in place of the reference curve, and is hidden during a
quiz.

**Missed graphs, mix scope and graph cards (m33).** Every answer in a graph quiz goes through
`gmissMark(key, version, right)`: a miss adds to `GMISS["view:index"][version]` (saved as
`mla-gmiss`, this device only), a right answer takes one off. A graph's own quiz and Graph mix
pick missed versions first (`gmissed()`), and the mix head says "one you missed before". The
mix bar has **This map · Whole topic · Everything** (`GSCOPE`, saved as `mla-gscope`);
`graphPool(scope, home)` widens map → topic → everything when a scope has no graphs and the
bar says so. `PLOTCARDS[kind]` lists the cards each graph illustrates; `plotSVG()` draws them
as `.pcardc` chips under the legend (as many as fit above the note, hidden while a quiz is
unanswered), and a click opens the card with `openLes()`.

**Mix review, graph questions and graph keys (m34).** A wrong answer in a Graph mix is pushed
to `GQ.miss` as `[view, plot, answer, pick]`; when the mix ends `showGraph()` opens
`openGraphReview()` once (the drawer), and the bar keeps a **Review N missed** button. A row
sets `PLOTCMP` to overlay the picked version and calls `goPlot(view, plot, answer)`. Under the
card chips, **Questions** chips count, per block, the questions linked to any of the graph's
`PLOTCARDS` (union of `ATLAS_QLINKS` ids, so the count matches the block); a click opens
`../<block>/index.html#atlascards/<card,card,…>/<graph title>`, which shared/app.js
(`renderAtlasCardsPractice`) runs as a review session with the same `atlasLinksFor()` rule.
atlas-qlinks.js is deferred, so the page redraws once on DOMContentLoaded to show them.
`PLOTACT` remembers the graph last clicked (any `.plot-c`) or framed by `goPlot()`; on that
map ← → step its versions, **q** starts its quiz and **c** toggles compare — not while its quiz
is open, during a walk, in an input, or with focus inside the drawer.

**Graphs on cards and in the question bank (m35).** `graphsOf(id)` lists every plot whose kind's `PLOTCARDS`
include the card; the drawer shows them under Practice as `data-plotgo` buttons. `#graph/<map>/<plot index>` opens
any graph (`readHash` → `goPlot`). tools/build-atlas.py reads `PLOTCARDS` and each map's `plots` and writes
`graphs: [[map, plot, title, card ids]]` into atlas-terms.js and per-block counts (`graphs: {index: [[block,
n]]}`, each question once per graph) into atlas-practice.js — the indices match. shared/app.js uses them for
**See it on a graph** under an answered question (the first graph of the best linked card) and **Graphs for this
block** on the block home (`fillAtlasGraphsHome`, Practice → `#atlascards`). A graph whose cards change keeps its
index only if the map's plot order does, so add plots at the end of a map's list.

### Drawn, moving maps — the dynamic-maps kit (`art:"kit"`, m36 → m38/m39)

A map can carry `art:"<name>"`: render() then draws `ART[<name>](m)` into `#artWrap`,
between the compartments and the panels, so the map's own nodes, pins, panels, Walk and
search still work on top of it. Every drawn map uses the one engine, `art:"kit"` (kitArt),
and is plain data in `m.dyn` — documented field by field in the comment above `const DYN`:
`kinds` (particle kinds → show-group and colour), `groups` (the Show chips), `switches`
(`toggle`; `one` — pick at most one option; `steps` — phases of a cycle, `auto` seconds steps
through them while the motion plays, a tap holds a phase), `notes` keyed by condition,
`shapes` (SVG strings, tubes, vessels and membranes whose width answers switches, text),
`flows` (particles along a path; `mods` add/set counts or change speed), `sites` (a receptor,
channel or transporter on a wall with particles crossing; `block` ✕, `stop`, `low`/`boost`,
`need` + `closed`, `cross` for right through a membrane, the card it opens), `readouts`
(↑ ↓ ↔ gauges) and `panel` (where the switches sit). A condition is `"adh"`, `"!adh"`,
`"drug:loop"`, `"drug:*"` or `"a&b"`. Chips carry `data-dyn` and go to dynSet(), which redraws
only `#artWrap`; per-map state lives in `DYN[view]`. Motion is SVG animateMotion, paused with
svg.pauseAnimations() — paused by default when the device asks for reduced motion — and the
auto-step timer (DYN_T) stops when the motion is paused or the map changes. Drawing styles:
the `nf-*` classes (first written for the nephron), `dyn-*` classes, and colours only through
CSS variables (`--dk1…--dk12`, the `--nf-*` ion colours, `--dyn-*`), so dark mode works.
Nephron in Motion (`MAPS.nephflow`) was the first; m38 moved it onto the kit and added the
glomerular-vessel switches (NSAID, ACE inhibitor / ARB, ANP / BNP, sympathetic surge) with
GFR / RPF / FF / renin readouts (First Aid pp. 601, 606–607, 627; Costanzo ch 6).
Batch scripts: `atlas-review/batches/m38/` (kit.js, kitify.py) and `m39/` (dynlib.py — check,
screenshot harness and assembler; SPEC_DYN.md — the brief for writing a new drawn map).
m40 additions:
- **Lazy drawings.** build-atlas.py moves each moving map's `dyn` data to `resources/dyn/<map>.js`
  (content-hashed) and leaves `{lazy, switches, panel}` in the page; the kit's dynLoad() fetches it when
  the map opens, and once the first map is up the rest are fetched quietly so the offline copy has them.
  The build only does this when the page's kit has `function dynLoad(`.
- **Switch state in the address:** `#coagflow/~dz:hema,!adh` (dynStateStr / dynApplyStr; readHash strips
  the `~` segment). writeHash keeps it current as switches change.
- **Option → card:** a `one`/`steps` option may be `[key, label, card]`. The build validates the card and
  exports `moves` (atlas-terms.js; atlas-home.js) — the question bank's "See it move" link under a question
  and the hub search's "Moving maps" group; the atlas search lists them too (switchMatches).
- **Predict the arrows:** a chip on every moving map with readouts; the reader guesses ↑ ↓ ↔, then Check.
- **Phones (≤ 1000 px):** the switches, arrows and note sit in a docked sheet (#dynSheet) — a slim "peek"
  bar by default, "Switches ▴" for all of them; a moving map opens framed on its drawing (dynFrame).
- **Wider screens (> 1000 px): floating switches.** The same #dynSheet becomes a small card (`.ds-float`) that floats over
  the map at a fixed on-screen size. In "auto" (the default) it comes up by itself once the canvas panel (`.nf-ctl`) is
  less than ~85% on screen — i.e. when you zoom in — and goes away when the panel is back in view (`dynFloatCheck`,
  called from `applyCam`). **Pin** keeps it up at any zoom, **Hide** turns it off and leaves a "Switches ▴" button
  (which pins it again). Drag it by its title bar, resize it from the corner; mode and position are remembered on the
  device (`mla-dsfloat`, `mla-dsfloat-pos`). Less ▾ / More ▴ switch between the slim summary and every switch.
m41 additions: a card that's on a moving map gets **See it move** (movesOf — the map with that card's switch on,
else the map); on phones every static map opens on its first Walk section at a readable size (phoneFrame /
frameSection), a **Sections** bar (#secBar) jumps between sections, and pins get a bigger tap ring (.phit,
pointer:coarse only). Batch scripts: atlas-review/batches/m41 (engine41.py, assemble.py from base-src.html).
m42 additions (kit): **Tour** (dynTour — as it opens, then every toggle flipped and every option in order, each
state's note as narration; its Back/Next/End chips replace the last row), **Name it** (dynQuiz — a random option of a
"one" switch, or of a steps switch on maps with none, is set in secret; the switch's chips become 4 choices, the state's
own conditional captions are hidden and dynStateStr returns "" so the address can't give it away) and **Compare**
(st.cmp pins a state; dynCompare opens #dynCmp with both drawings, readouts and notes side by side — differing
readouts underlined). The hub: block homes list **Moving maps for this block** (fillAtlasMovesHome in shared/app.js,
with the 3 switches the block tests most), and build-atlas.py exports the drawing list as ATLAS_HOME.dyn so the
hub's Save all and the atlas's Save offline save resources/dyn/* too. Batch: atlas-review/batches/m42.
m43: **Quiz → Moving-map mix** (NMIX, startNameMix/nameMixNext — ten Name-it questions on random moving maps; #quiz/moving),
Name-it scores per map on this device (`mla-nameit`, shown on the Name it chip), and keys on moving maps (dynKey: ← → tour, 1–4
answer, Enter next). Built by atlas-review/batches/m43/assemble.py, which reruns m42's assemble (its kit.js and modules) first.
m44: the mix can stay in one topic (NMIX.scope, mixPool/topicOf), a Tour can ▶ Play (tourPlay, 6 s a stop), Copy link
(the address already holds the state), Compare's "Pin B instead", the Index's weakest moving maps (from `mla-nameit`, goNameIt),
and the hub's block tiles show each map's Name-it score. Built by batches/m44/assemble.py (reruns m43 → m42).
m45: Name-it and Predict scores live in the atlas progress (`mla-progress` parts nit / prd / nitm — PROG_PARTS), so
`mergeAtlas` in sync.js carries them (larger count per side); an option named wrong (nitm) comes back first in Name it and
the mix until named right. Letter keys on moving maps (dynKey): t Tour, n Name it, p Predict, c Compare. The hub home has
a Moving-map mix tile (your Name-it score). Built by batches/m45/assemble.py (reruns m44 → m43 → m42).
m46: Acid–Base Compensation Timeline (abtime) — batches/m46/assemble.py reruns m45 → … → m42, then inserts the m46 module(s).
Nephro's splitPresets gain `extraExams` / `extraLabel`: Moorjani Split — Exam 2 is 42 objectives + 8 Week 1 (Exam 1) review = 50.
Moorjani Split — Exam 3 is 46 objectives + 4 review = 50, with `extraExams: [1, 2]`: when a split names two or more earlier
exams, the review picks take turns between them (each exam's objectives shuffled), so a run always mixes Weeks 1 and 2 (2 + 2).
A card opened from a transporter (or from a graph's card link — anything with `data-plotles`)
keeps the map where it is: the click records that spot as KEEP_PT and flashPins() only
slides the map if the card panel now covers it, instead of taking the reader to the card's
first pin elsewhere on the map.

### Search abbreviations

`ABBR` in `tools/atlas-src.html` holds First Aid 2025's abbreviation list (pp. 747–757),
kept only where some card uses the meaning (the m23 batch script built it). A search that
is exactly one of them ("mi", "dka") matches the abbreviation as a whole word or any of its
meanings. Where First Aid defines an abbreviation differently from common use (RA = right
atrium), the list follows First Aid; add entries by hand only with a source.

### Per-device switches

`mla-hy` (High-yield only), `mla-hideknown`, `mla-seen` (New marks), `mla-streak`
(Daily mix: last finished day and streak length), `mla-text` (Aa text size), `mla-mini`
(overview map turned off), `mla-review` and `mla-recent` (the last 12 cards opened, newest
first — **Recently viewed** in the rail and on the Index) live in localStorage on each device
and are not synced; `mla-progress` (with `known` and `star`) syncs by PIN.

### Search inside the maps

Besides cards, a search lists matching **map boxes** (node label and caption) and **panel
rows** (`boxIndex`/`boxMatches`; word starts, whole words for three letters or fewer),
current map first. `goBox` opens the map, centres the spot and rings it (panel rows get a
highlight band). Panels render `data-panel`/`data-row` for this.

### Practice this map

`tools/build-atlas.py` writes each map's pinned card ids into `resources/atlas-terms.js`
(`maps: id -> [title, card ids]`) and, in `resources/atlas-practice.js`, how many questions
per block link to any card on the map (`maps: id -> [[block, n]]`, each question once). The
side panel and the Info sheet show a button per block that opens
`<block>/index.html#atlasmap/<map id>`, run by `renderAtlasMapPractice` in `shared/app.js`
with the same linking rule, so the counts match.

Each block's home page also lists **Maps for this block** (`fillAtlasMapsHome` in
`shared/app.js`), each with a link to the map and a Practice button for the same
`#atlasmap/<map id>` session. Every map also shows **your accuracy** on it
(`atlasMapAccuracy`): each question you have answered in the block counts toward every map
that holds one of its linked cards — the Practice rule again — scored on your latest try
(`lastAttemptMap`). Maps with at least `AMAP_MIN` (3) answers come first, weakest first;
the rest follow by that block's question count in `atlas-practice.js`. The block is read
from the page's folder name, which must match the block's first entry in `blocks` of
`atlas-practice.js` (the build takes it from the hub's block links).

A map you have missed questions on also gets **Redo N missed**, which opens
`#atlasmap/<map id>/missed`: the same linked questions, filtered to the ones whose latest
try was wrong (`onlyMissed` in `shared/app.js`). `#atlas/<card id>/missed` does the same
for one card. Both show an empty state when nothing is missed.

The block's SDL list (Exam N) gives every SDL an **Atlas cards** link to `#sdlcards/<sdl>`
(`renderSdlCards`): the cards its questions link to (`atlasLinksFor`, the same rule as the
links under an answer), most often top-linked first, with the maps holding several of them
and your latest-try record on each card's questions; a Practice button follows. The block
home shows **Your weakest SDLs** (`fillWeakSdlsHome`) above Maps for this block: every SDL
with at least `SDL_MIN` (3) answers, weakest first, each with Redo N missed
(`#sdlmissed/<sdl>`, `renderSdlMissed` — the SDL's questions wrong on your latest try, as a
review run), Atlas cards and Practice. Both routes have Continue-card labels in
`rememberPlace`.

**Quiz me · 3 questions** (drafts, 2026-10-10): every moving map whose cards link to
question-bank questions gets a "Quiz me · 3 questions" chip in its controls — and on the
last step of a Tour — (`mapQuizHref` in the kit). It opens the block with the most linked
questions (`atlas-practice.js`) at `#atlasmap/<map id>/quick`: `renderAtlasMapPractice`
takes three of them, missed-last-time first, then unseen, then the rest, and ends on a
summary (`renderQuickDone`) with 3 more, Practice the whole map and Back to the map.

### Taking the reader to a pin

`flashPins` → `centerOn` is the one path every search result, link and "Same pathway"
button uses. A pin on a node sits inside the node's own `translate()`, so its position is
read with `pinXY` (the transform chain up to the camera), never from the pin's transform
attribute — that mistake centred most searches near the map's top-left corner. `centerOn`
centres in `clearRect()` (the map left of the card panel on a wide screen, above the bottom
sheet on a phone) and zooms until pins are readable (`readScale`, larger with the Aa text
size). Several pins of one card on a map are framed together when they fit. The overview
map (`drawMini`/`miniView`, top right) appears only while zoomed in.

Text size (Aa) scales the card panel, side panel, Index, walk and quiz bars with CSS `zoom`.
Map labels do not scale: node boxes are sized from character counts, and enlarging the text
inside them collided on ten maps at +15% (115 findings at +30%) in the layout audit.

### Links from the question bank

The build also writes `resources/atlas-terms.js`: each card's name, alias and its curated
`q:[...]` terms, normalized. `shared/app.js` loads it and, after a question is answered,
links the cards whose terms appear as a whole phrase in the correct answer or the first
sentence of the explanation. Later sentences and the board-prep note were tested and left
out — they mostly discuss wrong choices and differentials and linked the wrong cards.
When a card should be reachable from questions, give it a `q` list of the phrases questions
actually use (drug names, "beta blocker", "schizophrenia") and avoid broad words
("parasympathetic", "chorea", "seizures") that appear in unrelated questions. The
normalizer exists twice — `atlas_norm()` in the build and `atlasNorm()` in `app.js` — so
change both together.

Two traps found when the neuro, bone, reproduction and bacteria maps were added:

- **Parentheses in a card name become a term** when they hold capitals, so
  "Oculomotor (CN III) palsy" linked every question that mentioned CN III. Put an
  abbreviation in `alias` ("CN III palsy") instead.
- **Acronyms that mean something else elsewhere**: "egfr" is also eGFR (kidney function),
  "ctla 4" appears in every abatacept question, "gnas" covers pseudohypoparathyroidism as
  well as McCune-Albright, "jak2" is ordinary growth-hormone signaling. Use the specific
  phrase ("egfr mutation", "anti ctla 4", "jak2 v617f").

After adding cards, count which questions in every block would link to them (serve the
repo, open any block, call `atlasLinksFor(q)` over its `data.js`) and read the terms
behind the biggest counts.

**The card's name base is always a term** (the part before " — "). A card named
"Insulin — receptor & metabolic effects" linked every answer containing "insulin"; name it
"Insulin receptor & metabolic effects" instead, so the whole phrase is the term.

**Link sweeps.** To raise an SDL's coverage without new cards, list its unlinked questions with
the cards whose text overlaps the answer most, then add an answer-only term (`"=…"`, a phrase
from the correct answer) only where the card already states that fact — or add a find line
from a source the card cites first. Answer-only phrases cannot pull in questions that merely
mention the topic. The m30 sweep (Chapman points, osteoarthritis and JIA, cortisol actions,
surfactant and ventilation, prostate, visual fields and pupils, fractures) linked 45 more
questions. A card with an empty `q:[]` takes the first term without a leading comma — the
build's JSON parse fails on `[,"…"]`.
The m31 sweep (pain, temperature and facial pain pathways, dorsal columns, hearing and balance,
retina and colour, male reproductive physiology, pulmonary circulation) linked about 54 more.
Answer-only terms match anywhere in the answer, not only at its start: `"=the fourth
ventricle"` took medulla questions ("…flares into the fourth ventricle"), so prefer phrases
long enough to be specific. A card scores with the *first* of its terms that matches, in list
order — when one term contains another ("sinus thrombosis", "superior sagittal sinus
thrombosis"), list the longer first or a shorter rival card's term can outrank it.
The m32 sweep (pulmonary blood flow, the loop of Henle and distal nephron, diuretic
foundations, the DSM-5 introduction, somatic symptom disorders, the visual system) linked 62
of 71 unlinked questions; the rest had no textbook source for their point. Terms are matched
against the correct answer and the first explanation sentence only — never the question
stem — so a plain term must come from one of those two. A plain term can also catch a
distractor named in that first sentence: `"psychological factors affecting other medical
conditions"` took a conversion question until it was made answer-only.
The m33 sweep (acid–base foundations, ventilation, lung tumors, growth hormone, innate
immune cells, phonation and swallowing) plus the seven new maps brought the target SDLs to
11 unlinked questions; three small gap cards (voice and resonance, vocal cord nodules,
mastication) were pinned onto existing Larynx nodes rather than given a map. Generic words
steal: "beta subunit" took insulin-receptor answers, "chromosome 3p" a VHL answer,
"articulation" an OMM thrust answer, "haploinsufficiency" DiGeorge answers — all removed.
The m34 sweep (Endo 28, Nephro 8/15/27/31/38/41, Pulm 26/27, EENT 6/11, Psych 8/33, OMM 14/23)
plus the eight new maps took linked questions from 7,581 to 7,689; what stays unlinked (supine
bottle feeding, tympanometry, OMM tenets) has no textbook source in the corpus. Two gap cards
(alveolar proteinosis, the visual streams) went onto existing nodes. Histology and cell names
steal hardest: "macrophages", "endothelium", "stereocilia", "dendritic cells", "renal blood
flow", "respiratory epithelium" all took other cards' questions. A card's name base is always a
term, so the fix for a generic name is to rename the card ("Dendritic cell types — …", "How
much blood the kidneys get — …"), and epithelium names work best answer-only
(`=pseudostratified columnar`, `=stratified squamous`).
The m35 sweep (Nephro 47, Endo 1–3, Psych 35, Neuro 2/3, Pulm 13/14, OMM 20, Ortho 1) plus the seven new maps took
linked questions from 7,689 to 7,791; one gap card (reactive attachment / disinhibited social engagement) went onto
the Child abuse node. New course readings live in corpus/ortho (SDL 7 lecture and Practical Office Orthopedics ch 5),
corpus/rheum (SDL 38 UpToDate Lyme and septic arthritis) and corpus/nephro (SDL 46 ScholarRx RAAS and male repro);
`OCOM Nephro` joined KNOWN_SRC. Steals this time: "edema" (a card name base), "norepinephrine", "isotonic",
"mineralocorticoid receptor", "hydroxyzine", "arthrocentesis" — and answer-only "=adrenal medulla" still took
autonomic questions, because "=" limits the zone, not the topic.

**You picked.** After a miss, `atlasLinksHtml(q, picked)` also matches the option the person
chose (`atlasPickedFor`): only its leading phrase — the text before the first comma, colon,
dash, "which", "because" and similar — so the reasoning in a long distractor does not pull
in passing mentions. If that option's best card is one already linked for the right answer,
nothing is shown (the option is a wrong statement about the same thing). Otherwise the card
appears under the links with **Compare with …**, which opens
`metabolic-atlas.html#cmp/<picked card>/<correct card>`: the atlas opens on the correct
card's home map with both cards side by side (`readHash` → `openCompare`). About one wrong
option in five gets a card.

**Every answer choice.** On single-answer questions the "You picked" line is replaced by a
table (`atlasChoicesHtml`) giving the card for every option: the right answer shows its top
linked card; each other option its own best card from its leading phrase
(`atlasOptionCard`, the same matching), or "same card as the answer" when that card is
already linked for the right answer; the row you picked carries the Compare link.
Select-all and grid questions keep the single "You picked" line.

### Practice buttons on atlas cards

Links also run the other way. The build writes `resources/atlas-practice.js`: for every
card, how many questions in each block link to it, counted by a Python copy of
`atlasLinksFor()` (the same zones, the same top-3 rule). Each card's drawer shows a
**Practice** section with one button per block ("Rheum · 30"); a button opens
`<block>/index.html#atlas/<card id>`, where `app.js` finds those questions with
`atlasLinksFor()` itself and runs them as a review session. The counts only refresh when
the build runs, so **re-run `python3 tools/build-atlas.py` after syncing new questions**
and ship `resources/atlas-practice.js` with them — a stale count is harmless (the session
always uses the live questions) but reads wrong. Blocks are discovered from the hub's
block links; give a new block a short label in `SHORT` in the build. The standalone
`tools/atlas-src.html` has no practice file, so it shows no Practice section.

The build also writes `resources/atlas-qlinks.js` (`window.ATLAS_QLINKS`): for every card,
the ids of the questions linked to it, per block. The atlas reads it with each block's
`<folder>_attempts_v1` on this device (`qbRecord` in `tools/atlas-src.html`) to show
**Your record** in the card's Practice section — "X of N right on your latest try" — a
per-block "a/b right" on each button, and **Redo n missed** linking to
`<block>/index.html#atlas/<card id>/missed`. The ids go stale the same way the counts do,
so ship `atlas-qlinks.js` with every rebuild. It is in `CORE` in `sw.js` and in the hub's
atlas file lists (Save all, the atlas tile's Save button and its offline check).

If `atlas_norm()`/`atlasNorm()` or the linking rule changes, change the build's
`links_for()` too; the check is to count per card in every block in the browser and
compare with `atlas-practice.js` — they matched exactly (0 of 8 blocks off) when this
was added.

Deep links work anywhere: `metabolic-atlas.html#abx` opens a map,
`#abx/vancomycin` a card on that map, `#vancomycin` a card on its first home, and
`#cmp/<a>/<b>` two cards side by side.

### Layout

Layout is still checked in the browser. Serve the repo (`python3 -m http.server`), open the
atlas, and load the auditor from the console:

    (0,eval)(await (await fetch('/tools/atlas-audit.js')).text()); __auditAll()

It reports overlapping boxes, text overflowing its node, arrowheads buried under chips,
labels sitting nearer another edge than their own, pin fills and off-canvas items, for every
map in both themes. The trap: **`document.querySelector('svg')` grabs a toolbar icon, not
the map.** The map is `#svg`. An audit rooted on the wrong element finds zero nodes and
reports "clean" for every map, which it silently did for several sessions — the auditor now
refuses a zero-node result.

## The home page (index.html)

Since 2026-10-08 the hub's home page leads with the atlas (design "E" from the home-page
concepts canvas). Top to bottom:

- **Header** — Lesion Atlas, Blocks, Live Session, Sync (shows your PIN once you have one,
  via `getSavedPin()` from `sync.js`) and Offline; the last two jump to their sections at the
  foot of the page. `shared/theme.js` still adds the ◐ toggle to `.topbar-inner`.
- **Hero** — "What are you studying?" with one search box over the atlas and the question
  bank: maps, graphs and every block's SDL titles at once (from `atlas-home.js`), and atlas
  cards by name and link terms (`atlas-terms.js`, loaded the first time someone searches;
  text is normalized the same way as `atlas_norm` in the build). An SDL result opens
  `<block>/index.html#practice/<n>`. A block word narrows the SDLs to that block: "nephro
  SDL 23" or "nephro 23" gives that one SDL (and the block's own link), "pulm asthma" gives
  the Pulm SDLs about asthma plus the atlas's asthma cards; "SDL 23" alone lists SDL 23 in
  every block. The block words are `ALIAS` in the search script (nephro, nephrology, renal,
  urology, psych, neuro, endo, eent, ent, pulm, pulmonary, ortho, rheum, omm and so on) —
  add a block there when a new one is scaffolded.
  Abbreviations work too: First Aid's list from the atlas (`ABBR`, exported to `atlas-home.js`
  as `abbr` without everyday words like "as", "at", "top" — `ABBR_SKIP` in the build) spells
  a query out ("ms" → mitral stenosis, multiple sclerosis), a letter abbreviation with a
  number reads as a type ("nf1" → neurofibromatosis type 1, "men2a"), and abbreviations
  written into a title ("Interview & MSE", "(GSD II)") or a short card id (ms, nf1, vhl)
  match directly. System shortcuts sit under the box (hidden on phones).
  Beside it, **Pick up where you left off**: the map last open in the atlas on this device
  (`mla-view`), or the newest map, with a sketch of its first two lanes and their first four
  steps, **Open map** and **Quiz this map** (`#<map>/quiz`).
- **Today in the atlas** — Daily mix (`#quiz/mix`), or the number of cards due for review
  (`#quiz/due`) for people who turned card review on; **Graph of the day** (one graph a day,
  in turn, `#graph/<map>/<plot>`, plus Graph mix, `#quiz/graphs`); and **New in the atlas**,
  the latest batch.
- **Browse by system** — every topic with its map count, most maps first, each opening the
  topic's first map. The OMM tile also links the Sacral OMM Explorer.
- **Announcements** (right rail) — from `announcements.js`, which is now a list: newest entry
  at the top, `{ date, text }` plus optional `tag` and `pinned: true`. The newest three show
  (pinned first); the rest fold under "Show older". Still edited by hand only.
- Continue questions and Exam countdown (right rail), then **Practice by block**, then
  Sync across devices and Use offline.

`resources/atlas-home.js` is built by `tools/build-atlas.py` with the other atlas data:
atlas stats (maps, cards, graphs, linked questions), the topics, each map's title, topic,
card count and lane sketch, the newest batch (the **last line** of `NEW_MAPS` — so start each
batch's dates on a new line, as insert.py does), every graph, and each block's SDL titles.
The build still finds the blocks from the `href="<block>/index.html"` tiles in `index.html`,
so keep one tile per block.

## The block pages in design E (2026-10-08)

Every block page wears the hub's header and IBM Plex type. Nothing in a block's own
`index.html` changed: `shared/app.js` (hubHeader) swaps the old "← All Blocks" bar for the
hub's brand and links when the page loads, and `shared/style.css` does the rest, so a block
scaffolded from the old template looks the same. `#homeBtn` stays in the bar for render()
but is hidden; breadcrumbs replace it. render() tags `main` with `data-view` (home,
exam-sdls, practice-q for a running SDL practice, otherwise the route name); those three are
wide (1248px) with a side column, every other screen stays a readable 880px.

- **Block home (H)** — a band with the block's name (QUIZ_CONFIG.title minus "Block
  Question Bank"), its counts and a search over its SDLs (a number or words; the last row
  hands the query to the hub's search, `index.html?q=…`), beside the exam or SDL run to
  resume, or your progress. Then the exams (each with % seen, % right and the countdown you
  set on the hub), the simulations, your weakest SDLs, "This block in the Lesion Atlas"
  (maps with a bar for their question count, Open map and Practice) and the graphs as
  tiles. The side column has the study tools, the block's latest announcement (the newest
  entry in `announcements.js` tagged with the block or naming it) and the settings as
  switches. Every id the old screen bound (exam cards, resume cards, Discard, the four
  study tools, the three settings) is unchanged.
- **Exam page (I)** — a head strip with the breadcrumb, the countdown and Full exam
  simulation; the SDLs as numbered rows (the "SDL 13 —" lead moves into the badge;
  Resume when a run of that SDL is saved); beside them "Exam N in the atlas", the maps this
  exam's questions link to most and its top graph, counted from each question's linked
  cards (atlasLinksFor).
- **Practice question (J, and L on a phone)** — a bar with the breadcrumb, question count
  and score; the question; and an "On the Lesion Atlas" column that, once you answer, shows
  the best linked card itself — subtitle, the opening of its mechanism, a buzzword, its
  sources and First Aid pages, Open on the map, Practice this card, its home map and how
  many of the block's questions link to it — above the usual atlas links (other cards, See
  it on a graph, every answer choice on the atlas after a miss). Before an answer it only
  says what will appear, so it never gives the answer away. Under 900px the column stacks
  below the question and Previous / Next stick to the bottom of the screen. The card text
  comes from `resources/atlas-cards.js` (built by `tools/build-atlas.py`: every card a
  question links to, mechanism cut at about two sentences), loaded after the first answer.
- Answer letters are badges now (`<span class="letter">A</span>`, no full stop), and every
  new screen starts scrolled to the top.

The atlas (K) wears the same header (TOPBAR and OCOM_CSS in `tools/build-atlas.py`); its own
header names the open map and its system (renderNav in `tools/atlas-src.html`) above the
system tabs, and the open map's tab is teal.

## Shared code

`shared/app.js` and `shared/style.css` are used by every block. A change there hits all of
them at once, so test more than one block. Each block folder holds only its `index.html`
(which sets `window.QUIZ_CONFIG`) and its own `data.js`.

### Dark mode

`shared/theme.js` and `shared/theme.css` give every page a ◐ light/dark toggle in its top
bar. The choice is saved under the Lesion Atlas's key (`mla-theme`), so one switch covers
the hub, every block, Live Session, the OMM explorer and the atlas; light is the default.
Every page needs both in its `<head>`, after its own stylesheet — a new block's
`index.html` included:

    <link rel="stylesheet" href="../shared/theme.css">
    <script src="../shared/theme.js"></script>

Colours in page CSS must come from the variables (`--text`, `--card-bg`, `--input-bg`,
`--navy`, `--navy-fill` for filled buttons, and so on — the full list is at the top of
`theme.css`), never hard-coded hex, or they will not change in dark mode. White text on the
top bar and on filled buttons is the exception. Dark applies on screen only, so printing
stays light.

### Final exam presets

A block can add one-click Final Exam presets that follow a real exam's announced
distribution. They go in that block's `QUIZ_CONFIG.finalPresets` in its `index.html`,
not in `app.js`, so other blocks are unaffected:

    finalPresets: [{
      id: 'williams',                       // score-history key: final-preset-williams
      name: "Dr. Williams' Distribution",
      source: 'where the numbers came from', // shown as the card's tooltip
      perSdl: { 1: [2, 3], 2: [2, 3], 3: [1, 2], 4: [5, 6] }
    }]

`perSdl` maps an exam number to the [min, max] questions drawn from **each** SDL in that
exam; every run picks a count in the range per SDL, and exams left out contribute nothing.
The card appears under Final Exam Simulation on the block's home page (one click, timed at
1.5 min per question) and at the top of the Final Exam page (using that page's timer
setting). Runs are scored and trended separately from the custom final. Psych's preset
comes from the course email of 2026-09-24; its Exams 1-4 are
weekly exams, so week N is Exam N.

### Objective splits

A block can also add an exam that covers every objective of one exam once. It goes in
that block's `QUIZ_CONFIG.splitPresets`:

    splitPresets: [{
      id: 'moorjani',        // route #split/moorjani, score-history key: split-moorjani
      name: 'Moorjani Split',
      exam: 1,               // which exam's SDLs to cover
      perObjective: 1,       // random questions drawn from each objective (default 1)
      extra: 3               // more random questions from the rest of that exam (default 0)
    }]

Each run takes the objective questions in SDL and objective order, then puts the extras
last. The card appears on the block's home page and on that exam's SDL list, where it opens
a page with the timer setting and a per-SDL count of what a run draws. It also sits under
One-Click Presets on that exam's simulation setup page (Full Exam Simulation), where one
click starts it with that page's timer setting. Bloom Batch is left
out as everywhere else, but High-Yield Only Mode is ignored: the split's size is set by
the objective count, and some objectives have no high-yield questions. Nephro's Moorjani
Split covers Exam 1 (SDLs 1-12, 47 objectives), so a run is 47 + 3 = 50 questions.

### Offline mode

`sw.js`, at the site root, is a service worker that `shared/theme.js` registers on every
page that loads it; the atlas registers it itself, since it doesn't load `theme.js`. It works
network first, so online visitors always get the newest files. Every same-origin file a
visitor opens is saved as it loads, so the hub, the atlas and any block they have opened
once keep working without signal. A page never opened before shows a short "you're offline"
notice. Requests to other sites (the Firestore sync, CDNs) pass straight through.

Nothing extra is needed when you publish. If a shared file is renamed, update the `CORE`
list at the top of `sw.js`, which pre-saves the hub shell (the hub page, `shared/`, `sync.js`,
`announcements.js`, and the hub's own `atlas-home.js` / `qbank-counts.js`) on first visit.
The Lesion Atlas is not in that list — it is saved when a student opens it.
To throw away everyone's saved copies, change `CACHE` (`qhub-v2` → `qhub-v3`).

The hub's **Use Offline → Save all** button fetches every block's `index.html`, `q/manifest.js`
and the question parts it names (from the hub's block links; see *Split question files* below), the atlas files and `shared/`, and puts them straight into the
service worker's cache with the Cache API — so it works even on a first visit, before the
worker controls the tab. The cache name is written in the hub's script too, and in
`saveBlockOffline` in `shared/app.js`: **if `CACHE` in `sw.js` changes, change it in
`index.html` and `shared/app.js` as well**, or the saved copies land in a cache the
worker no longer reads (and its activate step deletes). The time of the last full save is
kept per device under `qhub-offline-at`. Pages needing a CDN (the sacral explorer's three.js)
are left out — they cannot work offline anyway.

**Block tiles** on the hub show, per device, your progress (questions answered and % right on
your latest try, read from each block's `<folder>_attempts_v1` — so a block's `storageKey`
must equal its folder name) and its offline status: *Saved offline* when its `index.html`,
`q/manifest.js` and the parts that saved manifest names are in the cache (the atlas tile checks the three atlas files), *Not saved
offline* otherwise, and *Newer version online* when a saved file's size differs from the copy
online (parts are named by their content, so only the page and the manifest are compared).
Online size comes from a `HEAD` request — the size half of GitHub Pages'
`"mtime-size"` ETag, or `Content-Length` — because the mtime half (and `Last-Modified`)
changes for every file on every deploy. An edit that keeps a file's byte size identical is
not flagged. The same script fills the summary line under Save all, and reruns after a
save. It has its own copy of `CACHE` too.

Each tile also gets a **Save offline** button (`saveBtn` in the hub's script) when the block
is not saved or a newer version is online, and the device is online. It caches that block's
`index.html` and `q/manifest.js` with the parts the fresh manifest names (or the atlas files) plus `SHARED` — the hub, `shared/` and the
two atlas link files every block page loads — then re-runs the status check, so the chip
turns to *Saved offline* without saving every block.

**Split question files (m66).** Block pages no longer load `data.js` (up to 4 MB). `data.js`
stays the one file every tool edits; `tools/build-split.py` (also run at the end of
`tools/build-atlas.py`) derives `<block>/q/` from it: `q/manifest.js` (`window.QUIZ_MANIFEST`:
exams, SDL titles, and per question only id, batch, objective, isHighYield — 3–7 KB gzipped)
and `q/e<exam><a,b,…>.<hash>.js`, the full questions of a few SDLs each (one exam per file, cut
into SDL-aligned parts of about 450 KB at most). **Run `python3 -I tools/build-split.py` after
any `data.js` change** — `tools/test-site.py` fails while any block's `q/` is stale (and when a
block page does not load `q/manifest.js`). In `shared/app.js` ("Question data"): the home screen
and SDL lists draw from the manifest at once; a screen that shows questions waits for the
parts holding them (`routeParts` / `needParts`, "Loading questions…"); after the first screen
the other parts load one at a time (the exam on screen first), so cross-SDL features (review,
analytics, exams) usually find everything in memory; when all are in, the page, its manifest
and parts are put in the service worker's cache (`saveBlockOffline`), so a block works offline
after one visit, and `theme.js` registers the worker only then (`QBANK_SW_AFTER`), so a first
visit's precache does not compete with the questions. `sw.js` serves a saved part as is (its
name carries its hash). A page that loads `data.js` itself (`live.html`, a newly scaffolded
block page) still works: `app.js` uses `window.QUIZ_DATA` when present and falls back to
loading `data.js` when `q/manifest.js` is missing. The new-block scaffold should load
`q/manifest.js` instead of `data.js`, then run `build-split.py`.

**Question search (m66).** The hub does not search by loading `data.js`. `tools/build-search.py`
(also run at the end of `tools/build-atlas.py`) writes `resources/qsearch.js` and `resources/qs/`.
The manifest is small: blocks, SDL titles, the stop-word list, and the shard names. `resources/qs/`
is one posting shard per first letter of a word (`w-a.js`, …, `w-plus.js` for "+") plus snippet
parts of 400 questions (`p0.js`, …) carrying each question's id and the stem opening the result
shows. A query loads the manifest and only the letter shards it needs, then the snippet parts for
the rows on screen — not when the hub or a block page loads, and not when a search box is merely
focused. The other shards are fetched in the background after that, and Save all caches the manifest
plus every shard it names (they are not in `sw.js` `CORE`). `tools/test-site.py` fails while the
manifest's `data.js` hashes or question ids disagree, and checks that a fixed set of queries
returns the same hits from the shard position lists as from the snippet text. Run
`python3 -I tools/build-search.py` after any `data.js` change that does not already go through
`build-atlas.py`.

**Exam readiness.** Under the progress chip, each tile shows one chip per exam you have
started: "Exam N · X% seen · Y% right" — questions answered (latest try per question, read
from the same attempt log; every attempt record carries `examNumber`) over that exam's
regular questions, and the share right. Totals come from `resources/qbank-counts.js`
(`window.QBANK_COUNTS`), written by `tools/build-atlas.py` from every block's `data.js`:
per block, the trial batches (3 always; 4 where the block's `index.html` defines `batch4`,
as `isTrialQ` does) and each exam's count of non-trial questions — they match the block's
exam cards. Re-run the build after syncing questions, as for `atlas-practice.js`. The file is
in `CORE` in `sw.js` and in the hub's Save all list.

**Exam countdown.** A collapsible card under Continue (`#countdownCard`) has one date field per
exam, built from `QBANK_COUNTS`; dates are kept on this device in `qhub-examdates`
(`{"<folder>:<exam>": "YYYY-MM-DD"}`). Each tile then shows "Exam N in D days · U new left ·
P/day" (amber `.bm.cd` chip, placed before the offline chips): U is the exam's regular
questions not yet answered on this device, P = ⌈U ÷ D⌉. Past dates show nothing; the card's
summary names the nearest upcoming exam.

**Continue where you left off.** Every block page records where you are (`rememberPlace`
at the end of `render()` in `shared/app.js`) under `qhub-last` in localStorage: the block
folder, its title, the hash and a readable label (the SDL title, "Exam N", review modes, or
"Atlas practice: <card or map>"). The hub's Continue card (`showContinue`) shows it with
how long ago it was, adds "question i of n" from `<folder>_practicesession_v1` when the saved
session matches, and links back to `<folder>/index.html<hash>`. It checks the folder against
the hub's tiles and the hash against a pattern before using either, and stays hidden when
nothing is saved.

### Why did you miss it? · Report a problem (drafts, 2026-10-10)

After a wrong answer in Practice, Review, Flagged and atlas practice, a chip row asks **why
you missed it** — didn't know it, misread the question, second-guessed yourself
(`missWhyHtml` / `bindMissWhy` / `tagMiss`). The tag is stored as `why` on that attempt in
`<block>_attempts_v1`, so it syncs; `mergeAttempts` in `sync.js` keeps a tag from either
side. Analytics shows **Why You Miss** (`whyMissHtml`): counts and share per reason, a tip for
the most common one, and a Drill link per reason (`#whymiss/<reason>`,
`renderWhyMissQueue` — questions whose latest try was a miss with that tag).

Every question view (Practice, Review, Flagged, the exam) has **⚑ Report a problem**
(`reportBtnHtml` / `bindReportBtn`): what's wrong (answer key, explanation, wording, other)
and an optional note. Each report is its own document, `syncs/QREPORT-<block>-<ms>-<random>`,
in the same Firestore project as the PIN sync (`REPORT_DB` in `shared/app.js`) — block,
question id, reason, note, exam, SDL, the letter picked and the first 160 characters of the
stem; no PIN. Reports that fail to send wait in `qbank_reports_v1` and are retried
(`flushReports`) a few seconds after a block page opens. The owner lists them with
`python3 -I tools/reports.py` (`--block nephro`, `--json`, `--delete <id>` once handled).
Each report that reaches the cloud also sends a short push to the owner's phone via ntfy.sh (topic in `REPORT_NTFY`, shared/app.js): "New report on <block>: <reason>" plus the student's note (≤300 chars) — the stem stays in Firestore.

## Cross-device sync

`sync.js` (on the hub page) syncs every block's flags, scores, answers and settings through
Cloud Firestore, keyed by a 6-character PIN; there are no accounts. Push and Pull both merge
the device and the cloud first, so neither loses progress.

**One document per block**: `syncs/{PIN}_{block}`, e.g. `syncs/MGVMZA_nephro`. Firestore
rejects any document over 1 MiB. Until October 2026 everything lived in one document per
PIN, `syncs/{PIN}`, and since each answer carried its full objective text, a PIN filled up
after roughly 2,800 answers across all blocks and every Push failed with "exceeds the
maximum allowed size". Now:

- the cloud copy of each answer leaves out `sdlTitle` and `objectiveLabel`. Analytics in
  `shared/app.js` looks them up from `data.js` (`sdlTitleFor`, `objectiveLabelFor`), so
  answers pulled from another device still show their text. A block at the 5,000-answer
  cap is about 0.75 MB.
- if a block's document would still pass the limit, its oldest answers are left out of
  the cloud copy (never off the device that logged them) rather than the push failing.
- the old `syncs/{PIN}` document is still read and merged on every sync. Once a push has
  written every block, it is emptied to a `_migratedAt` marker. A device still running an
  older cached `sync.js` can write it again; the next push folds that back in.

A new block needs its storage key in `BLOCK_KEYS` in `sync.js`, or its progress won't sync. `firestore.rules` does not list blocks: `syncs/{PIN}_{block}` and question reports accept any block name matching `^[a-z][a-z0-9]*(_[a-z0-9]+)*$` (1–30 characters). After that ruleset is published once, a new block does not require editing or republishing the rules. The old combined document `syncs/{PIN}` keeps a frozen key list (legacy data only); new blocks are written to their own documents and are not added there. Live-session blocks stay on the separate `liveBlock` list.

**Lesion Atlas progress** (`mla-progress`: reviewed marks, quiz record, the spaced-review
schedule and question-bank misses) syncs in its own document, `syncs/{PIN}_atlas`, through
`mergeAtlas` in `sync.js`. Counts take the larger side; the schedule takes, card by card,
the side whose `at` timestamp (when that card's schedule last changed) is newer. Both the
atlas (`schedule()` in `tools/atlas-src.html`) and `atlasNoteAnswer` in `shared/app.js`
write `at` — keep them in step with `mergeAtlas`.

**"I know this"** marks and **starred cards** live in the same blob as `known` and `star`: the time a card was marked, or
minus the time it was unmarked, so `mergeAtlas` keeps whichever device acted last (larger
absolute value). A known card sits out every atlas quiz and the due list — `isWeak()` in the
atlas and the hub's due pill both skip it. Hiding known cards from the lists
(`mla-hideknown`) is per device and not synced.

Card review is **opt-in** (`mla-review` = `"on"`, per device, not synced). While it is off,
answers are still counted but nothing is scheduled, and no "due" message appears anywhere —
not the map rings, the Due cards round, the rail lists or the hub pill.

### m47 — the cloud-drafted maps, fact-checked (2026-10-12)
The drafts branch's map modules are fact-checked on the Mac against the corpus in batches of ~20 (worktree
~/Developer/qbank-drafts on local branch m47-qc), then inserted by atlas-review/batches/m47/assemble.py: it starts from
base-drafts.html (main + the drafts site features), applies small patches (the Coombs card's "DAT" alias no longer links
dopamine-transporter questions; the chronic respiratory compensation line; captions that collided when two switches were
on — found by a new two-switch sweep over every moving map), and inserts every module listed in PASSED.txt with the
drafts branch's dynlib (which leaves the page's kit alone — the kit now lives only in tools/atlas-src.html). Each new batch
appends to PASSED.txt and reruns the same script.

## m48 — editorial pass over the moving maps (2026-10-12)
Every moving map was audited programmatically (kinds, groups, switches, notes, readouts, titles, card ids) and swept in the
browser (162 maps / 4,495 states). Kit: `kinds[k][2]` is a colour label and the panel shows a **Key** row (one dot + name per
colour; 397 labels across 106 maps); a long `one`/`steps` switch may carry `sections` and renders under sub-headings (14 switches).
Site: a kinds filter ahead of each system's map tabs (Reference · In motion · Simulators · Work-ups, `TIER`), "See also" chips
in the rail between maps on one topic (`REL`, 8 clusters), New badge window 14 days, titles on one rule ("… in Motion",
"… Simulator", "… Work-Up"; 18 renamed, ids unchanged). Drawing: 97 canvases trimmed to their content (switch column pulled
left, card rows lifted; measured per state in the browser), 73 organ outlines replaced bare circles/ellipses/rects in 37 maps
(organs.py), three maps got title + caption lines, 16 info panels moved below taller switch panels. All of it is applied by
batches/m47/assemble.py (kindlabels.json, tiers.json, resize.json, organs.py) on top of the drafts modules.

## m48d — topic groups, merged pairs, block filter (2026-10-13)
The map-tab row now has three filters beside the kind chips: a **topic** menu per system (groups.json: 3–8 groups for 17 systems,
approved by the owner; Pathology and Biostats stay ungrouped), a **block** menu (maps with ≥1 linked question in that block,
from ATLAS_PRACTICE.maps), and the kind chips. **77 reference/moving pairs share one tab** with a ⇄ switch (Static ⇄ In motion),
359 → 282 tabs. The open map is always shown: arriving at a map the filters would hide clears the filter that hides it; picking a
filter that hides the open map opens the first map that passes. All of it is the m47 assemble patch "# 11" + groups.json.

## m48e — organ-pass fix and a site-wide figure scan (2026-10-13)
The organ pass (batches/m47/organs.py) now gives each circle/ellipse/rect to its NEAREST organ label (it used to take the biggest
shape near a label, which turned Hypertension's kidney into an adrenal and its adrenal into a heart). A shape is left as drawn
when it is about as close to two organs' labels (Sex Differentiation's gonad under both "testis" and "ovary"), when a closer label
names something else (mumps parotids under "brain"), when several shapes would become one unpaired organ (two thyroid lobes →
two thyroids), when it is a mark shown together with a larger outline of the same organ (emboli, crystals, corpus luteum), when
it is a banner (aspect > 2.5) or a panel (rect > 450 px), and on maps that draw their own anatomy (zoosim). Labels whose second
word is hormone/cartilage/valve… are not the organ. Scan (all 162 moving maps): no organ outline sits nearest another organ's
label, no unpaired organ is drawn twice; a rendered check of every state's added shapes found one real stray — fibromyalgia's
tender points with no body (painsim now draws a back view with the four quadrants).
m48f (2026-10-14): organ sizing. organs.fix grows any outline smaller than ~10 % of its drawing's short side (≤ 1.6×), around
its centre, together with every state copy at that centre, and moves the organ's label out by the same amount — stepping the
factor down until the grown box reaches no other shape and no label that is not its own. `FORCE` entries may give an outline its
own box (the hand-placed lungs/brains sized to their space) or `None` (a shape that is not an organ: abtime's medulla near the
lungs heading, embsim's omphalocele sac). A browser check (organ outline vs text, organ vs organ, every state) backs it.

m49: Nephron gets a coronal-section kidney (capsule, cortex, 8 pyramids + renal columns, minor/major calyces → pelvis → ureter,
renal artery/vein, one wedge with leaders to the map's cortex/medulla bands). Static maps may now carry `bgart` (SVG drawn on the
background layer). Built by atlas-review/batches/m47/assemble.py patch "# 12" from kidney_art.py; Nephron canvas 2500 → 3000.

m50: drawings on 12 static maps (atlas-review/batches/m50/art, one module per drawing; place.py puts each under the content on
maps shorter than 1800, or in a new right-hand column on taller ones, and grows the canvas): heart (cardproc), eye (anteye),
lateral brain (cortex), circle of Willis (brainvessels), cord cross-section (spine), ear (hearing), normal vs RA joint (raarth),
skin layers (skinbasics), meninges (meninges), alveolus + capillary (gasx), liver lobule (liver), GI tract (gitract).
Applied by m47 assemble.py patch "# 13" (static-map `bgart`, same slot as the m49 kidney).
m50 card audit: all 2,171 cards re-checked against FA 2025 + corpus (atlas_audit_1–3.md); unsupported claims resolved with
PubMed/guideline evidence (card_fixes_1–3.md): 131 patches applied to batches/m47/base-drafts.html by m50/apply_card_patches.py
(new refs go BEFORE fa:"…" — the build's card-head regex needs n, alias, k first, or the card drops out of question linking).

Missed-question review + local backup (2026-10-17): each SDL row on an exam's SDL list shows "Review N missed" (latest
try wrong) → #sdlwrong/<sdl>: read-only list with your answer, the key, explanation, board prep, atlas links, plus "Redo
these" (#sdlmissed). Attempts on misses now carry pick (letter) + pickT (choice text, 90 chars) — pickOf() in app.js.
Every page asks navigator.storage.persist(). Hub Sync panel has a backup card (sync.js): "Download my progress" (all
<block>_*_v1 keys, mla-progress, mla-*/qhub-* prefs, format ocom-qhub-backup-v1) and "Restore from a file" (merges via
mergeBlobs(local, file, blocks); prefs only filled when missing). Research is in backups though not in BLOCK_KEYS sync.

m51 (2026-10-18): new moving map tftsim "Thyroid Function Tests in Motion" (qbank-drafts/drafts/maps/c_tftsim.py, added to
m47 PASSED.txt; NEW date and its own WHATSNEW line set in assemble; Endocrine group "Thyroid & parathyroid"); rtasim upgraded
to 23 causes with urine pH / urine anion gap readouts (a_rtasim.py, appended only — index patches intact). Kit: a "one" switch
may carry quiz:[keys] so Name it asks only those (assemble patch #14; rtasim → d1, p2, h4, dia). Uptake/T4 arrows sourced:
Jonklaas 2014 ATA (PMID 25266247), De Leo 2016 Lancet Table 1 (PMID 27038492) as refs on thyroiddrugs/pitnet; Guyton ch 77.

m52 (2026-10-18): two new moving maps — anemsim "Anemia Work-up in Motion" (e_anemsim.py, heme after ironflow, new card
acutebloodloss) and cnrefsim "Cranial Nerve Reflexes in Motion" (b_cnrefsim.py, neuro after stemsim, new card cnreflexes);
both in m47 PASSED.txt + groups.json, dated 2026-10-18 via NEW18 in assemble. Kit (assemble #15): abtime's blood-gas dialog
→ "Plug in an ABG" (optional Na/Cl → anion gap + Δ/Δ per Costanzo ch 7, match = within 2 mEq/L, with a note that the cutoff
differs by source; acute and chronic expected HCO₃⁻; normal limits from FA p. 610). Kit (#16): mix length 5/10/20 (mla-mixlen),
missed list at the end ("Results ›", tap → map with the answer on), 3-second Undo after a Name-it tap. Map-text audit (batches/
m52/map_audit.md): 161 moving + 189 static maps read; 6 fixes (szsim carbamazepine GTC, pthsim PTHrP calcitriol cut, cardiac
hand grip + QRS ≤100 ms, nitrogen urea-cycle compartments, nephron RTA4 urine pH variable).
m52b (2026-10-18): G6PD fix (assemble #17: atlas no longer opens g6pd on a link-less load). New-map seen logic (#18): opening
either side of a ⇄ pair marks both seen (markSeen), and the tab's New pill checks the whole slot — the system tab's dot had
counted an unopened moving partner with no pill anywhere. Hub "New in the atlas" tile: the 2026-10-18 maps get their own last
NEW_MAPS line (assemble, NEW18), and build-atlas exports latestNews (that date's WHATSNEW lines) which index.html shows on the
tile. pthsim upgraded to 22 causes in sections + urine cAMP and ALP readouts; PTHrP calcitriol ↓ per Stewart 1980 NEJM
(PMID 6253785) / Schilling 1993 (PMID 8445039) on hcmalig — Costanzo Table 9.17 prints ↑ (conflict noted in e_pthsim.py).
akisim GN: FENa ↓ (Steiner 1984 PMID 6486145, Ozdemir 1992 PMID 1482636 on intrarenal). Name-it answers are held until the
3-s Undo window closes (NIT_PEND / nitCommit; commits on timeout, next question, view change, pagehide/hidden) so an undone
answer never reaches localStorage or a sync push. Phone/dark pass: anemsim inclusions use --dyn-lost, captions moved; ABG
dialog grey text → --ink-2.
m52c (2026-10-18): owner chose Costanzo Table 9.17 for PTHrP malignancy → calcitriol ↑ on pthsim (readout, 1α-hydroxylase site, note, panel); Stewart/Schilling refs removed from hcmalig (kept only as a comment in e_pthsim.py).

Exam-wide missed review (2026-10-18): an exam's SDL list header shows "Review all N missed in this exam" (N > 0; same rule as
the SDL rows — latest try wrong, every question in sdl.questions incl. trial/ex3t/grid) → #examwrong/<examNumber>
(renderExamWrong): misses grouped under SDL headings in exam order, numbered straight through, SDL jump chips, each heading links
#sdlwrong/<sdl>; cards come from missedItemHtml() (shared with renderSdlWrong); atlas blocks fill after first paint
(fillAtlasLater, ~10 ms/question, keeps the view still; overflow-anchor off on that view). "Redo these N" → #exammissed/<exam>
(renderExamMissed → startMissedRun, the generalized #sdlmissed run); session.back sends that run's back link and Finish to
#examwrong. Helpers: examMissedGroups(exam, last), onlyMissed(qs, last?). No storage changes.

Spaced review of missed questions (m54, 2026-10-19): a missed question comes back after 1 day, then 3 days, until it is answered
right twice in a row in review; any wrong answer (any mode) restarts it at 1 day. No new storage — the schedule is rebuilt per
question from `<block>_attempts_v1` (attempts sorted by `ts`, since PIN-sync merges interleave devices), so sync.js is unchanged.
Rule (`spacedSchedule` in shared/app.js; SR_STEPS_DAYS = [1, 3, 7], SR_RETIRE_AFTER = 2): miss → step 0, due = that local
calendar day + 1; a right answer on/after the due day → step + 1 counted from that answer (due + 3 days), and at 2 steps the
question is retired; right answers before the due day (an immediate redo, a same-day repeat) are ignored. The 7-day step is
reached only if SR_RETIRE_AFTER is raised to 3. Surfaces: block home → "Spaced review · N missed questions due today" card at
the top of the hero's side column (#spacedDueHero; a "nothing due today · K come back <day>" line above Your progress when only
later ones exist, #spacedDueHome); exam SDL list header → "Review N due today" pill (examSpacedDueHtml); runs: #spaced (back/
Finish → block home), #spaced/exam/<n> (→ that exam's SDL list), #spaced/hub (→ the hub, via #spaced-hub → leaveToHub) —
renderSpacedRun → startMissedRun (mode 'review', shuffled), ids missing from data.js skipped. Hub: "Questions due" card at the
top of the main column (#dueCard, hidden at 0), one row per block linking to `<block>/index.html#spaced/hub`; it counts from the
attempt logs only (srHubDue in index.html repeats the rule — keep it in step with spacedSchedule), so a question deleted from a
block can be counted on the hub until its block page skips it.

"See it move →" after a miss (m54, 2026-10-19): a missed question offers its moving map already switched to the state the
question is about (a missed type 4 RTA question → `metabolic-atlas.html#rtasim/~rt:h4`, RTA Simulator with Type 4 on). The atlas
needed no change: readHash already applies a trailing `~<switch>:<option>` segment (dynApplyStr) before the drawing loads.
Mapping (tools/build-atlas.py, "question states", after the practice index) → resources/atlas-qstates.js: per block index,
question id → [map, switch id, option key], only confident matches (714 of 8,590 questions on 2026-10-19; the build prints the count). It
reuses links_for() (the question's top-3 linked cards) and each moving map's switch options [key, label, card]; tiers, strongest
first: 0-2 an option pinned to the question's linked card of that rank, its label named in the answer or as the subject of the
explanation lead; 3 the answer's headline names an option whose card wasn't linked, on a map whose title the question uses;
4 the stem's question names an option followed by the map's title ("type 4 RTA" — First Aid abbreviations are spelled out).
Guards, each from a spot-check miss: drugs need map context (a drug switch shows one effect), contrasts ("unlike X", "no X",
"rather than X") don't name X, a bare "Type II"/"Zone 1" only counts followed by the map's title, a numbered class the label
lacks vetoes it, options sharing a name ("Median — supracondylar"/"— carpal tunnel") need their qualifier, ↑/↓ labels need the
same direction, symptom work-ups need their symptom asked, "combined/concomitant" answers take only a mixed option, and two
options on one map that nothing separates → no state. Spot-check 30 random matches after any rule change (stem → map/option).
Question bank (shared/app.js, self-contained "See it move →" block after atlasLinksHtml): on a wrong answer atlasLinksHtml puts a
.amc-slot first in the atlas block — practice/exam review, the rail, and the #sdlwrong/#examwrong cards (fillAtlasLater) all go
through it. seeMoveLoad() lazy-loads atlas-qstates.js on the first miss and seeMoveFillSlots() fills slots drawn before it
arrived. No state → the moving map of the best card as it opens, with no switch guessed (the old CTA's first-switch-for-the-card
guess opened RTA Type 2 for every RTA question). Styles: `.amc-slot` block at the end of shared/style.css. sw.js caches the file
on first fetch (it is not in CORE; the atlas payload is saved when it is opened). It stays in the hub's "Save all" list (index.html).

m54/m55 (2026-10-19): 8 new moving maps (b_reflexsim, f_psychclock ⇄ psychdx, c_hpgsim, g_pulmflow, b_strokesim, r_gfrsim,
m_vascsim ⇄ vasc, j_kneesim; drafts modules, m47 PASSED + groups.json, dated 2026-10-19 via NEW19 in assemble) from the
coverage sweep (batches/m54/coverage.md); new cards spinalshock, wshedinf, kneebursa. Second fact-check of ~160 older moving
maps (batches/m54/check_A–D.md): 25 fixes applied (patches_A–D.json), mostly "normal or X → –"; mensflow PCOS FSH curve/flows
set to normal. cbsim pins cerebellar + cbzones. Spaced review retire rule = 3 right reviews (1 → 3 → 7 days). sync.js
mergeAtlas carries `note` (newest t wins). build-atlas keeps the previous commit's atlas-les.<hash>.js for one deploy.

Regression tests (m56, 2026-10-25): `python3 tools/test-site.py` (stdlib + Google Chrome via the DevTools protocol, client in
tools/cdp_mini.py; ~1 min full, ~10-30 s `--quick`). It serves the repo on a free local port, runs headless Chrome with a temp
profile and checks: data (every data.js parses, 5 choices A-E / correct letter present / explanation non-empty / ids unique;
atlas-qlinks + atlas-qstates point at real cards, questions, moving maps, switches and options; resources/dyn/<map>.js exists
for every moving map and matches its content hash and switch list; the LES_BODY file matches its hash; sw.js CORE exists),
the hub tiles, each block (exam list, an SDL answered right and wrong, "See it move" on the miss, #sdlwrong, #examwrong,
#spaced), every atlas map via #<id> and every switch option of every moving map (state applies, readouts row, no errors),
Name it / Predict / #quiz/mix / #quiz/moving / a deep card link / search / notes / print, and the service worker offline path
(server cut + CDP offline → hub and atlas still render). PASS/FAIL table, exit 1 on any FAIL. Flags: --quick, --maps a,b,
--blocks a,b, --only data,hub,blocks,atlas,features,offline, --shots [dir], --phone, --dark, --jobs N, --headed, --root DIR
(test a copy), -v. Run it before every push. Harness notes: each tab gets its own window (a background tab is "hidden": no
requestAnimationFrame), and the in-page helper paces hash/history changes (Chrome throttles > 200 per 10 s per tab).

m56 (2026-10-26): second independent QC of all 10 question blocks (batches/m56/qc2_*.md; ~289 questions edited via qfix,
originals in batches/m56/databak/; conivaptan sdl20_q05 edit held for owner) + follow-up on "unsure" items. Deep card audit
of 2,171 cards (cards2_1..6; 132 patches applied, rsvab + pitnet ref removal held). Static-map text audit (static_patches.json,
38). 8 new moving maps (f_msesim ⇄ psychmse, f_persim, f_neurodevsim ⇄ neurodev, d_smellsim ⇄ chemvisc, j_anklesim ⇄ legfx,
j_handsim, m_ossim ⇄ bonehisto, g_gitumsim [new gi group "GI cancers"]) dated 2026-10-26 via NEW26 (whole-word id match —
"ossim" ⊂ "prossim"). 19 pin fixes (batches/m56/pins.md). 15 more static drawings (m50/art; base.py leader halo + A.inner()).
Case mode (assemble #24, PROG.cas, sync.js cas merge). Accessibility pass (#25 + app.js a11yMain + theme.css contrast).
Pulm SDL 32 has 4 choices — app.js choiceLetters(q) draws only existing letters. tools/test-site.py: full regression suite
(python3 tools/test-site.py [--quick|--phone --dark|--only …|--root DIR]) — run before every push.

## m67 — labelled "Why not your answer", weak spots, atlas row in search (2026-10-31)

- **`whyNot` on a question** (`{"B": "start of a sentence", …}`): the explanation sentence that answers that wrong option,
  hand-checked (written by `~/Developer/atlas-review/batches/m67/apply_whynot.py` from `labels_part*.json`). app.js
  (`whyNotRange`) marks it before trying the word matcher; if the explanation is later rewritten so the sentence no
  longer starts with that text, the matcher takes over again. Coverage of wrong picks: 52% → 73%.
- **`objLabels` per SDL in `q/manifest.js`** (tools/build-split.py): objective → label, so the hub's **Weak spots**
  card (index.html) can group your latest answers by today's objectives without loading data.js. Each row opens
  `<block>/index.html#obj/<sdl>/<objective>`, a review run of that objective's questions.
- **Question search panel**: an "In the Lesion Atlas" row of strong card/map matches above the results.
- **Faster first question**: on a screen that needs no questions yet, the page starts the part the next tap most likely
  wants (the exam on screen, else the SDL last answered, else the first) before atlas-terms.js.
- **Per-block atlas terms** (m67, second round): `<block>/q/atlas-terms.js` (tools/build-split.py, `atlas_slice`) is
  the full `resources/atlas-terms.js` cut to the cards the block's questions can match — about 100 KB gzipped instead of
  about 220. The block page loads it (`loadAtlasTerms`, falling back to the full file if it fails to load); "Save
  offline" and the hub's Save all keep it; sw.js serves it network first like the manifest. test-site checks the page
  loaded the slice and that its card links still equal the build's (`card links: page = build`).
- **Weak-spots mix** on the block home (`#weakmix`, `renderWeakMix`): every objective you have answered at least 3 of
  with under 80% right on your latest try (`weakObjectives`, the hub card's rule). Its questions run in one review run:
  misses first (weakest objective first), then the unanswered ones, then the rest, at most 40.
- **"=" guard terms**: an answer-only term that is the card's own name (tsgenes, cardecc) keeps the name from linking
  through explanations. test-site no longer warns that it matches no answer.
- **Sourced "why not" sentences** (m67, second round): `~/Developer/atlas-review/batches/m67/apply_reasons.py` adds
  each sentence to its explanation and labels it in `whyNot`, but only sentences that were read against a source
  (`reasons_part*_verified.json`) and judged on target (`judge_part*.json`). It must run **after** `apply_whynot.py`,
  which rewrites every `whyNot`. Re-running it is safe. app.js `whyNotRange` also finds a label that starts mid-split
  (a sentence starting lower-case, "hCG …").
