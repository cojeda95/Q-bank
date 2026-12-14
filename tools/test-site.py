#!/usr/bin/env python3
"""Regression test suite for the OCOM Question Hub (index.html, the 10 block pages, the Lesion Atlas, sw.js).

Usage (from the repo root; stdlib only + /Applications/Google Chrome.app, driven over the DevTools protocol by
tools/cdp_mini.py):

    python3 tools/test-site.py                 # everything (~1 min): data, hub, 10 blocks, all 370 maps, features, offline
    python3 tools/test-site.py --quick         # smoke subset (< 1 min): data, hub, 3 blocks, 12 maps, features, offline
    python3 tools/test-site.py --maps rtasim,core      # the atlas sweep on just these maps (other sections still run)
    python3 tools/test-site.py --only data,atlas       # sections: data, hub, blocks, atlas, features, offline
    python3 tools/test-site.py --shots [DIR]   # save screenshots (default $TMPDIR/qbank-test-shots)
    python3 tools/test-site.py --phone --dark  # phone viewport (390x844, touch) and/or dark colour scheme
    python3 tools/test-site.py --viewport 466x678   # any size (m65: iPhone Duo folded 466x678, open 626x890 / 890x626);
                                               # touch + mobile emulation when the width is under 1024
    python3 tools/test-site.py --jobs 6 --headed -v

It serves the repo on a free local port (http.server in a thread), launches headless Chrome with a temp profile and checks:
  data      each <block>/data.js parses; every question has choices A-D or A-E, its correct letter among them and a non-empty
            explanation; ids unique per block; atlas-qlinks / atlas-qstates point at real cards, questions, moving maps,
            switches and options; resources/dyn/<map>.js exists for every moving map, matches its content hash and the
            page's switch list; the LES_BODY card-text file exists and matches its hash; sw.js CORE files exist
  hub       loads without console errors (favicon 404 ignored); New-in-the-atlas, Moving-map mix, systems, block links;
            question search (m66): "pheochromocytoma" → Questions in the hero list, the panel with >= 2 blocks, a result
            opens that question in its block (#q/<id>), its back link returns to the results
            (data also checks resources/qsearch.js is fresh: data.js hashes + ids; and m66: every block's q/ — manifest and
            question parts, tools/build-split.py — is exactly what data.js builds, and every block page loads q/manifest.js)
  blocks    each block: exam list; one SDL practice answered right and wrong (explanation; "See it move" on the miss when
            atlas-qstates has a state for it); #sdlwrong, #examwrong and #spaced render; no console errors;
            m66 "Why not your answer": a known miss (psych sdl21_q19, Buspirone) marks the expected explanation sentence,
            labelled, in practice and in #sdlwrong; the right answer marks nothing;
            m66 split: with neuro's question parts held back by the server, its home and an SDL list draw, practice and
            #flagged wait ("Loading questions…"); let through, #flagged has every flagged question (3 parts), every part
            arrives, and the first visit saves page + manifest + parts for offline use;
            skip: Next before an answer records nothing (practice, review, flagged, and a timed exam); the summary
            and exam submit show blanks as unanswered and leave them out of the percent;
            keys (real key presses): A–E / 1–5 pick (2 is still B under the confidence prompt), Enter answers nothing
            there but goes on after an answer, F flags, typing in a field picks nothing — practice, exam, flagged,
            review and #q/<id>
  atlas     every map opens via #<id> and draws its SVG with no errors; every moving map loads its drawing, then every
            switch option (data-dyn="o:<sw>:<key>") and toggle is clicked: the state applies, the readouts row renders,
            no errors
  features  Name it and Predict on a moving map; #quiz/mix and #quiz/moving run a few items; a deep card link opens the
            full card once the card text loads; search; the note box saves (and survives a reload); print doesn't throw
  offline   the service worker registers and controls the page; with the network cut (server refuses + CDP offline) the
            hub and the atlas still render from the cache, and a block opened once shows a question from its last part;
            the hub's Save all (fresh context) saves every block's page, manifest and parts, and every tile reads Saved
  a11y      (inside hub / blocks / atlas, m56) no horizontal page scroll; every visible button, link and field has an
            accessible name; Tab gives the first controls a visible focus ring; question choices carry aria-pressed and the
            question a heading; the map <svg> is not role="img" (that hides its pins); --phone also flags controls under
            24 px (WARN). --dark now also saves the dark theme (the site's own toggle), so the pages really render dark
Exit status is 1 when any check FAILs (WARN does not fail the run). Chrome throttles more than 200 history/hash changes per
10 s in one tab, so the in-page helper paces itself (__T.budget) — that is the harness, not the site, being slow.
"""
import argparse, concurrent.futures as cf, functools, hashlib, http.server, json, os, re, socket, sys, tempfile, threading, time, traceback

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from cdp_mini import Browser, CDPError  # noqa: E402

# ─────────────────────────────────────────────────────────── results
RESULTS = []          # (section, check, status, detail, seconds)
RLOCK = threading.Lock()
VERBOSE = False


def record(section, check, ok, detail="", secs=0.0, warn=False):
    status = "PASS" if ok else ("WARN" if warn else "FAIL")
    with RLOCK:
        RESULTS.append((section, check, status, detail, secs))
        if VERBOSE or status != "PASS":
            print("  [%s] %-9s %s%s" % (status, section, check, (" — " + detail[:300]) if detail else ""), flush=True)


def fmt_errs(errs, n=3):
    errs = list(errs)
    return "; ".join(e[:220] for e in errs[:n]) + (" (+%d more)" % (len(errs) - n) if len(errs) > n else "")


# ─────────────────────────────────────────────────────────── local server
class Server:
    def __init__(self, root):
        self.offline = False
        self.holds = {}       # m66: token -> threading.Event; question parts asked for by a page opened with ?hold=<token> wait for it
        srv = self

        class H(http.server.SimpleHTTPRequestHandler):
            protocol_version = "HTTP/1.1"

            def __init__(self, *a, **k): super().__init__(*a, directory=root, **k)

            def log_message(self, *a): pass

            def handle_one_request(self):
                if srv.offline:      # "no signal": drop the connection without an answer
                    try: self.connection.shutdown(socket.SHUT_RDWR)
                    except Exception: pass
                    self.close_connection = True
                    return
                return super().handle_one_request()

            def end_headers(self):
                self.send_header("Cache-Control", "no-cache")
                super().end_headers()

            def do_GET(self):
                m = re.search(r"[?&]hold=(\w+)", self.headers.get("Referer") or "")
                if m and "/q/e" in self.path and m.group(1) in srv.holds:
                    srv.holds[m.group(1)].wait(60)
                return super().do_GET()

        class S(http.server.ThreadingHTTPServer):
            request_queue_size = 512
            daemon_threads = True

        self.httpd = S(("127.0.0.1", 0), H)
        self.port = self.httpd.server_address[1]
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()
        self.base = "http://127.0.0.1:%d/" % self.port

    def close(self):
        self.httpd.shutdown()


# ─────────────────────────────────────────────────────────── data (no browser)
def js_json(path, start_marker=None):
    """Parse a built `window.X = {...};` file (or the JSON after start_marker)."""
    s = open(path, encoding="utf-8").read()
    if start_marker:
        i = s.index(start_marker) + len(start_marker)
    else:
        m = re.search(r"^\s*(?:/\*.*?\*/\s*)?(?:window\.)?[\w.\[\]\"()|{}=]+?\s*=\s*", s, re.S)
        i = m.end()
    body = s[i:].strip()
    if body.endswith(";"): body = body[:-1]
    return json.loads(body)


def block_dirs():
    out = []
    for d in sorted(os.listdir(ROOT)):
        if os.path.isfile(os.path.join(ROOT, d, "index.html")) and os.path.isfile(os.path.join(ROOT, d, "data.js")):
            out.append(d)
    # the hub's order (index.html #blocks) when it can be read
    try:
        hub = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
        order = re.findall(r'href="([\w-]+)/index\.html"', hub)
        out.sort(key=lambda d: order.index(d) if d in order else 99)
    except Exception:
        pass
    return out


def atlas_model():
    """Read MAPS ids, moving-map stubs, LES ids and LES_BODY from the built atlas page.
    The program lives in resources/atlas-boot.<hash>.js (deferred); the page names that file."""
    html = open(os.path.join(ROOT, "resources", "metabolic-atlas.html"), encoding="utf-8").read()
    src = html
    boot = re.search(r'src="(atlas-boot\.[0-9a-f]+\.js)"', html)
    if boot:
        src = open(os.path.join(ROOT, "resources", boot.group(1)), encoding="utf-8").read()
    ids = re.findall(r"^MAPS\.([A-Za-z0-9_]+) = \{", src, re.M)
    stubs = {}
    for m in re.finditer(r'^ dyn:(\{"lazy":)', src, re.M):
        start = m.start(1)
        # which map: the last MAPS.<id> = { before this point
        mid = re.findall(r"^MAPS\.([A-Za-z0-9_]+) = \{", src[:start][-400000:], re.M)[-1]
        stub, _ = json.JSONDecoder().raw_decode(src, start)
        stubs[mid] = stub
    les_line = re.search(r"^const LES = (\{.*\});$", src, re.M)
    les = json.loads(les_line.group(1)) if les_line else None
    lb = re.search(r'^const LES_BODY = "([^"]+)";', src, re.M)
    return {"html": html, "ids": ids, "stubs": stubs, "les": les, "les_body": lb.group(1) if lb else None}


def check_pin_sync(S, blocks):
    """Every block folder's storage key is a PIN-sync name, and a key that
    contains an underscore is captured whole (omm_final, not omm).

    firestore.rules accept any block name matching blockNameOk. They do not
    list blocks. The legacy combined document keeps a frozen key list, so a
    new block is not added there. BLOCK_KEYS / BLOCK_KEY_RE stay the client list.
    """
    probs = []
    try:
        sync = open(os.path.join(ROOT, "sync.js"), encoding="utf-8").read()
        rules = open(os.path.join(ROOT, "firestore.rules"), encoding="utf-8").read()
        keys = re.findall(r"'([^']+)'", re.search(r"const BLOCK_KEYS = \[([^\]]+)\]", sync).group(1))
        cre = re.search(r"const BLOCK_KEY_RE = /(.+)/;", sync)
        pat = re.compile(cre.group(1))
        named = set(re.search(r"\(([^)]+)\)_", cre.group(1)).group(1).split("|"))
        if named != set(keys):
            probs.append("BLOCK_KEY_RE names %s, BLOCK_KEYS has %s" % (
                ",".join(sorted(named - set(keys))), ",".join(sorted(set(keys) - named))))
        name_fn = re.search(r"function blockNameOk\(name\) \{([\s\S]*?)\n    \}", rules)
        block_re = None
        if not name_fn:
            probs.append("blockNameOk missing")
        else:
            body = name_fn.group(1)
            got = re.search(r"\.matches\('([^']+)'\)", body)
            if not got:
                probs.append("blockNameOk has no pattern")
            else:
                block_re = re.compile(got.group(1))
            if "size() <= 30" not in body:
                probs.append("blockNameOk missing max length 30")
            if "size() >= 1" not in body:
                probs.append("blockNameOk missing min length 1")
        sync_fn = re.search(r"function syncBlock\(block\) \{([\s\S]*?)\n    \}", rules)
        if not sync_fn:
            probs.append("syncBlock missing")
        else:
            if "block == '" in sync_fn.group(1):
                probs.append("syncBlock still allowlists block names")
            if "blockNameOk(block)" not in sync_fn.group(1):
                probs.append("syncBlock does not use blockNameOk")
        doc_fn = re.search(r"function isBlockDoc\(docId\) \{([\s\S]*?)\n    \}", rules)
        if not doc_fn:
            probs.append("isBlockDoc missing")
        else:
            doc_body = doc_fn.group(1)
            doc_m = re.search(r"docId\.matches\('([^']+)'\)", doc_body)
            if not doc_m or block_re is None:
                probs.append("isBlockDoc has no doc id pattern")
            else:
                want = "^[A-Z0-9]{6}_" + block_re.pattern[1:]
                if doc_m.group(1) != want:
                    probs.append("isBlockDoc pattern %s" % doc_m.group(1))
            if "syncBlock(blockName(docId))" not in doc_body:
                probs.append("isBlockDoc does not validate the extracted block name")
            if "!isAtlasDoc(docId)" not in doc_body:
                probs.append("isBlockDoc does not reserve the atlas id")
        report_fn = re.search(r"function isReportId\(docId\) \{([\s\S]*?)\n    \}", rules)
        if not report_fn or block_re is None:
            probs.append("isReportId missing")
        else:
            rep = report_fn.group(1)
            rm = re.search(r"docId\.matches\('([^']+)'\)", rep)
            block_pat = block_re.pattern[1:-1]
            if not rm or block_pat not in rm.group(1):
                probs.append("report id does not use the block pattern")
            if "syncBlock(" not in rep:
                probs.append("report id does not length-check the block")
        valid_report = re.search(r"function validReport\(docId\) \{([\s\S]*?)\n    \}", rules)
        if not valid_report or "syncBlock(d.block)" not in valid_report.group(1):
            probs.append("validReport does not constrain d.block with syncBlock")
        if valid_report and re.search(r"a-z0-9_]\{1,24\}", valid_report.group(1)):
            probs.append("validReport still uses the loose block class")
        valid_block = re.search(r"function validBlock\(docId, d\) \{([\s\S]*?)\n    \}", rules)
        if not valid_block:
            probs.append("validBlock missing")
        else:
            vb = valid_block.group(1)
            for suf in ("flags_v1", "progress_v1", "attempts_v1", "settings_v1"):
                if "block + '_%s'" % suf not in vb:
                    probs.append("validBlock does not bind %s to that block" % suf)
            if "!isAtlasDoc(docId)" not in vb:
                probs.append("validBlock does not reserve the atlas id")
        # Blocks that already had combined-document keys when per-block docs
        # landed. A later BLOCK_KEYS entry does not have to appear here.
        frozen = [
            "neuro", "pulm", "eent", "endocrine", "ortho", "rheum", "psych", "nephro",
            "gastro", "omm", "omm_final", "geriatrics", "research", "research_final",
            "obgyn", "critical_care", "em", "peds",
        ]
        legacy = re.search(r"function legacyKeys\(\) \{([\s\S]*?)\n    \}", rules).group(1)
        blobs = re.search(r"function legacyBlobs\(d\) \{([\s\S]*?)\n    \}", rules).group(1)
        legacy_fields = set(re.findall(r"'([^']+)'", legacy))
        expect_fields = {"mla-progress", "_updatedAt", "_migratedAt"}
        for key in frozen:
            for suf in ("flags", "progress", "attempts", "settings"):
                expect_fields.add("%s_%s_v1" % (key, suf))
        if legacy_fields != expect_fields:
            probs.append("legacy keys drifted: extra %s missing %s" % (
                ",".join(sorted(legacy_fields - expect_fields)) or "-",
                ",".join(sorted(expect_fields - legacy_fields)) or "-"))
        for field in sorted(expect_fields - {"_updatedAt", "_migratedAt"}):
            if ("blob(d, '%s')" % field) not in blobs:
                probs.append("legacy blobs missing %s" % field)
        live_fn = re.search(r"function liveBlock\(b\) \{([\s\S]*?)\n    \}", rules).group(1)
        live_named = set(re.findall(r"== '([^']+)'", live_fn))
        storage = {}
        for b in blocks:
            html = open(os.path.join(ROOT, b, "index.html"), encoding="utf-8").read()
            m = re.search(r"storageKey:\s*'([^']+)'", html)
            storage[b] = m.group(1) if m else None
            if storage[b] != b:
                probs.append("%s storageKey is %r" % (b, storage[b]))
            if block_re is not None and (not storage[b] or not block_re.match(storage[b]) or len(storage[b]) > 30):
                probs.append("%s storageKey is not a rules block name" % b)
        if set(storage.values()) != set(keys):
            probs.append("block storage keys %s vs BLOCK_KEYS %s" % (
                ",".join(sorted(set(storage.values()) - set(keys))),
                ",".join(sorted(set(keys) - set(storage.values())))))
        if block_re is not None:
            for bad in ("Cardio", "1cardio", "cardio_", "new__block", "a_", "_cardio",
                        "cardio.x", "a/b", "..", "atlas/x"):
                if block_re.match(bad):
                    probs.append("block pattern accepts %r" % bad)
            if not block_re.match("a" * 30):
                probs.append("block pattern rejects a 30-character name")
            if not block_re.match("a" * 31):
                probs.append("length cap should be size(), not a shorter regex")
            for good in ("cardio", "new_block", "critical_care", "em", "a"):
                if not block_re.match(good):
                    probs.append("block pattern rejects %s" % good)
        for key in keys:
            for suf in ("flags", "progress", "attempts", "settings"):
                field = "%s_%s_v1" % (key, suf)
                got = pat.match(field)
                if not got or got.group(1) != key:
                    probs.append("BLOCK_KEY_RE reads %s as %s" % (field, got.group(1) if got else None))
        # a shorter existing name must not swallow the new block
        for field, want in (("omm_flags_v1", "omm"), ("omm_final_flags_v1", "omm_final"),
                            ("research_attempts_v1", "research"), ("research_final_settings_v1", "research_final"),
                            ("obgyn_progress_v1", "obgyn"), ("critical_care_flags_v1", "critical_care"),
                            ("em_progress_v1", "em"), ("peds_flags_v1", "peds")):
            got = pat.match(field)
            if not got or got.group(1) != want:
                probs.append("%s captured as %s" % (field, got.group(1) if got else None))
        if pat.match("nephro_griddemo_flags_v1"):
            probs.append("grid-demo storage key would be treated as a synced block")
        # splitting critical_care on '_' would capture "critical" and miss the block
        got = pat.match("critical_care_settings_v1")
        if not got or got.group(1) != "critical_care":
            probs.append("critical_care captured as %s" % (got.group(1) if got else None))
        if pat.match("critical_flags_v1"):
            probs.append("a critical_ prefix would be treated as its own synced block")
        for b in ("obgyn", "critical_care", "em", "peds"):
            if b in live_named:
                probs.append("%s is in liveBlock; these blocks have no live session" % b)
    except Exception as e:
        probs.append("parse: %s" % e)
    record(S, "PIN sync names every block; rules use a pattern", not probs,
           ("%d blocks" % len(blocks)) if not probs else fmt_errs(probs, 6))


def check_data(A):
    S = "data"
    blocks = block_dirs()
    record(S, "block folders found", len(blocks) >= 1, "%d: %s" % (len(blocks), ",".join(blocks)))
    BQ = {}      # block -> {qid: question}
    for b in blocks:
        t0 = time.time()
        try:
            d = js_json(os.path.join(ROOT, b, "data.js"), "window.QUIZ_DATA =")
        except Exception as e:
            record(S, b + "/data.js parses", False, str(e)[:200]); continue
        probs, ids, n = [], {}, 0
        for ex in d.get("exams", []):
            for sd in ex.get("sdls", []):
                for q in sd.get("questions", []):
                    n += 1
                    qid = q.get("id")
                    where = "%s (exam %s, SDL %s)" % (qid, ex.get("examNumber"), sd.get("sdlNumber"))
                    if not qid: probs.append("question without id in SDL %s" % sd.get("sdlNumber"))
                    elif qid in ids: probs.append("duplicate id " + where)
                    ids[qid] = q
                    ch = q.get("choices") or {}
                    if sorted(ch.keys()) not in (list("ABCD"), list("ABCDE")):   # 4-choice SDLs (pulm 32) are fine; the page draws only what exists
                        probs.append("choices %s not A-D/A-E: %s" % ("".join(sorted(ch.keys())), where))
                    if any((not v) or (isinstance(v, str) and not v.strip()) for v in ch.values()):
                        probs.append("empty choice text: " + where)
                    if q.get("correct") not in ch: probs.append("correct %r not among choices: %s" % (q.get("correct"), where))
                    if not str(q.get("explanation") or "").strip(): probs.append("empty explanation: " + where)
                    if not str(q.get("stem") or "").strip(): probs.append("empty stem: " + where)
        BQ[b] = ids
        # group repeated messages ("choices ABCD not A-E" x42) so the table stays readable
        grp = {}
        for p in probs:
            k = re.sub(r":.*", "", p); grp.setdefault(k, []).append(p)
        detail = "%d questions" % n if not probs else "; ".join(
            "%s ×%d (e.g. %s)" % (k, len(v), v[0].split(": ", 1)[-1]) if len(v) > 1 else v[0] for k, v in grp.items())
        record(S, b + "/data.js: questions well-formed", not probs, detail, time.time() - t0)

    check_pin_sync(S, blocks)

    les = A["les"] or {}
    record(S, "atlas: LES card list parses", bool(les), "%d cards" % len(les))
    record(S, "atlas: MAPS ids unique", len(A["ids"]) == len(set(A["ids"])), "%d maps" % len(A["ids"]))
    moving = A["stubs"]

    # dyn drawings
    probs = []
    dyn_dir = os.path.join(ROOT, "resources", "dyn")
    for mid, stub in moving.items():
        f = os.path.join(dyn_dir, mid + ".js")
        if not os.path.isfile(f): probs.append("missing dyn/%s.js" % mid); continue
        s = open(f, encoding="utf-8").read()
        m = re.search(r'\(window\.DYNDATA=window\.DYNDATA\|\|\{\}\)\[("[^"]+")\]=', s)
        if not m: probs.append("dyn/%s.js: unexpected format" % mid); continue
        body = s[m.end():].rstrip()
        if body.endswith(";"): body = body[:-1]
        if json.loads(m.group(1)) != mid: probs.append("dyn/%s.js registers %s" % (mid, m.group(1)))
        try: D = json.loads(body)
        except Exception as e: probs.append("dyn/%s.js does not parse: %s" % (mid, e)); continue
        if hashlib.sha1(body.encode("utf-8")).hexdigest()[:10] != stub.get("lazy"):
            probs.append("dyn/%s.js content hash != page's lazy %s (stale drawing?)" % (mid, stub.get("lazy")))
        if D.get("switches", []) != stub.get("switches", []):
            probs.append("dyn/%s.js switches differ from the page's stub" % mid)
    record(S, "dyn drawings: one per moving map, hash + switches match", not probs,
           ("%d moving maps" % len(moving)) if not probs else fmt_errs(probs, 6))
    orphans = sorted(set(x[:-3] for x in os.listdir(dyn_dir) if x.endswith(".js")) - set(moving)) if os.path.isdir(dyn_dir) else []
    record(S, "dyn drawings: no orphan files", not orphans, ",".join(orphans), warn=True)

    # LES_BODY
    lbn = A["les_body"]
    if lbn:
        f = os.path.join(ROOT, "resources", lbn)
        ok = os.path.isfile(f); det = lbn
        if ok:
            raw = open(f, "rb").read()
            if hashlib.sha1(raw).hexdigest()[:10] not in lbn: ok, det = False, lbn + ": content hash does not match its name"
            else:
                try:
                    B = js_json(f, "window.LESBODY=")
                    extra = [k for k in B if k not in les]
                    if extra: ok, det = False, "card text for unknown cards: " + ",".join(extra[:8])
                    else: det = "%s (%d cards)" % (lbn, len(B))
                except Exception as e: ok, det = False, "does not parse: %s" % e
        else: det = "missing resources/" + lbn
        record(S, "LES_BODY card text file", ok, det)
    else:
        record(S, "LES_BODY card text file", True, "LES_BODY null (card text inline)", warn=True)

    # qlinks
    probs = []
    try:
        QL = js_json(os.path.join(ROOT, "resources", "atlas-qlinks.js"), "window.ATLAS_QLINKS=")
        bl = [x[0] for x in QL["blocks"]]
        for b in bl:
            if b not in BQ: probs.append("unknown block " + b)
        for cid, rows in QL["cards"].items():
            if cid not in les: probs.append("unknown card " + cid)
            for bi, qids in rows:
                b = bl[bi] if 0 <= bi < len(bl) else None
                if b not in BQ: probs.append("card %s: bad block index %s" % (cid, bi)); continue
                for q in qids:
                    if q not in BQ[b]: probs.append("card %s: %s/%s not in data.js" % (cid, b, q))
        record(S, "atlas-qlinks: cards + questions exist", not probs,
               ("%d cards" % len(QL["cards"])) if not probs else "%d problems: %s" % (len(probs), fmt_errs(probs, 5)))
    except Exception as e:
        record(S, "atlas-qlinks: cards + questions exist", False, "parse: %s" % e)

    # answer-only link terms (m61): a q:["=…"] term counts only when it appears in a question's correct answer. Answers get
    # reworded (length parity, duplicate swaps), and then the term silently stops linking anything — list those (WARN)
    try:
        GREEK = {"α": " alpha ", "β": " beta ", "γ": " gamma ", "δ": " delta ", "κ": " kappa ", "ε": " epsilon ", "μ": " mu "}
        SUB = str.maketrans("₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", "01234567890123456789+-")
        def anorm(t):   # = atlas_norm in tools/build-atlas.py
            t = t.lower()
            for k, v in GREEK.items(): t = t.replace(k, v)
            t = t.translate(SUB); t = re.sub(r"<[^>]+>", " ", t); t = re.sub(r"['’‘`]", "", t)
            t = re.sub(r"[‐‑‒–—―\-/]", " ", t); t = re.sub(r"[^a-z0-9+ ]", " ", t)
            return re.sub(r"\s+", " ", t).strip()
        answers = []
        for b, qs in BQ.items():
            for q in qs.values():
                a = (q.get("choices") or {}).get(q.get("correct"))
                if isinstance(a, list): a = " / ".join(str(c) for c in a)
                answers.append(" " + anorm(str(a or "")) + " ")
        blob = "\n".join(answers)
        TT = js_json(os.path.join(ROOT, "resources", "atlas-terms.js"), "window.ATLAS_TERMS=")
        # an "=" term that is the card's own name is a guard, not a link: it keeps the name from linking through
        # explanations (build-atlas.py: "=term" overrides the same term from the name), so it may match no answer (m67)
        guard = lambda c, t: t[1:] == anorm(c[1].split(" — ")[0])
        dead = [(c[0], t[1:]) for c in TT["cards"] for t in c[3] if t.startswith("=") and not guard(c, t)
                and not any(f" {t[1:]}{s} " in blob for s in ("", "s", "es"))]
        nall = sum(1 for c in TT["cards"] for t in c[3] if t.startswith("=") and not guard(c, t))
        record(S, "atlas-terms: every answer-only (=) term matches some correct answer", not dead,
               "%d answer-only terms" % nall if not dead else "%d of %d match no answer (reworded answers?): %s" % (
                   len(dead), nall, fmt_errs(["%s %r" % d for d in dead], 8)), warn=True)
    except Exception as e:
        record(S, "atlas-terms: every answer-only (=) term matches some correct answer", False, "parse: %s" % e, warn=True)

    # qstates
    probs, QS, n = [], None, 0
    try:
        QS = js_json(os.path.join(ROOT, "resources", "atlas-qstates.js"), "window.ATLAS_QSTATES=")
        bl = QS["blocks"]
        for bi, qmap in QS["q"].items():
            b = bl[int(bi)] if 0 <= int(bi) < len(bl) else None
            if b not in BQ: probs.append("bad block index %s" % bi); continue
            for qid, st in qmap.items():
                n += 1
                if qid not in BQ[b]: probs.append("%s/%s not in data.js" % (b, qid))
                mp, sw, opt = st
                if mp not in moving: probs.append("%s/%s → %s is not a moving map" % (b, qid, mp)); continue
                s = next((x for x in moving[mp].get("switches", []) if x.get("id") == sw), None)
                if not s: probs.append("%s/%s → %s has no switch %s" % (b, qid, mp, sw)); continue
                if opt not in [o[0] for o in s.get("options", [])]: probs.append("%s/%s → %s:%s has no option %s" % (b, qid, mp, sw, opt))
        record(S, "atlas-qstates: questions, maps, switches, options exist", not probs,
               ("%d states" % n) if not probs else "%d problems: %s" % (len(probs), fmt_errs(probs, 5)))
    except Exception as e:
        record(S, "atlas-qstates: questions, maps, switches, options exist", False, "parse: %s" % e)

    # other built resources parse
    for name, marker in (("atlas-practice.js", "window.ATLAS_PRACTICE="), ("atlas-home.js", "window.ATLAS_HOME="),
                         ("qbank-counts.js", "window.QBANK_COUNTS=")):
        try:
            js_json(os.path.join(ROOT, "resources", name), marker); record(S, "resources/%s parses" % name, True)
        except Exception as e:
            record(S, "resources/%s parses" % name, False, str(e)[:200])

    # m66: the hub's question search index (resources/qsearch.js + resources/qs/, tools/build-search.py) is fresh: built from
    # these very data.js files (their sha1) and holding every block's question ids in data.js order. The manifest stays
    # small; letter shards and snippet parts are loaded when a query needs them. Sample queries must score the same on
    # the shard position lists as they did on the snippet text (the single-file index).
    try:
        X = js_json(os.path.join(ROOT, "resources", "qsearch.js"), "window.QSEARCH=")
        out, probs = [], []
        names = list(X.get("w", {}).values()) + list(X.get("pf") or [])
        miss = [n for n in names if not os.path.isfile(os.path.join(ROOT, "resources", "qs", n))]
        if miss: probs.append("missing " + ",".join(miss[:4]))
        if X.get("pf") and not miss:
            for i, fn in enumerate(X["pf"]):
                P = js_json(os.path.join(ROOT, "resources", "qs", fn), "QSP[%d]=" % i)
                ids, prev = [], ""
                for m in re.findall(r"[A-Z][^A-Z]*", P.get("ids") or ""):
                    prev = prev[:ord(m[0]) - 65] + m[1:]; ids.append(prev)
                if P.get("a") != len(out) or len(ids) != len(P.get("snip") or []):
                    probs.append("%s does not line up" % fn)
                out.extend(ids)
        k, per = 0, {}
        for bi, num, _, cnt in X["sdls"]:
            per.setdefault(X["blocks"][bi][0], []).extend(out[k:k + cnt]); k += cnt
        if k != X["n"] or len(out) != X["n"]: probs.append("counts do not add up")
        for b in BQ:
            raw = open(os.path.join(ROOT, b, "data.js"), "rb").read()
            if b not in X["src"]: probs.append("%s missing" % b); continue
            if hashlib.sha1(raw).hexdigest()[:10] != X["src"][b]: probs.append("%s/data.js changed since the index was built" % b)
            # a block with exams but no SDLs yet (em, peds) has no rows in the index
            if (per.get(b) or []) != list(BQ[b].keys()): probs.append("%s: ids differ from data.js" % b)
        extra = sorted(set(X["src"]) - set(BQ))
        if extra: probs.append("blocks not on the site: " + ",".join(extra))
        files = [os.path.join(ROOT, "resources", "qsearch.js")] + [os.path.join(ROOT, "resources", "qs", n) for n in names]
        big = ["%s %d" % (os.path.basename(f), os.path.getsize(f)) for f in files if os.path.isfile(f) and os.path.getsize(f) > 1500000]
        size = os.path.getsize(os.path.join(ROOT, "resources", "qsearch.js"))
        record(S, "qsearch.js: fresh (data.js hashes + ids match)", not probs,
               ("%d questions, manifest %d KB" % (X["n"], size // 1024)) if not probs else fmt_errs(probs, 4) + " — run python3 tools/build-search.py")
        record(S, "qsearch.js: at most 1.5 MB", not big, ("%d bytes" % size) if not big else ", ".join(big), warn=True)
    except Exception as e:
        record(S, "qsearch.js: fresh (data.js hashes + ids match)", False, "parse: %s" % e)
    try:
        import importlib.util
        spec = importlib.util.spec_from_file_location("build_search", os.path.join(HERE, "build-search.py"))
        bsearch = importlib.util.module_from_spec(spec); spec.loader.exec_module(bsearch)
        record(S, "question search: sample queries match before the split", True, bsearch.verify_queries())
    except Exception as e:
        record(S, "question search: sample queries match before the split", False, "%s" % e)

    # m66: the block pages load <block>/q/ (tools/build-split.py), built from data.js — fresh, and loaded by every page
    try:
        import importlib.util, pathlib
        spec = importlib.util.spec_from_file_location("build_split", os.path.join(HERE, "build-split.py"))
        bs = importlib.util.module_from_spec(spec); spec.loader.exec_module(bs)
        bs.ROOT = pathlib.Path(ROOT)
        probs, nparts = [], 0
        for b in bs.blocks():
            files = bs.plan(b); nparts += len(files) - 1
            probs += ["%s: %s" % (b, d) for d in bs.stale(b, files)[:3]]
        record(S, "split question files (q/): fresh from data.js", not probs,
               ("%d blocks, %d parts" % (len(bs.blocks()), nparts)) if not probs else fmt_errs(probs, 4) + " — run python3 -I tools/build-split.py")
        pages = [b for b in block_dirs() if 'src="q/manifest.js"' not in open(os.path.join(ROOT, b, "index.html"), encoding="utf-8").read()]
        record(S, "block pages load q/manifest.js (not data.js)", not pages, ",".join(pages))
    except Exception as e:
        record(S, "split question files (q/): fresh from data.js", False, "%s" % e)

    # sw.js CORE
    try:
        sw = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
        core = re.findall(r"'([^']+)'", re.search(r"const CORE = \[(.*?)\];", sw, re.S).group(1))
        miss = [c for c in core if c != "./" and not os.path.isfile(os.path.join(ROOT, c))]
        record(S, "sw.js CORE files exist", not miss, ("%d files" % len(core)) if not miss else ",".join(miss))
    except Exception as e:
        record(S, "sw.js CORE files exist", False, str(e))
    return BQ, QS


# ─────────────────────────────────────────────────────────── in-page helper
INIT_JS = r"""
(() => {
  const T = window.__navT = [];
  const wrap = f => function () { T.push(performance.now()); return f.apply(this, arguments); };
  try { history.replaceState = wrap(history.replaceState); history.pushState = wrap(history.pushState); } catch (e) {}
  const E = window.__errs = [];
  addEventListener('error', e => { if (e && e.message) E.push('error: ' + e.message + ' @' + (e.filename || '') + ':' + (e.lineno || '')); });
  addEventListener('unhandledrejection', e => E.push('unhandled rejection: ' + (e.reason && (e.reason.stack || e.reason.message) || e.reason)));
  const ce = console.error.bind(console);
  console.error = function () { try { E.push('console.error: ' + [...arguments].map(a => a && a.stack || String(a)).join(' ')); } catch (e) {} return ce.apply(console, arguments); };
  window.__printed = 0; window.print = () => { window.__printed++; };
  window.open = () => null;           // "Quiz me" and links that open new tabs: not under test here
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const frame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
  window.__T = {
    sleep, frame,
    takeErrs() { return E.splice(0); },
    async budget(max) { max = max || 150;      // Chrome: <= 200 history changes / 10 s per tab
      for (;;) { const now = performance.now(); while (T.length && T[0] < now - 10500) T.shift();
        if (T.length < max) return T.length; await sleep(100); } },
    async until(fn, ms) { const t0 = performance.now();
      while (performance.now() - t0 < (ms || 8000)) { try { const v = fn(); if (v) return v; } catch (e) {} await sleep(25); }
      try { return fn(); } catch (e) { return null; } },
    click(sel) { const el = typeof sel === 'string' ? document.querySelector(sel) : sel; if (!el) return false;
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); return true; },
    q(sel) { return document.querySelector(sel); },
    dynChip(key) { return document.querySelector('[data-dyn="' + key.replace(/"/g, '\\"') + '"]'); },
    readoutsShown() { return document.querySelectorAll('.dyn-ro, .ds-r').length; },
    // a11y (m56): page overflow, unnamed controls, tiny tap targets (phone) — visible elements only
    a11y(scope) {
      const root = scope ? document.querySelector(scope) || document.body : document.body, W = innerWidth;
      const vis = e => { if (!e.getClientRects().length) return false; for (let x = e; x && x.nodeType === 1; x = x.parentElement) {
        const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0 || x.hidden) return false;
        if (x.getAttribute('aria-hidden') === 'true') return false; } return true; };
      const nm = e => (e.getAttribute('aria-label') || '').trim() || (e.getAttribute('aria-labelledby') && (document.getElementById(e.getAttribute('aria-labelledby')) || {}).textContent || '').trim()
        || (e.labels && [...e.labels].map(l => l.textContent).join('').trim()) || (e.innerText || e.textContent || '').trim() || (e.title || '').trim() || (e.placeholder || '').trim()
        || (e.querySelector && ((e.querySelector('img[alt]') || {}).alt || '')).trim();
      const els = [...root.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab],[role=menuitemradio]')].filter(vis);
      const sig = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ((e.getAttribute('class') || '').trim() ? '.' + e.getAttribute('class').trim().split(/\s+/)[0] : '');
      const tiny = els.filter(e => { if (e.closest('svg')) return false; const r = e.getBoundingClientRect(); const inl = e.tagName === 'A' && getComputedStyle(e).display === 'inline';
        return !inl && r.width > 0 && (r.width < 24 || r.height < 24); }).map(sig);
      return { docW: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), W,
               unnamed: [...new Set(els.filter(e => !nm(e)).map(sig))].slice(0, 8), tiny: [...new Set(tiny)].slice(0, 8) };
    },
  };
})();
"""

ATLAS_OPEN_JS = r"""
(async (v) => {
  await __T.budget(); __navT.push(performance.now());
  const t0 = performance.now(), kit = MAPS[v].art === 'kit';
  location.hash = v;
  const ok = await __T.until(() => state.view === v && (!kit || (window.DYNDATA && DYNDATA[v] && MAPS[v].dyn && !MAPS[v].dyn.lazy) || DYNFAIL[v]), 10000);
  await __T.frame();
  const d = kit ? MAPS[v].dyn : null;
  return { view: state.view, ok: !!ok, kit, ms: Math.round(performance.now() - t0), n: svg.querySelectorAll('*').length,
           fail: kit ? !!DYNFAIL[v] : false, lazy: kit ? !!(d && d.lazy) : false, readouts: d ? (d.readouts || []).length : 0,
           shown: __T.readoutsShown(), errs: __T.takeErrs() };
})(%s)
"""

ATLAS_SWITCHES_JS = r"""
(async (v) => {
  const d = MAPS[v].dyn, out = [], sws = d.switches || []; let clicks = 0;
  const want = (d.readouts || []).length;
  const tryKey = async (key, check) => {
    await __T.budget();
    const el = __T.dynChip(key);
    if (!el) { out.push([key, 'chip not on the page']); return; }
    __T.click(el); __navT.push(performance.now()); clicks++;
    await __T.frame();
    const e = __T.takeErrs(); if (e.length) out.push([key, 'errors: ' + e.slice(0, 2).join(' | ')]);
    const c = check(); if (c) out.push([key, c]);
    if (want && !__T.readoutsShown()) out.push([key, 'readouts row missing (' + want + ' readouts)']);
  };
  for (const s of sws) {
    if (!s.type || s.type === 'toggle') {
      const before = !!DYN[v].sw[s.id];
      await tryKey('t:' + s.id, () => !!DYN[v].sw[s.id] === before ? 'toggle did not flip' : '');
      await tryKey('t:' + s.id, () => !!DYN[v].sw[s.id] !== before ? 'toggle did not flip back' : '');
    } else {
      for (const o of s.options || []) {
        // a "one" switch: tapping the option that is already on (its default) turns it off; "steps" always selects
        const want = s.type === 'one' && DYN[v].sw[s.id] === o[0] ? '' : o[0];
        await tryKey('o:' + s.id + ':' + o[0], () => DYN[v].sw[s.id] !== want ? 'state is ' + JSON.stringify(DYN[v].sw[s.id]) + ', expected ' + JSON.stringify(want) : '');
      }
    }
  }
  return { clicks, problems: out };
})(%s)
"""


def add_init(p):
    p.cmd("Page.addScriptToEvaluateOnNewDocument", source=INIT_JS)


# ─────────────────────────────────────────────────────────── browser sections
class Ctx:
    def __init__(self, args, server, browser):
        self.args, self.server, self.browser = args, server, browser
        self.shots = args.shots

    def page(self, isolated=False):
        a = self.args
        w, h = a.vp
        p = self.browser.page(w=w, h=h, mobile=a.mobile, dark=a.dark, isolated=isolated)
        add_init(p)
        if a.dark:   # the site's own ◐ choice ('mla-theme'): prefers-color-scheme alone leaves the hub and the blocks light
            p.cmd("Page.addScriptToEvaluateOnNewDocument", source="try{localStorage.setItem('mla-theme','dark')}catch(e){}")
        return p

    def shot(self, p, name):
        if not self.shots: return
        try: p.shot(os.path.join(self.shots, re.sub(r"[^\w.-]+", "_", name) + ".png"))
        except Exception: pass


def test_hub(C):
    S, t0 = "hub", time.time()
    p = C.page()
    try:
        p.goto(C.server.base + "index.html")
        r = p.wait("""(()=>{ const s=document.querySelectorAll('#systems .sys').length; if(!s) return null;
          const tn=document.getElementById('tileNew'), tm=document.getElementById('tileMoving');
          return {sys:s, newHidden:tn?tn.hidden:null, newCount:(document.getElementById('newCount')||{}).textContent||'',
            moving:!!tm, movingStat:(document.getElementById('movingStat')||{}).textContent||'', movingHref:tm?tm.getAttribute('href'):'',
            blocks:[...document.querySelectorAll('#blocks a')].map(a=>a.getAttribute('href')).filter(h=>/\\/index\\.html$/.test(h||'')),
            lede:(document.getElementById('heroLede')||{}).textContent||''}; })()""", timeout=15)
        time.sleep(0.8)
        record(S, "loads, systems render", r["sys"] >= 5, "%d systems · %s" % (r["sys"], r["lede"][:80]), time.time() - t0)
        record(S, "New-in-the-atlas tile", r["newHidden"] is False and bool(r["newCount"].strip()), r["newCount"])
        record(S, "Moving-map mix tile", r["moving"] and "quiz/moving" in r["movingHref"] and bool(re.search(r"\d+ moving maps", r["movingStat"])),
               r["movingStat"][:100])
        exp = block_dirs()
        got = sorted(set(h.split("/")[0] for h in r["blocks"]))
        record(S, "block links", set(exp) <= set(got), "%d linked" % len(got) + ("" if set(exp) <= set(got) else "; missing " + ",".join(sorted(set(exp) - set(got)))))
        C.shot(p, "hub")
        a11y_checks(C, p, "hub", "hub")
        # Hub progress summary (#statsCard): hidden with 0 attempts, populates when attempts exist
        p2 = C.page(isolated=True)
        try:
            p2.goto(C.server.base + "index.html")
            p2.wait("document.getElementById('statsCard') && document.querySelectorAll('#systems .sys').length", timeout=15)
            empty_hidden = p2.js("document.getElementById('statsCard').hidden")
            p2.js("""(()=>{ const now=Date.now();
              localStorage.setItem('gastro_attempts_v1', JSON.stringify([
                {id:'q1', correct:true, ts:now}, {id:'q2', correct:false, ts:now}, {id:'q3', correct:true, ts:now-86400000}
              ])); return 1; })()""")
            p2.goto(C.server.base + "index.html")
            st = p2.wait("""(()=>{ const c=document.getElementById('statsCard');
              return c && !c.hidden ? {t:document.getElementById('statsTitle').textContent, g:document.getElementById('statsGrid').innerText} : null; })()""", timeout=15)
            record(S, "hub progress summary card", empty_hidden is True and st and "3 unique answered" in st["t"] and "67% right" in st["t"] and "2 days" in st["g"],
                   json.dumps(st) if st else "hidden")
        finally:
            p2.close()
        # Live Session, Sacral OMM Explorer & Cardiac Axis: shared hub header, zero console errors, zero overflow
        for label, path, ready, extra in [
            ("live.html", "live.html", "!!document.querySelector('#liveRoot [data-view]') || !!document.getElementById('hostBtn')", "!!document.querySelector('.topbar .hub-nav') && !!document.getElementById('themeToggle')"),
            ("sacral-omm-explorer.html", "resources/sacral-omm-explorer.html", "typeof THREE==='object' && !!document.querySelector('#canvas-wrap canvas')", "(()=>{ document.querySelector('.preset-btn[data-p=\"lol\"]').click(); return /Left-on-left/.test(document.getElementById('findings-panel').textContent); })()"),
            ("cardiac-axis.html", "resources/cardiac-axis.html", "!!document.querySelector('#dialMount svg') && document.querySelectorAll('#leadGrid .ax-lead').length===6", "!!document.querySelector('.topbar .hub-nav a[href=\"study.html\"]') && !!document.getElementById('themeToggle')")
        ]:
            px = C.page(isolated=True)
            try:
                px.goto(C.server.base + path)
                ok = px.wait(ready + " && (" + extra + ")", timeout=15)
                errs_x = px.take_errors()
                record(S, "%s: hub shell + renders cleanly" % label, bool(ok) and not errs_x, fmt_errs(errs_x))
                a11y_checks(C, px, S, label, ring=False)
            finally:
                px.close()
        # sync.js: notes, highlights, exam dates, and Study Lab keys merge and pack for syncs/{PIN}_study
        sync_ok = p.js("""(()=>{
          const si = window.__syncInternals;
          if (!si || !si.mergeBlobs || !si.cloudStudyBlob) return false;
          const a = {
            gastro_notes_v1: JSON.stringify({q1: 'short', q2: 'only A'}),
            gastro_highlights_v1: JSON.stringify({q1: [[0, 4]]}),
            'study-favorites': JSON.stringify(['map:pheo']),
            'study-confusions': JSON.stringify({'a/b': 2}),
            'qhub-examdates': JSON.stringify({'gastro:1': '2027-01-10'})
          };
          const b = {
            gastro_notes_v1: JSON.stringify({q1: 'much longer note', q3: 'only B'}),
            gastro_highlights_v1: JSON.stringify({q1: [[2, 8]], q3: [[1, 3]]}),
            'study-favorites': JSON.stringify(['wiggers', 'map:pheo']),
            'study-confusions': JSON.stringify({'a/b': 4, 'c/d': 1}),
            'qhub-examdates': JSON.stringify({'nephro:1': '2027-02-01'})
          };
          const m = si.mergeBlobs(a, b);
          const notes = JSON.parse(m.gastro_notes_v1 || '{}');
          const hl = JSON.parse(m.gastro_highlights_v1 || '{}');
          const fav = JSON.parse(m['study-favorites'] || '[]');
          const conf = JSON.parse(m['study-confusions'] || '{}');
          const dates = JSON.parse(m['qhub-examdates'] || '{}');
          const packed = JSON.parse(si.cloudStudyBlob(m) || '{}');
          return notes.q1 === 'much longer note' && notes.q2 === 'only A' && notes.q3 === 'only B'
            && JSON.stringify(hl.q1) === '[[0,8]]' && JSON.stringify(hl.q3) === '[[1,3]]'
            && fav.length === 2 && conf['a/b'] === 4 && conf['c/d'] === 1
            && dates['gastro:1'] === '2027-01-10' && dates['nephro:1'] === '2027-02-01'
            && !!packed.gastro_notes_v1 && !!packed['study-favorites'];
        })()""")
        record(S, "sync.js: merges notes, highlights, exam dates, and Study Lab state", bool(sync_ok))
        errs = p.take_errors()
        record(S, "no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "hub run", False, "%s" % e)
    finally:
        p.close()


def test_qsearch(C):
    """m66: the hub's question search — "pheochromocytoma" in the hero box gives a Questions group; "All N" opens the panel
    with matches from >= 2 blocks, marked; a result opens that very question in its block (#q/<id>) without touching
    "Continue where you left off"; its back link returns to the panel, results still there."""
    S, t0 = "hub", time.time()
    # Other block tests update qhub-last concurrently. Keep this sentinel private.
    p = C.page(isolated=True)
    try:
        p.goto(C.server.base + "index.html")
        p.wait("document.getElementById('hubQ') && window.HUB_QSEARCH", timeout=15)
        p.js("localStorage.setItem('qhub-last', JSON.stringify({dir:'sentinel', hash:'#x', label:'sentinel', at:1})); sessionStorage.removeItem('qhub-qsearch')")
        early = p.js("[...performance.getEntriesByType('resource')].map(r=>new URL(r.name).pathname).filter(n=>/qsearch|\\/qs\\//.test(n))")
        record(S, "question search: hub does not download the index on load", not early, ",".join(early or []))
        p.js("document.getElementById('hubQ').focus()")
        time.sleep(0.4)
        focused = p.js("[...performance.getEntriesByType('resource')].map(r=>new URL(r.name).pathname).filter(n=>/qsearch|\\/qs\\//.test(n))")
        record(S, "question search: focusing the box does not download the index", not focused, ",".join(focused or []))
        p.cmd("Input.insertText", text="pheochromocytoma")
        d = p.wait("""(()=>{ const g=[...document.querySelectorAll('#hubResults .sgroup')].map(x=>x.textContent);
          const all=document.querySelector('#hubResults [data-qs-all]'); return all&&g.includes('Questions')?{g:g, all:all.textContent}:null; })()""", timeout=20)
        record(S, "question search: Questions group in the hero list", True, "%s · %s" % (", ".join(d["g"]), d["all"][:60]))
        C.shot(p, "hub-qsearch-list")
        p.js("__T.click('#hubResults [data-qs-all]')")
        r = p.wait("""(()=>{ const hs=[...document.querySelectorAll('#qsearch .qs-hit')]; if(!hs.length||document.getElementById('qsearch').hidden) return null;
          const blocks=[...new Set(hs.map(a=>a.getAttribute('href').split('/')[0]))];
          return {n:hs.length, blocks:blocks, marks:document.querySelectorAll('#qsearch mark.qs-m').length, sum:document.getElementById('qsSum').textContent,
            heads:document.querySelectorAll('#qsearch .qs-block h3').length, focus:(document.activeElement||{}).id||'', hash:location.hash,
            first:{href:hs[0].getAttribute('href'), id:hs[0].dataset.id, snip:hs[0].querySelector('.qs-snip').textContent}}; })()""", timeout=15)
        record(S, "question search: pheochromocytoma → results from >= 2 blocks", len(r["blocks"]) >= 2 and r["marks"] > 0,
               "%s · %d shown · blocks %s · %d marked" % (r["sum"], r["n"], ",".join(r["blocks"]), r["marks"]))
        record(S, "question search: panel focus + #qsearch", r["focus"] == "qsH" and r["hash"] == "#qsearch", "focus %s, hash %s" % (r["focus"], r["hash"]))
        # m67: the panel's "In the Lesion Atlas" row — the pheochromocytoma card, linking into the atlas
        a = p.wait("""(()=>{ const as=[...document.querySelectorAll('#qsAtlas .qs-atl-a')]; return as.length&&!document.getElementById('qsAtlas').hidden?
          as.map(x=>[x.querySelector('b').textContent, x.getAttribute('href')]):null; })()""", timeout=20)
        record(S, "question search: In the Lesion Atlas row", any("pheochromocytoma" in t.lower() and h.startswith("resources/metabolic-atlas.html#") for t, h in a),
               " · ".join("%s → %s" % (t, h.split("#")[-1]) for t, h in a))
        # keyboard: Down from the box goes to the first result
        p.js("document.getElementById('qsQ').focus()")
        p.cmd("Input.dispatchKeyEvent", type="keyDown", key="ArrowDown", code="ArrowDown", windowsVirtualKeyCode=40)
        p.cmd("Input.dispatchKeyEvent", type="keyUp", key="ArrowDown", code="ArrowDown", windowsVirtualKeyCode=40)
        kb = p.js("(document.activeElement||{}).className||''")
        record(S, "question search: arrow key reaches the results", "qs-hit" in kb, kb)
        C.shot(p, "hub-qsearch")
        a11y_checks(C, p, S, "question search", ring=False)
        errs = p.take_errors(); record(S, "question search: no console errors", not errs, fmt_errs(errs))
        # a result opens that question in its block
        block, qid = r["first"]["href"].split("/")[0], r["first"]["id"]
        p.js("__T.click('#qsearch .qs-hit')")
        o = p.wait("""(()=>{ if(location.pathname.indexOf('/%s/')<0||typeof session==='undefined'||!session||!session.questions) return null;
          const st=document.querySelector('.q-stem'); if(!st) return null;
          return {id:session.questions[session.index].id, n:session.questions.length, mode:session.mode, stem:st.textContent,
            back:(document.getElementById('backHome')||{}).textContent||'', hash:location.hash, last:localStorage.getItem('qhub-last')}; })()""" % block, timeout=20)
        snip = r["first"]["snip"].rstrip("…").strip()
        record(S, "question search: a result opens that question in its block", o["id"] == qid and o["n"] == 1 and o["stem"].startswith(snip[:40]),
               "%s/%s · %s · %s" % (block, o["id"], o["hash"], o["stem"][:50]))
        record(S, "question search: Continue-where-you-left-off untouched", "sentinel" in (o["last"] or ""), (o["last"] or "")[:60])
        C.shot(p, "hub-qsearch-opened")
        errs = p.take_errors(); record(S, "question search: opened question, no console errors", not errs, fmt_errs(errs))
        p.js("__T.click('#backHome')")
        b = p.wait("""(()=>{ const pn=document.getElementById('qsearch'); if(!pn||pn.hidden) return null; const hs=document.querySelectorAll('#qsearch .qs-hit');
          return hs.length?{n:hs.length, q:document.getElementById('qsQ').value, focus:(document.activeElement||{}).dataset?document.activeElement.dataset.id||'':''}:null; })()""", timeout=20)
        record(S, "question search: back link returns to the results", b["q"] == "pheochromocytoma" and b["n"] == r["n"] and b["focus"] == qid, "%d results, focus on %s" % (b["n"], b["focus"] or "-"))
        # Later-explanation search: a term appearing only after the first sentence still matches
        p.js("(()=>{ const qi=document.getElementById('qsQ'); qi.value='abacavir'; qi.dispatchEvent(new Event('input',{bubbles:true})); return 1; })()")
        later = p.wait("""(()=>{ const hs=[...document.querySelectorAll('#qsearch .qs-hit')];
          return hs.some(a=>a.getAttribute('href')==='gastro/index.html#q/sdl38_q09') ? hs.map(a=>a.getAttribute('href')) : null; })()""", timeout=15)
        record(S, "question search: later-explanation match", bool(later), ", ".join((later or [])[:3]))
        errs = p.take_errors(); record(S, "question search: back, no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "question search run", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()
    record(S, "total", True, "", time.time() - t0)


def a11y_checks(C, p, S, label, ring=True):
    """m56: no sideways scroll, every control named, a visible focus ring on the first Tab stops; on --phone tiny targets WARN."""
    try:
        a = p.js("__T.a11y()")
        record(S, "a11y %s: no sideways scroll" % label, a["docW"] <= a["W"] + 1, "%d px wide at %d" % (a["docW"], a["W"]))
        record(S, "a11y %s: every control has a name" % label, not a["unnamed"], ", ".join(a["unnamed"]))
        if C.args.mobile and a["tiny"]:
            record(S, "a11y %s: tap targets >= 24 px" % label, False, ", ".join(a["tiny"]), warn=True)
        if ring:
            p.js("document.activeElement && document.activeElement.blur && document.activeElement.blur()")
            bad = []
            for _ in range(6):
                p.cmd("Input.dispatchKeyEvent", type="keyDown", key="Tab", code="Tab", windowsVirtualKeyCode=9)
                p.cmd("Input.dispatchKeyEvent", type="keyUp", key="Tab", code="Tab", windowsVirtualKeyCode=9)
                r = p.js("""(()=>{ const e=document.activeElement; if(!e||e===document.body) return null; const c=getComputedStyle(e);
                  return {s:e.tagName.toLowerCase()+(e.id?'#'+e.id:''), ok:(c.outlineStyle!=='none'&&parseFloat(c.outlineWidth)>0)||c.boxShadow!=='none'}; })()""")
                if r and not r["ok"]: bad.append(r["s"])
            record(S, "a11y %s: Tab shows a focus ring" % label, not bad, ", ".join(bad))
    except Exception as e:
        record(S, "a11y %s" % label, False, "%s" % e)


def pick_targets(block, BQ, QS):
    """An SDL to practice in: prefer one holding a question with a See-it-move state."""
    bi = QS["blocks"].index(block) if QS and block in QS.get("blocks", []) else -1
    states = (QS or {}).get("q", {}).get(str(bi), {}) if bi >= 0 else {}
    return list(states.keys())


def test_block(C, block, BQ, QS):
    S, t0 = "block:" + block, time.time()
    p = C.page()
    stepname = "load"
    try:
        p.goto(C.server.base + block + "/index.html")
        r = p.wait("""(()=>{ if(typeof DATA==='undefined'||!DATA) return null; const n=document.querySelectorAll('.exam-card').length;
          return n?{cards:n, exams:DATA.exams.length, withQ:DATA.exams.filter(e=>e.sdls.some(s=>s.questions.length)).length}:null; })()""", timeout=20)
        record(S, "exam list renders", r["cards"] >= max(1, r["withQ"]), "%d exam cards (%d exams, %d with questions)" % (r["cards"], r["exams"], r["withQ"]))
        qs = p.js("[...performance.getEntriesByType('resource')].map(r=>new URL(r.name).pathname).filter(n=>/qsearch|\\/qs\\//.test(n))")
        record(S, "question search data not downloaded", not qs, ",".join(qs or []))
        errs = p.take_errors(); record(S, "home: no console errors", not errs, fmt_errs(errs))
        a11y_checks(C, p, S, "home")

        # the page's own card links (shared/app.js atlasLinksFor) agree with the built atlas-qlinks.js (build-atlas.py)
        stepname = "links"
        QL = js_json(os.path.join(ROOT, "resources", "atlas-qlinks.js"), "window.ATLAS_QLINKS=")
        bi = [b[0] for b in QL["blocks"]].index(block) if block in [b[0] for b in QL["blocks"]] else -1
        exp = {}
        for cid, v in QL["cards"].items():
            for b, ids in v:
                if b == bi:
                    for q in ids: exp.setdefault(q, []).append(cid)
        p.wait("typeof ATLAS_INDEX!=='undefined' && ATLAS_INDEX && ATLAS_INDEX.length", timeout=20)
        src = p.js("""[...document.scripts].map(s=>s.src).filter(x=>/atlas-terms\\.js$/.test(x)).map(x=>new URL(x).pathname)""")
        record(S, "atlas terms: the block's own slice (q/atlas-terms.js) is what loaded", src == ["/%s/q/atlas-terms.js" % block], ", ".join(src or []))
        p.js("loadAllQuestions().then(() => 1)", timeout=30)   # m66: every question part in (the page itself loads them in the background)
        got = p.js("""(()=>{ const o={}; for(const e of DATA.exams) for(const s of e.sdls) for(const q of s.questions){
            const c=atlasLinksFor(q).map(c=>c.id); if(c.length) o[q.id]=c; } return o; })()""")
        bad = sorted(q for q in set(exp) | set(got) if sorted(exp.get(q, [])) != sorted(got.get(q, [])))
        record(S, "card links: page = build", not bad, "%d questions linked" % len(got) if not bad else
               "%d differ, e.g. %s" % (len(bad), "; ".join("%s page %s build %s" % (q, got.get(q), exp.get(q)) for q in bad[:3])))

        # SDL to practice: one holding a question with a state (See it move), else the first with questions
        state_ids = pick_targets(block, BQ, QS)
        pick = p.js("""((ids)=>{ const set=new Set(ids);
          for(const e of DATA.exams) for(const s of e.sdls){ const q=s.questions.find(q=>set.has(q.id)&&!q.batch||set.has(q.id)&&q.batch<=2);
            if(q) return {sdl:s.sdlNumber, exam:e.examNumber, target:q.id}; }
          for(const e of DATA.exams) for(const s of e.sdls) if(s.questions.length) return {sdl:s.sdlNumber, exam:e.examNumber, target:null};
          return null; })(%s)""" % json.dumps(state_ids))
        if not pick:
            # a block shell with no questions yet (e.g. geriatrics, "coming soon" on the hub) has nothing to practice
            empty = p.js("DATA.exams.every(e=>e.sdls.every(s=>!s.questions.length))")
            record(S, "practice", bool(empty), "block has no questions yet (coming soon): skipped" if empty else "no SDL with questions"); return
        sdl, exam, target = pick["sdl"], pick["exam"], pick["target"]

        stepname = "practice"
        p.js("location.hash='practice/%d/all'" % sdl)
        p.wait("typeof session!=='undefined' && session && session.mode==='practice' && document.querySelectorAll('.choice[data-letter]').length", timeout=15)
        info = p.js("""(()=>{ const t=%s; const i=t?session.questions.findIndex(q=>q.id===t):-1;
            return {n:session.questions.length, ti:i, first:session.questions[0].id}; })()""" % json.dumps(target))
        # right answer on a question that isn't the target
        right_i = 0 if info["ti"] != 0 else (1 if info["n"] > 1 else 0)
        wrong_i = info["ti"] if info["ti"] >= 0 else (1 if info["n"] > 1 else 0)

        ANSWER = """(async (idx, right) => {
          if (session.index !== idx) { session.index = idx; session.pendingLetter = null; renderPracticeQuestion(); }
          const q = session.questions[idx];
          const letter = right ? q.correct : ['A','B','C','D','E'].find(l => l !== q.correct && q.choices[l]);
          if (!__T.click('.choice[data-letter="' + letter + '"]')) return {err: 'choice ' + letter + ' not clickable'};
          const conf = await __T.until(() => document.getElementById('confConfident'), 3000);
          if (!conf) return {err: 'confidence prompt missing'};
          __T.click(conf);
          const fb = await __T.until(() => document.querySelector('.feedback-banner'), 3000);
          const ex = document.querySelector('.info-block.explanation');
          return {id: q.id, banner: fb ? fb.className : '', bannerText: fb ? fb.textContent.trim() : '',
                  expl: ex ? ex.textContent.replace(/^Explanation/, '').trim().length : 0,
                  rendered: [...document.querySelectorAll('.choice[data-letter]')].map(b => b.dataset.letter + ':' + b.textContent.replace(/^\\s*[A-E]/, '').trim().length)};
        })(%d, %s)"""
        a = p.js(ANSWER % (right_i, "true"), timeout=30)
        ok = not a.get("err") and "correct" in a["banner"].split() and a["expl"] > 0
        record(S, "SDL %d: right answer + explanation" % sdl, ok, a.get("err") or "%s · %s · explanation %d chars" % (a["id"], a["bannerText"][:30], a["expl"]))
        a2 = p.js(ANSWER % (wrong_i, "false"), timeout=30)
        ok = not a2.get("err") and "incorrect" in a2["banner"].split() and a2["expl"] > 0
        record(S, "SDL %d: wrong answer + explanation" % sdl, ok, a2.get("err") or "%s · %s" % (a2["id"], a2["bannerText"][:50]))
        empty = [x for x in (a2.get("rendered") or []) if x.endswith(":0")]
        record(S, "SDL %d: no blank choice buttons" % sdl, not empty, ",".join(empty))
        if target and a2.get("id") == target:
            st = QS["q"][str(QS["blocks"].index(block))][target]
            try:
                href = p.wait("""(()=>{ const a=document.querySelector('.atlas-move-cta.has-state'); return a&&a.getAttribute('href'); })()""", timeout=12)
                want = "#%s/~%s:%s" % (st[0], st[1], st[2])
                record(S, "See it move on the miss", want in href, href[-80:])
            except CDPError as e:
                have = p.js("(()=>{const a=document.querySelector('.atlas-move-cta');return a?a.outerHTML.slice(0,200):(document.querySelector('.amc-slot')?'empty .amc-slot':'no .amc-slot')})()")
                record(S, "See it move on the miss", False, "no state CTA for %s → %s after 12 s (%s)" % (target, st, have))
        else:
            record(S, "See it move on the miss", True, "no question with a state in this block — skipped", warn=not state_ids)
        C.shot(p, "%s-practice-miss" % block)
        q11 = p.js("""(()=>{ const c=[...document.querySelectorAll('.choice[data-letter]')]; return {h:!!document.querySelector('.a11y-qh'),
          live:!!document.getElementById('a11yLive'), st:document.querySelectorAll('.a11y-st').length,
          pressed:c.filter(b=>!b.disabled).every(b=>b.hasAttribute('aria-pressed'))}; })()""")
        record(S, "a11y: question heading, live region, answer status for screen readers", q11["h"] and q11["live"] and q11["st"] >= 1 and q11["pressed"], json.dumps(q11))
        a11y_checks(C, p, S, "practice", ring=False)
        errs = p.take_errors(); record(S, "practice: no console errors", not errs, fmt_errs(errs))

        for route, sel, need in (("sdlwrong/%d" % sdl, ".info-block.explanation", 1), ("examwrong/%d" % exam, ".info-block.explanation", 1),
                                 ("spaced", "h1, h2", 1)):
            stepname = route
            p.js("location.hash=%s" % json.dumps(route))
            try:
                n = p.wait("""(()=>{ if(!main||!main.innerHTML||main.querySelector('.loading')) return 0; const n=main.querySelectorAll(%s).length; return n>=%d?n:0; })()""" % (json.dumps(sel), need), timeout=12)
                head = p.js("(()=>{const h=main.querySelector('h1,h2,.subtitle');return h?h.textContent.trim().slice(0,70):''})()")
                time.sleep(0.3)
                errs = p.take_errors()
                record(S, "#%s renders" % route, not errs, ("%d × %s · %s" % (n, sel, head)) if not errs else fmt_errs(errs))
            except CDPError as e:
                txt = p.js("main.innerText.slice(0,160)")
                record(S, "#%s renders" % route, False, "expected %s: %s" % (sel, txt.replace("\n", " ")))
            C.shot(p, "%s-%s" % (block, route.replace("/", "-")))
            a11y_checks(C, p, S, "#" + route, ring=False)
    except Exception as e:
        record(S, "run (%s)" % stepname, False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()
    record(S, "total", True, "", time.time() - t0)


# m66 "Why not your answer": a question whose explanation answers each wrong option in its own sentence
WHYNOT_Q = ("psych", 21, "sdl21_q19", "A", "Buspirone's delayed multi-week onset")


def test_whynot(C):
    """m66: answering a known question wrong marks the explanation sentence that answers the picked option (with its
    "Why not your answer" label); answering it right marks nothing; #sdlwrong marks the same sentence."""
    block, sdl, qid, wrong, want = WHYNOT_Q
    S, t0 = "block:" + block, time.time()
    p = C.page()
    try:
        p.goto(C.server.base + block + "/index.html")
        p.wait("typeof DATA!=='undefined' && DATA && document.querySelectorAll('.exam-card').length", timeout=20)
        # m66: until every part is in, the matcher weighs words over the questions loaded so far — test it on the whole block
        p.js("loadAllQuestions().then(() => 1)", timeout=30)
        # m67: a hand-checked label (q.whyNot, batches/m67/apply_whynot.py) marks the sentence it names
        lab = p.js("""(()=>{ let n=0, ok=0, bad=[];
          DATA.exams.forEach(e=>e.sdls.forEach(s=>s.questions.forEach(q=>{ if(!q.whyNot) return;
            Object.keys(q.whyNot).forEach(L=>{ n++; const h=explanationHtml(q, L), m=h.match(/<mark class="whynot">([\\s\\S]*?)<\\/mark>/);
              const t=m ? m[1].replace(/<span class="whynot-tag">[^<]*<\\/span>\\s*/, '') : '';
              if (t.startsWith(escapeHtml(q.whyNot[L]))) ok++; else if (bad.length<3) bad.push(q.id+' '+L); }); })));
          return {n, ok, bad}; })()""", timeout=30)
        record(S, "why not your answer: every hand-checked label marks its sentence", lab["n"] > 0 and lab["ok"] == lab["n"],
               "%d/%d labels%s" % (lab["ok"], lab["n"], (" · " + ", ".join(lab["bad"])) if lab["bad"] else ""))
        RUN = """(async (qid, letter) => {
          const ok = await __T.until(() => typeof session!=='undefined' && session && session.mode==='practice'
            && document.querySelectorAll('.choice[data-letter]').length, 8000);
          if (!ok) return {err: 'practice did not start'};
          const i = session.questions.findIndex(q => q.id === qid);
          if (i < 0) return {err: qid + ' not in the session'};
          if (letter === 'KEY') letter = session.questions[i].correct;
          session.index = i; session.pendingLetter = null; renderPracticeQuestion();
          if (!__T.click('.choice[data-letter="' + letter + '"]')) return {err: 'choice ' + letter + ' not clickable'};
          const conf = await __T.until(() => document.getElementById('confConfident'), 3000);
          if (!conf) return {err: 'confidence prompt missing'};
          __T.click(conf);
          const fb = await __T.until(() => document.querySelector('.feedback-banner'), 3000);
          const m = document.querySelector('.info-block.explanation mark.whynot');
          return {banner: fb ? fb.className : '', marks: document.querySelectorAll('mark.whynot').length,
                  tag: m && m.querySelector('.whynot-tag') ? m.querySelector('.whynot-tag').textContent.trim() : '',
                  text: m ? m.textContent.replace(/^\\s*Why not your answer\\s*/, '').trim() : ''};
        })(%s, %s)"""
        p.js("location.hash='practice/%d/all/new'" % sdl)
        a = p.js(RUN % (json.dumps(qid), json.dumps(wrong)), timeout=30)
        ok = not a.get("err") and "incorrect" in a["banner"].split() and a["marks"] == 1 \
            and a["tag"] == "Why not your answer" and a["text"].startswith(want)
        record(S, "why not your answer: a miss marks the sentence for the pick", ok, a.get("err") or "%s %s → %s · “%s”" % (qid, wrong, a["tag"], a["text"][:70]))
        C.shot(p, "%s-whynot" % block)
        p.js("location.hash='sdlwrong/%d'" % sdl)
        try:
            t = p.wait("""(()=>{ const m=[...main.querySelectorAll('.missed-item')].map(x=>x.querySelector('mark.whynot')).filter(Boolean);
              return m.length ? m.map(x=>x.textContent).join(' | ') : null; })()""", timeout=12)
            record(S, "why not your answer: #sdlwrong marks it too", want in t, t[:90])
        except CDPError:
            record(S, "why not your answer: #sdlwrong marks it too", False, "no mark in the missed list")
        p.js("location.hash='practice/%d/all/new'" % sdl)
        time.sleep(0.3)
        r = p.js(RUN % (json.dumps(qid), json.dumps("KEY")), timeout=30)
        ok = not r.get("err") and "correct" in r["banner"].split() and r["marks"] == 0
        record(S, "why not your answer: a right answer marks nothing", ok, r.get("err") or "%d marks" % r["marks"])
        errs = p.take_errors(); record(S, "why not your answer: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "why not your answer (run)", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()


WEAK_BLOCK = "pulm"


def test_weakspots(C):
    """m67: the hub's Weak spots card — 3 misses on one pulm objective (seeded attempt log) list it first with 0/3; its
    row opens <block>#obj/<sdl>/<objective>, a review run of exactly that objective's questions; the block home's
    Weak-spots mix (#weakmix) runs the same objective with the 3 misses first. The log is put back."""
    S, t0 = "hub", time.time()
    block = WEAK_BLOCK
    M = js_json(os.path.join(ROOT, block, "q", "manifest.js"), "window.QUIZ_MANIFEST=")
    pick = None
    for e in M["exams"]:
        for sd in e["sdls"]:
            by = {}
            for q in sd["questions"]: by.setdefault(q.get("objective"), []).append(q["id"])
            for o, ids in by.items():
                if o is not None and len(ids) >= 3 and not pick: pick = (sd["sdlNumber"], o, ids, (sd.get("objLabels") or {}).get(str(o), ""))
    p = C.page()
    try:
        sdl, obj, ids, label = pick
        p.goto(C.server.base + "index.html")
        p.wait("document.getElementById('weakCard')", timeout=15)
        key = block + "_attempts_v1"
        old = p.js("localStorage.getItem(%s)" % json.dumps(key))
        seed = [{"id": i, "sdlNumber": sdl, "objective": obj, "correct": False, "mode": "practice", "ts": 1700000000000 + k} for k, i in enumerate(ids[:3])]
        p.js("localStorage.setItem(%s, %s); qhubWeakCard(); 1" % (json.dumps(key), json.dumps(json.dumps(seed))))
        r = p.wait("""(()=>{ const c=document.getElementById('weakCard'); const a=c&&!c.hidden&&c.querySelector('#weakList a'); return a?{href:a.getAttribute('href'), name:a.querySelector('.due-name').textContent, n:a.querySelector('.due-n').textContent}:null; })()""", timeout=15)
        want = "%s/index.html#obj/%s/%s" % (block, sdl, obj)
        record(S, "weak spots: a missed objective is listed first", r["href"] == want and r["n"].startswith("0/3") and label[:20] in r["name"],
               "%s · %s · %s" % (r["href"], r["name"][:60], r["n"]))
        C.shot(p, "hub-weakspots")
        errs = p.take_errors(); record(S, "weak spots: no console errors", not errs, fmt_errs(errs))
        p.js("__T.click('#weakList a')")
        o = p.wait("""(()=>{ if(location.pathname.indexOf('/%s/')<0||typeof session==='undefined'||!session||!session.questions||!document.querySelector('.q-stem')) return null;
          return {mode:session.mode, n:session.questions.length, objs:[...new Set(session.questions.map(q=>String(q.objective)))], label:session.queueLabel}; })()""" % block, timeout=20)
        record(S, "weak spots: the row opens that objective's questions", o["mode"] == "review" and o["n"] == len(ids) and o["objs"] == [str(obj)],
               "%d questions · %s" % (o["n"], o["label"][:70]))
        errs = p.take_errors(); record(S, "weak spots: objective run, no console errors", not errs, fmt_errs(errs))
        # m67: the block home's Weak-spots mix (#weakmix) — the same objective, its 3 misses first
        p.goto(C.server.base + block + "/index.html")
        h = p.wait("""(()=>{ const a=document.getElementById('weakMix'); return a?a.textContent:null; })()""", timeout=20)
        p.js("__T.click('#weakMix')")
        o = p.wait("""(()=>{ if(typeof session==='undefined'||!session||!session.questions||!document.querySelector('.q-stem')||session.queueLabel!=='Weak-spots mix') return null;
          return {n:session.questions.length, first:session.questions.slice(0,3).map(q=>q.id), objs:[...new Set(session.questions.map(q=>String(q.objective)))]}; })()""", timeout=20)
        record(S, "weak spots: block home's Weak-spots mix, misses first", sorted(o["first"]) == sorted(ids[:3]) and o["objs"] == [str(obj)]
               and o["n"] == min(40, len(ids)), "%s · %d questions" % (" ".join(h.split())[:70], o["n"]))
        errs = p.take_errors(); record(S, "weak spots: mix, no console errors", not errs, fmt_errs(errs))
        p.js(("localStorage.setItem(%s, %s)" % (json.dumps(key), json.dumps(old))) if old is not None else "localStorage.removeItem(%s)" % json.dumps(key))
    except Exception as e:
        record(S, "weak spots run", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()
    record(S, "total", True, "", time.time() - t0)


def test_sam(C):
    """m69: Sam mode — off by default; its switch under Settings (or index.html#sam) shows only the one big button (to the first block with questions; to the last
    place in a block once 'qhub-last' is set); "Leave Sam mode" brings the full home page back. Isolated context, so
    the other hub tests never see the mode on."""
    S, t0 = "hub", time.time()
    p = C.page(isolated=True)
    try:
        p.goto(C.server.base + "index.html")
        off = p.wait("(()=>{ const w=document.getElementById('samSwitch'); return w ? {on:document.body.classList.contains('sam-on'), checked:w.getAttribute('aria-checked')} : null; })()", timeout=15)
        record(S, "Sam mode: off by default", not off["on"] and off["checked"] == "false", str(off))
        p.js("__T.click('#samSwitch')")
        r = p.wait("""(()=>{ const g=document.getElementById('samGo'); return document.body.classList.contains('sam-on') && g && g.getAttribute('href')!=='#'
          ? {href:g.getAttribute('href'), t:document.getElementById('samGoT').textContent, heroShown:getComputedStyle(document.querySelector('.hero')).display!=='none',
             blocks:document.querySelectorAll('#samList a').length, h:Math.round(g.getBoundingClientRect().height)} : null; })()""", timeout=15)
        record(S, "Sam mode: one big button, the rest hidden", r["href"].endswith("/index.html") and not r["heroShown"] and r["h"] >= 200,
               "%s · %s · %d px tall" % (r["t"], r["href"], r["h"]))
        p.js("localStorage.setItem('qhub-last', JSON.stringify({dir:'pulm', title:'Pulmonology Block', hash:'#practice/1/all', label:'x', at:Date.now()})); location.reload(); 1")
        r2 = p.wait("(()=>{ const g=document.getElementById('samGo'); return g && /pulm\\/index\\.html#practice/.test(g.getAttribute('href')) ? document.getElementById('samGoT').textContent : null; })()", timeout=15)
        record(S, "Sam mode: the button resumes the last block", r2 == "Keep going", str(r2))
        a11y_checks(C, p, S, "sam", ring=False)
        x = p.wait("(()=>{ const c=document.getElementById('samClip'); return c && !c.hidden && document.getElementById('samClipYes').getAttribute('href')===document.getElementById('samGo').getAttribute('href') ? document.getElementById('samClipT').textContent : null; })()", timeout=10)
        p.js("__T.click('#samClipNo')")
        gone = p.js("document.getElementById('samClip').hidden && !!localStorage.getItem('qhub-sam-clip')")
        record(S, "Sam mode: Professor Clip shows, links to the big button, Go away hides him", bool(x) and bool(gone), str(x)[:60])
        p.js("__T.click('#samXSwitch')")
        offx = p.js("localStorage.getItem('qhub-sam-extras')==='0' && document.getElementById('samPop').hidden && document.getElementById('samXSwitch').getAttribute('aria-checked')==='false'")
        record(S, "Sam mode: the Retro extras switch turns them off", bool(offx), "")
        p.js("__T.click('#samExit')")
        r3 = p.wait("(()=>!document.body.classList.contains('sam-on') && localStorage.getItem('qhub-sam')===null && getComputedStyle(document.querySelector('.hero')).display!=='none')()", timeout=10)
        record(S, "Sam mode: Leave Sam mode shows the full page", bool(r3), "")
        errs = p.take_errors(); record(S, "Sam mode: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "Sam mode run", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()


def test_split(C):
    """m66: a block page loads q/manifest.js and its question parts on demand. With every part held back by the server
    (?hold=<token>, a fresh browser context so no service worker has them): the block home and an SDL list draw, and an
    SDL's practice and a cross-SDL review (#flagged, questions flagged in several parts) show "Loading questions…".
    Once the parts are let through: the practice question shows, #flagged has every flagged question with its text,
    and the background load brings in every part."""
    blocks = block_dirs()
    block = "neuro" if "neuro" in blocks else blocks[0]
    S, t0 = "block:" + block, time.time()
    M = js_json(os.path.join(ROOT, block, "q", "manifest.js"), "window.QUIZ_MANIFEST=")
    sdls = [(e["examNumber"], s) for e in M["exams"] for s in e["sdls"] if s.get("chunk") is not None]
    picks = [sdls[0], sdls[len(sdls) // 2], sdls[-1]]
    flags = {s["questions"][0]["id"]: True for _, s in picks}
    nparts = len(set(s["chunk"] for _, s in picks))
    token = "h%d" % int(time.time() * 1000)
    gate = threading.Event(); C.server.holds[token] = gate
    p = C.page(isolated=True)
    try:
        p.cmd("Page.addScriptToEvaluateOnNewDocument", source="try{localStorage.setItem(%s, %s)}catch(e){}" % (
            json.dumps(block + "_flags_v1"), json.dumps(json.dumps(flags))))
        p.goto(C.server.base + block + "/index.html?hold=" + token, wait=False)
        r = p.wait("""(()=>{ const n=document.querySelectorAll('.exam-card').length; return n && typeof QPARTS!=='undefined' && QPARTS
          ? {cards:n, parts:QPARTS.names.length, done:QPARTS.done.filter(Boolean).length} : null; })()""", timeout=20)
        record(S, "split: block home draws before any question part", r["cards"] >= 1 and r["done"] == 0,
               "%d exam cards, %d of %d parts in" % (r["cards"], r["done"], r["parts"]))
        exam, sdl = picks[-1][0], picks[-1][1]["sdlNumber"]
        p.js("location.hash='exam-sdls/%d'" % exam)
        n = p.wait("document.querySelectorAll('.sdl-row[data-sdl]').length", timeout=10)
        done = p.js("QPARTS.done.filter(Boolean).length")
        record(S, "split: SDL list draws before any question part", n >= 1 and done == 0, "%d SDLs in Exam %d, %d parts in" % (n, exam, done))
        p.js("location.hash='practice/%d/all'" % sdl)
        w1 = p.wait("main.querySelector('.loading') && main.textContent.trim()", timeout=10)
        p.js("location.hash='flagged'")
        w2 = p.wait("main.querySelector('.loading') && !document.querySelector('.q-stem') && main.textContent.trim()", timeout=10)
        record(S, "split: practice and #flagged wait for their parts", "Loading questions" in w1 and "Loading questions" in w2, "%s / %s" % (w1, w2))
        gate.set()
        f = p.wait("""(()=>{ if(typeof session==='undefined'||!session||session.mode!=='flagged'||!document.querySelector('.q-stem')) return null;
          return {ids:session.questions.map(q=>q.id), full:session.questions.filter(q=>q.stem&&q.choices&&q.correct&&q.explanation).length}; })()""", timeout=30)
        ok = sorted(f["ids"]) == sorted(flags) and f["full"] == len(flags)
        record(S, "split: cross-SDL review (#flagged) has every question", ok,
               "%d of %d flagged questions from %d parts, %d with full text" % (len(f["ids"]), len(flags), nparts, f["full"]))
        p.js("location.hash='practice/%d/all'" % sdl)
        q = p.wait("document.querySelector('.q-stem') && document.querySelectorAll('.choice[data-letter]').length", timeout=15)
        record(S, "split: practice question shows once its part is in", q >= 4, "%d choices" % q)
        a = p.wait("""(()=>{ if(!allQuestionsLoaded()) return null; let n=0, full=0;
          DATA.exams.forEach(e=>e.sdls.forEach(s=>s.questions.forEach(q=>{ n++; if(q.stem&&q.choices&&q.explanation) full++; })));
          return {n, full, parts:QPARTS.names.length}; })()""", timeout=30)
        D = js_json(os.path.join(ROOT, block, "data.js"), "window.QUIZ_DATA =")
        total = sum(len(x["questions"]) for e in D["exams"] for x in e["sdls"])
        record(S, "split: background load brings every part", a["n"] == a["full"] == total,
               "%d of %d questions with their text, from %d parts" % (a["full"], total, a["parts"]))
        # a first visit (no service worker yet): once every part is in, the worker is registered and the page, its
        # manifest and every part are saved for offline use (saveBlockOffline)
        want = ["/%s/q/manifest.js" % block, "/%s/q/atlas-terms.js" % block] + ["/%s/q/%s" % (block, n) for n in M["chunks"]]
        try:
            p.wait("""(async()=>{ if(!('caches' in window)) return null; const c = await caches.open('qhub-v3');
              const k = new Set((await c.keys()).map(r => new URL(r.url).pathname)); return %s.every(x => k.has(x)) && k.has('/%s/index.html'); })()"""
                   % (json.dumps(want), block), timeout=30)
            record(S, "split: first visit saves the block for offline use", True, "page + manifest + atlas terms + %d parts" % (len(want) - 2))
        except CDPError:
            record(S, "split: first visit saves the block for offline use", False, "not all in the cache after 30 s")
        errs = p.take_errors(); record(S, "split: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "split (run)", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        gate.set(); C.server.holds.pop(token, None)
        p.close()
    record(S, "total", True, "", time.time() - t0)


def atlas_page(C, hash_=""):
    p = C.page()
    p.goto(C.server.base + "resources/metabolic-atlas.html" + (("#" + hash_) if hash_ else ""))
    p.wait("typeof MAPS==='object' && typeof state==='object' && typeof __T==='object' && booted", timeout=30)
    return p


def test_map_chunk(C, ids, label):
    """Open each map in `ids` in one atlas tab; for moving maps click every switch option."""
    S = "atlas"
    p = atlas_page(C)
    stats = {"maps": 0, "moving": 0, "clicks": 0}
    try:
        time.sleep(0.3); p.take_errors(); p.js("__T.takeErrs()")
        for v in ids:
            t0 = time.time()
            try:
                r = p.js(ATLAS_OPEN_JS % json.dumps(v), timeout=40)
            except CDPError as e:
                record(S, "map " + v, False, "open: %s" % e); continue
            stats["maps"] += 1
            probs = []
            if r["view"] != v: probs.append("did not open (state.view=%s)" % r["view"])
            elif not r["ok"] and not r["fail"]: probs.append("drawing still loading after 10 s")
            if r["n"] < 40: probs.append("SVG nearly empty (%d elements)" % r["n"])
            if r["kit"]:
                stats["moving"] += 1
                if r["fail"] or r["lazy"]: probs.append("drawing did not load (dyn/%s.js)" % v)
                elif r["readouts"] and not r["shown"]: probs.append("readouts row missing on open")
            if r["errs"]: probs.append("errors: " + fmt_errs(r["errs"], 2))
            if r["kit"] and not (r["fail"] or r["lazy"]):
                try:
                    s = p.js(ATLAS_SWITCHES_JS % json.dumps(v), timeout=300)
                    stats["clicks"] += s["clicks"]
                    for key, why in s["problems"][:6]: probs.append("%s: %s" % (key, why))
                    if len(s["problems"]) > 6: probs.append("+%d more switch problems" % (len(s["problems"]) - 6))
                except CDPError as e:
                    probs.append("switch sweep: %s" % e)
            cerr = p.take_errors()
            if cerr: probs.append("console: " + fmt_errs(cerr, 2))
            if C.shots: C.shot(p, "map-" + v)
            try:
                a = p.js("__T.a11y()")
                if a["docW"] > a["W"] + 1: probs.append("a11y: page scrolls sideways (%d px wide at %d)" % (a["docW"], a["W"]))
                if a["unnamed"]: probs.append("a11y: controls without a name: " + ", ".join(a["unnamed"][:4]))
            except CDPError as e:
                probs.append("a11y: %s" % e)
            if probs or VERBOSE:
                record(S, "map " + v, not probs, "; ".join(probs) if probs else "%d svg els%s" % (r["n"], " · moving" if r["kit"] else ""), time.time() - t0)
    finally:
        p.close()
    return stats


def balanced_chunks(ids, moving, n):
    """Split maps into n chunks of similar cost (a moving map costs ~ its option count)."""
    cost = {v: (3 + sum(len(s.get("options", [])) or 2 for s in moving[v].get("switches", []))) if v in moving else 1 for v in ids}
    chunks = [[] for _ in range(n)]; load = [0] * n
    for v in sorted(ids, key=lambda v: -cost[v]):
        i = load.index(min(load)); chunks[i].append(v); load[i] += cost[v]
    return [c for c in chunks if c]


def test_features(C, A):
    S = "features"
    moving = A["stubs"]
    # a moving map with a quizzable "one" switch (>= 3 options) and readouts — aasim when present
    pick = "aasim" if "aasim" in moving else next(v for v, s in moving.items() if any(x.get("type") == "one" and len(x.get("options", [])) >= 3 for x in s.get("switches", [])))
    p = atlas_page(C, pick)
    try:
        p.wait("window.DYNDATA&&DYNDATA[%s]&&!MAPS[%s].dyn.lazy&&state.view===%s" % ((json.dumps(pick),) * 3), timeout=15)
        p.take_errors()
        # ── Name it
        t0 = time.time()
        r = p.js("""(async v => {
          await __T.budget(); if (!__T.click(__T.dynChip('quiz:new'))) return {err: 'no Name it chip (quiz:new)'};
          const qz = await __T.until(() => DYN[v].quiz, 3000); if (!qz) return {err: 'no question after Name it'};
          const chips = [...document.querySelectorAll('[data-dyn^="q:"]')].map(e => e.dataset.dyn);
          if (!chips.includes('q:' + qz.k)) return {err: 'answer chip missing', chips};
          __T.click(__T.dynChip('q:' + qz.k)); await __T.frame();
          return {k: qz.k, chips: chips.length, ans: DYN[v].quiz && DYN[v].quiz.ans, n: DYN[v].qz && DYN[v].qz.n, ok: DYN[v].qz && DYN[v].qz.ok};
        })(%s)""" % json.dumps(pick))
        errs = p.take_errors()
        record(S, "Name it on %s" % pick, not r.get("err") and r.get("ans") == r.get("k") and r.get("ok") == 1 and not errs,
               r.get("err") or ("%d choices, named %s right" % (r["chips"], r["k"]) if not errs else fmt_errs(errs)), time.time() - t0)
        p.js("__T.click(__T.dynChip('quiz:end'))||__T.click(__T.dynChip('reset'))")
        # ── Predict
        t0 = time.time()
        r = p.js("""(async v => {
          const d = MAPS[v].dyn; if (!(d.readouts||[]).length) return {err: 'map has no readouts'};
          // a state that moves at least one readout
          let key = null;
          for (const s of d.switches || []) for (const o of (s.options || [])) {
            const st = {on: {}, sw: {}}; (d.switches||[]).forEach(x => st.sw[x.id] = x.type === 'one' ? '' : x.type === 'steps' ? x.options[0][0] : x.def !== false);
            st.sw[s.id] = o[0]; if (!key && dynReadouts(d, st).some(r => r.dir)) key = 'o:' + s.id + ':' + o[0]; }
          if (!key) return {err: 'no state moves a readout'};
          await __T.budget(); __T.click(__T.dynChip(key)); await __T.frame();
          if (!__T.click(__T.dynChip('p:on'))) return {err: 'no Predict chip (p:on)'};
          await __T.frame(); if (!DYN[v].pred) return {err: 'predict did not start'};
          const g = document.querySelector('[data-dyn^="p:g:"]'); if (!g) return {err: 'no guess chips'};
          __T.click(g); await __T.frame();
          if (!__T.click(__T.dynChip('p:chk'))) return {err: 'no Check chip'};
          await __T.frame();
          return {key, chk: !!(DYN[v].pred && DYN[v].pred.chk), marks: document.querySelectorAll('.ds-ok,.ds-bad,.dyn-ok,.dyn-bad,[class*="dyn-ok"],[class*="dyn-bad"]').length};
        })(%s)""" % json.dumps(pick))
        errs = p.take_errors()
        record(S, "Predict on %s" % pick, not r.get("err") and r.get("chk") and not errs,
               r.get("err") or ("%s → checked" % r["key"] if not errs else fmt_errs(errs)), time.time() - t0)

        # ── print
        t0 = time.time()
        r = p.js("""(async () => { __T.takeErrs(); const b = document.getElementById('zprint'); if (!b) return {err: 'no Print button'};
          __T.click(b); await __T.sleep(250);
          const ps = document.getElementById('printsheet');
          const res = {printed: window.__printed, svg: !!(ps && ps.querySelector('.ps-map svg')), cards: ps ? ps.querySelectorAll('.ps-card').length : 0, errs: __T.takeErrs()};
          dispatchEvent(new Event('afterprint')); return res; })()""")
        errs = p.take_errors() + (r.get("errs") or [])
        record(S, "print a map", not r.get("err") and r.get("printed") == 1 and r.get("svg") and not errs,
               r.get("err") or ("print sheet: map + %d cards" % r["cards"] if not errs else fmt_errs(errs)), time.time() - t0)

        # ── search
        t0 = time.time()
        bad = []
        for q in ("hemophilia", "PKU", "nephrotic", "insulin", "asthma", "lithium"):
            n = p.js("""(async q => { const el = document.getElementById('q'); el.value = q; el.dispatchEvent(new Event('input', {bubbles: true}));
              await __T.until(() => /SEARCH RESULTS\\s*·\\s*\\d+/i.test(document.getElementById('rail').innerText), 3000);
              const m = document.getElementById('rail').innerText.match(/SEARCH RESULTS\\s*·\\s*(\\d+)/i); return m ? +m[1] : 0; })(%s)""" % json.dumps(q))
            if not n: bad.append(q)
            else: bad_n = n
        p.js("(()=>{const el=document.getElementById('q'); el.value=''; el.dispatchEvent(new Event('input',{bubbles:true}));})()")
        errs = p.take_errors()
        record(S, "search returns results", not bad and not errs, ("no results for: " + ",".join(bad)) if bad else fmt_errs(errs), time.time() - t0)

        # ── notes
        t0 = time.time()
        card = p.js("""(()=>{ const ids = Object.keys(LES).filter(id => (LOC[id]||[]).length); return ids.includes('vongierke') ? 'vongierke' : ids[0]; })()""")
        text = "test note %d" % int(time.time())
        r = p.js("""(async (id, text) => {
          await __T.budget(); location.hash = id;
          if (!await __T.until(() => state.sel === id && !drawer.hidden && drawer.querySelector('.mynote') && !drawer.querySelector('.lesload'), 10000)) return {err: 'card did not open'};
          const add = drawer.querySelector('[data-noteadd]'); if (add) __T.click(add);
          const ta = await __T.until(() => document.getElementById('mynoteTa'), 2000); if (!ta) return {err: 'no note textarea'};
          ta.value = text; ta.dispatchEvent(new Event('input', {bubbles: true}));
          const saved = await __T.until(() => (drawer.querySelector('.mynote-s') || {}).textContent === 'Saved', 4000);
          let ls = ''; try { ls = localStorage.getItem('mla-notes') || ''; } catch (e) {}
          return {saved: !!saved, prog: (PROG.note[id] || {}).text, ls: ls.includes(text)};
        })(%s, %s)""" % (json.dumps(card), json.dumps(text)), timeout=30)
        ok = not r.get("err") and r.get("saved") and r.get("prog") == text and r.get("ls")
        if ok:   # and it is there after a reload
            p.reload()
            p.wait("typeof __T==='object' && typeof state==='object' && booted", timeout=30)
            back = p.js("""(async (id) => { await __T.until(() => state.sel === id && !drawer.hidden && !drawer.querySelector('.lesload'), 10000);
              const ta = document.getElementById('mynoteTa'); return ta ? ta.value : null; })(%s)""" % json.dumps(card))
            ok = back == text
            if not ok: r["err"] = "after reload the note box shows %r" % back
        errs = p.take_errors()
        record(S, "note box saves (and survives reload)", ok and not errs, r.get("err") or ("card %s" % card if not errs else fmt_errs(errs)), time.time() - t0)
    except Exception as e:
        record(S, "run", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()

    # ── deep card link on a fresh page: the full card once the card text loads
    t0 = time.time()
    p = C.page()
    try:
        les = A["les"] or {}
        card = "vongierke" if "vongierke" in les else next(iter(les))
        p.goto(C.server.base + "resources/metabolic-atlas.html#" + card)
        r = p.wait("""(()=>{ if(typeof LESFULL==='undefined'||!LESFULL||drawer.hidden||drawer.querySelector('.lesload')||state.sel!==%s) return null;
          const L=LES[%s], f=[].concat(L.find||[],L.mech||[],L.labs||[]).map(String)[0]||'';
          const probe=f.replace(/<[^>]+>/g,'').replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\\s+/).slice(0,2).join(' ');
          const txt=drawer.innerText.replace(/[^A-Za-z0-9 ]/g,' ').replace(/\\s+/g,' ');
          return {len: drawer.innerText.length, probe, hit: !probe || txt.includes(probe), title:(drawer.querySelector('.dtitle')||{}).textContent}; })()""" % (json.dumps(card), json.dumps(card)), timeout=20)
        time.sleep(0.3)
        errs = p.take_errors()
        record(S, "deep card link #%s opens the full card" % card, r["hit"] and r["len"] > 300 and not errs,
               ("%s · %d chars" % (r["title"], r["len"])) if not errs else fmt_errs(errs), time.time() - t0)
        C.shot(p, "atlas-card-" + card)
    except Exception as e:
        record(S, "deep card link", False, "%s" % e)
    finally:
        p.close()

    # ── mixes
    t0 = time.time()
    p = C.page()
    try:
        p.goto(C.server.base + "resources/metabolic-atlas.html#quiz/mix")
        p.wait("typeof state==='object' && booted && state.quiz==='mix' && drawer.querySelector('.pqopt')", timeout=20)
        r = p.js("""(async () => { const seen = [];
          for (let i = 0; i < 4; i++) {
            const opt = await __T.until(() => drawer.querySelector('.pqopt'), 4000); if (!opt) return {err: 'item ' + (i+1) + ': no answer choices', seen};
            seen.push(state.view); __T.click(opt);
            const nx = await __T.until(() => drawer.querySelector('[data-next]'), 4000); if (!nx) return {err: 'item ' + (i+1) + ': no Next card button', seen};
            await __T.budget(); __T.click(nx); await __T.frame(); }
          return {seen, errs: __T.takeErrs()}; })()""", timeout=60)
        errs = p.take_errors()
        record(S, "#quiz/mix runs 4 items", not r.get("err") and not errs, r.get("err") or ("maps: " + ",".join(r["seen"]) if not errs else fmt_errs(errs)), time.time() - t0)
        C.shot(p, "atlas-mix")
    except Exception as e:
        record(S, "#quiz/mix runs 4 items", False, "%s" % e)
    finally:
        p.close()
    t0 = time.time()
    p = C.page()
    try:
        p.goto(C.server.base + "resources/metabolic-atlas.html#quiz/moving")
        p.wait("typeof state==='object' && booted && typeof NMIX!=='undefined' && !!NMIX", timeout=20)
        r = p.js("""(async () => { const seen = [];
          // an item is Name it (st.quiz: name what is on) or Predict (st.mp + st.pred: guess the readout arrows)
          const live = () => { const st = DYN[state.view]; if (!st) return null;
            if (st.quiz && !st.quiz.ans && document.querySelector('[data-dyn^="q:"]')) return 'name';
            if (st.mp && st.pred && !st.pred.chk && document.querySelector('[data-dyn^="p:g:"]')) return 'predict';
            return null; };
          for (let i = 0; i < 4; i++) {
            const kind = await __T.until(live, 8000);
            if (!kind) return {err: 'item ' + (i+1) + ': no Name-it or Predict question on ' + state.view, seen};
            const v = state.view, st = DYN[v]; seen.push(v + '(' + kind + ')');
            await __T.budget();
            if (kind === 'name') {
              const k = st.quiz.k;
              const pick = i % 2 ? document.querySelector('[data-dyn^="q:"]:not([data-dyn="q:' + k + '"])') || __T.dynChip('q:' + k) : __T.dynChip('q:' + k);
              __T.click(pick); await __T.frame();
              if (!DYN[v].quiz || !DYN[v].quiz.ans) return {err: 'item ' + (i+1) + ': answer not taken on ' + v, seen};
            } else {
              const rows = [...new Set([...document.querySelectorAll('[data-dyn^="p:g:"]')].map(e => e.dataset.dyn.split(':')[2]))];
              for (const r of rows) { __T.click(__T.dynChip('p:g:' + r + ':' + (i % 2 ? 'd' : 'u'))); await __T.frame(); }
              if (!__T.click(__T.dynChip('p:chk'))) return {err: 'item ' + (i+1) + ': no Check chip on ' + v, seen};
              await __T.frame();
              if (!DYN[v].pred || !DYN[v].pred.chk) return {err: 'item ' + (i+1) + ': Check not taken on ' + v, seen};
            }
            if (i < 3) { const nx = await __T.until(() => __T.dynChip('quiz:mix'), 3000); if (!nx) return {err: 'item ' + (i+1) + ': no Next chip (quiz:mix)', seen};
              __T.click(nx); await __T.sleep(50); }
          }
          return {seen, k: NMIX && NMIX.k, ok: NMIX && NMIX.ok, errs: __T.takeErrs()}; })()""", timeout=90)
        errs = p.take_errors() + (r.get("errs") or [])
        record(S, "#quiz/moving runs 4 items", not r.get("err") and r.get("k") == 4 and not errs,
               r.get("err") or ("%s · score %s/%s" % (", ".join(r["seen"]), r["ok"], r["k"]) if not errs else fmt_errs(errs)), time.time() - t0)
        C.shot(p, "atlas-moving-mix")
    except Exception as e:
        record(S, "#quiz/moving runs 4 items", False, "%s" % e)
    finally:
        p.close()


def test_offline(C):
    S, t0 = "offline", time.time()
    # Fresh context: earlier atlas/block tabs in this Chrome already filled qhub-v3 with atlas files.
    p = C.page(isolated=True)
    try:
        p.goto(C.server.base + "index.html")
        r = p.wait("""(async()=>{ if(!navigator.serviceWorker) return 'no serviceWorker API';
          const reg = await navigator.serviceWorker.ready; return reg && reg.active ? {scope: reg.scope, ctl: !!navigator.serviceWorker.controller} : null; })()""", timeout=20)
        if not navigator_ok(r):
            record(S, "service worker registers", False, str(r)); return
        p.wait("!!navigator.serviceWorker.controller", timeout=10)
        record(S, "service worker registers + controls the hub", True, r["scope"])
        # install precaches the hub shell only — the atlas is saved when it is opened, just below
        shell = p.js("""(async()=>{ const c = await caches.open('qhub-v3');
          const k = (await c.keys()).map(r => new URL(r.url).pathname);
          const atlas = k.filter(x => /metabolic-atlas\\.html$|atlas-les\\.|\\/(atlas-terms|atlas-cards|atlas-practice|atlas-qlinks|atlas-qstates)\\.js$/.test(x));
          return {n: k.length, hub: k.indexOf('/index.html') >= 0 && k.some(x => x.endsWith('/shared/app.js')), atlas: atlas}; })()""")
        record(S, "install precaches the hub shell, not the atlas",
               bool(shell and shell.get("hub") and not shell.get("atlas")),
               "cached %s; atlas files %s" % ((shell or {}).get("n"), (shell or {}).get("atlas")))
        # visit the atlas once online, with its card text, so it is saved
        p.goto(C.server.base + "resources/metabolic-atlas.html")
        p.wait("typeof LESFULL!=='undefined' && LESFULL && booted", timeout=30)
        p.wait("""(async()=>{ const c = await caches.open('qhub-v3'); const k = (await c.keys()).map(r => new URL(r.url).pathname);
          return k.some(x => /metabolic-atlas\\.html$/.test(x)) && k.some(x => /atlas-les\\.[0-9a-f]+\\.js$/.test(x)) && k.some(x => /\\/index\\.html$|\\/$/.test(x)); })()""", timeout=20)
        # m66: a block opened once online is saved with its manifest and every question part (saveBlockOffline)
        blk = "gastro" if "gastro" in block_dirs() else block_dirs()[0]
        man = js_json(os.path.join(ROOT, blk, "q", "manifest.js"), "window.QUIZ_MANIFEST=")
        want = ["/%s/q/manifest.js" % blk, "/%s/q/atlas-terms.js" % blk] + ["/%s/q/%s" % (blk, n) for n in man["chunks"]]
        last_sdl = [x["sdlNumber"] for e in man["exams"] for x in e["sdls"] if x.get("chunk") == len(man["chunks"]) - 1][0]
        p.goto(C.server.base + blk + "/index.html")
        try:
            p.wait("""(async()=>{ const c = await caches.open('qhub-v3'); const k = new Set((await c.keys()).map(r => new URL(r.url).pathname));
              return %s.every(x => k.has(x)) && k.has('/%s/index.html'); })()""" % (json.dumps(want), blk), timeout=30)
            record(S, "a block opened once is saved: page, manifest, every part", True, "%s: %d parts" % (blk, len(want) - 2))
        except CDPError:
            have = p.js("""(async()=>(await (await caches.open('qhub-v3')).keys()).map(r=>new URL(r.url).pathname).filter(x=>x.indexOf('/%s/')===0))()""" % blk)
            record(S, "a block opened once is saved: page, manifest, every part", False, "cached: %s" % ", ".join(have or []))
        # cut the network: the server drops every connection and the tab is emulated offline
        C.server.offline = True
        p.cmd("Network.emulateNetworkConditions", offline=True, latency=0, downloadThroughput=-1, uploadThroughput=-1)
        p.take_errors()
        p.goto(C.server.base + "index.html")
        n = p.wait("document.querySelectorAll('#systems .sys').length", timeout=20)
        record(S, "offline: hub renders from the cache", n >= 5, "%d systems" % n)
        C.shot(p, "offline-hub")
        p.goto(C.server.base + "resources/metabolic-atlas.html#core")
        v = p.wait("typeof MAPS==='object' && booted && state.view==='core' && svg.querySelectorAll('*').length>40 && svg.querySelectorAll('*').length", timeout=20)
        record(S, "offline: atlas renders from the cache", v > 40, "%d svg elements" % v)
        lf = p.wait("""(async()=>{ await __T.until(()=>LESFULL,8000); return LESFULL?'yes':'no'; })()""", timeout=15)
        record(S, "offline: atlas card text loads from the cache", lf == "yes", lf)
        C.shot(p, "offline-atlas")
        p.goto(C.server.base + blk + "/index.html#practice/%d/all" % last_sdl)
        try:
            n = p.wait("document.querySelector('.q-stem') && document.querySelectorAll('.choice[data-letter]').length", timeout=20)
            record(S, "offline: a block opened once shows a question (last part)", n >= 4, "%s SDL %d: %d choices" % (blk, last_sdl, n))
        except CDPError:
            record(S, "offline: a block opened once shows a question (last part)", False, p.js("main.innerText.slice(0,160)"))
        errs = [e for e in p.take_errors() if "ERR_INTERNET_DISCONNECTED" not in e and "ERR_FAILED" not in e and "ERR_EMPTY_RESPONSE" not in e]
        record(S, "offline: no script errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "run", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        C.server.offline = False
        p.close()
    record(S, "total", True, "", time.time() - t0)


def test_saveall(C):
    """m66: the hub's Save all puts every block's page, q/manifest.js and every question part it names in the cache
    (a fresh browser context, so nothing was saved before)."""
    S, t0 = "offline", time.time()
    p = C.page(isolated=True)
    try:
        p.goto(C.server.base + "index.html")
        p.wait("document.getElementById('offlineBtn') && !document.getElementById('offlineBtn').disabled", timeout=15)
        p.js("__T.click('#offlineBtn')")
        st = p.wait("localStorage.getItem('qhub-offline-at') || (/could not|failed/i.test(document.getElementById('offlineStatus').textContent) && document.getElementById('offlineStatus').textContent)", timeout=120)
        want = []
        for b in block_dirs():
            man = js_json(os.path.join(ROOT, b, "q", "manifest.js"), "window.QUIZ_MANIFEST=")
            want += ["/%s/index.html" % b, "/%s/q/manifest.js" % b, "/%s/q/atlas-terms.js" % b] + ["/%s/q/%s" % (b, n) for n in man["chunks"]]
        have = set(p.js("(async()=>(await (await caches.open('qhub-v3')).keys()).map(r=>new URL(r.url).pathname))()") or [])
        miss = [x for x in want if x not in have]
        record(S, "Save all: every block's page, manifest and question parts saved", str(st).isdigit() and not miss,
               ("%d block files" % len(want)) if not miss else "status %s; missing %s" % (str(st)[:60], ", ".join(miss[:5])), time.time() - t0)
        with open(os.path.join(ROOT, "resources", "metabolic-atlas.html")) as atlas:
            boot = re.search(r'src="(atlas-boot\.[a-f0-9]+\.js)"', atlas.read()).group(1)
        lab = ["/resources/" + boot] + ["/"+u for u in p.js("window.studyFiles")] + [
            "/resources/cardiac-axis.html", "/resources/sacral-omm-explorer.html", "/resources/three.min.js", "/live.html", "/live.js"
        ]
        record(S, "Save all: Atlas program, Study Lab, and extra tools cached before first visit", set(lab) <= have, str(set(lab)-have))
        # the block tiles then read "Saved offline" (their check reads the parts from the saved manifests)
        chips = p.wait("""(()=>{ const c=[...document.querySelectorAll('.block-grid a.block-card [data-k="off"]')]; 
          return c.length && c.every(x=>/Saved offline/.test(x.textContent)) ? c.length : null; })()""", timeout=60)
        record(S, "Save all: every block tile reads Saved offline", chips >= len(block_dirs()), "%d tiles" % chips)
        errs = p.take_errors(); record(S, "Save all: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "Save all (run)", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()


def test_skip(C):
    """Next is on screen before an answer. Skipping writes no attempt; going back still
    answers normally. The summary and a timed-exam submit treat blanks as unanswered,
    not wrong, and leave them out of the percent."""
    S, t0 = "skip", time.time()
    p = C.page(isolated=True)
    try:
        p.cmd("Emulation.setDeviceMetricsOverride", width=390, height=844, deviceScaleFactor=2, mobile=True)
        p.cmd("Emulation.setTouchEmulationEnabled", enabled=True, maxTouchPoints=5)
        p.goto(C.server.base + "gastro/index.html")
        p.wait("typeof DATA!=='undefined' && DATA && document.querySelectorAll('.exam-card').length", timeout=20)
        # Home paints from the manifest (no stems). Wait for background parts so classic-batch stems are present.
        p.wait("""(()=>{ for (const e of DATA.exams) for (const s of e.sdls) {
            const n = s.questions.filter(q => q.batch !== 3 && q.batch !== 4 && q.batch !== 5 && q.stem && q.correct).length;
            if (n >= 3) return true;
          } return false; })()""", timeout=20)
        pick = p.js("""(()=>{ for (const e of DATA.exams) for (const s of e.sdls) {
            const n = s.questions.filter(q => q.batch !== 3 && q.batch !== 4 && q.batch !== 5 && q.stem && q.correct).length;
            if (n >= 3) return {sdl: s.sdlNumber, exam: e.examNumber};
          } return null; })()""")
        if not pick:
            record(S, "skip", False, "no SDL with 3 questions")
            return
        p.js("location.hash='practice/%d/all/new'" % pick["sdl"])
        p.wait("typeof session!=='undefined' && session && session.mode==='practice' && document.getElementById('nextBtn') && document.querySelectorAll('.choice[data-letter]').length", timeout=20)
        geom = p.js("""(()=>{ const b=document.getElementById('nextBtn'), prev=document.getElementById('prevBtn');
          b.scrollIntoView({block:'end'});
          const r=b.getBoundingClientRect();
          const cx=Math.min(innerWidth-2, Math.max(2, r.left+r.width/2)), cy=Math.min(innerHeight-2, Math.max(2, r.top+r.height/2));
          const hit=document.elementFromPoint(cx, cy);
          const nav=b.closest('.q-nav');
          return {w:Math.round(r.width), h:Math.round(r.height), disabled:!!b.disabled, prevDisabled:!!prev.disabled,
            sticky: nav ? getComputedStyle(nav).position : '',
            hit: !!(hit && (hit===b || b.contains(hit))),
            inView: r.top>=-1 && r.bottom<=innerHeight+1, label:(b.getAttribute('aria-label')||b.textContent).trim()}; })()""")
        record(S, "phone: Next is tappable before an answer",
               geom["h"] >= 40 and geom["w"] >= 44 and not geom["disabled"] and geom["prevDisabled"]
               and geom["sticky"] == "sticky" and geom["hit"] and geom["inView"] and "skip" in geom["label"].lower(),
               "Next %dx%d %s sticky=%s hit=%s" % (geom["w"], geom["h"], geom["label"], geom["sticky"], geom["hit"]))
        C.shot(p, "skip-phone-unanswered")

        flow = p.js(r"""(async () => {
          const key = (k, el) => (el || document.body).dispatchEvent(new KeyboardEvent('keydown', {key:k, bubbles:true, cancelable:true}));
          const before = loadAttempts().length;
          const id0 = session.questions[0].id;
          const wrong = ['A','B','C','D','E'].find(l => l !== session.questions[0].correct && session.questions[0].choices[l]);
          if (!__T.click('.choice[data-letter="' + wrong + '"]')) return {err:'choice not clickable'};
          if (!await __T.until(() => document.getElementById('confGuessed'), 3000)) return {err:'confidence missing before skip'};
          if (!__T.click('#nextBtn')) return {err:'Next missing while a choice is pending'};
          const skippedPending = {index: session.index, rec: session.records[0], pending: session.pendingLetter, n: loadAttempts().length};
          const prevOn = document.getElementById('prevBtn') && !document.getElementById('prevBtn').disabled;
          key('ArrowLeft');
          const back = {index: session.index, rec: session.records[0], pending: session.pendingLetter,
            choices: document.querySelectorAll('.choice[data-letter]:not([disabled])').length,
            fb: !!document.querySelector('.feedback-banner'), prevOn};
          const q = session.questions[0];
          if (!__T.click('.choice[data-letter="' + q.correct + '"]')) return {err:'correct choice', skippedPending, back};
          const conf = await __T.until(() => document.getElementById('confConfident'), 3000);
          if (!conf) return {err:'confidence missing', skippedPending, back};
          __T.click(conf);
          const fb = await __T.until(() => document.querySelector('.feedback-banner'), 3000);
          const answered = {banner: fb ? fb.className : '', expl: !!document.querySelector('.info-block.explanation'),
            rec: session.records[0], n: loadAttempts().length,
            why: !!document.querySelector('.info-block.explanation mark.whynot')};
          if (!__T.click('#reportBtn')) return {err:'no report button', skippedPending, back, answered};
          const note = await __T.until(() => document.getElementById('rfNote'), 2000);
          if (!note) return {err:'report note missing', skippedPending, back, answered};
          note.focus();
          const at = session.index;
          key('ArrowRight', note);
          const held = session.index;
          note.blur();
          key('ArrowRight');
          const moved = {at, held, to: session.index, rec1: session.records[1], n: loadAttempts().length, skippedId: session.questions[1].id};
          session.index = session.questions.length - 1;
          session.pendingLetter = null;
          renderPracticeQuestion();
          if (!__T.click('#nextBtn')) return {err:'Finish missing', skippedPending, back, answered, moved};
          const score = getScore(session.scoreKey);
          const logged = loadAttempts();
          const sched = spacedSchedule(logged);
          const skippedIds = session.questions.map(q => q.id).filter((id, i) => !session.records[i]);
          return {skippedPending, back, answered, moved, id0,
            pct: document.querySelector('.big-pct').textContent.trim(),
            sub: document.querySelector('.result-summary .sub').textContent.trim(),
            hint: (document.querySelector('.setup-hint') || {}).textContent || '',
            tags: document.querySelectorAll('.skipped-tag').length,
            score: score && score.last, skippedIds,
            loggedSkipped: skippedIds.filter(id => logged.some(a => a.id === id)),
            scheduled: skippedIds.filter(id => sched[id]),
            attempts: logged.length, before};
        })()""", timeout=30)
        if flow.get("err"):
            record(S, "practice: skip, back, answer, summary", False, flow["err"])
        else:
            sp, back, ans, moved = flow["skippedPending"], flow["back"], flow["answered"], flow["moved"]
            sc = flow.get("score") or {}
            ok = (sp["index"] == 1 and sp["rec"] is None and sp["pending"] is None and sp["n"] == flow["before"]
                  and back["index"] == 0 and back["rec"] is None and back["pending"] is None and back["choices"] >= 2
                  and not back["fb"] and back["prevOn"]
                  and "correct" in (ans.get("banner") or "").split() and ans["expl"] and ans["rec"] and ans["rec"]["correct"]
                  and ans["rec"]["confidence"] == "confident" and not ans["why"] and ans["n"] == flow["before"] + 1
                  and moved["held"] == moved["at"] and moved["to"] == moved["at"] + 1 and moved["rec1"] is None
                  and moved["n"] == flow["before"] + 1
                  and flow["pct"] == "100%" and flow["sub"] == "1 / 1 correct"
                  and "not counted as wrong" in flow["hint"] and flow["tags"] == len(flow["skippedIds"])
                  and sc.get("correct") == 1 and sc.get("total") == 1
                  and not flow["loggedSkipped"] and not flow["scheduled"])
            record(S, "practice: skip records nothing; summary excludes it", ok,
                   "%s · %s · %d skipped · attempts %d→%d" % (flow["pct"], flow["sub"], flow["tags"], flow["before"], flow["attempts"])
                   if ok else json.dumps({"skippedPending": sp, "back": back, "answered": ans, "moved": moved,
                     "pct": flow["pct"], "sub": flow["sub"], "hint": flow["hint"], "tags": flow["tags"],
                     "score": sc, "loggedSkipped": flow["loggedSkipped"], "scheduled": flow["scheduled"]}, default=str)[:500])
        C.shot(p, "skip-practice-summary")

        modes = p.js(r"""(() => {
          const bank = session.questions.slice(0, 2);
          const n0 = loadAttempts().length;
          function run(mode, render) {
            session = {mode, queueLabel: mode, questions: bank, index: 0, records: [null, null], pendingLetter: null};
            render();
            const next = document.getElementById('nextBtn'), prev = document.getElementById('prevBtn');
            const ready = !!(next && !next.disabled && prev && prev.disabled);
            const h = next ? Math.round(next.getBoundingClientRect().height) : 0;
            next && next.click();
            return {ready, h, index: session.index, rec: session.records[0], n: loadAttempts().length,
              prevOn: !!(document.getElementById('prevBtn') && !document.getElementById('prevBtn').disabled)};
          }
          const review = run('review', renderReviewQuestion);
          const flagged = run('flagged', renderFlaggedQuestion);
          return {review, flagged, n0};
        })()""")
        for name, row in (("review", modes["review"]), ("flagged", modes["flagged"])):
            ok = (row["ready"] and row["h"] >= 40 and row["index"] == 1 and row["rec"] is None
                  and row["n"] == modes["n0"] and row["prevOn"])
            record(S, "%s: Next skips without an attempt" % name, ok,
                   "index %s rec %s attempts %s height %s" % (row["index"], row["rec"], row["n"], row["h"]))

        exam = p.js(r"""(() => {
          const found = findSdl(%d);
          const qs = found.sdl.questions.filter(q => q.batch !== 3 && q.batch !== 4 && q.batch !== 5 && q.stem && q.correct).slice(0, 3)
            .map(q => Object.assign({}, q, {sdlNumber: found.sdl.sdlNumber, sdlTitle: found.sdl.title}));
          const before = loadAttempts().slice();
          beginExamSession(found.examNumber, qs, {timed: true, secondsPerQuestion: 90});
          const next = document.getElementById('nextBtn');
          if (!next || next.disabled) return {err:'exam Next missing'};
          document.body.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowRight', bubbles:true, cancelable:true}));
          const afterSkip = {index: session.index, blank: session.answers[0], n: loadAttempts().length, timed: session.timed};
          const q = session.questions[1];
          if (!__T.click('.choice[data-letter="' + q.correct + '"]')) return {err:'exam choice', afterSkip};
          if (session.answers[1] !== q.correct) return {err:'exam answer not stored', afterSkip};
          session.index = 2;
          renderExamQuestion();
          window.confirm = () => true;
          if (!__T.click('#submitBtn')) return {err:'no submit', afterSkip};
          const logged = loadAttempts();
          const added = logged.slice(before.length);
          const blankId = qs[2].id;
          return {afterSkip, before: before.length,
            pct: document.querySelector('.big-pct').textContent.trim(),
            sub: document.querySelector('.result-summary .sub').textContent.trim(),
            blanks: document.querySelectorAll('.unanswered-item').length,
            missedWrong: [...document.querySelectorAll('.missed-item:not(.unanswered-item) .your-answer')].map(el => el.textContent.trim()),
            added: added.map(a => ({id:a.id, correct:a.correct, confidence:a.confidence, mode:a.mode})),
            blankLogged: logged.some(a => a.id === blankId && a.mode === 'exam'),
            hint: (document.querySelector('.unanswered-item') || {}).textContent || ''};
        })()""" % pick["sdl"], timeout=30)
        if exam.get("err"):
            record(S, "exam: skip, then unanswered at submit", False, exam["err"])
        else:
            sk = exam["afterSkip"]
            added = exam["added"]
            ok = (sk["index"] == 1 and sk["blank"] is None and sk["n"] == exam["before"] and sk["timed"]
                  and exam["pct"] == "100%" and exam["sub"] == "1 / 1 correct · 2 unanswered"
                  and exam["blanks"] == 2 and not exam["blankLogged"]
                  and len(added) == 1 and added[0]["correct"] and added[0]["mode"] == "exam" and added[0]["confidence"] is None
                  and not any(t.startswith("Your answer:") and "(no answer)" not in t and "Unanswered" not in t for t in exam["missedWrong"])
                  and "not scored" in exam["hint"])
            record(S, "exam: skip, then unanswered at submit", ok,
                   "%s · %s · %d blanks · +%d attempts" % (exam["pct"], exam["sub"], exam["blanks"], len(added)))
        C.shot(p, "skip-exam-results")
        errs = p.take_errors()
        record(S, "skip: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "skip (run)", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()
    record(S, "total", True, "", time.time() - t0)


def press(p, key):
    """One real key press (CDP Input: a trusted event, so Enter on a focused button still activates it)."""
    code, vk, text = ("Enter", 13, "\r") if key == "Enter" else (("Digit" if key.isdigit() else "Key") + key.upper(), ord(key.upper()), key)
    p.cmd("Input.dispatchKeyEvent", type="keyDown", key=key, code=code, windowsVirtualKeyCode=vk, text=text)
    p.cmd("Input.dispatchKeyEvent", type="keyUp", key=key, code=code, windowsVirtualKeyCode=vk)


def test_keys(C):
    S, t0 = "keys", time.time()
    p = C.page(isolated=True)
    STATE = r"""(async () => { await __T.frame();
      const sel = document.querySelector('.choice.selected'), fl = document.getElementById('flagBtn'), a = document.activeElement;
      const q = session.questions[session.index];
      return {i: session.index, sel: sel ? sel.dataset.letter : null, conf: !!document.querySelector('.confidence-prompt'),
        fb: !!document.querySelector('.feedback-banner'), rec: session.records ? session.records[session.index] : null,
        ans: session.answers ? session.answers[session.index] : null, n: loadAttempts().length,
        flagBtn: fl ? fl.classList.contains('flagged') : null, flagged: isFlagged(q.id),
        focus: a ? (a.id || a.className || a.tagName) : ''}; })()"""
    read = lambda: p.js(STATE)
    blur = lambda: p.js("document.activeElement && document.activeElement.blur && document.activeElement.blur(), 1")
    try:
        p.goto(C.server.base + "gastro/index.html")
        p.wait("typeof DATA!=='undefined' && DATA && document.querySelectorAll('.exam-card').length", timeout=20)
        p.js("loadAllQuestions().then(() => 1)", timeout=30)
        sdl = p.js("""(()=>{ for (const e of DATA.exams) for (const s of e.sdls)
            if (s.questions.filter(q => q.batch !== 3 && q.batch !== 4 && q.batch !== 5 && q.stem && q.correct).length >= 3) return s.sdlNumber;
          return null; })()""")
        if not sdl:
            record(S, "keys", False, "no SDL with 3 questions")
            return
        p.js("location.hash='practice/%d/all/new'" % sdl)
        p.wait("typeof session!=='undefined' && session && session.mode==='practice' && document.querySelectorAll('.choice[data-letter]').length", timeout=20)
        hint = p.js("(document.querySelector('.q-keys') || {}).textContent || ''")
        record(S, "practice: keyboard note is on the question", "A–E" in hint and "F flags" in hint and "Enter" in hint, hint)

        s0 = read(); blur()
        press(p, "a"); a = read()
        record(S, "practice: A picks A", a["sel"] == "A" and a["conf"] and a["rec"] is None, json.dumps(a))
        press(p, "2"); b = read()
        record(S, "practice: 2 picks B while the confidence prompt is up", b["sel"] == "B" and b["conf"] and b["rec"] is None and b["n"] == s0["n"],
               "focus was on %s" % a["focus"] if b["sel"] == "B" else json.dumps(b))
        blur(); press(p, "Enter"); e = read()
        record(S, "practice: Enter while the confidence prompt is up answers nothing",
               e["sel"] == "B" and e["conf"] and not e["fb"] and e["rec"] is None and e["n"] == s0["n"], json.dumps(e))
        p.js("document.getElementById('confConfident').focus(), 1"); press(p, "Enter"); ans = read()
        record(S, "practice: Enter on the focused Confident button answers",
               ans["fb"] and (ans["rec"] or {}).get("letter") == "B" and ans["rec"]["confidence"] == "confident" and ans["n"] == s0["n"] + 1, json.dumps(ans))
        press(p, "Enter"); nx = read()
        record(S, "practice: Enter after the answer goes to the next question",
               nx["i"] == 1 and nx["rec"] is None and not nx["fb"] and nx["n"] == s0["n"] + 1, "focus was on %s; %s" % (ans["focus"], json.dumps(nx)))
        press(p, "f"); f1 = read(); press(p, "f"); f2 = read()
        record(S, "practice: F flags, F again unflags",
               nx["flagBtn"] is False and f1["flagBtn"] and f1["flagged"] and f2["flagBtn"] is False and not f2["flagged"] and f2["i"] == 1,
               json.dumps([nx["flagBtn"], f1["flagBtn"], f2["flagBtn"]]))
        p.js("__T.click('#reportBtn')"); p.wait("document.getElementById('rfNote')", timeout=5)
        p.js("document.getElementById('rfNote').focus(), 1")
        for k in ("a", "2", "f"): press(p, k)
        t = read(); note = p.js("document.getElementById('rfNote').value")
        record(S, "practice: typing in a text field picks nothing",
               note == "a2f" and t["sel"] is None and not t["conf"] and not t["flagged"] and t["i"] == 1, "note %r; %s" % (note, json.dumps(t)))
        p.js("document.getElementById('rfCancel') && document.getElementById('rfCancel').click(), 1")
        C.shot(p, "keys-practice")

        BANK = """const f = findSdl(%d); window.__bank = session.questions.slice(0, 2)
            .map(q => Object.assign({}, q, {sdlNumber: f.sdl.sdlNumber, sdlTitle: f.sdl.title, examNumber: f.examNumber}));""" % sdl
        p.js("(()=>{ %s return 1; })()" % BANK)
        p.js("""(()=>{ saveSettings(Object.assign(loadSettings(), {examInstantFeedback: true}));
          beginExamSession(findSdl(%d).examNumber, __bank, {timed: false}); return 1; })()""" % sdl)
        p.wait("session.mode==='exam' && document.querySelectorAll('.choice[data-letter]').length", timeout=5)
        hint = p.js("(document.querySelector('.q-keys') || {}).textContent || ''")
        record(S, "exam: keyboard note is on the question", "A–E" in hint and "F flags" in hint, hint)
        blur()
        press(p, "b"); x1 = read()
        press(p, "Enter"); x2 = read()
        press(p, "1"); x3 = read()
        press(p, "f"); x4 = read(); press(p, "f"); x5 = read()
        ok = (x1["ans"] == "B" and x1["fb"] and x1["i"] == 0 and x2["i"] == 1 and not x2["fb"] and x3["ans"] == "A"
              and x4["flagged"] != x3["flagged"] and x5["flagged"] == x3["flagged"])
        record(S, "exam (instant feedback): B answers, Enter goes on, 1 answers, F flags", ok, json.dumps([x1, x2, x3, x4]) if not ok else "")
        p.js("""(()=>{ saveSettings(Object.assign(loadSettings(), {examInstantFeedback: false}));
          beginExamSession(findSdl(%d).examNumber, __bank, {timed: false}); return 1; })()""" % sdl)
        p.wait("session.mode==='exam' && document.querySelectorAll('.choice[data-letter]:not([disabled])').length && !document.querySelector('.feedback-banner')", timeout=5)
        blur()
        press(p, "b"); y1 = read()
        blur(); press(p, "Enter"); y2 = read()
        ok = y1["ans"] == "B" and not y1["fb"] and y1["i"] == 0 and y2["i"] == 1 and y2["ans"] is None
        record(S, "exam: B picks, Enter goes to the next question", ok, json.dumps([y1, y2]) if not ok else "")
        p.js("saveSettings(Object.assign(loadSettings(), {examInstantFeedback: false})), 1")

        views = (
            ("flagged review", "session = {mode: 'flagged', questions: __bank, index: 0, records: [null, null], pendingLetter: null}; renderFlaggedQuestion();", True),
            ("review queue", "session = {mode: 'review', queueLabel: 'Review', questions: __bank, index: 0, records: [null, null], pendingLetter: null}; renderReviewQuestion();", True),
            ("#q/<id>", "location.hash = 'q/' + __bank[0].id;", False),
        )
        for name, setup, more in views:
            p.js("(()=>{ %s return 1; })()" % setup)
            p.wait("session.mode!=='exam' && session.questions[0].id===__bank[0].id && session.questions.length===%d && !session.records[0]"
                   " && document.querySelectorAll('.choice[data-letter]:not([disabled])').length" % (2 if more else 1), timeout=10)
            hint = p.js("(document.querySelector('.q-keys') || {}).textContent || ''")
            record(S, "%s: keyboard note is on the question" % name, "A–E" in hint and "F flags" in hint, hint)
            blur(); v0 = read()
            press(p, "b"); v1 = read()
            press(p, "1"); v2 = read()
            blur(); press(p, "Enter"); v3 = read()
            p.js("document.getElementById('confConfident').focus(), 1"); press(p, "Enter"); v4 = read()
            if more: press(p, "Enter")
            v5 = read()
            press(p, "f"); v6 = read(); press(p, "f"); v7 = read()
            ok = (v1["sel"] == "B" and v1["conf"] and v2["sel"] == "A" and v2["conf"] and v2["rec"] is None
                  and v3["conf"] and v3["rec"] is None and v3["n"] == v0["n"]
                  and v4["fb"] and (v4["rec"] or {}).get("letter") == "A" and v4["rec"]["confidence"] == "confident" and v4["n"] == v0["n"] + 1
                  and v5["i"] == (1 if more else 0) and v6["flagged"] != v5["flagged"] and v7["flagged"] == v5["flagged"])
            record(S, "%s: B, then 1, pick; Enter waits for Confident%s; F flags" % (name, ", then goes on" if more else ""), ok,
                   json.dumps([v1, v2, v3, v4, v5, v6]) if not ok else "")
        p.js("localStorage.setItem('qbank_wrongflash_v1', '0'), 1")
        p.wait("!document.querySelector('.wrong-flash-overlay')", timeout=8)
        C.shot(p, "keys-q")
        errs = p.take_errors()
        record(S, "keys: no console errors", not errs, fmt_errs(errs))
    except Exception as e:
        record(S, "keys (run)", False, "%s" % e)
        if VERBOSE: traceback.print_exc()
    finally:
        p.close()
    record(S, "total", True, "", time.time() - t0)


def navigator_ok(r):
    return isinstance(r, dict) and r.get("scope")


# ─────────────────────────────────────────────────────────── main
def main():
    global VERBOSE
    ap = argparse.ArgumentParser(description="OCOM Question Hub regression tests (see the docstring at the top of this file)")
    ap.add_argument("--quick", action="store_true", help="smoke subset (< 1 min)")
    ap.add_argument("--maps", default="", help="comma-separated atlas map ids for the map sweep")
    ap.add_argument("--blocks", default="", help="comma-separated block folders (default: all)")
    ap.add_argument("--only", default="", help="sections to run: data,hub,blocks,atlas,features,offline")
    ap.add_argument("--shots", nargs="?", const=os.path.join(tempfile.gettempdir(), "qbank-test-shots"), default=None, help="save screenshots here")
    ap.add_argument("--phone", action="store_true", help="phone viewport (390x844, touch)")
    ap.add_argument("--dark", action="store_true", help="dark colour scheme")
    ap.add_argument("--viewport", default="", metavar="WxH",
                    help="any viewport, e.g. 466x678 (iPhone Duo folded), 626x890 / 890x626 (unfolded); touch + mobile emulation when W < 1024")
    ap.add_argument("--jobs", type=int, default=6, help="parallel browser tabs (default 6)")
    ap.add_argument("--headed", action="store_true", help="show the Chrome window")
    ap.add_argument("--root", default=None, help="serve and check this copy of the site instead of the repo")
    ap.add_argument("-v", "--verbose", action="store_true", help="print every check as it runs")
    args = ap.parse_args()
    VERBOSE = args.verbose
    if args.viewport:   # m65: run at any size (overrides --phone's 390x844)
        m = re.fullmatch(r"\s*(\d+)\s*[xX×]\s*(\d+)\s*", args.viewport)
        if not m: ap.error("--viewport wants WxH, e.g. 466x678")
        args.vp = (int(m.group(1)), int(m.group(2))); args.mobile = args.vp[0] < 1024
    else:
        args.vp = (390, 844) if args.phone else (1366, 900); args.mobile = args.phone
    global ROOT
    if args.root: ROOT = os.path.abspath(args.root)
    only = set(x.strip() for x in args.only.split(",") if x.strip()) or {"data", "hub", "blocks", "atlas", "features", "offline"}
    if args.shots: os.makedirs(args.shots, exist_ok=True)

    T0 = time.time()
    print("OCOM Question Hub tests — %s%s%s" % ("quick" if args.quick else "full", (" · %dx%d%s" % (args.vp + (" touch" if args.mobile else "",))) if args.viewport else (" · phone" if args.phone else ""), " · dark" if args.dark else ""), flush=True)
    A = atlas_model()
    BQ, QS = {}, None
    if "data" in only or "blocks" in only:
        t = time.time()
        if "data" in only:
            print("· data checks", flush=True)
            BQ, QS = check_data(A)
        else:
            QS = js_json(os.path.join(ROOT, "resources", "atlas-qstates.js"), "window.ATLAS_QSTATES=")
        print("  data: %.1fs" % (time.time() - t), flush=True)

    browser_secs = only - {"data"}
    if browser_secs:
        server = Server(ROOT)
        browser = Browser(headless=not args.headed)
        C = Ctx(args, server, browser)
        print("· serving %s on %s · Chrome on port %d" % (ROOT, server.base, browser.port), flush=True)
        try:
            jobs = []
            blocks = [b for b in (args.blocks.split(",") if args.blocks else block_dirs()) if b]
            if args.quick and not args.blocks: blocks = blocks[:3]
            ids = A["ids"]
            if args.maps:
                want = [x.strip() for x in args.maps.split(",") if x.strip()]
                unknown = [x for x in want if x not in ids]
                if unknown: record("atlas", "--maps ids exist", False, ",".join(unknown))
                ids = [x for x in want if x in ids]
            elif args.quick:
                mv = [v for v in ids if v in A["stubs"]]; st = [v for v in ids if v not in A["stubs"]]
                ids = st[:6] + [x for x in ("rtasim", "aasim", "nephflow", "coagflow", "pthsim", "tftsim") if x in A["stubs"]][:6]
                if len(ids) < 12: ids += mv[:12 - len(ids)]
            ex = cf.ThreadPoolExecutor(max_workers=max(1, args.jobs))
            futs = {}
            chunks = []
            if "atlas" in only:
                nch = max(1, min(len(ids), args.jobs * 2 if not args.quick else args.jobs))
                chunks = balanced_chunks(ids, A["stubs"], nch)
                for i, ch in enumerate(chunks):
                    futs[ex.submit(test_map_chunk, C, ch, "chunk%d" % i)] = ("atlas", ch)
            if "hub" in only:
                futs[ex.submit(test_hub, C)] = ("hub", None)
                futs[ex.submit(test_qsearch, C)] = ("hub", None)
                futs[ex.submit(test_sam, C)] = ("hub", None)
            if "features" in only: futs[ex.submit(test_features, C, A)] = ("features", None)
            if "blocks" in only:
                for b in blocks: futs[ex.submit(test_block, C, b, BQ, QS)] = ("block", b)
            stats = {"maps": 0, "moving": 0, "clicks": 0}
            for f in cf.as_completed(futs):
                kind, what = futs[f]
                try:
                    r = f.result()
                    if kind == "atlas" and r:
                        for k in stats: stats[k] += r[k]
                except Exception as e:
                    record(kind, "task %s" % (what if isinstance(what, str) else (what[0] + "…" if what else "")), False, "%s" % e)
            ex.shutdown()
            # after the block tabs, not beside them: tabs share localStorage, and two tabs logging answers at once
            # overwrite each other's attempt log (the psych tab's #sdlwrong would come up empty)
            if "blocks" in only and WHYNOT_Q[0] in blocks: test_whynot(C)
            if "hub" in only and "blocks" in only and WEAK_BLOCK in blocks: test_weakspots(C)
            if "blocks" in only: test_split(C)
            if "blocks" in only: test_skip(C)
            if "blocks" in only: test_keys(C)
            if "atlas" in only:
                failed = [r for r in RESULTS if r[0] == "atlas" and r[1].startswith("map ") and r[2] == "FAIL"]
                record("atlas", "every map opens + renders; moving maps: every switch", not failed and stats["maps"] == len(ids),
                       "%d/%d maps opened, %d moving, %d switch clicks, %d maps with problems" % (stats["maps"], len(ids), stats["moving"], stats["clicks"], len(failed)))
            if "offline" in only:
                print("· offline checks", flush=True)
                test_offline(C)
                test_saveall(C)
        finally:
            browser.close()
            server.close()

    # ── table
    total = time.time() - T0
    rows = [r for r in RESULTS if not (r[1] == "total")]
    w1 = max([len(r[0]) for r in rows] + [7]); w2 = min(70, max([len(r[1]) for r in rows] + [5]))
    print("\n%-*s  %-*s  %-6s %s" % (w1, "SECTION", w2, "CHECK", "RESULT", "DETAIL"))
    print("-" * (w1 + w2 + 40))
    for s, c, st, d, secs in rows:
        print("%-*s  %-*s  %-6s %s" % (w1, s, w2, c[:w2], st, (d[:160] + ("  (%.1fs)" % secs if secs >= 1 else ""))))
    nf = sum(1 for r in rows if r[2] == "FAIL"); nw = sum(1 for r in rows if r[2] == "WARN"); npass = sum(1 for r in rows if r[2] == "PASS")
    print("-" * (w1 + w2 + 40))
    print("%d passed, %d failed, %d warnings in %.1fs%s" % (npass, nf, nw, total, (" · screenshots: " + args.shots) if args.shots else ""))
    sys.exit(1 if nf else 0)


if __name__ == "__main__":
    main()
