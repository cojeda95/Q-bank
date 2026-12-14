'use strict';
// Exam display name. A block can rename its exams with QUIZ_CONFIG.examNames, e.g.
// { 1: 'Midterm' } (Research block); without it every exam reads "Exam N" as before.
function examLabel(n) {
  const names = (window.QUIZ_CONFIG && window.QUIZ_CONFIG.examNames) || {};
  return names[Number(n)] || ('Exam ' + n);
}
/* Board-prep Question Bank — vanilla JS app, shared across all blocks. No frameworks, no build step. */

/* ── Global state ─────────────────────────────────────────────────────── */
let DATA = null;               // parsed data.json
let SDL_INDEX = new Map();     // sdlNumber -> {sdl, examNumber}
let session = null;            // active quiz/exam session object
const main = document.getElementById('main');
const homeBtn = document.getElementById('homeBtn');
/* The hub's header on every block page (design E): its brand, then the main links. The page's
   own "← All Blocks" link and title give way to it; #homeBtn stays in the bar (render() still
   shows and hides it) but each screen's breadcrumb does its job, so the stylesheet hides it.
   theme.js adds the ◐ toggle after this runs. */
const BLOCK_SHORT = { nephro: 'Nephro', psych: 'Psych', neuro: 'Neuro', endocrine: 'Endocrine', eent: 'EENT', pulm: 'Pulm',
  ortho: 'Ortho', rheum: 'Rheum', omm: 'OMM', gi: 'GI', gastro: 'Gastro', geriatrics: 'Geri' };
(function hubHeader() {
  const bar = document.querySelector('.topbar-inner');
  if (!bar) return;
  bar.innerHTML = `<a class="hub-brand" href="../index.html">OCOM Question Hub</a>
    <nav class="hub-nav" aria-label="Main"><a href="../resources/visual-lesion-atlas.html">Visual Lesion Atlas</a><a href="../resources/static-lesion-atlas.html">Static Lesion Atlas</a><a href="../resources/study.html">Study Lab</a><a href="../resources/cardiac-axis.html">Cardiac axis</a><a href="../resources/sacral-omm-explorer.html">Sacral OMM</a><a href="../index.html#blocks" aria-current="page">Blocks</a><a href="../index.html#qsearch">Search questions</a><a href="../live.html">Live Session</a><a href="../index.html#sync">Sync</a><a href="../index.html#offline">Offline</a></nav>`;
  if (homeBtn) bar.appendChild(homeBtn);
})();
// "Nephro" — the block's short name, for breadcrumbs
function blockShort() {
  return BLOCK_SHORT[blockDirName()] || QUIZ_CONFIG.title.replace(/\s*(?:Block\s*)?Question Bank$/i, '');
}
// "Nephrology / Urology / Men's Health" — the block's title without "Block Question Bank"
function blockDisplayTitle() {
  return QUIZ_CONFIG.title.replace(/\s*(?:Block\s*)?Question Bank$/i, '').replace(/\s*\/\s*/g, ' / ').trim();
}
// the batch a practice run covers, from its route segment ('1', '2', 'all', or a trial batch)
function batchLabel(b) {
  return b === '1' ? 'Batch 1' : b === '2' ? 'Batch 2' : b === 'all' ? 'Both batches'
    : (TRIAL_BATCHES[b] && TRIAL_BATCHES[b].name) || 'Practice';
}

// Per-block config, set by a small inline <script> in each block's index.html
// BEFORE data.js/app.js load. Falls back to the original Neuro Block keys so
// existing localStorage progress is never lost if a page forgets to set it.
const QUIZ_CONFIG = window.QUIZ_CONFIG || { title: 'Neuro Block Question Bank', storageKey: 'neuro' };
const LS_FLAGS = QUIZ_CONFIG.storageKey + '_flags_v1';
const LS_PROGRESS = QUIZ_CONFIG.storageKey + '_progress_v1';
const LS_ATTEMPTS = QUIZ_CONFIG.storageKey + '_attempts_v1';
const LS_SETTINGS = QUIZ_CONFIG.storageKey + '_settings_v1';
const LS_EXAM_SESSION = QUIZ_CONFIG.storageKey + '_examsession_v1';
const LS_PRACTICE_SESSION = QUIZ_CONFIG.storageKey + '_practicesession_v1';
const LS_HIGHLIGHTS = QUIZ_CONFIG.storageKey + '_highlights_v1';
const LS_NOTES = QUIZ_CONFIG.storageKey + '_notes_v1';
// Site-wide, not per block: turning the wrong-answer flash off in one block
// turns it off everywhere.
const LS_WRONG_FLASH = 'qbank_wrongflash_v1';
const MAX_ATTEMPTS_STORED = 5000;
// Batch 3 is the per-SDL opt-in trial slot (kept out of exam totals, simulations,
// custom exams and splits). Its wording defaults to the Neuro "Bloom Batch"; a block
// can relabel it with QUIZ_CONFIG.batch3 = { name, listLabel, icon, title, meta, hint,
// banner, afterBatch2 } (afterBatch2: list it right under Batch 2 in the batch picker).
const BATCH3 = Object.assign({
  name: 'Bloom Batch',
  listLabel: 'Bloom Batch',
  icon: '🧠',
  title: '🧠 Bloom Batch — Level 3/4 Trial',
  meta: 'experimental, board-qbank style',
  hint: 'Bloom Batch is an experimental higher-rigor trial — short single-term answer choices and board-qbank-style vignettes, kept separate from the regular batches.',
  banner: '🧠 Bloom Batch — Level 3/4 Trial (experimental, board-qbank style)',
  afterBatch2: false,
}, QUIZ_CONFIG.batch3 || {});
// Batch 4 is a second, optional trial slot with the same treatment as batch 3; it exists
// only where a block sets QUIZ_CONFIG.batch4 (same fields, plus rowClass for the picker
// row; afterBatch2 lists it right under batch 3). TRIAL_BATCHES maps batch number ->
// config, and isTrialQ() is the one test for "kept out of totals/simulation/builder/splits".
const TRIAL_BATCHES = { 3: Object.assign({ rowClass: 'bloom-row' }, BATCH3) };
if (QUIZ_CONFIG.batch4) {
  TRIAL_BATCHES[4] = Object.assign({
    name: 'Trial 2', listLabel: 'trial questions', icon: '🧪', title: '🧪 Trial', meta: 'experimental',
    hint: '', banner: '🧪 Trial (experimental)', afterBatch2: false, rowClass: 'bloom-row trial-alt-row',
    bannerClass: 'trial-alt-banner',
  }, QUIZ_CONFIG.batch4);
}
// Batch 5 is an optional textbook set (QUIZ_CONFIG.batch5). Same opt-in treatment as the
// trial slots — out of exam totals, simulations, the builder, and "Both batches" — but
// group: 'textbook' so counts and the picker label it as textbook, not as another trial.
if (QUIZ_CONFIG.batch5) {
  TRIAL_BATCHES[5] = Object.assign({
    name: 'Textbook', listLabel: 'textbook', icon: '📚', title: '📚 Textbook',
    meta: 'textbook-specific, kept separate from Batches 1–2',
    hint: 'Textbook questions are their own set. They are left out of exam totals, Full Exam Simulation, and the Custom Exam Builder.',
    banner: '📚 Textbook', afterBatch2: false, rowClass: 'textbook-row', bannerClass: 'textbook-banner',
    group: 'textbook',
  }, QUIZ_CONFIG.batch5);
}
const TRIAL_KEYS = Object.keys(TRIAL_BATCHES).map(Number).sort((a, b) => a - b);
function isTrialQ(q) { return !!TRIAL_BATCHES[q.batch]; }
// 'regular' | 'trial' | 'textbook' — textbook is opt-in like a trial, and counted apart from it
function batchGroup(b) {
  const T = TRIAL_BATCHES[b];
  return T ? (T.group || 'trial') : 'regular';
}

/* ── Lesion Atlas links ─────────────────────────────────────────────────
   resources/atlas-terms.js (written by tools/build-atlas.py) lists every atlas
   card with its name and curated match terms, already normalized by the same
   rules as atlasNorm() below — keep the two in step. Once a question is
   answered, a card is linked when one of its terms appears as a whole phrase in
   the correct answer or the first sentence of the explanation — the part that
   explains the answer. Terms written "=term" match in the correct answer only. Later sentences and the board-prep note were tested and
   left out: they mostly discuss the wrong choices and differentials, and linked
   the wrong cards. The file loads lazily; if it is missing, questions simply
   show no atlas links. */
const APP_SRC = (document.currentScript && document.currentScript.src) || '';
const ATLAS_URL = APP_SRC ? new URL('../resources/metabolic-atlas.html', APP_SRC).href : '';
if (APP_SRC) {
  const launcher = document.createElement('script');
  launcher.src = new URL('study-tools.js', APP_SRC).href;
  document.head.append(launcher);
}
function studyActions(q, card, missed) {
  if (!card) return '';
  const route = [card.id, blockDirName(), q.id].map(encodeURIComponent).join('/');
  return `<div class="study-actions">${missed ? `<a href="../resources/study.html#review/${route}" target="_blank" rel="noopener">Review & practice this concept →</a>` : ''}
    <button type="button" class="btn secondary" data-side-map="${escapeHtml(card.id)}">Study side by side</button></div>`;
}
main.addEventListener('click', e => {
  const button = e.target.closest('[data-side-map]');
  if (!button) return;
  const pane = document.createElement('aside');
  pane.className = 'study-side';
  pane.innerHTML = '<button type="button" class="btn secondary">Close map</button><iframe title="Linked Lesion Atlas map"></iframe>';
  pane.querySelector('iframe').src = ATLAS_URL + '#' + encodeURIComponent(button.dataset.sideMap);
  document.querySelector('.study-side')?.remove();
  document.body.append(pane);
  document.body.classList.add('studying-side');
  const close = () => {
    observer.disconnect();
    pane.remove();
    document.body.classList.remove('studying-side');
    if (button.isConnected) button.focus();
  };
  const observer = new MutationObserver(() => { if (!button.isConnected) close(); });
  observer.observe(main, {childList:true, subtree:true});
  pane.querySelector('button').onclick = close;
  pane.querySelector('button').focus();
});
let ATLAS_INDEX = null;
let ATLAS_MAPS = null;   // map id -> [title, card ids], for "Practice this map"
let ATLAS_GRAPHS = null; // [map id, plot index, title, card ids] — "See it on a graph", "Graphs for this block"
let ATLAS_MOVES = null;  // [map id, "switch:option" or "", option label, map title, card ids] — "See it move"
let ATLAS_READY = Promise.resolve();   // settles once atlas-terms.js has loaded (or failed)
let ATLAS_TERMS_GO = () => {};         // starts that load: boot() calls it once the first screen's questions are in (m66)
(function loadAtlasTerms() {
  if (!APP_SRC) return;
  ATLAS_READY = new Promise(resolve => { ATLAS_TERMS_GO = () => {
    ATLAS_TERMS_GO = () => {};
    // m67: a split block loads its own slice (q/atlas-terms.js, tools/build-split.py: only the terms its questions can
    // match, ~100 KB gzipped instead of ~220); the full file if that is missing
    const full = new URL('../resources/atlas-terms.js', APP_SRC).href;
    const load = src => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => {
        const d = window.ATLAS_TERMS;
        if (d && Array.isArray(d.cards)) ATLAS_INDEX = d.cards.map(([id, n, k, t]) => ({ id, n, k, t }));
        if (d && d.maps) ATLAS_MAPS = d.maps;
        if (d && Array.isArray(d.graphs)) ATLAS_GRAPHS = d.graphs;
        if (d && Array.isArray(d.moves)) ATLAS_MOVES = d.moves;
        resolve();
      };
      s.onerror = () => { s.remove(); if (src === full) resolve(); else load(full); };
      document.head.appendChild(s);
    };
    load(window.QUIZ_MANIFEST ? 'q/atlas-terms.js' : full);
  }; });
})();
const ATLAS_GREEK = { 'α': ' alpha ', 'β': ' beta ', 'γ': ' gamma ', 'δ': ' delta ', 'κ': ' kappa ', 'ε': ' epsilon ', 'μ': ' mu ' };
const ATLAS_DIGITS = { '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9',
  '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-' };
function atlasNorm(t) {
  return String(t || '').toLowerCase()
    .replace(/[αβγδκεμ]/g, c => ATLAS_GREEK[c])
    .replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻]/g, c => ATLAS_DIGITS[c] || c)
    .replace(/<[^>]+>/g, ' ')
    .replace(/['’‘`]/g, '')
    .replace(/[‐‑‒–—―\-\/]/g, ' ')
    .replace(/[^a-z0-9+ ]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
// Cards whose terms appear in the given zones (zone 0 = an answer's text, where
// "=term" also counts), best first: earlier zone, then longer matching term.
// a term's s/es form that is an ordinary word is not its plural: LES + s = "less" (tools/build-atlas.py NOT_PLURAL must match)
const ATLAS_NOT_PLURAL = new Set(['less', 'has', 'was', 'yes', 'does', 'goes', 'lies', 'dies', 'bias', 'gas', 'bus', 'its', 'thus', 'plus']);
function atlasMatch(zones) {
  const found = new Map();
  zones.forEach((z, zone) => {
    if (!z) return;
    const text = ' ' + atlasNorm(z) + ' ';
    for (const c of ATLAS_INDEX) {
      if (found.has(c.id)) continue;
      // a term written "=term" is answer-only: it never matches in the explanation
      const hit = c.t.find(t => {
        if (t[0] === '=') { if (zone) return false; t = t.slice(1); }
        return text.includes(' ' + t + ' ') || (!ATLAS_NOT_PLURAL.has(t + 's') && text.includes(' ' + t + 's ')) || (!ATLAS_NOT_PLURAL.has(t + 'es') && text.includes(' ' + t + 'es '));
      });
      if (hit) found.set(c.id, { c, zone, len: hit.replace(/^=/, '').length });
    }
  });
  return [...found.values()].sort((a, b) => a.zone - b.zone || b.len - a.len).map(x => x.c);
}
// The explanation's first sentence: it ends at . ! or ? followed by a space or the end, but not after
// a lone capital ("H. pylori", "E. coli") — tools/build-atlas.py expl_lead() must match
function atlasLead(e) {
  const m = /(?<!\b[A-Z])[.!?]+(?=\s|$)/.exec(e);
  return m ? e.slice(0, m.index + m[0].length) : e;
}
// Ranking (m63) — tools/build-atlas.py links_for() must match. Each matching card gets a tier, then the longer
// first-matched term and the atlas's order break ties: 0 named in the answer and the lead, or by an "=" phrase of 3+ words;
// 1 named in the answer's leading phrase (before , ; : ( a dash or a which/because/... clause, as atlasOptionCard);
// 2 named only later in the answer or only in the lead; 3 only inside a longer term of another card or right after a negation;
// within a tier, a card named in the answer's leading phrase first.
const ATLAS_HEAD_SPLIT = /[,;:(]| [—–-] | (?:which|because|since|due to|caused by|as|so|while|whereas|that) /i;
const ATLAS_NEG_BEFORE = / (?:without|not|no|rather than|unlike|instead of|excluding|except|nor) (?:a |an |the )?$/;
function atlasTermAt(t, text) {
  for (const suf of ['', 's', 'es']) {
    if (suf && ATLAS_NOT_PLURAL.has(t + suf)) continue;
    const i = text.indexOf(' ' + t + suf + ' ');
    if (i >= 0) return [i + 1, i + 1 + t.length + suf.length];
  }
  return null;
}
function atlasRank(ans, lead) {
  const texts = [ans ? ' ' + atlasNorm(ans) + ' ' : null, lead ? ' ' + atlasNorm(lead) + ' ' : null];
  const hits = texts.map((text, zone) => {
    const m = new Map();
    if (!text) return m;
    ATLAS_INDEX.forEach((c, ci) => {
      const hs = [];
      for (let t of c.t) {
        const eq = t[0] === '=';
        if (eq) { if (zone) continue; t = t.slice(1); }
        const at = atlasTermAt(t, text);
        if (at) hs.push([t, at[0], at[1], eq]);
      }
      if (hs.length) m.set(ci, hs);
    });
    return m;
  });
  const [A, L] = hits;
  const inside = (h, ci, H) => { for (const [cj, hs] of H) { if (cj === ci) continue;
    for (const h2 of hs) if (!h2[3] && h2[1] <= h[1] && h[2] <= h2[2] && h2[2] - h2[1] > h[2] - h[1]) return true; } return false; };
  const head = ans ? ' ' + atlasNorm(String(ans).split(ATLAS_HEAD_SPLIT)[0]) + ' ' : '';
  const out = [];
  for (const ci of new Set([...A.keys(), ...L.keys()])) {
    const ok = (A.get(ci) || []).filter(h => !inside(h, ci, A) && !ATLAS_NEG_BEFORE.test(texts[0].slice(0, h[1])));
    const inLead = (L.get(ci) || []).some(h => !inside(h, ci, L));
    const leadPhrase = ok.some(h => atlasTermAt(h[0], head));
    const tier = ok.length && (inLead || ok.some(h => h[3] && h[0].split(' ').length >= 3)) ? 0
      : leadPhrase ? 1 : ok.length || inLead ? 2 : 3;
    out.push({ c: ATLAS_INDEX[ci], tier, lp: leadPhrase ? 0 : 1, len: (A.get(ci) || L.get(ci))[0][0].length, ci });
  }
  return out.sort((a, b) => a.tier - b.tier || a.lp - b.lp || b.len - a.len || a.ci - b.ci).map(x => x.c);
}
function atlasLinksFor(q) {
  if (!ATLAS_INDEX || !q) return [];
  const lead = atlasLead(String(q.explanation || ''));
  return atlasRank(q.choices && choiceText(q, q.correct), lead).slice(0, 3);
}
/* "You picked": after a miss, the option the person chose is matched the same way as
   a correct answer, and its best card — one not already linked for the right answer —
   is shown with a Compare link that opens it beside the correct card in the atlas
   (#cmp/<picked>/<correct>). */
// The best card for one answer option, matched on its leading phrase — what it names —
// not the reasoning that follows, which mentions other things in passing
// ("X, which …", "X because …", "X — …").
function atlasOptionCard(q, letter) {
  const head = String(choiceText(q, letter)).split(/[,;:(]| [—–-] | (?:which|because|since|due to|caused by|as|so|while|whereas|that) /i)[0];
  return atlasMatch([head])[0] || null;
}
function atlasPickedFor(q, picked, have) {
  if (!ATLAS_INDEX || !q || !q.choices || !picked || picked === q.correct) return null;
  // If the option's best card is already one linked for the right answer, the option is
  // about the same thing (a wrong statement about it) — nothing to compare.
  const top = atlasOptionCard(q, picked);
  return top && !(have || []).some(c => c.id === top.id) ? top : null;
}
/* After a miss, a table gives the atlas card for every answer choice: the right answer
   shows its top linked card, each other option its own best card (or "same card as the
   answer" when it names the same thing), and the row you picked carries the Compare
   link (#cmp/<picked>/<correct>). Single-answer questions only. */
function atlasChoicesHtml(q, picked, cards, link) {
  const letters = Object.keys(q.choices || {});
  if (letters.length < 2 || typeof picked !== 'string' || typeof q.correct !== 'string' || !letters.includes(picked)) return '';
  const short = t => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > 90 ? t.slice(0, 88).replace(/\s+\S*$/, '') + '…' : t; };
  const rows = letters.map(L => {
    const right = L === q.correct, mine = L === picked;
    const c = right ? cards[0] : atlasOptionCard(q, L);
    const same = !right && c && cards.some(x => x.id === c.id);
    const tag = right ? '<span class="ac-tag ok">answer</span>' : mine ? '<span class="ac-tag pick">your pick</span>' : '';
    const cmp = mine && c && !same && cards.length
      ? `<a class="atlas-cmp" href="${ATLAS_URL}#cmp/${encodeURIComponent(c.id)}/${encodeURIComponent(cards[0].id)}" target="_blank" rel="noopener">Compare</a>` : '';
    const cell = !c ? '<span class="ac-none">—</span>' : same ? '<span class="ac-none">same card as the answer</span>' : link(c) + cmp;
    return `<tr class="${right ? 'is-right' : mine ? 'is-pick' : ''}"><th scope="row">${escapeHtml(L)}</th>
      <td class="ac-opt">${escapeHtml(short(choiceText(q, L)))}${tag}</td><td class="ac-card">${cell}</td></tr>`;
  }).join('');
  return `<div class="atlas-choices"><div class="atlas-picked-lbl">Every answer choice on the atlas</div><table class="atlas-ctab"><tbody>${rows}</tbody></table></div>`;
}
function atlasLinksHtml(q, picked) {
  if (!ATLAS_URL) return '';
  const cards = atlasLinksFor(q);
  const link = c => `<a class="atlas-link k-${c.k}" href="${ATLAS_URL}#${encodeURIComponent(c.id)}" target="_blank" rel="noopener"><span class="dot"></span>${escapeHtml(c.n)}</a>`;
  const table = picked && ATLAS_INDEX && q && q.choices && picked !== q.correct ? atlasChoicesHtml(q, picked, cards, link) : '';
  // No table (e.g. a select-all question): fall back to the single "You picked" line.
  const wrong = table ? null : atlasPickedFor(q, picked, cards);
  // Missed it: "See it move →" first — the moving map already switched to what the question is about (seeMoveSlotHtml)
  const missed = picked && q && picked !== q.correct;
  const ctaHtml = missed ? seeMoveSlotHtml(q, cards) : '';
  if (!cards.length && !wrong && !table && !ctaHtml) return '';
  const pickedHtml = wrong ? `<div class="atlas-picked"><span class="atlas-picked-lbl">You picked ${escapeHtml(picked)}:</span>${link(wrong)}${cards.length
    ? `<a class="atlas-cmp" href="${ATLAS_URL}#cmp/${encodeURIComponent(wrong.id)}/${encodeURIComponent(cards[0].id)}" target="_blank" rel="noopener">Compare with ${escapeHtml(cards[0].n)}</a>` : ''}</div>` : '';
  // the first graph that illustrates one of the linked cards, best card first
  const g = ATLAS_GRAPHS && cards.map(c => ATLAS_GRAPHS.find(x => x[3].includes(c.id))).find(Boolean);
  const graphHtml = g ? `<a class="atlas-graph" href="${ATLAS_URL}#graph/${encodeURIComponent(g[0])}/${g[1]}" target="_blank" rel="noopener">See it on a graph: ${escapeHtml(g[2])}</a>` : '';
  const mv = atlasCardMove(cards);
  const moveHtml = mv ? `<a class="atlas-graph atlas-move" href="${ATLAS_URL}#${encodeURIComponent(mv[0])}${mv[1] ? '/~' + mv[1].split(':').map(encodeURIComponent).join(':') : ''}" target="_blank" rel="noopener">See it move: ${escapeHtml(mv[3])}${mv[2] ? ' — ' + escapeHtml(mv[2]) : ''}</a>` : '';
  return `<div class="info-block atlas">${ctaHtml}<b>On the Lesion Atlas</b>${cards.map(link).join('')}${graphHtml}${missed ? '' : moveHtml}${pickedHtml}${table}${studyActions(q, cards[0], missed)}</div>`;
}

// a moving map for the best card: with that card's switch already on if one exists, else the map itself
function atlasCardMove(cards) {
  return ATLAS_MOVES && cards.map(c => ATLAS_MOVES.find(x => x[1] && x[4].includes(c.id)) || ATLAS_MOVES.find(x => !x[1] && x[4].includes(c.id))).find(Boolean);
}

/* ── "See it move →" after a miss (m54) ─────────────────────────────────
   resources/atlas-qstates.js (tools/build-atlas.py) gives, per block, question id -> [moving map, switch, option]: the
   state the question is about (a missed type 4 RTA question → RTA Simulator with Type 4 on). It loads on the first miss.
   The button opens #<map>/~<switch>:<option>, which the atlas applies on load (readHash → dynApplyStr). A question with
   no state there gets the moving map of its best card as the map opens — no switch guessed, since a card's first switch
   can be the wrong state (Type 2 for a Type 4 question). Each miss leaves a .amc-slot; seeMoveFillSlots() draws the
   ones left empty once the file (and atlas-terms.js) arrive. */
let ATLAS_QSTATES = null;          // { blocks: [folder], q: { block index: { question id: [map, switch, option] } } }
let ATLAS_QSTATES_LOADING = false;
function seeMoveLoad() {
  if (ATLAS_QSTATES || ATLAS_QSTATES_LOADING || !APP_SRC) return;
  ATLAS_QSTATES_LOADING = true;
  const s = document.createElement('script');
  s.src = new URL('../resources/atlas-qstates.js', APP_SRC).href;
  s.async = true;
  const done = () => { ATLAS_QSTATES = window.ATLAS_QSTATES || { blocks: [], q: {} }; ATLAS_READY.then(seeMoveFillSlots); };
  s.onload = done;
  s.onerror = done;   // missing file: every miss falls back to the map itself
  document.head.appendChild(s);
}
function seeMoveState(q) {
  if (!ATLAS_QSTATES || !q || q.id == null) return null;
  const bi = (ATLAS_QSTATES.blocks || []).indexOf(blockDirName());
  const st = bi >= 0 && ATLAS_QSTATES.q && ATLAS_QSTATES.q[bi] && ATLAS_QSTATES.q[bi][q.id];
  return Array.isArray(st) && st.length === 3 ? st : null;
}
/* [map, "switch:option" or "", option label, map title] for the button, or null */
function seeMoveTarget(q, cards) {
  const st = seeMoveState(q);
  if (st) {
    const key = st[1] + ':' + st[2];
    const known = (ATLAS_MOVES || []).find(x => x[0] === st[0] && x[1] === key);
    if (known) return known;
    const map = (ATLAS_MOVES || []).find(x => x[0] === st[0]);
    return [st[0], key, '', map ? map[3] : 'Lesion Atlas'];
  }
  const mv = atlasCardMove(cards || []);
  if (!mv) return null;
  return (ATLAS_MOVES || []).find(x => x[0] === mv[0] && !x[1]) || [mv[0], '', '', mv[3]];
}
function seeMoveHref(t) {
  return `${ATLAS_URL}#${encodeURIComponent(t[0])}${t[1] ? '/~' + t[1].split(':').map(encodeURIComponent).join(':') : ''}`;
}
function seeMoveInnerHtml(q, cards) {
  const t = seeMoveTarget(q, cards);
  if (!t) return '';
  const title = escapeHtml(t[3]) + (t[2] ? `<span class="amc-sep" aria-hidden="true"> · </span><span class="amc-opt">${escapeHtml(t[2])}</span>` : '');
  return `<a class="atlas-move-cta${t[1] ? ' has-state' : ''}" href="${seeMoveHref(t)}" target="_blank" rel="noopener"
    title="${t[1] ? 'Opens the moving map with this switched on' : 'Opens the moving map'}"><span class="amc-k">See it move →</span><span class="amc-t">${title}</span></a>`;
}
/* The slot under a missed question's atlas links: drawn now when the states are in, else when they arrive */
function seeMoveSlotHtml(q, cards) {
  if (!ATLAS_URL || !q) return '';
  seeMoveLoad();
  if (ATLAS_QSTATES && ATLAS_MOVES) {
    const inner = seeMoveInnerHtml(q, cards);
    return inner ? `<div class="amc-slot">${inner}</div>` : '';
  }
  // (a question with no linked card shows no atlas block until the states are in)
  return q.id != null && cards && cards.length ? `<div class="amc-slot" data-amc-qid="${escapeHtml(String(q.id))}"></div>` : '';
}
function seeMoveFillSlots() {
  document.querySelectorAll('.amc-slot[data-amc-qid]').forEach(el => {
    const q = questionById(el.dataset.amcQid);
    el.removeAttribute('data-amc-qid');
    const inner = q ? seeMoveInnerHtml(q, atlasLinksFor(q)) : '';
    if (inner) el.innerHTML = inner; else el.remove();
  });
}

/* Missed questions feed the Lesion Atlas review list. The atlas keeps its
   progress in localStorage ('mla-progress') on this same site. A miss puts the
   question's top atlas card on the spaced-review schedule, due now; a right
   answer moves a card already on the schedule forward — due again in 1, 3,
   then 7 days, then off. Same rule as schedule() in tools/atlas-src.html —
   keep the two in step. */
const ATLAS_PROG_KEY = 'mla-progress';
const ATLAS_BOX_DAYS = [0, 1, 3, 7];
let QUESTION_INDEX = null;
function questionById(id) {
  if (!QUESTION_INDEX) {
    if (!DATA) return undefined;
    QUESTION_INDEX = {};
    DATA.exams.forEach(e => (e.sdls || []).forEach(s =>
      (s.questions || []).forEach(q => { QUESTION_INDEX[q.id] = q; })));
  }
  return QUESTION_INDEX[id];
}
function atlasNoteAnswer(rec) {
  const q = rec && questionById(rec.id);
  if (!q) return;
  ATLAS_READY.then(() => {
    const card = atlasLinksFor(q)[0];
    if (!card) return;
    if (!rec.correct && rec.pick) {
      try {
        const wrong = atlasPickedFor(q, rec.pick, atlasLinksFor(q));
        if (wrong) {
          const counts = JSON.parse(localStorage.getItem('study-confusions')) || {};
          const key = [wrong.id, card.id].sort().join('/');
          counts[key] = (counts[key] || 0) + 1;
          localStorage.setItem('study-confusions', JSON.stringify(counts));
        }
      } catch (_) { /* Personal comparisons are optional. */ }
    }
    let p = {};
    try { p = JSON.parse(localStorage.getItem(ATLAS_PROG_KEY)) || {}; } catch (e) { p = {}; }
    ['qok', 'qmiss', 'box', 'due', 'at'].forEach(k => { if (!p[k] || typeof p[k] !== 'object') p[k] = {}; });
    const id = card.id, now = Date.now();
    // Counts are always kept; the review schedule only when the person has turned
    // card review on in the atlas (opt-in, same key the atlas and the hub read).
    let review = false;
    try { review = localStorage.getItem('mla-review') === 'on'; } catch (e) {}
    if (rec.correct) {
      p.qok[id] = (p.qok[id] || 0) + 1;
      if (review && id in p.box) {
        p.at[id] = now;   // when the schedule last changed — PIN sync keeps the newer side
        const b = p.box[id] + 1;
        if (b >= ATLAS_BOX_DAYS.length) { delete p.box[id]; delete p.due[id]; }
        else { p.box[id] = b; p.due[id] = now + ATLAS_BOX_DAYS[b] * 864e5; }
      }
    } else {
      p.qmiss[id] = (p.qmiss[id] || 0) + 1;
      if (review) { p.box[id] = 0; p.due[id] = now; p.at[id] = now; }
    }
    try { localStorage.setItem(ATLAS_PROG_KEY, JSON.stringify(p)); } catch (e) {}
  });
}

/* ── localStorage helpers ────────────────────────────────────────────── */
function loadFlags() {
  try { return JSON.parse(localStorage.getItem(LS_FLAGS)) || {}; }
  catch (e) { return {}; }
}
function saveFlags(flags) {
  localStorage.setItem(LS_FLAGS, JSON.stringify(flags));
}
function isFlagged(id) {
  const flags = loadFlags();
  return !!flags[id];
}
function toggleFlag(id) {
  const flags = loadFlags();
  if (flags[id]) delete flags[id]; else flags[id] = true;
  saveFlags(flags);
  return !!flags[id];
}

/* ── Exam-day tools: Stem Highlights, Question Notes, Lab Values, Calculator ── */
let stemHighlightMode = false;

function loadHighlights() {
  try { return JSON.parse(localStorage.getItem(LS_HIGHLIGHTS)) || {}; }
  catch (e) { return {}; }
}
function saveHighlights(map) {
  try { localStorage.setItem(LS_HIGHLIGHTS, JSON.stringify(map)); } catch (e) {}
}
function getQuestionHighlights(id) {
  const map = loadHighlights();
  return Array.isArray(map[id]) ? map[id] : [];
}
function addQuestionHighlight(id, start, end) {
  if (end <= start) return;
  const map = loadHighlights();
  const ranges = (Array.isArray(map[id]) ? map[id].slice() : []).concat([[start, end]])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [];
  for (const r of ranges) {
    if (!merged.length || r[0] > merged[merged.length - 1][1]) merged.push([r[0], r[1]]);
    else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], r[1]);
  }
  map[id] = merged;
  saveHighlights(map);
}
function removeQuestionHighlight(id, idx) {
  const map = loadHighlights();
  const ranges = Array.isArray(map[id]) ? map[id].slice() : [];
  if (idx >= 0 && idx < ranges.length) ranges.splice(idx, 1);
  if (ranges.length) map[id] = ranges; else delete map[id];
  saveHighlights(map);
}
function clearQuestionHighlights(id) {
  const map = loadHighlights();
  if (!map[id]) return;
  delete map[id];
  saveHighlights(map);
}
function stemHtmlWithHighlights(q) {
  const text = String(q.stem || '');
  const ranges = getQuestionHighlights(q.id);
  if (!ranges.length) return escapeHtml(text);
  let out = '';
  let pos = 0;
  ranges.forEach(([s, e], idx) => {
    const start = Math.max(pos, Math.min(s, text.length));
    const end = Math.max(start, Math.min(e, text.length));
    if (start > pos) out += escapeHtml(text.slice(pos, start));
    if (end > start) {
      out += `<mark class="stem-hl" data-hl-idx="${idx}" title="Click to remove highlight">${escapeHtml(text.slice(start, end))}</mark>`;
    }
    pos = end;
  });
  if (pos < text.length) out += escapeHtml(text.slice(pos));
  return out;
}

function loadNotes() {
  try { return JSON.parse(localStorage.getItem(LS_NOTES)) || {}; }
  catch (e) { return {}; }
}
function saveNotes(map) {
  try { localStorage.setItem(LS_NOTES, JSON.stringify(map)); } catch (e) {}
}
function getQuestionNote(id) {
  return loadNotes()[id] || '';
}
function setQuestionNote(id, text) {
  const map = loadNotes();
  const trimmed = String(text || '').trim();
  if (trimmed) map[id] = String(text);
  else delete map[id];
  saveNotes(map);
}
function questionNoteHtml(q) {
  const note = getQuestionNote(q.id);
  const hasNote = !!note.trim();
  return `<details class="q-note-box"${hasNote ? ' open' : ''}>
    <summary class="q-note-sum">${hasNote ? '📝 Personal Note (saved)' : '📝 Add a personal note'}</summary>
    <div class="q-note-body">
      <textarea id="qNoteInput" class="q-note-input" rows="3" placeholder="Jot a mnemonic, rule, or takeaway for this question (saved on this device)...">${escapeHtml(note)}</textarea>
      <div class="q-note-foot"><span id="qNoteStatus" class="q-note-status">${hasNote ? 'Saved on this device' : ''}</span></div>
    </div>
  </details>`;
}
function bindQuestionNote(q) {
  const ta = document.getElementById('qNoteInput');
  const st = document.getElementById('qNoteStatus');
  if (!ta) return;
  let timer = null;
  const saveNow = () => {
    setQuestionNote(q.id, ta.value);
    if (st) st.textContent = ta.value.trim() ? 'Saved on this device' : 'Note cleared';
  };
  ta.addEventListener('input', () => {
    if (st) st.textContent = 'Saving…';
    clearTimeout(timer);
    timer = setTimeout(saveNow, 250);
  });
  ta.addEventListener('blur', saveNow);
}

const LAB_VALUES_DATA = [
  {
    id: 'serum', label: 'Serum / BMP',
    rows: [
      ['Sodium (Na⁺)', '136 – 146 mEq/L'],
      ['Potassium (K⁺)', '3.5 – 5.0 mEq/L'],
      ['Chloride (Cl⁻)', '95 – 105 mEq/L'],
      ['Bicarbonate (HCO₃⁻)', '22 – 28 mEq/L'],
      ['BUN', '7 – 18 mg/dL'],
      ['Creatinine (Cr)', '0.6 – 1.2 mg/dL'],
      ['Glucose (fasting)', '70 – 100 mg/dL'],
      ['Calcium (total)', '8.4 – 10.2 mg/dL'],
      ['Magnesium (Mg²⁺)', '1.5 – 2.0 mg/dL'],
      ['Phosphorus (PO₄³⁻)', '3.0 – 4.5 mg/dL'],
      ['Serum Osmolality', '275 – 295 mOsm/kg'],
      ['Anion Gap', '8 – 12 mEq/L'],
      ['Uric Acid', '3.0 – 8.2 mg/dL'],
    ],
  },
  {
    id: 'heme', label: 'Heme / Coag',
    rows: [
      ['WBC count', '4,500 – 11,000 /mm³'],
      ['Hemoglobin (Male / Female)', '13.5–17.5 / 12.0–16.0 g/dL'],
      ['Hematocrit (Male / Female)', '41–53% / 36–46%'],
      ['MCV', '80 – 100 fL'],
      ['Platelets', '150,000 – 400,000 /mm³'],
      ['Reticulocyte count', '0.5% – 1.5%'],
      ['PT / INR', '11 – 15 sec / 0.8 – 1.1'],
      ['aPTT', '25 – 40 sec'],
      ['D-dimer', '< 500 ng/mL (< 0.5 µg/mL)'],
      ['Ferritin (Male / Female)', '20–250 / 10–120 ng/mL'],
      ['Serum Iron', '50 – 170 µg/dL'],
      ['TIBC', '250 – 400 µg/dL'],
      ['ESR (Male / Female)', '0–15 / 0–20 mm/hr'],
    ],
  },
  {
    id: 'lft', label: 'LFTs / GI',
    rows: [
      ['AST (SGOT)', '12 – 38 U/L'],
      ['ALT (SGPT)', '10 – 40 U/L'],
      ['Alkaline Phosphatase (ALP)', '25 – 100 U/L'],
      ['Total Bilirubin', '0.1 – 1.0 mg/dL'],
      ['Direct Bilirubin', '0.0 – 0.3 mg/dL'],
      ['Albumin', '3.5 – 5.5 g/dL'],
      ['Total Protein', '6.0 – 7.8 g/dL'],
      ['Amylase', '25 – 125 U/L'],
      ['Lipase', '13 – 60 U/L'],
      ['Ammonia (NH₃)', '15 – 45 µg/dL'],
      ['LDH', '45 – 200 U/L'],
    ],
  },
  {
    id: 'abg', label: 'ABG / Pulm',
    rows: [
      ['Arterial pH', '7.35 – 7.45'],
      ['PaCO₂', '33 – 45 mm Hg'],
      ['PaO₂', '75 – 105 mm Hg'],
      ['HCO₃⁻ (arterial)', '22 – 28 mEq/L'],
      ['SaO₂', '95% – 100%'],
      ['A–a Gradient (young adult)', '< 15 mm Hg (or Age/4 + 4)'],
      ['Lactate', '0.5 – 2.2 mEq/L'],
    ],
  },
  {
    id: 'endo', label: 'Endo / Lipids',
    rows: [
      ['TSH', '0.4 – 4.0 µU/mL'],
      ['Free T4', '0.9 – 1.7 ng/dL'],
      ['HbA1c', '< 5.7% (DM ≥ 6.5%)'],
      ['Cortisol (AM / PM)', '5–23 / 3–15 µg/dL'],
      ['Total Cholesterol', '< 200 mg/dL'],
      ['LDL Cholesterol', '< 100 mg/dL'],
      ['HDL Cholesterol', '> 40 (M) / > 50 (F) mg/dL'],
      ['Triglycerides', '< 150 mg/dL'],
      ['PTH (intact)', '10 – 60 pg/mL'],
    ],
  },
  {
    id: 'csf', label: 'CSF / Urine',
    rows: [
      ['CSF Opening Pressure', '70 – 180 mm H₂O'],
      ['CSF WBC (lymphocytes)', '0 – 5 /mm³'],
      ['CSF Protein', '15 – 45 mg/dL'],
      ['CSF Glucose', '40 – 70 mg/dL (~2/3 serum)'],
      ['Urine Specific Gravity', '1.003 – 1.030'],
      ['Urine pH', '4.5 – 8.0'],
      ['Urine Osmolality', '50 – 1,200 mOsm/kg'],
      ['Urine Sodium (spot)', 'Varies (FENa < 1% prerenal)'],
    ],
  },
];

function closeToolModal() {
  const existing = document.querySelector('.tool-modal-backdrop');
  if (existing) existing.remove();
}

function openLabValuesModal() {
  closeToolModal();
  let activeCat = LAB_VALUES_DATA[0].id;
  const backdrop = document.createElement('div');
  backdrop.className = 'tool-modal-backdrop';
  backdrop.innerHTML = `
    <div class="tool-modal lab-modal" role="dialog" aria-modal="true" aria-labelledby="labModalTitle">
      <div class="tool-modal-head">
        <h2 id="labModalTitle">Normal Lab Values</h2>
        <button type="button" class="tool-modal-x" id="toolModalClose" aria-label="Close lab values">&times;</button>
      </div>
      <div class="lab-search-wrap">
        <input type="search" id="labSearchInput" class="lab-search-input" placeholder="Filter labs (e.g., potassium, MCV, TSH, anion gap)..." autocomplete="off">
      </div>
      <div class="lab-tabs" role="tablist" id="labTabs">
        ${LAB_VALUES_DATA.map(c => `<button type="button" role="tab" class="lab-tab${c.id === activeCat ? ' active' : ''}" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${escapeHtml(c.label)}</button>`).join('')}
      </div>
      <div class="lab-table-wrap" id="labTableWrap"></div>
    </div>`;
  document.body.appendChild(backdrop);

  const searchEl = backdrop.querySelector('#labSearchInput');
  const tableWrap = backdrop.querySelector('#labTableWrap');
  const tabsEl = backdrop.querySelector('#labTabs');

  function renderLabs() {
    const q = (searchEl.value || '').trim().toLowerCase();
    const cats = q ? LAB_VALUES_DATA : LAB_VALUES_DATA.filter(c => c.id === activeCat);
    let html = '';
    cats.forEach(c => {
      const matched = q ? c.rows.filter(([n, v]) => n.toLowerCase().includes(q) || v.toLowerCase().includes(q)) : c.rows;
      if (!matched.length) return;
      if (q) html += `<div class="lab-cat-hdr">${escapeHtml(c.label)}</div>`;
      html += '<table class="lab-table"><tbody>' + matched.map(([n, v]) => `<tr><th>${escapeHtml(n)}</th><td>${escapeHtml(v)}</td></tr>`).join('') + '</tbody></table>';
    });
    tableWrap.innerHTML = html || '<p class="lab-empty">No matching lab values.</p>';
  }

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.lab-tab');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    tabsEl.querySelectorAll('.lab-tab').forEach(b => {
      const on = b.dataset.cat === activeCat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    searchEl.value = '';
    renderLabs();
  });
  searchEl.addEventListener('input', renderLabs);
  renderLabs();

  const onKey = e => {
    if (e.key === 'Escape') { e.preventDefault(); cleanup(); }
  };
  const cleanup = () => {
    document.removeEventListener('keydown', onKey);
    closeToolModal();
  };
  backdrop.querySelector('#toolModalClose').addEventListener('click', cleanup);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) cleanup(); });
  document.addEventListener('keydown', onKey);
  setTimeout(() => searchEl.focus(), 20);
}

function openCalcModal() {
  closeToolModal();
  let expr = '0';
  let justEvaled = false;
  const backdrop = document.createElement('div');
  backdrop.className = 'tool-modal-backdrop';
  backdrop.innerHTML = `
    <div class="tool-modal calc-modal" role="dialog" aria-modal="true" aria-labelledby="calcModalTitle">
      <div class="tool-modal-head">
        <h2 id="calcModalTitle">Calculator</h2>
        <button type="button" class="tool-modal-x" id="toolModalClose" aria-label="Close calculator">&times;</button>
      </div>
      <div class="calc-display" id="calcDisplay" aria-live="polite">0</div>
      <div class="calc-grid">
        <button type="button" class="calc-btn fn" data-k="C">C</button>
        <button type="button" class="calc-btn fn" data-k="BS">⌫</button>
        <button type="button" class="calc-btn fn" data-k="SQRT">√</button>
        <button type="button" class="calc-btn op" data-k="/">÷</button>
        <button type="button" class="calc-btn" data-k="7">7</button>
        <button type="button" class="calc-btn" data-k="8">8</button>
        <button type="button" class="calc-btn" data-k="9">9</button>
        <button type="button" class="calc-btn op" data-k="*">×</button>
        <button type="button" class="calc-btn" data-k="4">4</button>
        <button type="button" class="calc-btn" data-k="5">5</button>
        <button type="button" class="calc-btn" data-k="6">6</button>
        <button type="button" class="calc-btn op" data-k="-">−</button>
        <button type="button" class="calc-btn" data-k="1">1</button>
        <button type="button" class="calc-btn" data-k="2">2</button>
        <button type="button" class="calc-btn" data-k="3">3</button>
        <button type="button" class="calc-btn op" data-k="+">+</button>
        <button type="button" class="calc-btn fn" data-k="NEG">±</button>
        <button type="button" class="calc-btn" data-k="0">0</button>
        <button type="button" class="calc-btn" data-k=".">.</button>
        <button type="button" class="calc-btn eq" data-k="=">=</button>
      </div>
      <details class="calc-formulas">
        <summary>Quick Clinical Formulas</summary>
        <ul>
          <li><b>Anion Gap:</b> Na − (Cl + HCO₃)</li>
          <li><b>Corrected Na:</b> Na + 0.016 × (Glucose − 100)</li>
          <li><b>Corrected Ca:</b> Ca + 0.8 × (4.0 − Albumin)</li>
          <li><b>Winter’s:</b> Expected PaCO₂ = 1.5 × HCO₃ + 8 ± 2</li>
          <li><b>A–a Gradient:</b> (150 − PaCO₂/0.8) − PaO₂</li>
          <li><b>NNT / NNH:</b> 1 / |ARR|</li>
        </ul>
      </details>
    </div>`;
  document.body.appendChild(backdrop);

  const disp = backdrop.querySelector('#calcDisplay');
  const update = () => { disp.textContent = expr; };
  const safeEval = s => {
    if (!/^[0-9+\-*/.() ]+$/.test(s)) return null;
    try {
      const val = Function('"use strict"; return (' + s + ')')();
      if (typeof val !== 'number' || !isFinite(val)) return 'Error';
      return String(Math.round(val * 1e8) / 1e8);
    } catch (e) { return 'Error'; }
  };
  const press = k => {
    if (expr === 'Error' && k !== 'C') expr = '0';
    if (k === 'C') { expr = '0'; justEvaled = false; }
    else if (k === 'BS') { expr = expr.length > 1 ? expr.slice(0, -1) : '0'; justEvaled = false; }
    else if (k === '=') { const r = safeEval(expr); if (r !== null) { expr = r; justEvaled = true; } }
    else if (k === 'SQRT') {
      const r = safeEval(expr);
      if (r && r !== 'Error' && Number(r) >= 0) { expr = String(Math.round(Math.sqrt(Number(r)) * 1e8) / 1e8); justEvaled = true; }
      else expr = 'Error';
    } else if (k === 'NEG') {
      const r = safeEval(expr);
      if (r && r !== 'Error') { expr = String(-Number(r)); }
    } else if ('+-*/'.includes(k)) {
      justEvaled = false;
      if (/[+\-*/]$/.test(expr)) expr = expr.slice(0, -1) + k;
      else expr += k;
    } else {
      if (justEvaled) { expr = k === '.' ? '0.' : k; justEvaled = false; }
      else if (expr === '0' && k !== '.') expr = k;
      else expr += k;
    }
    update();
  };

  backdrop.querySelector('.calc-grid').addEventListener('click', e => {
    const btn = e.target.closest('.calc-btn');
    if (btn) press(btn.dataset.k);
  });
  const onKey = e => {
    if (e.key === 'Escape') { e.preventDefault(); cleanup(); return; }
    if (/^[0-9+\-*/.]$/.test(e.key)) { e.preventDefault(); press(e.key); }
    else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); press('='); }
    else if (e.key === 'Backspace') { e.preventDefault(); press('BS'); }
    else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); press('C'); }
  };
  const cleanup = () => {
    document.removeEventListener('keydown', onKey);
    closeToolModal();
  };
  backdrop.querySelector('#toolModalClose').addEventListener('click', cleanup);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) cleanup(); });
  document.addEventListener('keydown', onKey);
  setTimeout(() => backdrop.querySelector('#toolModalClose').focus(), 20);
}

function examToolsHtml(q) {
  const hasHl = getQuestionHighlights(q.id).length > 0;
  return `<button type="button" class="tool-btn" id="labsToolBtn" title="Normal Lab Values">🧪 Labs</button>` +
    `<button type="button" class="tool-btn" id="calcToolBtn" title="Calculator & Formulas">🧮 Calc</button>` +
    `<button type="button" class="tool-btn${stemHighlightMode ? ' active' : ''}" id="hlToolBtn" aria-pressed="${stemHighlightMode}" title="Toggle highlight mode or highlight selected stem text">🖍 Highlight</button>` +
    (hasHl ? `<button type="button" class="tool-btn" id="clearHlBtn" title="Clear highlights on this question">Clear</button>` : '');
}

function getStemSelectionOffsets(stemEl) {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  if (!stemEl.contains(range.commonAncestorContainer)) return null;
  const preStart = document.createRange();
  preStart.selectNodeContents(stemEl);
  preStart.setEnd(range.startContainer, range.startOffset);
  const start = preStart.toString().length;
  const preEnd = document.createRange();
  preEnd.selectNodeContents(stemEl);
  preEnd.setEnd(range.endContainer, range.endOffset);
  const end = preEnd.toString().length;
  return end > start ? [start, end] : null;
}

function bindExamTools(q, rerender) {
  const labsBtn = document.getElementById('labsToolBtn');
  if (labsBtn) labsBtn.addEventListener('click', openLabValuesModal);
  const calcBtn = document.getElementById('calcToolBtn');
  if (calcBtn) calcBtn.addEventListener('click', openCalcModal);

  const stemEl = main.querySelector('.q-stem');
  const hlBtn = document.getElementById('hlToolBtn');
  if (hlBtn) {
    hlBtn.addEventListener('click', () => {
      const off = stemEl && getStemSelectionOffsets(stemEl);
      if (off) {
        addQuestionHighlight(q.id, off[0], off[1]);
        window.getSelection().removeAllRanges();
        rerender();
        return;
      }
      stemHighlightMode = !stemHighlightMode;
      hlBtn.classList.toggle('active', stemHighlightMode);
      hlBtn.setAttribute('aria-pressed', String(stemHighlightMode));
      if (stemEl) stemEl.classList.toggle('hl-mode', stemHighlightMode);
    });
  }
  const clearBtn = document.getElementById('clearHlBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearQuestionHighlights(q.id);
      rerender();
    });
  }
  if (stemEl) {
    if (stemHighlightMode) stemEl.classList.add('hl-mode');
    const applySelection = () => {
      if (!stemHighlightMode) return;
      const off = getStemSelectionOffsets(stemEl);
      if (!off) return;
      addQuestionHighlight(q.id, off[0], off[1]);
      window.getSelection().removeAllRanges();
      rerender();
    };
    stemEl.addEventListener('mouseup', applySelection);
    stemEl.addEventListener('touchend', () => setTimeout(applySelection, 30));
    stemEl.addEventListener('click', e => {
      const mark = e.target.closest('mark.stem-hl');
      if (!mark) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return;
      removeQuestionHighlight(q.id, Number(mark.dataset.hlIdx));
      rerender();
    });
  }
}

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(LS_PROGRESS)) || {}; }
  catch (e) { return {}; }
}
function saveProgress(progress) {
  try { localStorage.setItem(LS_PROGRESS, JSON.stringify(progress)); }
  catch (e) { /* storage full/blocked — the score screen still shows */ }
}
function recordScore(key, correct, total) {
  const progress = loadProgress();
  const prev = progress[key] || {};
  const entry = prev;
  const date = new Date().toISOString();
  entry.last = { correct, total, date };
  if (!entry.best || correct / total > entry.best.correct / entry.best.total) {
    entry.best = { correct, total };
  }
  // Capped run history — powers the Score Trend chart in Analytics. Only
  // exam-simulation scores are recorded here (this is the only caller of
  // recordScore), so this never touches per-question attempt data.
  entry.history = (entry.history || []).concat([{ correct, total, date }]).slice(-20);
  progress[key] = entry;
  saveProgress(progress);
}
function getScore(key) {
  const progress = loadProgress();
  return progress[key] || null;
}

/* ── Attempt log (powers Analytics + Review Due) ─────────────────────── */
/* Ask the browser to keep this site's local storage (attempts, flags, scores) instead of clearing it under pressure;
   the hub's Sync panel also offers a backup file for people who don't use a PIN. */
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => { if (!p) navigator.storage.persist(); }); } catch (e) {}
function loadAttempts() {
  try { return JSON.parse(localStorage.getItem(LS_ATTEMPTS)) || []; }
  catch (e) { return []; }
}
// Origins usually allow about 5MB of localStorage, shared with flags, scores and
// snapshots. Trim the attempts payload as it nears 4–5MB, and again once the
// list is past 80% of the cap, so setItem rarely discovers the quota mid-answer.
const ATTEMPTS_BYTE_BUDGET = Math.floor(4.5 * 1024 * 1024);
const ATTEMPTS_PROACTIVE_COUNT = Math.floor(MAX_ATTEMPTS_STORED * 0.8);
// Dropped writes this page load. Two of them and we point at the hub Sync panel once.
let attemptWriteFailures = 0;
let attemptSyncNudgeShown = false;

function isQuotaError(e) {
  if (!e) return false;
  const name = String(e.name || '');
  // Chromium/Safari: QuotaExceededError (code 22). Firefox: NS_ERROR_DOM_QUOTA_REACHED (1014).
  if (name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' || name === 'QUOTA_EXCEEDED_ERR') return true;
  if (e.code === 22 || e.code === 1014) return true;
  return /quota/i.test(String(e.message || ''));
}
// Newest `keep` entries. Sort by time only when something is actually dropped, so a
// sync merge that interleaved devices still loses the oldest answers first.
function trimAttemptsOldest(list, keep) {
  const arr = Array.isArray(list) ? list : [];
  const n = Math.max(0, keep | 0);
  if (arr.length <= n) return arr.slice();
  const sorted = arr.slice().sort((a, b) => ((a && a.ts) || 0) - ((b && b.ts) || 0));
  return sorted.slice(sorted.length - n);
}
function attemptPayloadBytes(json) {
  // Browsers charge UTF-16: two bytes per code unit, key and value both.
  return (LS_ATTEMPTS.length + json.length) * 2;
}
function proactiveTrimAttempts(list) {
  let payload = trimAttemptsOldest(list, MAX_ATTEMPTS_STORED);
  if (payload.length > ATTEMPTS_PROACTIVE_COUNT) {
    payload = trimAttemptsOldest(payload, ATTEMPTS_PROACTIVE_COUNT);
  }
  let json = JSON.stringify(payload);
  if (attemptPayloadBytes(json) > ATTEMPTS_BYTE_BUDGET && payload.length > 1) {
    const ratio = ATTEMPTS_BYTE_BUDGET / attemptPayloadBytes(json);
    let keep = Math.max(1, Math.floor(payload.length * ratio * 0.9));
    if (keep >= payload.length) keep = Math.floor(payload.length / 2);
    payload = trimAttemptsOldest(payload, keep);
    json = JSON.stringify(payload);
    if (attemptPayloadBytes(json) > ATTEMPTS_BYTE_BUDGET && payload.length > 1) {
      payload = trimAttemptsOldest(payload, Math.floor(payload.length / 2));
    }
  }
  return payload;
}
function noteAttemptWriteFailure() {
  try {
    attemptWriteFailures += 1;
    showAttemptSaveToast();
    if (attemptWriteFailures >= 2) showAttemptSyncNudge();
  } catch (e) { /* the answer still stands */ }
}
function attemptNoticeHost() {
  if (!document.body) return null;
  let host = document.getElementById('attemptSaveNotices');
  if (!host) {
    host = document.createElement('div');
    host.id = 'attemptSaveNotices';
    host.className = 'save-notices';
    document.body.appendChild(host);
  }
  return host;
}
function showAttemptSaveToast() {
  const host = attemptNoticeHost();
  if (!host) return;
  let el = document.getElementById('attemptSaveToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'attemptSaveToast';
    el.className = 'save-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    host.prepend(el);
  }
  el.textContent = 'Progress save failed — free some space or use Sync backup';
  clearTimeout(showAttemptSaveToast._t);
  showAttemptSaveToast._t = setTimeout(() => {
    if (el.isConnected) el.remove();
    if (host.childElementCount === 0) host.remove();
  }, 6000);
}
function showAttemptSyncNudge() {
  if (attemptSyncNudgeShown) return;
  const host = attemptNoticeHost();
  if (!host) return;
  attemptSyncNudgeShown = true;
  const el = document.createElement('div');
  el.id = 'attemptSyncNudge';
  el.className = 'save-nudge';
  el.setAttribute('role', 'status');
  // Same panel the hub header's Sync link opens: PIN sync and the backup file.
  el.innerHTML = 'This browser isn’t saving answers. <a href="../index.html#sync">Open Sync / backup</a> on the hub and download your progress before the store fills again. <button type="button" class="save-nudge-x" aria-label="Dismiss">×</button>';
  host.appendChild(el);
  const x = el.querySelector('.save-nudge-x');
  if (x) x.addEventListener('click', () => {
    el.remove();
    if (host.childElementCount === 0) host.remove();
  });
}
function saveAttempts(list) {
  // Cap growth so localStorage never bloats over a semester of use.
  // Best-effort: a full or blocked store must not throw back into Confident / Guessed.
  let payload = trimAttemptsOldest(list, MAX_ATTEMPTS_STORED);
  try {
    payload = proactiveTrimAttempts(payload);
    localStorage.setItem(LS_ATTEMPTS, JSON.stringify(payload));
    return true;
  } catch (e) {
    // Trim harder — half the cap, or the oldest half, whichever keeps less — and retry once.
    let keep = Math.min(Math.floor(MAX_ATTEMPTS_STORED / 2), Math.floor(payload.length / 2));
    if (payload.length > 0 && keep < 1) keep = 1;
    let json;
    try { json = JSON.stringify(trimAttemptsOldest(payload, keep)); }
    catch (eJson) { noteAttemptWriteFailure(); return false; }
    try {
      if (isQuotaError(e)) {
        // QuotaExceeded (or the same under another name): free only the attempts
        // key, then write the shorter list. Leave flags, progress, settings and
        // practice/exam snapshots alone.
        const prev = localStorage.getItem(LS_ATTEMPTS);
        try { localStorage.removeItem(LS_ATTEMPTS); } catch (eRm) {}
        try {
          localStorage.setItem(LS_ATTEMPTS, json);
          return true;
        } catch (eSet) {
          try { if (prev != null) localStorage.setItem(LS_ATTEMPTS, prev); } catch (eBack) {}
          noteAttemptWriteFailure();
          return false;
        }
      }
      localStorage.setItem(LS_ATTEMPTS, json);
      return true;
    } catch (e2) {
      noteAttemptWriteFailure();
      return false;
    }
  }
}
function logAttempt(rec) {
  // Callers record the answer in memory first and re-render after. Persisting
  // is best-effort, and a throw here must not skip that re-render.
  try {
    const list = loadAttempts();
    list.push(rec);
    saveAttempts(list);
  } catch (e) {
    noteAttemptWriteFailure();
  }
  try { atlasNoteAnswer(rec); } catch (e) {}
}
/* ── Why did you miss it? ─────────────────────────────────────────────
   After a wrong answer, one tap tags the miss: didn't know it, misread the question,
   or second-guessed a right first instinct. The tag rides on that attempt (`why`), so
   it syncs with the rest of the attempt log and Analytics can show the pattern. */
const MISS_WHY = [['know', 'Didn’t know it'], ['misread', 'Misread the question'], ['doubt', 'Second-guessed myself']];
function tagMiss(qid, ts, why) {
  try {
    const list = loadAttempts();
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].id === qid && list[i].ts === ts) {
        if (why) list[i].why = why; else delete list[i].why;
        break;
      }
    }
    saveAttempts(list);
  } catch (e) {
    noteAttemptWriteFailure();
  }
}
function missWhyHtml(rec) {
  if (!rec || rec.correct || !rec.ts) return '';
  return `<div class="miss-why" role="group" aria-label="Why did you miss it?"><span class="mw-k">Why did you miss it?</span>${MISS_WHY.map(([k, l]) =>
    `<button class="mw-b${rec.why === k ? ' on' : ''}" data-why="${k}" aria-pressed="${rec.why === k}">${l}</button>`).join('')}</div>`;
}
function bindMissWhy(q, rec, rerender) {
  main.querySelectorAll('.mw-b').forEach(b => b.addEventListener('click', () => {
    rec.why = rec.why === b.dataset.why ? '' : b.dataset.why;
    tagMiss(q.id, rec.ts, rec.why);
    rerender();
  }));
}

/* ── Report a problem with a question ────────────────────────────────
   "Report" under a question opens a short form (what's wrong + an optional note). The
   report is written as its own document in the cloud project the PIN sync uses
   (syncs/QREPORT-<block>-<time>-<random>, no PIN or personal data). firestore.rules
   lets a client create or delete that exact id and does not let it list the collection;
   the owner reads reports in the Firebase console. Reports that can't be sent (offline)
   wait in this browser and go out the next time a block page opens. */
const REPORT_DB = { projectId: 'q-bank-cache', apiKey: 'AIzaSyAvYYQ5gAjcRN4W52ulCZ5nuA9BsuvNqN4' };   // the same project as sync.js
const LS_REPORTS = 'qbank_reports_v1';
const REPORT_WHY = [['key', 'The answer key is wrong'], ['explain', 'The explanation is wrong or unclear'],
  ['typo', 'Typo or confusing wording'], ['other', 'Something else']];
function loadReports() {
  try { return JSON.parse(localStorage.getItem(LS_REPORTS)) || []; } catch (e) { return []; }
}
function saveReports(list) {
  try { localStorage.setItem(LS_REPORTS, JSON.stringify(list.slice(-200))); } catch (e) {}
}
function reportedIds() {
  const dir = blockDirName();
  return new Set(loadReports().filter(r => r.block === dir).map(r => String(r.qid)));
}
function reportApiOrigin() {
  // Same localhost opt-in as sync.js / live.js. A normal visit never sets this.
  try {
    const host = location.hostname;
    const local = host === 'localhost' || host === '127.0.0.1' || host === '::1';
    if (local && (new URLSearchParams(location.search).get('emulator') === '1' || localStorage.getItem('qbank_firestore_emulator') === '1')) {
      if (new URLSearchParams(location.search).get('emulator') === '1') localStorage.setItem('qbank_firestore_emulator', '1');
      return `http://${host === '::1' ? '127.0.0.1' : host}:8080`;
    }
  } catch (e) {}
  return 'https://firestore.googleapis.com';
}
async function sendReport(r) {
  const id = `QREPORT-${r.block}-${r.ts}-${r.nonce}`;
  const url = `${reportApiOrigin()}/v1/projects/${REPORT_DB.projectId}/databases/(default)/documents/syncs/${encodeURIComponent(id)}?key=${REPORT_DB.apiKey}`;
  const s = v => ({ stringValue: String(v == null ? '' : v) });
  const fields = { kind: s('question-report'), block: s(r.block), qid: s(r.qid), reason: s(r.reason), note: s(r.note),
    exam: s(r.exam), sdl: s(r.sdl), picked: s(r.picked), stem: s((r.stem || '').slice(0, 160)), _createdAt: { timestampValue: new Date(r.ts).toISOString() } };
  const res = await fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields }) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  notifyReport(r);
}
/* the owner's phone gets a short push for every report that reaches the cloud (ntfy.sh; the topic is the owner's subscription).
   It names the block, the kind of problem and the student's note — the question itself stays in the cloud project (tools/reports.py) */
const REPORT_NTFY = 'https://ntfy.sh/ocom-qbank-reports-694865bbca43a1a4';
function notifyReport(r) {
  const why = (REPORT_WHY.find(w => w[0] === r.reason) || [, 'Something else'])[1];
  const note = (r.note || '').trim(), body = `New report on ${r.block}: ${why}` + (note ? `\n“${note.length > 300 ? note.slice(0, 299) + '…' : note}”` : '');
  fetch(REPORT_NTFY, { method: 'POST', body,
    headers: { Title: 'Q-bank report', Tags: 'triangular_flag_on_post' } }).catch(() => {});
}
function flushReports() {
  const list = loadReports(), waiting = list.filter(r => !r.sent);
  if (!waiting.length || !navigator.onLine) return;
  waiting.reduce((p, r) => p.then(() => sendReport(r).then(() => { r.sent = Date.now(); saveReports(list); }).catch(() => {})), Promise.resolve());
}
function reportBtnHtml(q) {
  const done = reportedIds().has(String(q.id));
  return `<button class="report-btn${done ? ' done' : ''}" id="reportBtn" title="Tell the site owner something is wrong with this question">${done ? '⚑ Reported' : '⚑ Report a problem'}</button>`;
}
function bindReportBtn(q, picked) {
  const btn = document.getElementById('reportBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const old = document.getElementById('reportForm');
    if (old) { old.remove(); return; }
    const form = document.createElement('div');
    form.className = 'report-form'; form.id = 'reportForm';
    form.innerHTML = `<p class="rf-h">What’s wrong with this question?</p>
      <div class="rf-why">${REPORT_WHY.map(([k, l], i) => `<label><input type="radio" name="rfWhy" value="${k}"${i ? '' : ' checked'}> ${l}</label>`).join('')}</div>
      <textarea id="rfNote" rows="3" maxlength="600" placeholder="Optional: what should it say? (a page or source helps)"></textarea>
      <div class="rf-row"><button class="btn" id="rfSend">Send report</button><button class="btn secondary" id="rfCancel">Cancel</button><span class="rf-msg" id="rfMsg"></span></div>`;
    btn.closest('.q-meta-row').insertAdjacentElement('afterend', form);
    form.querySelector('#rfCancel').addEventListener('click', () => form.remove());
    form.querySelector('#rfSend').addEventListener('click', () => {
      const r = { block: blockDirName(), qid: q.id, reason: (form.querySelector('input[name="rfWhy"]:checked') || {}).value || 'other',
        note: form.querySelector('#rfNote').value.trim(), exam: q.examNumber || (session && session.examNumber) || '',
        sdl: q.sdlNumber || (session && session.sdlNumber) || '', picked: picked || '', stem: q.stem || '',
        ts: Date.now(), nonce: Math.random().toString(36).slice(2, 8), sent: 0 };
      const list = loadReports(); list.push(r); saveReports(list);
      const msg = form.querySelector('#rfMsg'), send = form.querySelector('#rfSend');
      send.disabled = true; msg.textContent = 'Sending…';
      sendReport(r).then(() => { r.sent = Date.now(); saveReports(list); msg.textContent = 'Thanks — sent.'; })
        .catch(() => { msg.textContent = 'Saved — it will send when you’re back online.'; })
        .then(() => { btn.textContent = '⚑ Reported'; btn.classList.add('done'); setTimeout(() => form.remove(), 1600); });
    });
  });
}
setTimeout(flushReports, 4000);

function lastAttemptMap() {
  // Later entries overwrite earlier ones, so this reflects the most recent
  // outcome per question — a question you missed once but have since
  // answered correctly no longer counts as "missed."
  const list = loadAttempts();
  const map = {};
  list.forEach(a => { map[a.id] = a; });
  return map;
}

/* ── Settings (High-Yield Only mode) ─────────────────────────────────── */
function loadSettings() {
  const defaults = { hyOnly: false, examInstantFeedback: false };
  try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(LS_SETTINGS)) || {}); }
  catch (e) { return Object.assign({}, defaults); }
}
function saveSettings(s) {
  // sync.js keeps whichever device saved settings last. The stamp lives in
  // this JSON string, next to the toggles, so it doesn't need its own key.
  s.updatedAt = Date.now();
  localStorage.setItem(LS_SETTINGS, JSON.stringify(s));
}
// On unless the user has switched it off.
function wrongFlashEnabled() {
  try { return localStorage.getItem(LS_WRONG_FLASH) !== 'off'; }
  catch (e) { return true; }
}
function setWrongFlashEnabled(on) {
  try { localStorage.setItem(LS_WRONG_FLASH, on ? 'on' : 'off'); }
  catch (e) { /* non-fatal */ }
}

/* ── In-progress exam session snapshot (powers "Resume" on the home screen) ─
   Saved on every question transition/answer while an exam simulation is in
   progress, so a closed tab, accidental navigation, or refresh doesn't lose
   the run. Cleared as soon as the exam is submitted (or time runs out). */
function saveExamSessionSnapshot() {
  if (!session || session.mode !== 'exam' || session.submitted) return;
  try {
    localStorage.setItem(LS_EXAM_SESSION, JSON.stringify({
      examNumber: session.examNumber,
      isFinal: !!session.isFinal,
      presetId: session.presetId || null,
      splitId: session.splitId || null,
      timed: session.timed,
      totalSeconds: session.totalSeconds,
      deadlineAt: session.deadlineAt || null,
      // set while the Pause button is on; the time left is frozen (deadlineAt is stale then)
      paused: !!session.paused,
      pausedRemainingMs: session.paused && session.timed ? Math.max(0, session.deadlineAt - session.pausedAt) : null,
      questions: session.questions,
      index: session.index,
      answers: session.answers,
      timeSpentMs: session.timeSpentMs || [],
      savedAt: Date.now(),
    }));
  } catch (e) { /* storage full/blocked — resume just won't be offered */ }
}
function loadExamSessionSnapshot() {
  try { return JSON.parse(localStorage.getItem(LS_EXAM_SESSION)); }
  catch (e) { return null; }
}
function clearExamSessionSnapshot() {
  try { localStorage.removeItem(LS_EXAM_SESSION); }
  catch (e) { /* storage blocked — the submitted run is already in memory */ }
}

/* ── In-progress PRACTICE session snapshot (mirrors the exam one above) ──
   Solves the exact complaint that motivated this: an accidental refresh (or
   closed tab) mid-SDL used to lose all progress, forcing a full restart of
   the batch. Saved on every question render while a practice run is active,
   keyed by sdlNumber+scoreKey (so only one in-progress practice run is
   tracked at a time, same single-slot model as the exam snapshot). Cleared
   as soon as the batch is finished (Finish button) or explicitly discarded. */
function savePracticeSessionSnapshot() {
  if (!session || session.mode !== 'practice') return;
  try {
    localStorage.setItem(LS_PRACTICE_SESSION, JSON.stringify({
      sdlNumber: session.sdlNumber,
      examNumber: session.examNumber,
      scoreKey: session.scoreKey,
      isBloom: session.isBloom,
      trialBatch: session.trialBatch || 0,
      questions: session.questions,
      index: session.index,
      records: session.records,
      struck: session.struck || {},
      savedAt: Date.now(),
    }));
  } catch (e) { /* storage full/blocked — resume just won't be offered */ }
}
function loadPracticeSessionSnapshot() {
  try { return JSON.parse(localStorage.getItem(LS_PRACTICE_SESSION)); }
  catch (e) { return null; }
}
function clearPracticeSessionSnapshot() {
  try { localStorage.removeItem(LS_PRACTICE_SESSION); }
  catch (e) { /* storage blocked — finishing still leaves the batch */ }
}
// Maps a practice scoreKey (`sdl-N`, `sdl-N-b1`, `sdl-N-b2`, `sdl-N-b3`) back
// to the batch URL segment used to reach it via #practice/<sdl>/<batch> —
// the same derivation the Retry button already used inline; pulled out here
// so the new home-screen resume card can reuse it too.
function batchParamFromScoreKey(scoreKey) {
  return scoreKey.includes('-b') ? scoreKey.slice(-1) : 'all';
}
// Returns an SDL's questions filtered to high-yield-only if that mode is on.
function visibleQuestions(sdl) {
  const s = loadSettings();
  return s.hyOnly ? sdl.questions.filter(q => q.isHighYield) : sdl.questions;
}

/* ── Wrong-answer flash ───────────────────────────────────────────────── */
// A translucent-red screen wash plus an iMessage "Echo"-style burst: many copies
// of BOTH meme images launch from the centre in staggered waves, scatter across
// the viewport at random angles, sizes and rotations, then fade. Fires once per
// incorrect submission across every quiz mode (Practice, Flagged Review,
// Toughest-Questions Review, Exam Simulation with Instant Feedback on).
// Purely decorative — appended to <body> (not #main) so it survives the
// immediate innerHTML re-render that reveals the answer, pointer-events:none so
// it never blocks input, and it removes itself when the animation finishes.
const WRONG_FLASH_IMAGES = ['../shared/images/wrong-flash-1.png', '../shared/images/wrong-flash-2.png'];
const WRONG_FLASH_MS = 3000;     // total on-screen time
const ECHO_WAVES = 5;            // Echo arrives in bursts, not one even spray
const ECHO_PER_WAVE = 11;

// Warm the cache so the first wrong answer of a session is not the one that
// misses its own animation window. After the first screen: these two images are
// only shown on a wrong answer, and fetching them during boot competes with the
// scripts that draw that screen.
(function preloadWrongFlash() {
  const go = () => { try { WRONG_FLASH_IMAGES.forEach(src => { const i = new Image(); i.src = src; }); } catch (e) { /* non-fatal */ } };
  if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 });
  else setTimeout(go, 1200);
})();

function triggerWrongFlash() {
  if (!wrongFlashEnabled()) return;
  const overlay = document.createElement('div');
  overlay.className = 'wrong-flash-overlay';

  const wash = document.createElement('div');
  wash.className = 'wrong-flash-wash';
  overlay.appendChild(wash);

  // Honour a reduced-motion preference: keep the wash, skip the swarm.
  let reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  if (!reduced) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const reach = Math.hypot(vw, vh) / 2;
    const total = ECHO_WAVES * ECHO_PER_WAVE;
    for (let i = 0; i < total; i++) {
      const wave = Math.floor(i / ECHO_PER_WAVE);
      const img = document.createElement('img');
      img.className = 'wrong-flash-echo';
      img.src = WRONG_FLASH_IMAGES[i % WRONG_FLASH_IMAGES.length];   // alternate, so both appear
      img.alt = '';
      img.decoding = 'async';
      const angle = Math.random() * Math.PI * 2;
      const dist = reach * (0.18 + Math.random() * 0.92);
      const size = 64 + Math.random() * 104;
      img.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(0) + 'px');
      img.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(0) + 'px');
      img.style.setProperty('--rot', (Math.random() * 64 - 32).toFixed(1) + 'deg');
      img.style.setProperty('--sc', (0.72 + Math.random() * 0.55).toFixed(2));
      img.style.setProperty('--size', size.toFixed(0) + 'px');
      img.style.setProperty('--delay', (wave * 0.34 + Math.random() * 0.2).toFixed(2) + 's');
      img.style.setProperty('--dur', (1.25 + Math.random() * 0.55).toFixed(2) + 's');
      overlay.appendChild(img);
    }
  }

  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), WRONG_FLASH_MS + 250);
}

/* ── Utilities ────────────────────────────────────────────────────────── */
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* WHYNOT-BEGIN ── "Why not your answer" (m66) ─────────────────────────────
   After a miss, the explanation sentence that deals with the option the person picked is marked. Explanations
   answer every wrong option by its content (never its letter), so the picked option's words are matched against
   each sentence: tokens are lower-cased and lightly stemmed, stopwords dropped; a token counts for less when the
   key or the stem also has it, when other options share it, when many sentences carry it, or when most of the
   block's explanations use it; two-word phrases shared with the option add a bonus. A sentence must name the pick
   (one of its leading words, or a rare word only the pick has), and one that matches the key at least as well as
   the pick is about the key and is skipped. The best sentence is marked only when it covers enough of the pick and
   beats the runner-up clearly — otherwise nothing is marked (a wrong mark is worse than none). Measured m66 over all
   9,302 questions: 52% of wrong picks get a mark, 160 of 165 hand-checked marks right (97%). Pure functions, no
   DOM: atlas-review/batches/m66/highlight/tools/run_matcher.py cuts this block out of app.js and runs it in Chrome. */
const WN_STOP = new Set(('a an the and or nor but if then than that this these those there here of in on at to for from by with ' +
  'without within into onto over under about after before during between through as is are was were be been being it its ' +
  'their they them he she his her him we you your our not no do does did done doing can could would should may might must ' +
  'will shall has have had having which who whom whose what when where why how also only both either neither each every ' +
  'any all some such more most less least very much many other another same so too just instead rather while whereas ' +
  'because since though although however thus therefore hence one two first second patient patients likely best ' +
  'following answer option choice explain explains explanation cause causes caused finding findings would per via ' +
  'whether due given still even well usually often typically always never').split(' '));
const WN_ABBR = /(?:\b(?:e\.g|i\.e|vs|etc|approx|cf|al|Dr|Drs|St|Fig|Figs|No|Nos|ca|resp|incl|Mr|Mrs|Ms|Jr|Sr|Inc|Co|viz|Ch|Vol|pp|p|Eq|ref|Ref|sp|spp|var|subsp)|\b[A-Z])$/;
// Sentence ranges [start, end) over the original text: a split needs . ! or ? (plus any closing quote or bracket),
// whitespace, then a capital, a digit or an opening quote/bracket — and no abbreviation or lone initial before the stop
function wnSentences(text) {
  const out = [], re = /([.!?]+)["'”’)\]]*(\s+)(?=["'“‘(\[]?[A-Z0-9α-ωΑ-Ω])/g;
  let start = 0, m;
  while ((m = re.exec(text))) {
    const stop = m.index;
    if (m[1] === '.' && WN_ABBR.test(text.slice(Math.max(start, stop - 8), stop))) continue;
    const end = m.index + m[0].length - m[2].length;
    if (end > start) out.push([start, end]);
    start = m.index + m[0].length;
  }
  if (start < text.length && text.slice(start).trim()) out.push([start, text.replace(/\s+$/, '').length]);
  // leading whitespace never belongs to a sentence
  return out.map(([a, b]) => { while (a < b && /\s/.test(text[a])) a++; return [a, b]; }).filter(([a, b]) => b > a);
}
function wnStem(w) {
  if (/\d/.test(w)) return w;
  if (w.length > 4) {
    const r = w.replace(/(?:ational|ations|ation|ating|ated|ates|ically|ical|ally|ings|ing|edly|ed|ies|ness|ments|ment|ly|es|s)$/, '');
    if (r.length >= 3 && r !== w) w = r;
  }
  return w.length > 6 ? w.slice(0, 6) : w;
}
// Content tokens in order (stopwords out); numbers keep a decimal point and a trailing %
function wnTokens(s) {
  const t = String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .match(/[a-z0-9α-ωµ]+(?:\.\d+)?%?/g) || [];
  return t.filter(w => !WN_STOP.has(w) && (w.length > 1 || /\d/.test(w))).map(wnStem);
}
const WN_FLOOR = 0.3, WN_MIN = 1.0, WN_SOLE = 0.5, WN_HIGHF = 0.6, WN_LEAD = 1.6, WN_RARE = 0.75;
// An option's leading phrase (ATLAS_HEAD_SPLIT plus with/from/in/by): what an explanation names when it answers that option
const WN_HEAD_SPLIT = /[,;:(]| [—–-] | (?:which|because|since|due to|caused by|as|so|while|whereas|that|with|from|in|by) /i;
/* Corpus document frequency over a block's explanations: a word most explanations use ("requiring", "common")
   says little about which option a sentence answers. Built once per block. */
function wnIdf(questions) {
  const df = new Map(); let N = 0;
  (questions || []).forEach(q => { N++; new Set(wnTokens(q && q.explanation)).forEach(w => df.set(w, (df.get(w) || 0) + 1)); });
  return { N, df, cap: 0.55 * Math.log(N + 1) };
}
/* Scores every sentence of q.explanation for the picked option. `pickText` (optional) is the option's wording when it
   was answered (a later edit may have changed q.choices); `idf` is wnIdf() of the block, or null. */
function wnScore(q, pick, pickText, idf) {
  if (!q || !pick || pick === q.correct || !q.choices || !(pick in q.choices)) return null;
  if (Array.isArray(q.choices[pick]) || Array.isArray(q.choices[q.correct])) return null;   // grid choices: cells, not prose
  const text = String(q.explanation || '');
  const sents = wnSentences(text);
  if (sents.length < 2) return null;
  const sTok = sents.map(([a, b]) => wnTokens(text.slice(a, b)));
  const sSet = sTok.map(t => new Set(t));
  const sBig = sTok.map(t => new Set(t.slice(1).map((w, i) => t[i] + ' ' + w)));
  const df = new Map();
  sSet.forEach(s => s.forEach(w => df.set(w, (df.get(w) || 0) + 1)));
  const letters = Object.keys(q.choices);
  const raw = l => String(l === pick && pickText ? pickText : q.choices[l]);
  const opt = {};
  letters.forEach(l => { opt[l] = wnTokens(raw(l)); });
  const optN = new Map();
  letters.forEach(l => new Set(opt[l]).forEach(w => optN.set(w, (optN.get(w) || 0) + 1)));
  const stem = new Set(wnTokens(q.stem));
  // 0.2 (most explanations in the block use the word) .. 1 (a rare word)
  const rare = w => idf && idf.N > 20 ? Math.max(0.2, Math.min(1, Math.log((idf.N + 1) / ((idf.df.get(w) || 0) + 1)) / idf.cap)) : 1;
  // weight of token w for one option, measured against the rival option (the key for a pick, the pick for the key)
  const weight = (w, rival) => {
    let x = Math.min(1, 0.4 + w.length / 8) / (optN.get(w) || 1);
    if (rival.has(w)) x *= 0.3;
    if (stem.has(w)) x *= 0.5;
    const d = df.get(w) || 0;
    if (d > 1) x /= Math.sqrt(d);
    return x * rare(w);
  };
  const scorer = (l, rivalL) => {
    const toks = opt[l], rival = new Set(opt[rivalL]), uniq = [...new Set(toks)];
    const W = new Map(uniq.map(w => [w, weight(w, rival)]));
    const total = uniq.reduce((s, w) => s + W.get(w), 0) || 1;
    const bigs = toks.slice(1).map((w, i) => [toks[i] + ' ' + w, W.get(toks[i]) + W.get(w)]);
    return sents.map((_, i) => {
      let s = 0;
      uniq.forEach(w => { if (sSet[i].has(w)) s += W.get(w); });
      bigs.forEach(([b, bw]) => { if (sBig[i].has(b)) s += 0.5 * bw; });
      return { s, f: s / total };
    });
  };
  // anchors: the pick's own leading words (first 4 of its leading phrase) that the key and the stem don't share —
  // a sentence that answers this option names it; failing those, any word of the pick the key and stem lack
  const keyT = new Set(opt[q.correct]), own = w => !keyT.has(w) && !stem.has(w);
  const head = wnTokens(raw(pick).split(WN_HEAD_SPLIT)[0]).slice(0, 4).filter(own);
  let anchors = head.concat(opt[pick].filter(w => own(w) && optN.get(w) === 1 && w.length > 2 && rare(w) >= WN_RARE));
  if (!anchors.length) anchors = opt[pick].filter(own);
  if (!anchors.length) return null;
  const mine = scorer(pick, q.correct), key = scorer(q.correct, pick);
  const all = mine.map((m, i) => ({ i, s: m.s, f: m.f, k: key[i].f, a: anchors.some(w => sSet[i].has(w)) }));
  // a "Sources: ..." line names drugs and chapters but explains nothing
  const cite = i => /^(?:sources?|references?|refs?)\s*[:—–-]/i.test(text.slice(sents[i][0], sents[i][1]));
  return { sents, all, anchors, cand: all.filter(c => c.s > 0 && c.a && c.f > c.k && !cite(c.i)).sort((a, b) => b.s - a.s) };
}
/* The [start, end) of the sentence in q.explanation that explains why `pick` is wrong, or null when no sentence
   stands out — see wnScore for the arguments */
function whyNotRange(q, pick, pickText, idf) {
  // m67: a hand-checked label first — q.whyNot[letter] is the start of the sentence that answers that option
  // (atlas-review batches/m67/apply_whynot.py); it is skipped when the option was reworded since it was answered
  const lab = q.whyNot && q.whyNot[pick];
  if (lab && (!pickText || pickText === (q.choices || {})[pick])) {
    const e = String(q.explanation || ''), hit = wnSentences(e).find(([a, b]) => e.slice(a, b).startsWith(lab));
    if (hit) return hit;
    // a labelled sentence that starts lower-case ("hCG …") is not split off by wnSentences: from the label to its stop
    const i = e.indexOf(lab);
    if (i >= 0) { const x = /[.!?]+["'”’)\]]*(?=\s|$)/g; x.lastIndex = i + lab.length; const m = x.exec(e); return [i, m ? m.index + m[0].length : e.length]; }
  }
  const r = wnScore(q, pick, pickText, idf);
  if (!r || !r.cand.length) return null;
  const [best, next] = r.cand;
  if (!(best.f >= WN_FLOOR && best.s >= (next ? WN_MIN : WN_SOLE)) && !(best.f >= WN_HIGHF && best.s >= 0.2)) return null;
  if (next && best.s < WN_LEAD * next.s) return null;
  return r.sents[best.i];
}
/* WHYNOT-END */
/* The explanation box. After a miss (`pick` is not the key) the sentence that answers the picked option is marked
   (whyNotRange, above) and labelled "Why not your answer" in text, so the mark never rests on colour alone. `pickText`
   is the option's wording when it was answered (pickOf), if it has changed since. Nothing is marked when no sentence
   stands out, and the matcher can never break the page: any error just leaves the plain explanation. */
let WN_IDF = null;
function explanationHtml(q, pick, pickText) {
  const e = String((q && q.explanation) || '');
  let r = null;
  if (pick && q && pick !== q.correct) {
    try {
      let idf = WN_IDF;
      if (!idf && DATA && DATA.exams) {
        const all = [].concat(...DATA.exams.map(x => [].concat(...(x.sdls || []).map(s => s.questions || []))));
        // m66: kept once every part is in; until then (a split block still loading) the questions in so far
        if (allQuestionsLoaded()) idf = WN_IDF = wnIdf(all); else idf = wnIdf(all.filter(x => x.explanation != null));
      }
      r = whyNotRange(q, pick, pickText, idf);
    } catch (err) { r = null; }
  }
  const body = r ? `${escapeHtml(e.slice(0, r[0]))}<mark class="whynot"><span class="whynot-tag">Why not your answer</span> ${escapeHtml(e.slice(r[0], r[1]))}</mark>${escapeHtml(e.slice(r[1]))}`
    : escapeHtml(e);
  return `<div class="info-block explanation"><b>Explanation</b>${body}</div>`;
}
/* On a phone, bring a freshly marked sentence into view — only when it is off screen, gently, and at once under
   prefers-reduced-motion. Called right after an answer is shown, not on every re-render. */
function revealWhyNot() {
  const m = main && main.querySelector('mark.whynot');
  if (!m || !window.matchMedia || !window.matchMedia('(max-width: 700px)').matches) return;
  const r = m.getBoundingClientRect(), vh = window.innerHeight || document.documentElement.clientHeight;
  if (r.top >= 0 && r.bottom <= vh) return;
  let reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) {}
  m.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
}

/* ── Grid ("matrix") answer choices — PROTOTYPE ─────────────────────────
   Optional, backward-compatible: a question with
     grid: { headers: ['Serum Na⁺', 'Urine osmolality', 'ECF volume'] }
   stores each choice as an array of cell values, one per header
     choices: { A: ['↓', '↑', 'normal'], B: [...], ... }
   and is drawn as aligned rows under one header row. Questions without `grid`
   (every existing one) render exactly as before. Anything that needs plain text
   (results lists, study sheet, atlas matching, live sessions) goes through
   choiceText(), which joins the cells with ' / '. */
function isGridQ(q) {
  return !!(q && q.grid && Array.isArray(q.grid.headers) && q.grid.headers.length);
}
// Header i as plain text (drops soft hyphens, which only mark where a long header may break).
function gridHeaderText(q, i) {
  return String(q.grid.headers[i] == null ? '' : q.grid.headers[i]).replace(/\u00AD/g, '');
}
function choiceCells(q, letter) {
  const v = q && q.choices ? q.choices[letter] : null;
  if (Array.isArray(v)) return v.map(c => (c == null ? '' : String(c)));
  return v == null ? [] : String(v).split(' / ');
}
// Plain-text form of a choice. withHeaders: "Serum Na⁺ ↓ · Urine osmolality ↑ · …"
function choiceText(q, letter, withHeaders) {
  const v = q && q.choices ? q.choices[letter] : null;
  if (!Array.isArray(v)) return v == null ? '' : String(v);
  if (withHeaders && isGridQ(q)) return v.map((c, i) => `${gridHeaderText(q, i)} ${c}`.trim()).join(' · ');
  return v.join(' / ');
}
function choiceBodyHtml(q, letter) {
  if (!isGridQ(q)) return `<span>${escapeHtml(choiceText(q, letter))}</span>`;
  const cells = choiceCells(q, letter);
  const label = q.grid.headers.map((h, i) => `${gridHeaderText(q, i)}: ${cells[i] || ''}`).join('; ');
  return `<span class="grid-cells" aria-label="${escapeHtml(label)}">${q.grid.headers.map((h, i) =>
    gridCellHtml(cells[i])).join('')}</span>`;
}
// One cell. Arrow-only cells (↑ ↓ ↔ ↑↑ ↓↓) get .grid-arrow so the arrow is drawn
// large; 'normal' and short text values keep the regular cell size.
function gridCellHtml(c) {
  const t = String(c == null ? '' : c).trim();
  return /^[↑↓↔]{1,2}$/.test(t)
    ? `<span class="grid-cell is-arrow"><span class="grid-arrow">${t}</span></span>`
    : `<span class="grid-cell">${escapeHtml(t)}</span>`;
}
// Header row drawn above the choices; withStrike reserves the 🚫 column so cells line up.
function gridHeaderHtml(q, withStrike) {
  if (!isGridQ(q)) return '';
  return `<div class="choice-row grid-head" aria-hidden="true">
      <div class="grid-head-row"><span class="letter"></span><span class="grid-cells">${q.grid.headers.map(h =>
        `<span class="grid-cell">${escapeHtml(h)}</span>`).join('')}</span></div>${withStrike ? '<span class="strike-spacer"></span>' : ''}
    </div>`;
}
function choiceListOpen(q) {
  return isGridQ(q)
    ? `<div class="choice-list grid-choices" style="--grid-cols:${q.grid.headers.length}">`
    : '<div class="choice-list">';
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function findSdl(sdlNumber) {
  return SDL_INDEX.get(sdlNumber);
}

/* ── Question data: data.js, or split into parts (m66) ─────────────────
   A block page loads q/manifest.js (window.QUIZ_MANIFEST, built from data.js by tools/build-split.py): every exam and
   SDL with its title and, per question, only id, batch, objective and isHighYield — all the block home, the SDL lists,
   counts, progress, spaced-review counts and the exam / split / final builders read. The rest of each question (stem,
   choices, answer, explanation, …) is in q/<part>.<hash>.js, a few SDLs per file (`chunk` on each SDL says which).
   render() asks for the parts its screen needs (routeParts → needParts) and draws once they are in. Anything else
   waits until the browser is idle (prefetchParts, one part at a time, the exam on screen first) or until a screen
   that needs it is opened, then the block is saved for offline use (saveBlockOffline). A part is merged into the
   manifest's own question objects (Object.assign), so DATA keeps the data.js shape and each question stays one object.
   A page that loads data.js itself (window.QUIZ_DATA) has everything from the start: QPARTS stays null and every
   wait below is already over. */
const QDIR = 'q/';
let QPARTS = null;   // { names: [file], done: [bool], loading: [Promise], waits: [[parts, resolve]], focus: examNumber }
function allParts() { return QPARTS ? QPARTS.names.map((_, i) => i) : []; }
function partsForSdl(sdlNumber) {
  const f = findSdl(sdlNumber);
  return f && f.sdl.chunk != null ? [f.sdl.chunk] : [];
}
function partsForExam(examNumber) {
  const e = DATA.exams.find(x => x.examNumber === examNumber);
  return e ? e.sdls.filter(s => s.chunk != null).map(s => s.chunk) : [];
}
function partsForIds(ids) {
  const want = new Set(ids), out = new Set();
  DATA.exams.forEach(e => e.sdls.forEach(s => { if (s.chunk != null && s.questions.some(q => want.has(q.id))) out.add(s.chunk); }));
  return [...out];
}
function partsDone(list) { return !QPARTS || list.every(i => QPARTS.done[i]); }
function allQuestionsLoaded() { return partsDone(allParts()); }
/* Load part i now (once; a failed load can be tried again) and merge it into DATA. */
function loadPart(i) {
  if (!QPARTS || QPARTS.done[i]) return Promise.resolve();
  if (QPARTS.loading[i]) return QPARTS.loading[i];
  const name = QPARTS.names[i];
  return (QPARTS.loading[i] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = QDIR + name;
    s.async = true;
    s.onload = () => {
      s.remove();
      const part = window.QUIZ_CHUNKS && window.QUIZ_CHUNKS[name];
      if (!part) { QPARTS.loading[i] = null; reject(new Error(name + ' did not load')); return; }
      delete window.QUIZ_CHUNKS[name];
      Object.keys(part).forEach(n => {
        const f = findSdl(Number(n));
        if (!f) return;
        const have = f.sdl.questions;
        part[n].forEach((q, k) => {
          const stub = have[k] && have[k].id === q.id ? have[k] : have.find(x => x.id === q.id);
          if (stub) Object.assign(stub, q);
        });
      });
      QPARTS.done[i] = true;
      QPARTS.waits = QPARTS.waits.filter(([list, res]) => partsDone(list) ? (res(), false) : true);
      resolve();
    };
    s.onerror = () => { s.remove(); QPARTS.loading[i] = null; reject(new Error('Could not load ' + name)); };
    document.head.appendChild(s);
  }));
}
/* The parts in `list` that are not in yet, loaded now: a Promise, or null when there is nothing to wait for. */
function needParts(list) {
  const todo = [...new Set(list)].filter(i => !partsDone([i]));
  return todo.length ? Promise.all(todo.map(loadPart)) : null;
}
/* Settles once every part in `list` is in, without loading anything itself (the background load brings them). */
function whenParts(list) {
  return partsDone(list) ? Promise.resolve() : new Promise(res => QPARTS.waits.push([list, res]));
}
function whenAllQuestions() { return whenParts(allParts()); }
function loadAllQuestions() { return needParts(allParts()) || Promise.resolve(); }   // tests, and the final-preset cards
/* What each screen needs before it can draw (render). The block home and the SDL lists need nothing: their extras that
   read question text (atlas map accuracy, "Exam N in the atlas") fill in once the background load brings it. */
const ROUTES_ALL = ['examsetup', 'final-examsetup', 'split', 'exam', 'flagged', 'review', 'toughest', 'analytics', 'whymiss',
  'studysheet', 'atlas', 'atlasmap', 'atlascards', 'weakmix'];
function routeParts(parts) {
  if (!QPARTS) return [];
  const n = parseInt(parts[1], 10);
  const f = Number.isFinite(n) && ['practice', 'sdlcards', 'sdlmissed', 'sdlwrong', 'obj'].includes(parts[0]) ? findSdl(n) : null;
  QPARTS.focus = parts[0] === 'exam-sdls' || parts[0] === 'examwrong' || parts[0] === 'exammissed' ? n : f ? f.examNumber : QPARTS.focus;
  if (f) return partsForSdl(n);
  if (parts[0] === 'examwrong' || parts[0] === 'exammissed') return partsForExam(n);
  if (parts[0] === 'q' && parts[1]) return partsForIds([decodeURIComponent(parts[1])]);
  if (parts[0] === 'spaced') return partsForIds(spacedDueQuestions(parts[1] === 'exam' ? parseInt(parts[2], 10) : null).qs.map(q => q.id));
  if (parts[0] === 'resume-exam') {
    const snap = loadExamSessionSnapshot();
    return snap && Array.isArray(snap.questions) ? partsForIds(snap.questions.map(q => q && q.id)) : [];
  }
  return ROUTES_ALL.includes(parts[0]) ? allParts() : [];
}
/* The rest of the block, after whatever is on screen: one part at a time once the browser is idle, the exam on
   screen first, until all are in; then the block is saved for offline use. needParts loads a part immediately when
   a screen is opened that needs it, and does not wait for this. A failed part stops it until the connection is back. */
let PREFETCHING = false;
function prefetchParts() {
  if (!QPARTS || PREFETCHING) return;
  const next = () => {
    const left = allParts().filter(i => !QPARTS.done[i]);
    if (!left.length) { PREFETCHING = false; saveBlockOffline(); return; }
    const mine = QPARTS.focus != null ? partsForExam(QPARTS.focus).filter(i => left.includes(i)) : [];
    const pick = (mine.length ? mine : left).find(i => !QPARTS.loading[i]);
    if (pick == null) {
      Promise.all(left.map(i => QPARTS.loading[i]).filter(Boolean)).then(next, () => { PREFETCHING = false; });
      return;
    }
    loadPart(pick).then(next, () => { PREFETCHING = false; });
  };
  PREFETCHING = true;
  if (window.requestIdleCallback) requestIdleCallback(() => next(), { timeout: 1500 });
  else setTimeout(next, 800);
}
window.addEventListener('online', prefetchParts);
/* After every part is in: the page, its manifest and its parts go into the service worker's cache ('qhub-v3', as in
   sw.js), so the block works without signal after this one visit — sw.js saves what passes through it, but on a first
   visit the page and the first parts arrive before it is running. Parts of older builds are dropped. */
function saveBlockOffline() {
  if (!QPARTS || !('caches' in window) || !navigator.serviceWorker || !/^https?:$/.test(location.protocol)) return;
  const abs = u => new URL(u, location.href).href;
  const keep = new Set([QDIR + 'manifest.js', QDIR + 'atlas-terms.js'].concat(QPARTS.names.map(n => QDIR + n)).map(abs));
  navigator.serviceWorker.ready.then(() => caches.open('qhub-v3')).then(async c => {
    for (const url of [location.href.split('#')[0]].concat([...keep])) {
      if (!(await c.match(url, { ignoreSearch: true }))) await c.add(url);
    }
    const dir = abs(QDIR);
    for (const k of await c.keys()) if (k.url.startsWith(dir) && !keep.has(k.url.split('?')[0])) await c.delete(k);
  }).catch(() => {});
}

function allQuestionsForExam(examNumber) {
  // Excludes the opt-in batches (isTrialQ: batch 3, Bloom Batch / nephro short-stem trial,
  // batch 4 where QUIZ_CONFIG.batch4 exists, and batch 5 textbook where batch5 exists) — not part of
  // the standard question pool used for exam totals, Full Exam Simulation, or the
  // Custom Exam Builder's current/prior blend. Also respects High-Yield Only mode.
  const settings = loadSettings();
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) return [];
  let qs = [];
  exam.sdls.forEach(sdl => {
    sdl.questions.forEach(q => {
      if (isTrialQ(q)) return;
      if (settings.hyOnly && !q.isHighYield) return;
      qs.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title }));
    });
  });
  return qs;
}

// Pools every question from every exam block BEFORE examNumber — not just the single
// immediately-preceding exam. Real exam structure carries "prior weeks" content forward
// from any earlier week, not specifically the last exam's content, so the Custom Exam
// Builder's 30% "prior" bucket must be able to draw from Exam 1, Exam 2, etc., all the way
// up to (but not including) the exam currently being built. Each returned question keeps
// track of which exam it actually came from via `_srcExam`, since a single "prior" bucket
// can now legitimately span multiple different source exams at once.
function allQuestionsForExamsBefore(examNumber) {
  let qs = [];
  DATA.exams.forEach(e => {
    if (e.examNumber < examNumber) {
      qs = qs.concat(allQuestionsForExam(e.examNumber).map(q => Object.assign({}, q, { _srcExam: e.examNumber })));
    }
  });
  return qs;
}

function formatTime(seconds) {
  seconds = Math.max(0, Math.round(seconds));
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function findQuestionById(id) {
  for (const exam of DATA.exams) {
    for (const sdl of exam.sdls) {
      for (const q of sdl.questions) {
        if (q.id === id) return Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: exam.examNumber });
      }
    }
  }
  return null;
}

// Answers synced from another device arrive without their SDL title and
// objective text (sync.js leaves them out of the cloud copy to stay under
// Firestore's document size limit), so Analytics looks them up here.
function sdlTitleFor(sdlNumber) {
  const found = findSdl(sdlNumber);
  return found ? found.sdl.title : `SDL ${sdlNumber}`;
}
let OBJECTIVE_LABELS = null; // "sdlNumber-objective" -> objectiveLabel, built on first use (once every part is in, m66)
function objectiveLabelFor(sdlNumber, objective) {
  if (!OBJECTIVE_LABELS) {
    const labels = new Map();
    DATA.exams.forEach(e => e.sdls.forEach(sdl => sdl.questions.forEach(q => {
      const key = `${sdl.sdlNumber}-${q.objective}`;
      if (q.objectiveLabel && !labels.has(key)) labels.set(key, q.objectiveLabel);
    })));
    if (!allQuestionsLoaded()) return labels.get(`${sdlNumber}-${objective}`) || '';
    OBJECTIVE_LABELS = labels;
  }
  return OBJECTIVE_LABELS.get(`${sdlNumber}-${objective}`) || '';
}

// Tiny dependency-free sparkline — just enough to show a score trend inline.
function sparklineSvg(values, width, height) {
  width = width || 130; height = height || 30;
  if (values.length < 2) return '';
  const stepX = width / (values.length - 1);
  const y = (v) => height - (Math.max(0, Math.min(100, v)) / 100) * height;
  const points = values.map((v, i) => `${(i * stepX).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const lastX = ((values.length - 1) * stepX).toFixed(1);
  const lastY = y(values[values.length - 1]).toFixed(1);
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="display:block; overflow:visible;">
    <polyline points="${points}" fill="none" stroke="var(--navy)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${lastX}" cy="${lastY}" r="3" fill="var(--navy)"/>
  </svg>`;
}

/* ── Router ───────────────────────────────────────────────────────────── */
function setRoute(hash) {
  window.location.hash = hash;
}

window.addEventListener('hashchange', render);

function render() {
  // Guard: leaving an active timed exam mid-way just abandons the timer.
  if (session && session.timerId && !window.location.hash.startsWith('#exam/') && !window.location.hash.startsWith('#resume-exam')) {
    clearInterval(session.timerId);
  }
  const hash = window.location.hash.replace(/^#/, '');
  const parts = hash.split('/').filter(Boolean);

  homeBtn.hidden = parts.length === 0;
  main.dataset.view = parts.length === 0 ? 'home' : (parts[0] === 'practice' && parts[2]) ? 'practice-q' : parts[0];
  // a new screen starts at the top (the block home is long now)
  if (render.lastHash !== undefined && render.lastHash !== hash) window.scrollTo(0, 0);
  render.lastHash = hash;

  // m66: a screen that shows questions waits for the part files holding them (routeParts), then draws
  const wait = needParts(routeParts(parts));
  if (wait) {
    main.innerHTML = '<p class="loading">Loading questions…</p>';
    const still = () => window.location.hash.replace(/^#/, '') === hash;
    wait.then(() => { if (still()) render(); }, err => {
      if (!still()) return;
      main.innerHTML = `<p class="empty-state">Could not load these questions (${escapeHtml(err.message)}). Check your connection, then
        <button type="button" class="btn secondary" id="retryLoad">Try again</button></p>`;
      document.getElementById('retryLoad').addEventListener('click', render);
    });
    return;
  }

  if (parts.length === 0) {
    renderHome();
  } else if (parts[0] === 'exam-sdls' && parts[1]) {
    renderExamSdlList(parseInt(parts[1], 10));
  } else if (parts[0] === 'practice' && parts[1] && !parts[2]) {
    renderBatchPicker(parseInt(parts[1], 10));
  } else if (parts[0] === 'practice' && parts[1] && parts[2]) {
    // A trailing /new segment (used by the Retry/Choose-Different-Batch
    // buttons) forces a fresh session even if a matching in-progress
    // snapshot exists — otherwise Retry would just resume the old one.
    renderPracticeStart(parseInt(parts[1], 10), parts[2], parts[3] === 'new');
  } else if (parts[0] === 'examsetup' && parts[1]) {
    renderExamSetup(parseInt(parts[1], 10));
  } else if (parts[0] === 'final-examsetup') {
    renderFinalExamSetup();
  } else if (parts[0] === 'split' && parts[1]) {
    renderSplitSetup(decodeURIComponent(parts[1]));
  } else if (parts[0] === 'resume-exam') {
    resumeExamSession();
  } else if (parts[0] === 'exam' && parts[1]) {
    renderExamSimStart(parseInt(parts[1], 10));
  } else if (parts[0] === 'flagged') {
    renderFlaggedReview();
  } else if (parts[0] === 'review') {
    renderReviewQueue();
  } else if (parts[0] === 'toughest') {
    renderToughestQueue();
  } else if (parts[0] === 'analytics') {
    renderAnalytics();
  } else if (parts[0] === 'whymiss' && parts[1]) {
    renderWhyMissQueue(parts[1]);
  } else if (parts[0] === 'studysheet') {
    renderStudySheet();
  } else if (parts[0] === 'atlas' && parts[1]) {
    renderAtlasPractice(decodeURIComponent(parts[1]), parts[2] === 'missed');
  } else if (parts[0] === 'atlasmap' && parts[1]) {
    renderAtlasMapPractice(decodeURIComponent(parts[1]), parts[2] === 'missed', parts[2] === 'quick');
  } else if (parts[0] === 'atlascards' && parts[1]) {
    renderAtlasCardsPractice(decodeURIComponent(parts[1]).split(','), parts[2] ? decodeURIComponent(parts[2]) : '');
  } else if (parts[0] === 'sdlcards' && parts[1]) {
    renderSdlCards(parseInt(parts[1], 10));
  } else if (parts[0] === 'sdlmissed' && parts[1]) {
    renderSdlMissed(parseInt(parts[1], 10));
  } else if (parts[0] === 'sdlwrong' && parts[1]) {
    renderSdlWrong(parseInt(parts[1], 10));
  } else if (parts[0] === 'examwrong' && parts[1]) {
    renderExamWrong(parseInt(parts[1], 10));
  } else if (parts[0] === 'exammissed' && parts[1]) {
    renderExamMissed(parseInt(parts[1], 10));
  } else if (parts[0] === 'spaced') {
    renderSpacedRun(parts[1], parts[2]);
  } else if (parts[0] === 'obj' && parts[1] && parts[2] != null) {   // m67: one objective, from the hub's Weak spots
    renderObjectiveRun(parseInt(parts[1], 10), decodeURIComponent(parts[2]));
  } else if (parts[0] === 'weakmix') {               // m67: the block's weak objectives in one run
    renderWeakMix();
  } else if (parts[0] === 'spaced-hub') {
    leaveToHub(); return;
  } else if (parts[0] === 'q' && parts[1]) {          // m66: one question, from the hub's question search
    renderOneQuestion(decodeURIComponent(parts[1]));
  } else if (parts[0] === 'study-back') {
    const from = new URLSearchParams(location.search).get('study');
    location.replace('../resources/study.html#' + (from || 'library')); return;
  } else if (parts[0] === 'qsearch-hub') {            // m66: back to the hub's search results
    window.location.replace('../index.html#qsearch'); return;
  } else {
    renderHome();
  }
  rememberPlace(parts);
}

/* "Continue where you left off" on the hub: the last place you were in a block is kept on
   this device ('qhub-last': block folder and title, the hash, a label, the time). The hub
   reads it — and, for SDL practice, that block's saved session — to link straight back. */
function rememberPlace(parts) {
  const save = label => { try { localStorage.setItem('qhub-last', JSON.stringify({ dir: blockDirName(), title: QUIZ_CONFIG.title,
    hash: window.location.hash, label, at: Date.now() })); } catch (e) {} };
  if (parts[0] === 'practice' && parts[1] && parts[2]) {
    const f = findSdl(parseInt(parts[1], 10)); if (f) save(f.sdl.title);
  } else if (parts[0] === 'exam-sdls' && parts[1]) save(examLabel(parts[1]) + ' — SDL list');
  else if (parts[0] === 'review') save('Review: missed & flagged');
  else if (parts[0] === 'flagged') save('Flagged questions');
  else if (parts[0] === 'toughest') save('Toughest questions');
  else if ((parts[0] === 'sdlcards' || parts[0] === 'sdlmissed' || parts[0] === 'sdlwrong') && parts[1]) {
    const f = findSdl(parseInt(parts[1], 10));
    if (f) save((parts[0] === 'sdlcards' ? 'Atlas cards: ' : parts[0] === 'sdlwrong' ? 'Review misses: ' : 'Your misses: ') + f.sdl.title);
  }
  else if ((parts[0] === 'examwrong' || parts[0] === 'exammissed') && parts[1] && DATA && DATA.exams.some(e => e.examNumber === parseInt(parts[1], 10)))
    save((parts[0] === 'examwrong' ? 'Review misses: ' : 'Your misses: ') + examLabel(parts[1]));
  else if (parts[0] === 'spaced') save('Spaced review — due today');
  else if (parts[0] === 'atlascards' && parts[1]) save('Atlas practice: ' + (parts[2] ? decodeURIComponent(parts[2]) : 'a graph'));
  else if ((parts[0] === 'atlas' || parts[0] === 'atlasmap') && parts[1]) {
    const id = decodeURIComponent(parts[1]), route = window.location.hash, miss = parts[2] === 'missed' ? ' — your misses' : '';
    ATLAS_READY.then(() => {
      if (window.location.hash !== route) return;
      const name = parts[0] === 'atlasmap' ? (ATLAS_MAPS && ATLAS_MAPS[id] ? ATLAS_MAPS[id][0] : id)
        : ((ATLAS_INDEX && (ATLAS_INDEX.find(c => c.id === id) || {}).n) || id);
      save('Atlas practice: ' + name + miss);
    });
  }
}
/* Questions you got wrong on your latest try, from a list of linked questions. */
/* The choice a student picked rides on the attempt: its letter and its text (first 90 characters; misses only), so "Your answer"
   on a later review still reads right if the question's letters are reshuffled. */
function pickOf(q, letter) {
  if (!letter || letter === q.correct) return {};   // only misses carry it (keeps the synced log small)
  return { pick: letter, pickT: String(choiceText(q, letter, true) || '').slice(0, 90) };
}
function onlyMissed(qs, last) {
  last = last || lastAttemptMap();
  return qs.filter(q => last[q.id] && !last[q.id].correct);
}
/* An exam's misses, SDL by SDL in the exam's SDL order: [{sdl, qs}] for each SDL with at least one. Same rule as an SDL
   row's "Review N missed" (latest try wrong; every question in sdl.questions, trial batches included), one attempt-log read. */
function examMissedGroups(exam, last) {
  last = last || lastAttemptMap();
  return exam.sdls.map(sdl => ({ sdl, qs: onlyMissed(sdl.questions, last) })).filter(g => g.qs.length);
}

homeBtn.addEventListener('click', () => setRoute(''));

/* ── Home screen ──────────────────────────────────────────────────────── */
/* "Maps for this block" on the block home: the atlas maps whose cards this block's
   questions link to most (counts from resources/atlas-practice.js, built by
   tools/build-atlas.py), each with a link to the map and a Practice button that runs
   those questions here (#atlasmap/<map id>). Loads lazily; absent data shows nothing. */
let ATLAS_PRACTICE_READY = null;
function loadAtlasPractice() {
  if (ATLAS_PRACTICE_READY) return ATLAS_PRACTICE_READY;
  ATLAS_PRACTICE_READY = new Promise(resolve => {
    if (window.ATLAS_PRACTICE) return resolve(window.ATLAS_PRACTICE);
    if (!APP_SRC) return resolve(null);
    const s = document.createElement('script');
    s.src = new URL('../resources/atlas-practice.js', APP_SRC).href;
    s.async = true;
    s.onload = () => resolve(window.ATLAS_PRACTICE || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return ATLAS_PRACTICE_READY;
}
function blockDirName() {
  const parts = location.pathname.split('/').filter(Boolean);
  if (parts.length && /\.html?$/i.test(parts[parts.length - 1])) parts.pop();
  return parts.length ? decodeURIComponent(parts[parts.length - 1]) : '';
}
/* Your accuracy per map: each question you have answered in this block counts toward
   every map holding one of its linked atlas cards (the same rule the map's Practice run
   uses), scored on your latest try. Linked cards are worked out once per question per
   page load. */
const ATLAS_Q_CARDS = new Map();
function atlasMapAccuracy() {
  const cardMaps = {};
  Object.keys(ATLAS_MAPS || {}).forEach(m => (ATLAS_MAPS[m][1] || []).forEach(c => { (cardMaps[c] = cardMaps[c] || []).push(m); }));
  const acc = {};
  const last = lastAttemptMap();
  Object.keys(last).forEach(id => {
    const q = questionById(id);
    if (!q) return;
    if (!ATLAS_Q_CARDS.has(id)) ATLAS_Q_CARDS.set(id, atlasLinksFor(q).map(c => c.id));
    const maps = new Set();
    ATLAS_Q_CARDS.get(id).forEach(c => (cardMaps[c] || []).forEach(m => maps.add(m)));
    maps.forEach(m => { const a = acc[m] = acc[m] || { n: 0, ok: 0 }; a.n++; if (last[id].correct) a.ok++; });
  });
  return acc;
}
const AMAP_MIN = 3;   // answers on a map before it is ranked by accuracy
function fillAtlasMapsHome() {
  const el = document.getElementById('atlasMapsHome');
  if (!el || !ATLAS_URL) return;
  // the accuracy reads each answered question's linked cards: wait for every question (m66, the background load)
  Promise.all([ATLAS_READY, loadAtlasPractice(), whenAllQuestions()]).then(([, P]) => {
    if (!document.body.contains(el) || !P || !P.maps || !ATLAS_MAPS) return;
    const bi = (P.blocks || []).findIndex(b => b[0] === blockDirName());
    if (bi < 0) return;
    const acc = atlasMapAccuracy();
    const pct = a => a.ok / a.n;
    const ranked = id => !!(acc[id] && acc[id].n >= AMAP_MIN);
    // Weakest first among maps you have answered enough of; the rest by question count.
    const rows = Object.keys(P.maps).map(id => [id, ((P.maps[id] || []).find(x => x[0] === bi) || [0, 0])[1]])
      .filter(([id, n]) => n > 0 && ATLAS_MAPS[id])
      .sort((a, b) => (ranked(b[0]) - ranked(a[0]))
        || (ranked(a[0]) ? pct(acc[a[0]]) - pct(acc[b[0]]) || acc[b[0]].n - acc[a[0]].n : 0)
        || b[1] - a[1] || ATLAS_MAPS[a[0]][0].localeCompare(ATLAS_MAPS[b[0]][0]));
    if (!rows.length) return;
    const most = Math.max(1, ...rows.map(r => r[1]));
    const row = ([id, n]) => {
      const a = acc[id], p = a ? Math.round(100 * pct(a)) : 0;
      const chip = a ? `<span class="amap-acc ${p < 60 ? 'lo' : p < 80 ? 'mid' : 'hi'}" title="Your latest try on ${a.n} of this map’s questions">${a.ok}/${a.n} · ${p}%</span>` : '';
      return `<li class="amap-row">
        <a class="amap-name" href="${ATLAS_URL}#${encodeURIComponent(id)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[id][0])}</a>
        <span class="amap-bar" aria-hidden="true"><i style="width:${Math.round(100 * n / most)}%"></i></span>
        ${chip}<span class="amap-n">${n} question${n === 1 ? '' : 's'}</span>
        ${a && a.n > a.ok ? `<a class="amap-go amap-miss" href="#atlasmap/${encodeURIComponent(id)}/missed" title="Run only the questions you missed on your latest try">Redo ${a.n - a.ok} missed</a>` : ''}
        <a class="amap-go open" href="${ATLAS_URL}#${encodeURIComponent(id)}" target="_blank" rel="noopener">Open map</a>
        <a class="amap-go" href="#atlasmap/${encodeURIComponent(id)}">Practice</a></li>`;
    };
    const anyRanked = rows.some(r => ranked(r[0]));
    const top = rows.slice(0, 8), rest = rows.slice(8);
    el.innerHTML = `<section class="bsec atlas-sec" aria-labelledby="amapH"><div class="sec-head"><h2 class="sec-h" id="amapH">This block in the Lesion Atlas</h2>
      <a href="${ATLAS_URL}" target="_blank" rel="noopener">Open the atlas →</a></div>
      <p class="amap-note">${anyRanked
        ? `Your weakest maps first — ranked by your latest answer to each question linked to the map, once you have answered ${AMAP_MIN}. The rest follow by how many of this block’s questions link to them.`
        : 'Lesion Atlas maps ranked by how many of this block’s questions link to their cards. Once you answer a few questions, your weakest maps move to the top.'} Open a map, or practice its questions here.</p>
      <ul class="amap-list">${top.map(row).join('')}</ul>
      ${rest.length ? `<details class="amap-more"><summary>All ${rows.length} maps</summary><ul class="amap-list">${rest.map(row).join('')}</ul></details>` : ''}</section>`;
  });
}

/* "Moving maps for this block" on the block home: the atlas's moving maps whose cards this block's questions
   link to most (counts from atlas-practice.js), each with the switches this block tests most — a switch link
   opens the map with it on (#<map>/~<switch>:<option>) — and a Practice button (#atlasmap/<map>). */
function fillAtlasMovesHome() {
  const el = document.getElementById('atlasMovesHome');
  const hero = document.getElementById('atlasMovesHero');
  // no card is coming: drop the reserved box. Only this home's own hero — a newer visit has its own.
  const dropHero = () => { if (hero && hero.isConnected) hero.classList.add('no-moves'); };
  if (!el || !ATLAS_URL) { dropHero(); return; }
  Promise.all([ATLAS_READY, loadAtlasPractice()]).then(([, P]) => {
    if (!el.isConnected) return;
    if (!P || !P.maps || !ATLAS_MOVES || !ATLAS_MAPS) { dropHero(); return; }
    const bi = (P.blocks || []).findIndex(b => b[0] === blockDirName());
    if (bi < 0) { dropHero(); return; }
    const nOf = (rows) => ((rows || []).find(x => x[0] === bi) || [0, 0])[1];
    const moving = [...new Set(ATLAS_MOVES.map(x => x[0]))].filter(v => ATLAS_MAPS[v]);
    const rows = moving.map(v => [v, nOf(P.maps[v])]).filter(([, n]) => n > 0)
      .sort((a, b) => b[1] - a[1] || ATLAS_MAPS[a[0]][0].localeCompare(ATLAS_MAPS[b[0]][0]));
    if (!rows.length) { dropHero(); return; }
    let named = {}; try { named = (JSON.parse(localStorage.getItem('mla-progress') || '{}') || {}).nit || {}; } catch (e) {}   // Name-it scores, saved by the atlas
    const open = (v, sw) => `${ATLAS_URL}#${encodeURIComponent(v)}${sw ? '/~' + sw.split(':').map(encodeURIComponent).join(':') : ''}`;
    const tile = ([v, n]) => {
      const sws = ATLAS_MOVES.filter(x => x[0] === v && x[1])
        .map(x => [x, x[4].reduce((t, c) => t + nOf(P.cards && P.cards[c]), 0)]).filter(([, k]) => k > 0)
        .sort((a, b) => b[1] - a[1]).slice(0, 3);
      return `<div class="gtile mtile"><a class="gt-name" href="${open(v)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[v][0])}</a>
        <span class="gt-meta">${n} question${n === 1 ? '' : 's'} in this block${named[v] && named[v][1] ? ` · Name it ${named[v][0]}/${named[v][1]}` : ''}</span>
        ${sws.length ? `<span class="mt-sw">${sws.map(([x, k]) => `<a href="${open(v, x[1])}" target="_blank" rel="noopener" title="${k} question${k === 1 ? '' : 's'} here">${escapeHtml(x[2])}</a>`).join('')}</span>` : MOVE_GLYPH}
        <span class="gt-links"><a href="${open(v)}" target="_blank" rel="noopener">Open map</a><a href="#atlasmap/${encodeURIComponent(v)}">Practice</a></span></div>`;
    };
    const top = rows.slice(0, 6), rest = rows.slice(6);
    const hero = document.getElementById('atlasMovesHero');
    if (hero) {
      const item = ([v, n]) => {
        const sws = ATLAS_MOVES.filter(x => x[0] === v && x[1])
          .map(x => [x, x[4].reduce((t, c) => t + nOf(P.cards && P.cards[c]), 0)]).filter(([, k]) => k > 0)
          .sort((a, b) => b[1] - a[1]).slice(0, 2);
        return `<li><a class="mh-name" href="${open(v)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[v][0])}</a>
          <span class="bh-meta">${n} question${n === 1 ? '' : 's'} here${named[v] && named[v][1] ? ` · Name it ${named[v][0]}/${named[v][1]}` : ''}</span>
          ${sws.length ? `<span class="mt-sw">${sws.map(([x]) => `<a href="${open(v, x[1])}" target="_blank" rel="noopener">${escapeHtml(x[2])}</a>`).join('')}</span>` : ''}</li>`;
      };
      hero.innerHTML = `<div class="bh-card static mhero">
        <span class="kicker">Moving maps for this block</span>
        <ul class="mh-list">${rows.slice(0, 3).map(item).join('')}</ul>
        <span class="bh-actions"><a class="btn" href="${ATLAS_URL}#quiz/moving" target="_blank" rel="noopener">Moving-map mix</a>${rows.length > 3 ? `<button type="button" class="btn secondary" id="mhAll">All ${rows.length} moving maps ↓</button>` : ''}</span></div>`;
      const all = document.getElementById('mhAll');
      if (all) all.addEventListener('click', () => { const t = document.getElementById('amvH'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    }
    el.innerHTML = `<section class="bsec" aria-labelledby="amvH"><h3 class="sub-h" id="amvH">Moving maps for this block</h3>
      <p class="amap-note">Lesion Atlas maps you can switch — drugs, diseases, lesions — ranked by how many of this block’s questions they cover. A switch below opens the map with it on.</p>
      <div class="gtiles">${top.map(tile).join('')}</div>
      ${rest.length ? `<details class="amap-more"><summary>All ${rows.length} moving maps</summary><div class="gtiles">${rest.map(tile).join('')}</div></details>` : ''}</section>`;
  });
}

/* "Graphs for this block" on the block home: the atlas graphs whose cards this block's questions
   link to most (counts from atlas-practice.js), each opening the graph in the atlas (#graph/<map>/<plot>)
   with a Practice button that runs those questions here (#atlascards). Absent data shows nothing. */
function fillAtlasGraphsHome() {
  const el = document.getElementById('atlasGraphsHome');
  if (!el || !ATLAS_URL) return;
  Promise.all([ATLAS_READY, loadAtlasPractice()]).then(([, P]) => {
    if (!document.body.contains(el) || !P || !P.graphs || !ATLAS_GRAPHS) return;
    const bi = (P.blocks || []).findIndex(b => b[0] === blockDirName());
    if (bi < 0) return;
    const rows = Object.keys(P.graphs).map(gi => [+gi, ((P.graphs[gi] || []).find(x => x[0] === bi) || [0, 0])[1]])
      .filter(([gi, n]) => n > 0 && ATLAS_GRAPHS[gi])
      .sort((a, b) => b[1] - a[1] || ATLAS_GRAPHS[a[0]][2].localeCompare(ATLAS_GRAPHS[b[0]][2]));
    if (!rows.length) return;
    const row = ([gi, n]) => {
      const [v, i, t, ids] = ATLAS_GRAPHS[gi], map = ATLAS_MAPS && ATLAS_MAPS[v] ? ATLAS_MAPS[v][0] : v;
      return `<li class="amap-row">
        <a class="amap-name" href="${ATLAS_URL}#graph/${encodeURIComponent(v)}/${i}" target="_blank" rel="noopener">${escapeHtml(t)}</a>
        <span class="amap-n">${escapeHtml(map)} · ${n} question${n === 1 ? '' : 's'}</span>
        <a class="amap-go" href="#atlascards/${encodeURIComponent(ids.join(','))}/${encodeURIComponent(t)}">Practice</a></li>`;
    };
    // the top six as tiles, the rest as rows
    const tile = ([gi, n]) => {
      const [v, i, t, ids] = ATLAS_GRAPHS[gi], map = ATLAS_MAPS && ATLAS_MAPS[v] ? ATLAS_MAPS[v][0] : v;
      const open = `${ATLAS_URL}#graph/${encodeURIComponent(v)}/${i}`;
      return `<div class="gtile"><a class="gt-name" href="${open}" target="_blank" rel="noopener">${escapeHtml(t)}</a>
        <span class="gt-meta">${escapeHtml(map)} · ${n} question${n === 1 ? '' : 's'}</span>${GRAPH_GLYPH}
        <span class="gt-links"><a href="${open}" target="_blank" rel="noopener">Open graph</a><a href="#atlascards/${encodeURIComponent(ids.join(','))}/${encodeURIComponent(t)}">Practice</a></span></div>`;
    };
    const top = rows.slice(0, 6), rest = rows.slice(6);
    el.innerHTML = `<section class="bsec" aria-labelledby="agH"><h3 class="sub-h" id="agH">Graphs for this block</h3>
      <p class="amap-note">Lesion Atlas graphs whose cards this block’s questions test most. Open a graph to see it and quiz yourself on its versions, or practice its questions here.</p>
      <div class="gtiles">${top.map(tile).join('')}</div>
      ${rest.length ? `<details class="amap-more"><summary>All ${rows.length} graphs</summary><ul class="amap-list">${rest.map(row).join('')}</ul></details>` : ''}</section>`;
  });
}

/* "Your weakest SDLs" on the block home: every SDL you have answered at least SDL_MIN of its
   questions in, ranked by your latest try (lastAttemptMap), weakest first — with Redo missed
   (#sdlmissed/<sdl>), Atlas cards (#sdlcards/<sdl>) and Practice. */
const SDL_MIN = 3;
function sdlAccuracy() {
  const last = lastAttemptMap(), out = [];
  DATA.exams.forEach(e => e.sdls.forEach(sdl => {
    let n = 0, ok = 0;
    sdl.questions.forEach(q => { const a = last[q.id]; if (a) { n++; if (a.correct) ok++; } });
    if (n) out.push({ sdl, examNumber: e.examNumber, n, ok, total: sdl.questions.length });
  }));
  return out;
}
/* m67: the block's weak spots — every SDL objective with at least SDL_MIN answered (latest try per question) and under
   80% right, the same rule as the hub's Weak spots card. Reads only the manifest's light questions (id, objective). */
const WEAK_MIX_MAX = 40;
function weakObjectives(last) {
  last = last || lastAttemptMap();
  const out = [];
  DATA.exams.forEach(e => e.sdls.forEach(sdl => {
    const by = {};
    sdl.questions.forEach(q => { if (q.objective != null) (by[q.objective] = by[q.objective] || []).push(q); });
    Object.keys(by).forEach(o => {
      let n = 0, ok = 0;
      by[o].forEach(q => { const a = last[q.id]; if (a) { n++; if (a.correct) ok++; } });
      if (n >= SDL_MIN && ok / n < 0.8) out.push({ sdl, examNumber: e.examNumber, objective: o, qs: by[o], n, ok });
    });
  }));
  return out.sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
}
/* #weakmix: those objectives' questions as one review run — misses first (weakest objective first), then the ones not
   yet answered, then the rest, each group shuffled; at most WEAK_MIX_MAX. Back and Finish return to the block home. */
function renderWeakMix() {
  const last = lastAttemptMap(), objs = weakObjectives(last);
  const tag = (o, q) => Object.assign({}, q, { sdlNumber: o.sdl.sdlNumber, sdlTitle: o.sdl.title, examNumber: o.examNumber });
  const tiers = [[], [], []];
  objs.forEach(o => o.qs.forEach(q => { const a = last[q.id]; tiers[!a ? 1 : a.correct ? 2 : 0].push(tag(o, q)); }));
  const qs = [].concat(tiers[0], shuffle(tiers[1]), shuffle(tiers[2])).slice(0, WEAK_MIX_MAX);
  if (!qs.length) return noMissesLeft('Weak-spots mix', `No weak spots yet — an objective joins once you have answered ${SDL_MIN} of its questions and got under 80% right on your latest try.`);
  startMissedRun(qs, 'Weak-spots mix', null, { keepOrder: true });
}
function fillWeakSdlsHome() {
  const el = document.getElementById('weakSdlsHome');
  if (!el) return;
  const rows = sdlAccuracy().filter(r => r.n >= SDL_MIN)
    .sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n || a.sdl.sdlNumber - b.sdl.sdlNumber);
  if (!rows.length) { el.innerHTML = ''; return; }
  const row = r => {
    const p = Math.round(100 * r.ok / r.n), miss = r.n - r.ok;
    return `<li class="amap-row">
      <a class="amap-name" href="#practice/${r.sdl.sdlNumber}">${escapeHtml(r.sdl.title)}</a>
      <span class="amap-acc ${p < 60 ? 'lo' : p < 80 ? 'mid' : 'hi'}" title="Your latest try on ${r.n} of its ${r.total} questions">${r.ok}/${r.n} · ${p}%</span>
      <span class="amap-n">${examLabel(r.examNumber)}</span>
      ${miss ? `<a class="amap-go amap-miss" href="#sdlmissed/${r.sdl.sdlNumber}" title="Run only the questions you missed on your latest try">Redo ${miss} missed</a>` : ''}
      ${ATLAS_URL ? `<a class="amap-go" href="#sdlcards/${r.sdl.sdlNumber}" title="The atlas cards this SDL’s questions link to">Atlas cards</a>` : ''}
      <a class="amap-go" href="#practice/${r.sdl.sdlNumber}">Practice</a></li>`;
  };
  const top = rows.slice(0, 6), rest = rows.slice(6);
  const objs = weakObjectives(), mixN = Math.min(WEAK_MIX_MAX, objs.reduce((t, o) => t + o.qs.length, 0));
  el.innerHTML = `<section class="bsec" aria-labelledby="weakH"><h2 class="sec-h" id="weakH">Your weakest SDLs</h2>
    <p class="amap-note">Ranked by your latest answer to each question, once you have answered ${SDL_MIN} in an SDL — weakest first. This device only.</p>
    ${objs.length ? `<a class="tool-row" id="weakMix" href="#weakmix"><b>Weak-spots mix</b><span>${mixN} questions from your ${objs.length} weak objective${objs.length > 1 ? 's' : ''} (under 80% right) — misses first</span></a>` : ''}
    <ul class="amap-list">${top.map(row).join('')}</ul>
    ${rest.length ? `<details class="amap-more"><summary>All ${rows.length} SDLs you have started</summary><ul class="amap-list">${rest.map(row).join('')}</ul></details>` : ''}</section>`;
}

/* ── Block home (design H) ─────────────────────────────────────────────
   A band with the block's name, its counts and a search over its SDLs, beside
   whatever you were doing (an exam or SDL run to resume, or your progress);
   then the exams, the simulations and the block's maps and graphs on the
   Lesion Atlas, with the study tools, the block's latest announcement and the
   settings in a side column. */
function loadExamDates() {
  try { const o = JSON.parse(localStorage.getItem('qhub-examdates') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
}
// "in 5 days" for an exam date set on the hub's Exam countdown (this device only); past dates show nothing
function examWhen(s) {
  const m = typeof s === 'string' && s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const t = new Date(+m[1], +m[2] - 1, +m[3]), now = new Date(); now.setHours(0, 0, 0, 0);
  const d = Math.round((t - now) / 86400000);
  return d < 0 ? '' : d === 0 ? 'today' : d === 1 ? 'tomorrow' : `in ${d} days`;
}
function renderHome() {
  main.dataset.view = 'home';
  const last = lastAttemptMap();
  const dates = loadExamDates();
  const examCards = DATA.exams.map(e => {
    // Regular bank only (trial batches are opt-in, as in the SDL list); trial counts follow.
    const all = e.sdls.flatMap(sdl => sdl.questions);
    const regular = all.filter(q => !isTrialQ(q));
    const qCount = regular.length;
    const trialMeta = TRIAL_KEYS.map(b => {
      const n = all.filter(q => q.batch === b).length;
      return n ? `<span class="trial-count">${TRIAL_BATCHES[b].icon} ${n} ${escapeHtml(TRIAL_BATCHES[b].listLabel)}</span>` : '';
    }).join('');
    let seen = 0, right = 0;
    regular.forEach(q => { const a = last[q.id]; if (a) { seen++; if (a.correct) right++; } });
    const seenPct = qCount ? Math.min(100, Math.round(100 * seen / qCount)) : 0;
    const when = examWhen(dates[`${blockDirName()}:${e.examNumber}`]);
    return `
      <button type="button" class="exam-card" data-exam="${e.examNumber}">
        <span class="ex-top"><span class="exam-num">${examLabel(e.examNumber)}</span>${when ? `<span class="ex-when">${escapeHtml(when)}</span>` : ''}</span>
        <span class="exam-label">${e.sdls.length} SDLs · ${qCount ? `${qCount} questions` : 'questions coming soon'}</span>
        ${qCount && trialMeta ? `<span class="exam-label exam-trial">${trialMeta}</span>` : ''}
        ${qCount ? `<span class="ex-bar"><i style="width:${seenPct}%"></i></span>
        <span class="ex-prog">${seen ? `${seenPct}% seen · ${Math.round(100 * right / seen)}% right` : 'Not started'}</span>` : ''}
      </button>`;
  }).join('');

  const flagCount = Object.keys(loadFlags()).length;
  const attempts = loadAttempts();

  const reviewIds = new Set();
  Object.keys(last).forEach(id => { if (!last[id].correct) reviewIds.add(id); });
  Object.keys(loadFlags()).forEach(id => reviewIds.add(id));
  const reviewCount = reviewIds.size;

  const settings = loadSettings();

  // A block can be published as a skeleton (every SDL titled, no questions yet),
  // so the final needs questions in the last exam, not just more than one exam.
  const showFinalExamCard = DATA.exams.length > 1 && allQuestionsForExam(lastExamNumber()).length > 0;

  const resumeSnap = loadExamSessionSnapshot();
  const resumeHtml = resumeSnap ? (() => {
    const done = resumeSnap.answers.filter(a => a !== null).length, n = resumeSnap.questions.length;
    return `
    <div class="bh-card" id="resumeExamCard" role="button" tabindex="0">
      <span class="kicker">Resume exam</span>
      <span class="bh-title">${escapeHtml(examSessionLabel(resumeSnap))}</span>
      <span class="bh-meta">Question ${resumeSnap.index + 1} of ${n} · ${done} answered${examSnapLeftHtml(resumeSnap)}</span>
      <span class="bh-bar"><i style="width:${Math.round(100 * done / n)}%"></i></span>
      <span class="bh-actions"><span class="btn">Resume</span><button type="button" class="btn secondary" id="discardResumeBtn">Discard</button></span>
    </div>`;
  })() : '';

  // Same idea as the exam resume card above, but for an in-progress SDL
  // practice run — this is the direct fix for "I refresh by accident and
  // have to redo the whole SDL." A refresh alone doesn't even need this card
  // (the #practice/<sdl>/<batch> hash survives and auto-resumes on its own),
  // but this covers the closed-tab/came-back-later case, and gives an
  // explicit Discard so an abandoned run doesn't linger forever.
  const practiceSnap = loadPracticeSessionSnapshot();
  const practiceSdl = practiceSnap ? findSdl(practiceSnap.sdlNumber) : null;
  const practiceResumeHtml = (practiceSnap && practiceSdl) ? (() => {
    const recs = (practiceSnap.records || []).filter(r => r), n = practiceSnap.questions.length;
    return `
    <div class="bh-card" id="resumePracticeCard" role="button" tabindex="0">
      <span class="kicker">Resume practice</span>
      <span class="bh-title">${escapeHtml(practiceSdl.sdl.title)}</span>
      <span class="bh-meta">${escapeHtml(batchLabel(batchParamFromScoreKey(practiceSnap.scoreKey)))} · question ${practiceSnap.index + 1} of ${n} · ${recs.filter(r => r.correct).length} of ${recs.length} right</span>
      <span class="bh-bar"><i style="width:${Math.round(100 * recs.length / n)}%"></i></span>
      <span class="bh-actions"><span class="btn">Resume</span><button type="button" class="btn secondary" id="discardPracticeResumeBtn">Discard</button></span>
    </div>`;
  })() : '';

  // Nothing to resume: how you are doing in this block, and where to go next
  const answered = Object.keys(last).length, rightAll = Object.keys(last).filter(id => last[id].correct).length;
  const firstExam = DATA.exams.find(e => e.sdls.some(s => s.questions.length)) || DATA.exams[0];
  // Your progress: a slim bar sitting on top of the exams (the hero's side holds the moving maps)
  const progressHtml = `
    <div class="bprog" aria-label="Your progress">
      <span class="bprog-t"><span class="kicker">Your progress</span> ${answered
        ? `<b>${answered.toLocaleString()} answered · ${Math.round(100 * rightAll / answered)}% right</b> · ${reviewCount} to review — missed and flagged · this device`
        : '<b>Nothing answered yet</b> — pick an exam below, or search for an SDL.'}</span>
      <span class="bprog-act">${answered
        ? `${reviewCount ? '<a class="btn" href="#review">Review due</a>' : ''}<a class="btn${reviewCount ? ' secondary' : ''}" href="#analytics">Analytics</a>`
        : firstExam ? `<a class="btn" href="#exam-sdls/${firstExam.examNumber}">Start ${examLabel(firstExam.examNumber)}</a>` : ''}</span>
    </div>`;

  const nSdl = DATA.exams.reduce((s, e) => s + e.sdls.length, 0);
  const allQs = DATA.exams.flatMap(e => e.sdls.flatMap(s => s.questions));
  const nReg = allQs.filter(q => batchGroup(q.batch) === 'regular').length;
  const nTrial = allQs.filter(q => batchGroup(q.batch) === 'trial').length;
  const nTb = allQs.filter(q => batchGroup(q.batch) === 'textbook').length;

  main.innerHTML = `
    <section class="bhero bleed" aria-labelledby="bhTitle">
      <div class="bhero-in">
        <div class="bhero-main">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">All blocks</a><span aria-hidden="true">/</span><span>${escapeHtml(blockShort())}</span></nav>
          <h1 id="bhTitle">${escapeHtml(blockDisplayTitle())}</h1>
          <p class="bhero-meta">${DATA.exams.length} exam${DATA.exams.length === 1 ? '' : 's'} · ${nSdl} SDLs · ${nReg.toLocaleString()} questions${nTrial ? ` + ${nTrial.toLocaleString()} trial` : ''}${nTb ? ` + ${nTb.toLocaleString()} textbook` : ''}${settings.hyOnly ? ' · <strong>⚡ High-yield only is on</strong>' : ''}</p>
          <form class="bsearch" id="bSearch" role="search" autocomplete="off">
            <div class="bsbox">
              <label class="sr" for="bQ">Search this block’s SDLs</label>
              <input id="bQ" type="search" placeholder="Search this block — “SDL 23” or a topic" role="combobox" aria-expanded="false" aria-controls="bRes" aria-autocomplete="list" spellcheck="false">
              <div class="bsres" id="bRes" role="listbox" aria-label="SDLs" hidden></div>
            </div>
            <button type="submit">Search</button>
          </form>
        </div>
        <div class="bhero-side"><div id="spacedDueHero" class="srdue-slot"></div>${resumeHtml}${practiceResumeHtml}<div id="atlasMovesHero"></div></div>
      </div>
    </section>
    <div class="bcols">
      <div class="bcol-main">
        <section class="bsec" aria-labelledby="exH">
          <div id="spacedDueHome"></div>
          ${progressHtml}
          <h2 class="sec-h" id="exH">Exams</h2>
          <div class="exam-grid">${examCards}</div>
          <div class="sim-grid">
            ${splitCardsHtml()}
            ${showFinalExamCard ? `
            <div class="action-card" id="finalExamCard">
              <span class="icon">&#127937;</span>
              <div>
                <div class="sdl-title">Final Exam Simulation</div>
                <div class="action-label">Cumulative — 50% ${examLabel(lastExamNumber())}, 50% pooled from every earlier exam block</div>
              </div>
            </div>
            ${finalPresetCardsHtml(`timed at 1.5 min each${settings.examInstantFeedback ? ' · 📝 Instant Feedback is ON' : ''}`)}` : ''}
          </div>
        </section>
        <div id="weakSdlsHome"></div>
        <div id="atlasMapsHome"></div>
        <div id="atlasMovesHome"></div>
        <div id="atlasGraphsHome"></div>
      </div>
      <aside class="bcol-side" aria-label="Study tools and settings">
        <section class="side-box" aria-labelledby="toolsH">
          <h2 class="side-h" id="toolsH">Study tools</h2>
          <button type="button" class="tool-row" id="analyticsCard"><b>Performance analytics</b><span>${attempts.length ? `${attempts.length} answers logged — see your weakest objectives` : 'Answer some questions to unlock this'}</span></button>
          <button type="button" class="tool-row" id="reviewCard"><b>Review due — missed + flagged</b><span>${reviewCount} question${reviewCount === 1 ? '' : 's'} to revisit</span></button>
          <button type="button" class="tool-row" id="sheetCard"><b>Export study sheet</b><span>Printable missed + flagged, with explanations</span></button>
          <button type="button" class="tool-row" id="flaggedCard"><b>Review flagged only</b><span>${flagCount} question${flagCount === 1 ? '' : 's'} flagged, across all SDLs</span></button>
        </section>
        <div id="blockNews"></div>
        <section class="side-box" aria-labelledby="setH">
          <h2 class="side-h" id="setH">Settings</h2>
          ${examToggleRowsHtml()}
        </section>
      </aside>
    </div>
  `;
  fillSpacedDueHome();
  fillWeakSdlsHome();
  fillAtlasMapsHome();
  fillAtlasMovesHome();
  fillAtlasGraphsHome();
  fillBlockNews();
  bindBlockSearch();

  main.querySelectorAll('.exam-card').forEach(card => {
    card.addEventListener('click', () => setRoute(`exam-sdls/${card.dataset.exam}`));
  });
  bindSplitCards();
  const finalExamCard = document.getElementById('finalExamCard');
  if (finalExamCard) finalExamCard.addEventListener('click', () => setRoute('final-examsetup'));
  main.querySelectorAll('.final-preset-card').forEach(card => {
    card.addEventListener('click', () => {
      const preset = findFinalPreset(card.dataset.preset);
      if (!preset) return;
      if (allQuestionsLoaded()) { startFinalPreset(preset); return; }
      main.innerHTML = '<p class="loading">Loading questions…</p>';   // m66: a split block still loading its parts
      loadAllQuestions().then(() => { renderHome(); startFinalPreset(preset); }, renderHome);
    });
  });
  // the resume cards open on click or Enter / Space; their Discard buttons stop that
  const onActivate = (el, fn) => {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); fn(); } });
  };
  const resumeExamCard = document.getElementById('resumeExamCard');
  if (resumeExamCard) onActivate(resumeExamCard, () => setRoute('resume-exam'));
  const discardResumeBtn = document.getElementById('discardResumeBtn');
  if (discardResumeBtn) discardResumeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (confirm('Discard the in-progress exam? This cannot be undone.')) {
      clearExamSessionSnapshot();
      renderHome();
    }
  });
  const resumePracticeCard = document.getElementById('resumePracticeCard');
  if (resumePracticeCard) onActivate(resumePracticeCard, () => {
    setRoute(`practice/${practiceSnap.sdlNumber}/${batchParamFromScoreKey(practiceSnap.scoreKey)}`);
  });
  const discardPracticeResumeBtn = document.getElementById('discardPracticeResumeBtn');
  if (discardPracticeResumeBtn) discardPracticeResumeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (confirm('Discard the in-progress practice run? This cannot be undone.')) {
      clearPracticeSessionSnapshot();
      renderHome();
    }
  });
  document.getElementById('flaggedCard').addEventListener('click', () => setRoute('flagged'));
  document.getElementById('reviewCard').addEventListener('click', () => setRoute('review'));
  document.getElementById('analyticsCard').addEventListener('click', () => setRoute('analytics'));
  document.getElementById('sheetCard').addEventListener('click', () => setRoute('studysheet'));
  bindExamSimToggles(() => renderHome());
}

/* Search this block's SDLs from the band at the top of its home: "23" or "SDL 23" finds that
   SDL, words find titles; each result opens the SDL. The last row hands the search to the
   hub's home page, which also searches the atlas (index.html?q=…). */
function bindBlockSearch() {
  const form = document.getElementById('bSearch'), q = document.getElementById('bQ'), box = document.getElementById('bRes');
  if (!form || !q || !box) return;
  const items = DATA.exams.flatMap(e => e.sdls.map(s => ({ s, e: e.examNumber, n: atlasNorm(s.title) })));
  let opts = [], active = -1;
  function show() {
    const qn = atlasNorm(q.value);
    if (!qn) { hide(); return; }
    const num = qn.match(/^(?:sdl ?)?(\d+)$/), words = qn.split(' ');
    const hits = num ? items.filter(it => String(it.s.sdlNumber) === num[1])
      : items.map(it => {
        const sp = ' ' + it.n + ' ';
        const sc = it.n.indexOf(qn) === 0 ? 3 : sp.indexOf(' ' + qn) >= 0 ? 2 : words.every(w => sp.indexOf(' ' + w) >= 0) ? 1 : 0;
        return [sc, it];
      }).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].s.sdlNumber - b[1].s.sdlNumber).map(x => x[1]);
    const rows = hits.slice(0, 7).map((it, i) => `<a class="bsopt" role="option" id="bOpt${i}" href="#practice/${it.s.sdlNumber}"><b>${escapeHtml(it.s.title)}</b><span>${examLabel(it.e)} · ${it.s.questions.length} questions</span></a>`);
    rows.push(`<a class="bsopt hub" role="option" id="bOpt${rows.length}" href="../index.html?q=${encodeURIComponent(q.value.trim())}"><b>Search the Lesion Atlas for “${escapeHtml(q.value.trim())}”</b><span>Maps, cards, graphs and every block’s SDLs</span></a>`);
    box.innerHTML = (hits.length ? '' : '<div class="bsnone">No SDL in this block matches.</div>') + rows.join('');
    box.hidden = false; q.setAttribute('aria-expanded', 'true');
    opts = [].slice.call(box.querySelectorAll('.bsopt')); setActive(-1);
  }
  function hide() { box.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); opts = []; active = -1; }
  function setActive(i) {
    opts.forEach((o, j) => { o.classList.toggle('on', j === i); o.setAttribute('aria-selected', String(j === i)); });
    active = i;
    if (i >= 0) { q.setAttribute('aria-activedescendant', opts[i].id); opts[i].scrollIntoView({ block: 'nearest' }); } else q.removeAttribute('aria-activedescendant');
  }
  q.addEventListener('input', show);
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && opts.length) { e.preventDefault(); setActive(Math.min(opts.length - 1, active + 1)); }
    else if (e.key === 'ArrowUp' && opts.length) { e.preventDefault(); setActive(Math.max(-1, active - 1)); }
    else if (e.key === 'Escape') hide();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!q.value.trim()) { q.focus(); return; }
    show();
    const o = opts[active >= 0 ? active : 0];
    if (o) location.href = o.href;
  });
  document.addEventListener('click', e => { if (!form.contains(e.target)) hide(); });
}

/* The block's latest announcement from the hub (announcements.js, edited by hand): the newest
   entry tagged with this block, or that names it, shown in the side column. */
let BLOCK_NEWS_READY = null;
function fillBlockNews() {
  const el = document.getElementById('blockNews');
  if (!el || !APP_SRC) return;
  if (!BLOCK_NEWS_READY) BLOCK_NEWS_READY = new Promise(resolve => {
    if (window.ANNOUNCEMENTS || window.ANNOUNCEMENT) return resolve();
    const s = document.createElement('script');
    s.src = new URL('../announcements.js', APP_SRC).href;
    s.async = true; s.onload = resolve; s.onerror = resolve;
    document.head.appendChild(s);
  });
  BLOCK_NEWS_READY.then(() => {
    if (!document.body.contains(el)) return;
    const list = (Array.isArray(window.ANNOUNCEMENTS) ? window.ANNOUNCEMENTS : []).concat(window.ANNOUNCEMENT ? [window.ANNOUNCEMENT] : []);
    const short = blockShort().toLowerCase(), dir = blockDirName().toLowerCase();
    const names = [short, dir, blockDisplayTitle().split(' / ')[0].toLowerCase()];
    const a = list.find(x => x && x.text && ((x.tag && names.includes(String(x.tag).toLowerCase())) ||
      names.some(n => n && new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(String(x.text).replace(/<[^>]+>/g, '')))));
    if (!a) { el.innerHTML = ''; return; }
    el.innerHTML = `<section class="side-box news-box" aria-labelledby="bnH">
      <h2 class="side-h" id="bnH">Latest for ${escapeHtml(blockShort())}${a.date ? ` · ${escapeHtml(a.date)}` : ''}</h2>
      <p>${a.text}</p><a href="../index.html#newsH">All announcements →</a></section>`;
  });
}

/* ── Per-exam SDL selection screen ───────────────────────────────────── */
// An SDL can be attempted several ways (Both Batches, Batch 1 only, Batch 2
// only, Bloom Batch) and each writes its score under a different key. The
// list view should count the SDL as attempted if ANY of those keys has a
// score, showing whichever was attempted most recently.
function scoreKeysForSdl(sdlNumber) {
  return [
    { key: `sdl-${sdlNumber}`, label: 'Both Batches' },
    { key: `sdl-${sdlNumber}-b1`, label: 'Batch 1' },
    { key: `sdl-${sdlNumber}-b2`, label: 'Batch 2' },
  ].concat(TRIAL_KEYS.map(b => ({ key: `sdl-${sdlNumber}-b${b}`, label: TRIAL_BATCHES[b].name })));
}
function bestScoreForSdl(sdlNumber) {
  const options = scoreKeysForSdl(sdlNumber)
    .map(o => ({ label: o.label, score: getScore(o.key) }))
    .filter(o => o.score);
  if (options.length === 0) return null;
  options.sort((a, b) => new Date(b.score.last.date) - new Date(a.score.last.date));
  return options[0];
}

function renderExamSdlList(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }
  main.dataset.view = 'exam-sdls';

  const settings = loadSettings();
  const totalQ = exam.sdls.reduce((s, sdl) => s + visibleQuestions(sdl).filter(q => !isTrialQ(q)).length, 0);
  const estMinutes = Math.round(totalQ * 90 / 60);
  const snap = loadPracticeSessionSnapshot();
  const when = examWhen(loadExamDates()[`${blockDirName()}:${examNumber}`]);
  const lastTry = lastAttemptMap();
  const examMissN = examMissedGroups(exam, lastTry).reduce((n, g) => n + g.qs.length, 0);

  const rows = exam.sdls.map(sdl => {
    const best = bestScoreForSdl(sdl.sdlNumber);
    const visible = visibleQuestions(sdl);
    const regularCount = visible.filter(q => !isTrialQ(q)).length;
    const trialMeta = TRIAL_KEYS.map(b => {
      const n = visible.filter(q => q.batch === b).length;
      return n ? ` &middot; ${TRIAL_BATCHES[b].icon} ${n} ${escapeHtml(TRIAL_BATCHES[b].listLabel)}` : '';
    }).join('');
    // the SDL's own title without its "SDL 13 — " lead: the number sits in the badge
    const name = String(sdl.title).replace(/^SDL\s*\d+\s*(?:[—–:-]+|--)\s*/i, '');
    if (!sdl.questions.length) return `
      <div class="sdl-row pending">
        <span class="sdl-num">${sdl.sdlNumber}</span>
        <div class="sdl-body">
          <div class="sdl-title">${escapeHtml(name)}</div>
          <div class="sdl-meta">Questions coming soon</div>
        </div>
      </div>`;
    const going = snap && String(snap.sdlNumber) === String(sdl.sdlNumber);
    const missN = onlyMissed(sdl.questions, lastTry).length;
    const scoreHtml = going
      ? `<div class="sdl-score going">In progress · question ${snap.index + 1} of ${snap.questions.length}</div>`
      : best
        ? `<div class="sdl-score">${escapeHtml(best.label)} — Last: ${best.score.last.correct}/${best.score.last.total}${best.score.best.correct === best.score.last.correct && best.score.best.total === best.score.last.total ? '' : ` · Best: ${best.score.best.correct}/${best.score.best.total}`}</div>`
        : `<div class="sdl-score none">Not attempted</div>`;
    return `
      <div class="sdl-row${going ? ' going' : ''}" data-sdl="${sdl.sdlNumber}">
        <span class="sdl-num">${sdl.sdlNumber}</span>
        <div class="sdl-body">
          <div class="sdl-title">${escapeHtml(name)}</div>
          <div class="sdl-meta">${regularCount} questions${trialMeta}${ATLAS_URL ? ` &middot; <a class="sdl-atlas" href="#sdlcards/${sdl.sdlNumber}" title="The atlas cards this SDL’s questions link to">Atlas cards</a>` : ''}${missN ? ` &middot; <a class="sdl-miss" href="#sdlwrong/${sdl.sdlNumber}" title="Read the questions you got wrong on your latest try, with the explanations — no need to redo the set">Review ${missN} missed</a>` : ''}</div>
          ${scoreHtml}
        </div>
        <span class="sdl-go">${going ? 'Resume' : 'Practice'}</span>
      </div>`;
  }).join('');

  main.innerHTML = `
    <section class="page-head bleed" aria-labelledby="exTitle">
      <div class="ph-in">
        <div class="ph-main">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">All blocks</a><span aria-hidden="true">/</span><a href="#">${escapeHtml(blockShort())}</a><span aria-hidden="true">/</span><span>${examLabel(examNumber)}</span></nav>
          <h1 id="exTitle">${examLabel(examNumber)}</h1>
          <p class="ph-meta">${exam.sdls.length} SDLs · ${totalQ ? `${totalQ} questions` : 'questions coming soon'}${when ? ` · <span class="ph-when">${escapeHtml(when)}</span>` : ''}${settings.hyOnly ? ' · <strong>⚡ High-yield only is on</strong>' : ''}</p>
          ${examSpacedDueHtml(examNumber)}
          ${examMissN ? `<p class="ph-miss"><a href="#examwrong/${examNumber}" title="Every question in this exam you got wrong on your latest try, SDL by SDL, with the explanations">Review all ${examMissN} missed in this exam</a></p>` : ''}
        </div>
        ${totalQ ? `<button type="button" class="ph-cta" id="fullSimCard">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M9 2h6"/></svg>
          <span><b>Full exam simulation</b><span>All ${totalQ} questions, timed (~${estMinutes} min)${settings.examInstantFeedback ? ' · answers shown as you go' : ', answers at the end'}</span></span>
        </button>` : ''}
      </div>
    </section>
    ${splitPresets().some(p => p.exam === examNumber) ? `<div class="sim-grid">${splitCardsHtml(examNumber)}</div>` : ''}
    <div class="xcols">
      <section class="xmain" aria-labelledby="sdlH">
        <h2 class="sec-h" id="sdlH">Practice by SDL</h2>
        <div class="sdl-list">${rows}</div>
      </section>
      <aside class="xside" id="examAtlas" aria-label="${examLabel(examNumber)} in the Lesion Atlas"></aside>
    </div>
  `;

  const fullSimCard = document.getElementById('fullSimCard');
  if (fullSimCard) fullSimCard.addEventListener('click', () => setRoute(`examsetup/${examNumber}`));
  bindSplitCards();
  main.querySelectorAll('.sdl-row:not(.pending)').forEach(row => {
    row.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      const n = +row.dataset.sdl;
      if (snap && String(snap.sdlNumber) === String(n)) setRoute(`practice/${n}/${batchParamFromScoreKey(snap.scoreKey)}`);
      else setRoute(`practice/${n}`);
    });
  });
  fillExamAtlas(exam);
}

/* "Exam N in the atlas" beside the SDL list: the maps this exam's questions link to most, and
   the graph they lean on most — worked out from each question's linked cards, the same rule
   as everywhere else (atlasLinksFor). Maps open in the atlas; Practice runs the block's
   questions on that map (#atlasmap) or graph (#atlascards). */
function fillExamAtlas(exam) {
  const el = document.getElementById('examAtlas');
  if (!el || !ATLAS_URL) return;
  Promise.all([ATLAS_READY, whenParts(partsForExam(exam.examNumber))]).then(() => new Promise(r => setTimeout(r, 0))).then(() => {
    if (!document.body.contains(el) || !ATLAS_MAPS || !ATLAS_INDEX) return;
    const cardMaps = {};
    Object.keys(ATLAS_MAPS).forEach(m => (ATLAS_MAPS[m][1] || []).forEach(c => { (cardMaps[c] = cardMaps[c] || []).push(m); }));
    const mapN = {}, graphN = {};
    exam.sdls.forEach(sdl => sdl.questions.forEach(q => {
      if (isTrialQ(q)) return;
      if (!ATLAS_Q_CARDS.has(q.id)) ATLAS_Q_CARDS.set(q.id, atlasLinksFor(q).map(c => c.id));
      const ids = ATLAS_Q_CARDS.get(q.id), maps = new Set();
      ids.forEach(c => (cardMaps[c] || []).forEach(m => maps.add(m)));
      maps.forEach(m => { mapN[m] = (mapN[m] || 0) + 1; });
      (ATLAS_GRAPHS || []).forEach((g, gi) => { if (g[3].some(c => ids.includes(c))) graphN[gi] = (graphN[gi] || 0) + 1; });
    }));
    const maps = Object.keys(mapN).sort((a, b) => mapN[b] - mapN[a] || ATLAS_MAPS[a][0].localeCompare(ATLAS_MAPS[b][0])).slice(0, 5);
    const gTop = Object.keys(graphN).sort((a, b) => graphN[b] - graphN[a])[0];
    if (!maps.length) { el.innerHTML = ''; return; }
    const g = gTop != null ? ATLAS_GRAPHS[gTop] : null;
    el.innerHTML = `<section class="side-box">
        <h2 class="side-h">${examLabel(exam.examNumber)} in the atlas</h2>
        <p class="side-note">The maps this exam’s questions link to most</p>
        ${maps.map(m => `<div class="xmap"><a href="${ATLAS_URL}#${encodeURIComponent(m)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[m][0])}</a>
          <span>${mapN[m]} question${mapN[m] === 1 ? '' : 's'}</span><a class="amap-go" href="#atlasmap/${encodeURIComponent(m)}">Practice</a></div>`).join('')}
      </section>
      ${g ? `<section class="side-box">
        <h2 class="side-h">Graph to know</h2>
        <a class="xgraph" href="${ATLAS_URL}#graph/${encodeURIComponent(g[0])}/${g[1]}" target="_blank" rel="noopener">${escapeHtml(g[2])}</a>
        ${GRAPH_GLYPH}
        <p class="side-note">${graphN[gTop]} of this exam’s questions · on ${escapeHtml(ATLAS_MAPS[g[0]] ? ATLAS_MAPS[g[0]][0] : g[0])}</p>
        <span class="side-links"><a href="${ATLAS_URL}#graph/${encodeURIComponent(g[0])}/${g[1]}" target="_blank" rel="noopener">Open the graph</a><a href="#atlascards/${encodeURIComponent(g[3].join(','))}/${encodeURIComponent(g[2])}">Practice its questions</a></span>
      </section>` : ''}`;
  });
}
// a small generic graph sketch for graph tiles (decorative; the real graph is in the atlas)
const MOVE_GLYPH = '<svg class="g-glyph m-glyph" viewBox="0 0 220 70" aria-hidden="true"><path class="ax" d="M10 35H210"/><circle class="c1" cx="60" cy="35" r="7"/><circle class="c2" cx="120" cy="35" r="7"/><circle class="c1" cx="180" cy="35" r="7"/></svg>';
const GRAPH_GLYPH = '<svg class="g-glyph" viewBox="0 0 220 70" aria-hidden="true"><path class="ax" d="M14 4V62H214"/><path class="c1" d="M14 50C60 50 84 14 130 12S200 10 212 10"/><path class="c2" d="M14 60C80 60 130 48 212 30"/></svg>';

/* ── Exam simulation settings ───────────────────────────────────────────
   The same three toggles as the home screen (same localStorage keys), plus
   the timer, on a Settings tab of every page that builds an exam. */
function examToggleRowsHtml() {
  const settings = loadSettings();
  return `
          <label class="switch-row"><span><b>High-yield only</b><span>Practice and simulations use only questions tagged high-yield</span></span>
            <input type="checkbox" class="switch" id="hyToggle" ${settings.hyOnly ? 'checked' : ''}></label>
          <label class="switch-row"><span><b>Show answers in simulations</b><span>Reveal right or wrong and the explanation after each question, as in Practice, instead of when you submit</span></span>
            <input type="checkbox" class="switch" id="instantFeedbackToggle" ${settings.examInstantFeedback ? 'checked' : ''}></label>
          <label class="switch-row"><span><b>Wrong-answer flash</b><span>Red flash and image burst when you miss (every block)</span></span>
            <input type="checkbox" class="switch" id="wrongFlashToggle" ${wrongFlashEnabled() ? 'checked' : ''}></label>`;
}
function examSettingsCardHtml() {
  const on = loadSettings().examInstantFeedback;
  return `
    <div class="setup-card">
      <div class="setup-row">
        <div class="setup-label-row"><label>Timer</label></div>
        <label class="radio-option">
          <input type="checkbox" id="timerToggle" checked>
          <span>&#9201; Timed — default 1.5 min per question</span>
        </label>
        <div id="timerMinutesRow" style="margin-top:8px;">
          <div class="setup-label-row">
            <label for="minutesPerQInput">Minutes per question</label>
            <span id="timerReadout" class="setup-readout"></span>
          </div>
          <input type="number" id="minutesPerQInput" class="number-input" min="0.5" max="30" step="0.5" value="1.5">
        </div>
        <div class="setup-hint" id="instantHint"${on ? '' : ' hidden'}>📝 Instant Feedback is ON — answers are revealed after each question.</div>
      </div>
      <div class="setup-row">
        ${examToggleRowsHtml()}
      </div>
    </div>`;
}
function examBuilderTabsHtml(buildHtml) {
  return `
    <div class="setup-tabs">
      <div class="setup-tablist" role="tablist" aria-label="Exam builder">
        <button type="button" class="setup-tab" role="tab" id="setupTabBuild" aria-selected="true" aria-controls="setupPanelBuild" tabindex="0">Build</button>
        <button type="button" class="setup-tab" role="tab" id="setupTabSettings" aria-selected="false" aria-controls="setupPanelSettings" tabindex="-1">Settings</button>
      </div>
      <div class="setup-panel" role="tabpanel" id="setupPanelBuild" aria-labelledby="setupTabBuild">
        ${buildHtml}
      </div>
      <div class="setup-panel" role="tabpanel" id="setupPanelSettings" aria-labelledby="setupTabSettings" hidden>
        ${examSettingsCardHtml()}
      </div>
    </div>`;
}
function bindExamBuilderTabs() {
  const list = document.querySelector('.setup-tablist');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab, false));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      select(tabs[next], true);
    });
  });
}
// totalOf() is the question count the readout multiplies by (a number, or the Total Questions field).
function bindExamTimer(totalOf) {
  const timerToggle = document.getElementById('timerToggle');
  const minutesPerQInput = document.getElementById('minutesPerQInput');
  const timerMinutesRow = document.getElementById('timerMinutesRow');
  const timerReadout = document.getElementById('timerReadout');
  if (!timerToggle) return { timed: () => true, minutesPerQuestion: () => 1.5, update() {} };
  function update() {
    const timed = timerToggle.checked;
    timerMinutesRow.style.opacity = timed ? '1' : '0.45';
    minutesPerQInput.disabled = !timed;
    if (!timed) { timerReadout.textContent = 'No time limit'; return; }
    const total = Number(typeof totalOf === 'function' ? totalOf() : totalOf) || 0;
    const minutesPerQ = Number(minutesPerQInput.value) || 1.5;
    timerReadout.textContent = `~${Math.round(total * minutesPerQ)} min total`;
  }
  timerToggle.addEventListener('change', update);
  minutesPerQInput.addEventListener('input', update);
  const totalInput = document.getElementById('totalInput');
  if (totalInput && typeof totalOf === 'function') totalInput.addEventListener('input', update);
  update();
  return {
    timed: () => timerToggle.checked,
    minutesPerQuestion: () => Number(minutesPerQInput.value) || 1.5,
    update,
  };
}
function bindExamSimToggles(onChange) {
  const hy = document.getElementById('hyToggle');
  const instant = document.getElementById('instantFeedbackToggle');
  const flash = document.getElementById('wrongFlashToggle');
  if (hy) hy.addEventListener('change', (e) => {
    const s = loadSettings();
    s.hyOnly = e.target.checked;
    saveSettings(s);
    if (onChange) onChange('hy');
  });
  if (instant) instant.addEventListener('change', (e) => {
    const s = loadSettings();
    s.examInstantFeedback = e.target.checked;
    saveSettings(s);
    const hint = document.getElementById('instantHint');
    if (hint) hint.hidden = !e.target.checked;
    if (onChange) onChange('instant');
  });
  if (flash) flash.addEventListener('change', (e) => setWrongFlashEnabled(e.target.checked));
}
// High-yield only changes which questions the builder can draw. Re-render so the
// pools, the slider and the preset counts match, and put the form back as it was.
let builderRestore = null;
function captureBuilder() {
  const active = document.activeElement;
  const pct = document.getElementById('pctSlider');
  const total = document.getElementById('totalInput');
  const minutes = document.getElementById('minutesPerQInput');
  const timerToggle = document.getElementById('timerToggle');
  const batch = document.querySelector('input[name="batchMode"]:checked');
  const settingsTab = document.getElementById('setupTabSettings');
  return {
    pct: pct ? pct.value : null,
    total: total ? total.value : null,
    minutes: minutes ? minutes.value : null,
    timed: timerToggle ? timerToggle.checked : true,
    batch: batch ? batch.value : null,
    settings: !!(settingsTab && settingsTab.getAttribute('aria-selected') === 'true'),
    focusId: active && active.id ? active.id : '',
  };
}
function applyBuilderRestore() {
  const r = builderRestore;
  builderRestore = null;
  if (!r) return;
  const pct = document.getElementById('pctSlider');
  if (pct && r.pct != null && pct.value !== r.pct) {
    pct.value = r.pct;
    pct.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (r.batch) {
    const batch = document.querySelector(`input[name="batchMode"][value="${r.batch}"]`);
    if (batch && !batch.checked) {
      batch.checked = true;
      batch.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  const total = document.getElementById('totalInput');
  if (total && r.total != null && total.value !== String(r.total)) {
    total.value = r.total;
    total.dispatchEvent(new Event('input', { bubbles: true }));
  }
  const timerToggle = document.getElementById('timerToggle');
  if (timerToggle && timerToggle.checked !== r.timed) {
    timerToggle.checked = r.timed;
    timerToggle.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const minutes = document.getElementById('minutesPerQInput');
  if (minutes && r.minutes != null && minutes.value !== String(r.minutes)) {
    minutes.value = r.minutes;
    minutes.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (r.settings) {
    const tab = document.getElementById('setupTabSettings');
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
  }
  if (r.focusId) {
    const el = document.getElementById(r.focusId);
    if (el) el.focus();
  }
}
function bindBuilderSettings(rerender) {
  bindExamSimToggles((kind) => {
    if (kind !== 'hy' || !rerender) return;
    builderRestore = captureBuilder();
    rerender();
  });
  applyBuilderRestore();
}

/* ── SDL picker for exam simulations ───────────────────────────────────
   Same idea as Live Session's host picker (live.js renderSdlPicker): a
   checkbox per SDL, Select all / Select none, a count on each row, and a
   live total. Live Session also picks a batch inside each SDL; these
   builders already have Batch Mix (and the split draws by objective), so
   this picker selects SDLs and the other controls narrow that pool.
   Nothing checked disables Start, as on Live Session. The default is every
   SDL that currently has questions, so an untouched builder draws the same
   pool as before. Choices stay in memory for this page (not localStorage)
   so a High-yield re-render keeps them and saved settings keys stay put. */
const sdlPickExcluded = new Map(); // scope -> Set of "exam-sdl" keys the user turned off
function sdlPickKey(examNumber, sdlNumber) {
  return examNumber + '-' + sdlNumber;
}
// Titles are stored either as "SDL 1 — …" or as a bare topic. Don't prefix twice.
function sdlPickName(s) {
  const title = String(s.title || '').trim();
  if (new RegExp('^SDL\\s*' + s.sdlNumber + '\\b', 'i').test(title)) return title;
  return 'SDL ' + s.sdlNumber + ' — ' + title;
}
function sdlPickExclusions(scope) {
  let set = sdlPickExcluded.get(scope);
  if (!set) { set = new Set(); sdlPickExcluded.set(scope, set); }
  return set;
}
function sdlPickKeys(scope, groups) {
  const ex = sdlPickExcluded.get(scope);
  const keys = new Set();
  groups.forEach(g => g.sdls.forEach(s => {
    const k = sdlPickKey(s.examNumber, s.sdlNumber);
    if (s.count > 0 && !(ex && ex.has(k))) keys.add(k);
  }));
  return keys;
}
function sdlPickQuestionTotal(groups, keys) {
  let n = 0;
  groups.forEach(g => g.sdls.forEach(s => {
    if (keys.has(sdlPickKey(s.examNumber, s.sdlNumber))) n += s.count;
  }));
  return n;
}
function sdlPickAllOn(scope, groups) {
  const keys = sdlPickKeys(scope, groups);
  let available = 0;
  groups.forEach(g => g.sdls.forEach(s => { if (s.count > 0) available++; }));
  return available > 0 && keys.size === available;
}
// Questions the simulation can draw: trials already removed, high-yield applied,
// then the batch mix and the checked SDLs. sdlKeys null means every SDL.
function filterSimPool(qs, batchMode, sdlKeys, examOf) {
  return qs.filter(q => {
    if (batchMode && batchMode !== 'mix' && q.batch !== Number(batchMode)) return false;
    if (sdlKeys && !sdlKeys.has(sdlPickKey(examOf(q), q.sdlNumber))) return false;
    return true;
  });
}
function simCountMap(examNumbers, batchMode) {
  const map = new Map();
  examNumbers.forEach(en => {
    allQuestionsForExam(en).forEach(q => {
      if (batchMode && batchMode !== 'mix' && q.batch !== Number(batchMode)) return;
      const k = sdlPickKey(en, q.sdlNumber);
      map.set(k, (map.get(k) || 0) + 1);
    });
  });
  return map;
}
// One group per exam. SDLs that are only trial/textbook are omitted — they never
// enter a simulation. An SDL filtered to 0 by high-yield or batch stays, disabled.
function simSdlGroups(examNumbers, batchMode) {
  const map = simCountMap(examNumbers, batchMode);
  const groups = [];
  examNumbers.forEach(en => {
    const exam = DATA.exams.find(e => e.examNumber === en);
    if (!exam) return;
    const sdls = [];
    exam.sdls.forEach(sdl => {
      if (!(sdl.questions || []).some(q => !isTrialQ(q))) return;
      sdls.push({
        examNumber: en,
        sdlNumber: sdl.sdlNumber,
        title: sdl.title,
        count: map.get(sdlPickKey(en, sdl.sdlNumber)) || 0,
      });
    });
    if (sdls.length) groups.push({ examNumber: en, sdls });
  });
  return groups;
}
function simPoolSizes(examNumber, hasPrior, batchMode, sdlKeys) {
  const curPool = filterSimPool(allQuestionsForExam(examNumber), batchMode, sdlKeys, () => examNumber).length;
  const priorPool = hasPrior ? filterSimPool(allQuestionsForExamsBefore(examNumber), batchMode, sdlKeys, q => q._srcExam).length : 0;
  return { curPool, priorPool };
}
function sdlPickerHtml(scope, groups) {
  if (!groups.length) {
    return `<div class="setup-row sdl-pick" id="sdlPick">
      <div class="setup-label-row"><span class="sdl-pick-heading" id="sdlPickLabel">SDLs to include</span></div>
      <p class="setup-hint" id="sdlPickHint">No SDLs with questions are available for this exam.</p>
    </div>`;
  }
  const selected = sdlPickKeys(scope, groups);
  const total = sdlPickQuestionTotal(groups, selected);
  const multi = groups.length > 1;
  const status = selected.size
    ? `${total} question${total === 1 ? '' : 's'} selected`
    : 'Select at least one SDL';
  return `
    <div class="setup-row sdl-pick" id="sdlPick">
      <div class="setup-label-row">
        <span class="sdl-pick-heading" id="sdlPickLabel">SDLs to include</span>
        <span class="setup-readout" id="sdlPickTotal" aria-live="polite">${status}</span>
      </div>
      <div class="sdl-pick-actions">
        <button type="button" class="btn secondary sdl-pick-all">Select all</button>
        <button type="button" class="btn secondary sdl-pick-none">Select none</button>
        ${multi ? groups.map(g => `<button type="button" class="btn secondary" data-pick-exam="${g.examNumber}">Select ${escapeHtml(examLabel(g.examNumber))}</button>`).join('') : ''}
      </div>
      <div class="sdl-pick-list" id="sdlPickList" role="group" aria-labelledby="sdlPickLabel">
        ${groups.map(g => `
          <div class="sdl-pick-group">
            ${multi ? `<div class="sdl-pick-exam">${escapeHtml(examLabel(g.examNumber))}</div>` : ''}
            ${g.sdls.map(s => {
              const key = sdlPickKey(s.examNumber, s.sdlNumber);
              const id = 'sdlPick-' + key;
              const empty = s.count === 0;
              const on = !empty && selected.has(key);
              return `<label class="sdl-pick-row${empty ? ' is-empty' : ''}">
                <input type="checkbox" id="${id}" data-sdl-key="${key}" ${on ? 'checked' : ''} ${empty ? 'disabled' : ''}>
                <span class="sdl-pick-name">${escapeHtml(sdlPickName(s))}</span>
                <span class="sdl-pick-count">(${s.count} question${s.count === 1 ? '' : 's'})</span>
              </label>`;
            }).join('')}
          </div>`).join('')}
      </div>
      <p class="setup-hint" id="sdlPickHint">${selected.size ? 'The exam draws only from the SDLs checked here. Total Questions, below, is how many of those to use.' : 'Select at least one SDL to start.'}</p>
    </div>`;
}
function bindSdlPicker(scope, groups, opts) {
  opts = opts || {};
  const root = document.getElementById('sdlPick');
  function emit() {
    const keys = sdlPickKeys(scope, groups);
    const total = sdlPickQuestionTotal(groups, keys);
    if (root) root.querySelectorAll('input[data-sdl-key]').forEach(cb => {
      const key = cb.dataset.sdlKey;
      let sdl = null;
      groups.forEach(g => g.sdls.forEach(s => { if (sdlPickKey(s.examNumber, s.sdlNumber) === key) sdl = s; }));
      if (!sdl) return;
      const empty = sdl.count === 0;
      cb.disabled = empty;
      cb.checked = !empty && keys.has(key);
      const row = cb.closest('.sdl-pick-row');
      if (row) row.classList.toggle('is-empty', empty);
      const countEl = row && row.querySelector('.sdl-pick-count');
      if (countEl) countEl.textContent = `(${sdl.count} question${sdl.count === 1 ? '' : 's'})`;
    });
    const status = document.getElementById('sdlPickTotal');
    const fallback = keys.size
      ? `${total} question${total === 1 ? '' : 's'} selected`
      : 'Select at least one SDL';
    if (status) status.textContent = opts.statusText ? opts.statusText(keys, total) : fallback;
    const hint = document.getElementById('sdlPickHint');
    if (hint) hint.textContent = keys.size
      ? (opts.hint || 'The exam draws only from the SDLs checked here. Total Questions, below, is how many of those to use.')
      : 'Select at least one SDL to start.';
    if (opts.onChange) opts.onChange(keys, total);
  }
  function refresh() {
    if (opts.recount) {
      const map = opts.recount();
      groups.forEach(g => g.sdls.forEach(s => {
        s.count = map.get(sdlPickKey(s.examNumber, s.sdlNumber)) || 0;
      }));
    }
    emit();
  }
  if (root) {
    root.querySelectorAll('input[data-sdl-key]').forEach(cb => {
      cb.addEventListener('change', () => {
        const ex = sdlPickExclusions(scope);
        if (cb.checked) ex.delete(cb.dataset.sdlKey); else ex.add(cb.dataset.sdlKey);
        emit();
      });
    });
    const allBtn = root.querySelector('.sdl-pick-all');
    if (allBtn) allBtn.addEventListener('click', () => {
      const ex = sdlPickExclusions(scope);
      groups.forEach(g => g.sdls.forEach(s => ex.delete(sdlPickKey(s.examNumber, s.sdlNumber))));
      emit();
    });
    const noneBtn = root.querySelector('.sdl-pick-none');
    if (noneBtn) noneBtn.addEventListener('click', () => {
      const ex = sdlPickExclusions(scope);
      groups.forEach(g => g.sdls.forEach(s => ex.add(sdlPickKey(s.examNumber, s.sdlNumber))));
      emit();
    });
    root.querySelectorAll('[data-pick-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const en = Number(btn.dataset.pickExam);
        const ex = sdlPickExclusions(scope);
        groups.forEach(g => {
          if (g.examNumber !== en) return;
          g.sdls.forEach(s => ex.delete(sdlPickKey(s.examNumber, s.sdlNumber)));
        });
        emit();
      });
    });
  }
  emit();
  return { refresh };
}
// Shared by Build a Practice Exam and Final Exam Simulation: the SDL picker,
// the batch mix, the pool hint, and Start. One-click presets keep their own buttons.
function bindSimExamControls({ scope, groups, examNumber, hasPrior, priorRangeLabel, isFinal }) {
  const pctSlider = document.getElementById('pctSlider');
  const pctReadout = document.getElementById('pctReadout');
  const totalInput = document.getElementById('totalInput');
  const poolHint = document.getElementById('poolHint');
  const totalError = document.getElementById('totalError');
  const startBtn = document.getElementById('startSetupBtn');
  const timer = bindExamTimer(() => totalInput.value);
  let totalTouched = false;

  function currentSettings() {
    const pctCurrent = hasPrior && pctSlider ? Number(pctSlider.value) : 100;
    const batchMode = document.querySelector('input[name="batchMode"]:checked').value;
    const total = Number(totalInput.value);
    return { pctCurrent, batchMode, total, timed: timer.timed(), minutesPerQuestion: timer.minutesPerQuestion() };
  }
  function poolOf(batchMode) {
    return simPoolSizes(examNumber, hasPrior, batchMode, sdlPickKeys(scope, groups));
  }
  function showBuildError(text) {
    totalError.textContent = text;
    totalError.style.display = 'block';
    const tab = document.getElementById('setupTabBuild');
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
  }
  function syncPool(fromPicker) {
    const { batchMode, total } = currentSettings();
    const { curPool, priorPool } = poolOf(batchMode);
    const max = curPool + priorPool;
    const none = sdlPickKeys(scope, groups).size === 0;
    const from = `${curPool} from ${examLabel(examNumber)}` + (hasPrior ? `, ${priorPool} from ${priorRangeLabel}` : '');
    if (poolHint) poolHint.textContent = `Available with this batch filter and the SDLs selected above: ${from} (combined max ${max}).`;
    if (totalInput) totalInput.max = String(Math.max(1, max));
    // Until Total Questions is edited by hand, a subset uses every question
    // those SDLs have. A hand-typed total is only pulled down when the pool
    // shrinks past it, so Start and the timer stay on a real count.
    const allOn = sdlPickAllOn(scope, groups);
    let shown = total;
    if (totalInput && !none && max > 0) {
      if (fromPicker && !totalTouched && !allOn) shown = max;
      else if (Number.isFinite(shown) && shown > max) shown = max;
      if (Number.isFinite(shown) && shown >= 1 && totalInput.value !== String(shown)) totalInput.value = String(shown);
    }
    let message = '';
    if (none) message = 'Select at least one SDL.';
    else if (!Number.isFinite(shown) || shown < 1) message = 'Enter a valid number of questions (at least 1).';
    else if (shown > max) message = `Only ${max} questions are available with this batch filter and the selected SDLs — you asked for ${shown}. Lower the count, select more SDLs, or switch to "Mix Both Batches."`;
    if (totalError) {
      totalError.textContent = message;
      totalError.style.display = message ? 'block' : 'none';
    }
    if (startBtn) {
      startBtn.disabled = !!message;
      if (none) startBtn.title = 'Select at least one SDL';
      else if (message) startBtn.title = 'Lower Total Questions to fit the selected SDLs';
      else startBtn.removeAttribute('title');
    }
    timer.update();
  }

  if (pctSlider && pctReadout) {
    pctSlider.addEventListener('input', () => {
      pctReadout.textContent = `${pctSlider.value}% ${examLabel(examNumber)} · ${100 - pctSlider.value}% ${priorRangeLabel}`;
    });
  }
  const picker = bindSdlPicker(scope, groups, {
    onChange: () => syncPool(true),
    recount() {
      const mode = (document.querySelector('input[name="batchMode"]:checked') || {}).value || 'mix';
      return simCountMap(groups.map(g => g.examNumber), mode);
    },
  });
  document.querySelectorAll('input[name="batchMode"]').forEach(radio => {
    radio.addEventListener('change', () => picker.refresh());
  });
  if (totalInput) totalInput.addEventListener('input', (e) => {
    if (e.isTrusted) totalTouched = true;
    syncPool(false);
  });
  if (startBtn) startBtn.addEventListener('click', () => {
    const { pctCurrent, batchMode, total, timed, minutesPerQuestion } = currentSettings();
    const keys = sdlPickKeys(scope, groups);
    if (!keys.size) { showBuildError('Select at least one SDL.'); return; }
    if (!Number.isFinite(total) || total < 1) {
      showBuildError('Enter a valid number of questions (at least 1).');
      return;
    }
    const { curPool, priorPool } = poolOf(batchMode);
    if (total > curPool + priorPool) {
      showBuildError(`Only ${curPool + priorPool} questions are available with this batch filter and the selected SDLs — you asked for ${total}. Lower the count, select more SDLs, or switch to "Mix Both Batches."`);
      return;
    }
    if (totalError) totalError.style.display = 'none';
    const composed = buildCustomExamQuestions(examNumber, { pctCurrent, batchMode, total, hasPrior, sdlKeys: keys });
    if (!composed.questions.length) { showBuildError('No questions match these filters.'); return; }
    beginExamSession(examNumber, composed.questions, { isFinal: !!isFinal, timed, secondsPerQuestion: minutesPerQuestion * 60 });
  });
  return { currentSettings, syncPool };
}

/* ── Custom Exam Builder (weighted current/prior content + batch mix) ── */
function renderExamSetup(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }

  const priorPoolAll = examNumber > 1 ? allQuestionsForExamsBefore(examNumber) : [];
  const hasPrior = priorPoolAll.length > 0;
  const priorRangeLabel = examNumber > 2 ? `Exams 1–${examNumber - 1}` : `Exam 1`;

  const currentAllCount = allQuestionsForExam(examNumber).length;
  const priorAllCount = priorPoolAll.length;

  // Sensible defaults, recalculated client-side as controls change.
  const defaultPct = 70;
  const defaultBatch = 'mix';
  const initialBatch = (builderRestore && builderRestore.batch) || defaultBatch;
  const defaultTotal = currentAllCount;
  const splitCards = splitCardsHtml(examNumber, 'using the timer in Settings');
  const examNumbers = DATA.exams.map(e => e.examNumber).filter(n => n <= examNumber).sort((a, b) => a - b);
  const sdlScope = 'examsetup-' + examNumber;
  const sdlGroups = simSdlGroups(examNumbers, initialBatch);

  const buildHtml = `
    <div class="setup-card">
      ${hasPrior ? `
      <div class="setup-row">
        <div class="setup-label-row">
          <label for="pctSlider">Content Source</label>
          <span id="pctReadout" class="setup-readout">${defaultPct}% ${examLabel(examNumber)} · ${100 - defaultPct}% ${priorRangeLabel}</span>
        </div>
        <input type="range" id="pctSlider" min="0" max="100" step="5" value="${defaultPct}">
        <div class="setup-hint">Real exam structure: ~70% this week's material (${examLabel(examNumber)}), ~30% carried over from prior weeks' content across ${priorRangeLabel}, not just the immediately-preceding exam. Drag to change the mix.</div>
      </div>
      ` : `
      <div class="setup-row">
        <div class="setup-hint">Exam 1 has no prior exam to blend in — this simulation will draw 100% from Exam 1 content.</div>
      </div>
      `}

      <div class="setup-row">
        <div class="setup-label-row"><label>Batch Mix</label></div>
        <div class="radio-group" id="batchGroup">
          <label class="radio-option"><input type="radio" name="batchMode" value="mix" ${initialBatch === 'mix' ? 'checked' : ''}> Mix Both Batches</label>
          <label class="radio-option"><input type="radio" name="batchMode" value="1" ${initialBatch === '1' ? 'checked' : ''}> Batch 1 Only — Quick Recall</label>
          <label class="radio-option"><input type="radio" name="batchMode" value="2" ${initialBatch === '2' ? 'checked' : ''}> Batch 2 Only — Deep Vignettes</label>
        </div>
      </div>

      ${sdlPickerHtml(sdlScope, sdlGroups)}

      <div class="setup-row">
        <div class="setup-label-row"><label for="totalInput">Total Questions</label></div>
        <input type="number" id="totalInput" class="number-input" min="1" max="${Math.max(1, currentAllCount + priorAllCount)}" step="1" value="${defaultTotal}">
        <div class="setup-hint" id="poolHint"></div>
        <div class="setup-hint" id="totalError" style="color: var(--red); display: none;"></div>
      </div>
    </div>`;

  main.innerHTML = `
    <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
    <h1>Build a Practice Exam</h1>
    <p class="subtitle">Mirror the real exam's structure, or customize the mix.</p>
    ${splitCards ? `
    <div class="section-label">One-Click Presets</div>
    ${splitCards}
    <div class="section-label">Custom Mix</div>` : ''}
    ${examBuilderTabsHtml(buildHtml)}
    <button class="btn setup-start" id="startSetupBtn">Start Simulation</button>
  `;

  document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
  bindExamBuilderTabs();

  const controls = bindSimExamControls({
    scope: sdlScope, groups: sdlGroups, examNumber, hasPrior, priorRangeLabel, isFinal: false,
  });
  // A split card here starts right away, using the timer on the Settings tab.
  // It is the one-click preset, so it keeps the full split rather than the SDL subset.
  main.querySelectorAll('.split-card').forEach(card => {
    card.addEventListener('click', () => {
      const preset = findSplitPreset(card.dataset.split);
      if (!preset) return;
      const { timed, minutesPerQuestion } = controls.currentSettings();
      startSplit(preset, { timed, secondsPerQuestion: minutesPerQuestion * 60 });
    });
  });
  bindBuilderSettings(() => renderExamSetup(examNumber));
  controls.syncPool();
}

/* Randomly composes a question set for a custom exam simulation, blending
   current-exam content with prior-weeks content per the requested percentage,
   optionally restricted to a single batch and to the checked SDLs (sdlKeys).
   The "prior" pool spans every exam
   block before this one (Exam 1..examNumber-1), not just the exam immediately
   before it — real exam structure carries content forward from any earlier
   week, not specifically the last exam. */
function buildCustomExamQuestions(examNumber, { pctCurrent, batchMode, total, hasPrior, sdlKeys }) {
  const currentPool = filterSimPool(allQuestionsForExam(examNumber), batchMode, sdlKeys, () => examNumber);
  const priorPool = hasPrior ? filterSimPool(allQuestionsForExamsBefore(examNumber), batchMode, sdlKeys, q => q._srcExam) : [];

  let currentTarget, priorTarget;
  if (!hasPrior || priorPool.length === 0) {
    currentTarget = total;
    priorTarget = 0;
  } else {
    currentTarget = Math.round(total * pctCurrent / 100);
    priorTarget = total - currentTarget;
  }

  let currentTake = Math.min(currentTarget, currentPool.length);
  let priorTake = Math.min(priorTarget, priorPool.length);

  // If one pool came up short, backfill from the other pool's remaining capacity.
  let shortfall = (currentTarget - currentTake) + (priorTarget - priorTake);
  if (shortfall > 0) {
    const currentRemaining = currentPool.length - currentTake;
    const addToCurrent = Math.min(shortfall, currentRemaining);
    currentTake += addToCurrent;
    shortfall -= addToCurrent;
    const priorRemaining = priorPool.length - priorTake;
    const addToPrior = Math.min(shortfall, priorRemaining);
    priorTake += addToPrior;
  }

  const currentChosen = shuffle(currentPool).slice(0, currentTake)
    .map(q => Object.assign({}, q, { sourceExamNumber: examNumber, sourceTag: 'current' }));
  // Prior pool now spans multiple exams — preserve each question's own originating exam
  // number (`_srcExam`, set by allQuestionsForExamsBefore) rather than forcing a single
  // prior exam number, so the results breakdown can show exactly where each question came
  // from even when the 30% is drawn from more than one earlier exam block.
  const priorChosen = shuffle(priorPool).slice(0, priorTake)
    .map(q => Object.assign({}, q, { sourceExamNumber: q._srcExam, sourceTag: 'prior' }));

  return { questions: shuffle(currentChosen.concat(priorChosen)) };
}

/* ── Final Exam mode (50/50 cumulative: last exam vs. everything before it) ──
   Reuses buildCustomExamQuestions/beginExamSession exactly like the per-exam
   Custom Exam Builder, just with the "current" exam fixed to the last exam
   block in the whole dataset (not whichever exam the user is browsing) and a
   50/50 default split instead of 70/30, matching the real final's cumulative
   structure: 50% from the most recent week's material, 50% from every week
   before it, not weighted toward "just the last exam" either. */
function lastExamNumber() {
  return Math.max(...DATA.exams.map(e => e.examNumber));
}

/* ── Final Exam presets (one click, configured per block) ──────────────────
   A block can publish its real final's announced distribution in
   QUIZ_CONFIG.finalPresets. `perSdl` maps an exam number to the [min, max]
   questions drawn from EACH of that exam's SDLs, e.g. { 1: [2, 3], 4: [5, 6] };
   every run picks a count inside the range per SDL, so repeated runs vary the
   way an "approximately 2-3 per SDL" exam does. Exams missing from perSdl
   contribute nothing, and blocks without presets see no change at all. */
function finalPresets() {
  const list = Array.isArray(QUIZ_CONFIG.finalPresets) ? QUIZ_CONFIG.finalPresets : [];
  return list.filter(p => p && p.id && p.name && p.perSdl && DATA.exams.some(e => presetRange(p, e.examNumber)));
}
function findFinalPreset(id) {
  return finalPresets().find(p => p.id === id) || null;
}
function presetRange(preset, examNumber) {
  const r = preset.perSdl[examNumber];
  if (!Array.isArray(r) || r.length !== 2 || !r.every(Number.isFinite)) return null;
  return [Math.max(0, Math.min(r[0], r[1])), Math.max(0, r[0], r[1])];
}
// e.g. "2–3 per SDL from Exams 1–2 · 1–2 per SDL from Exam 3 · 5–6 per SDL from Exam 4"
function presetSummary(preset) {
  const groups = [];
  DATA.exams.slice().sort((a, b) => a.examNumber - b.examNumber).forEach(e => {
    const r = presetRange(preset, e.examNumber);
    if (!r) return;
    const key = r[0] === r[1] ? `${r[0]}` : `${r[0]}–${r[1]}`;
    const last = groups[groups.length - 1];
    if (last && last.key === key && last.exams[last.exams.length - 1] === e.examNumber - 1) last.exams.push(e.examNumber);
    else groups.push({ key, exams: [e.examNumber] });
  });
  return groups.map(g => `${g.key} per SDL from ${g.exams.length > 1 ? `Exams ${g.exams[0]}–${g.exams[g.exams.length - 1]}` : `${examLabel(g.exams[0])}`}`).join(' · ');
}
// [fewest, most] questions a run can hold, capped by what each SDL actually has
// under the current filters (High-Yield Only Mode can shrink an SDL's pool).
function presetCountRange(preset) {
  let lo = 0, hi = 0;
  DATA.exams.forEach(e => {
    const r = presetRange(preset, e.examNumber);
    if (!r) return;
    const pool = allQuestionsForExam(e.examNumber);
    e.sdls.forEach(sdl => {
      const n = pool.filter(q => q.sdlNumber === sdl.sdlNumber).length;
      lo += Math.min(r[0], n);
      hi += Math.min(r[1], n);
    });
  });
  return [lo, hi];
}
function buildPresetExamQuestions(preset) {
  const finalExam = lastExamNumber();
  let chosen = [];
  DATA.exams.forEach(e => {
    const r = presetRange(preset, e.examNumber);
    if (!r) return;
    const pool = allQuestionsForExam(e.examNumber);
    e.sdls.forEach(sdl => {
      const want = r[0] + Math.floor(Math.random() * (r[1] - r[0] + 1));
      const picked = shuffle(pool.filter(q => q.sdlNumber === sdl.sdlNumber)).slice(0, want);
      chosen = chosen.concat(picked.map(q => Object.assign({}, q, {
        sourceExamNumber: e.examNumber,
        sourceTag: e.examNumber === finalExam ? 'current' : 'prior',
      })));
    });
  });
  return shuffle(chosen);
}
function startFinalPreset(preset, { timed = true, secondsPerQuestion = 90 } = {}) {
  if (loadExamSessionSnapshot() && !confirm('Start a new exam? The exam you have in progress will be discarded.')) return;
  const questions = buildPresetExamQuestions(preset);
  if (questions.length === 0) {
    alert(`No questions match ${preset.name} with the current settings.`);
    return;
  }
  beginExamSession(lastExamNumber(), questions, { isFinal: true, presetId: preset.id, timed, secondsPerQuestion });
}
// Title for an exam session or a saved snapshot of one.
function examSessionLabel(s) {
  if (s.splitId) {
    const split = findSplitPreset(s.splitId);
    return split ? split.name : 'Objective Split';
  }
  const preset = s.presetId ? findFinalPreset(s.presetId) : null;
  if (s.presetId) return `Final Exam — ${preset ? preset.name : 'Preset'}`;
  return s.isFinal ? 'Final Exam Simulation' : `${examLabel(s.examNumber)} Simulation`;
}
function examScoreKey(s) {
  if (s.splitId) return `split-${s.splitId}`;
  if (s.presetId) return `final-preset-${s.presetId}`;
  return s.isFinal ? 'final-exam' : `exam-${s.examNumber}`;
}
function finalPresetCardsHtml(note) {
  return finalPresets().map(p => {
    const [lo, hi] = presetCountRange(p);
    return `
    <div class="action-card final-preset-card" data-preset="${escapeHtml(p.id)}"${p.source ? ` title="${escapeHtml(p.source)}"` : ''}>
      <span class="icon">&#128203;</span>
      <div>
        <div class="sdl-title">${escapeHtml(p.name)}</div>
        <div class="action-label">One click: ${escapeHtml(presetSummary(p))} · ${lo === hi ? lo : `${lo}–${hi}`} questions, ${note}</div>
      </div>
    </div>`;
  }).join('');
}

/* ── Objective splits (every objective once, configured per block) ────────
   A block can publish an exam that samples each learning objective of one exam
   in QUIZ_CONFIG.splitPresets: { id, name, exam, perObjective (default 1),
   extra (default 0) }. Every run draws `perObjective` random questions from
   each objective of each SDL in `exam`, in SDL then objective order, and puts
   `extra` more at the end, drawn at random from the rest of that exam's pool —
   or, with `extraExams: [1]`, one each from that many random objectives of those
   earlier exams (a cumulative review slice; `extraLabel` names it, e.g. "Week 1").
   With two or more (`extraExams: [1, 2]`) the picks take turns between the exams.
   Trial batches (isTrialQ) are left out as everywhere else, but High-Yield Only Mode is
   ignored: the split's size is set by the objective count, and some objectives
   have no high-yield questions at all. Blocks without splits see no change. */
function splitPresets() {
  const list = Array.isArray(QUIZ_CONFIG.splitPresets) ? QUIZ_CONFIG.splitPresets : [];
  return list.filter(p => p && p.id && p.name && DATA.exams.some(e => e.examNumber === p.exam));
}
function findSplitPreset(id) {
  return splitPresets().find(p => p.id === id) || null;
}
function splitPerObjective(preset) {
  return Number.isFinite(preset.perObjective) && preset.perObjective >= 1 ? Math.floor(preset.perObjective) : 1;
}
function splitExtra(preset) {
  return Number.isFinite(preset.extra) && preset.extra > 0 ? Math.floor(preset.extra) : 0;
}
// One group per objective that has questions: { sdl, objective, questions }.
function splitObjectiveGroups(preset) { return examObjectiveGroups(preset.exam); }
const splitExtraExams = preset => Array.isArray(preset.extraExams) && preset.extraExams.length ? preset.extraExams : null;
function examObjectiveGroups(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) return [];
  const groups = [];
  exam.sdls.slice().sort((a, b) => a.sdlNumber - b.sdlNumber).forEach(sdl => {
    const byObjective = new Map();
    sdl.questions.forEach(q => {
      if (isTrialQ(q)) return;
      if (!byObjective.has(q.objective)) byObjective.set(q.objective, []);
      byObjective.get(q.objective).push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title }));
    });
    Array.from(byObjective.keys()).sort((a, b) => a - b).forEach(objective => {
      groups.push({ sdl, objective, questions: byObjective.get(objective) });
    });
  });
  return groups;
}
// How many objectives the split covers, and how many questions a run holds.
function splitGroupAllowed(preset, g, sdlKeys) {
  return !sdlKeys || sdlKeys.has(sdlPickKey(preset.exam, g.sdl.sdlNumber));
}
function splitCounts(preset, sdlKeys) {
  const groups = splitObjectiveGroups(preset).filter(g => splitGroupAllowed(preset, g, sdlKeys));
  const per = splitPerObjective(preset);
  const core = groups.reduce((s, g) => s + Math.min(per, g.questions.length), 0);
  const xs = splitExtraExams(preset);
  const pool = xs ? xs.reduce((s, n) => s + examObjectiveGroups(n).length, 0) + core   // one per earlier-exam objective
    : groups.reduce((s, g) => s + g.questions.length, 0);
  const extra = Math.min(splitExtra(preset), pool - core);
  return { objectives: groups.length, core, extra, total: core + extra };
}
function buildSplitQuestions(preset, sdlKeys) {
  const per = splitPerObjective(preset);
  const core = [], rest = [];
  splitObjectiveGroups(preset).forEach(g => {
    if (!splitGroupAllowed(preset, g, sdlKeys)) return;
    const picked = shuffle(g.questions);
    core.push(...picked.slice(0, per));
    rest.push(...picked.slice(per));
  });
  const xs = splitExtraExams(preset);
  if (xs) {
    // several earlier exams: take turns between them (each one's objectives shuffled), so the review is a real mix
    const lanes = xs.map(n => shuffle(examObjectiveGroups(n))), mix = [];
    for (let i = 0; mix.length < splitExtra(preset) && lanes.some(l => l.length); i++) { const l = lanes[i % lanes.length]; if (l.length) mix.push(shuffle(l.shift().questions)[0]); }
    return core.concat(mix);
  }
  return core.concat(shuffle(rest).slice(0, splitExtra(preset)));
}
function startSplit(preset, { timed = true, secondsPerQuestion = 90, sdlKeys = null } = {}) {
  if (loadExamSessionSnapshot() && !confirm('Start a new exam? The exam you have in progress will be discarded.')) return;
  const questions = buildSplitQuestions(preset, sdlKeys);
  if (questions.length === 0) {
    alert(`No questions are available for ${preset.name}.`);
    return;
  }
  beginExamSession(preset.exam, questions, { splitId: preset.id, timed, secondsPerQuestion });
}
// e.g. "1 question from each of Exam 1's 47 objectives + 3 random · 50 questions"
function splitSummary(preset) {
  const per = splitPerObjective(preset);
  const { objectives, extra, total } = splitCounts(preset);
  const xs = splitExtraExams(preset);
  return `${per} question${per === 1 ? '' : 's'} from each of ${examLabel(preset.exam)}'s ${objectives} objectives${extra ? ` + ${extra} ${xs ? `${preset.extraLabel || 'Exam ' + xs.join(' & ')} review` : 'random'}` : ''} · ${total} questions`;
}
// Cards for the home screen, or for one exam's pages when examNumber is given.
// `note` is appended to the label, e.g. on the exam setup page.
function splitCardsHtml(examNumber, note) {
  return splitPresets().filter(p => examNumber == null || p.exam === examNumber).map(p => {
    const score = getScore(`split-${p.id}`);
    return `
    <div class="action-card split-card" data-split="${escapeHtml(p.id)}">
      <span class="icon">&#127919;</span>
      <div>
        <div class="sdl-title">${escapeHtml(p.name)}</div>
        <div class="action-label">${escapeHtml(splitSummary(p))}${note ? `, ${note}` : ''}${score ? ` · Last: ${score.last.correct}/${score.last.total}` : ''}</div>
      </div>
    </div>`;
  }).join('');
}
function bindSplitCards() {
  main.querySelectorAll('.split-card').forEach(card => {
    card.addEventListener('click', () => setRoute(`split/${encodeURIComponent(card.dataset.split)}`));
  });
}

// SDLs the split can draw its core from, with how many questions each one adds to a run.
function splitSdlGroups(preset) {
  const exam = DATA.exams.find(e => e.examNumber === preset.exam);
  if (!exam) return [];
  const per = splitPerObjective(preset);
  const counts = new Map();
  splitObjectiveGroups(preset).forEach(g => {
    const row = counts.get(g.sdl.sdlNumber) || {
      examNumber: preset.exam, sdlNumber: g.sdl.sdlNumber, title: g.sdl.title, count: 0,
    };
    row.count += Math.min(per, g.questions.length);
    counts.set(g.sdl.sdlNumber, row);
  });
  const sdls = [];
  exam.sdls.forEach(sdl => { const row = counts.get(sdl.sdlNumber); if (row) sdls.push(row); });
  return sdls.length ? [{ examNumber: preset.exam, sdls }] : [];
}
function splitLeadText(preset, counts, allOn) {
  const per = splitPerObjective(preset);
  const { objectives, core, extra, total } = counts;
  if (!objectives) return 'Select at least one SDL. A run is drawn only from the SDLs you check.';
  const xs = splitExtraExams(preset);
  const xName = preset.extraLabel || (xs ? examLabel(xs.join(' & ')) : '');
  const extraWhere = xs
    ? `from ${extra} different random objectives of ${xName} (${examLabel(xs.join(' & '))}) — ${total ? Math.round(100 * extra / total) : 0}% of the run`
    : (allOn ? `at random from the rest of ${examLabel(preset.exam)}` : 'at random from the rest of the selected SDLs');
  const extraPositions = extra === 1 ? `question ${total}` : `questions ${core + 1}–${total}`;
  const head = allOn ? `Every objective in ${examLabel(preset.exam)}` : `Selected SDLs of ${examLabel(preset.exam)}`;
  return `${head}: ${per} random question${per === 1 ? '' : 's'} from each of its ${objectives} objectives, in SDL order (${core} questions)${extra ? `, then ${extra} more picked ${extraWhere} as ${extraPositions}` : ''}. ${total} questions in all, drawn fresh every run.`;
}
function splitTableRows(preset, keys, counts, allOn) {
  const per = splitPerObjective(preset);
  const bySdl = new Map();
  splitObjectiveGroups(preset).forEach(g => {
    if (keys && !keys.has(sdlPickKey(preset.exam, g.sdl.sdlNumber))) return;
    const row = bySdl.get(g.sdl.sdlNumber) || { title: g.sdl.title, objectives: 0, questions: 0 };
    row.objectives++;
    row.questions += Math.min(per, g.questions.length);
    bySdl.set(g.sdl.sdlNumber, row);
  });
  const xs = splitExtraExams(preset);
  const xName = preset.extraLabel || (xs ? examLabel(xs.join(' & ')) : '');
  const rows = Array.from(bySdl.values())
    .map(r => `<tr><td>${escapeHtml(r.title)}</td><td>${r.objectives}</td><td>${r.questions}</td></tr>`)
    .join('');
  const extraLabel = xs
    ? `${escapeHtml(xName)} review — one each from random ${examLabel(xs.join(' & '))} objectives`
    : (allOn ? `Random extras from any ${examLabel(preset.exam)} SDL` : 'Random extras from the selected SDLs');
  const extra = counts.extra ? `<tr><td>${extraLabel}</td><td>—</td><td>${counts.extra}</td></tr>` : '';
  return `${rows}${extra}<tr><td><b>Total</b></td><td><b>${counts.objectives}</b></td><td><b>${counts.total}</b></td></tr>`;
}
function renderSplitSetup(id) {
  const preset = findSplitPreset(id);
  if (!preset) { renderHome(); return; }
  const settings = loadSettings();
  const score = getScore(`split-${preset.id}`);
  const sdlScope = 'split-' + preset.id;
  const sdlGroups = splitSdlGroups(preset);

  const buildHtml = `
    ${settings.hyOnly ? '<p class="setup-hint">⚡ High-Yield Only Mode does not apply here: this split always covers every objective, including those with no high-yield questions.</p>' : ''}
    ${sdlPickerHtml(sdlScope, sdlGroups)}
    <div class="section-label">What Each Run Draws</div>
    <table class="breakdown-table">
      <thead><tr><th>SDL</th><th>Objectives</th><th>Questions</th></tr></thead>
      <tbody id="splitTableBody"></tbody>
    </table>`;

  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; Home</button>
    <h1>${escapeHtml(preset.name)}</h1>
    <p class="subtitle" id="splitLead"></p>
    ${score ? `<p class="setup-hint">Last run: ${score.last.correct}/${score.last.total}${score.best.correct === score.last.correct && score.best.total === score.last.total ? '' : ` · Best: ${score.best.correct}/${score.best.total}`}</p>` : ''}
    ${examBuilderTabsHtml(buildHtml)}
    <button class="btn setup-start" id="startSplitBtn">Start ${escapeHtml(preset.name)}</button>
  `;

  document.getElementById('backHome').addEventListener('click', () => setRoute(''));
  bindExamBuilderTabs();
  let runTotal = 0;
  let pickedKeys = sdlPickKeys(sdlScope, sdlGroups);
  const timer = bindExamTimer(() => runTotal);
  function paintSplit(keys) {
    pickedKeys = keys;
    const counts = keys.size ? splitCounts(preset, keys) : { objectives: 0, core: 0, extra: 0, total: 0 };
    const allOn = sdlPickAllOn(sdlScope, sdlGroups);
    runTotal = counts.total;
    const lead = document.getElementById('splitLead');
    if (lead) lead.textContent = splitLeadText(preset, counts, allOn);
    const body = document.getElementById('splitTableBody');
    if (body) body.innerHTML = splitTableRows(preset, keys, counts, allOn);
    const start = document.getElementById('startSplitBtn');
    if (start) {
      start.disabled = !keys.size || counts.total < 1;
      if (!keys.size) start.title = 'Select at least one SDL';
      else start.removeAttribute('title');
    }
    timer.update();
  }
  bindSdlPicker(sdlScope, sdlGroups, {
    onChange: paintSplit,
    hint: 'A run draws from the SDLs checked here. The count on each row is how many questions that SDL adds.',
    statusText(keys) {
      if (!keys.size) return 'Select at least one SDL';
      const n = splitCounts(preset, keys).total;
      return `${n} question${n === 1 ? '' : 's'} this run`;
    },
  });

  document.getElementById('startSplitBtn').addEventListener('click', () => {
    if (!pickedKeys.size) return;
    startSplit(preset, { timed: timer.timed(), secondsPerQuestion: timer.minutesPerQuestion() * 60, sdlKeys: pickedKeys });
  });
  bindBuilderSettings(() => renderSplitSetup(id));
}

function renderFinalExamSetup() {
  const examNumber = lastExamNumber();
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }

  const priorPoolAll = allQuestionsForExamsBefore(examNumber);
  const hasPrior = priorPoolAll.length > 0;
  const priorRangeLabel = examNumber > 2 ? `Exams 1–${examNumber - 1}` : `Exam 1`;

  const currentAllCount = allQuestionsForExam(examNumber).length;
  const priorAllCount = priorPoolAll.length;

  const defaultPct = 50;
  const defaultBatch = 'mix';
  const initialBatch = (builderRestore && builderRestore.batch) || defaultBatch;
  const defaultTotal = currentAllCount + priorAllCount;
  const examNumbers = DATA.exams.map(e => e.examNumber).sort((a, b) => a - b);
  const sdlScope = 'final-examsetup';
  const sdlGroups = simSdlGroups(examNumbers, initialBatch);

  if (!hasPrior) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Final Exam Simulation</h1>
      ${examBuilderTabsHtml(`<p class="empty-state">Final Exam mode needs at least two exam blocks — only ${examLabel(examNumber)} exists so far. Come back once an earlier exam's content is available to blend in.</p>`)}
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    bindExamBuilderTabs();
    bindExamTimer(0);
    bindBuilderSettings(() => renderFinalExamSetup());
    return;
  }

  const buildHtml = `
    <div class="setup-card">
      <div class="setup-row">
        <div class="setup-label-row">
          <label for="pctSlider">Content Source</label>
          <span id="pctReadout" class="setup-readout">${defaultPct}% ${examLabel(examNumber)} · ${100 - defaultPct}% ${priorRangeLabel}</span>
        </div>
        <input type="range" id="pctSlider" min="0" max="100" step="5" value="${defaultPct}">
        <div class="setup-hint">Real final exam structure: ~50% the most recent week (${examLabel(examNumber)}), ~50% carried over from any earlier week across ${priorRangeLabel}. Drag to change the mix.</div>
      </div>

      <div class="setup-row">
        <div class="setup-label-row"><label>Batch Mix</label></div>
        <div class="radio-group" id="batchGroup">
          <label class="radio-option"><input type="radio" name="batchMode" value="mix" ${initialBatch === 'mix' ? 'checked' : ''}> Mix Both Batches</label>
          <label class="radio-option"><input type="radio" name="batchMode" value="1" ${initialBatch === '1' ? 'checked' : ''}> Batch 1 Only — Quick Recall</label>
          <label class="radio-option"><input type="radio" name="batchMode" value="2" ${initialBatch === '2' ? 'checked' : ''}> Batch 2 Only — Deep Vignettes</label>
        </div>
      </div>

      ${sdlPickerHtml(sdlScope, sdlGroups)}

      <div class="setup-row">
        <div class="setup-label-row"><label for="totalInput">Total Questions</label></div>
        <input type="number" id="totalInput" class="number-input" min="1" max="${Math.max(1, currentAllCount + priorAllCount)}" step="1" value="${defaultTotal}">
        <div class="setup-hint" id="poolHint"></div>
        <div class="setup-hint" id="totalError" style="color: var(--red); display: none;"></div>
      </div>
    </div>`;

  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; Home</button>
    <h1>Final Exam Simulation</h1>
    <p class="subtitle">Cumulative structure: ~50% ${examLabel(examNumber)} (the most recent week's material), ~50% pooled from every week before it (${priorRangeLabel}) — not weighted toward just the last exam.</p>
    ${finalPresets().length ? `
    <div class="section-label">One-Click Presets</div>
    ${finalPresetCardsHtml('using the timer in Settings')}
    <div class="section-label">Custom Mix</div>` : ''}
    ${examBuilderTabsHtml(buildHtml)}
    <button class="btn setup-start" id="startSetupBtn">Start Final Exam Simulation</button>
  `;

  document.getElementById('backHome').addEventListener('click', () => setRoute(''));
  bindExamBuilderTabs();

  const controls = bindSimExamControls({
    scope: sdlScope, groups: sdlGroups, examNumber, hasPrior, priorRangeLabel, isFinal: true,
  });
  // One-click presets keep the announced per-SDL distribution; the picker filters Custom Mix.
  main.querySelectorAll('.final-preset-card').forEach(card => {
    card.addEventListener('click', () => {
      const preset = findFinalPreset(card.dataset.preset);
      if (!preset) return;
      const { timed, minutesPerQuestion } = controls.currentSettings();
      startFinalPreset(preset, { timed, secondsPerQuestion: minutesPerQuestion * 60 });
    });
  });
  bindBuilderSettings(() => renderFinalExamSetup());
  controls.syncPool();
}

/* ── Batch picker (per-SDL) ───────────────────────────────────────────── */
function renderBatchPicker(sdlNumber) {
  const found = findSdl(sdlNumber);
  if (!found) { renderHome(); return; }
  const { sdl, examNumber } = found;
  const settings = loadSettings();
  const visible = visibleQuestions(sdl);

  const batch1Count = visible.filter(q => q.batch === 1).length;
  const batch2Count = visible.filter(q => q.batch === 2).length;
  const trialCounts = TRIAL_KEYS.map(b => [b, visible.filter(q => q.batch === b).length]).filter(([, n]) => n);
  const classicBoth = batch1Count > 0 && batch2Count > 0;

  // Build the list of selectable options. If there's only one, skip the picker entirely.
  const options = [];
  if (batch1Count) options.push({ key: '1', title: 'Batch 1 — Quick Recall', meta: `${batch1Count} questions`, scoreKey: `sdl-${sdlNumber}-b1` });
  if (batch2Count) options.push({ key: '2', title: 'Batch 2 — Deep Vignettes', meta: `${batch2Count} questions`, scoreKey: `sdl-${sdlNumber}-b2` });
  if (classicBoth) options.push({ key: 'all', title: 'Both Batches', meta: `${batch1Count + batch2Count} questions`, scoreKey: `sdl-${sdlNumber}` });
  // Trial rows: an afterBatch2 trial goes right under Batch 2 (after any earlier trial row
  // placed there), otherwise at the end.
  let afterB2 = 0;
  trialCounts.forEach(([b, n]) => {
    const T = TRIAL_BATCHES[b];
    const trialOpt = { key: String(b), title: escapeHtml(T.title), meta: `${n} question${n === 1 ? '' : 's'} · ${escapeHtml(T.meta)}`, scoreKey: `sdl-${sdlNumber}-b${b}`, rowClass: T.rowClass };
    const b2 = options.findIndex(o => o.key === '2');
    if (T.afterBatch2 && b2 >= 0) options.splice(b2 + 1 + afterB2++, 0, trialOpt); else options.push(trialOpt);
  });

  if (options.length === 0) {
    // A titled SDL with no questions yet is the coming-soon skeleton. The high-yield
    // message is only for an SDL that has questions, all filtered out.
    const emptyMsg = sdl.questions.length
      ? 'No high-yield questions in this SDL. Turn off High-Yield Only Mode on the Home screen to practice all questions here.'
      : 'Questions for this SDL are coming soon.';
    main.innerHTML = `
      <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
      <h1>${escapeHtml(sdl.title)}</h1>
      <p class="empty-state">${emptyMsg}</p>
    `;
    document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
    return;
  }
  if (options.length === 1) {
    renderPracticeStart(sdlNumber, options[0].key);
    return;
  }

  const scoreFor = (key) => {
    const s = getScore(key);
    return s ? `<div class="sdl-score">Last: ${s.last.correct}/${s.last.total}</div>` : `<div class="sdl-score none">Not attempted</div>`;
  };

  const rows = options.map(opt => `
    <div class="sdl-row ${opt.rowClass || ''}" data-batch="${opt.key}">
      <div>
        <div class="sdl-title">${opt.title}</div>
        <div class="sdl-meta">${opt.meta}</div>
      </div>
      ${scoreFor(opt.scoreKey)}
    </div>`).join('');

  main.innerHTML = `
    <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
    <h1>${escapeHtml(sdl.title)}</h1>
    <p class="subtitle">Choose which batch to practice.${settings.hyOnly ? ' <strong>⚡ High-Yield Only Mode is ON</strong> — counts below are already filtered.' : ''}</p>
    <div class="sdl-list">${rows}</div>
    ${trialCounts.map(([b]) => TRIAL_BATCHES[b].hint ? `<p class="setup-hint" style="margin-top:14px;">${escapeHtml(TRIAL_BATCHES[b].hint)}</p>` : '').join('')}
  `;

  document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
  main.querySelectorAll('.sdl-row').forEach(row => {
    row.addEventListener('click', () => setRoute(`practice/${sdlNumber}/${row.dataset.batch}`));
  });
}

/* ── Practice mode (per-SDL, immediate feedback) ─────────────────────── */
function renderPracticeStart(sdlNumber, batch, forceNew) {
  const found = findSdl(sdlNumber);
  if (!found) { renderHome(); return; }
  const { sdl, examNumber } = found;

  // Resume path: if there's an in-progress snapshot for this exact SDL+batch
  // (saved on every question render — see savePracticeSessionSnapshot),
  // rebuild the session from it instead of starting over. This is what makes
  // an accidental refresh (or closed tab, or clicking away and back) land
  // right back where you left off rather than restarting the batch — the
  // hash for this route already encodes sdlNumber+batch, so a refresh just
  // re-runs this same function with the same params. `forceNew` (set by the
  // Retry / Choose Different Batch buttons via a trailing /new) skips this
  // and always starts fresh.
  if (!forceNew) {
    const snap = loadPracticeSessionSnapshot();
    if (snap && snap.sdlNumber === sdlNumber && batchParamFromScoreKey(snap.scoreKey) === batch
        && Array.isArray(snap.questions) && snap.questions.length > 0) {
      session = {
        mode: 'practice',
        sdlNumber: snap.sdlNumber,
        examNumber: snap.examNumber,
        scoreKey: snap.scoreKey,
        isBloom: !!snap.isBloom,
        trialBatch: snap.trialBatch || (snap.isBloom ? 3 : 0),
        questions: snap.questions,
        index: Math.min(snap.index || 0, snap.questions.length - 1),
        records: Array.isArray(snap.records) && snap.records.length === snap.questions.length
          ? snap.records
          : new Array(snap.questions.length).fill(null),
        struck: snap.struck || {},
        pendingLetter: null,
      };
      renderPracticeQuestion();
      return;
    }
    // No matching snapshot for this SDL+batch — if a DIFFERENT one is
    // sitting around (e.g. the last thing you had open before navigating
    // here fresh), it's now orphaned, so clear it rather than let it
    // silently resurface the wrong batch later.
    if (snap) clearPracticeSessionSnapshot();
  }

  const baseQuestions = visibleQuestions(sdl);

  const batch1Count = baseQuestions.filter(q => q.batch === 1).length;
  const batch2Count = baseQuestions.filter(q => q.batch === 2).length;
  const hasClassicBatches = batch1Count > 0 && batch2Count > 0;

  let questions = baseQuestions.filter(q => !isTrialQ(q)); // default/"all": classic batches only, never a trial
  let scoreKey = `sdl-${sdlNumber}`;
  let isBloom = false;
  let trialBatch = 0;

  if (TRIAL_BATCHES[batch]) {
    trialBatch = Number(batch);
    questions = baseQuestions.filter(q => q.batch === trialBatch);
    scoreKey = `sdl-${sdlNumber}-b${trialBatch}`;
    isBloom = trialBatch === 3;
  } else if (hasClassicBatches && (batch === '1' || batch === '2')) {
    questions = baseQuestions.filter(q => q.batch === Number(batch));
    scoreKey = `sdl-${sdlNumber}-b${batch}`;
  }

  if (questions.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
      <h1>${escapeHtml(sdl.title)}</h1>
      <p class="empty-state">${sdl.questions.length ? 'No questions match the current filters (High-Yield Only Mode is likely on). Turn it off on the Home screen, or pick a different batch.' : 'Questions for this SDL are coming soon.'}</p>
    `;
    document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
    return;
  }

  session = {
    mode: 'practice',
    sdlNumber,
    examNumber,
    scoreKey,
    isBloom,
    trialBatch,
    questions,
    index: 0,
    records: new Array(questions.length).fill(null), // {letter, confidence, correct} once answered, per question
    struck: {},
    pendingLetter: null, // letter chosen but not yet confirmed with a confidence rating (current question only)
  };
  renderPracticeQuestion();
}

/* ── "On the Lesion Atlas" beside a practice question (design J) ─────────
   Once a question is answered, the panel shows its best linked card itself — the
   card's subtitle, the opening of its mechanism, a buzzword, its sources and First
   Aid pages (resources/atlas-cards.js, built by tools/build-atlas.py, loaded after
   the first answer) — with links to open it on its map, practice it, and the usual
   atlas links (other cards, See it on a graph, You picked / Compare). Before an
   answer it only says what will appear, so it never gives the answer away. */
let ATLAS_CARDS_READY = null;
function loadAtlasCards() {
  if (ATLAS_CARDS_READY) return ATLAS_CARDS_READY;
  ATLAS_CARDS_READY = new Promise(resolve => {
    if (window.ATLAS_CARDS) return resolve(window.ATLAS_CARDS);
    if (!APP_SRC) return resolve(null);
    const s = document.createElement('script');
    s.src = new URL('../resources/atlas-cards.js', APP_SRC).href;
    s.async = true;
    s.onload = () => resolve(window.ATLAS_CARDS || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return ATLAS_CARDS_READY;
}
// the first map a card is pinned on — its home in the atlas
function atlasHomeMap(id) {
  for (const m of Object.keys(ATLAS_MAPS || {})) if ((ATLAS_MAPS[m][1] || []).includes(id)) return m;
  return null;
}
const ATLAS_KIND = { dz: 'Disease', drug: 'Drug', reg: 'Regulation', tox: 'Toxicity', org: 'Organism', gene: 'Gene', enz: 'Enzyme' };
function atlasRailHtml(q, picked) {
  if (!ATLAS_URL) return '';
  const cards = atlasLinksFor(q);
  const more = atlasLinksHtml(q, picked);
  const c = cards[0];
  if (!c) return more || `<div class="rail-wait"><span class="kicker">On the Lesion Atlas</span><p>No atlas card is linked to this question yet.</p></div>`;
  const d = window.ATLAS_CARDS && window.ATLAS_CARDS[c.id];
  const home = atlasHomeMap(c.id);
  const P = window.ATLAS_PRACTICE, bi = P ? (P.blocks || []).findIndex(b => b[0] === blockDirName()) : -1;
  const nHere = P && P.cards && P.cards[c.id] ? ((P.cards[c.id].find(x => x[0] === bi) || [0, 0])[1]) : 0;
  const href = `${ATLAS_URL}#${home ? encodeURIComponent(home) + '/' : ''}${encodeURIComponent(c.id)}`;
  return `<section class="rail-card" aria-labelledby="railCardH">
      <span class="kicker atlas-k">On the Lesion Atlas${ATLAS_KIND[c.k] ? ` · ${ATLAS_KIND[c.k]}` : ''}</span>
      <h2 id="railCardH"><a href="${href}" target="_blank" rel="noopener">${escapeHtml(c.n)}</a></h2>
      ${d && d[0] ? `<p class="rail-sub">${escapeHtml(d[0])}</p>` : ''}
      ${d && d[1] ? `<p class="rail-mech">${escapeHtml(d[1])}</p>` : ''}
      ${d && d[2] ? `<p class="rail-buzz">${escapeHtml(d[2])}</p>` : ''}
      ${d && (d[4].length || d[3]) ? `<p class="rail-src">${escapeHtml(d[4].join(' · '))}${d[3] ? `${d[4].length ? ' · ' : ''}First Aid p. ${escapeHtml(d[3])}` : ''}</p>` : ''}
      <span class="rail-actions"><a class="btn atlas" href="${href}" target="_blank" rel="noopener">Open on the map</a><a class="btn secondary" href="#atlas/${encodeURIComponent(c.id)}">Practice this card</a></span>
      <p class="rail-home">${home && ATLAS_MAPS[home] ? `Lives on <a href="${ATLAS_URL}#${encodeURIComponent(home)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[home][0])}</a>` : ''}${nHere ? `${home ? ' · ' : ''}${nHere} question${nHere === 1 ? '' : 's'} here link to it` : ''}</p>
    </section>
    ${more.replace('<b>On the Lesion Atlas</b>', '<b>Linked on the atlas</b>')}`;
}
// refill the panel once the card summaries (and the atlas terms) have loaded
function refreshRailWhenReady(q, picked) {
  Promise.all([ATLAS_READY, loadAtlasCards(), loadAtlasPractice()]).then(() => {
    const r = document.getElementById('qRail');
    if (r && r.dataset.q === String(q.id)) r.innerHTML = atlasRailHtml(q, picked);
  });
}

/* Next stays on screen the whole time. Until the question is answered it skips:
   the record stays empty, so no attempt, confidence, weak spot, or spaced-review
   entry is written. After an answer, the label and the click do what they did before. */
function quizKeysHintHtml() {
  return '<p class="q-keys">Keyboard: A–E or 1–5 pick a choice, F flags it, Enter continues after you answer, and the arrow keys move between questions.</p>';
}
function quizNextButton(index, total, answered, answeredLabel) {
  const last = index + 1 >= total;
  const label = last ? 'Finish' : (answered ? answeredLabel : 'Next &rarr;');
  const tip = answered ? '' : (last ? 'Finish — this question stays unanswered' : 'Skip this question without answering');
  const aria = answered ? '' : (last ? 'Finish, leave this question unanswered' : 'Next, skip without answering');
  return `<button class="btn" id="nextBtn"${tip ? ` title="${tip}"` : ''}${aria ? ` aria-label="${aria}"` : ''}>${label}</button>`;
}
function skippedPastCount(records, index) {
  return (records || []).reduce((n, r, i) => n + (!r && i !== index ? 1 : 0), 0);
}
function skippedQuestionList(records, questions) {
  const items = [];
  (records || []).forEach((r, i) => { if (!r && questions[i]) items.push({ n: i + 1, q: questions[i] }); });
  return items;
}
function skippedSummaryHtml(items) {
  if (!items.length) return '';
  return `<p class="setup-hint">${items.length} skipped — unanswered, not counted as wrong.</p>
    <ul class="skipped-list">${items.map(({ n, q }) => {
      const stem = q.stem.length > 140 ? q.stem.slice(0, 140) + '…' : q.stem;
      return `<li><span class="skipped-tag">Skipped</span> <b>${n}.</b> ${escapeHtml(stem)}</li>`;
    }).join('')}</ul>`;
}

function renderPracticeQuestion() {
  savePracticeSessionSnapshot();
  const q = session.questions[session.index];
  const total = session.questions.length;
  const flagged = isFlagged(q.id);
  const letters = choiceLetters(q);
  const record = session.records[session.index];
  const answered = !!record;
  if (!session.struck) session.struck = {};
  const struckArr = session.struck[session.index] || [];

  const choicesHtml = letters.map(letter => {
    let cls = 'choice';
    const isStruck = struckArr.includes(letter);
    if (isStruck && !answered) cls += ' struck';
    if (answered) {
      cls += ' disabled';
      if (letter === q.correct) cls += ' correct';
      else if (letter === record.letter) cls += ' incorrect';
    } else if (session.pendingLetter === letter) {
      cls += ' selected';
    }
    const strikeBtn = !answered ? `<button class="strike-btn ${isStruck ? 'active' : ''}" data-strike-letter="${letter}" title="Cross out this choice" aria-label="Cross out choice ${letter}">🚫</button>` : '';
    return `<div class="choice-row">
      <button class="${cls}" data-letter="${letter}" ${answered ? 'disabled' : ''}>
        <span class="letter">${letter}</span>${choiceBodyHtml(q, letter)}
      </button>${strikeBtn}
    </div>`;
  }).join('');

  let confidenceHtml = '';
  if (!answered && session.pendingLetter) {
    confidenceHtml = `
      <div class="confidence-prompt">
        <div class="confidence-label">How confident were you in that answer? <span style="font-weight:400; color:var(--grey-text);">(tap a different choice to change it)</span></div>
        <div class="confidence-buttons">
          <button class="btn secondary" id="confGuessed">🤔 Guessed</button>
          <button class="btn" id="confConfident">💪 Confident</button>
        </div>
      </div>`;
  }

  let feedbackHtml = '';
  if (answered) {
    feedbackHtml = `
      <div class="feedback-banner ${record.correct ? 'correct' : 'incorrect'}">
        ${record.correct ? '✅ Correct' : `❌ Incorrect — correct answer is ${q.correct}`}
      </div>
      ${missWhyHtml(record)}
      ${explanationHtml(q, record.correct ? null : record.letter)}
      ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
      ${q.crossRef ? `<div class="info-block xref">${escapeHtml(q.crossRef)}</div>` : ''}
    `;
  }

  const answeredSoFar = session.records.filter(r => r).length;
  const correctSoFar = session.records.filter(r => r && r.correct).length;
  const picked = answered && !record.correct ? record.letter : null;

  main.dataset.view = 'practice-q';
  main.innerHTML = `
    <div class="q-sub bleed">
      <div class="q-sub-in">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#">${escapeHtml(blockShort())}</a><span aria-hidden="true">/</span><a href="#exam-sdls/${session.examNumber}">${examLabel(session.examNumber)}</a><span aria-hidden="true">/</span><a href="#practice/${session.sdlNumber}">SDL ${session.sdlNumber}</a><span class="crumb-x">· ${escapeHtml(batchLabel(batchParamFromScoreKey(session.scoreKey || '')))}</span></nav>
        <span class="q-sub-r"><span class="quiz-progress">Question <b>${session.index + 1}</b> of ${total}</span><span class="quiz-score">Score <b>${correctSoFar}/${answeredSoFar}</b>${skippedPastCount(session.records, session.index) ? ` · ${skippedPastCount(session.records, session.index)} skipped` : ''}</span></span>
      </div>
      <div class="q-sub-bar"><i style="width:${(session.index / total) * 100}%"></i></div>
    </div>
    ${TRIAL_BATCHES[session.trialBatch || (session.isBloom ? 3 : 0)] ? `<div class="bloom-banner${(TRIAL_BATCHES[session.trialBatch || 3].bannerClass) ? ' ' + TRIAL_BATCHES[session.trialBatch || 3].bannerClass : ''}">${escapeHtml(TRIAL_BATCHES[session.trialBatch || 3].banner)}</div>` : ''}
    <div class="qlayout${answered ? ' answered' : ''}">
      <div class="q-card">
        <div class="q-meta-row">
          <span class="q-objective">Objective ${q.objective ?? ''} ${q.isHighYield ? '<span class="hy-badge">&#9889; HIGH YIELD</span>' : ''} ${q.bloomLevel ? `<span class="bloom-badge">${escapeHtml(q.bloomLevel)}</span>` : ''} ${q.enrichmentSource ? `<span class="tb-badge" title="Detail from ${escapeHtml(q.enrichmentSource)}; not in this SDL's lecture notes">📚 ${escapeHtml(q.enrichmentSource)}</span>` : ''}</span>
          <span class="q-meta-btns">${examToolsHtml(q)}${reportBtnHtml(q)}<button class="flag-btn ${flagged ? 'flagged' : ''}" id="flagBtn">${flagged ? '★ Flagged' : '☆ Flag for review'}</button></span>
        </div>
        <div class="q-stem">${stemHtmlWithHighlights(q)}</div>
        ${quizKeysHintHtml()}
        ${choiceListOpen(q)}${gridHeaderHtml(q, !answered)}${choicesHtml}</div>
        ${confidenceHtml}
        ${feedbackHtml}
        ${answered ? questionNoteHtml(q) : ''}
      </div>
      <aside class="q-rail" id="qRail" data-q="${escapeHtml(String(q.id))}" aria-label="On the Lesion Atlas">${answered ? atlasRailHtml(q, picked)
        : '<div class="rail-wait"><span class="kicker">On the Lesion Atlas</span><p>Answer to see where this question lives on the atlas — its card, its map and its graph.</p></div>'}</aside>
      <div class="next-row q-nav">
        <button class="btn secondary" id="prevBtn" ${session.index === 0 ? 'disabled' : ''}>&larr; Previous</button>
        ${quizNextButton(session.index, total, answered, 'Next question &rarr;')}
      </div>
    </div>
  `;
  if (answered && !(window.ATLAS_CARDS && ATLAS_INDEX && window.ATLAS_PRACTICE)) refreshRailWhenReady(q, picked);

  bindExamTools(q, renderPracticeQuestion);
  if (answered) bindQuestionNote(q);
  bindReportBtn(q, answered ? record.letter : null);
  if (answered) bindMissWhy(q, record, renderPracticeQuestion);
  document.getElementById('flagBtn').addEventListener('click', () => {
    toggleFlag(q.id);
    renderPracticeQuestion();
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (session.index > 0) {
      session.index--;
      session.pendingLetter = null;
      renderPracticeQuestion();
      window.scrollTo(0, 0);
    }
  });

  function finalizeAnswer(confidence) {
    const letter = session.pendingLetter;
    const correct = letter === q.correct;
    const ts = Date.now();
    session.records[session.index] = { letter, confidence, correct, ts };
    session.pendingLetter = null;
    if (!correct) triggerWrongFlash();
    // In memory already (session.records). Storage is best-effort — still reveal the answer.
    try {
      logAttempt({
        id: q.id, sdlNumber: session.sdlNumber, sdlTitle: findSdl(session.sdlNumber).sdl.title,
        examNumber: session.examNumber, objective: q.objective, objectiveLabel: q.objectiveLabel,
        batch: q.batch, correct, confidence, mode: 'practice', ts, ...pickOf(q, letter),
      });
    } catch (e) { /* a full store must not freeze Confident / Guessed */ }
    renderPracticeQuestion();
    if (!correct) revealWhyNot();
  }

  if (!answered) {
    main.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        session.pendingLetter = btn.dataset.letter;
        renderPracticeQuestion();
      });
    });
    main.querySelectorAll('.strike-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const letter = btn.dataset.strikeLetter;
        const arr = session.struck[session.index] || [];
        const i = arr.indexOf(letter);
        if (i === -1) arr.push(letter); else arr.splice(i, 1);
        session.struck[session.index] = arr;
        renderPracticeQuestion();
      });
    });
    const confGuessed = document.getElementById('confGuessed');
    const confConfident = document.getElementById('confConfident');
    if (confGuessed) confGuessed.addEventListener('click', () => finalizeAnswer('guessed'));
    if (confConfident) confConfident.addEventListener('click', () => finalizeAnswer('confident'));
  }
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (session.index + 1 < total) {
        session.index++;
        session.pendingLetter = null;
        renderPracticeQuestion();
        window.scrollTo(0, 0);
      } else {
        // Skipped questions stay null. Score only what was answered.
        const answeredN = session.records.filter(r => r).length;
        if (answeredN) recordScore(session.scoreKey, session.records.filter(r => r && r.correct).length, answeredN);
        clearPracticeSessionSnapshot();
        renderPracticeComplete();
      }
    });
  }
}

function studySummary(questions) {
  const concepts = new Map();
  for (const q of questions) {
    const card = atlasLinksFor(q)[0];
    if (card) concepts.set(card.id, card);
  }
  if (!concepts.size) return '';
  return `<section class="info-block"><b>Concepts to revisit</b><div class="study-actions">${[...concepts.values()].map(c =>
    `<a href="${ATLAS_URL}#${encodeURIComponent(c.id)}" target="_blank" rel="noopener">${escapeHtml(c.n)}</a>`).join('')}</div>
    <a href="../resources/study.html#saved" target="_blank" rel="noopener">Notebook & repeated mix-ups →</a></section>`;
}
function renderPracticeComplete() {
  const total = session.questions.length;
  const skipped = skippedQuestionList(session.records, session.questions);
  const answered = total - skipped.length;
  const correctCount = session.records.filter(r => r && r.correct).length;
  const pct = answered ? Math.round((correctCount / answered) * 100) : null;
  main.innerHTML = `
    <div class="result-summary">
      <div class="big-pct">${pct == null ? '—' : pct + '%'}</div>
      <div class="sub">${answered ? `${correctCount} / ${answered} correct` : 'No questions answered'}</div>
    </div>
    ${studySummary(session.questions.filter((q,i) => session.records[i] && !session.records[i].correct))}
    ${skippedSummaryHtml(skipped)}
    <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
      <button class="btn secondary" id="retryBtn">Retry This Batch</button>
      <button class="btn secondary" id="backBatchBtn">Choose Different Batch</button>
      <button class="btn" id="doneBtn">Back to ${examLabel(session.examNumber)}</button>
    </div>
  `;
  document.getElementById('retryBtn').addEventListener('click', () => setRoute(`practice/${session.sdlNumber}/${batchParamFromScoreKey(session.scoreKey)}/new`));
  document.getElementById('backBatchBtn').addEventListener('click', () => setRoute(`practice/${session.sdlNumber}`));
  document.getElementById('doneBtn').addEventListener('click', () => setRoute(`exam-sdls/${session.examNumber}`));
}

/* ── Full Exam Simulation mode (timed, no immediate feedback) ────────── */
function renderExamSimStart(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }
  const questions = shuffleExamQuestions(allQuestionsForExam(examNumber));
  if (questions.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
      <p class="empty-state">No questions match High-Yield Only Mode for this exam. Turn it off on the Home screen to run a full simulation.</p>
    `;
    document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
    return;
  }
  beginExamSession(examNumber, questions);
}

/* Shared by the default (100% current exam), Custom Exam Builder's
   weighted/batch-filtered simulations, Final Exam mode and its one-click presets.
   `isFinal`, `presetId` and `splitId` just change labeling/back-navigation/score-key —
   the question composition itself is already handled by the caller
   (buildCustomExamQuestions, buildPresetExamQuestions or buildSplitQuestions). */
function beginExamSession(examNumber, questions, { isFinal, presetId = null, splitId = null, timed = true, secondsPerQuestion = 90 } = {}) {
  const totalSeconds = timed ? questions.length * secondsPerQuestion : null;
  const deadlineAt = timed ? Date.now() + totalSeconds * 1000 : null;

  session = {
    mode: 'exam',
    examNumber,
    isFinal: !!isFinal,
    presetId,
    splitId,
    questions,
    index: 0,
    answers: new Array(questions.length).fill(null), // letter chosen, or null
    timed,
    totalSeconds,
    deadlineAt,
    remainingSeconds: totalSeconds,
    timerId: null,
    submitted: false,
    timeSpentMs: new Array(questions.length).fill(0),
    questionShownAt: null,
  };

  if (timed) startExamTimer();

  // Reflect the active exam in the URL hash (without triggering the router,
  // since replaceState doesn't fire hashchange) so a page refresh mid-exam
  // lands back on the resume path instead of losing the run.
  history.replaceState(null, '', '#resume-exam');

  renderExamQuestion();
}

// Rebuilds `session` from a snapshot saved to localStorage by
// saveExamSessionSnapshot() — used both for the "Resume In-Progress Exam"
// home-screen card and for recovering after a page refresh (the URL hash
// stays on #resume-exam for the duration of any exam simulation).
function resumeExamSession() {
  const snap = loadExamSessionSnapshot();
  if (!snap || !Array.isArray(snap.questions) || snap.questions.length === 0) {
    clearExamSessionSnapshot();
    renderHome();
    return;
  }

  const paused = !!snap.paused;
  // a paused clock was frozen when the exam was left, so it picks up where it stopped
  const deadlineAt = snap.timed && paused && snap.pausedRemainingMs != null ? Date.now() + snap.pausedRemainingMs : snap.deadlineAt;
  session = {
    mode: 'exam',
    examNumber: snap.examNumber,
    isFinal: !!snap.isFinal,
    presetId: snap.presetId || null,
    splitId: snap.splitId || null,
    questions: snap.questions,
    index: Math.min(snap.index || 0, snap.questions.length - 1),
    answers: snap.answers,
    timed: snap.timed,
    totalSeconds: snap.totalSeconds,
    deadlineAt,
    remainingSeconds: snap.timed ? Math.max(0, Math.round((deadlineAt - Date.now()) / 1000)) : null,
    timerId: null,
    submitted: false,
    timeSpentMs: Array.isArray(snap.timeSpentMs) && snap.timeSpentMs.length === snap.questions.length
      ? snap.timeSpentMs
      : new Array(snap.questions.length).fill(0),
    questionShownAt: null, // don't count any time the tab was closed/away
  };

  if (session.timed && session.remainingSeconds <= 0) {
    // Time ran out while the page was closed — score it as a time-expired submission.
    finishExamSim(true);
    return;
  }

  if (paused) { pauseExam(); return; }
  if (session.timed) startExamTimer();
  renderExamQuestion();
}

/* Pause button on the exam screen: the clock stops, the question is hidden, and the
   pause is saved with the run — leave from here and the home screen's Resume card
   (or a refresh) brings you back to this pause with the same time left. */
function pauseExam() {
  if (!session || session.mode !== 'exam' || session.submitted) return;
  flushQuestionTime();
  if (session.timerId) { clearInterval(session.timerId); session.timerId = null; }
  if (!session.paused) { session.paused = true; session.pausedAt = Date.now(); }
  saveExamSessionSnapshot();
  const total = session.questions.length;
  const answered = session.answers.filter(a => a !== null).length;
  const left = session.timed ? Math.max(0, Math.round((session.deadlineAt - session.pausedAt) / 1000)) : null;
  main.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress">${escapeHtml(examSessionLabel(session))} — Question ${session.index + 1} of ${total}</span>
      <span class="timer paused">${session.timed ? formatTime(left) + ' · paused' : 'Untimed · paused'}</span>
    </div>
    <div class="q-card exam-paused">
      <div class="paused-icon" aria-hidden="true">❚❚</div>
      <h2>Exam paused</h2>
      <p>${answered} of ${total} answered${session.timed ? ` · ${formatTime(left)} left` : ''}. The clock is stopped and the question is hidden until you resume.</p>
      <p class="paused-note">Leaving is safe: the pause is saved, and the Resume card on this block's home brings you back here.</p>
      <div class="next-row" style="justify-content:center; gap:10px;">
        <button class="btn" id="resumePausedBtn">Resume exam</button>
        <button class="btn secondary" id="leavePausedBtn">Leave for now</button>
      </div>
    </div>`;
  const resumeBtn = document.getElementById('resumePausedBtn');
  resumeBtn.addEventListener('click', unpauseExam);
  resumeBtn.focus();
  document.getElementById('leavePausedBtn').addEventListener('click', () => setRoute(''));
}

function unpauseExam() {
  if (!session || !session.paused) return;
  if (session.timed) session.deadlineAt += Date.now() - session.pausedAt;
  session.paused = false;
  session.pausedAt = null;
  if (session.timed) {
    session.remainingSeconds = Math.max(0, Math.round((session.deadlineAt - Date.now()) / 1000));
    startExamTimer();
  }
  renderExamQuestion();
}

// "· 12:34 left" for a saved run, with the clock frozen if it was paused
function examSnapLeftHtml(snap) {
  if (!snap.timed) return snap.paused ? ' · untimed · paused' : ' · untimed';
  if (snap.paused && snap.pausedRemainingMs != null) return ` · ${formatTime(snap.pausedRemainingMs / 1000)} left · paused`;
  return snap.deadlineAt - Date.now() <= 0 ? ' · time expired' : ` · ${formatTime((snap.deadlineAt - Date.now()) / 1000)} left`;
}

function startExamTimer() {
  session.timerId = setInterval(() => {
    session.remainingSeconds = Math.max(0, Math.round((session.deadlineAt - Date.now()) / 1000));
    if (session.remainingSeconds <= 0) {
      clearInterval(session.timerId);
      finishExamSim(true);
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function shuffleExamQuestions(qs) {
  // Keep deterministic order (by SDL/objective) is also fine, but a shuffle
  // gives a more realistic "exam" feel. Simple: keep as-is (grouped by SDL).
  return qs;
}

function updateTimerDisplay() {
  const el = document.getElementById('examTimer');
  if (!el) return;
  if (!session.timed) { el.textContent = 'Untimed'; el.classList.remove('low'); return; }
  el.textContent = formatTime(session.remainingSeconds);
  el.classList.toggle('low', session.remainingSeconds <= 60);
}

// Flushes elapsed viewing time for the CURRENT question into
// session.timeSpentMs before the index changes or the exam is submitted.
// Left un-flushed between calls so repeated re-renders of the same
// question (flagging it, picking an answer) don't reset the clock.
function flushQuestionTime() {
  if (!session.timeSpentMs) session.timeSpentMs = new Array(session.questions.length).fill(0);
  if (session.questionShownAt) {
    session.timeSpentMs[session.index] = (session.timeSpentMs[session.index] || 0) + (Date.now() - session.questionShownAt);
    session.questionShownAt = null;
  }
}

function renderExamQuestion() {
  if (!session.questionShownAt) session.questionShownAt = Date.now();
  saveExamSessionSnapshot();
  const q = session.questions[session.index];
  const total = session.questions.length;
  const flagged = isFlagged(q.id);
  const letters = choiceLetters(q);
  const selected = session.answers[session.index];
  const instantFeedback = loadSettings().examInstantFeedback;
  const locked = instantFeedback && !!selected; // answer revealed, choice no longer changeable
  if (!session.struck) session.struck = {};
  const struckArr = session.struck[session.index] || [];

  const choicesHtml = letters.map(letter => {
    let cls = 'choice';
    const isStruck = struckArr.includes(letter);
    if (isStruck && !locked) cls += ' struck';
    if (locked) {
      cls += ' disabled';
      if (letter === q.correct) cls += ' correct';
      else if (letter === selected) cls += ' incorrect';
    } else if (selected === letter) {
      cls += ' selected';
    }
    const strikeBtn = !locked ? `<button class="strike-btn ${isStruck ? 'active' : ''}" data-strike-letter="${letter}" title="Cross out this choice" aria-label="Cross out choice ${letter}">🚫</button>` : '';
    return `<div class="choice-row">
      <button class="${cls}" data-letter="${letter}" ${locked ? 'disabled' : ''}>
        <span class="letter">${letter}</span>${choiceBodyHtml(q, letter)}
      </button>${strikeBtn}
    </div>`;
  }).join('');

  let feedbackHtml = '';
  if (locked) {
    const isCorrect = selected === q.correct;
    feedbackHtml = `
      <div class="feedback-banner ${isCorrect ? 'correct' : 'incorrect'}">
        ${isCorrect ? '✅ Correct' : `❌ Incorrect — correct answer is ${q.correct}`}
      </div>
      ${explanationHtml(q, isCorrect ? null : selected)}
      ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
      ${q.crossRef ? `<div class="info-block xref">${escapeHtml(q.crossRef)}</div>` : ''}
      ${atlasLinksHtml(q, isCorrect ? null : selected)}
    `;
  }

  const answeredCount = session.answers.filter(a => a !== null).length;
  const flagsMap = loadFlags();
  const navGridHtml = session.questions.map((qq, idx) => {
    const isCurr = idx === session.index;
    const isAns = session.answers[idx] != null;
    const isFlg = !!flagsMap[qq.id];
    const cls = ['exnav-btn', isCurr ? 'current' : '', isAns ? 'answered' : '', isFlg ? 'flagged' : ''].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-nav-idx="${idx}" aria-label="Question ${idx + 1}${isAns ? ', answered' : ', unanswered'}${isFlg ? ', flagged' : ''}">${idx + 1}${isFlg ? '<span class="exnav-star" aria-hidden="true">★</span>' : ''}</button>`;
  }).join('');

  main.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress">${escapeHtml(examSessionLabel(session))} — Question ${session.index + 1} of ${total}${instantFeedback ? ' · 📝 Instant Feedback' : ''}</span>
      <span class="timer-row"><span id="examTimer" class="timer">${session.timed ? formatTime(session.remainingSeconds) : 'Untimed'}</span><button type="button" class="btn secondary pause-btn" id="pauseBtn" title="Pause the exam — stops the clock">❚❚ Pause</button><button type="button" class="btn secondary pause-btn" id="endExamEarlyBtn" title="Submit exam now">End Exam</button></span>
    </div>
    <div class="quiz-header">
      <span class="quiz-progress">${q.sdlTitle}</span>
      <span class="quiz-score">Answered: ${answeredCount}/${total}</span>
    </div>
    <div class="progress-bar-outer"><div class="progress-bar-inner" style="width:${(session.index / total) * 100}%"></div></div>
    <details class="exam-nav-wrap">
      <summary class="exam-nav-sum">Question Navigator (${answeredCount}/${total} answered)</summary>
      <div class="exam-nav-grid" role="navigation" aria-label="Exam question navigator">${navGridHtml}</div>
    </details>
    <div class="q-card">
      <div class="q-meta-row">
        <span class="q-objective">Objective ${q.objective ?? ''}</span>
        <span class="q-meta-btns">${examToolsHtml(q)}${reportBtnHtml(q)}<button class="flag-btn ${flagged ? 'flagged' : ''}" id="flagBtn">${flagged ? '★ Flagged' : '☆ Flag for later'}</button></span>
      </div>
      <div class="q-stem">${stemHtmlWithHighlights(q)}</div>
      ${quizKeysHintHtml()}
      ${choiceListOpen(q)}${gridHeaderHtml(q, !locked)}${choicesHtml}</div>
      ${feedbackHtml}
      ${locked ? questionNoteHtml(q) : ''}
      <div class="next-row" style="justify-content: space-between;">
        <button class="btn secondary" id="prevBtn" ${session.index === 0 ? 'disabled' : ''}>Previous</button>
        <div style="display:flex; gap:10px;">
          ${session.index + 1 < total
            ? `<button class="btn" id="nextBtn"${selected ? '' : ' title="Skip this question without answering" aria-label="Next, skip without answering"'}>Next</button>`
            : '<button class="btn" id="submitBtn">Submit Exam</button>'}
        </div>
      </div>
    </div>
  `;

  bindExamTools(q, renderExamQuestion);
  if (locked) bindQuestionNote(q);
  bindReportBtn(q, null);
  document.getElementById('pauseBtn').addEventListener('click', pauseExam);
  const confirmSubmit = () => {
    if (answeredCount < total) {
      if (!confirm(`You have ${total - answeredCount} unanswered question(s). Submit anyway?`)) return;
    }
    finishExamSim(false);
  };
  document.getElementById('endExamEarlyBtn').addEventListener('click', confirmSubmit);
  main.querySelectorAll('.exnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.navIdx);
      if (idx === session.index) return;
      flushQuestionTime();
      session.index = idx;
      renderExamQuestion();
    });
  });
  document.getElementById('flagBtn').addEventListener('click', () => {
    toggleFlag(q.id);
    renderExamQuestion();
  });
  if (!locked) {
    main.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        const letter = btn.dataset.letter;
        session.answers[session.index] = letter;
        if (instantFeedback && letter !== q.correct) triggerWrongFlash();
        renderExamQuestion();
        if (instantFeedback && letter !== q.correct) revealWhyNot();
      });
    });
    main.querySelectorAll('.strike-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const letter = btn.dataset.strikeLetter;
        const arr = session.struck[session.index] || [];
        const i = arr.indexOf(letter);
        if (i === -1) arr.push(letter); else arr.splice(i, 1);
        session.struck[session.index] = arr;
        renderExamQuestion();
      });
    });
  }
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (session.index > 0) { flushQuestionTime(); session.index--; renderExamQuestion(); }
  });
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (session.index + 1 < total) { flushQuestionTime(); session.index++; renderExamQuestion(); }
  });
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) submitBtn.addEventListener('click', () => {
    if (answeredCount < total) {
      if (!confirm(`You have ${total - answeredCount} unanswered question(s). Submit anyway?`)) return;
    }
    finishExamSim(false);
  });
}

function finishExamSim(timeExpired) {
  flushQuestionTime();
  if (session.timerId) clearInterval(session.timerId);
  session.submitted = true;
  session.timeExpired = timeExpired;
  clearExamSessionSnapshot();

  const total = session.questions.length;
  let correctCount = 0;
  const missed = [];
  const unanswered = [];
  const bySdl = {}; // sdlNumber -> {correct, total, title}
  const byObjective = {}; // "sdlNumber-objective" -> {correct, total, sdlNumber, objective}
  const timeSpentMs = session.timeSpentMs || new Array(total).fill(0);

  session.questions.forEach((q, i) => {
    const ans = session.answers[i];
    // Blank at submit (Next without a choice, or left empty). Not a miss: no attempt,
    // so it cannot become a weak spot or a spaced-review item, and it stays out of the percent.
    if (ans == null) { unanswered.push({ q }); return; }
    const isCorrect = ans === q.correct;
    if (isCorrect) correctCount++;
    else missed.push({ q, given: ans });

    if (!bySdl[q.sdlNumber]) bySdl[q.sdlNumber] = { correct: 0, total: 0, title: q.sdlTitle };
    bySdl[q.sdlNumber].total++;
    if (isCorrect) bySdl[q.sdlNumber].correct++;

    const objKey = `${q.sdlNumber}-${q.objective}`;
    if (!byObjective[objKey]) byObjective[objKey] = { correct: 0, total: 0, sdlNumber: q.sdlNumber, objective: q.objective };
    byObjective[objKey].total++;
    if (isCorrect) byObjective[objKey].correct++;
  });

  const answered = correctCount + missed.length;
  if (answered) recordScore(examScoreKey(session), correctCount, answered);

  // Log every answered question (no confidence rating in timed exam mode — that's
  // reserved for practice/review). A blank is not an attempt. timeMs is only for
  // this device's own Pacing summary below.
  session.questions.forEach((q, i) => {
    const ans = session.answers[i];
    if (ans == null) return;
    try {
      logAttempt({
        id: q.id, sdlNumber: q.sdlNumber, sdlTitle: q.sdlTitle,
        examNumber: q.sourceExamNumber || session.examNumber, objective: q.objective, objectiveLabel: q.objectiveLabel,
        batch: q.batch, correct: ans === q.correct, confidence: null, mode: 'exam', ts: Date.now(),
        timeMs: timeSpentMs[i] || 0, ...pickOf(q, ans),
      });
    } catch (e) { /* a full store must not block the results */ }
  });

  // Keyed by the question's actual source exam number (not just 'current'/'prior'),
  // since the 30% "prior" bucket can now legitimately span multiple different earlier
  // exam blocks at once — collapsing them into one 'prior' row would hide which specific
  // earlier exam's content the student is weak on.
  const bySource = {}; // examNumber -> {correct, total, examNumber, tag}
  session.questions.forEach((q, i) => {
    const ans = session.answers[i];
    if (ans == null || !q.sourceTag) return;
    const isCorrect = ans === q.correct;
    const key = q.sourceExamNumber;
    if (!bySource[key]) bySource[key] = { correct: 0, total: 0, examNumber: key, tag: q.sourceTag };
    bySource[key].total++;
    if (isCorrect) bySource[key].correct++;
  });

  // Pacing: average time per question vs. the allotted time (if timed), and
  // the slowest few questions — helps spot where time actually went.
  const answeredTimes = session.questions.map((q, i) => ({ q, ms: timeSpentMs[i] || 0 })).filter(t => t.ms > 0);
  const avgMs = answeredTimes.length ? answeredTimes.reduce((s, t) => s + t.ms, 0) / answeredTimes.length : 0;
  const allottedMs = session.timed && session.totalSeconds ? (session.totalSeconds / total) * 1000 : null;
  const slowest = answeredTimes.slice().sort((a, b) => b.ms - a.ms).slice(0, 5);
  const pacing = { avgMs, allottedMs, slowest, hasData: answeredTimes.length > 0 };

  session.results = { correctCount, total, answered, missed, unanswered, bySdl, byObjective, bySource, pacing };
  renderExamResults();
}

function renderExamResults() {
  const { correctCount, answered = 0, missed, unanswered, bySdl, byObjective, bySource } = session.results;
  const blanks = unanswered || [];
  const scored = answered > 0;
  const pct = scored ? Math.round((correctCount / answered) * 100) : 0;
  const scoreSub = !scored
    ? `No questions answered${blanks.length ? ` · ${blanks.length} unanswered` : ''}`
    : `${correctCount} / ${answered} correct${blanks.length ? ` · ${blanks.length} unanswered` : ''}`;

  const sourceKeys = Object.keys(bySource || {});
  const sourceHtml = sourceKeys.length === 0 ? '' : `
    <div class="section-label">Content Source Breakdown</div>
    <table class="breakdown-table">
      <thead><tr><th>Source</th><th>Score</th><th>%</th></tr></thead>
      <tbody>
        ${sourceKeys.sort((a, b) => Number(b) - Number(a)).map(key => {
          const r = bySource[key];
          const label = r.tag === 'current' ? `${examLabel(r.examNumber)} (this week's material)` : `${examLabel(r.examNumber)} (prior weeks' carryover)`;
          return `<tr><td>${label}</td><td>${r.correct}/${r.total}</td><td>${Math.round((r.correct / r.total) * 100)}%</td></tr>`;
        }).join('')}
      </tbody>
    </table>
  `;

  const sdlRows = Object.keys(bySdl).sort((a, b) => a - b).map(sdlNum => {
    const r = bySdl[sdlNum];
    return `<tr><td>${escapeHtml(r.title)}</td><td>${r.correct}/${r.total}</td><td>${Math.round((r.correct / r.total) * 100)}%</td></tr>`;
  }).join('');

  const objRows = Object.keys(byObjective).sort((a, b) => {
    const ra = byObjective[a], rb = byObjective[b];
    return ra.sdlNumber - rb.sdlNumber || ra.objective - rb.objective;
  }).map(k => {
    const r = byObjective[k];
    return `<tr><td>SDL ${r.sdlNumber}, Obj ${r.objective ?? '—'}</td><td>${r.correct}/${r.total}</td><td>${Math.round((r.correct / r.total) * 100)}%</td></tr>`;
  }).join('');

  const pacingHtml = !session.results.pacing || !session.results.pacing.hasData ? '' : (() => {
    const { avgMs, allottedMs, slowest } = session.results.pacing;
    const avgLabel = formatTime(avgMs / 1000);
    const vsAllotted = allottedMs
      ? ` &middot; allotted ${formatTime(allottedMs / 1000)}/question (${avgMs > allottedMs ? 'running slower than planned' : 'within your planned pace'})`
      : '';
    const slowRows = slowest.map(({ q, ms }) => `<tr><td>${escapeHtml(q.stem.length > 90 ? q.stem.slice(0, 90) + '…' : q.stem)}</td><td>SDL ${q.sdlNumber}</td><td>${formatTime(ms / 1000)}</td></tr>`).join('');
    return `
      <div class="section-label">Pacing</div>
      <p class="setup-hint">Average ${avgLabel}/question${vsAllotted}</p>
      <table class="breakdown-table">
        <thead><tr><th>Slowest Questions</th><th>SDL</th><th>Time</th></tr></thead>
        <tbody>${slowRows}</tbody>
      </table>
    `;
  })();

  const missedHtml = missed.length === 0
    ? `<p class="empty-state">${blanks.length ? 'No missed questions.' : 'No missed questions — perfect score.'}</p>`
    : missed.map(({ q, given }) => `
      <div class="missed-item">
        <div class="missed-stem">${escapeHtml(q.stem)} ${isFlagged(q.id) ? '<span class="flagged-tag">&#9733; flagged</span>' : ''}</div>
        <div class="your-answer">Your answer: ${given ? `${given} — ${escapeHtml(choiceText(q, given, true))}` : '(no answer)'}</div>
        <div class="correct-answer">Correct answer: ${q.correct} — ${escapeHtml(choiceText(q, q.correct, true))}</div>
        ${explanationHtml(q, given)}
        ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
        ${atlasLinksHtml(q, given)}
      </div>
    `).join('');

  const unansweredHtml = !blanks.length ? '' : `
    <div class="section-label">Unanswered (${blanks.length})</div>
    <p class="setup-hint">Left blank — not scored, and not saved as an attempt.</p>
    ${blanks.map(({ q }) => `
      <div class="missed-item unanswered-item">
        <div class="missed-stem">${escapeHtml(q.stem)} ${isFlagged(q.id) ? '<span class="flagged-tag">&#9733; flagged</span>' : ''}</div>
        <div class="your-answer unanswered">Unanswered — not scored</div>
        <div class="correct-answer">Correct answer: ${q.correct} — ${escapeHtml(choiceText(q, q.correct, true))}</div>
        ${explanationHtml(q, null)}
        ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
        ${atlasLinksHtml(q, null)}
      </div>
    `).join('')}`;

  main.innerHTML = `
    <h1>${session.splitId ? `${escapeHtml(examSessionLabel(session))} Results` : session.presetId ? escapeHtml(examSessionLabel(session).replace(/^Final Exam/, 'Final Exam Results')) : session.isFinal ? 'Final Exam Results' : `${examLabel(session.examNumber)} Simulation Results`}</h1>
    ${session.timeExpired ? '<p class="subtitle">Time expired — exam auto-submitted.</p>' : ''}
    <div class="result-summary">
      <div class="big-pct">${scored ? pct + '%' : '—'}</div>
      <div class="sub">${scoreSub}</div>
    </div>

    ${sourceHtml}

    ${sdlRows ? `<div class="section-label">Per-SDL Breakdown</div>
    <table class="breakdown-table">
      <thead><tr><th>SDL</th><th>Score</th><th>%</th></tr></thead>
      <tbody>${sdlRows}</tbody>
    </table>` : ''}

    ${objRows ? `<div class="section-label">Per-Objective Breakdown</div>
    <table class="breakdown-table">
      <thead><tr><th>Objective</th><th>Score</th><th>%</th></tr></thead>
      <tbody>${objRows}</tbody>
    </table>` : ''}

    ${pacingHtml}

    <div class="section-label">Missed Questions (${missed.length})</div>
    ${studySummary(missed.map(item => item.q))}
    ${missedHtml}
    ${unansweredHtml}

    <div style="display:flex; gap:10px; justify-content:center; margin-top:20px;">
      <button class="btn" id="doneBtn">${session.splitId ? `Back to ${escapeHtml(examSessionLabel(session))}` : session.isFinal ? 'Back to Home' : `Back to ${examLabel(session.examNumber)}`}</button>
    </div>
  `;
  document.getElementById('doneBtn').addEventListener('click', () => setRoute(
    session.splitId ? `split/${encodeURIComponent(session.splitId)}` : session.isFinal ? '' : `exam-sdls/${session.examNumber}`));
}

/* ── Review Flagged Questions ─────────────────────────────────────────── */
function renderFlaggedReview() {
  const flags = loadFlags();
  const ids = Object.keys(flags);
  const flaggedQuestions = [];

  DATA.exams.forEach(exam => {
    exam.sdls.forEach(sdl => {
      sdl.questions.forEach(q => {
        if (flags[q.id]) {
          flaggedQuestions.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: exam.examNumber }));
        }
      });
    });
  });

  if (flaggedQuestions.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Review Flagged Questions</h1>
      <p class="empty-state">No questions are currently flagged. While practicing, tap "Flag for review" on any question to save it here.</p>
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    return;
  }

  session = {
    mode: 'flagged',
    questions: flaggedQuestions,
    index: 0,
    records: new Array(flaggedQuestions.length).fill(null),
    pendingLetter: null,
  };
  renderFlaggedQuestion();
}

/* the choice letters a question actually has (Pulm SDL 32 items have A–D only; no blank E button) */
function choiceLetters(q) {
  const c = (q && q.choices) || {};
  return ['A', 'B', 'C', 'D', 'E'].filter(l => c[l] != null && String(c[l]).trim() !== '');
}

function renderFlaggedQuestion() {
  const q = session.questions[session.index];
  const total = session.questions.length;
  const letters = choiceLetters(q);
  const record = session.records[session.index];
  const answered = !!record;
  if (!session.struck) session.struck = {};
  const struckArr = session.struck[session.index] || [];

  const choicesHtml = letters.map(letter => {
    let cls = 'choice';
    const isStruck = struckArr.includes(letter);
    if (isStruck && !answered) cls += ' struck';
    if (answered) {
      cls += ' disabled';
      if (letter === q.correct) cls += ' correct';
      else if (letter === record.letter) cls += ' incorrect';
    } else if (session.pendingLetter === letter) {
      cls += ' selected';
    }
    const strikeBtn = !answered ? `<button class="strike-btn ${isStruck ? 'active' : ''}" data-strike-letter="${letter}" title="Cross out this choice" aria-label="Cross out choice ${letter}">🚫</button>` : '';
    return `<div class="choice-row">
      <button class="${cls}" data-letter="${letter}" ${answered ? 'disabled' : ''}>
        <span class="letter">${letter}</span>${choiceBodyHtml(q, letter)}
      </button>${strikeBtn}
    </div>`;
  }).join('');

  let confidenceHtml = '';
  if (!answered && session.pendingLetter) {
    confidenceHtml = `
      <div class="confidence-prompt">
        <div class="confidence-label">How confident were you in that answer? <span style="font-weight:400; color:var(--grey-text);">(tap a different choice to change it)</span></div>
        <div class="confidence-buttons">
          <button class="btn secondary" id="confGuessed">🤔 Guessed</button>
          <button class="btn" id="confConfident">💪 Confident</button>
        </div>
      </div>`;
  }

  let feedbackHtml = '';
  if (answered) {
    feedbackHtml = `
      <div class="feedback-banner ${record.correct ? 'correct' : 'incorrect'}">
        ${record.correct ? '✅ Correct' : `❌ Incorrect — correct answer is ${q.correct}`}
      </div>
      ${missWhyHtml(record)}
      ${explanationHtml(q, record.correct ? null : record.letter)}
      ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
      ${atlasLinksHtml(q, record.correct ? null : record.letter)}
    `;
  }

  const answeredSoFar = session.records.filter(r => r).length;
  const correctSoFar = session.records.filter(r => r && r.correct).length;

  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; Home</button>
    <div class="quiz-header">
      <span class="quiz-progress">Flagged Review — Question ${session.index + 1} of ${total}</span>
      <span class="quiz-score">Score: ${correctSoFar}/${answeredSoFar}${skippedPastCount(session.records, session.index) ? ` · ${skippedPastCount(session.records, session.index)} skipped` : ''}</span>
    </div>
    <div class="progress-bar-outer"><div class="progress-bar-inner" style="width:${(session.index / total) * 100}%"></div></div>
    <div class="q-card">
      <div class="q-meta-row">
        <span class="q-objective">${escapeHtml(q.sdlTitle)} · Objective ${q.objective ?? ''} ${q.isHighYield ? '<span class="hy-badge">&#9889; HIGH YIELD</span>' : ''} ${q.enrichmentSource ? `<span class="tb-badge" title="Detail from ${escapeHtml(q.enrichmentSource)}; not in this SDL's lecture notes">📚 ${escapeHtml(q.enrichmentSource)}</span>` : ''}</span>
        <span class="q-meta-btns">${examToolsHtml(q)}${reportBtnHtml(q)}<button class="flag-btn flagged" id="flagBtn">&#9733; Flagged</button></span>
      </div>
      <div class="q-stem">${stemHtmlWithHighlights(q)}</div>
      ${quizKeysHintHtml()}
      ${choiceListOpen(q)}${gridHeaderHtml(q, !answered)}${choicesHtml}</div>
      ${confidenceHtml}
      ${feedbackHtml}
      ${answered ? questionNoteHtml(q) : ''}
      <div class="next-row" style="justify-content: space-between;">
        <button class="btn secondary" id="prevBtn" ${session.index === 0 ? 'disabled' : ''}>&larr; Previous</button>
        ${quizNextButton(session.index, total, answered, 'Next Question')}
      </div>
    </div>
  `;

  document.getElementById('backHome').addEventListener('click', () => setRoute(''));
  bindExamTools(q, renderFlaggedQuestion);
  if (answered) bindQuestionNote(q);
  bindReportBtn(q, answered ? record.letter : null);
  if (answered) bindMissWhy(q, record, renderFlaggedQuestion);
  document.getElementById('flagBtn').addEventListener('click', () => {
    toggleFlag(q.id);
    // Refresh this same view (item stays visible until navigating away).
    renderFlaggedQuestion();
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (session.index > 0) {
      session.index--;
      session.pendingLetter = null;
      renderFlaggedQuestion();
    }
  });

  function finalizeAnswer(confidence) {
    const letter = session.pendingLetter;
    const correct = letter === q.correct;
    const ts = Date.now();
    session.records[session.index] = { letter, confidence, correct, ts };
    session.pendingLetter = null;
    if (!correct) triggerWrongFlash();
    // In memory already (session.records). Storage is best-effort — still reveal the answer.
    try {
      logAttempt({
        id: q.id, sdlNumber: q.sdlNumber, sdlTitle: q.sdlTitle, examNumber: q.examNumber,
        objective: q.objective, objectiveLabel: q.objectiveLabel, batch: q.batch,
        correct, confidence, mode: 'flagged', ts, ...pickOf(q, letter),
      });
    } catch (e) { /* a full store must not freeze Confident / Guessed */ }
    renderFlaggedQuestion();
    if (!correct) revealWhyNot();
  }

  if (!answered) {
    main.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        session.pendingLetter = btn.dataset.letter;
        renderFlaggedQuestion();
      });
    });
    main.querySelectorAll('.strike-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const letter = btn.dataset.strikeLetter;
        const arr = session.struck[session.index] || [];
        const i = arr.indexOf(letter);
        if (i === -1) arr.push(letter); else arr.splice(i, 1);
        session.struck[session.index] = arr;
        renderFlaggedQuestion();
      });
    });
    const confGuessed = document.getElementById('confGuessed');
    const confConfident = document.getElementById('confConfident');
    if (confGuessed) confGuessed.addEventListener('click', () => finalizeAnswer('guessed'));
    if (confConfident) confConfident.addEventListener('click', () => finalizeAnswer('confident'));
  }
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (session.index + 1 < total) {
        session.index++;
        session.pendingLetter = null;
        renderFlaggedQuestion();
      } else {
        setRoute('');
      }
    });
  }
}

/* ── Review Due (missed + flagged, combined) ─────────────────────────── */
function reviewDueIds() {
  const map = lastAttemptMap();
  const ids = new Set();
  Object.keys(map).forEach(id => { if (!map[id].correct) ids.add(id); });
  Object.keys(loadFlags()).forEach(id => ids.add(id));
  return ids;
}

function reviewDueQuestions() {
  const ids = reviewDueIds();
  const qs = [];
  DATA.exams.forEach(exam => {
    exam.sdls.forEach(sdl => {
      sdl.questions.forEach(q => {
        if (ids.has(q.id)) {
          qs.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: exam.examNumber }));
        }
      });
    });
  });
  return qs;
}

function renderReviewQueue() {
  const qs = reviewDueQuestions();

  if (qs.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Review Due</h1>
      <p class="empty-state">Nothing missed or flagged right now — you're all caught up. Keep practicing and this will fill in automatically.</p>
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    return;
  }

  session = {
    mode: 'review',
    queueLabel: 'Review Due',
    questions: shuffle(qs),
    index: 0,
    records: new Array(qs.length).fill(null),
    pendingLetter: null,
  };
  renderReviewQuestion();
}

/* ── Practice from an atlas card ───────────────────────────────────────
   The atlas's "Practice" buttons open #atlas/<card id>. This block's questions
   that link to that card — by exactly the rule that shows atlas links under an
   answered question (atlasLinksFor) — run as a review-style session.
   tools/build-atlas.py counts them the same way for the buttons. */
function atlasPracticeQuestions(id) {
  const out = [];
  DATA.exams.forEach(e => e.sdls.forEach(sdl => sdl.questions.forEach(q => {
    if (atlasLinksFor(q).some(c => c.id === id)) {
      out.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: e.examNumber }));
    }
  })));
  return out;
}
function renderAtlasPractice(id, missedOnly) {
  const route = window.location.hash;
  main.innerHTML = `<p class="loading">Finding questions…</p>`;
  ATLAS_READY.then(() => {
    if (window.location.hash !== route) return;   // navigated away while loading
    const card = ATLAS_INDEX && ATLAS_INDEX.find(c => c.id === id);
    let qs = card ? atlasPracticeQuestions(id) : [];
    if (missedOnly && qs.length) {
      qs = onlyMissed(qs);
      if (!qs.length) {
        main.innerHTML = `
          <button class="back-link" id="backHome">&larr; Home</button>
          <h1>${escapeHtml(card.n)}</h1>
          <p class="empty-state">No misses left on this card — your latest try on each of its questions was right.</p>`;
        document.getElementById('backHome').addEventListener('click', () => setRoute(''));
        return;
      }
    }
    if (!qs.length) {
      main.innerHTML = `
        <button class="back-link" id="backHome">&larr; Home</button>
        <h1>${card ? escapeHtml(card.n) : 'Atlas practice'}</h1>
        <p class="empty-state">No questions in this block link to that atlas card yet.${ATLAS_URL && card ? ` <a href="${ATLAS_URL}#${encodeURIComponent(id)}">Back to the card</a>` : ''}</p>
      `;
      document.getElementById('backHome').addEventListener('click', () => setRoute(''));
      return;
    }
    session = {
      mode: 'review',
      queueLabel: 'Atlas — ' + card.n + (missedOnly ? ' · your misses' : ''),
      questions: shuffle(qs),
      index: 0,
      records: new Array(qs.length).fill(null),
      pendingLetter: null,
    };
    renderReviewQuestion();
  });
}

/* ── Atlas cards for one SDL ───────────────────────────────────────────
   #sdlcards/<sdl>: the atlas cards this SDL's questions link to (atlasLinksFor — the
   same rule as the links under an answered question), most-linked first, with the maps
   that hold most of them and your record on each card's questions. Read the cards, then
   drill the SDL. */
function renderSdlCards(sdlNumber) {
  const f = findSdl(sdlNumber);
  if (!f) { renderHome(); return; }
  const route = window.location.hash;
  main.innerHTML = `<p class="loading">Finding cards…</p>`;
  ATLAS_READY.then(() => {
    if (window.location.hash !== route) return;
    const qs = f.sdl.questions, last = lastAttemptMap(), tally = new Map();
    let linked = 0;
    qs.forEach(q => {
      const cs = atlasLinksFor(q);
      if (cs.length) linked++;
      cs.forEach((c, i) => {
        const t = tally.get(c.id) || { c, n: 0, top: 0, ans: 0, ok: 0 };
        t.n++; if (i === 0) t.top++;
        if (last[q.id]) { t.ans++; if (last[q.id].correct) t.ok++; }
        tally.set(c.id, t);
      });
    });
    const rows = [...tally.values()].sort((a, b) => b.top - a.top || b.n - a.n || a.c.n.localeCompare(b.c.n));
    const back = `<button class="back-link" id="backList">&larr; ${examLabel(f.examNumber)}</button>`;
    if (!rows.length) {
      main.innerHTML = `${back}<h1>Atlas cards</h1><p class="empty-state">No atlas cards link to ${escapeHtml(f.sdl.title)} yet.</p>`;
      document.getElementById('backList').addEventListener('click', () => setRoute(`exam-sdls/${f.examNumber}`));
      return;
    }
    const mapHits = Object.keys(ATLAS_MAPS || {}).map(m => {
      const on = new Set(ATLAS_MAPS[m][1] || []);
      return [m, rows.filter(r => on.has(r.c.id)).length];
    }).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const link = c => `<a class="atlas-link k-${c.k}" href="${ATLAS_URL}#${encodeURIComponent(c.id)}" target="_blank" rel="noopener"><span class="dot"></span>${escapeHtml(c.n)}</a>`;
    main.innerHTML = `${back}
      <h1>Atlas cards</h1>
      <p class="subtitle">${escapeHtml(f.sdl.title)} — ${rows.length} card${rows.length === 1 ? '' : 's'} linked from ${linked} of its ${qs.length} questions, most-linked first. Read them, then drill the SDL.</p>
      ${mapHits.length ? `<p class="sdlc-maps">Most of them sit on: ${mapHits.map(([m, n]) => `<a href="${ATLAS_URL}#${encodeURIComponent(m)}" target="_blank" rel="noopener">${escapeHtml(ATLAS_MAPS[m][0])}</a> <span class="sdlc-n">(${n})</span>`).join(' · ')}</p>` : ''}
      <ul class="sdlc-list">${rows.map(r => `<li class="sdlc-row">${link(r.c)}
        <span class="sdlc-n">${r.n} question${r.n === 1 ? '' : 's'}</span>
        ${r.ans ? `<span class="amap-acc ${r.ok / r.ans < 0.6 ? 'lo' : r.ok / r.ans < 0.8 ? 'mid' : 'hi'}" title="Your latest try on this card’s questions in this SDL">${r.ok}/${r.ans} right</span>` : ''}</li>`).join('')}</ul>
      <p class="sdlc-actions"><a class="amap-go" href="#practice/${sdlNumber}">Practice this SDL</a></p>`;
    document.getElementById('backList').addEventListener('click', () => setRoute(`exam-sdls/${f.examNumber}`));
  });
}
/* One read-only card for a missed question: your answer (pick/pickT — see pickOf), the key, the explanation, board prep and
   atlas links. #sdlwrong and #examwrong share it; `last` is lastAttemptMap(), `n` the number shown before the stem.
   `lazyAtlas` leaves an empty .xw-atlas slot for fillAtlasLater() — matching atlas cards costs ~10 ms a question. */
function missedItemHtml(q, n, last, lazyAtlas) {
  const a = last[q.id] || {};
  let yours = '', pickText = null;
  if (a.pick) {
    const now = String(choiceText(q, a.pick, true) || '');
    const txt = a.pickT && !now.startsWith(a.pickT.slice(0, 60)) ? a.pickT : now;
    if (txt !== now) pickText = txt;   // the option was reworded since: match the wording that was answered
    yours = `<div class="your-answer">Your answer: ${a.pickT && txt === a.pickT && txt !== now ? '' : `${a.pick} — `}${escapeHtml(txt)}</div>`;
  }
  const when = a.ts ? new Date(a.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  return `
      <div class="missed-item">
        <div class="missed-stem"><b>${n}.</b> ${escapeHtml(q.stem)} ${isFlagged(q.id) ? '<span class="flagged-tag">&#9733; flagged</span>' : ''}${when ? ` <span class="setup-hint" style="display:inline">· missed ${escapeHtml(when)}</span>` : ''}</div>
        ${yours}
        <div class="correct-answer">Correct answer: ${q.correct} — ${escapeHtml(choiceText(q, q.correct, true))}</div>
        ${explanationHtml(q, a.pick, pickText)}
        ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
        ${lazyAtlas && ATLAS_URL ? `<div class="xw-atlas" data-qid="${escapeHtml(q.id)}"></div>` : atlasLinksHtml(q, a.pick)}
      </div>`;
}
/* Fills the .xw-atlas slots in page order, ~12 ms of work per turn, so a long exam-wide list draws at once and its atlas
   links follow. Each turn keeps the first card that starts on screen where it was (its own scroll anchoring: Safari has none, and the
   view turns Chrome's off in style.css so the two don't add up), so a jump down the page stays put while cards above fill. */
function fillAtlasLater(byId, last) {
  const route = window.location.hash;
  const slots = [...main.querySelectorAll('.xw-atlas[data-qid]')];
  let i = 0;
  const step = () => {
    if (window.location.hash !== route) return;
    const anchor = window.scrollY > 0 && [...main.querySelectorAll('.missed-item, .xw-head')].find(el => el.getBoundingClientRect().top >= 0);
    const y0 = anchor ? anchor.getBoundingClientRect().top : 0;
    const t0 = performance.now();
    while (i < slots.length && performance.now() - t0 < 12) {
      const el = slots[i++], q = byId[el.dataset.qid];
      if (!el.isConnected || !q) continue;
      const html = atlasLinksHtml(q, (last[q.id] || {}).pick);
      if (html) el.insertAdjacentHTML('afterend', html);
      el.remove();
    }
    if (anchor) { const d = anchor.getBoundingClientRect().top - y0; if (Math.abs(d) >= 1) window.scrollBy(0, d); }
    if (i < slots.length) setTimeout(step, 0);
  };
  step();
}
/* A read-only misses page opened straight from a link can beat atlas-terms.js; draw it again once that has loaded so the
   atlas links show up. */
function redrawWhenAtlasReady(redraw) {
  if (ATLAS_INDEX || !ATLAS_URL) return;
  const route = window.location.hash;
  ATLAS_READY.then(() => { if (ATLAS_INDEX && window.location.hash === route) redraw(); });
}
/* #sdlwrong/<sdl>: read the questions you got wrong on your latest try — your answer, the right one, the explanation —
   without redoing the whole set. "Redo these" turns them into a review run (#sdlmissed). */
function renderSdlWrong(sdlNumber) {
  const f = findSdl(sdlNumber);
  if (!f) { renderHome(); return; }
  const last = lastAttemptMap();
  const qs = onlyMissed(f.sdl.questions, last);
  const back = `exam-sdls/${f.examNumber}`;
  main.innerHTML = `
    <button class="back-link" id="backExam">&larr; ${examLabel(f.examNumber)}</button>
    <h1>${escapeHtml(f.sdl.title)}</h1>
    <p class="subtitle">${qs.length ? `${qs.length} question${qs.length === 1 ? '' : 's'} you got wrong on your latest try, with the explanations. Answer one right later and it drops off this list.` : 'Nothing to review — your latest try on every question you answered here was right.'}</p>
    ${qs.length ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 18px"><a class="btn" href="#sdlmissed/${sdlNumber}">Redo ${qs.length === 1 ? 'it' : `these ${qs.length}`}</a><a class="btn secondary" href="#practice/${sdlNumber}">Practice the whole SDL</a></div>` : ''}
    ${qs.map((q, i) => missedItemHtml(q, i + 1, last)).join('')}
  `;
  document.getElementById('backExam').addEventListener('click', () => setRoute(back));
  redrawWhenAtlasReady(() => renderSdlWrong(sdlNumber));
}

/* #examwrong/<exam>: the same read-only review for a whole exam — every question across its SDLs whose latest try was wrong,
   under SDL headings in the exam's SDL order (examMissedGroups), numbered straight through. "Redo these" runs exactly
   those questions (#exammissed); each heading also links to that SDL's own list. */
function renderExamWrong(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }
  const last = lastAttemptMap();
  const groups = examMissedGroups(exam, last);
  const total = groups.reduce((n, g) => n + g.qs.length, 0);
  const sdlName = sdl => String(sdl.title).replace(/^SDL\s*\d+\s*(?:[—–:-]+|--)\s*/i, '');
  let n = 0;
  main.innerHTML = `
    <button class="back-link" id="backExam">&larr; ${examLabel(examNumber)}</button>
    <h1>${examLabel(examNumber)} — your misses</h1>
    <p class="subtitle">${total ? `${total} question${total === 1 ? '' : 's'} across ${groups.length} SDL${groups.length === 1 ? '' : 's'} you got wrong on your latest try, with the explanations. Answer one right later and it drops off this list.` : 'Nothing to review — your latest try on every question you answered in this exam was right.'}</p>
    ${total ? `<div class="xw-actions"><a class="btn" href="#exammissed/${examNumber}">Redo ${total === 1 ? 'it' : `these ${total}`}</a><a class="btn secondary" href="#exam-sdls/${examNumber}">Back to the SDL list</a></div>` : ''}
    ${groups.length > 1 ? `<nav class="xw-jump" aria-label="Jump to an SDL">${groups.map(g =>
      `<button type="button" data-jump="${g.sdl.sdlNumber}" title="${escapeHtml(sdlName(g.sdl))}">SDL ${g.sdl.sdlNumber} <span>${g.qs.length}</span></button>`).join('')}</nav>` : ''}
    ${groups.map(g => `
    <section class="xw-group" id="xw-${g.sdl.sdlNumber}" aria-labelledby="xwh-${g.sdl.sdlNumber}">
      <div class="xw-head">
        <span class="sdl-num">${g.sdl.sdlNumber}</span>
        <h2 class="xw-h" id="xwh-${g.sdl.sdlNumber}">${escapeHtml(sdlName(g.sdl))}</h2>
        <a class="xw-one" href="#sdlwrong/${g.sdl.sdlNumber}">${g.qs.length} missed · this SDL only</a>
      </div>
      ${g.qs.map(q => missedItemHtml(q, ++n, last, true)).join('')}
    </section>`).join('')}
  `;
  document.getElementById('backExam').addEventListener('click', () => setRoute(`exam-sdls/${examNumber}`));
  main.querySelectorAll('.xw-jump button').forEach(b => b.addEventListener('click', () => {
    const el = document.getElementById('xw-' + b.dataset.jump);
    if (el) el.scrollIntoView({ block: 'start' });   // instant: the atlas slots still filling would move a smooth scroll's target
  }));
  const byId = {};
  groups.forEach(g => g.qs.forEach(q => { byId[q.id] = q; }));
  if (ATLAS_INDEX) fillAtlasLater(byId, last);
  redrawWhenAtlasReady(() => renderExamWrong(examNumber));
}

/* A review run of a fixed list of missed questions (each already carrying sdlNumber/sdlTitle/examNumber), shuffled
   (kept in order with opt.keepOrder, the weak-spots mix). `back` = { route, label } sends the run's back link and Finish
   there instead of Home. */
function startMissedRun(qs, queueLabel, back, opt) {
  session = {
    mode: 'review',
    queueLabel,
    questions: opt && opt.keepOrder ? qs.slice() : shuffle(qs),
    index: 0,
    records: new Array(qs.length).fill(null),
    pendingLetter: null,
    back: back || null,
  };
  renderReviewQuestion();
}
/* ── m66: #q/<question id> — one question opened from the hub's question search (index.html + resources/qsearch.js) ──
   Self-contained: the question alone as a review run (the same screen as "Redo missed"). Answering it logs a review
   attempt like any other, but no practice session, exam or saved snapshot is started, replaced or cleared, and
   "Continue where you left off" is not touched (rememberPlace has no #q branch). Back and Finish go to #qsearch-hub,
   which returns to the hub's search results (index.html#qsearch). An id no longer in data.js shows a short note. */
function renderOneQuestion(id) {
  const back = new URLSearchParams(location.search).has('study')
    ? { route: 'study-back', label: 'Study Lab' }
    : { route: 'qsearch-hub', label: 'Search results' };
  let hit = null;
  DATA.exams.forEach(e => e.sdls.forEach(sdl => sdl.questions.forEach(q => {
    if (!hit && q.id === id) hit = Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: e.examNumber });
  })));
  if (!hit) return noMissesLeft('Question not found', 'That question is no longer in this block (it may have been replaced). Search again from the hub.', back);
  startMissedRun([hit], back.route === 'study-back' ? 'Study Lab' : 'Search result', back);
}
function noMissesLeft(title, msg, back) {
  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; ${back ? escapeHtml(back.label) : 'Home'}</button>
    <h1>${escapeHtml(title)}</h1>
    <p class="empty-state">${msg}</p>`;
  document.getElementById('backHome').addEventListener('click', () => setRoute(back ? back.route : ''));
}
/* #sdlmissed/<sdl>: the SDL's questions you got wrong on your latest try, as a review run. */
function renderSdlMissed(sdlNumber) {
  const f = findSdl(sdlNumber);
  if (!f) { renderHome(); return; }
  const qs = onlyMissed(f.sdl.questions).map(q => Object.assign({}, q, { sdlNumber, sdlTitle: f.sdl.title, examNumber: f.examNumber }));
  if (!qs.length) return noMissesLeft(f.sdl.title, 'No misses left in this SDL — your latest try on each question you answered was right.');
  startMissedRun(qs, f.sdl.title + ' · your misses');
}
/* m67: #obj/<sdl>/<objective> — every question of one SDL objective as a review run, from the hub's "Weak spots";
   back and Finish return to the hub. */
function renderObjectiveRun(sdlNumber, objective) {
  const f = findSdl(sdlNumber);
  if (!f) { renderHome(); return; }
  const qs = f.sdl.questions.filter(q => String(q.objective) === objective)
    .map(q => Object.assign({}, q, { sdlNumber, sdlTitle: f.sdl.title, examNumber: f.examNumber }));
  if (!qs.length) { renderHome(); return; }
  startMissedRun(qs, f.sdl.title + ' · ' + (qs[0].objectiveLabel || 'Objective ' + objective), { route: 'spaced-hub', label: 'Question Hub' });
}
/* #exammissed/<exam>: every question in the exam whose latest try was wrong (the #examwrong list), as one review run;
   back and Finish return to that list, which by then holds only what is still wrong. */
function renderExamMissed(examNumber) {
  const exam = DATA.exams.find(e => e.examNumber === examNumber);
  if (!exam) { renderHome(); return; }
  const back = { route: `examwrong/${examNumber}`, label: examLabel(examNumber) + ' misses' };
  const qs = [];
  examMissedGroups(exam).forEach(g => g.qs.forEach(q =>
    qs.push(Object.assign({}, q, { sdlNumber: g.sdl.sdlNumber, sdlTitle: g.sdl.title, examNumber }))));
  if (!qs.length) return noMissesLeft(examLabel(examNumber), 'No misses left in this exam — your latest try on each question you answered was right.',
    { route: `exam-sdls/${examNumber}`, label: examLabel(examNumber) });
  startMissedRun(qs, examLabel(examNumber) + ' · your misses', back);
}

/* ── Spaced review of missed questions (m54, 2026-10-19) ─────────────────
   A question you miss comes back after 1 day, then 3 days, until you answer it right twice in a row in review; a wrong answer
   (any mode) starts it over at 1 day. Nothing new is stored: the schedule is rebuilt per question from the attempt log
   (LS_ATTEMPTS, so PIN sync needs no change), its attempts sorted by time because a sync merge can interleave devices.
     miss               → step 0, due = that day + SR_STEPS_DAYS[0]
     right, on/after due → step + 1, counted from that answer; at SR_RETIRE_AFTER steps the question is retired
     right, before due   → ignored (an immediate redo or a same-day repeat is not a spaced review)
   Days are local calendar days (missed yesterday evening = due this morning). The hub repeats this rule in its own script
   (srHubDue in index.html, which has no app.js) — keep the two in step. Retired after 3 right reviews in a row,
   so a miss comes back at 1, 3 and 7 days. */
const SR_STEPS_DAYS = [1, 3, 7];
const SR_RETIRE_AFTER = 3;
function srDay(ts) { const d = new Date(ts); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
/* id -> { step, last (ts), due (local day number) } for every question still on the schedule */
function spacedSchedule(attempts) {
  const byId = {};
  (Array.isArray(attempts) ? attempts : []).forEach(a => {
    if (a && a.id != null && typeof a.ts === 'number') (byId[a.id] = byId[a.id] || []).push(a);
  });
  const out = {};
  Object.keys(byId).forEach(id => {
    let st = null;
    byId[id].sort((a, b) => a.ts - b.ts).forEach(a => {
      if (!a.correct) st = { step: 0, last: a.ts };
      else if (st && srDay(a.ts) - srDay(st.last) >= SR_STEPS_DAYS[Math.min(st.step, SR_STEPS_DAYS.length - 1)]) {
        st = st.step + 1 >= SR_RETIRE_AFTER ? null : { step: st.step + 1, last: a.ts };
      }
    });
    if (st) out[id] = Object.assign(st, { due: srDay(st.last) + SR_STEPS_DAYS[Math.min(st.step, SR_STEPS_DAYS.length - 1)] });
  });
  return out;
}
/* This block's due questions (ids missing from data.js are skipped), each with sdlNumber/sdlTitle/examNumber;
   examNumber narrows to one exam. Also returns how many are scheduled later and the next due day. */
function spacedDueQuestions(examNumber) {
  const sched = spacedSchedule(loadAttempts()), today = srDay(Date.now());
  const qs = [];
  let later = 0, next = null;
  DATA.exams.forEach(exam => {
    if (examNumber != null && exam.examNumber !== examNumber) return;
    exam.sdls.forEach(sdl => sdl.questions.forEach(q => {
      const s = sched[q.id];
      if (!s) return;
      if (s.due <= today) qs.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: exam.examNumber }));
      else { later++; if (next == null || s.due < next) next = s.due; }
    }));
  });
  return { qs, later, next };
}
function srDayLabel(day) {
  const diff = day - srDay(Date.now());
  if (diff <= 1) return 'tomorrow';
  const d = new Date(day * 86400000);
  return diff < 7 ? d.toLocaleDateString(undefined, { weekday: 'long', timeZone: 'UTC' }) : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });
}
/* Block home: a "Spaced review · N due today" card at the top of the hero's side column (#spacedDueHero, above any resume
   card — on a phone it sits right under the search); when nothing is due but some come back later, a quiet line above
   "Your progress" (#spacedDueHome) says when. */
function fillSpacedDueHome() {
  const hero = document.getElementById('spacedDueHero'), slot = document.getElementById('spacedDueHome');
  if (!hero || !slot) return;
  const { qs, later, next } = spacedDueQuestions();
  const n = qs.length;
  hero.innerHTML = n ? `
    <a class="bh-card srdue-card" href="#spaced">
      <span class="kicker">Spaced review</span>
      <span class="bh-title">${n} missed question${n === 1 ? '' : 's'} due today</span>
      <span class="bh-meta">Misses come back after 1 day, then 3 days — two right in a row and they’re done.${later ? ` ${later} more come${later === 1 ? 's' : ''} back later.` : ''}</span>
      <span class="bh-actions"><span class="btn">Review ${n} due</span></span>
    </a>` : '';
  slot.innerHTML = !n && later ? `<p class="srdue-later">Spaced review: nothing due today · ${later} missed question${later === 1 ? '' : 's'} come${later === 1 ? 's' : ''} back ${srDayLabel(next)}.</p>` : '';
}
/* #spaced (from the block home), #spaced/hub (from the hub's "Questions due" card), #spaced/exam/<n> (from an exam's SDL list):
   exactly the due questions, shuffled, as a review run; back and Finish return to where the run was opened. */
function renderSpacedRun(from, arg) {
  const exam = from === 'exam' ? parseInt(arg, 10) : null;
  if (from === 'exam' && !DATA.exams.some(e => e.examNumber === exam)) { renderHome(); return; }
  const back = from === 'hub' ? { route: 'spaced-hub', label: 'Question Hub' }
    : from === 'exam' ? { route: `exam-sdls/${exam}`, label: examLabel(exam) }
    : { route: '', label: blockShort() + ' home' };
  const { qs, later, next } = spacedDueQuestions(exam);
  if (!qs.length) return noMissesLeft('Spaced review', 'Nothing is due for review right now.' +
    (later ? ` ${later} missed question${later === 1 ? '' : 's'} come${later === 1 ? 's' : ''} back ${srDayLabel(next)}.` : ''), back);
  startMissedRun(qs, 'Spaced review' + (exam != null ? ' · ' + examLabel(exam) : ''), back);
}
/* Finish/back of a run opened from the hub: leave the block for the hub (replace, so Back does not reopen the empty run). */
/* Exam SDL list header: "N due for spaced review" → #spaced/exam/<n> (nothing when none are due in this exam). */
function examSpacedDueHtml(examNumber) {
  const n = spacedDueQuestions(examNumber).qs.length;
  return n ? `<p class="ph-miss ph-due"><a href="#spaced/exam/${examNumber}" title="Questions from this exam you missed that are due for spaced review today">Review ${n} due today</a></p>` : '';
}
function leaveToHub() { window.location.replace('../index.html'); }

/* ── Practice a whole atlas map ──────────────────────────────────────────
   "Practice this map" opens #atlasmap/<map id>: every question in this block that
   links to any card pinned on that map (atlas-terms.js lists each map's cards).
   tools/build-atlas.py counts them the same way for the map's buttons. */
/* #atlasmap/<map id>/quick — "Quiz me" on a moving map: 3 of those questions, ones you
   missed last time first, then ones you haven't seen, then the rest; then a short summary. */
function renderAtlasMapPractice(mapId, missedOnly, quick) {
  const route = window.location.hash;
  main.innerHTML = `<p class="loading">Finding questions…</p>`;
  ATLAS_READY.then(() => {
    if (window.location.hash !== route) return;
    const entry = ATLAS_MAPS && ATLAS_MAPS[mapId];
    const ids = new Set(entry ? entry[1] : []);
    const qs = [];
    if (ids.size) DATA.exams.forEach(e => e.sdls.forEach(sdl => sdl.questions.forEach(q => {
      if (atlasLinksFor(q).some(c => ids.has(c.id))) {
        qs.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: e.examNumber }));
      }
    })));
    if (missedOnly && qs.length) {
      const miss = onlyMissed(qs);
      if (!miss.length) {
        main.innerHTML = `
          <button class="back-link" id="backHome">&larr; Home</button>
          <h1>${escapeHtml(entry[0])}</h1>
          <p class="empty-state">No misses left on this map — your latest try on each of its questions was right.</p>`;
        document.getElementById('backHome').addEventListener('click', () => setRoute(''));
        return;
      }
      qs.length = 0; miss.forEach(q => qs.push(q));
    }
    if (!qs.length) {
      main.innerHTML = `
        <button class="back-link" id="backHome">&larr; Home</button>
        <h1>${entry ? escapeHtml(entry[0]) : 'Atlas practice'}</h1>
        <p class="empty-state">No questions in this block link to the cards on that map yet.${ATLAS_URL && entry ? ` <a href="${ATLAS_URL}#${encodeURIComponent(mapId)}">Back to the map</a>` : ''}</p>
      `;
      document.getElementById('backHome').addEventListener('click', () => setRoute(''));
      return;
    }
    let pick = shuffle(qs);
    if (quick) {
      const last = lastAttemptMap(), rank = q => !last[q.id] ? 1 : last[q.id].correct ? 2 : 0;
      pick = pick.sort((a, b) => rank(a) - rank(b)).slice(0, 3);
    }
    session = {
      mode: 'review',
      queueLabel: (quick ? 'Quick quiz — ' : 'Atlas — ') + entry[0] + (missedOnly ? ' · your misses' : ''),
      questions: pick,
      index: 0,
      records: new Array(pick.length).fill(null),
      pendingLetter: null,
      quickMap: quick ? mapId : null,
    };
    renderReviewQuestion();
  });
}
function renderQuickDone() {
  const id = session.quickMap;
  const skipped = skippedQuestionList(session.records, session.questions);
  const answered = session.questions.length - skipped.length;
  const ok = session.records.filter(r => r && r.correct).length;
  const name = ATLAS_MAPS && ATLAS_MAPS[id] ? ATLAS_MAPS[id][0] : id;
  main.innerHTML = `
    <div class="result-summary">
      <div class="big-pct">${answered ? `${ok}/${answered}` : '—'}</div>
      <div class="sub">Quick quiz — ${escapeHtml(name)}</div>
    </div>
    ${skippedSummaryHtml(skipped)}
    <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
      <button class="btn" id="quickMore">3 more</button>
      <a class="btn secondary" href="#atlasmap/${encodeURIComponent(id)}">Practice the whole map</a>
      ${ATLAS_URL ? `<a class="btn secondary" href="${ATLAS_URL}#${encodeURIComponent(id)}">Back to the map</a>` : ''}
    </div>`;
  document.getElementById('quickMore').addEventListener('click', () => renderAtlasMapPractice(id, false, true));
}

/* ── Practice from an atlas graph ────────────────────────────────────────
   A graph's "Questions" chips open #atlascards/<card id,card id,…>/<graph title>: every
   question in this block that links to any card the graph illustrates (the atlas counts
   them from atlas-qlinks.js, built by the same linking rule). */
function renderAtlasCardsPractice(ids, title) {
  const route = window.location.hash;
  main.innerHTML = `<p class="loading">Finding questions…</p>`;
  ATLAS_READY.then(() => {
    if (window.location.hash !== route) return;
    const want = new Set(ids), name = title || 'Atlas graph', qs = [];
    DATA.exams.forEach(e => e.sdls.forEach(sdl => sdl.questions.forEach(q => {
      if (atlasLinksFor(q).some(c => want.has(c.id))) {
        qs.push(Object.assign({}, q, { sdlNumber: sdl.sdlNumber, sdlTitle: sdl.title, examNumber: e.examNumber }));
      }
    })));
    if (!qs.length) {
      main.innerHTML = `
        <button class="back-link" id="backHome">&larr; Home</button>
        <h1>${escapeHtml(name)}</h1>
        <p class="empty-state">No questions in this block link to the cards on that graph yet.</p>`;
      document.getElementById('backHome').addEventListener('click', () => setRoute(''));
      return;
    }
    session = {
      mode: 'review',
      queueLabel: 'Atlas — ' + name,
      questions: shuffle(qs),
      index: 0,
      records: new Array(qs.length).fill(null),
      pendingLetter: null,
    };
    renderReviewQuestion();
  });
}

/* ── Toughest Questions (item-level, this browser's own attempts only) ──
   Personal-only by construction: every stat here comes from LS_ATTEMPTS,
   which never leaves this device — nothing about other users is read,
   stored, or aggregated anywhere in this app. */
function attemptStatsByQuestionId() {
  const stats = {};
  loadAttempts().forEach(a => {
    if (!stats[a.id]) stats[a.id] = { id: a.id, total: 0, correct: 0 };
    stats[a.id].total++;
    if (a.correct) stats[a.id].correct++;
  });
  return stats;
}
function toughestQuestions(minAttempts, maxAccuracy, limit) {
  minAttempts = minAttempts || 2;
  maxAccuracy = maxAccuracy == null ? 1 : maxAccuracy;
  const stats = Object.values(attemptStatsByQuestionId())
    .filter(s => s.total >= minAttempts && (s.correct / s.total) <= maxAccuracy)
    .sort((a, b) => (a.correct / a.total) - (b.correct / b.total) || b.total - a.total);
  const withQ = stats.map(s => Object.assign({ accuracy: s.correct / s.total, attempts: s.total }, findQuestionById(s.id))).filter(q => q.id);
  return limit ? withQ.slice(0, limit) : withQ;
}

function renderToughestQueue() {
  const qs = toughestQuestions(2, 0.7, 30);

  if (qs.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Toughest Questions</h1>
      <p class="empty-state">Nothing qualifies yet — this fills in once you've answered a question at least twice and are still missing it more often than not. Keep practicing.</p>
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    return;
  }

  session = {
    mode: 'review',
    queueLabel: 'Toughest Questions',
    questions: qs,
    index: 0,
    records: new Array(qs.length).fill(null),
    pendingLetter: null,
  };
  renderReviewQuestion();
}

function renderReviewQuestion() {
  const q = session.questions[session.index];
  const total = session.questions.length;
  const flagged = isFlagged(q.id);
  const letters = choiceLetters(q);
  const record = session.records[session.index];
  const answered = !!record;
  if (!session.struck) session.struck = {};
  const struckArr = session.struck[session.index] || [];

  const choicesHtml = letters.map(letter => {
    let cls = 'choice';
    const isStruck = struckArr.includes(letter);
    if (isStruck && !answered) cls += ' struck';
    if (answered) {
      cls += ' disabled';
      if (letter === q.correct) cls += ' correct';
      else if (letter === record.letter) cls += ' incorrect';
    } else if (session.pendingLetter === letter) {
      cls += ' selected';
    }
    const strikeBtn = !answered ? `<button class="strike-btn ${isStruck ? 'active' : ''}" data-strike-letter="${letter}" title="Cross out this choice" aria-label="Cross out choice ${letter}">🚫</button>` : '';
    return `<div class="choice-row">
      <button class="${cls}" data-letter="${letter}" ${answered ? 'disabled' : ''}>
        <span class="letter">${letter}</span>${choiceBodyHtml(q, letter)}
      </button>${strikeBtn}
    </div>`;
  }).join('');

  let confidenceHtml = '';
  if (!answered && session.pendingLetter) {
    confidenceHtml = `
      <div class="confidence-prompt">
        <div class="confidence-label">How confident were you in that answer? <span style="font-weight:400; color:var(--grey-text);">(tap a different choice to change it)</span></div>
        <div class="confidence-buttons">
          <button class="btn secondary" id="confGuessed">🤔 Guessed</button>
          <button class="btn" id="confConfident">💪 Confident</button>
        </div>
      </div>`;
  }

  let feedbackHtml = '';
  if (answered) {
    feedbackHtml = `
      <div class="feedback-banner ${record.correct ? 'correct' : 'incorrect'}">
        ${record.correct ? '✅ Correct' : `❌ Incorrect — correct answer is ${q.correct}`}
      </div>
      ${missWhyHtml(record)}
      ${explanationHtml(q, record.correct ? null : record.letter)}
      ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${escapeHtml(q.boardPrep)}</div>` : ''}
      ${q.crossRef ? `<div class="info-block xref">${escapeHtml(q.crossRef)}</div>` : ''}
      ${atlasLinksHtml(q, record.correct ? null : record.letter)}
    `;
  }

  const answeredSoFar = session.records.filter(r => r).length;
  const correctSoFar = session.records.filter(r => r && r.correct).length;

  const back = session.back;
  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; ${back ? escapeHtml(back.label) : 'Home'}</button>
    <div class="quiz-header">
      <span class="quiz-progress">${escapeHtml(session.queueLabel || 'Review Due')} — Question ${session.index + 1} of ${total}</span>
      <span class="quiz-score">Score: ${correctSoFar}/${answeredSoFar}${skippedPastCount(session.records, session.index) ? ` · ${skippedPastCount(session.records, session.index)} skipped` : ''}</span>
    </div>
    <div class="progress-bar-outer"><div class="progress-bar-inner" style="width:${(session.index / total) * 100}%"></div></div>
    <div class="q-card">
      <div class="q-meta-row">
        <span class="q-objective">${escapeHtml(q.sdlTitle)} · Objective ${q.objective ?? ''} ${q.isHighYield ? '<span class="hy-badge">&#9889; HIGH YIELD</span>' : ''} ${q.enrichmentSource ? `<span class="tb-badge" title="Detail from ${escapeHtml(q.enrichmentSource)}; not in this SDL's lecture notes">📚 ${escapeHtml(q.enrichmentSource)}</span>` : ''}</span>
        <span class="q-meta-btns">${examToolsHtml(q)}${reportBtnHtml(q)}<button class="flag-btn ${flagged ? 'flagged' : ''}" id="flagBtn">${flagged ? '★ Flagged' : '☆ Flag for review'}</button></span>
      </div>
      <div class="q-stem">${stemHtmlWithHighlights(q)}</div>
      ${quizKeysHintHtml()}
      ${choiceListOpen(q)}${gridHeaderHtml(q, !answered)}${choicesHtml}</div>
      ${confidenceHtml}
      ${feedbackHtml}
      ${answered ? questionNoteHtml(q) : ''}
      <div class="next-row" style="justify-content: space-between;">
        <button class="btn secondary" id="prevBtn" ${session.index === 0 ? 'disabled' : ''}>&larr; Previous</button>
        ${quizNextButton(session.index, total, answered, 'Next Question')}
      </div>
    </div>
  `;

  document.getElementById('backHome').addEventListener('click', () => setRoute(back ? back.route : ''));
  bindExamTools(q, renderReviewQuestion);
  if (answered) bindQuestionNote(q);
  bindReportBtn(q, answered ? record.letter : null);
  if (answered) bindMissWhy(q, record, renderReviewQuestion);
  document.getElementById('flagBtn').addEventListener('click', () => {
    toggleFlag(q.id);
    renderReviewQuestion();
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (session.index > 0) {
      session.index--;
      session.pendingLetter = null;
      renderReviewQuestion();
    }
  });

  function finalizeAnswer(confidence) {
    const letter = session.pendingLetter;
    const correct = letter === q.correct;
    const ts = Date.now();
    session.records[session.index] = { letter, confidence, correct, ts };
    session.pendingLetter = null;
    if (!correct) triggerWrongFlash();
    // In memory already (session.records). Storage is best-effort — still reveal the answer.
    try {
      logAttempt({
        id: q.id, sdlNumber: q.sdlNumber, sdlTitle: q.sdlTitle, examNumber: q.examNumber,
        objective: q.objective, objectiveLabel: q.objectiveLabel, batch: q.batch,
        correct, confidence, mode: 'review', ts, ...pickOf(q, letter),
      });
    } catch (e) { /* a full store must not freeze Confident / Guessed */ }
    renderReviewQuestion();
    if (!correct) revealWhyNot();
  }

  if (!answered) {
    main.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        session.pendingLetter = btn.dataset.letter;
        renderReviewQuestion();
      });
    });
    main.querySelectorAll('.strike-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const letter = btn.dataset.strikeLetter;
        const arr = session.struck[session.index] || [];
        const i = arr.indexOf(letter);
        if (i === -1) arr.push(letter); else arr.splice(i, 1);
        session.struck[session.index] = arr;
        renderReviewQuestion();
      });
    });
    const confGuessed = document.getElementById('confGuessed');
    const confConfident = document.getElementById('confConfident');
    if (confGuessed) confGuessed.addEventListener('click', () => finalizeAnswer('guessed'));
    if (confConfident) confConfident.addEventListener('click', () => finalizeAnswer('confident'));
  }
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (session.index + 1 < total) {
        session.index++;
        session.pendingLetter = null;
        renderReviewQuestion();
      } else if (session.quickMap) {
        renderQuickDone();
      } else {
        setRoute(back ? back.route : '');
      }
    });
  }
}

/* ── Performance Analytics ───────────────────────────────────────────── */
function renderAnalytics() {
  const attempts = loadAttempts();

  if (attempts.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Performance Analytics</h1>
      <p class="empty-state">No attempts logged yet. Answer some practice or exam questions and check back here.</p>
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    return;
  }

  const bySdl = {};       // sdlNumber -> {correct, total, title}
  const byObjective = {}; // "sdlNumber-objective" -> {correct, total, sdlNumber, objective, label}
  let totalCorrect = 0;
  let confConfidentTotal = 0, confConfidentWrong = 0;
  let confGuessedTotal = 0, confGuessedRight = 0;

  attempts.forEach(a => {
    if (a.correct) totalCorrect++;

    if (!bySdl[a.sdlNumber]) bySdl[a.sdlNumber] = { correct: 0, total: 0, title: a.sdlTitle || sdlTitleFor(a.sdlNumber), sdlNumber: a.sdlNumber };
    bySdl[a.sdlNumber].total++;
    if (a.correct) bySdl[a.sdlNumber].correct++;

    // Group by the question's objective as it is today, not the number saved with the answer, so
    // renumbered objectives (m66: pulm SDLs 7/9-12/14/18/19/23/26, ortho SDL 7) don't split or mislabel.
    const live = questionById(a.id);
    const objective = live ? live.objective : a.objective;
    const objKey = `${a.sdlNumber}-${objective}`;
    if (!byObjective[objKey]) byObjective[objKey] = { correct: 0, total: 0, sdlNumber: a.sdlNumber, objective, label: (live && live.objectiveLabel) || a.objectiveLabel || objectiveLabelFor(a.sdlNumber, a.objective) };
    byObjective[objKey].total++;
    if (a.correct) byObjective[objKey].correct++;

    if (a.confidence === 'confident') {
      confConfidentTotal++;
      if (!a.correct) confConfidentWrong++;
    } else if (a.confidence === 'guessed') {
      confGuessedTotal++;
      if (a.correct) confGuessedRight++;
    }
  });

  const overallPct = Math.round((totalCorrect / attempts.length) * 100);

  // Score Trend: each exam-simulation key's run history (recordScore keeps
  // the last 20 runs per key), rendered as a tiny sparkline + the raw % sequence.
  const progress = loadProgress();
  const trendKeys = Object.keys(progress).filter(k => progress[k].history && progress[k].history.length >= 2);
  const trendHtml = trendKeys.length === 0
    ? '<p class="setup-hint">Run the same Full or Final Exam Simulation more than once to unlock a score trend here.</p>'
    : trendKeys.sort().map(key => {
        const h = progress[key].history;
        const pcts = h.map(e => Math.round((e.correct / e.total) * 100));
        const presetId = key.startsWith('final-preset-') ? key.slice('final-preset-'.length) : null;
        const splitId = key.startsWith('split-') ? key.slice('split-'.length) : null;
        const label = splitId ? examSessionLabel({ splitId }) : presetId ? examSessionLabel({ presetId }) : key === 'final-exam' ? 'Final Exam' : /^exam-\d+$/.test(key) ? examLabel(key.slice(5)) : key.replace(/^exam-/, 'Exam ');
        return `
          <div style="display:flex; align-items:center; gap:16px; margin-bottom:10px; flex-wrap:wrap;">
            <div style="min-width:100px; font-weight:700; color:var(--navy); font-size:0.92rem;">${escapeHtml(label)}</div>
            ${sparklineSvg(pcts)}
            <div style="font-size:0.85rem; color:var(--grey-text);">${pcts.join('% &rarr; ')}%</div>
          </div>
        `;
      }).join('');

  // Toughest Questions: item-level accuracy, computed only from this browser's
  // own attempt log (see attemptStatsByQuestionId) — never shared or aggregated.
  const toughest = toughestQuestions(2, 1, 8);
  const toughestHtml = toughest.length === 0
    ? '<p class="setup-hint">Answer a question two or more times to start surfacing your personal toughest questions here.</p>'
    : `
      <table class="breakdown-table">
        <thead><tr><th>Question</th><th>SDL</th><th>Your Accuracy</th></tr></thead>
        <tbody>
          ${toughest.map(q => `
            <tr>
              <td>${escapeHtml(q.stem.length > 90 ? q.stem.slice(0, 90) + '…' : q.stem)}</td>
              <td>SDL ${q.sdlNumber}</td>
              <td>${Math.round(q.accuracy * 100)}% (${q.attempts} attempt${q.attempts === 1 ? '' : 's'})</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="margin-top:12px;">
        <button class="btn secondary" id="drillToughestBtn">Drill Toughest Questions</button>
      </div>
    `;

  // Focus areas: objectives with at least 2 attempts, worst accuracy first.
  const objList = Object.values(byObjective)
    .filter(o => o.total >= 2)
    .sort((a, b) => (a.correct / a.total) - (b.correct / b.total));
  const focusRows = objList.slice(0, 10).map(o => {
    const label = (o.label || '').replace(/^Objective\s+\d+\s*—?\s*/i, '');
    return `<tr><td>SDL ${o.sdlNumber} — ${escapeHtml(label)}</td><td>${o.correct}/${o.total}</td><td>${Math.round((o.correct / o.total) * 100)}%</td></tr>`;
  }).join('');

  // Group by-SDL rollups under their parent exam block, in exam order, so performance
  // across the whole course reads at a glance instead of one long flat table mixing
  // every exam's SDLs together. Each exam header also shows its own aggregate score.
  const byExam = {}; // examNumber -> { examNumber, correct, total, sdls: [...] }
  Object.values(bySdl).forEach(s => {
    const found = SDL_INDEX.get(s.sdlNumber);
    const examNumber = found ? found.examNumber : 0;
    if (!byExam[examNumber]) byExam[examNumber] = { examNumber, correct: 0, total: 0, sdls: [] };
    byExam[examNumber].correct += s.correct;
    byExam[examNumber].total += s.total;
    byExam[examNumber].sdls.push(s);
  });

  const examGroupsHtml = Object.values(byExam)
    .sort((a, b) => a.examNumber - b.examNumber)
    .map(group => {
      const groupPct = Math.round((group.correct / group.total) * 100);
      const rows = group.sdls
        .sort((a, b) => a.sdlNumber - b.sdlNumber)
        .map(s => `<tr><td>${escapeHtml(s.title)}</td><td>${s.correct}/${s.total}</td><td>${Math.round((s.correct / s.total) * 100)}%</td></tr>`)
        .join('');
      const title = group.examNumber === 0 ? 'Other' : `${examLabel(group.examNumber)}`;
      return `
        <div class="exam-group">
          <div class="exam-group-header">
            <span class="exam-group-title">${title}</span>
            <span class="exam-group-score">${group.correct}/${group.total} &middot; ${groupPct}%</span>
          </div>
          <table class="breakdown-table"><thead><tr><th>SDL</th><th>Score</th><th>%</th></tr></thead><tbody>${rows}</tbody></table>
        </div>
      `;
    }).join('');

  const hasCalibration = (confConfidentTotal + confGuessedTotal) > 0;
  const calibrationHtml = !hasCalibration
    ? '<p class="setup-hint">Answer with a confidence rating (Guessed / Confident) during Practice, Flagged, or Review Due mode to unlock calibration stats here.</p>'
    : `
      <table class="breakdown-table">
        <thead><tr><th>Pattern</th><th>Rate</th></tr></thead>
        <tbody>
          <tr><td>Confident but wrong</td><td>${confConfidentWrong} of ${confConfidentTotal} confident answers (${confConfidentTotal ? Math.round(confConfidentWrong / confConfidentTotal * 100) : 0}%)</td></tr>
          <tr><td>Guessed but right</td><td>${confGuessedRight} of ${confGuessedTotal} guessed answers (${confGuessedTotal ? Math.round(confGuessedRight / confGuessedTotal * 100) : 0}%)</td></tr>
        </tbody>
      </table>
      <p class="setup-hint">"Confident but wrong" flags overconfidence — those concepts are worth re-reading, not just re-drilling. "Guessed but right" flags lucky hits that still need reinforcement even though they scored.</p>
    `;

  main.innerHTML = `
    <button class="back-link" id="backHome">&larr; Home</button>
    <h1>Performance Analytics</h1>
    <p class="subtitle">Based on ${attempts.length} logged answers across all practice and exam modes.</p>

    <div class="result-summary">
      <div class="big-pct">${overallPct}%</div>
      <div class="sub">${totalCorrect} / ${attempts.length} correct, all-time</div>
    </div>

    <div class="section-label">Score Trend (Exam Simulations)</div>
    ${trendHtml}

    <div class="section-label">Your Toughest Questions</div>
    <p class="setup-hint" style="margin-top:-4px;">Personal only — based purely on this browser's own answer history, never shared with anyone.</p>
    ${toughestHtml}

    <div class="section-label">Focus Areas — Weakest Objectives</div>
    ${focusRows
      ? `<table class="breakdown-table"><thead><tr><th>Objective</th><th>Score</th><th>%</th></tr></thead><tbody>${focusRows}</tbody></table>`
      : '<p class="empty-state">Not enough repeated attempts per objective yet — answer a few more questions in each SDL.</p>'}

    <div class="section-label">By Exam / SDL</div>
    ${examGroupsHtml}

    <div class="section-label">Confidence Calibration</div>
    ${calibrationHtml}

    <div class="section-label">Why You Miss</div>
    ${whyMissHtml(attempts)}
  `;
  document.getElementById('backHome').addEventListener('click', () => setRoute(''));
  const drillToughestBtn = document.getElementById('drillToughestBtn');
  if (drillToughestBtn) drillToughestBtn.addEventListener('click', () => setRoute('toughest'));
}

/* "Why You Miss" on Analytics: the misses you tagged, by reason, with the advice that
   fits each — and a drill of the questions whose latest miss carries that tag (#whymiss/<k>). */
const MISS_TIPS = {
  know: 'Content gaps — re-read the atlas card or SDL before drilling again.',
  misread: 'Reading errors — slow down on the last line of the stem, and underline “EXCEPT”, “most likely” and “next step”.',
  doubt: 'Changed a right answer — trust your first pick unless you find a concrete reason to switch.',
};
function whyMissHtml(attempts) {
  const misses = attempts.filter(a => !a.correct), tagged = misses.filter(a => a.why);
  if (!tagged.length) return '<p class="setup-hint">After a wrong answer, tap why you missed it — didn’t know it, misread the question, or second-guessed yourself. Your pattern shows up here.</p>';
  const n = k => tagged.filter(a => a.why === k).length;
  const top = MISS_WHY.map(([k]) => k).sort((a, b) => n(b) - n(a))[0];
  const last = lastAttemptMap();
  const drillN = k => Object.values(last).filter(a => !a.correct && a.why === k).length;
  return `<table class="breakdown-table"><thead><tr><th>Reason</th><th>Misses</th><th>Share</th><th></th></tr></thead><tbody>
    ${MISS_WHY.map(([k, l]) => `<tr><td>${l}</td><td>${n(k)}</td><td>${Math.round(100 * n(k) / tagged.length)}%</td>
      <td>${drillN(k) ? `<a class="amap-go" href="#whymiss/${k}">Drill ${drillN(k)}</a>` : ''}</td></tr>`).join('')}
    </tbody></table>
    <p class="setup-hint">${tagged.length} of ${misses.length} misses tagged. Most often: <b>${escapeHtml((MISS_WHY.find(x => x[0] === top) || ['', ''])[1])}</b> — ${MISS_TIPS[top]}</p>`;
}
function renderWhyMissQueue(k) {
  const label = (MISS_WHY.find(x => x[0] === k) || [])[1];
  const last = lastAttemptMap();
  const qs = Object.values(last).filter(a => !a.correct && a.why === k).map(a => findQuestionById(a.id)).filter(q => q && q.id);
  if (!label || !qs.length) {
    main.innerHTML = `<button class="back-link" id="backHome">&larr; Analytics</button><h1>Why you miss</h1>
      <p class="empty-state">Nothing to drill here — none of your latest misses carry that tag.</p>`;
    document.getElementById('backHome').addEventListener('click', () => setRoute('analytics'));
    return;
  }
  session = { mode: 'review', queueLabel: 'Missed — ' + label, questions: shuffle(qs), index: 0,
    records: new Array(qs.length).fill(null), pendingLetter: null };
  renderReviewQuestion();
}

/* ── Printable Study Sheet (missed + flagged) ────────────────────────── */
function renderStudySheet() {
  const qs = reviewDueQuestions().sort((a, b) => a.examNumber - b.examNumber || a.sdlNumber - b.sdlNumber);
  const flags = loadFlags();

  if (qs.length === 0) {
    main.innerHTML = `
      <button class="back-link" id="backHome">&larr; Home</button>
      <h1>Study Sheet</h1>
      <p class="empty-state">Nothing missed or flagged yet — nothing to export.</p>
    `;
    document.getElementById('backHome').addEventListener('click', () => setRoute(''));
    return;
  }

  const itemsHtml = qs.map((q, i) => `
    <div class="sheet-item">
      <div class="sheet-meta">${escapeHtml(q.sdlTitle)} · Objective ${q.objective ?? ''}${q.isHighYield ? ' · ⚡ High Yield' : ''}${flags[q.id] ? ' · ★ Flagged' : ''}</div>
      <div class="sheet-stem"><b>${i + 1}.</b> ${escapeHtml(q.stem)}</div>
      <div class="sheet-answer">Correct answer: ${q.correct} — ${escapeHtml(choiceText(q, q.correct, true))}</div>
      <div class="sheet-explanation">${escapeHtml(q.explanation)}</div>
      ${q.boardPrep ? `<div class="sheet-boardprep"><b>Board Prep:</b> ${escapeHtml(q.boardPrep)}</div>` : ''}
    </div>
  `).join('');

  main.innerHTML = `
    <div class="no-print" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
      <button class="back-link" id="backHome" style="margin:0;">&larr; Home</button>
      <button class="btn" id="printBtn">🖨️ Print / Save as PDF</button>
    </div>
    <h1 class="print-title">Study Sheet — Missed &amp; Flagged (${qs.length})</h1>
    <div class="sheet-list">${itemsHtml}</div>
  `;
  document.getElementById('backHome').addEventListener('click', () => setRoute(''));
  document.getElementById('printBtn').addEventListener('click', () => window.print());
}

(function bindQuizKeys() {
  const byId = id => () => document.getElementById(id);
  const choices = {};
  ['A', 'B', 'C', 'D', 'E'].forEach((L, i) => {
    choices[L] = choices[L.toLowerCase()] = choices[i + 1] = () => main.querySelector(`.choice[data-letter="${L}"]`);
  });
  const always = { ArrowRight: byId('nextBtn'), ArrowLeft: byId('prevBtn'), f: byId('flagBtn'), F: byId('flagBtn') };
  const open = { ...always, ...choices };
  const done = { ...always, Enter: byId('nextBtn') };
  const answered = () => !!main.querySelector('.feedback-banner')
    || !main.querySelector('.choice[data-letter]:not(:disabled)');
  const examPicked = () => !!main.querySelector('.choice.selected') && !main.querySelector('.confidence-prompt');
  document.addEventListener('keydown', e => {
    if (e.repeat || e.isComposing || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (document.querySelector('.tool-modal-backdrop')) return;
    const t = e.target;
    if (t && t.closest && (t.closest('input, textarea, select, [contenteditable="true"]')
      || (e.key === 'Enter' && t.closest('a[href], button, [role="button"]')))) return;
    if (!main.querySelector('.choice[data-letter]')) return;
    const map = answered() || (e.key === 'Enter' && examPicked()) ? done : open;
    const find = map[e.key], el = find && find();
    if (!el || el.disabled || !main.contains(el)) return;
    e.preventDefault();
    el.click();
  });
})();

/* ── Accessibility (m56) ─────────────────────────────────────────────────────────────────────────────────────────────
   Every view re-renders #main with innerHTML, so this watches #main and, after each render:
   · choice buttons say whether they are picked (aria-pressed) and, once answered, which is right and which was yours;
   · the confidence prompt and the result are announced (a polite live region) — with the keyboard, focus moves to the
     confidence buttons and then to the result banner instead;
   · keyboard focus that the re-render dropped goes back to the same control (same id / letter), else to the view's heading;
   · the practice / exam / review question gets a screen-reader heading ("Question 3 of 10");
   · clickable cards (div.action-card) become buttons: Tab reaches them, Enter / Space opens them;
   · the report form's note gets a label and its status line is announced. */
(function a11yMain() {
  const root = document.getElementById('main');
  if (!root || !window.MutationObserver) return;
  let kbd = false, lastKey = null;
  addEventListener('keydown', e => { if (!e.metaKey && !e.ctrlKey) kbd = true; }, true);
  addEventListener('pointerdown', () => { kbd = false; }, true);
  const live = document.createElement('div');
  live.className = 'sr-only'; live.id = 'a11yLive'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  const say = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); };
  const keyOf = el => {
    if (!el || el === document.body || !root.contains(el)) return null;
    for (const a of ['id', 'data-letter', 'data-strike-letter', 'data-why', 'data-preset', 'data-split', 'href'])
      if (el.getAttribute(a)) return [el.tagName, a, el.getAttribute(a)];
    return null;
  };
  root.addEventListener('focusin', e => { lastKey = keyOf(e.target); });
  const focus = el => { if (!el) return false; if (!el.matches('a[href],button,input,select,textarea,[tabindex]')) el.setAttribute('tabindex', '-1');
    try { el.focus({ preventScroll: true }); } catch (e) { return false; } return document.activeElement === el; };
  let seenBanner = null, seenConf = null, busy = false;
  function enhance(rerender) {
    if (busy) return; busy = true;
    try {
      // choices
      root.querySelectorAll('.choice[data-letter]').forEach(b => {
        const sel = b.classList.contains('selected'), right = b.classList.contains('correct'), wrong = b.classList.contains('incorrect');
        if (b.disabled || right || wrong) b.removeAttribute('aria-pressed'); else b.setAttribute('aria-pressed', String(sel));
        let s = b.querySelector('.a11y-st');
        const txt = right ? ' — correct answer' : wrong ? ' — your answer, incorrect' : '';
        if (txt) { if (!s) { s = document.createElement('span'); s.className = 'sr-only a11y-st'; b.appendChild(s); } if (s.textContent !== txt) s.textContent = txt; }
        else if (s) s.remove();
      });
      // a heading for the question (the stem itself is plain text)
      const stem = root.querySelector('.q-stem');
      if (stem && !root.querySelector('.a11y-qh')) {
        const p = root.querySelector('.quiz-progress');
        const h = document.createElement('h2'); h.className = 'sr-only a11y-qh';
        h.textContent = p ? p.textContent.replace(/\s+/g, ' ').trim() : 'Question';
        stem.parentNode.insertBefore(h, stem);
      }
      // cards that only listen for clicks
      root.querySelectorAll('div.action-card:not([tabindex])').forEach(c => { c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0'); });
      // the report form
      const rn = root.querySelector('#rfNote'); if (rn && !rn.getAttribute('aria-label')) rn.setAttribute('aria-label', 'What should it say? (optional)');
      const rm = root.querySelector('#rfMsg'); if (rm && !rm.getAttribute('role')) rm.setAttribute('role', 'status');
      // announce / move focus
      const banner = root.querySelector('.feedback-banner'), conf = root.querySelector('.confidence-prompt');
      const lost = !document.activeElement || document.activeElement === document.body;
      if (banner && banner !== seenBanner && !seenBannerText(banner)) {
        if (kbd && (lost || root.contains(document.activeElement))) focus(banner); else say(banner.textContent.replace(/\s+/g, ' ').trim());
      } else if (conf && conf !== seenConf) {
        const lab = conf.querySelector('.confidence-label');
        if (kbd) focus(conf.querySelector('button')); else if (lab) say(lab.textContent.replace(/\s+/g, ' ').trim());
      } else if (rerender && lost && lastKey) {
        let el = null;
        try { el = root.querySelector(lastKey[0].toLowerCase() + '[' + lastKey[1] + '="' + CSS.escape(lastKey[2]) + '"]'); } catch (e) {}
        if (!(el && !el.disabled && focus(el)) && kbd) focus(root.querySelector('.a11y-qh, h1, h2'));
      }
      seenBanner = banner; seenConf = conf;
    } finally { busy = false; }
  }
  // the same answered question re-rendered (a flag, a "why did you miss it" tap) is not a new result
  let lastBannerText = '';
  function seenBannerText(b) { const k = (root.querySelector('.quiz-progress') || {}).textContent + '|' + b.textContent; const same = k === lastBannerText; lastBannerText = k; return same; }
  new MutationObserver(recs => { if (!busy) enhance(recs.some(r => r.target === root)); }).observe(root, { childList: true, subtree: true });
  root.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('div.action-card[role="button"]')) { e.preventDefault(); e.target.click(); }
  });
})();

/* ── Boot ─────────────────────────────────────────────────────────────── */
/* The page loads q/manifest.js before this file. Once the first screen and the questions it needs are in,
   the atlas terms load, and the other question parts wait until the browser is idle. The service worker is
   registered after that (theme.js waits for window.QBANK_SW_AFTER), so on a first visit its install does not
   compete with them for a slow connection. */
let SW_AFTER_DONE = () => {};
window.QBANK_SW_AFTER = new Promise(res => { SW_AFTER_DONE = res; });
function boot() {
  try {
    DATA = window.QUIZ_DATA || window.QUIZ_MANIFEST;
    if (!DATA) throw new Error('q/manifest.js did not load — check your connection and reload.');
    if (!window.QUIZ_DATA) {
      const names = Array.isArray(DATA.chunks) ? DATA.chunks : [];
      QPARTS = { names, done: names.map(() => false), loading: [], waits: [], focus: null };
    }
    DATA.exams.forEach(exam => {
      exam.sdls.forEach(sdl => {
        SDL_INDEX.set(sdl.sdlNumber, { sdl, examNumber: exam.examNumber });
      });
    });
    render();
  } catch (err) {
    main.innerHTML = `<p class="empty-state">Could not load question bank: ${escapeHtml(err.message)}</p>`;
    SW_AFTER_DONE();
    return;
  }
  const first = QPARTS ? Promise.all(QPARTS.loading.filter(Boolean)).catch(() => {}) : Promise.resolve();
  first.then(() => {
    ATLAS_TERMS_GO();
    // The on-screen chunk (if any) is already in. Other chunks wait until the atlas terms for this screen
    // have arrived and the browser is idle, so they don't compete with what's visible.
    const arm = () => {
      if (document.readyState === 'complete') prefetchParts();
      else window.addEventListener('load', prefetchParts);
    };
    ATLAS_READY.then(arm, arm);
    whenAllQuestions().then(SW_AFTER_DONE);
    setTimeout(SW_AFTER_DONE, 60000);
  });
}
boot();
