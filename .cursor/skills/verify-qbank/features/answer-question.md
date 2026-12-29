# Answer a question and see the explanation

In a block, a student opens an exam, picks an SDL, chooses an answer, rates confidence, and reads whether they were right plus the explanation.

## Sub-features

- `answer-open-sdl` opens practice from an exam's SDL list.
- `answer-pick` selects a choice and shows the confidence prompt.
- `answer-explain` records confidence and shows the feedback banner and explanation.

## How to get to it (user POV)

- From a block home, choose an exam card, then an SDL row (`Practice`).
- Open `#practice/<sdl>` or `#practice/<sdl>/<batch>` on that block.
- Open a hub search hit, which lands on `#q/<id>` (see [search](./search.md)).

## Driving it with control-qbank

Preconditions:

- Local site is healthy. `ortho` has questions.
- Isolated browser context (no leftover practice snapshot).
- `control-qbank doctor` reports `"ok": true`.

- **Open Orthopedics.** Run `control-qbank drive answer-question`. The helper loads `ortho/index.html` and waits for `button.exam-card`.
- **Open an exam and SDL.** It clicks the first `.exam-card`, then the first `.sdl-row[data-sdl]`. If a batch list appears (`.sdl-row[data-batch]`), it clicks the first batch. `.q-stem` and `.choice[data-letter]` appear. Evidence: `01-sdl-list`, `02-unanswered`.
- **Pick a choice.** It clicks the first `.choice[data-letter]`. `#confConfident` (`💪 Confident`) appears. Evidence: `03-confidence`. The explanation is still hidden.
- **Confirm confidence.** It clicks `#confConfident`. `.feedback-banner` shows `Correct` or `Incorrect`, and `.info-block.explanation` contains `Explanation`. Evidence: `04-explanation`.
- **Proof.** `04-explanation.png` shows the banner and explanation. `04-explanation.json` records the URL and empty unexpected console errors.

## Gotchas

- A choice click alone does not grade the item. The confidence prompt (`#confGuessed` / `#confConfident`) must be answered.
- `#practice/<sdl>` may show a batch picker when the SDL has more than one batch. Wait for either `.choice[data-letter]` or `.sdl-row[data-batch]`.
- An in-progress practice snapshot auto-resumes. Use the helper's isolated context, or append `/new` only when the UI itself offers Retry.
- Keyboard `A`–`E` also picks a choice; this recipe uses the visible buttons.
- Do not click `⚑ Report a problem`. That posts to Firestore.
