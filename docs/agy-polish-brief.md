# Polish brief for Antigravity

Paste this whole file to Google Antigravity running Claude. It continues the Night Desk reading pass. The high-priority work is already on the branch that added `docs/design-spec.md` and `docs/visual-audit.md`. Do that work first if it is not on `main` yet. Do not merge pull requests. Do not edit the open cleanup pull request. Do not copy anything from grokipedia.com (no logo, wordmark, screenshot, or CSS).

Read `docs/design-spec.md` before changing pixels. Stay inside its two fonts and its color tokens. New spacing uses the 4-point scale in that file.

## How to check every package

1. Run the app (`npm run dev`) and open the desk.
2. Screenshot at 1440×900 and 390×844, light and dark (the header button).
3. Put the new shots next to the matching file in `docs/audit/after/`. The page should be calmer than that “after” shot, and it should still match the spec.
4. `npm run typecheck` passes.
5. `npm run build`, then `npm run preview`, then `node tests/e2e/run.mjs http://127.0.0.1:8081/ shots/head`. All checklist lines pass.
6. If a screenshot in `tests/e2e/baselines/` would change, replace that file in the same change and say so. `node tests/e2e/diff.mjs tests/e2e/baselines shots/head 0.02` must pass. The shelf baseline is a search for catalog number 1342. Do not point the diff back at the old git tag.

Ship one package per change. Stop when its checks pass.

---

## Package A — Phone header

**Why.** On a phone the tuner, Read aloud, Ask, Animation, theme, and Atmosphere use the top of the screen. The page starts late. See `docs/audit/after/light-phone-reader.png`.

**Do.** Under 1180px, the header shows the wordmark, the current title, and the theme button. Read aloud, Ask, Animation, and Atmosphere stay reachable from the Read tab or the existing tab bar, not in a second wrapping row. The tuned-frequency well can collapse to the number and the title on one line.

**Accept.**

- At 390×844 the first screen of an open book shows the title of the page without scrolling past a pile of buttons.
- Read aloud, Ask, Animation, and Atmosphere still exist and the Playwright names still match (`Read aloud`, `Ask`, `Atmosphere`).
- The desktop header at 1440×900 still shows those controls.
- Compare with `docs/audit/after/light-phone-reader.png` and `dark-phone-reader.png`.

## Package B — Notes in the margin

**Why.** “The writing desk” is a chip tray under the page (`docs/audit/after/light-desktop-notes.png`). The note is not beside the words.

**Do.** On screens at or above 1180px, show saved margin notes inside the page column’s right edge, in Newsreader italic, using `--color-ink`. Keep Pen, Pencil, Brush, Marker, Eraser, the colours, weight, Undo, Clear, the text field, and Save note. They can be one quieter row under the page, without an amber heading. On a phone, keep a single scrolling row that the existing test can reach above the tab bar.

**Accept.**

- A saved note is visible on the page it belongs to, and it survives reload (the ink tests already cover strokes).
- Every control the phone test touches is still above the tab bar: Previous page, Next page, Ink, Notes, JSON, Page, the tools, the swatches, Undo, Clear, Margin note, Save note.
- No new colour. Compare with `docs/audit/after/light-desktop-notes.png` and `light-phone-notes.png`.

## Package C — The column gets the width

**Why.** With a book open, the catalog and the player still take `18rem` and `21rem`. The prose is `66ch` inside the leftover column.

**Do.** Add one control, “Focus the page”, visible while a book is open at ≥1180px. It hides the catalog and the player. A second press, or Tune / Music in some other form, brings them back. Do not remove the catalog. On a phone this control is unnecessary because the tabs already switch panes.

**Accept.**

- Focused, the page column is the only panel and the prose is still `66ch`, centered.
- Unfocused, the three columns return and search still works.
- `tests/e2e/run.mjs` still finds the shelf, the player, and the book on a fresh load (do not default to focused, or update the baselines and the test together).
- Compare a focused shot with `docs/audit/after/light-desktop-reader.png`.

## Package D — Chapter list

**Why.** A long book only has a page slider. The reference article has a contents list.

**Do.** From the typeset blocks, list level-1 headings with their leaf index. Desktop: a short list above the page tools, or a slim rail, using the UI font at 0.95rem. Phone: a disclosure labelled Contents. Choosing an entry calls the same leaf change the slider uses.

**Accept.**

- Pride and Prejudice shows its chapter headings, and choosing one lands on that leaf.
- The list uses `--color-fg` and `--color-muted` only.
- The page slider still works.
- Screenshot the open list at 1440 and 390, light and dark.

## Package E — Quieter page turns

**Why.** `.leaf.is-run` animates a 640ms 3D flip. That is the loudest motion left.

**Do.** When Animation is off, or `prefers-reduced-motion` is set, the leaf changes with no transform. When Animation is on, crossfade opacity over 180ms instead of rotating on Y. Keep the flip only if you put it behind a second choice; the default on state should be the crossfade.

**Accept.**

- Animation off: the next page appears in place. The Playwright “next leaf turns the page” check still passes.
- Animation on: no `rotateY` in the default transition.
- Reduced motion still disables the needle, the cloth, and the new fade (`docs/design-spec.md` motion list).
- Record a short before/after of one page turn at 1440×900.

## Package F — Player costumes

**Why.** The default player follows the desk. Classic, Paper, Nocturne, Phosphor, and the green and ice LCDs are still neon devices (`src/styles.css` `.player[data-skin]`).

**Do.** Make every skin a small shift of the same tokens (a different paper or a different muted line), or move Skin and the LCD choice into a disclosure that is closed by default. The closed player should match `docs/audit/after/light-desktop-music.png` in light and the dark reader’s panel in dark.

**Accept.**

- Default skin, both themes, has no orange or green LCD.
- Plug in records, play, and pause still work.
- Compare with `docs/audit/after/light-desktop-music.png` and `light-phone-music.png`.

## Package G — Title leaf noise

**Why.** Ornaments and centered small-caps publisher lines fill the first leaf (`docs/audit/after/light-desktop-reader.png`). They are real edition matter, and they shout.

**Do.** In the typesetter styles, cap ornament size and publisher lines at the meta size (0.8rem, `--color-ink-soft`). Do not delete the text.

**Accept.**

- The title and the author are still the largest type on that leaf.
- A body leaf (page 2 or a chapter) is unchanged: left aligned, 66ch, 1.7 line-height.
- Screenshot leaf 0 and a chapter leaf at 1440 and 390.

## Out of scope

- Relicensing, README, or the cleanup pull request.
- Replacing the catalog with a copy of another site’s home page.
- New accounts, a database, or a different translation model.
- Merging or tagging.
