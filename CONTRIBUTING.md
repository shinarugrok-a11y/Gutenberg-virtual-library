# Contributing to Night Desk

[@shinarugrok-a11y](https://github.com/shinarugrok-a11y) maintains this repository. Small pull requests are the easiest to review: one bug, one screen, or one piece of docs.

## Setup

CI uses Node 24.

```bash
npm ci
npm run dev
```

The dev server listens on port 8080. Opening a book needs a network path to `www.gutenberg.org`. A local session does not need `DATABASE_URL`.

If `npm ci` reports that the lockfile is out of sync, use `npm install`. That is the same fallback CI uses. Do not commit a lockfile rewrite unless a dependency change requires it.

## Checks

Before a pull request:

```bash
npm test
npm run typecheck
npm run build
```

`npm test` is required in CI. It runs `scripts/**/*.test.mjs` and the library tests listed in `package.json`.

A change to the desk layout also needs the browser regression. After `npm run build`:

```bash
npx playwright install chromium
npm run preview
npm run e2e
```

`npm run preview` serves the production build at http://127.0.0.1:8081, which `npm run e2e` uses by default. CI compares those screenshots with the tag `v0-live-baseline-2026-11-02`. Each image may differ by at most 2% of its pixels (`node tests/e2e/diff.mjs`). The feature list is `tests/e2e/CHECKLIST.md`. A pull request that intentionally changes the picture should say so and show the new shots.

`npm run lint` runs ESLint. CI does not run it yet.

## What not to commit

- `.vercel/` — build output. It is gitignored.
- `node_modules/`, `.env`, and `.env.*`
- Book text or music files. Books are fetched from Project Gutenberg when a reader opens them. Music is chosen on the device.

## Pull requests

- Describe what a reader can do differently.
- Add or update a unit test when the change is in `src/lib/` or `scripts/`.
- Issues labeled `good-first-issue` are scoped for a first contribution.
- Security reports go through private vulnerability reporting. See [SECURITY.md](SECURITY.md).

## License

This repository proposes the MIT license for the application code. Third-party books, translation models, and fonts keep their own terms. See the README section "License and third-party material" before adding content to the tree.
