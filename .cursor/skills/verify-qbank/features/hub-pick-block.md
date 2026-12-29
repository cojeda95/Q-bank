# Open the hub and pick a block

The hub is the site home. A student sees `OCOM Question Hub`, searches or browses, and opens a course block from `Practice by block`.

## Sub-features

- `hub-load` renders the hub hero, systems, and block cards.
- `hub-open-block` opens a block from its card and shows that block's exams.
- `hub-nav-atlas` exposes the Lesion Atlas link in the main nav (driven fully in [lesion-atlas](./lesion-atlas.md)).

## How to get to it (user POV)

- Open `/` or `/index.html` on the site origin.
- Choose a card under `Practice by block`, for example `Orthopedics Block`.
- Use `Blocks` in the header to jump to `#blocks`.

## Driving it with control-qbank

Preconditions:

- Local site is healthy at the launch `base` URL.
- `control-qbank doctor` reports `"ok": true`.

- **Load hub.** Open the hub. Run `control-qbank drive hub-pick-block` or `control-qbank browser goto index.html` then `control-qbank browser wait "document.querySelectorAll('#blocks a.block-card').length >= 5"`. The heading `What are you studying?` is visible, `#hubQ` is present, and `#blocks a.block-card` includes `ortho/index.html`.
- **Pick Orthopedics.** Choose the Orthopedics card. The drive command clicks `#blocks a.block-card[href="ortho/index.html"]`. The path ends with `/ortho/index.html`, `#bhTitle` reads `Orthopedics`, and at least one `button.exam-card` is shown.
- **Proof.** Capture hub then block home. `drive hub-pick-block` writes `01-hub.png` / `01-hub.json` and `02-ortho-home.png` / `02-ortho-home.json` under the run evidence directory. Both screenshots show the hub or block identity.

## Gotchas

- Block cards for `em` and `peds` say `coming soon`. Opening them proves navigation, not questions.
- `#systems .sys` is filled after `resources/atlas-home.js` loads. Wait for those tiles, not only the static HTML.
- The first `h1` in the hub DOM is the hidden `Sam mode` heading. The visible hub heading is `#askH` (`What are you studying?`).
- `#statsCard` stays hidden until this browser has answered questions. An empty progress card is not a hub failure.
- PIN sync lives under Settings (`#settings`, `#newPinBtn` `Create a New PIN`, `#usePinBtn` `Link Device`). Creating or linking a PIN writes production Firestore. Do not exercise sync in this skill. `sync.js` uses the emulator only on localhost with `?emulator=1` and a Firestore emulator on port 8080, which this skill does not start.
- `Report a problem` on a question also writes Firestore. Leave `#reportBtn` alone.
