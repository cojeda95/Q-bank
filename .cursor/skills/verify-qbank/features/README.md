# Q-bank verification map

This directory is the maintained source for verifying the user-facing behavior of Q-bank (OCOM Question Hub). Read this index before driving the site, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch the checkout with `.cursor/skills/verify-qbank/scripts/control-qbank launch` and read the printed `base` URL (`http://127.0.0.1:<port>/`).
- Run `control-qbank doctor` and require `"ok": true`.
- Drive with `control-qbank drive <feature>` or the `browser` subcommands. Chrome is started by the helper on first drive.
- Use a fresh isolated browser context (the helper does this). Do not reuse a personal Chrome profile.
- Never drive an instance that was not started by this verification run.
- Do not open Settings sync controls that write Firestore.

## Driving conventions

- Start every recipe from the launched local origin unless its preconditions say otherwise.
- Prefer the handles in `SKILL.md` (ids, `data-exam`, `data-sdl`, `data-letter`) over coordinates.
- Treat every command as literal.
- Wait for the observable result named in the feature file. Block pages show `Loading question bank…` then `Loading questions…` while parts download.
- Coming-soon blocks (`em`, `peds`, and any card whose description says `coming soon`) are valid hub links but have no questions to answer. Use `ortho` or `nephro` for question journeys.
- Restore nothing in localStorage across isolated contexts. Do not remove proof artifacts during cleanup.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes a screenshot, URL/hash, and the named DOM result (heading, explanation, map SVG, search hits).
- Record the feature ID with every artifact (`drive` does this).
- Report an unreachable path with the attempted command and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.
- PIN sync cannot be exercised safely against production Firestore. That skip belongs in the hub feature Gotchas, not as a silent pass.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with control-qbank` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map. Name only user paths, stable handles, required state, commands, and observable proof.

## Features

- [Open the hub and pick a block](./hub-pick-block.md) covers the home page, block cards, and landing on a block's exam list.
- [Answer a question and see the explanation](./answer-question.md) covers SDL practice, choice + confidence, and the explanation.
- [Switch exams and SDLs](./switch-exams-sdls.md) covers moving between exams and opening different SDL lists.
- [Open the Lesion Atlas](./lesion-atlas.md) covers the hub Lesion Atlas link and a named map.
- [Search](./search.md) covers hub hero search, the question-results panel, and opening a hit.
