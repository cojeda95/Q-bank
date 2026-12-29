# Switch exams and SDLs

A block home lists exams. Opening an exam shows that exam's SDL list. The student can go back and open a different exam or SDL.

## Sub-features

- `switch-exam-1` opens Exam 1 and lists its SDLs.
- `switch-sdl` opens one SDL from that list.
- `switch-exam-2` opens a different exam and shows a different SDL list.

## How to get to it (user POV)

- On a multi-exam block home, choose `Exam 1`, then later `Exam 2`.
- Use the breadcrumb back to the block name, or `Home`, to return to the exam cards.
- Open `#exam-sdls/<n>` on that block.

## Driving it with control-qbank

Preconditions:

- Local site is healthy. Use `nephro` (four exams). `ortho` has only one exam, so it cannot prove switching exams.
- `control-qbank doctor` reports `"ok": true`.

- **Open Nephrology.** Run `control-qbank drive switch-exams-sdls`. The helper loads `nephro/index.html` and waits for at least two `.exam-card` buttons. Evidence: `01-nephro-home`.
- **Open Exam 1.** It clicks `.exam-card[data-exam="1"]`. `#exTitle` is `Exam 1` and `.sdl-row[data-sdl]` rows appear. Evidence: `02-exam-1`.
- **Open an SDL.** It clicks the first `.sdl-row[data-sdl]`. A batch picker, a question, or an empty-state appears. Evidence: `03-exam-1-sdl`.
- **Open Exam 2.** It returns to `nephro/index.html` and clicks `.exam-card[data-exam="2"]`. `#exTitle` is `Exam 2` and the first SDL title differs from Exam 1's first SDL. Evidence: `04-exam-2`.
- **Proof.** Exam 1 and Exam 2 screenshots show different `#exTitle` values. JSON captures both titles and the first SDL names.

## Gotchas

- Single-exam blocks (`ortho`, `eent`, `geriatrics`, `omm`, `rheum`, `research`) cannot prove exam switching.
- SDL rows ignore clicks on inner links (`Atlas cards`, `Review N missed`). Click the row body, not those links.
- `Start Exam 1` on a fresh block home is `a.btn[href="#exam-sdls/1"]`. The exam card is the control this recipe uses.
- Coming-soon exams can list SDLs with `Questions coming soon`. Prefer nephro Exam 1 and Exam 2, which have questions.
