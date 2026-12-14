# Night Desk

Night Desk is a browser for reading books from [Project Gutenberg](https://www.gutenberg.org). Open one on a desk, turn the page, write in the margin, listen to the page, and play your own music beside the book. Your place, your ink, and your records stay in this browser.

![Night Desk with Pride and Prejudice open, the catalog on the left and the music player on the right](docs/screenshot.png)

The phone tab bar still draws along the bottom of a wide window. That comes from CSS order: a later `.tabbar { display: flex }` wins over the desktop rule that hides it. The open audit pull request moves the hide rule to the end of the stylesheet.

## What you can do

- Search the live Gutenberg catalog by title, author, language, letter, or a catalog number such as `#1342`, and spin the dial for another book.
- Read a typeset page, including on a phone.
- Ink the page with pen, pencil, brush, marker, or eraser, and leave a margin note. Both are saved in this browser and come back with the book.
- Reopen the last book at the passage you left.
- Read the page aloud.
- Ask the open book a question. Ask is an extractive search of the pages already on the desk, and it quotes them.
- Plug in your own music. The files stay on this device. While the book is read aloud, the music ducks.
- Translate a page in the browser with OPUS-MT. The first language downloads a model and keeps it on the device. You can switch back to the original wording.

The shelf, the page, and the headphones are one screen. On a phone, Read, Tune, Ask, and Music are tabs.

## Run it locally

CI installs Node 24.

```bash
git clone https://github.com/shinarugrok-a11y/Gutenberg-virtual-library.git
cd Gutenberg-virtual-library
npm ci
npm run dev
```

Open http://localhost:8080. The dev server listens on port 8080.

Opening a book needs a network path to `www.gutenberg.org`. A local reading session does not need `DATABASE_URL`. `npm run build` skips database migrations when that variable is unset.

If `npm ci` says the lockfile is out of sync, run `npm install`. CI uses the same fallback.

## Tests

```bash
npm test
npm run typecheck
npm run build
```

`npm test` runs the Node test runner on `scripts/**/*.test.mjs` and the library tests named in `package.json`. CI requires this step.

The browser regression is what CI runs after the production build:

```bash
npx playwright install chromium
npm run build
npm run preview
npm run e2e
```

`npm run preview` serves the build at http://127.0.0.1:8081, which `npm run e2e` uses by default. CI compares those screenshots with the tag `v0-live-baseline-2026-11-02`. Each image may differ by at most 2% of its pixels:

```bash
node tests/e2e/diff.mjs shots/base shots/head 0.02
```

The feature list is [`tests/e2e/CHECKLIST.md`](tests/e2e/CHECKLIST.md).

## Roadmap

- Confirm the MIT proposal in [LICENSE](LICENSE) and tag v0.1.0.
- Rework and land the audit in [pull request #7](https://github.com/shinarugrok-a11y/Gutenberg-virtual-library/pull/7): player errors and limits, flick-to-turn, sturdier notes, catalog search, a sleep timer, and the wide-screen tab bar. A long touch with the eraser still needs a fix before that branch merges.
- Point the title page at the ebook's own Project Gutenberg license, in place of a blanket public-domain line.
- Keep the last opened book on the device so a reread works when Gutenberg is unreachable.
- Keep a plugged-in playlist across reloads.
- Announce page turns to screen readers.

## License and third-party material

Application code in this repository is offered under the [MIT license](LICENSE). That is a proposal until the maintainer confirms it.

The MIT file covers this application's code. It does not relicense the material below.

**Books.** No book text is stored in this repository. The server fetches the Gutenberg catalog (`pg_catalog.csv`) and a plain-text ebook when a reader opens a book. Gutenberg's [license](https://www.gutenberg.org/policy/license.html) treats most of those texts as unrestricted under United States copyright, once the Project Gutenberg trademark and license header are set aside. Some catalog entries are copyrighted works distributed with the author's permission, and that permission does not automatically extend to anyone else. The notice inside each ebook is the authority, and the catalog is sometimes wrong. "Project Gutenberg" is a trademark. This app names the source and does not ship ebook files. The title page currently says "Public-domain text via Project Gutenberg" on every book, which is broader than those terms. Readers outside the United States need to check the law where they are.

**Music.** No music is stored here. The player reads files you choose. They stay in the browser and are not uploaded. You are responsible for the license of any file you play.

**Translation models.** No model weights are stored here. The browser downloads Helsinki-NLP OPUS-MT models, as ONNX conversions published by Xenova, from Hugging Face the first time a language is used. The [OPUS-MT project](https://github.com/Helsinki-NLP/OPUS-MT) licenses those pretrained weights under [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/). The reader shows "Machine translation: OPUS-MT (CC-BY 4.0)". Some Hugging Face cards disagree: `Helsinki-NLP/opus-mt-en-de` says CC-BY-4.0, while `Helsinki-NLP/opus-mt-en-fr` says Apache-2.0. The project maintainer has described the weights as CC-BY-4.0. CC-BY-4.0 requires attribution and allows commercial use. It is a different license from MIT, and this repository does not relicense the weights. The same is true where a card says Apache-2.0.

**Fonts.** Fraunces and IBM Plex Sans load from Google Fonts. They remain under the SIL Open Font License and are not in this repository.

**Other files.** Directories under `.grok/skills/` carry their own `LICENSE` files. npm packages keep the licenses recorded in `package-lock.json`. One of those packages, `caniuse-lite`, is CC-BY-4.0 browser-compatibility data.

`public/og.jpg`, the favicon, and the screenshots are art made for this app. The maintainer should confirm they can be included under the MIT proposal.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report a vulnerability through GitHub private vulnerability reporting, as described in [SECURITY.md](SECURITY.md). The maintainer is [@shinarugrok-a11y](https://github.com/shinarugrok-a11y).
