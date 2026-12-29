# Open the Lesion Atlas

The Lesion Atlas is the interactive map gallery linked from the hub. A student opens it, sees `Lesion Atlas`, and can open a named map such as the core map.

## Sub-features

- `atlas-open` opens the atlas from the hub nav and draws a map.
- `atlas-hash-map` opens a named map via `#core`.
- `atlas-search` finds a card from the atlas search box `#q` (optional follow-up; not required for the default drive).

## How to get to it (user POV)

- Choose `Lesion Atlas` in the hub header (`nav.mainnav a.primary`).
- Open `resources/metabolic-atlas.html` directly.
- Open a map hash such as `resources/metabolic-atlas.html#core`.
- Follow `See it move` or an atlas card link from an answered question.

## Driving it with control-qbank

Preconditions:

- Local site is healthy.
- `control-qbank doctor` reports `"ok": true`.

- **Open from the hub.** Run `control-qbank drive lesion-atlas`. The helper loads `index.html`, waits for `nav.mainnav a.primary[href="resources/metabolic-atlas.html"]`, and clicks it. The path contains `metabolic-atlas.html`, `.brand h1` is `Lesion Atlas`, and `svg#svg` has child nodes. Evidence: `01-atlas-open`.
- **Open the core map.** It loads `resources/metabolic-atlas.html#core` and waits until `svg#svg` has children. Evidence: `02-map-core`.
- **Proof.** Both screenshots show the Lesion Atlas chrome and a drawn map. JSON records `h1` and `svg` child count.

## Gotchas

- `document.querySelector('svg')` matches a toolbar icon. The map is `#svg`.
- The atlas boot script is hashed (`atlas-boot.<hash>.js`). Wait for `#svg` children, not a fixed filename in the recipe.
- Card text loads after the map (`LESFULL`). A drawn map is enough for `atlas-open`; opening a full card is a later journey.
- Atlas notes and stars stay on the device. Do not treat them as Firestore sync.
