/* Hidden uploader. The browser talks only to api.github.com.
   data.js is read through the contents API, which also returns its sha.
   That API will not return a file over 1 MB, so those are read from the git
   blobs API. A file that still fits is committed with the contents API (sha
   included). A larger file is committed with the git data API. */
(function () {
  var OWNER = "cojeda95";
  var REPO = "Q-bank";
  var BRANCH = "main";
  var API = "https://api.github.com";
  var TOKEN_KEY = "qbank-upload-token";
  var CONTENTS_LIMIT = 1000000;
  var LETTERS = ["A", "B", "C", "D", "E"];
  var REQUIRED = ["id", "objective", "objectiveLabel", "batch", "stem", "choices", "correct", "explanation", "boardPrep", "crossRef", "isHighYield"];
  var OPTIONAL = ["whyNot", "grid", "enrichmentSource", "bloomLevel"];
  var KNOWN = REQUIRED.concat(OPTIONAL);

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isPlain(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function isInt(n) {
    return typeof n === "number" && Number.isInteger(n);
  }

  function encodeB64(text) {
    var bytes = new TextEncoder().encode(text);
    var parts = [];
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      var sub = bytes.subarray(i, Math.min(i + chunk, bytes.length));
      var piece = "";
      for (var j = 0; j < sub.length; j++) piece += String.fromCharCode(sub[j]);
      parts.push(piece);
    }
    return btoa(parts.join(""));
  }

  function decodeB64(b64) {
    var bin = atob(String(b64).replace(/\s/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function commitMessage(n, block, exam, sdl) {
    return "Add " + n + " questions to " + block + " exam " + exam + " SDL " + sdl + " via upload page";
  }

  function commitLink(sha, url) {
    var prefix = "https://github.com/" + OWNER + "/" + REPO + "/commit/";
    if (typeof url === "string" && url.indexOf(prefix) === 0) return url;
    if (typeof sha === "string" && /^[0-9a-f]{7,40}$/.test(sha)) return prefix + sha;
    return "";
  }

  function parseQuizFile(fileText) {
    var i = String(fileText).indexOf("{");
    if (i < 0) throw new Error("data.js has no quiz object");
    var body = fileText.slice(i).trim();
    if (body.endsWith(";")) body = body.slice(0, -1).trim();
    try {
      return JSON.parse(body);
    } catch (e) {
      throw new Error("data.js is not valid JSON");
    }
  }

  function collectIds(data) {
    var ids = new Set();
    var exams = (data && data.exams) || [];
    for (var e = 0; e < exams.length; e++) {
      var sdls = exams[e].sdls || [];
      for (var s = 0; s < sdls.length; s++) {
        var qs = sdls[s].questions || [];
        for (var q = 0; q < qs.length; q++) {
          if (qs[q] && qs[q].id != null) ids.add(String(qs[q].id));
        }
      }
    }
    return ids;
  }

  function sameNum(a, b) {
    return a !== "" && b !== "" && a != null && b != null && !isNaN(Number(a)) && Number(a) === Number(b);
  }

  function findSdl(data, examNumber, sdlNumber) {
    var exams = (data && data.exams) || [];
    var exam = null;
    for (var e = 0; e < exams.length; e++) {
      if (sameNum(exams[e].examNumber, examNumber)) { exam = exams[e]; break; }
    }
    if (!exam) return { error: "Exam " + examNumber + " was not found" };
    var sdls = exam.sdls || [];
    for (var s = 0; s < sdls.length; s++) {
      if (sameNum(sdls[s].sdlNumber, sdlNumber)) return { exam: exam, sdl: sdls[s] };
    }
    return { error: "SDL " + sdlNumber + " was not found" };
  }

  function sampleQuestion(data, examNumber, sdlNumber) {
    var found = findSdl(data, examNumber, sdlNumber);
    if (found.sdl && found.sdl.questions && found.sdl.questions[0]) return found.sdl.questions[0];
    var exams = (data && data.exams) || [];
    for (var e = 0; e < exams.length; e++) {
      var sdls = exams[e].sdls || [];
      for (var s = 0; s < sdls.length; s++) {
        if (sdls[s].questions && sdls[s].questions[0]) return sdls[s].questions[0];
      }
    }
    return null;
  }

  function fieldOrder(sample) {
    var order = [];
    var seen = {};
    var keys = sample ? Object.keys(sample) : [];
    var i;
    for (i = 0; i < keys.length; i++) {
      if (KNOWN.indexOf(keys[i]) >= 0 && !seen[keys[i]]) { order.push(keys[i]); seen[keys[i]] = true; }
    }
    for (i = 0; i < KNOWN.length; i++) {
      if (!seen[KNOWN[i]]) { order.push(KNOWN[i]); seen[KNOWN[i]] = true; }
    }
    return order;
  }

  function normalizeQuestion(q, order) {
    var choices = {};
    for (var i = 0; i < LETTERS.length; i++) choices[LETTERS[i]] = q.choices[LETTERS[i]];
    var values = {
      id: q.id,
      objective: q.objective,
      objectiveLabel: q.objectiveLabel,
      batch: q.batch,
      stem: q.stem,
      choices: choices,
      correct: String(q.correct).trim().toUpperCase(),
      explanation: q.explanation,
      boardPrep: q.boardPrep,
      crossRef: q.crossRef,
      isHighYield: q.isHighYield
    };
    if (has(q, "whyNot")) values.whyNot = q.whyNot;
    if (has(q, "grid")) values.grid = q.grid;
    if (has(q, "enrichmentSource")) values.enrichmentSource = q.enrichmentSource;
    if (has(q, "bloomLevel")) values.bloomLevel = q.bloomLevel;
    var out = {};
    for (i = 0; i < order.length; i++) {
      if (has(values, order[i])) out[order[i]] = values[order[i]];
    }
    return out;
  }

  function parsePaste(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed) return { empty: true, items: [] };
    var value;
    try { value = JSON.parse(trimmed); }
    catch (e) { return { error: "This is not valid JSON. " + (e.message || "Could not parse it.") }; }
    if (isPlain(value) && Array.isArray(value.exams) && !has(value, "stem")) {
      return { error: "That looks like a whole data.js file. Paste question objects only." };
    }
    if (Array.isArray(value)) return { items: value };
    if (isPlain(value)) return { items: [value] };
    return { error: "Paste a JSON array of question objects, or a single question object." };
  }

  function validateQuestions(items, existingIds) {
    var errors = [];
    var seen = new Set();
    var existing = existingIds instanceof Set ? existingIds : new Set(existingIds || []);
    if (!Array.isArray(items)) {
      return { ok: false, errors: ["Paste a JSON array of question objects, or a single question object."] };
    }
    items.forEach(function (q, i) {
      var where = "Question " + (i + 1);
      if (!isPlain(q)) { errors.push(where + " must be an object"); return; }
      var id = typeof q.id === "string" ? q.id : "";
      var label = id ? where + " (" + id + ")" : where;

      function need(key, ok, message) {
        if (!has(q, key)) errors.push(label + ": missing " + key);
        else if (!ok) errors.push(label + ": " + message);
      }

      Object.keys(q).forEach(function (k) {
        if (REQUIRED.indexOf(k) < 0 && OPTIONAL.indexOf(k) < 0) errors.push(label + ": unknown field " + k);
      });

      if (!has(q, "id")) errors.push(label + ": missing id");
      else if (typeof q.id !== "string" || !q.id.trim()) errors.push(label + ": id must be a non-empty string");
      else if (/\s/.test(q.id)) errors.push(label + ": id cannot contain whitespace");
      else if (seen.has(q.id)) errors.push(label + ": duplicate id in this paste");
      else if (existing.has(q.id)) errors.push(label + ": id already exists in this block");
      else seen.add(q.id);

      need("objective", isInt(q.objective), "objective must be an integer");
      need("objectiveLabel", typeof q.objectiveLabel === "string" && !!q.objectiveLabel.trim(), "objectiveLabel must be a non-empty string");
      need("batch", isInt(q.batch), "batch must be an integer");
      need("stem", typeof q.stem === "string" && !!q.stem.trim(), "stem must be a non-empty string");
      need("explanation", typeof q.explanation === "string" && !!q.explanation.trim(), "explanation must be a non-empty string");
      need("boardPrep", typeof q.boardPrep === "string", "boardPrep must be a string");
      need("crossRef", typeof q.crossRef === "string", "crossRef must be a string");
      need("isHighYield", typeof q.isHighYield === "boolean", "isHighYield must be true or false");

      if (!has(q, "choices")) errors.push(label + ": missing choices");
      else if (!isPlain(q.choices)) errors.push(label + ": choices must be an object with A, B, C, D, and E");
      else {
        var keys = Object.keys(q.choices);
        var missing = LETTERS.filter(function (L) { return !has(q.choices, L); });
        var extra = keys.filter(function (k) { return LETTERS.indexOf(k) < 0; });
        if (missing.length || extra.length) {
          var detail = "choices must be exactly A, B, C, D, and E";
          if (missing.length) detail += " (missing " + missing.join(", ") + ")";
          if (extra.length) detail += " (unexpected " + extra.join(", ") + ")";
          errors.push(label + ": " + detail);
        }
        LETTERS.forEach(function (L) {
          if (has(q.choices, L) && (typeof q.choices[L] !== "string" || !q.choices[L].trim())) {
            errors.push(label + ": choice " + L + " must be a non-empty string");
          }
        });
      }

      if (!has(q, "correct")) errors.push(label + ": missing correct");
      else {
        var c = typeof q.correct === "string" ? q.correct.trim().toUpperCase() : "";
        if (LETTERS.indexOf(c) < 0) errors.push(label + ": correct must be A, B, C, D, or E");
        else if (isPlain(q.choices) && !has(q.choices, c)) errors.push(label + ": correct " + c + " is not one of the choices");
      }

      if (has(q, "whyNot")) {
        if (!isPlain(q.whyNot)) errors.push(label + ": whyNot must be an object of letters to strings");
        else Object.keys(q.whyNot).forEach(function (k) {
          if (LETTERS.indexOf(k) < 0) errors.push(label + ": whyNot key " + k + " must be A-E");
          else if (typeof q.whyNot[k] !== "string" || !q.whyNot[k].trim()) errors.push(label + ": whyNot " + k + " must be a non-empty string");
        });
      }
      if (has(q, "grid")) {
        var headers = isPlain(q.grid) && Array.isArray(q.grid.headers) ? q.grid.headers : null;
        if (!headers || !headers.length || headers.some(function (h) { return typeof h !== "string"; })) {
          errors.push(label + ": grid must be { headers: [strings] }");
        }
      }
      if (has(q, "enrichmentSource") && typeof q.enrichmentSource !== "string") {
        errors.push(label + ": enrichmentSource must be a string");
      }
      if (has(q, "bloomLevel") && typeof q.bloomLevel !== "string") {
        errors.push(label + ": bloomLevel must be a string");
      }
    });
    if (errors.length > 40) {
      var extra = errors.length - 40;
      errors.length = 40;
      errors.push("And " + extra + " more.");
    }
    return { ok: errors.length === 0, errors: errors };
  }

  function insertQuestions(fileText, examNumber, sdlNumber, questions) {
    var data = parseQuizFile(fileText);
    var found = findSdl(data, examNumber, sdlNumber);
    if (found.error) throw new Error(found.error);
    if (!Array.isArray(found.sdl.questions)) found.sdl.questions = [];
    var order = fieldOrder(sampleQuestion(data, examNumber, sdlNumber));
    var normalized = questions.map(function (q) { return normalizeQuestion(q, order); });
    found.sdl.questions.push.apply(found.sdl.questions, normalized);
    var head = fileText.slice(0, fileText.indexOf("{"));
    var trimmed = fileText.trimEnd();
    var semi = trimmed.endsWith(";");
    var nl = fileText.endsWith("\n");
    return head + JSON.stringify(data) + (semi ? ";" : "") + (nl ? "\n" : "");
  }

  function createClient(fetchImpl) {
    function call(url, opts) {
      var fn = fetchImpl || function (u, o) { return fetch(u, o); };
      return fn(url, opts);
    }

    function request(token, method, path, body, accept) {
      return call(API + path, {
        method: method,
        cache: "no-store",
        credentials: "omit",
        headers: {
          Accept: accept || "application/vnd.github+json",
          Authorization: "Bearer " + token,
          "X-GitHub-Api-Version": "2022-11-28"
        },
        body: body == null ? undefined : JSON.stringify(body)
      }).then(function (res) {
        return res.text().then(function (text) {
          var data = null;
          if (text) {
            try { data = JSON.parse(text); }
            catch (e) { data = text; }
          }
          if (!res.ok) {
            var message = data && data.message ? data.message : (res.status + " " + (res.statusText || ""));
            var err = new Error("GitHub " + res.status + ": " + message);
            err.status = res.status;
            err.body = data;
            throw err;
          }
          return { data: data, text: text, status: res.status };
        });
      });
    }

    var base = "/repos/" + OWNER + "/" + REPO;

    return {
      listBlocks: function (token) {
        return request(token, "GET", base + "/contents?ref=" + BRANCH).then(function (root) {
          if (!Array.isArray(root.data)) throw new Error("Unexpected repository listing");
          var dirs = root.data.filter(function (e) { return e && e.type === "dir"; }).map(function (e) { return e.name; });
          return Promise.all(dirs.map(function (name) {
            return request(token, "GET", base + "/contents/" + encodeURIComponent(name) + "?ref=" + BRANCH).then(function (listed) {
              var listing = listed.data;
              if (!Array.isArray(listing)) return null;
              if (!listing.some(function (f) { return f.name === "data.js"; })) return null;
              if (!listing.some(function (f) { return f.name === "index.html"; })) return null;
              return request(token, "GET", base + "/contents/" + encodeURIComponent(name) + "/index.html?ref=" + BRANCH).then(function (page) {
                var html = page.data && page.data.content ? decodeB64(page.data.content) : "";
                return html.indexOf("shared/app.js") >= 0 ? name : null;
              });
            }).catch(function () { return null; });
          })).then(function (names) {
            return names.filter(Boolean).sort(function (a, b) { return a.localeCompare(b); });
          });
        });
      },

      fetchData: function (token, block) {
        var filePath = base + "/contents/" + encodeURIComponent(block) + "/data.js?ref=" + BRANCH;
        function fromBlob(sha) {
          return request(token, "GET", base + "/git/blobs/" + sha, null, "application/vnd.github.raw").then(function (raw) {
            if (!raw.text || raw.text.indexOf("QUIZ_DATA") < 0) throw new Error(block + "/data.js did not look like a quiz file");
            return { text: raw.text, sha: sha };
          });
        }
        return request(token, "GET", filePath).then(function (res) {
          var file = res.data;
          if (file && !Array.isArray(file) && file.content && file.encoding !== "none") {
            var text = decodeB64(file.content);
            if (text.indexOf("QUIZ_DATA") < 0) throw new Error(block + "/data.js did not look like a quiz file");
            return { text: text, sha: file.sha };
          }
          if (file && file.sha) return fromBlob(file.sha);
          return request(token, "GET", base + "/contents/" + encodeURIComponent(block) + "?ref=" + BRANCH).then(function (listed) {
            var entry = (Array.isArray(listed.data) ? listed.data : []).filter(function (f) { return f.name === "data.js"; })[0];
            if (!entry || !entry.sha) throw new Error(block + "/data.js was not found");
            return fromBlob(entry.sha);
          });
        }).catch(function (err) {
          if (!err || (err.status !== 403 && err.status !== 422)) throw err;
          return request(token, "GET", base + "/contents/" + encodeURIComponent(block) + "?ref=" + BRANCH).then(function (listed) {
            var entry = (Array.isArray(listed.data) ? listed.data : []).filter(function (f) { return f.name === "data.js"; })[0];
            if (!entry || !entry.sha) throw new Error(block + "/data.js was not found");
            return fromBlob(entry.sha);
          });
        });
      },

      commitData: function (token, block, text, sha, message) {
        var path = block + "/data.js";
        var bytes = new TextEncoder().encode(text).length;

        function viaGit() {
          return request(token, "POST", base + "/git/blobs", { content: encodeB64(text), encoding: "base64" }).then(function (blob) {
            return request(token, "GET", base + "/git/ref/heads/" + BRANCH).then(function (ref) {
              var parentSha = ref.data.object.sha;
              return request(token, "GET", base + "/git/commits/" + parentSha).then(function (parent) {
                return request(token, "POST", base + "/git/trees", {
                  base_tree: parent.data.tree.sha,
                  tree: [{ path: path, mode: "100644", type: "blob", sha: blob.data.sha }]
                }).then(function (tree) {
                  return request(token, "POST", base + "/git/commits", {
                    message: message,
                    tree: tree.data.sha,
                    parents: [parentSha]
                  }).then(function (commit) {
                    return request(token, "PATCH", base + "/git/refs/heads/" + BRANCH, { sha: commit.data.sha }).then(function () {
                      return { sha: commit.data.sha, url: commitLink(commit.data.sha, commit.data.html_url) };
                    });
                  });
                });
              });
            });
          });
        }

        function viaContents() {
          return request(token, "PUT", base + "/contents/" + encodeURIComponent(block) + "/data.js", {
            message: message,
            content: encodeB64(text),
            sha: sha,
            branch: BRANCH
          }).then(function (res) {
            var commit = res.data.commit || {};
            return { sha: commit.sha, url: commitLink(commit.sha, commit.html_url) };
          });
        }

        if (bytes > CONTENTS_LIMIT) return viaGit();
        return viaContents().catch(function (err) {
          if (!err || err.status !== 422) throw err;
          return viaGit();
        });
      }
    };
  }

  window.QUpload = {
    TOKEN_KEY: TOKEN_KEY,
    commitMessage: commitMessage,
    commitLink: commitLink,
    parseQuizFile: parseQuizFile,
    collectIds: collectIds,
    parsePaste: parsePaste,
    validateQuestions: validateQuestions,
    normalizeQuestion: normalizeQuestion,
    fieldOrder: fieldOrder,
    insertQuestions: insertQuestions,
    encodeB64: encodeB64,
    decodeB64: decodeB64,
    createClient: createClient
  };

  if (typeof document === "undefined") return;

  function readToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ""; }
    catch (e) { return ""; }
  }
  function writeToken(value) {
    localStorage.setItem(TOKEN_KEY, value);
  }
  function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
  }

  function start() {
    var $ = function (id) { return document.getElementById(id); };
    var client = createClient();
    var state = {
      token: readToken(),
      block: "",
      fileText: "",
      sha: "",
      data: null,
      busy: false,
      ready: false,
      success: false
    };
    var loadGen = 0;
    var previewTimer = 0;

    function tokenLine() {
      $("tokenState").textContent = state.token ? "Token saved in this browser." : "No token saved.";
    }

    function setOptions(select, placeholder, options, value) {
      select.replaceChildren();
      var blank = document.createElement("option");
      blank.value = "";
      blank.textContent = placeholder;
      select.appendChild(blank);
      options.forEach(function (opt) {
        var o = document.createElement("option");
        o.value = opt.value;
        o.textContent = opt.label;
        select.appendChild(o);
      });
      select.disabled = state.busy || !options.length;
      select.value = value && options.some(function (o) { return o.value === value; }) ? value : (options[0] ? options[0].value : "");
    }

    function show(kind, nodeFn) {
      var el = $("status");
      el.replaceChildren();
      el.className = "panel " + (kind === "bad" ? "bad" : "good");
      el.hidden = false;
      el.setAttribute("role", kind === "bad" ? "alert" : "status");
      nodeFn(el);
    }

    function hideStatus() {
      var el = $("status");
      el.hidden = true;
      el.replaceChildren();
      el.className = "panel";
    }

    function showErrors(errors) {
      show("bad", function (el) {
        var p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = errors.length === 1 ? "1 problem." : errors.length + " problems.";
        el.appendChild(p);
        var ul = document.createElement("ul");
        errors.forEach(function (msg) {
          var li = document.createElement("li");
          li.textContent = msg;
          ul.appendChild(li);
        });
        el.appendChild(ul);
      });
    }

    function showText(kind, text) {
      show(kind, function (el) {
        var p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = text;
        el.appendChild(p);
      });
    }

    function syncUpload() {
      $("upload").disabled = state.busy || !state.ready;
      $("upload").textContent = state.busy ? "Uploading…" : "Upload";
    }

    function selectedExam() { return $("exam").value; }
    function selectedSdl() { return $("sdl").value; }

    function renderPreview() {
      if (state.success && !$("paste").value.trim()) return;
      state.success = false;
      state.ready = false;
      var paste = parsePaste($("paste").value);
      if (paste.empty) { hideStatus(); syncUpload(); return; }
      if (paste.error) { showText("bad", paste.error); syncUpload(); return; }
      if (!state.data || !state.block) { showText("bad", "Choose a block first."); syncUpload(); return; }
      if (!selectedExam() || !selectedSdl()) { showText("bad", "Choose an exam and an SDL."); syncUpload(); return; }
      var found = findSdl(state.data, selectedExam(), selectedSdl());
      if (found.error) { showText("bad", found.error); syncUpload(); return; }
      var checked = validateQuestions(paste.items, collectIds(state.data));
      if (!checked.ok) { showErrors(checked.errors); syncUpload(); return; }
      var n = paste.items.length;
      state.ready = true;
      show("good", function (el) {
        var p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = (n === 1 ? "1 question ready." : n + " questions ready.");
        var m = document.createElement("p");
        m.style.margin = "6px 0 0";
        m.textContent = commitMessage(n, state.block, selectedExam(), selectedSdl());
        el.appendChild(p);
        el.appendChild(m);
      });
      syncUpload();
    }

    function schedulePreview() {
      state.success = false;
      clearTimeout(previewTimer);
      previewTimer = setTimeout(renderPreview, 120);
    }

    function fillExams(keepExam, keepSdl) {
      var exams = (state.data && state.data.exams) || [];
      setOptions($("exam"), exams.length ? "Choose an exam" : "No exams in this file", exams.map(function (ex) {
        return { value: String(ex.examNumber), label: "Exam " + ex.examNumber };
      }), keepExam || "");
      fillSdls(keepSdl);
    }

    function fillSdls(keepSdl) {
      var exam = null;
      ((state.data && state.data.exams) || []).forEach(function (ex) {
        if (sameNum(ex.examNumber, selectedExam())) exam = ex;
      });
      var sdls = exam ? (exam.sdls || []) : [];
      setOptions($("sdl"), sdls.length ? "Choose an SDL" : "No SDLs in this exam", sdls.map(function (sd) {
        var n = (sd.questions || []).length;
        return { value: String(sd.sdlNumber), label: sd.sdlNumber + " — " + (sd.title || "SDL") + " (" + n + ")" };
      }), keepSdl || "");
      renderPreview();
    }

    function loadBlock(name, keepExam, keepSdl) {
      var gen = ++loadGen;
      state.block = name;
      state.data = null;
      state.fileText = "";
      state.sha = "";
      state.ready = false;
      $("exam").disabled = true;
      $("sdl").disabled = true;
      showText("good", "Loading " + name + "/data.js…");
      return client.fetchData(state.token, name).then(function (file) {
        if (gen !== loadGen) return;
        state.fileText = file.text;
        state.sha = file.sha;
        state.data = parseQuizFile(file.text);
        fillExams(keepExam, keepSdl);
      }).catch(function (err) {
        if (gen !== loadGen) return;
        showText("bad", err && err.message ? err.message : "Could not load " + name + "/data.js.");
        syncUpload();
      });
    }

    function loadBlocks() {
      if (!state.token) return;
      $("block").disabled = true;
      showText("good", "Loading blocks…");
      client.listBlocks(state.token).then(function (names) {
        if (!names.length) {
          setOptions($("block"), "No blocks found", [], "");
          showText("bad", "No block folder with data.js and shared/app.js was found.");
          return;
        }
        var keep = names.indexOf(state.block) >= 0 ? state.block : names[0];
        setOptions($("block"), "Choose a block", names.map(function (n) { return { value: n, label: n }; }), keep);
        return loadBlock($("block").value);
      }).catch(function (err) {
        setOptions($("block"), "Save a token first", [], "");
        showText("bad", (err && err.message) || "Could not reach GitHub.");
      });
    }

    function onUpload() {
      if (state.busy || !state.ready) return;
      clearTimeout(previewTimer);
      var block = state.block;
      var exam = selectedExam();
      var sdl = selectedSdl();
      var pasted = parsePaste($("paste").value);
      if (pasted.error || pasted.empty) { renderPreview(); return; }
      state.busy = true;
      state.ready = false;
      syncUpload();
      showText("good", "Uploading…");
      client.fetchData(state.token, block).then(function (file) {
        var data = parseQuizFile(file.text);
        var checked = validateQuestions(pasted.items, collectIds(data));
        if (!checked.ok) {
          state.data = data;
          state.fileText = file.text;
          state.sha = file.sha;
          state.busy = false;
          showErrors(checked.errors);
          syncUpload();
          return null;
        }
        var text = insertQuestions(file.text, exam, sdl, pasted.items);
        var message = commitMessage(pasted.items.length, block, exam, sdl);
        return client.commitData(state.token, block, text, file.sha, message).then(function (commit) {
          state.fileText = text;
          state.sha = commit.sha || file.sha;
          state.data = parseQuizFile(text);
          state.busy = false;
          state.success = true;
          $("paste").value = "";
          state.ready = false;
          fillExams(exam, sdl);
          show("good", function (el) {
            var p = document.createElement("p");
            p.style.margin = "0";
            p.textContent = pasted.items.length === 1 ? "Added 1 question." : "Added " + pasted.items.length + " questions.";
            el.appendChild(p);
            if (commit.url) {
              var a = document.createElement("a");
              a.href = commit.url;
              a.target = "_blank";
              a.rel = "noopener";
              a.textContent = commit.url;
              var line = document.createElement("p");
              line.style.margin = "6px 0 0";
              line.appendChild(a);
              el.appendChild(line);
            }
          });
          syncUpload();
        });
      }).catch(function (err) {
        state.busy = false;
        var msg = err && err.message ? err.message : "Could not reach GitHub.";
        if (err && (err.status === 409 || err.status === 422) && /fast.?forward|sha|update/i.test(msg)) {
          msg = "data.js changed while uploading. Click Upload to try again.";
        }
        showText("bad", msg);
        var again = parsePaste($("paste").value);
        var checked = state.data && again.items ? validateQuestions(again.items, collectIds(state.data)) : { ok: false };
        state.ready = !!(again.items && again.items.length && checked.ok && state.block && selectedExam() && selectedSdl());
        syncUpload();
      });
    }

    $("saveToken").addEventListener("click", function () {
      var value = $("token").value.trim();
      if (!value) {
        $("tokenState").textContent = state.token ? "Token saved in this browser. Paste a new one to replace it." : "Paste a token to save.";
        return;
      }
      state.token = value;
      try { writeToken(value); }
      catch (e) { showText("bad", "This browser would not store the token."); return; }
      $("token").value = "";
      tokenLine();
      loadBlocks();
    });

    $("token").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); $("saveToken").click(); }
    });

    $("forgetToken").addEventListener("click", function () {
      state.token = "";
      state.block = "";
      state.data = null;
      state.fileText = "";
      state.sha = "";
      state.ready = false;
      state.success = false;
      loadGen++;
      try { clearToken(); } catch (e) { /* already gone */ }
      $("token").value = "";
      tokenLine();
      setOptions($("block"), "Save a token first", [], "");
      setOptions($("exam"), "Choose a block first", [], "");
      setOptions($("sdl"), "Choose an exam first", [], "");
      hideStatus();
      syncUpload();
    });

    $("block").addEventListener("change", function () {
      if ($("block").value) loadBlock($("block").value);
    });
    $("exam").addEventListener("change", function () { fillSdls(""); });
    $("sdl").addEventListener("change", schedulePreview);
    $("paste").addEventListener("input", schedulePreview);
    $("upload").addEventListener("click", onUpload);

    tokenLine();
    syncUpload();
    if (state.token) loadBlocks();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
