---
name: verify-qbank
description: Drive the Q-bank / OCOM Question Hub static site in a browser the way a student does, and capture screenshot plus DOM/console evidence. Use when verifying hub, block, question, search, or Lesion Atlas behavior after a data, scaffold, or UI change.
---

# Verify Q-bank

Q-bank is a static GitHub Pages site (`index.html` hub, `<block>/index.html` question banks, `resources/metabolic-atlas.html` Lesion Atlas). Live: `https://cojeda95.github.io/Q-bank/`. Verify against a **local** serve of this checkout. Do not change site behavior or question data as part of a verification run.

Read `features/README.md` before driving. Use the matching feature file as the recipe.

## Launch

From the repo root:

```bash
.cursor/skills/verify-qbank/scripts/control-qbank launch
```

That starts `python3 -m http.server` on `127.0.0.1` and a free port, serving this checkout. Optional: `--port N`. Optional isolation: set `QBANK_VERIFY_DIR` to a unique directory so two runs do not share `run.json`.

Ready means usable, not merely that a process answered:

- stdout JSON has `"ready": true` and a `base` URL
- `GET $base/index.html` is HTTP 200 and contains `OCOM Question Hub`, `id="hubQ"`, and `id="blocks"`
- `GET $base/ortho/index.html` and `GET $base/resources/metabolic-atlas.html` also succeed

The helper waits for that hub HTML before returning. Confirm with `control-qbank doctor`.

State lives in `$QBANK_VERIFY_DIR/run.json` (default `/tmp/qbank-verify/run.json`). Evidence lives in `evidence_dir` from launch (default `/tmp/qbank-verify/evidence/<run-id>/`). Override evidence with `QBANK_VERIFY_EVIDENCE`.

Do not attach to an already-running server or to the live GitHub Pages origin for a proof run. Do not use PATH `google-chrome`: this environment's wrapper pins a shared debugging port.

Teardown is **Cleanup**, not a second launch.

## Doctor

Read-only. Run this first whenever anything looks off, and before the first drive:

```bash
.cursor/skills/verify-qbank/scripts/control-qbank doctor
```

It checks: `run.json` exists, the recorded server PID is alive, hub/block/atlas/app.js/atlas-home.js still return the expected markers, `scripts/chrome-for-verify` is executable, and `tools/cdp_mini.py` is present. Exit 0 and `"ok": true` means the instance is worth driving. Doctor does not start Chrome and does not write Firestore.

## Drive

Harness: Chrome DevTools Protocol through `tools/cdp_mini.py`, launched by `scripts/chrome-for-verify` (real Chrome binary, headless, disposable profile). Prefer the mapped feature driver:

```bash
.cursor/skills/verify-qbank/scripts/control-qbank drive hub-pick-block
.cursor/skills/verify-qbank/scripts/control-qbank drive answer-question
.cursor/skills/verify-qbank/scripts/control-qbank drive switch-exams-sdls
.cursor/skills/verify-qbank/scripts/control-qbank drive lesion-atlas
.cursor/skills/verify-qbank/scripts/control-qbank drive search
```

Each `drive` opens an isolated browser context, follows the user path in that feature file, writes screenshots plus DOM/console JSON under the run's evidence directory, and prints JSON. `"ok": true` is the proof for that feature.

Low-level commands reuse one tab for the run:

```bash
CTL=.cursor/skills/verify-qbank/scripts/control-qbank
$CTL browser goto index.html
$CTL browser wait "document.querySelectorAll('#blocks a.block-card').length >= 5"
$CTL browser click '#blocks a.block-card[href="ortho/index.html"]'
$CTL browser fill '#hubQ' 'pheochromocytoma'
$CTL browser eval "document.title"
$CTL browser capture --feature hub-pick-block --step 01-hub
```

Stable handles from this repo:

| Surface | Handle |
|---|---|
| Hub brand | `a.brand` text `OCOM Question Hub` |
| Hub search | `#hubQ` combobox, `#hubResults` listbox, `#hubSearch` submit `Search` |
| Question-search panel | `#qsearch`, `#qsQ`, `#qsearch .qs-hit`, `#qsClose` |
| Block cards | `#blocks a.block-card[href="<block>/index.html"]` |
| Lesion Atlas nav | `nav.mainnav a.primary[href="resources/metabolic-atlas.html"]` |
| Block home | `#bhTitle`, `button.exam-card[data-exam="N"]` |
| SDL list | `.sdl-row[data-sdl="N"]`, heading `#exTitle` |
| Batch picker | `.sdl-row[data-batch]` |
| Question | `.q-stem`, `.choice[data-letter="A"]` … `E`, `#confConfident`, `#confGuessed` |
| After answer | `.feedback-banner`, `.info-block.explanation` |
| Atlas | `.brand h1` `Lesion Atlas`, map `svg#svg` (not the first `svg` on the page), search `#q` |

User routes: hub `index.html`; block home `<block>/index.html`; exam `#exam-sdls/N`; SDL `#practice/N` then `#practice/N/<batch>`; one question from search `#q/<id>`; atlas `resources/metabolic-atlas.html` and `#core`.

Click the visible controls. Do not set `location.hash` as a substitute for a mapped click path unless the feature file lists that hash as a user entry point. Wait on DOM conditions, not fixed sleeps. Question parts load asynchronously (`Loading questions…`).

Never drive an instance this run did not launch.

## Evidence

Capture the action and the resulting state. For each proof step write:

- a PNG screenshot
- a JSON file with URL, title, hash, `h1`, `#main` `data-view`, visible text excerpt, and console errors
- an HTML dump of the document

`drive <feature>` writes those under `<evidence_dir>/<feature>/`. `browser capture --feature <id> --step <name>` does the same for an ad-hoc step.

Proof standards:

- Use the real user path (hub card, exam card, SDL row, choice, confidence button). Internal setters and `tools/test-site.py` are not a substitute for a mapped journey.
- Keep the unanswered question screenshot and the post-explanation screenshot when proving answer flow.
- Ignore a missing `favicon.ico` if that is the only console noise; any other console error fails the proof.
- PIN sync, live sessions, and `Report a problem` talk to production Firestore (`q-bank-cache`). Do not click `Create a New PIN`, `Link Device`, `Push to Cloud`, `Pull from Cloud`, or `Send report`. Local `?emulator=1` needs a Firestore emulator this skill does not start. If a change is sync-only, record that it was not exercised and why.

## Cleanup

```bash
.cursor/skills/verify-qbank/scripts/control-qbank cleanup
```

Kills only the server PID and Chrome PID recorded in this run's `run.json`, closes that run's page, and deletes that run's Chrome profile. Does not `pkill` Chrome or Python by name. Does not delete `evidence_dir`. After cleanup, confirm the evidence files are still at the path launch printed. Then `run.json` is gone.

If a drive fails, still run cleanup so ports and Chrome do not leak. Evidence from the failed attempt stays.

## Helpers

All of these are executable. Run them from the repo root.

| Script | Role |
|---|---|
| `.cursor/skills/verify-qbank/scripts/control-qbank launch [--port N]` | Serve the site; wait until hub HTML is ready |
| `.cursor/skills/verify-qbank/scripts/control-qbank doctor` | Read-only health check |
| `.cursor/skills/verify-qbank/scripts/control-qbank drive <feature>` | Drive one mapped feature and capture evidence |
| `.cursor/skills/verify-qbank/scripts/control-qbank browser …` | goto / click / fill / wait / eval / screenshot / capture |
| `.cursor/skills/verify-qbank/scripts/control-qbank status` | Print `run.json` |
| `.cursor/skills/verify-qbank/scripts/control-qbank cleanup` | Tear down this run only |
| `.cursor/skills/verify-qbank/scripts/chrome-for-verify` | Chrome binary + `--no-sandbox` (used by the helper) |

`control-qbank --help` and each subcommand `--help` list the flags.
