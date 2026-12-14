# Motif mapping brief for Antigravity

Paste this whole file to Google Antigravity running Claude. It adds the render-time lookup that picks a hand-sketched motif for a Project Gutenberg book. Do not draw the pictures. Do not merge pull requests. Do not edit pull requests #8 or #9. Do not copy art from any other site.

The manifest is already in the repo at `assets/sketched-motifs/manifest.json`. The human-readable copy is `docs/sketch-motifs.md`. Image files are not there yet. Until a slug’s PNG exists, render the global fallback picture, or a quiet empty frame, and keep the chosen slug in the data so the image can drop in later as `assets/sketched-motifs/<slug>.png`.

## What the app knows today

Night Desk downloads `https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv`. The header is:

`Text#`, `Type`, `Issued`, `Title`, `Language`, `Authors`, `Subjects`, `LoCC`, `Bookshelves`

`src/lib/catalog.functions.ts` keeps `Bookshelves` on each record as `shelves`. It does not keep `Subjects` or `LoCC`. The card’s `shelf` field is only `primaryShelf(shelves)`, one label for display. Mapping must use the full bookshelf string plus `Subjects` and `LoCC` from that same CSV row. Thread those two columns onto the record when you load the index. Do not map from the title alone.

## Algorithm

Normalize every bookshelf segment, subject segment, and LoC token: split on `;`, trim, drop empties. Compare case-insensitively, with internal whitespace collapsed to one space.

For one book, score every motif in `motifs`:

1. **Subject, 500.** Take each subject segment. Its head is the text before the first ` -- `. A cover keyword matches if either:
   - the keyword contains ` -- ` and the full segment starts with that keyword, or
   - the keyword does not contain ` -- ` and it equals the full segment or equals the head.
   Do not treat a keyword as a prefix of a longer head. `United States. Constitution` must not match `United States. Constitution. 1st-10th Amendments`.
2. **Specific bookshelf, 400.** The segment equals a string in `covers.bookshelves`.
3. **Library of Congress class, longer code wins.** From each `LoCC` token keep the leading letters and the digits that follow (`QA76`, `KF`, `D501`, `E`). If `covers.loc` has a code of two or more characters and the class starts with that code, score `450 + 20 * length(code)`. A one-letter code in `covers.loc` scores 60 only when the class is exactly that one letter. `KF` therefore beats `K` on the same book because 490 is greater than 60, and `QA76` matches `QA` at 490 rather than `Q` at 60.
4. **Category bookshelf, 120.** The segment equals a string in `covers.categoryShelves`. These are the broad `Category: …` shelves.
5. **Weak literature class, 70.** `covers.locWeak` matches when the class starts with that code. This is only `PR`, `PS`, `PQ`, `PT`, `PG`, `PH`, `PL`, and `PN` on the fiction fallback. It loses to every real subject or specific shelf.

Keep, for the winning candidate, the score, the motif `priority` (missing means 0), and the length of the keyword that produced the score.

Choose the motif with the highest score. Break ties by higher `priority`, then longer matched keyword, then the slug that comes first in alphabetical order. If the best score is 0, use `globalFallback` (`desk-lamp`).

`areas[].fallback` is the slug to use when a caller already knows the area and no motif inside it scored. Those fallbacks are ordinary motifs and also have prompts. Do not jump to an area fallback when some other motif scored higher.

## Edge cases

- No subjects, no shelves, no LoC: `desk-lamp`.
- Only `Category: Poetry`: `poetry-quill` (category score 120). The fiction weak class must not win.
- Only LoC `PR`: `fiction-lamp` through `locWeak`.
- Only LoC `QA76`: `mathematics`, not the one-letter science fallback.
- A book on both `Category: Romance` and `Category: Novels`: romance’s category keyword is longer, so `romance` wins if nothing stronger matched. A subject such as `Love stories` or `Domestic fiction` still beats either category shelf.
- Bill of Rights (id 2) carries `United States. Constitution. 1st-10th Amendments` and also law shelves. Exact-head matching must select `bill-of-rights`, not `us-constitution` and not `us-law`.
- Constitution (id 5) also has `United States Law` and `KF`. The subject match at 500 beats the law shelf and the `KF` class.
- Several strong subjects on one novel: priority, then keyword length. That is why *Dracula* is `vampires` rather than `gothic`, and *Moby Dick* is `whaling` rather than `adventure`.
- *Crime and Punishment* is tagged `Detective and mystery stories` in the catalog, so the rules select `detective` even though a person would also call it a psychological novel. Do not special-case titles.
- Duplicate keyword strings were removed from the manifest. If you add one, the tie-break above still has to be deterministic.
- Missing PNG: keep the slug, show the fallback picture, do not invent a gradient or a lettered monogram.
- Do not read the book text to choose a picture. Metadata only.

## Test cases

Run these against the real CSV row. Expected slug:

| Text# | Title | Expected slug |
| --- | --- | --- |
| 1 | The Declaration of Independence of the United States of America | `declaration-independence` |
| 2 | The United States Bill of Rights | `bill-of-rights` |
| 5 | The United States Constitution | `us-constitution` |
| 11 | Alice’s Adventures in Wonderland | `children-toy` |
| 43 | The Strange Case of Dr. Jekyll and Mr. Hyde | `mad-science` |
| 46 | A Christmas Carol | `christmas-fiction` |
| 76 | Adventures of Huckleberry Finn | `adventure` |
| 84 | Frankenstein | `monsters` |
| 98 | A Tale of Two Cities | `french-revolution` |
| 120 | Treasure Island | `pirates` |
| 345 | Dracula | `vampires` |
| 1342 | Pride and Prejudice | `domestic` |
| 1661 | The Adventures of Sherlock Holmes | `detective` |
| 2199 | The Iliad | `epic-poetry` |
| 2554 | Crime and Punishment | `detective` |
| 2701 | Moby Dick | `whaling` |
| — | no subjects, no shelves, no LoC | `desk-lamp` |
| — | bookshelf only `Category: Poetry` | `poetry-quill` |
| — | LoC only `PR` | `fiction-lamp` |
| — | LoC only `QA76` | `mathematics` |

*Pride and Prejudice* lands on `domestic` because `Domestic fiction` is a longer exact subject head than `Love stories`. That is the rule, not a title exception.

## Acceptance checks

- A unit test feeds the twenty rows above and gets those slugs. Use fixture strings copied from the CSV, not a network call, so the test stays stable.
- A second test loads the manifest and fails if any motif lacks `slug`, `area`, `prompt`, or `covers`, if a fallback slug is missing, or if two motifs share the same bookshelf, subject, LoC, or category string.
- Opening a book in the desk shows the motif image for that slug when the file exists, and the desk lamp when it does not.
- Switching books does not reuse the previous image.
- `npm run typecheck` passes, and `node tests/e2e/run.mjs` still passes. The shelf screenshots are pinned to catalog 1342; if the new image changes those shots, update `tests/e2e/baselines/` in the same change.
- No letters appear in any image you add. The prompts already forbid them.
