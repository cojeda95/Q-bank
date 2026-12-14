'use strict';
/**
 * live.js — in-person, Kahoot-style live question sessions for the
 * OCOM Question Hub. One person hosts from a laptop/projector;
 * everyone else joins from their own phone with a short room code and taps
 * A–E. The host controls when the answer is revealed and when the group
 * moves to the next question.
 *
 * No accounts, same throwaway-room-code philosophy as sync.js — built on
 * the same Firestore project, called directly via REST (no SDK).
 *
 * Firestore layout (collection `live_sessions`, separate from `syncs` so
 * it can't collide with the progress-sync feature). Rules live in
 * firestore.rules: list/query is denied, and the host token is NOT on the
 * room document.
 *
 *   live_sessions/{code}                          public room state (no token)
 *   live_sessions/{code}/private/host             host token, unreadable
 *   live_sessions/{code}/participants/{pid}       one doc per responder
 *   live_sessions/{code}/participants/{pid}/secret/key   that player's token, unreadable
 *   live_sessions/{code}/answers/{qIndex}_{pid}   one answer per responder per question
 *
 * Host writes and player writes are commits: the secret doc's token is
 * replaced with SHA-256(old) (uppercase hex) in the same commit as the
 * change. Someone who can read the room still cannot mint the next token.
 * Player ids are copied onto the room doc so the host can get each person
 * and each answer by id, without listing the subcollections.
 */

// ---- Same Firebase project as sync.js ----
const FIREBASE_CONFIG = {
  projectId: 'q-bank-cache',
  apiKey: 'AIzaSyAvYYQ5gAjcRN4W52ulCZ5nuA9BsuvNqN4',
};

const BLOCKS = [
  { key: 'psych', label: 'Psychiatry' },
  { key: 'neuro', label: 'Neuro' },
  { key: 'endocrine', label: 'Endocrine' },
  { key: 'eent', label: 'EENT' },
  { key: 'pulm', label: 'Pulmonology' },
  { key: 'ortho', label: 'Orthopedics' },
  { key: 'rheum', label: 'Rheumatology' },
  { key: 'nephro', label: 'Nephrology/Urology', batch3Label: 'Batch 3 — Trial: shorter clinical stems + shorter answer choices', batch4Label: 'Batch 4 — Trial: grid answer choices' },
  { key: 'gastro', label: 'Gastroenterology', batch5Label: '📚 Textbook' },
  { key: 'omm', label: 'OMM III' },
  { key: 'research', label: 'Research' },
];

const POLL_MS = 2000;
const ROOM_TTL_MS = 24 * 60 * 60 * 1000;
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O/1/I

// ============================== Firestore REST ==============================

// Production always uses Cloud Firestore. The emulator is opt-in, and only
// from this machine: open http://localhost:<port>/live.html?emulator=1 while
// `firebase emulators:start --only firestore` is listening on port 8080.
// The flag is remembered for other localhost pages (the question bank) so a
// test click cannot fall through to the live project.
function useFirestoreEmulator() {
  try {
    const host = location.hostname;
    const local = host === 'localhost' || host === '127.0.0.1' || host === '::1';
    if (!local) return false;
    if (new URLSearchParams(location.search).get('emulator') === '1') {
      localStorage.setItem('qbank_firestore_emulator', '1');
      return true;
    }
    return localStorage.getItem('qbank_firestore_emulator') === '1';
  } catch (e) {
    return false;
  }
}
function apiRoot() {
  const origin = useFirestoreEmulator()
    ? `http://${location.hostname === '::1' ? '127.0.0.1' : location.hostname}:8080`
    : 'https://firestore.googleapis.com';
  return `${origin}/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)`;
}
function baseUrl() {
  return `${apiRoot()}/documents`;
}
function withKey(url) {
  return url + (url.includes('?') ? '&' : '?') + `key=${FIREBASE_CONFIG.apiKey}`;
}
function docName(path) {
  return `projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/${path}`;
}

function encodeValue(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(encodeValue) } };
  if (typeof v === 'object') {
    const fields = {};
    Object.keys(v).forEach(k => { fields[k] = encodeValue(v[k]); });
    return { mapValue: { fields } };
  }
  return { stringValue: String(v) };
}
function decodeValue(fv) {
  if (!fv) return null;
  if ('stringValue' in fv) return fv.stringValue;
  if ('integerValue' in fv) return parseInt(fv.integerValue, 10);
  if ('doubleValue' in fv) return fv.doubleValue;
  if ('booleanValue' in fv) return fv.booleanValue;
  if ('arrayValue' in fv) return (fv.arrayValue.values || []).map(decodeValue);
  if ('mapValue' in fv) {
    const out = {};
    const fields = fv.mapValue.fields || {};
    Object.keys(fields).forEach(k => { out[k] = decodeValue(fields[k]); });
    return out;
  }
  if ('nullValue' in fv) return null;
  return null;
}
function toFields(obj) {
  const fields = {};
  Object.keys(obj).forEach(k => { fields[k] = encodeValue(obj[k]); });
  return { fields };
}
function fromDoc(doc) {
  const out = {};
  const fields = (doc && doc.fields) || {};
  Object.keys(fields).forEach(k => { out[k] = decodeValue(fields[k]); });
  return out;
}

async function getDoc(path) {
  const res = await fetch(withKey(`${baseUrl()}/${path}`), { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore read failed (HTTP ${res.status})`);
  const json = await res.json();
  const doc = fromDoc(json);
  // Not a stored field. Join uses it so two people appending themselves don't overwrite each other.
  if (json.updateTime) doc._updateTime = json.updateTime;
  return doc;
}
async function commitWrites(writes) {
  const res = await fetch(withKey(`${apiRoot()}/documents:commit`), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ writes }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const err = new Error(`Firestore write failed (HTTP ${res.status}) ${text.slice(0, 240)}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}
function tokenWrite(path, token) {
  return {
    update: {
      name: docName(path),
      fields: { token: { stringValue: token } },
    },
    updateMask: { fieldPaths: ['token'] },
    currentDocument: { exists: true },
  };
}
// One proof chain per secret doc, so two clicks can't both hash the same token.
const proofQueues = new Map();
function enqueueProof(path, fn) {
  const prev = proofQueues.get(path) || Promise.resolve();
  const run = prev.then(fn, fn);
  proofQueues.set(path, run.then(() => {}, () => {}));
  return run;
}
// Replace the stored token T with SHA-256(T). On success the returned token is
// what the server now holds. A denied commit is retried once as if the server
// were already one step ahead (a response we never saw). If that retry's
// action is rejected but a token-only catch-up lands, the error carries the
// token the server now holds and `resync` so the caller can treat the earlier
// action as already saved.
async function commitAdvance(path, token, extraWrites) {
  const next = await sha256hex(token);
  const send = (advanced, extras) => commitWrites([tokenWrite(path, advanced)].concat(extras));
  try {
    await send(next, extraWrites);
    return next;
  } catch (err) {
    if (err.status !== 403) throw err;
    const next2 = await sha256hex(next);
    try {
      await send(next2, extraWrites);
      return next2;
    } catch (err2) {
      try {
        await send(next2, []);
      } catch (err3) {
        throw err;
      }
      const resync = new Error('The last change was already saved. Continuing.');
      resync.resync = true;
      resync.token = next2;
      throw resync;
    }
  }
}
async function provenCommit(storage, storageKey, path, extraWrites, missingMessage) {
  return enqueueProof(path, async () => {
    const token = storage.getItem(storageKey);
    if (!/^[A-F0-9]{64}$/.test(token || '')) throw new Error(missingMessage);
    try {
      const next = await commitAdvance(path, token, extraWrites);
      storage.setItem(storageKey, next);
      return next;
    } catch (err) {
      if (err.resync && err.token) {
        storage.setItem(storageKey, err.token);
        return err.token;
      }
      throw err;
    }
  });
}
function hostSecretKey(code) { return `live_host_${code}`; }
function playerSecretKey(code) { return `live_secret_${code}`; }
function hostCommit(code, extraWrites) {
  return provenCommit(sessionStorage, hostSecretKey(code), `live_sessions/${code}/private/host`, extraWrites,
    'This browser does not have the host token for that room.');
}
function playerCommit(code, pid, extraWrites) {
  return provenCommit(localStorage, playerSecretKey(code), `live_sessions/${code}/participants/${pid}/secret/key`, extraWrites,
    'This browser does not have your player token for that room. Join again.');
}
// Deletes the room and every doc the host can name (player ids and answer ids).
// List is denied, so cleanup cannot discover documents it does not already know.
// A room older than a day can be deleted without the host token; rules allow that.
// A live room still needs the token chain.
async function deleteSessionTree(code) {
  const session = (state && state.code === code && state.session) || await getDoc(`live_sessions/${code}`);
  const pids = (session && session.participantIds) || [];
  const qCount = (session && session.questionIds && session.questionIds.length) || 0;
  const names = [];
  pids.forEach(pid => {
    names.push(docName(`live_sessions/${code}/participants/${pid}/secret/key`));
    names.push(docName(`live_sessions/${code}/participants/${pid}`));
    for (let i = 0; i < qCount; i++) names.push(docName(`live_sessions/${code}/answers/${i}_${pid}`));
  });
  names.push(docName(`live_sessions/${code}`));
  const token = sessionStorage.getItem(hostSecretKey(code));
  const CHUNK = 400;
  if (/^[A-F0-9]{64}$/.test(token || '')) {
    for (let i = 0; i < names.length; i += CHUNK) {
      await hostCommit(code, names.slice(i, i + CHUNK).map(name => ({ delete: name })));
    }
    await commitWrites([{ delete: docName(`live_sessions/${code}/private/host`) }]).catch(() => {});
    return;
  }
  names.push(docName(`live_sessions/${code}/private/host`));
  for (let i = 0; i < names.length; i += CHUNK) {
    await commitWrites(names.slice(i, i + CHUNK).map(name => ({ delete: name })));
  }
}

// ============================== helpers ==============================

// Uniform index in [0, max). Rejection sampling avoids the modulo bias of
// taking getRandomValues() % max when max doesn't divide 2^32.
function cryptoIndex(max) {
  const buf = new Uint32Array(1);
  const limit = 0x100000000 - (0x100000000 % max);
  let n;
  do {
    crypto.getRandomValues(buf);
    n = buf[0];
  } while (n >= limit);
  return n % max;
}
function generateCode() {
  let code = '';
  for (let i = 0; i < 5; i++) code += CODE_ALPHABET[cryptoIndex(CODE_ALPHABET.length)];
  return code;
}
// Rooms are dated with createdAt. A client treats anything older than a day
// as gone; the host deletes it when that check runs (rules permitting).
function roomExpired(session) {
  const created = session && Number(session.createdAt);
  if (!created) return false;
  return Date.now() - created > ROOM_TTL_MS;
}
// Lowercase hex for document ids (player ids). Uppercase hex for tokens, which
// have to match hashing.sha256(...).toHexString() in firestore.rules.
function randomHex(bytes, upper) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  let out = '';
  for (let i = 0; i < buf.length; i++) out += buf[i].toString(16).padStart(2, '0');
  return upper ? out.toUpperCase() : out;
}
async function sha256hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  let out = '';
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
  return out.toUpperCase();
}
function esc(str) {
  const d = document.createElement('div');
  d.textContent = str == null ? '' : String(str);
  return d.innerHTML;
}

// Grid ("matrix") answer choices — PROTOTYPE, same schema as shared/app.js:
// question.grid.headers + choices as arrays of cell values. Plain questions are untouched.
function isGridQ(q) {
  return !!(q && q.grid && Array.isArray(q.grid.headers) && q.grid.headers.length);
}
function choiceHtml(q, letter) {
  const v = q.choices[letter];
  if (!isGridQ(q)) return esc(Array.isArray(v) ? v.join(' / ') : v);
  const cells = Array.isArray(v) ? v : String(v == null ? '' : v).split(' / ');
  return `<span class="grid-cells">${q.grid.headers.map((h, i) => gridCellHtml(cells[i])).join('')}</span>`;
}
// Arrow-only cells get .grid-arrow (drawn large); 'normal'/short text keep the regular size.
function gridCellHtml(c) {
  const t = String(c == null ? '' : c).trim();
  return /^[↑↓↔]{1,2}$/.test(t)
    ? `<span class="grid-cell is-arrow"><span class="grid-arrow">${t}</span></span>`
    : `<span class="grid-cell">${esc(t)}</span>`;
}
// tail: extra px reserved on the right (host tally bar + count) so columns line up.
function gridHeadHtml(q, tail) {
  if (!isGridQ(q)) return '';
  return `<div class="grid-head-row" aria-hidden="true"><span class="letter"></span><span class="choice-text"><span class="grid-cells">${q.grid.headers.map(h => `<span class="grid-cell">${esc(h)}</span>`).join('')}</span></span>${tail ? `<span style="flex:0 0 ${tail}px"></span>` : ''}</div>`;
}
function choiceListOpen(q) {
  return isGridQ(q) ? `<div class="choice-list grid-choices" style="--grid-cols:${q.grid.headers.length}">` : '<div class="choice-list">';
}

let loadedBlockKey = null;
let loadGen = 0;
const chunkLoads = new Map(); // chunk file name -> Promise, for the block loaded above

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => { script.remove(); resolve(); };
    script.onerror = () => { script.remove(); reject(new Error('Could not load ' + src)); };
    document.head.appendChild(script);
  });
}
// The SDL picker only needs ids and batches, which q/manifest.js carries. Full stems load
// with the one chunk that holds the question on screen (ensureQuestion), not the whole data.js.
function loadBlockData(blockKey) {
  if (loadedBlockKey === blockKey && window.QUIZ_DATA) return Promise.resolve(window.QUIZ_DATA);
  const gen = ++loadGen;
  window.QUIZ_DATA = undefined;
  window.QUIZ_MANIFEST = undefined;
  window.QUIZ_CHUNKS = undefined;
  loadedBlockKey = null;
  chunkLoads.clear();
  return loadScript(`${blockKey}/q/manifest.js`).then(() => {
    if (gen !== loadGen) return new Promise(() => {});
    const man = window.QUIZ_MANIFEST;
    if (!man || !man.exams) throw new Error('manifest.js loaded but QUIZ_MANIFEST was not set');
    window.QUIZ_DATA = man;
    loadedBlockKey = blockKey;
    return window.QUIZ_DATA;
  });
}
function chunkNameForId(id) {
  const data = window.QUIZ_DATA;
  if (!data) return null;
  for (const exam of data.exams || []) {
    for (const sdl of exam.sdls || []) {
      if (sdl.chunk == null) continue;
      if ((sdl.questions || []).some(q => q.id === id)) return (data.chunks || [])[sdl.chunk] || null;
    }
  }
  return null;
}
function mergeChunk(part) {
  Object.keys(part).forEach(n => {
    const sdlNum = Number(n);
    for (const exam of window.QUIZ_DATA.exams || []) {
      const sdl = (exam.sdls || []).find(s => s.sdlNumber === sdlNum);
      if (!sdl) continue;
      part[n].forEach(full => {
        const stub = (sdl.questions || []).find(x => x.id === full.id);
        if (stub) Object.assign(stub, full);
      });
    }
  });
}
function questionReady(q) {
  return !!(q && q.stem && q.choices);
}
function ensureQuestion(id) {
  const q = questionById(window.QUIZ_DATA, id);
  if (questionReady(q)) return Promise.resolve(q);
  const name = chunkNameForId(id);
  if (!name) return Promise.resolve(q);
  if (!chunkLoads.has(name)) {
    chunkLoads.set(name, loadScript(`${loadedBlockKey}/q/${name}`).then(() => {
      const part = window.QUIZ_CHUNKS && window.QUIZ_CHUNKS[name];
      if (!part) throw new Error(name + ' did not load');
      delete window.QUIZ_CHUNKS[name];
      mergeChunk(part);
    }).catch(err => { chunkLoads.delete(name); throw err; }));
  }
  return chunkLoads.get(name).then(() => questionById(window.QUIZ_DATA, id));
}
// The question on screen: leave the placeholder up while its chunk loads, then draw again.
function showQuestionWhenReady(qid) {
  if (root().dataset.loadingQ === qid) return;
  root().dataset.loadingQ = qid;
  root().innerHTML = `<div class="live-card"><p class="loading">Loading question…</p></div>`;
  const screen = state.screen, code = state.code;
  ensureQuestion(qid).then(full => {
    if (root().dataset.loadingQ !== qid) return;
    if (!(state.screen === screen && state.code === code && state.session && state.session.questionIds[state.session.currentIndex] === qid)) return;
    if (!questionReady(full)) {
      root().innerHTML = `<div class="live-card"><p class="live-error">That question did not load.</p></div>`;
      return;
    }
    render();
  }).catch(err => {
    if (root().dataset.loadingQ === qid) root().innerHTML = `<div class="live-card"><p class="live-error">${esc(err.message)}</p></div>`;
  });
}
function flattenSdls(quizData) {
  const sdls = [];
  (quizData.exams || []).forEach(exam => {
    (exam.sdls || []).forEach(sdl => {
      if (!(sdl.questions || []).length) return; // skeleton SDL — titled, no questions yet
      sdls.push({ examNumber: exam.examNumber, sdlNumber: sdl.sdlNumber, title: sdl.title, questions: sdl.questions || [] });
    });
  });
  return sdls;
}
function questionById(quizData, id) {
  for (const exam of quizData.exams || []) {
    for (const sdl of exam.sdls || []) {
      for (const q of sdl.questions || []) {
        if (q.id === id) return q;
      }
    }
  }
  return null;
}
function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Every question id in a block across both regular batches — excludes opt-in
// batches (3: Bloom Batch / short-stem trial; 4: grid trial; 5: textbook), same opt-in-only exclusion the regular per-block app uses
// for its own Exam/Final Exam Simulation question pools. Pass examNumber to
// scope to just that exam; omit (or pass null) for the whole block.
function allBlockQuestionIds(quizData, examNumber) {
  const ids = [];
  (quizData.exams || []).forEach(exam => {
    if (examNumber != null && exam.examNumber !== examNumber) return;
    (exam.sdls || []).forEach(sdl => {
      (sdl.questions || []).forEach(q => { if (!(q.batch >= 3)) ids.push(q.id); });
    });
  });
  return ids;
}
// Every question id from every exam strictly BEFORE examNumber — the "prior
// weeks" pool used to blend a per-exam mock exam the same cumulative way the
// per-block app's Full Exam Simulation does.
function blockQuestionIdsBefore(quizData, examNumber) {
  const ids = [];
  (quizData.exams || []).forEach(exam => {
    if (exam.examNumber >= examNumber) return;
    (exam.sdls || []).forEach(sdl => {
      (sdl.questions || []).forEach(q => { if (!(q.batch >= 3)) ids.push(q.id); });
    });
  });
  return ids;
}
function joinUrl(code) {
  const here = location.origin + location.pathname;
  const q = new URLSearchParams();
  q.set('join', code);
  // Keep a localhost emulator session pointed at the emulator. Production
  // hostnames ignore the flag, and this query is omitted there.
  if (useFirestoreEmulator()) q.set('emulator', '1');
  return `${here}?${q.toString()}`;
}

// ============================== app state ==============================

const root = () => document.getElementById('liveRoot');
let state = { screen: 'landing' };
let pollTimer = null;
// Host writes bump hostWriteGen immediately and hostWriteSettledGen when the
// PATCH returns. A poll that started before that — or while it is still in
// flight — is ignored, so a slow read can't paint revealed:false over Reveal.
let hostWriteGen = 0;
let hostWriteSettledGen = 0;
function hostPollStale(genAtStart) {
  return genAtStart !== hostWriteGen || genAtStart > hostWriteSettledGen;
}

function setState(patch) {
  state = Object.assign({}, state, patch);
  // Lobby QR, the focused control, and the Reveal button stay put when a
  // poll only refreshes the roster or the tallies. Structural changes
  // (screen, question, reveal) still go through render().
  if ((state.screen === 'hostRoom' || state.screen === 'joinRoom') && patchLiveRoom()) return;
  render();
}
function stopPolling() {
  if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  clearAutoAdvanceTimer();
}
function startPolling(fn) {
  stopPolling();
  fn();
  pollTimer = setInterval(fn, POLL_MS);
}

// ============================== landing ==============================

function renderLanding() {
  root().innerHTML = `
    <div class="live-card">
      <h1>Live Session</h1>
      ${state.notice ? `<p class="live-status">${esc(state.notice)}</p>` : ''}
      <p class="subtitle">An in-person, Kahoot-style round: one host controls the pace, everyone else answers A–E on their own phone.</p>
      <div class="live-actions">
        <button class="live-btn" id="hostBtn">🖥️ Host a Session</button>
        <button class="live-btn secondary" id="joinBtn">📱 Join a Session</button>
      </div>
      <details class="faq">
        <summary>❓ How this works / FAQ</summary>
        <div class="faq-body">
          <p><b>Hosting</b> — pick a block, then either pick specific SDL(s)/batch(es) to pull questions from, or use 🎯 Mock Exam to auto-build a random N-question set from the whole block in one click. You'll land in a lobby with a 5-letter room code and a QR code — share either one. Once people have joined, hit "Start Session."</p>
          <p><b>Joining</b> — go to the Live Session page, tap "Join a Session," and enter the room code plus your name. No account needed.</p>
          <p><b>Pacing</b> — by default you control it manually: Reveal Answer, then Next Question. Turning on Auto-Advance at setup reveals and moves on for you after a set number of seconds, so you don't have to babysit the host screen.</p>
          <p><b>During the round</b> — 🔓/🔒 Lock Room stops new people from joining mid-session (existing joiners are unaffected). ← Previous Question lets you back up if you moved on too fast. ⏹ End Early stops the round at any point and jumps straight to the leaderboard.</p>
          <p><b>🧹 Clean Up Room</b> — once the session ends, leaving the leaderboard deletes the room, its participants, and every submitted answer. Please do that when you're done. If a delete doesn't go through, the room expires after about 24 hours and the host's page removes it the next time it is opened.</p>
          <p><b>Is anyone's personal data stored?</b> — Just whatever first name a participant types in to join, and their answers/score for that one room — all of it gets deleted the moment you clean up the room. Nothing here is tied to accounts or saved long-term.</p>
        </div>
      </details>
    </div>
  `;
  document.getElementById('hostBtn').addEventListener('click', () => setState({ screen: 'hostSetup', notice: '' }));
  document.getElementById('joinBtn').addEventListener('click', () => setState({ screen: 'joinEntry', code: '', notice: '' }));
}

// ============================== host: setup ==============================

function renderHostSetup() {
  const blockKey = state.blockKey || '';
  root().innerHTML = `
    <div class="live-card">
      <button class="link-btn" id="backBtn">&larr; Back</button>
      <h1>Host a Session</h1>
      <p class="subtitle">Pick a block, then pick which SDL(s) to pull questions from.</p>
      ${state.pollError ? `<p class="live-error">${esc(state.pollError)}</p>` : ''}
      <label class="live-label">Block</label>
      <select id="blockSelect" class="live-select">
        <option value="">Choose a block…</option>
        ${BLOCKS.map(b => `<option value="${b.key}" ${b.key === blockKey ? 'selected' : ''}>${b.label}</option>`).join('')}
      </select>
      <div id="sdlPicker"></div>
    </div>
  `;
  document.getElementById('backBtn').addEventListener('click', () => setState({ screen: 'landing' }));
  document.getElementById('blockSelect').addEventListener('change', async (e) => {
    const key = e.target.value;
    if (!key) { setState({ blockKey: '', sdls: null, selectedBatches: [] }); return; }
    document.getElementById('sdlPicker').innerHTML = `<p class="loading">Loading question bank…</p>`;
    try {
      const data = await loadBlockData(key);
      setState({ blockKey: key, quizData: data, sdls: flattenSdls(data), selectedBatches: [] });
    } catch (err) {
      document.getElementById('sdlPicker').innerHTML = `<p class="live-error">${esc(err.message)}</p>`;
    }
  });
  if (state.sdls) renderSdlPicker();
}

function batchLabel(b) {
  if (b === 1) return 'Batch 1 — Quick Recall';
  if (b === 2) return 'Batch 2 — Deep Vignettes';
  if (b === 3) { const blk = BLOCKS.find(x => x.key === loadedBlockKey); return (blk && blk.batch3Label) || 'Batch 3 — Bloom Batch'; }
  if (b === 4) { const blk = BLOCKS.find(x => x.key === loadedBlockKey); return (blk && blk.batch4Label) || 'Batch 4 — Trial'; }
  if (b === 5) { const blk = BLOCKS.find(x => x.key === loadedBlockKey); return (blk && blk.batch5Label) || '📚 Textbook'; }
  return `Batch ${b}`;
}

function renderSdlPicker() {
  const container = document.getElementById('sdlPicker');
  if (!container) return;
  if (!state.sdls.length) {
    container.innerHTML = `<p class="live-status">This block has no questions yet — they'll show up here as SDLs are added.</p>`;
    return;
  }
  const selected = state.selectedBatches || [];
  const examNumbers = Array.from(new Set(state.sdls.map(s => s.examNumber))).sort((a, b) => a - b);
  const examCounts = {};
  const priorCounts = {};
  examNumbers.forEach(en => {
    examCounts[en] = allBlockQuestionIds(state.quizData, en).length;
    priorCounts[en] = blockQuestionIdsBefore(state.quizData, en).length;
  });
  const blockTotal = allBlockQuestionIds(state.quizData).length;
  const mockDefault = Math.min(100, blockTotal);
  container.innerHTML = `
    <div style="border: 2px solid var(--navy); border-radius: 10px; padding: 14px 16px; margin: 14px 0;">
      <div style="font-weight:700; color:var(--navy); margin-bottom:4px;">🎯 Mock Exam</div>
      <p class="live-status" style="margin-top:0;">Skip the manual picker below — randomly build a mock exam pulling from every SDL and both batches, scoped to one exam or the whole block. Same idea as the app's Full/Final Exam Simulation, just as a live round.</p>
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <label for="mockExamScope" style="font-size:0.85rem; color:var(--grey-text); font-weight:700;">Scope</label>
        <select id="mockExamScope" class="live-select" style="width:auto;">
          <option value="">All Exams (${blockTotal} questions)</option>
          ${examNumbers.map(en => `<option value="${en}">Exam ${en} only (${examCounts[en]} questions)</option>`).join('')}
        </select>
        <label for="mockExamCount" style="font-size:0.85rem; color:var(--grey-text); font-weight:700;">Questions</label>
        <input type="number" id="mockExamCount" class="live-select" style="width:90px;" min="10" max="${blockTotal}" step="5" value="${mockDefault}" ${blockTotal < 10 ? 'disabled' : ''}>
        <button class="live-btn" id="mockExamBtn" ${blockTotal < 10 ? 'disabled' : ''}>Create Mock Exam Session</button>
      </div>
      <div id="mockPctRow" style="margin-top:10px; display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <label for="mockPctSlider" style="font-size:0.85rem; color:var(--grey-text); font-weight:700;">Content Source</label>
          <span id="mockPctReadout" class="live-status" style="margin:0;"></span>
        </div>
        <input type="range" id="mockPctSlider" min="0" max="100" step="5" value="70" style="width:100%;">
      </div>
    </div>
    <label class="live-label" style="margin-top:16px;">SDLs &amp; batches to include (manual)</label>
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
      ${examNumbers.map(en => `<button class="live-btn secondary" data-quick-exam="${en}" style="padding:6px 12px; font-size:0.82rem;">Select Entire Exam ${en}</button>`).join('')}
      <button class="live-btn secondary" id="clearAllBtn" style="padding:6px 12px; font-size:0.82rem;" ${selected.length ? '' : 'disabled'}>Clear All</button>
    </div>
    <p class="live-status" style="margin-top:0;">Heads up: a full exam's worth of questions runs long as a live, host-paced round (Auto-Advance below can help) — great for a big review session, just budget the time.</p>
    <div class="sdl-list">
      ${state.sdls.map((s, i) => {
        const batches = Array.from(new Set(s.questions.map(q => q.batch))).sort((a, b) => a - b);
        return `
          <div class="sdl-group">
            <div class="sdl-group-title">Exam ${s.examNumber} &middot; SDL ${s.sdlNumber} — ${esc(s.title)}</div>
            ${batches.map(b => {
              const key = `${i}-${b}`;
              const qCount = s.questions.filter(q => q.batch === b).length;
              const checked = selected.includes(key);
              return `
                <label class="sdl-row sdl-row-batch">
                  <input type="checkbox" data-key="${key}" ${checked ? 'checked' : ''}>
                  <span>${batchLabel(b)} <span class="q-count">(${qCount} questions)</span></span>
                </label>
              `;
            }).join('')}
          </div>
        `;
      }).join('')}
    </div>
    <div class="live-status" id="pickerStatus">
      ${selected.length ? `${totalQuestions()} question(s) selected` : 'Select at least one batch'}
    </div>
    <label class="live-label" style="margin-top:16px;">Pacing</label>
    <label class="sdl-row" style="cursor:pointer;">
      <input type="checkbox" id="autoAdvanceToggle" ${state.autoAdvanceOn ? 'checked' : ''}>
      <span>⏱ Auto-advance each question — reveal &amp; move on for me, no manual "Next" needed</span>
    </label>
    <div id="autoAdvanceRow" style="margin-top:8px; ${state.autoAdvanceOn ? '' : 'opacity:0.45;'}">
      <div class="setup-label-row" style="display:flex; justify-content:space-between; align-items:center;">
        <label for="autoAdvanceSecs" style="font-size:0.85rem; color:var(--grey-text); font-weight:700;">Seconds to answer before reveal</label>
      </div>
      <input type="number" id="autoAdvanceSecs" class="live-select" style="width:100px;" min="5" max="300" step="5" value="${state.autoAdvanceSecs || 20}" ${state.autoAdvanceOn ? '' : 'disabled'}>
    </div>
    <div class="live-actions" style="margin-top:14px;">
      <button class="live-btn" id="createBtn" ${selected.length ? '' : 'disabled'}>Create Session</button>
    </div>
  `;
  container.querySelectorAll('input[type=checkbox][data-key]').forEach(cb => {
    cb.addEventListener('change', () => {
      const key = cb.dataset.key;
      let sel = (state.selectedBatches || []).slice();
      if (cb.checked) sel.push(key); else sel = sel.filter(x => x !== key);
      setState({ selectedBatches: sel });
    });
  });
  container.querySelectorAll('[data-quick-exam]').forEach(btn => {
    btn.addEventListener('click', () => {
      const en = Number(btn.dataset.quickExam);
      const sel = (state.selectedBatches || []).slice();
      state.sdls.forEach((s, i) => {
        if (s.examNumber !== en) return;
        // Regular batches only: trial batches (>= 3) stay out of whole-exam pools.
        Array.from(new Set(s.questions.map(q => q.batch))).filter(b => b < 3).forEach(b => {
          const key = `${i}-${b}`;
          if (!sel.includes(key)) sel.push(key);
        });
      });
      setState({ selectedBatches: sel });
    });
  });
  const clearAllBtn = document.getElementById('clearAllBtn');
  if (clearAllBtn) clearAllBtn.addEventListener('click', () => setState({ selectedBatches: [] }));
  const mockExamBtn = document.getElementById('mockExamBtn');
  const mockExamCount = document.getElementById('mockExamCount');
  const mockExamScope = document.getElementById('mockExamScope');
  const mockPctRow = document.getElementById('mockPctRow');
  const mockPctSlider = document.getElementById('mockPctSlider');
  const mockPctReadout = document.getElementById('mockPctReadout');

  function scopeTotalFor(en) {
    return en == null ? blockTotal : examCounts[en] + priorCounts[en];
  }
  function updateMockPctRow() {
    const en = mockExamScope.value ? Number(mockExamScope.value) : null;
    if (en == null) { mockPctRow.style.display = 'none'; return; }
    mockPctRow.style.display = 'block';
    const hasPrior = priorCounts[en] > 0;
    mockPctSlider.disabled = !hasPrior;
    if (!hasPrior) {
      mockPctReadout.textContent = `100% Exam ${en} (no earlier exam to blend in)`;
    } else {
      mockPctReadout.textContent = `${mockPctSlider.value}% Exam ${en} · ${100 - mockPctSlider.value}% prior exams`;
    }
  }
  if (mockExamScope) mockExamScope.addEventListener('change', () => {
    const en = mockExamScope.value ? Number(mockExamScope.value) : null;
    const scopeTotal = scopeTotalFor(en);
    mockExamCount.max = scopeTotal;
    mockExamCount.value = Math.min(Number(mockExamCount.value) || mockDefault, scopeTotal);
    updateMockPctRow();
  });
  if (mockPctSlider) mockPctSlider.addEventListener('input', updateMockPctRow);
  updateMockPctRow();
  if (mockExamBtn) mockExamBtn.addEventListener('click', () => {
    const en = mockExamScope && mockExamScope.value ? Number(mockExamScope.value) : null;
    const count = Math.max(10, Number(mockExamCount.value) || mockDefault);
    const pctCurrent = en != null ? Number(mockPctSlider.value) : undefined;
    createMockExamSession(count, en, pctCurrent);
  });
  const autoAdvanceToggle = document.getElementById('autoAdvanceToggle');
  const autoAdvanceRow = document.getElementById('autoAdvanceRow');
  const autoAdvanceSecs = document.getElementById('autoAdvanceSecs');
  autoAdvanceToggle.addEventListener('change', () => {
    state.autoAdvanceOn = autoAdvanceToggle.checked;
    autoAdvanceRow.style.opacity = state.autoAdvanceOn ? '1' : '0.45';
    autoAdvanceSecs.disabled = !state.autoAdvanceOn;
  });
  autoAdvanceSecs.addEventListener('input', () => { state.autoAdvanceSecs = Number(autoAdvanceSecs.value) || 20; });
  const createBtn = document.getElementById('createBtn');
  if (createBtn) createBtn.addEventListener('click', createSession);
}

function totalQuestions() {
  return (state.selectedBatches || []).reduce((sum, key) => {
    const [i, b] = key.split('-').map(Number);
    return sum + state.sdls[i].questions.filter(q => q.batch === b).length;
  }, 0);
}

async function createSession() {
  const questionIds = [];
  (state.selectedBatches || []).forEach(key => {
    const [i, b] = key.split('-').map(Number);
    state.sdls[i].questions.filter(q => q.batch === b).forEach(q => questionIds.push(q.id));
  });
  await createSessionWithQuestionIds(questionIds);
}

// Randomly composed mock exam — pulls from every SDL and both regular
// batches, scoped to one exam or the whole block per examNumber (null =
// whole block). When a specific exam is picked, it's blended the same
// cumulative way the per-block app's Full Exam Simulation is: pctCurrent%
// from that exam, the rest pooled from every exam before it — not just
// "that exam's own questions in isolation." Whole-block scope ignores
// pctCurrent entirely since there's no single "current" exam to weight.
async function createMockExamSession(count, examNumber, pctCurrent) {
  let questionIds;

  if (examNumber == null) {
    const pool = allBlockQuestionIds(state.quizData);
    questionIds = shuffleArr(pool).slice(0, Math.min(count, pool.length));
  } else {
    const currentPool = allBlockQuestionIds(state.quizData, examNumber);
    const priorPool = blockQuestionIdsBefore(state.quizData, examNumber);
    const hasPrior = priorPool.length > 0;

    let currentTarget, priorTarget;
    if (!hasPrior) {
      currentTarget = count;
      priorTarget = 0;
    } else {
      currentTarget = Math.round(count * (pctCurrent == null ? 70 : pctCurrent) / 100);
      priorTarget = count - currentTarget;
    }

    let currentTake = Math.min(currentTarget, currentPool.length);
    let priorTake = Math.min(priorTarget, priorPool.length);

    // If one pool came up short, backfill from the other pool's remaining capacity —
    // same shortfall redistribution as the per-block app's buildCustomExamQuestions.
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

    questionIds = shuffleArr(shuffleArr(currentPool).slice(0, currentTake).concat(shuffleArr(priorPool).slice(0, priorTake)));
  }

  await createSessionWithQuestionIds(questionIds);
}

async function createSessionWithQuestionIds(questionIds) {
  if (!questionIds.length) return;
  if (questionIds.length > 3000) {
    setState({ screen: 'hostSetup', pollError: 'Too many questions for one room (3000 max).' });
    return;
  }

  const autoAdvanceSeconds = state.autoAdvanceOn ? (state.autoAdvanceSecs || 20) : 0;

  setState({ screen: 'creating', pollError: '' });
  const hostToken = randomHex(32, true);
  let code = generateCode();
  let created = false;
  let lastErr = null;
  for (let tries = 0; tries < 5 && !created; tries++) {
    if (tries) code = generateCode();
    try {
      const existing = await getDoc(`live_sessions/${code}`);
      if (existing) {
        // A day-old room can give its code back. If the delete is refused, pick another.
        if (roomExpired(existing)) {
          await deleteSessionTree(code).catch(() => {});
          if (await getDoc(`live_sessions/${code}`)) continue;
        } else continue;
      }
      await commitWrites([
        {
          update: {
            name: docName(`live_sessions/${code}`),
            fields: toFields({
              block: state.blockKey,
              status: 'lobby',
              currentIndex: 0,
              revealed: false,
              locked: false,
              questionIds,
              autoAdvanceSeconds,
              createdAt: Date.now(),
              participantIds: [],
              joinPid: '',
            }).fields,
          },
          currentDocument: { exists: false },
        },
        {
          update: {
            name: docName(`live_sessions/${code}/private/host`),
            fields: { token: { stringValue: hostToken } },
          },
          currentDocument: { exists: false },
        },
      ]);
      created = true;
    } catch (err) {
      lastErr = err;
    }
  }
  if (!created) {
    setState({ screen: 'hostSetup', pollError: (lastErr && lastErr.message) || 'Could not create a room.' });
    return;
  }
  sessionStorage.setItem(hostSecretKey(code), hostToken);
  setState({ screen: 'hostRoom', code, hostToken, session: null, participants: [], answers: [], pollError: '' });
  startHostPolling();
}

// ============================== host: room ==============================

async function docsByIds(paths) {
  const rows = await Promise.all(paths.map(async p => {
    const doc = await getDoc(p);
    if (!doc) return null;
    doc._id = p.split('/').pop();
    return doc;
  }));
  return rows.filter(Boolean);
}
function startHostPolling() {
  startPolling(async () => {
    const code = state.code;
    const genAtStart = hostWriteGen;
    try {
      const session = await getDoc(`live_sessions/${code}`);
      if (state.code !== code || hostPollStale(genAtStart)) return;
      if (!session) return;
      if (roomExpired(session)) { expireRoom(code); return; }
      const ids = session.participantIds || [];
      const participants = await docsByIds(ids.map(pid => `live_sessions/${code}/participants/${pid}`));
      if (state.code !== code || hostPollStale(genAtStart)) return;
      let answers = [];
      if (session.status === 'active') {
        // One get per joined player for this question. The answer id is
        // `{index}_{pid}`, so this does not list or query the collection.
        answers = await docsByIds(ids.map(pid => `live_sessions/${code}/answers/${session.currentIndex}_${pid}`));
        if (state.code !== code || hostPollStale(genAtStart)) return;
      }
      setState({ session, participants, answers, pollError: '' });
    } catch (err) {
      if (state.code === code) setState({ pollError: err.message });
    }
  });
}

function expireRoom(code) {
  stopPolling();
  deleteSessionTree(code).catch(() => {});
  setState({
    screen: 'landing', code: null, session: null, participants: [], answers: [],
    notice: 'That room expired after 24 hours and was closed.',
  });
}

function renderHostRoom() {
  const s = state.session;
  if (!s) { root().innerHTML = `<div class="live-card"><p class="loading">Loading session…</p></div>`; return; }
  const errHtml = state.pollError ? `<p class="live-error">${esc(state.pollError)}</p>` : '';

  const participants = state.participants || [];
  const url = joinUrl(state.code);

  if (s.status === 'lobby') {
    clearAutoAdvanceTimer();
    root().innerHTML = `
      <div class="live-card" data-view="host-lobby" data-code="${esc(state.code)}">
        ${errHtml}
        <h1>Room Code</h1>
        <div class="room-code">${state.code}</div>
        <div id="qrCode" class="qr-wrap"></div>
        <p class="subtitle">Have everyone go to <span class="join-url">${esc(url)}</span> and enter this code, or just scan the QR code above.</p>
        <div class="live-actions">
          <button class="live-btn secondary" id="copyBtn">Copy join link</button>
          <button class="live-btn secondary" id="lockBtn">${s.locked ? '🔒 Room Locked' : '🔓 Lock Room'}</button>
        </div>
        <p class="live-status" id="lockNote" ${s.locked ? '' : 'hidden'}>New people can't join while locked. Unlock to let more people in.</p>
        <h2 style="margin-top:24px;" id="joinedHeading">Joined (${participants.length})</h2>
        <div class="participant-chips" id="participantChips">${participantChipsHtml(participants)}</div>
        <div class="live-actions" style="margin-top:20px;">
          <button class="live-btn" id="startBtn" ${participants.length ? '' : 'disabled'}>Start Session</button>
          <button class="live-btn secondary" id="cancelBtn">Cancel</button>
        </div>
      </div>
    `;
    const chips = document.getElementById('participantChips');
    if (chips) chips.dataset.key = rosterKey(participants);
    document.getElementById('copyBtn').addEventListener('click', () => {
      navigator.clipboard.writeText(url).then(() => {
        document.getElementById('copyBtn').textContent = 'Copied!';
        setTimeout(() => { const b = document.getElementById('copyBtn'); if (b) b.textContent = 'Copy join link'; }, 1500);
      }).catch(() => {});
    });
    document.getElementById('lockBtn').addEventListener('click', () => {
      const cur = state.session;
      if (cur) hostPatch({ locked: !cur.locked });
    });
    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.addEventListener('click', () => hostPatch({ status: 'active', currentIndex: 0, revealed: false }));
    document.getElementById('cancelBtn').addEventListener('click', endSessionAndExit);
    // Best-effort — if the QR library didn't load (offline, CDN blocked), the
    // room code and copy-link button above still work fine on their own.
    const qrEl = document.getElementById('qrCode');
    if (qrEl && window.QRCode) {
      try {
        new QRCode(qrEl, { text: url, width: 160, height: 160, colorDark: '#1f4e79', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
      } catch (e) { /* ignore — degrade to code + link only */ }
    }
    return;
  }

  if (s.status === 'active') {
    const qid = s.questionIds[s.currentIndex];
    const qLoaded = questionById(state.quizData, qid);
    if (!questionReady(qLoaded)) { showQuestionWhenReady(qid); return; }
    const q = qLoaded;
    const answers = state.answers || [];
    const tally = {};
    answers.forEach(a => { tally[a.choice] = (tally[a.choice] || 0) + 1; });
    const maxTally = Math.max(1, ...Object.values(tally));
    const isLast = s.currentIndex >= s.questionIds.length - 1;

    root().innerHTML = `
      <div class="live-card" data-view="host-active" data-code="${esc(state.code)}" data-q="${s.currentIndex}" data-revealed="${s.revealed ? '1' : '0'}">
        ${errHtml}
        <div class="host-meta">
          <span id="hostMetaText">${hostActiveMetaHtml(s, participants, answers)}</span>
          <button class="link-btn-inline" id="lockBtn">${s.locked ? '🔒 Locked' : '🔓 Lock room'}</button>
          <button class="link-btn-inline" id="endEarlyBtn">⏹ End Early</button>
        </div>
        <h2 class="q-stem">${esc(q ? q.stem : '(question not found)')}</h2>
        ${q ? choiceListOpen(q) : '<div class="choice-list">'}
          ${q ? gridHeadHtml(q, s.revealed ? 112 : 0) : ''}
          ${q ? Object.keys(q.choices).sort().map(letter => {
            const count = tally[letter] || 0;
            const pct = Math.round((count / maxTally) * 100);
            const isCorrect = s.revealed && letter === q.correct;
            return `
              <div class="choice host-choice ${isCorrect ? 'correct' : ''}">
                <span class="letter">${letter}.</span>
                <span class="choice-text">${choiceHtml(q, letter)}</span>
                ${s.revealed ? `
                  <span class="tally-bar-wrap"><span class="tally-bar" data-letter="${letter}" style="width:${count ? pct : 0}%"></span></span>
                  <span class="tally-count" data-letter="${letter}">${count}</span>
                ` : ''}
              </div>
            `;
          }).join('') : ''}
        </div>
        ${s.revealed && q ? `
          <div class="info-block explanation" style="margin-top:14px;"><b>Explanation</b>${esc(q.explanation || '')}</div>
          ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${esc(q.boardPrep)}</div>` : ''}
          ${q.crossRef ? `<div class="info-block xref">${esc(q.crossRef)}</div>` : ''}
        ` : ''}
        <div class="live-actions" style="margin-top:20px;">
          <button class="live-btn secondary" id="prevBtn" ${s.currentIndex <= 0 ? 'disabled' : ''}>&larr; Previous Question</button>
          ${!s.revealed ? `<button class="live-btn" id="revealBtn">Reveal Answer</button>` : ''}
          <button class="live-btn ${s.revealed ? '' : 'secondary'}" id="nextBtn">${isLast ? 'End Session' : 'Next Question'}</button>
        </div>
      </div>
    `;
    document.getElementById('lockBtn').addEventListener('click', () => {
      const cur = state.session;
      if (cur) hostPatch({ locked: !cur.locked });
    });
    document.getElementById('endEarlyBtn').addEventListener('click', () => {
      const cur = state.session;
      if (!cur) return;
      if (confirm(`End the session now at question ${cur.currentIndex + 1} of ${cur.questionIds.length}? Everyone will see the final leaderboard.`)) {
        clearAutoAdvanceTimer();
        hostPatch({ status: 'ended' });
      }
    });
    const revealBtn = document.getElementById('revealBtn');
    if (revealBtn) revealBtn.addEventListener('click', () => { clearAutoAdvanceTimer(); hostPatch({ revealed: true }); });
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      const cur = state.session;
      if (cur && cur.currentIndex > 0) { clearAutoAdvanceTimer(); hostPatch({ currentIndex: cur.currentIndex - 1, revealed: false }); }
    });
    document.getElementById('nextBtn').addEventListener('click', () => {
      const cur = state.session;
      if (!cur) return;
      clearAutoAdvanceTimer();
      const last = cur.currentIndex >= cur.questionIds.length - 1;
      if (last) hostPatch({ status: 'ended' });
      else hostPatch({ currentIndex: cur.currentIndex + 1, revealed: false });
    });
    scheduleAutoAdvance(s);
    return;
  }

  if (s.status === 'ended') {
    clearAutoAdvanceTimer();
    stopPolling();
    const sorted = participants.slice().sort((a, b) => (b.score || 0) - (a.score || 0));
    root().innerHTML = `
      <div class="live-card" data-view="host-ended" data-code="${esc(state.code)}">
        ${errHtml}
        <h1>Session Ended</h1>
        <h2>Leaderboard</h2>
        <ol class="leaderboard">
          ${sorted.map(p => `<li><span>${esc(p.name)}</span><span class="lb-score">${p.score || 0}</span></li>`).join('') || '<li>No participants.</li>'}
        </ol>
        <p class="live-status" id="cleanupStatus">Leaving closes this room. If a delete doesn't go through, it expires after about 24 hours.</p>
        <div class="live-actions" style="margin-top:8px;">
          <button class="live-btn secondary" id="doneBtn">Back</button>
          <button class="live-btn" id="cleanupBtn">🧹 Clean Up Room</button>
        </div>
      </div>
    `;
    document.getElementById('doneBtn').addEventListener('click', async () => {
      const btn = document.getElementById('doneBtn');
      if (btn) btn.disabled = true;
      await deleteSessionTree(state.code).catch(() => {});
      setState({ screen: 'landing', code: null, session: null });
    });
    document.getElementById('cleanupBtn').addEventListener('click', async () => {
      const btn = document.getElementById('cleanupBtn');
      btn.disabled = true;
      btn.textContent = 'Cleaning up…';
      await deleteSessionTree(state.code).catch(() => {});
      setState({ screen: 'landing', code: null, session: null });
    });
  }
}

async function hostPatch(patch) {
  const gen = ++hostWriteGen;
  const code = state.code;
  const merged = Object.assign({}, state.session, patch);
  delete merged.hostToken;
  // Paint the click before the round trip. A poll already in flight is
  // stale (hostPollStale) and will not put the previous document back.
  setState({ session: merged, pollError: '' });
  try {
    await hostCommit(code, [{
      update: {
        name: docName(`live_sessions/${code}`),
        fields: {
          status: encodeValue(merged.status),
          currentIndex: encodeValue(merged.currentIndex),
          revealed: encodeValue(!!merged.revealed),
          locked: encodeValue(!!merged.locked),
        },
      },
      updateMask: { fieldPaths: ['status', 'currentIndex', 'revealed', 'locked'] },
      currentDocument: { exists: true },
    }]);
  } catch (err) {
    if (state.code === code && gen === hostWriteGen) setState({ pollError: err.message });
  } finally {
    if (gen > hostWriteSettledGen) hostWriteSettledGen = gen;
  }
}

// ============================== host: auto-advance ==============================
// When the host set a per-question time limit at setup, the host's own tab
// drives pacing locally (via hostPatch, same as a manual click) so every
// participant sees it through the normal 2s poll — no separate schema needed.
function clearAutoAdvanceTimer() {
  if (state._autoTimer) { clearTimeout(state._autoTimer); state._autoTimer = null; }
  state._autoKey = null;
}
function scheduleAutoAdvance(s) {
  const secs = s && s.autoAdvanceSeconds;
  if (!secs || s.status !== 'active') { clearAutoAdvanceTimer(); return; }
  const key = `${s.currentIndex}:${s.revealed}`;
  if (state._autoKey === key) return; // already scheduled for this exact question/reveal state
  clearAutoAdvanceTimer();
  state._autoKey = key;
  const isLast = s.currentIndex >= s.questionIds.length - 1;
  if (!s.revealed) {
    state._autoTimer = setTimeout(() => { hostPatch({ revealed: true }); }, secs * 1000);
  } else {
    // Brief pause to let everyone see the reveal, then move on automatically.
    const revealPause = Math.min(10, Math.max(4, Math.round(secs / 3)));
    state._autoTimer = setTimeout(() => {
      if (isLast) hostPatch({ status: 'ended' });
      else hostPatch({ currentIndex: s.currentIndex + 1, revealed: false });
    }, revealPause * 1000);
  }
}

async function endSessionAndExit() {
  // Cancelled straight out of the lobby — nobody's mid-question, so it's
  // safe to just delete the room outright instead of leaving it as "ended".
  clearAutoAdvanceTimer();
  stopPolling();
  await deleteSessionTree(state.code).catch(() => {});
  setState({ screen: 'landing', code: null, session: null });
}

// ============================== join: entry ==============================

function renderJoinEntry() {
  root().innerHTML = `
    <div class="live-card">
      <button class="link-btn" id="backBtn">&larr; Back</button>
      <h1>Join a Session</h1>
      <label class="live-label">Room Code</label>
      <input type="text" id="codeInput" class="live-select" maxlength="5" style="text-transform:uppercase;" value="${esc(state.code || '')}" placeholder="e.g. K7QRT">
      <label class="live-label" style="margin-top:12px;">Your Name</label>
      <input type="text" id="nameInput" class="live-select" maxlength="30" placeholder="First name is fine">
      <div class="live-status" id="joinStatus">${esc(state.joinNote || '')}</div>
      <div class="live-actions" style="margin-top:16px;">
        <button class="live-btn" id="joinSubmitBtn">Join</button>
      </div>
    </div>
  `;
  document.getElementById('backBtn').addEventListener('click', () => setState({ screen: 'landing' }));
  document.getElementById('joinSubmitBtn').addEventListener('click', submitJoin);
}

async function submitJoin() {
  const code = document.getElementById('codeInput').value.trim().toUpperCase();
  const name = document.getElementById('nameInput').value.trim();
  const statusEl = document.getElementById('joinStatus');
  if (!code || !name) { statusEl.textContent = 'Enter both a code and your name.'; return; }
  statusEl.textContent = 'Joining…';
  try {
    const session = await getDoc(`live_sessions/${code}`);
    if (!session) { statusEl.textContent = `No session found for code ${code}.`; return; }
    if (roomExpired(session)) { statusEl.textContent = 'That room has expired (rooms close after 24 hours).'; return; }
    if (session.status === 'ended') { statusEl.textContent = 'That session has already ended.'; return; }

    let pid = localStorage.getItem(`live_pid_${code}`);
    let secret = localStorage.getItem(playerSecretKey(code));
    if (!/^[a-f0-9]{32}$/.test(pid || '') || !/^[A-F0-9]{64}$/.test(secret || '')) {
      pid = randomHex(16, false);
      secret = randomHex(32, true);
      localStorage.setItem(`live_pid_${code}`, pid);
      localStorage.setItem(playerSecretKey(code), secret);
    }
    const existingP = await getDoc(`live_sessions/${code}/participants/${pid}`);

    if (session.locked && !existingP) {
      statusEl.textContent = '🔒 This room is locked. Ask the host to unlock it before you can join.';
      return;
    }

    localStorage.setItem(`live_name_${code}`, name);

    if (existingP) {
      await playerCommit(code, pid, [{
        update: {
          name: docName(`live_sessions/${code}/participants/${pid}`),
          fields: { name: { stringValue: name } },
        },
        updateMask: { fieldPaths: ['name'] },
        currentDocument: { exists: true },
      }]);
    } else {
      let room = session;
      let joined = false;
      let lastErr = null;
      for (let attempt = 0; attempt < 5 && !joined; attempt++) {
        if (attempt) room = await getDoc(`live_sessions/${code}`);
        if (!room) throw new Error('That room is gone.');
        if (room.locked) throw new Error('🔒 This room is locked. Ask the host to unlock it before you can join.');
        const ids = (room.participantIds || []).slice();
        if (!ids.includes(pid)) ids.push(pid);
        try {
          await commitWrites([
            {
              update: {
                name: docName(`live_sessions/${code}`),
                fields: {
                  participantIds: encodeValue(ids),
                  joinPid: { stringValue: pid },
                },
              },
              updateMask: { fieldPaths: ['participantIds', 'joinPid'] },
              currentDocument: room._updateTime ? { updateTime: room._updateTime } : { exists: true },
            },
            {
              update: {
                name: docName(`live_sessions/${code}/participants/${pid}`),
                fields: toFields({ name, score: 0, joinedAt: Date.now(), scored: {} }).fields,
              },
              currentDocument: { exists: false },
            },
            {
              update: {
                name: docName(`live_sessions/${code}/participants/${pid}/secret/key`),
                fields: { token: { stringValue: secret } },
              },
              currentDocument: { exists: false },
            },
          ]);
          joined = true;
        } catch (err) {
          lastErr = err;
          const text = String(err.message || '');
          const raced = err.status === 400 || err.status === 409 || /FAILED_PRECONDITION|ABORTED/i.test(text);
          if (!raced || attempt === 4) throw err;
        }
      }
      if (!joined) throw lastErr || new Error('Could not join.');
    }

    const data = await loadBlockData(session.block);
    setState({
      screen: 'joinRoom', code, pid, name, quizData: data,
      session, answeredThisQ: null, scoredIndexes: loadScoredIndexes(code),
      myAnswers: {}, showBreakdown: false,
    });
    startJoinPolling();
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
  }
}

function scoredKey(code) { return `live_scored_${code}`; }
function loadScoredIndexes(code) {
  try { return JSON.parse(localStorage.getItem(scoredKey(code)) || '[]'); } catch (e) { return []; }
}
function markScored(code, idx) {
  const list = loadScoredIndexes(code);
  if (!list.includes(idx)) { list.push(idx); localStorage.setItem(scoredKey(code), JSON.stringify(list)); }
}

// ============================== join: room ==============================

function startJoinPolling() {
  startPolling(async () => {
    const code = state.code;
    try {
      const session = await getDoc(`live_sessions/${code}`);
      if (state.code !== code) return;
      if (!session) return;
      if (roomExpired(session)) {
        stopPolling();
        setState({ screen: 'joinEntry', code, session: null, joinNote: 'That room expired after 24 hours.' });
        return;
      }
      let answeredThisQ = state.answeredThisQ;
      if (session.status === 'active') {
        if (!state._lastIndex || state._lastIndex !== session.currentIndex) {
          const own = await getDoc(`live_sessions/${code}/answers/${session.currentIndex}_${state.pid}`);
          if (state.code !== code) return;
          answeredThisQ = own ? own.choice : null;
          // Keep a running local record of this participant's own answer per
          // question — powers the "Your Answers" breakdown once the session
          // ends. It's only ever this device's own answers, never anyone else's.
          if (own) state.myAnswers = Object.assign({}, state.myAnswers, { [session.currentIndex]: own.choice });
        }
      }
      // A poll that started before this tap captured answeredThisQ as null.
      // Don't put that back over the choice they just made on this question.
      if (state.session && session.currentIndex === state.session.currentIndex && state.answeredThisQ && !answeredThisQ) {
        answeredThisQ = state.answeredThisQ;
      }
      setState({ session, answeredThisQ, _lastIndex: session.currentIndex, pollError: '' });

      // Score exactly once per question, right after reveal, from this device.
      if (session.status === 'active' && session.revealed && answeredThisQ) {
        const scored = loadScoredIndexes(state.code);
        if (!scored.includes(session.currentIndex)) {
          const q = await ensureQuestion(session.questionIds[session.currentIndex]);
          if (q && answeredThisQ === q.correct) {
            const me = await getDoc(`live_sessions/${state.code}/participants/${state.pid}`);
            const scoredMap = Object.assign({}, (me && me.scored) || {});
            scoredMap[String(session.currentIndex)] = true;
            try {
              await playerCommit(state.code, state.pid, [{
                update: {
                  name: docName(`live_sessions/${state.code}/participants/${state.pid}`),
                  fields: {
                    score: encodeValue((me && me.score ? me.score : 0) + 1),
                    scored: encodeValue(scoredMap),
                  },
                },
                updateMask: { fieldPaths: ['score', 'scored'] },
                currentDocument: { exists: true },
              }]);
            } catch (err) {
              const still = state.session && state.session.currentIndex === session.currentIndex && state.session.revealed;
              if (still) throw err;
            }
          }
          markScored(state.code, session.currentIndex);
        }
      }
    } catch (err) {
      if (state.code === code) setState({ pollError: err.message });
    }
  });
}

function renderJoinRoom() {
  const s = state.session;
  if (!s) { root().innerHTML = `<div class="live-card"><p class="loading">Loading…</p></div>`; return; }
  const errHtml = state.pollError ? `<p class="live-error">${esc(state.pollError)}</p>` : '';

  if (s.status === 'lobby') {
    root().innerHTML = `
      <div class="live-card" data-view="join-lobby" data-code="${esc(state.code)}">
        ${errHtml}
        <h1>You're in, ${esc(state.name)} 👋</h1>
        <p class="subtitle">Waiting for the host to start room <b>${state.code}</b>…</p>
      </div>
    `;
    return;
  }

  if (s.status === 'active') {
    const qid = s.questionIds[s.currentIndex];
    const qLoaded = questionById(state.quizData, qid);
    if (!questionReady(qLoaded)) { showQuestionWhenReady(qid); return; }
    const q = qLoaded;
    const mine = state.answeredThisQ;
    root().innerHTML = `
      <div class="live-card" data-view="join-active" data-code="${esc(state.code)}" data-q="${s.currentIndex}" data-revealed="${s.revealed ? '1' : '0'}" data-mine="${esc(mine || '')}">
        ${errHtml}
        <div class="host-meta">Room ${state.code} &middot; Question ${s.currentIndex + 1} of ${s.questionIds.length}</div>
        <h2 class="q-stem">${esc(q ? q.stem : '')}</h2>
        ${!s.revealed ? '<p class="q-keys">Keyboard: A–E or 1–5 pick a choice.</p>' : ''}
        ${q ? choiceListOpen(q) : '<div class="choice-list">'}
          ${q ? gridHeadHtml(q, 0) : ''}
          ${q ? Object.keys(q.choices).sort().map(letter => {
            let cls = 'choice';
            if (mine === letter) cls += ' selected';
            if (s.revealed) {
              cls += ' disabled';
              if (letter === q.correct) cls += ' correct';
              else if (letter === mine) cls += ' incorrect';
            }
            return `
              <button class="${cls}" data-letter="${letter}" ${s.revealed ? 'disabled' : ''}>
                <span class="letter">${letter}.</span>
                ${isGridQ(q) ? `<span class="choice-text">${choiceHtml(q, letter)}</span>` : `<span>${choiceHtml(q, letter)}</span>`}
              </button>
            `;
          }).join('') : ''}
        </div>
        ${!mine && !s.revealed ? '' : (s.revealed ? `
          <div class="feedback-banner ${mine === (q && q.correct) ? 'correct' : 'incorrect'}">
            ${mine === (q && q.correct) ? '✅ Correct!' : `❌ Correct answer: ${q ? q.correct : ''}`}
          </div>
          ${q && q.explanation ? `<div class="info-block explanation"><b>Explanation</b>${esc(q.explanation)}</div>` : ''}
          ${q && q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${esc(q.boardPrep)}</div>` : ''}
          ${q && q.crossRef ? `<div class="info-block xref">${esc(q.crossRef)}</div>` : ''}
        ` : `<p class="live-status">Answer selected — tap another choice to change it, or wait for the host to reveal.</p>`)}
      </div>
    `;
    if (!s.revealed) {
      root().querySelectorAll('.choice').forEach(btn => {
        btn.addEventListener('click', () => submitAnswer(btn.dataset.letter));
      });
    }
    return;
  }

  if (s.status === 'ended') {
    stopPolling();
    const myAnswers = state.myAnswers || {};
    const showBreakdown = !!state.showBreakdown;
    if (showBreakdown) {
      const missing = (s.questionIds || []).filter(id => !questionReady(questionById(state.quizData, id)));
      if (missing.length) {
        if (root().dataset.loadingQ !== 'ended') {
          root().dataset.loadingQ = 'ended';
          root().innerHTML = `<div class="live-card"><p class="loading">Loading questions…</p></div>`;
          Promise.all(missing.map(ensureQuestion)).then(() => {
            if (state.screen === 'joinRoom' && state.session && state.session.status === 'ended' && state.showBreakdown) render();
          }).catch(err => {
            if (root().dataset.loadingQ === 'ended') root().innerHTML = `<div class="live-card"><p class="live-error">${esc(err.message)}</p></div>`;
          });
        }
        return;
      }
      delete root().dataset.loadingQ;
    }
    let correctCount = 0;
    const rows = s.questionIds.map((qid, i) => {
      const q = questionById(state.quizData, qid);
      const mine = myAnswers[i];
      const isCorrect = !!(q && mine && mine === q.correct);
      if (isCorrect) correctCount++;
      if (!q) return '';
      return `
        <div class="q-card" style="margin-top:12px;">
          <div class="host-meta">Question ${i + 1} of ${s.questionIds.length}</div>
          <div class="q-stem" style="font-weight:600;">${esc(q.stem)}</div>
          <div class="feedback-banner ${isCorrect ? 'correct' : 'incorrect'}" style="margin-top:8px;">
            ${mine ? (isCorrect ? '✅ You answered correctly' : `❌ You answered ${mine} — correct answer: ${q.correct}`) : `⚠️ Not answered — correct answer: ${q.correct}`}
          </div>
          ${q.explanation ? `<div class="info-block explanation"><b>Explanation</b>${esc(q.explanation)}</div>` : ''}
          ${q.boardPrep ? `<div class="info-block boardprep"><b>Board Prep</b>${esc(q.boardPrep)}</div>` : ''}
          ${q.crossRef ? `<div class="info-block xref">${esc(q.crossRef)}</div>` : ''}
        </div>
      `;
    }).join('');

    root().innerHTML = `
      <div class="live-card" data-view="join-ended" data-breakdown="${showBreakdown ? '1' : '0'}">
        ${errHtml}
        <h1>Session Ended</h1>
        <p class="subtitle">Thanks for playing, ${esc(state.name)}! You got ${correctCount} of ${s.questionIds.length} correct.</p>
        <div class="live-actions" style="margin-top:16px;">
          <button class="live-btn secondary" id="toggleBreakdownBtn">${showBreakdown ? 'Hide' : 'Show'} Your Answers</button>
          <button class="live-btn" id="doneBtn">Back to Live Session home</button>
        </div>
        ${showBreakdown ? rows : ''}
      </div>
    `;
    document.getElementById('doneBtn').addEventListener('click', () => setState({ screen: 'landing', code: null, session: null, myAnswers: {} }));
    document.getElementById('toggleBreakdownBtn').addEventListener('click', () => setState({ showBreakdown: !showBreakdown }));
  }
}

async function submitAnswer(letter) {
  const prev = state.answeredThisQ;
  const qIndex = state.session.currentIndex;
  setState({ answeredThisQ: letter, myAnswers: Object.assign({}, state.myAnswers, { [qIndex]: letter }), pollError: '' });
  try {
    await playerCommit(state.code, state.pid, [{
      update: {
        name: docName(`live_sessions/${state.code}/answers/${qIndex}_${state.pid}`),
        fields: toFields({ choice: letter, qIndex, ts: Date.now() }).fields,
      },
    }]);
  } catch (err) {
    const mine = Object.assign({}, state.myAnswers);
    if (prev) mine[qIndex] = prev; else delete mine[qIndex];
    setState({ answeredThisQ: prev, myAnswers: mine, pollError: err.message });
  }
}

// ============================== in-place updates ==============================
// Polls call setState every couple of seconds. Rebuilding the card redraws the
// QR code and drops focus, so when the question/reveal hasn't changed we only
// touch the roster, the lock control, and the tally bars.

function rosterKey(list) {
  return (list || []).map(p => `${p._id || ''}:${p.name || ''}`).join('|');
}
function participantChipsHtml(participants) {
  return (participants || []).map(p => `<span class="chip">${esc(p.name)}</span>`).join('')
    || '<span class="live-status">Waiting for people to join…</span>';
}
function hostActiveMetaHtml(s, participants, answers) {
  const nP = (participants || []).length;
  const nA = (answers || []).length;
  return `Room <b>${esc(state.code)}</b> &middot; Question ${s.currentIndex + 1} of ${s.questionIds.length} &middot; ${nP} joined &middot; ${nA} answered${s.autoAdvanceSeconds ? ` &middot; ⏱ Auto-pacing on (${s.autoAdvanceSeconds}s/question)` : ''}`;
}
function patchTallies(answers) {
  const tally = {};
  (answers || []).forEach(a => { if (a && a.choice) tally[a.choice] = (tally[a.choice] || 0) + 1; });
  const maxTally = Math.max(1, ...Object.values(tally));
  root().querySelectorAll('.tally-count').forEach(el => {
    el.textContent = String(tally[el.dataset.letter] || 0);
  });
  root().querySelectorAll('.tally-bar').forEach(el => {
    const count = tally[el.dataset.letter] || 0;
    const pct = Math.round((count / maxTally) * 100);
    el.style.width = (count ? pct : 0) + '%';
  });
}
function patchHostLobby(s) {
  const card = root().querySelector('[data-view="host-lobby"]');
  if (!card || card.dataset.code !== state.code) return false;
  const lockBtn = document.getElementById('lockBtn');
  if (lockBtn) lockBtn.textContent = s.locked ? '🔒 Room Locked' : '🔓 Lock Room';
  const note = document.getElementById('lockNote');
  if (note) note.hidden = !s.locked;
  const participants = state.participants || [];
  const heading = document.getElementById('joinedHeading');
  if (heading) heading.textContent = `Joined (${participants.length})`;
  const chips = document.getElementById('participantChips');
  const key = rosterKey(participants);
  if (chips && chips.dataset.key !== key) {
    chips.dataset.key = key;
    chips.innerHTML = participantChipsHtml(participants);
  }
  const startBtn = document.getElementById('startBtn');
  if (startBtn) startBtn.disabled = participants.length === 0;
  return true;
}
function patchHostActive(s) {
  const card = root().querySelector('[data-view="host-active"]');
  if (!card || card.dataset.code !== state.code) return false;
  if (card.dataset.q !== String(s.currentIndex)) return false;
  if (card.dataset.revealed !== (s.revealed ? '1' : '0')) return false;
  const meta = document.getElementById('hostMetaText');
  if (meta) meta.innerHTML = hostActiveMetaHtml(s, state.participants, state.answers);
  const lockBtn = document.getElementById('lockBtn');
  if (lockBtn) lockBtn.textContent = s.locked ? '🔒 Locked' : '🔓 Lock room';
  if (s.revealed) patchTallies(state.answers);
  return true;
}
function patchLiveRoom() {
  const s = state.session;
  if (!s || state.pollError) return false;
  if (state.screen === 'hostRoom') {
    if (s.status === 'lobby') return patchHostLobby(s);
    if (s.status === 'active') return patchHostActive(s);
    if (s.status === 'ended') {
      const card = root().querySelector('[data-view="host-ended"]');
      return !!(card && card.dataset.code === state.code);
    }
    return false;
  }
  if (s.status === 'lobby') {
    const card = root().querySelector('[data-view="join-lobby"]');
    return !!(card && card.dataset.code === state.code);
  }
  if (s.status === 'active') {
    const card = root().querySelector('[data-view="join-active"]');
    if (!card || card.dataset.code !== state.code) return false;
    if (card.dataset.q !== String(s.currentIndex)) return false;
    if (card.dataset.revealed !== (s.revealed ? '1' : '0')) return false;
    return (card.dataset.mine || '') === (state.answeredThisQ || '');
  }
  if (s.status === 'ended') {
    const card = root().querySelector('[data-view="join-ended"]');
    if (!card) return false;
    return (card.dataset.breakdown === '1') === !!state.showBreakdown;
  }
  return false;
}

// ============================== dispatch ==============================

function render() {
  if (state.screen === 'landing') renderLanding();
  else if (state.screen === 'hostSetup') renderHostSetup();
  else if (state.screen === 'creating') { root().innerHTML = `<div class="live-card"><p class="loading">Creating session…</p></div>`; }
  else if (state.screen === 'hostRoom') renderHostRoom();
  else if (state.screen === 'joinEntry') renderJoinEntry();
  else if (state.screen === 'joinRoom') renderJoinRoom();
}

function bindLiveKeys() {
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    const s = state.session;
    if (!s || s.status !== 'active') return;
    if (state.screen === 'joinRoom' && !s.revealed) {
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      const idx = 'ABCDE'.indexOf(k);
      const digit = '12345'.indexOf(e.key);
      const letter = idx >= 0 ? 'ABCDE'[idx] : digit >= 0 ? 'ABCDE'[digit] : '';
      if (!letter) return;
      const btn = root().querySelector(`.choice[data-letter="${letter}"]:not([disabled])`);
      if (btn) { e.preventDefault(); btn.click(); }
    } else if (state.screen === 'hostRoom') {
      if (e.key === 'ArrowRight') {
        const next = document.getElementById('nextBtn');
        if (next && !next.disabled) { e.preventDefault(); next.click(); }
      } else if (e.key === 'ArrowLeft') {
        const prev = document.getElementById('prevBtn');
        if (prev && !prev.disabled) { e.preventDefault(); prev.click(); }
      }
    }
  });
}

function boot() {
  bindLiveKeys();
  const params = new URLSearchParams(location.search);
  const join = params.get('join');
  if (join) setState({ screen: 'joinEntry', code: join.toUpperCase() });
  else render();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
