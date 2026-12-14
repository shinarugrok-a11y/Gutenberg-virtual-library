# Design spec

Night Desk’s reading UI, written so a later pass can extend it without inventing a second palette. Grokipedia is the quality bar for a calm long-form page: light field, one serif for the book, one sans for the chrome, generous line height, almost no motion. This spec does not copy that site’s logo, wordmark, layout grid, or assets.

The values below are the ones in `src/styles.css`.

## Type

Two families, both SIL Open Font License, self-hosted from Fontsource (no Google Fonts request):

| Role | Family | Use |
| --- | --- | --- |
| Display | Newsreader | Book prose, chapter titles, the wordmark |
| UI | Source Sans 3 | Header, catalog, buttons, notes chrome, player |

| Token | Size | Line height | Weight | Notes |
| --- | --- | --- | --- | --- |
| Wordmark | 1.65rem | 1 | 560 | Newsreader. The word “Library” stays italic and muted. |
| Chapter title (`.chap`) | 2rem desktop, 1.75rem under 1180px | 1.15 | 500 | Tracking −0.02em. `text-wrap: balance`. |
| Book body | 1.125rem desktop, 1.0625rem on a phone | 1.7 / 1.65 | 400 | Newsreader. Measure `66ch` on desktop, full width on a phone. Left aligned. Paragraphs have `0.9em` of space below. No drop cap, no first-line indent. |
| UI body | 1rem | 1.5 | 400 | Source Sans 3, on `body`. |
| Button | 0.95rem | 1.2 | 500 | Minimum height 2.75rem. |
| Meta (kicker, running head) | 0.8rem | 1.25rem | 500 | Sans, no capitals, no letter-spacing. |

Do not add a third family. Do not load a font from a CDN.

## Color

Light is the default. Dark is `html[data-theme="dark"]`, set by the header control and stored in `localStorage` under `nightdesk.theme` (not inside the ink save).

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--color-bg` | `#fafafa` | `#141413` | Page field behind every panel |
| `--color-cabinet` | `#f4f4f2` | `#1c1b19` | Header, tab bar |
| `--color-panel` | `#ffffff` | `#232220` | Catalog, player, notes tray |
| `--color-raised` | `#f3f1ec` | `#2c2a27` | Resting buttons |
| `--color-line` | `#e4e2dc` | `#3a3834` | Hairline borders |
| `--color-fg` | `#1a1a1a` | `#f4f1ea` | UI text and the solid active button |
| `--color-muted` | `#6b6b6b` | `#a39e94` | Secondary labels |
| `--color-amber` | `#1a1a1a` | `#f4f1ea` | Name kept so existing rules stay. It is the ink action colour, not a gold. |
| `--color-amber-ink` | `#fafafa` | `#1a1a1a` | Text on an active button |
| `--color-paper` | `#fffdf8` | `#1e1c19` | The reading surface |
| `--color-paper-deep` | `#f3efe6` | `#171614` | A slightly deeper paper |
| `--color-ink` | `#1c1916` | `#f3efe6` | Words on the page |
| `--color-ink-soft` | `#5e584f` | `#b7b0a4` | Running head, captions |
| `--color-mark` | `#e7e1d4` | `#3a342c` | Quiet highlight |

Shelf wood, used only behind the cloth spines:

| | Light | Dark chalkboard (default atmosphere) |
| --- | --- | --- |
| `--shelf-bg` | `#efeae2` | `#1c2827` |
| `--shelf-wood` | `#d9cdb8` | `#46372c` |
| `--shelf-gold` | `#8a7044` | `#c8aa67` |

Dark forest and vintage still override the shelf, and only when the theme is dark. They must not repaint the reading page.

One action colour. Active buttons, the current ink swatch, and focus rings use it. Do not introduce a second hue for links or status. Range inputs use `accent-color: var(--color-fg)`.

Contrast: body ink on paper is the reading pair. UI text on `--color-bg` and `--color-panel` uses `--color-fg`. Active buttons flip both background and foreground.

## Spacing

A 4-point scale. Use these steps rather than one-off padding.

| Step | Value | Use |
| --- | --- | --- |
| 1 | 0.25rem | Icon gaps, viz bars |
| 2 | 0.5rem | Tight stacks inside a control |
| 3 | 0.75rem | Gap between the page and its tools |
| 4 | 1rem | Panel padding, layout gap, header padding |
| 5 | 1.25rem | Phone page padding |
| 6 | 1.75rem | Desktop page padding |
| 8 | 2.25rem | Bottom padding inside a page so the folio clears the text |

Layout width is `min(1440px, 100%)`, centered. At 1180px and up the grid is `18rem / minmax(0, 1fr) / 21rem`. Below that, one column, with `padding-bottom` reserved for the tab bar.

Radius: `--radius-desk` is `0.75rem` for panels. The page itself is `2px`. Buttons and the search field stay pills (`999px`).

## Reader column

- Desktop prose `max-width: 66ch`, centered in the page.
- Phone prose is the full page width inside `1.15rem` of side padding.
- The page object is flat: 1px `--color-line` border, a soft shadow (`0 16px 40px rgb(28 25 22 / 0.06)`), no stacked fore-edge, no wood spine. A 1px rule remains on the left as a hinge.
- Desktop page height: `min(72svh, 48rem)`. Phone: `min(58svh, 34rem)`, so the tools can scroll clear of the tab bar.
- Running head is left-aligned, sans, one line, ellipsis.
- Chapter headings stay centered when the typesetter marks them as headings. Body paragraphs do not justify.

## Components

| Piece | Rule |
| --- | --- |
| Header | One row on a desktop: wordmark, the tuned book, actions. Hairline under it. No glow. |
| Active button | Solid `--color-amber` with `--color-amber-ink` text. Resting buttons are `--color-raised` with a line. |
| Theme | A button labelled Dark or Light, `aria-label` “Switch to dark theme” or “Switch to light theme”. |
| Catalog | A panel. Search, sort, language, then spines. |
| Page | Paper tokens only. Ink tokens for words. |
| Notes tray | Still under the page in this pass. A later pass may move the saved note into the margin. Do not invent a new colour for it. |
| Player, default skin | Same panel, line, and text as the catalog. The readout is `--color-bg` inside a line, not an amber LCD. |
| Player, other skins | Optional costumes. They may stay louder until the polish brief retires them. |
| Tab bar | Phone and tablet only, under 1180px. Fixed, cabinet background, current tab in the action colour. Hidden at 1180px and up. |

## Motion

| What | Duration | When |
| --- | --- | --- |
| Page settle on open | 220ms ease | Once, opacity and 10px |
| Page flip | 640ms `cubic-bezier(0.22, 0.08, 0.2, 1)` | Only while Animation is on. A later pass should shorten this to a crossfade. |
| Button hover | none today | If added, 150ms opacity only |
| Spinners | 0.8s linear | Loading only |

`prefers-reduced-motion: reduce` and the Animation off control both set `animation: none` and `transition: none` on the page, the needle, and the shelf cloth. New motion has to join that list.

Do not add a gradient wash, a blob, or a decorative illustration. The book’s own type is the picture.
