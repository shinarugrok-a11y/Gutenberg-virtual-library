# Visual audit

Night Desk compared with [Grokipedia](https://grokipedia.com) on 14 December 2026. The reference was the Grokipedia home (book row, light field, one featured text) and the article [Pride and Prejudice](https://grokipedia.com/page/Pride_and_Prejudice) at 1440×900 and 390×844, including its theme toggle. Nothing from that site is copied here: no logo, no wordmark, no illustration, no CSS file.

Grokipedia’s reading page is a light field (`#fafafa`), near-black text, a 56px header, a serif title (Newsreader, about 34px / 500), and a sans body at 16px / 24px in a wide but quiet column. A contents list sits beside the article on a desktop and becomes a small “Contents” control on a phone. Dark mode recolours the page itself. Motion is almost absent.

Night Desk before this pass was a dark radio cabinet. The book was a cream card with a fake spine, stacked page edges, justified lines, a drop cap, and a 1.55 line-height. Amber tracked labels and a Winamp-style player sat in the same view. The phone tab bar also drew on a wide window because a later `.tabbar { display: flex }` beat the desktop hide rule.

## Before

Desktop is 1440×900. Phone is 390×844.

### Bookshelf

![Desktop bookshelf before: dark cabinet, radio tuner, cloth spines, phone tab bar](audit/before/desktop-shelf.png)

![Phone bookshelf before: catalog and a cropped row of spines above the tab bar](audit/before/phone-shelf.png)

### Reader

![Desktop reader before: cream card, tracked small-caps kicker, justified title page, amber tools](audit/before/desktop-reader.png)

![Phone reader before: the same cream card under a stacked header, tools colliding with the tab bar](audit/before/phone-reader.png)

### Notes

The margin note lives in “The writing desk” under the page, not in the margin.

![Desktop notes before: amber heading, many chips, a dark field](audit/before/desktop-notes.png)

![Phone notes before: the same tray, wrapped, still a separate control panel](audit/before/phone-notes.png)

### Music

![Desktop music before: amber LCD, dashed meter, brown device](audit/before/desktop-music.png)

![Phone music before: the same device, full width](audit/before/phone-music.png)

## Gaps

Priority is what a reader feels on a long page. Each fix names the change, not a redesign of the product into an encyclopedia.

### High

1. **The page does not read as a column.** Reason: justified text, a first-line indent, a drop cap, 1.05rem / 1.55, and a card shorter than the window make a paragraph feel like a prop. Grokipedia’s article is left-aligned, 16px / 24px, with space between paragraphs and a serif title that is clearly larger than the body. Fix: cap the prose at 66ch, set Newsreader at 1.125rem / 1.7 (1.0625rem / 1.65 on a phone), left-align, drop the indent and the drop cap, and give chapter titles about 2rem with a slight negative tracking.
2. **There is no light field, and dark mode does not recolour the page.** Reason: `color-scheme` was locked to dark. The page stayed cream on a brown cabinet, so a theme toggle could not produce a night reading surface. Fix: light tokens by default (`#fafafa` field, `#1a1a1a` text, warm paper `#fffdf8`). A Dark / Light control sets `data-theme` on the document and swaps the page to `#1e1c19` with `#f3efe6` ink.
3. **The chrome is louder than the text.** Reason: amber is the action colour, the eyebrow is 0.16em tracked capitals, the header carries a glowing tuner, and the phone tab bar stays visible at desktop widths. Fix: one ink-coloured solid button for the active control, quiet labels, a flat header rule, and `display: none` on `.tabbar` after the base rule so widths at or above 1180px hide it. Fonts are self-hosted Newsreader and Source Sans 3 (OFL), not a copied webfont.
4. **The default music player is a second product.** Reason: the amber skin uses its own brown face and orange LCD, so the headphones do not sit on the same surface as the page. Fix: the default skin uses the desk tokens (panel, line, foreground). Named skins stay available.

This branch implements those four. Screenshots of the result are below.

### Medium

5. **Notes are a toolbar, not a margin.** Reason: pen, colours, weight, and the note field sit in a panel under the page, so writing breaks the column. Fix: keep the tools, but present them as a slim row and put the saved note in the page margin on wide screens. See the brief.
6. **Opening a book does not give the column the window.** Reason: catalog, page, and player stay in three columns, so the measure is whatever is left. Grokipedia lets the article be the page and tucks contents to the side. Fix: on a wide screen, a control can collapse the catalog and the player while a book is open.
7. **The phone header spends the first screen on the tuner.** Reason: station, read-aloud, ask, animation, theme, and atmosphere stack above the page. Fix: one compact bar (title, theme, the current book) and move the rest behind the existing tabs.
8. **Turning a page is a 640ms 3D flip.** Reason: the flip is the loudest motion on a surface that otherwise wants to be still. Fix: a short opacity crossfade by default, with the flip kept behind Animation on.
9. **There is no contents list for a long book.** Reason: the only position control is a page slider. A chapter list would match the way a long article is scanned. Fix: a list of heading blocks, desktop rail and phone disclosure, that calls the existing page jump.

### Low

10. **Title-page ornaments and small-caps kickers** still come from the typesetter. They are faithful to some editions and noisy next to a calm column. Fix: render plates and ornaments smaller, or only on the title leaf.
11. **Player skins named Classic, Phosphor, Nocturne, and the green LCD** still use neon colours. Fix: either restyle them with the same tokens or move them into an “appearance” disclosure.
12. **The home is still a desk, not a single row of books.** Reason: that is the product’s catalog, and it works. A later pass can make the empty state one row of spines and a short lede, closer to the reference home, without removing search or sort.

## After

Light is the default. Dark is the same screens after the theme control.

### Bookshelf

![Desktop bookshelf after: light field, black active chips, pale shelf, no tab bar](audit/after/light-desktop-shelf.png)

![Phone bookshelf after: the catalog on the light field, tab bar kept](audit/after/light-phone-shelf.png)

### Reader

![Desktop reader after: flat paper, serif title, quiet header, tools under the page](audit/after/light-desktop-reader.png)

![Phone reader after: the page is the main object, tools sit above the tab bar](audit/after/light-phone-reader.png)

![Desktop reader in dark mode: the page itself is dark, not a cream card](audit/after/dark-desktop-reader.png)

![Phone reader in dark mode](audit/after/dark-phone-reader.png)

### Notes

![Desktop notes after: the same tools on the light field](audit/after/light-desktop-notes.png)

![Phone notes after](audit/after/light-phone-notes.png)

### Music

![Desktop music after: the player uses the page’s panel, line, and text colours](audit/after/light-desktop-music.png)

![Phone music after](audit/after/light-phone-music.png)

Playwright still runs the feature checklist (138 checks on this build) and diffs new screenshots against `tests/e2e/baselines/` at a 2% pixel budget. The shelf shot in that suite is pinned to catalog number 1342 so a live “most borrowed” list does not fail the diff. The November 2026 tag is no longer the comparison target.
