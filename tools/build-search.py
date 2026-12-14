#!/usr/bin/env python3
"""Build the hub's question search index (m66).

    python3 tools/build-search.py          # also run at the end of tools/build-atlas.py

Run it after any <block>/data.js change (tools/test-site.py fails when the index is stale: each block's data.js hash and
question ids are written into the index and compared).

The hub (index.html) does not load this on page load, and not when the search box is merely focused. The first time a
query is typed (or question search is opened with a query) it loads resources/qsearch.js — a small manifest — and only the
letter shards that query needs. Snippet text for the rows on screen comes from a second set of parts. The rest is fetched
in the background afterwards, so a later search still works offline. The ~20 MB of data.js files are never loaded on the hub.

What is searchable: the stem, the keyed answer, the explanation's first sentence and the rest of the explanation/boardPrep,
normalized like the hub's atlas search (norm() in index.html = atlas_norm in build-atlas.py) and split into words.
Three inverted lists per word:
  P  the questions whose stem or keyed answer has the word   (ranked highest)
  S  the questions that have it in the explanation's first sentence (but not P)
  E  the questions that have it only later in the explanation or boardPrep (ranked lowest)
Each list is the ascending question numbers, delta-encoded in base 45 with a terminal/continuation alphabet (see enc()),
so no separators and most gaps are one character. Stop words, the question template's words ("best", "explains") and words
in more than DROP_DF of all questions are left out of P/S (listed in `stop`, so the hub ignores them in a query instead of
finding nothing). They stay in the snippet position lists, because a multi-word phrase ("failure of the heart") is matched
against the stem opening as a run of whole words.

Shards (resources/qs/):
  w-<letter>.js   indexed words that start with that letter, their P!S postings, and snippet word-positions for every
                  word (indexed or not) that starts with that letter. "+" is w-plus.js.
  p<N>.js         PART questions: id (front-coded) and the stem snippet, in question-number order.

Manifest: window.QSEARCH = {
  v: 2, n, blocks: [[folder, short name, hub tile title]], src: {folder: first 10 hex of sha1(data.js)},
  sdls: [[block index, sdlNumber, title, number of questions]] — questions are numbered in this order, SDL by SDL,
  stop: "words not indexed",
  w: {letter: "w-<letter>.js"}, pf: ["p0.js", …], parts: [[first question number, count], …] }
"""
import hashlib, json, re, struct, sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "resources" / "qsearch.js"
QS = ROOT / "resources" / "qs"
SNIP = 72           # snippet length (characters of the stem)
DROP_DF = 0.25      # words in more than this share of questions are not indexed
PART = 400          # questions per snippet part
HEAD = "/* Built by tools/build-search.py — do not edit. */\n"

SHORT = {"psych": "Psych", "neuro": "Neuro", "endocrine": "Endocrine", "eent": "EENT", "pulm": "Pulm",
         "ortho": "Ortho", "rheum": "Rheum", "nephro": "Nephro", "gastro": "Gastro", "omm": "OMM", "omm_final": "OMM Final",
         "research": "Research", "research_final": "Research Final", "geriatrics": "Geri",
         "obgyn": "OB/GYN", "critical_care": "Critical Care", "em": "EM", "peds": "Peds"}
STOP = set("""a an the and or nor but of to in on at by for with from into onto over under as is are was were be been being
am it its this that these those which who whom whose what when where why how than then so such not no do does did has have
had having he she his her him they them their there here we our you your i me my can could would should will shall may might
must also both either neither each any all most more very just only other others own same s t
best following explains describes shows likely according rather directly which""".split())   # + the question template

GREEK = {"α": " alpha ", "β": " beta ", "γ": " gamma ", "δ": " delta ", "κ": " kappa ", "ε": " epsilon ", "μ": " mu "}
SUBSUP = str.maketrans("₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", "01234567890123456789+-")


def norm(t):
    """= atlas_norm (tools/build-atlas.py) and norm() in index.html, plus accents dropped (index.html does that too)"""
    import unicodedata
    t = str(t).lower()
    for k, v in GREEK.items():
        t = t.replace(k, v)
    t = t.translate(SUBSUP)
    t = "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"['’‘`]", "", t)
    t = re.sub(r"[‐‑‒–—―\-/]", " ", t)
    t = re.sub(r"[^a-z0-9+ ]", " ", t)
    return re.sub(r"\s+", " ", t).strip()


# the explanation's first sentence — the same rule as expl_lead in build-atlas.py / atlasLead in shared/app.js
LEAD_END = re.compile(r"(?<!\b[A-Z])[.!?]+(?=\s|$)")


def expl_lead(expl):
    m = LEAD_END.search(expl or "")
    return expl[:m.end()] if m else (expl or "")


def answer_text(q):
    a = (q.get("choices") or {}).get(q.get("correct"), "")
    if isinstance(a, list):          # grid questions: a row of cells
        a = " ".join(str(x) for x in a)
    elif isinstance(a, dict):
        a = " ".join(str(x) for x in a.values())
    return str(a)


def snippet(stem):
    s = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", stem or "")).strip()
    if len(s) <= SNIP:
        return s
    return s[:SNIP].rsplit(" ", 1)[0].rstrip(",;:") + "…"


# base-45 varint: digits 0-44 as continuation chars C, the last digit as a terminal char T (both avoid " and \)
ALPHA = "".join(chr(c) for c in range(0x23, 0x7F) if chr(c) != "\\")   # 91 printable chars
T, C = ALPHA[:45], ALPHA[45:90]


def enc(nums):
    out, prev = [], -1
    for n in nums:
        d = n - prev - 1          # gaps start at 0
        prev = n
        digs = []
        while True:
            digs.append(d % 45)
            d //= 45
            if not d:
                break
        digs.reverse()
        out.append("".join(C[x] for x in digs[:-1]) + T[digs[-1]])
    return "".join(out)


def dec(s):
    """the reverse of enc (the hub's decoder is the same loop in JS) — used by the self-check below"""
    out, prev, v = [], -1, 0
    for ch in s:
        i = C.find(ch)
        if i >= 0:
            v = v * 45 + i
            continue
        v = v * 45 + T.index(ch)
        prev = prev + 1 + v
        out.append(prev)
        v = 0
    return out


# snippet word-positions: same question delta as enc(), then one terminal char per position in that snippet, then '~'
# (the one alphabet character enc() does not use). A word twice in one opening keeps both positions.
END = ALPHA[90]


def enc_pos(pairs):
    by = defaultdict(list)
    for q, pos in pairs:
        by[q].append(pos)
    out, prev = [], -1
    for q in sorted(by):
        d = q - prev - 1
        prev = q
        digs = []
        while True:
            digs.append(d % 45)
            d //= 45
            if not d:
                break
        digs.reverse()
        out.append("".join(C[x] for x in digs[:-1]) + T[digs[-1]])
        for pos in sorted(by[q]):
            out.append(T[pos])
        out.append(END)
    return "".join(out)


def dec_pos(s):
    """-> list of (question number, [positions])"""
    out, prev, v, i, n = [], -1, 0, 0, len(s)
    while i < n:
        ch = s[i]
        i += 1
        ci = C.find(ch)
        if ci >= 0:
            v = v * 45 + ci
            continue
        v = v * 45 + T.index(ch)
        prev = prev + 1 + v
        v = 0
        ps = []
        while i < n and s[i] != END:
            ps.append(T.index(s[i]))
            i += 1
        i += 1
        out.append((prev, ps))
    return out


def shard_name(ch):
    if ch == "+":
        return "w-plus.js"
    return "w-%s.js" % ch


def f32(x):
    """Float32Array store, the way the hub's scorer keeps a running total"""
    return struct.unpack("f", struct.pack("f", float(x)))[0]


def front_code(words):
    """words (sorted, or ids in order), each written as one capital letter (A + how many leading characters it shares with the word before,
    at most 25) and the rest of it: "pheochromocytoma" after "pheochromocytes" → "Noma" (words and ids have no capitals, so the
    capital marks where each word starts)"""
    out, prev = [], ""
    for w in words:
        k = 0
        while k < min(len(w), len(prev), 25) and w[k] == prev[k]:
            k += 1
        out.append(chr(65 + k) + w[k:])
        prev = w
    return "".join(out)


def unfront(s):
    out, prev = [], ""
    for m in re.finditer(r"[A-Z][^A-Z]*", s):
        w = prev[:ord(m.group(0)[0]) - 65] + m.group(0)[1:]
        out.append(w)
        prev = w
    return out


def blocks_in_hub():
    hub = (ROOT / "index.html").read_text(encoding="utf-8")
    out = []
    for m in re.finditer(r'<a class="block-card[^"]*" href="([a-z0-9_-]+)/index\.html">\s*<div class="block-title">([^<]*)</div>', hub):
        b, title = m.group(1), m.group(2).strip()
        if b not in [x[0] for x in out] and (ROOT / b / "data.js").exists():
            out.append((b, SHORT.get(b, b.capitalize()), title))
    for b in re.findall(r'href="([a-z0-9_-]+)/index\.html"', hub):   # any other block link (no tile title)
        if b not in [x[0] for x in out] and (ROOT / b / "data.js").exists():
            out.append((b, SHORT.get(b, b.capitalize()), SHORT.get(b, b.capitalize()) + " block"))
    return out


def load_block(b):
    raw = (ROOT / b / "data.js").read_text(encoding="utf-8")
    data = json.loads(raw[raw.index("=") + 1:].strip().rstrip(";"))
    return raw, data


def logical():
    """The index the hub scores against, before it is split into shards. Same postings as the old single file."""
    blocks = blocks_in_hub()
    sdls, qs, src = [], [], {}
    texts = []      # (primary words, first-sentence words, later-explanation words) per question
    for bi, (b, _, _) in enumerate(blocks):
        raw, data = load_block(b)
        src[b] = hashlib.sha1(raw.encode("utf-8")).hexdigest()[:10]
        for ex in data["exams"]:
            for sdl in ex["sdls"]:
                si = len(sdls)
                sdls.append([bi, sdl.get("sdlNumber"), sdl.get("title") or "", len(sdl["questions"])])
                for q in sdl["questions"]:
                    qs.append([si, q["id"], snippet(q.get("stem"))])
                    expl = q.get("explanation") or ""
                    lead = expl_lead(expl)
                    rest = expl[len(lead):] + " " + (q.get("boardPrep") or "")
                    prim = set(norm(q.get("stem", "") + " " + answer_text(q)).split())
                    sec = set(norm(lead).split()) - prim
                    tert = set(norm(rest).split()) - prim - sec
                    texts.append((prim, sec, tert))
    n = len(qs)
    df = {}
    for p, s, e in texts:
        for w in p | s | e:
            df[w] = df.get(w, 0) + 1
    drop = {w for w, c in df.items() if c > DROP_DF * n} | (STOP & set(df))
    P, S, E = {}, {}, {}
    pos = defaultdict(list)     # word -> [(question, position in the normalized snippet)]
    for i, (p, s, e) in enumerate(texts):
        for w in p:
            if w not in drop:
                P.setdefault(w, []).append(i)
        for w in s:
            if w not in drop:
                S.setdefault(w, []).append(i)
        for w in e:
            if w not in drop:
                E.setdefault(w, []).append(i)
        for j, w in enumerate(norm(qs[i][2]).split()):
            pos[w].append((i, j))
    words = sorted(set(P) | set(S) | set(E))
    post = []
    for w in words:
        parts = [enc(P.get(w, [])), enc(S.get(w, [])), enc(E.get(w, []))]
        while len(parts) > 1 and not parts[-1]:
            parts.pop()
        post.append("!".join(parts))
    fc = front_code(words)
    assert unfront(fc) == words
    for w, x in zip(words, post):
        parts = x.split("!")
        a = parts[0]
        b2 = parts[1] if len(parts) > 1 else ""
        c2 = parts[2] if len(parts) > 2 else ""
        assert dec(a) == P.get(w, []) and dec(b2) == S.get(w, []) and dec(c2) == E.get(w, []), w
    # positions rebuild every stem opening, so a phrase check on them equals a substring check on the snippet
    got = [[] for _ in range(n)]
    pos_enc = {}
    for w in sorted(pos):
        pos_enc[w] = enc_pos(pos[w])
        assert dec_pos(pos_enc[w]) == [(q, sorted(ps)) for q, ps in _group_pos(pos[w])], w
        for q, ps in dec_pos(pos_enc[w]):
            for p in ps:
                got[q].append((p, w))
    snips = [q[2] for q in qs]
    for i, s in enumerate(snips):
        have = [w for _, w in sorted(got[i])]
        assert have == norm(s).split(), (i, have, norm(s).split())
    return {"n": n, "blocks": [list(x) for x in blocks], "src": src, "sdls": sdls,
            "ids": [q[1] for q in qs], "snip": snips, "words": words, "post": post,
            "stop": sorted(drop), "pos": pos_enc}


def _group_pos(pairs):
    by = defaultdict(list)
    for q, p in pairs:
        by[q].append(p)
    return [(q, by[q]) for q in sorted(by)]


def shard_name_ok(ch):
    return len(ch) == 1 and (ch.isalnum() or ch == "+")


def write_index(ix):
    """Write the manifest and shards. Returns (manifest, bytes of each file)."""
    by_w, by_p = defaultdict(list), defaultdict(list)
    for w, post in zip(ix["words"], ix["post"]):
        by_w[w[0]].append((w, post))
    for w, encs in ix["pos"].items():
        by_p[w[0]].append((w, encs))
    letters = sorted(set(by_w) | set(by_p))
    for ch in letters:
        if not shard_name_ok(ch):
            raise SystemExit("search word starts with %r — shard name would not be safe" % ch)
    wmap = {ch: shard_name(ch) for ch in letters}
    parts, pf = [], []
    for start in range(0, ix["n"], PART):
        pf.append("p%d.js" % (start // PART))
        parts.append([start, min(PART, ix["n"] - start)])
    manifest = {"v": 2, "n": ix["n"], "blocks": ix["blocks"], "src": ix["src"], "sdls": ix["sdls"],
                "stop": " ".join(ix["stop"]), "w": wmap, "pf": pf, "parts": parts}
    files = {}
    files["qsearch.js"] = (HEAD + "window.QSEARCH=" + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n")
    for ch in letters:
        ww = [w for w, _ in by_w.get(ch, [])]
        pp = [p for _, p in by_w.get(ch, [])]
        sw = [w for w, _ in sorted(by_p.get(ch, []))]
        sp = [encs for _, encs in sorted(by_p.get(ch, []))]
        obj = {"w": front_code(ww), "p": " ".join(pp), "sw": front_code(sw), "sp": " ".join(sp)}
        assert unfront(obj["w"]) == ww and unfront(obj["sw"]) == sw
        files[wmap[ch]] = HEAD + "window.QSW=window.QSW||{};QSW[" + json.dumps(ch) + "]=" + json.dumps(
            obj, ensure_ascii=False, separators=(",", ":")) + ";\n"
    for i, (start, count) in enumerate(parts):
        obj = {"a": start, "ids": front_code(ix["ids"][start:start + count]), "snip": ix["snip"][start:start + count]}
        assert unfront(obj["ids"]) == ix["ids"][start:start + count]
        files[pf[i]] = HEAD + "window.QSP=window.QSP||{};QSP[%d]=" % i + json.dumps(
            obj, ensure_ascii=False, separators=(",", ":")) + ";\n"
    QS.mkdir(exist_ok=True)
    keep = set(wmap.values()) | set(pf)
    for name in keep:
        (QS / name).write_text(files[name], encoding="utf-8")
    for old in QS.glob("*.js"):
        if old.name not in keep:
            old.unlink()
    OUT.write_text(files["qsearch.js"], encoding="utf-8")
    return manifest


def _js_body(path, marker):
    s = path.read_text(encoding="utf-8")
    i = s.index(marker) + len(marker)
    body = s[i:].strip()
    if body.endswith(";"):
        body = body[:-1]
    return json.loads(body)


def load_disk():
    """The shards on disk, decoded into the shape rank() scores."""
    man = _js_body(OUT, "window.QSEARCH=")
    by = {}
    pos = {}
    for ch, name in man["w"].items():
        obj = _js_body(QS / name, "QSW[" + json.dumps(ch) + "]=")
        words, post = unfront(obj["w"]), (obj["p"].split(" ") if obj["p"] else [])
        sw, sp = unfront(obj["sw"]), (obj["sp"].split(" ") if obj["sp"] else [])
        if len(words) != len(post) or len(sw) != len(sp):
            raise AssertionError("shard %s does not line up" % name)
        by[ch] = {"words": words, "post": post, "cache": [None] * len(words)}
        for w, encs in zip(sw, sp):
            pos[w] = {q: ps for q, ps in dec_pos(encs)}
    snip, ids = [None] * man["n"], [None] * man["n"]
    for i, name in enumerate(man["pf"]):
        obj = _js_body(QS / name, "QSP[%d]=" % i)
        start, count = man["parts"][i]
        got = unfront(obj["ids"])
        if obj["a"] != start or len(got) != count or len(obj["snip"]) != count:
            raise AssertionError("part %s does not line up" % name)
        ids[start:start + count] = got
        snip[start:start + count] = obj["snip"]
    if any(x is None for x in ids):
        raise AssertionError("snippet parts do not cover every question")
    return {"n": man["n"], "blocks": man["blocks"], "sdls": man["sdls"], "stop": set(man["stop"].split(" ")),
            "by": by, "pos": pos, "snip": snip, "ids": ids, "snip_n": [None] * man["n"],
            "qsdl": _qsdl(man)}


def _qsdl(man):
    out = [0] * man["n"]
    k = 0
    for si, row in enumerate(man["sdls"]):
        for _ in range(row[3]):
            out[k] = si
            k += 1
    if k != man["n"]:
        raise AssertionError("SDL counts do not add up")
    return out


def _loc(ix, w):
    sh = ix["by"].get(w[:1] if w else "")
    if not sh:
        return None
    words, lo, hi = sh["words"], 0, len(sh["words"])
    while lo < hi:
        m = (lo + hi) // 2
        if words[m] < w:
            lo = m + 1
        else:
            hi = m
    if lo < len(words) and words[lo] == w:
        return sh, lo
    return None


def _lists(sh, i):
    if sh["cache"][i] is None:
        parts = sh["post"][i].split("!")
        a = parts[0]
        b = parts[1] if len(parts) > 1 else ""
        c = parts[2] if len(parts) > 2 else ""
        sh["cache"][i] = (dec(a), dec(b) if b else [], dec(c) if c else [])
    return sh["cache"][i]


def _matches(ix, w):
    """the hub's matches(): itself, a plural or singular, then longer words it starts (at most 120)"""
    out, seen = [], set()

    def add(loc, qual):
        if loc is None:
            return
        sh, i = loc
        key = (w[:1], i)
        if key in seen:
            return
        seen.add(key)
        out.append((qual, sh, i))

    add(_loc(ix, w), 1.0)
    forms = [w + "s", w + "es", w[:-3] + "y" if w.endswith("ies") else "", w[:-1] + "ies" if w.endswith("y") else "",
             w[:-1] if len(w) > 3 and w.endswith("s") else "", w[:-2] if len(w) > 4 and w.endswith("es") else ""]
    for f in forms:
        if f:
            add(_loc(ix, f), 0.95)
    if len(w) >= 3:
        sh = ix["by"].get(w[:1])
        if sh:
            words, lo, hi = sh["words"], 0, len(sh["words"])
            while lo < hi:
                m = (lo + hi) // 2
                if words[m] < w:
                    lo = m + 1
                else:
                    hi = m
            n = 0
            while lo < len(words) and words[lo].startswith(w) and n < 120:
                add((sh, lo), 0.75)
                lo += 1
                n += 1
    return out


def _abbr():
    raw = (ROOT / "resources" / "atlas-home.js").read_text(encoding="utf-8")
    i = raw.index("window.ATLAS_HOME=")
    body = raw[i + len("window.ATLAS_HOME="):].strip()
    if body.endswith(";"):
        body = body[:-1]
    data = json.loads(body)
    return {norm(k): [norm(v) for v in vs] for k, vs in (data.get("abbr") or {}).items()}


def _variants(qn, abbr):
    """variants() in index.html — abbreviations spelled out, at most 8, memoised by the caller"""
    words = qn.split(" ")

    def meanings(w):
        if w in abbr:
            return abbr[w]
        m = re.fullmatch(r"([a-z]+)(\d+[a-z]?)", w)
        if m and m.group(1) in abbr:
            return [x + " type " + m.group(2) for x in abbr[m.group(1)]] + [x + " " + m.group(2) for x in abbr[m.group(1)]]
        return None

    out = list(meanings(qn) or [])
    if len(words) > 1:
        for i, w in enumerate(words):
            for x in meanings(w) or []:
                c = words[:]
                c[i] = x
                out.append(" ".join(c))
    dedup = []
    for x in out:
        if x != qn and x not in dedup:
            dedup.append(x)
    return dedup[:8]


def _phrase_pos(ix, qn, i):
    ws = [w for w in qn.split(" ") if w]
    if len(ws) < 2:
        return False
    lists = []
    for w in ws:
        ps = ix["pos"].get(w, {}).get(i)
        if not ps:
            return False
        lists.append(ps)
    for p in lists[0]:
        if all((p + k) in lists[k] for k in range(1, len(lists))):
            return True
    return False


def _phrase_snip(ix, qn, i):
    if ix["snip_n"][i] is None:
        ix["snip_n"][i] = " " + norm(ix["snip"][i]) + " "
    return (" " + qn + " ") in ix["snip_n"][i]


def rank(ix, raw, phrase, abbr):
    """The hub's search(), in question-number order of descending score. phrase is 'pos' (shards) or 'snip' (the old check)."""
    qn = norm(raw or "")
    hits = {}
    if not qn:
        return []

    def score1(text, cut, strict):
        ws = []
        for w in text.split(" "):
            if w and w not in ix["stop"] and w not in ws:
                ws.append(w)
        if not ws:
            return
        k, n = len(ws), ix["n"]
        cnt = [0] * n
        tot = [0.0] * n
        best = [0.0] * n
        for w in ws:
            best = [0.0] * n
            for qual, sh, wi in _matches(ix, w):
                prim, sec, tert = _lists(sh, wi)
                for i in prim:
                    if qual > best[i]:
                        best[i] = f32(qual)
                for i in sec:
                    v = qual * 0.6
                    if v > best[i]:
                        best[i] = f32(v)
                for i in tert:
                    v = qual * 0.35
                    if v > best[i]:
                        best[i] = f32(v)
            for i in range(n):
                if best[i]:
                    cnt[i] += 1
                    tot[i] = f32(tot[i] + best[i])
        need = k if strict or k == 1 else max(1, k - 1)
        titled = {}

        def in_title(si):
            if si not in titled:
                t = " " + norm(ix["sdls"][si][2]) + " "
                titled[si] = all((" " + w) in t for w in ws)
            return titled[si]

        for i in range(n):
            if cnt[i] < need:
                continue
            all_w = cnt[i] == k
            avg = tot[i] / k
            if phrase == "pos":
                ph = all_w and (avg >= 0.95 if k == 1 else _phrase_pos(ix, text, i))
            else:
                ph = all_w and (avg >= 0.95 if k == 1 else _phrase_snip(ix, text, i))
            s = (3000 if ph else 2000 if all_w else 1000) + avg * 100 + (40 if in_title(ix["qsdl"][i]) else 0) - cut
            if not hits.get(i, float("-inf")) >= s:
                hits[i] = s

    score1(qn, 0, False)
    for v in _variants(qn, abbr):
        score1(v, 30, True)
    return sorted(hits, key=lambda i: (-hits[i], i))


# queries that have to survive the split: the ones the UI and the regression test type, plus a phrase, a prefix,
# a plural, a stop word and an abbreviation. More are added from the snippets themselves in verify_queries().
SAMPLE_QUERIES = ["pheochromocytoma", "pheochromo", "aldosterone", "heart failure", "type 2", "beta blocker",
                  "the kidney", "hyponatremia", "asthma", "pneumonia", "kidneys", "failure of the heart",
                  "multiple sclerosis", "MS", "addison", "community acquired pneumonia", "nf2", "best treatment"]


def verify_queries(ix=None):
    """Sample queries score the same on snippet text (how the single file matched a phrase) and on shard positions.
    Also checks every stem opening is rebuilt by those positions. Returns a short summary, or raises."""
    ix = ix or load_disk()
    at = [[] for _ in range(ix["n"])]
    for w, qs in ix["pos"].items():
        for q, ps in qs.items():
            for p in ps:
                at[q].append((p, w))
    bad = []
    for i, s in enumerate(ix["snip"]):
        have = [w for _, w in sorted(at[i])]
        if have != norm(s).split():
            bad.append(i)
            if len(bad) >= 3:
                break
    if bad:
        raise AssertionError("snippet positions do not rebuild the stem opening, e.g. question %s" % bad[0])
    abbr = _abbr()
    queries = list(SAMPLE_QUERIES)
    for i in range(0, ix["n"], 700):
        ws = [w for w in norm(ix["snip"][i]).split() if w]
        if len(ws) >= 2:
            queries.append(ws[0] + " " + ws[1])
        if len(ws) >= 3:
            queries.append(" ".join(ws[:3]))
    differ = []
    for q in queries:
        a, b = rank(ix, q, "snip", abbr), rank(ix, q, "pos", abbr)
        if a != b:
            differ.append(q)
    if differ:
        raise AssertionError("phrase check changed results for: " + ", ".join(differ[:8]))
    # a query the hub's own test types must still find questions in more than one block
    hits = rank(ix, "pheochromocytoma", "pos", abbr)
    blocks = {ix["blocks"][ix["sdls"][ix["qsdl"][i]][0]][0] for i in hits}
    if len(hits) < 10 or len(blocks) < 2:
        raise AssertionError("pheochromocytoma: %d hits in %s" % (len(hits), blocks))
    return "%d queries, same results either way (pheochromocytoma: %d)" % (len(queries), len(hits))


def main():
    ix = logical()
    man = write_index(ix)
    summary = verify_queries()
    sizes = sorted((p.stat().st_size, p.name) for p in [OUT, *QS.glob("*.js")])
    biggest = sizes[-1]
    total = sum(n for n, _ in sizes)
    print(f"built {OUT.relative_to(ROOT)} + {len(man['w'])} letter shards + {len(man['pf'])} snippet parts  —  "
          f"{man['n']} questions, {len(ix['words'])} words, {total // 1024} KB on disk "
          f"(largest {biggest[1]} {biggest[0] // 1024} KB). {summary}")


if __name__ == "__main__":
    sys.exit(main())
