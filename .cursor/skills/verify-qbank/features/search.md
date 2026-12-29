# Search

Hub search finds atlas maps, cards, SDL titles, and questions. A question query lists a `Questions` group; `All N` opens the full question-search panel; a hit opens that question in its block.

## Sub-features

- `search-hero` types in `#hubQ` and shows grouped results in `#hubResults`.
- `search-questions-panel` opens `#qsearch` with hits from the question bank.
- `search-open-hit` opens a `.qs-hit` as `#q/<id>` in the matching block.
- `search-empty` shows no hits for a nonsense query (manual follow-up).

## How to get to it (user POV)

- Type in the hub hero box (`#hubQ`, placeholder mentions `aldosterone` or `nephro SDL 23`) and choose `Search` or a result.
- Choose `Search questions` in the header (`#navQs`), which opens `#qsearch`.
- Type in the panel box `#qsQ`.

## Driving it with control-qbank

Preconditions:

- Local site is healthy. Question search loads `resources/qsearch.js` after a query is typed.
- `control-qbank doctor` reports `"ok": true`.

- **Hero query.** Run `control-qbank drive search`. The helper loads `index.html`, fills `#hubQ` with `pheochromocytoma`, and waits until `#hubResults` shows a `Questions` group and `[data-qs-all]`. Evidence: `01-hero-results`.
- **Open the panel.** It clicks `#hubResults [data-qs-all]`. `#qsearch` is visible, `#qsSum` reports matches, and `#qsearch .qs-hit` rows exist. Evidence: `02-question-panel`.
- **Open a hit.** It clicks the first `.qs-hit`. The block page shows `.q-stem` and the URL hash contains `#q/`. Evidence: `03-opened-question`.
- **Proof.** The panel screenshot shows marked hits. The opened-question screenshot shows the stem. JSON records hit count, href, and stem excerpt.

## Gotchas

- Focusing `#hubQ` does not download the question index. Type a query and wait for the `Questions` group; atlas-only groups can appear first.
- `pheochromocytoma` is the known multi-block query used by `tools/test-site.py`. A nonsense query should empty the list; do not treat a timeout as an empty state.
- Opening a hit changes page. Capture the panel before the click.
- Block-home search (`#bQ`) only searches that block's SDLs. It is a different control from hub search.
- Do not use the live GitHub Pages origin for this proof; stay on the launched local `base`.
