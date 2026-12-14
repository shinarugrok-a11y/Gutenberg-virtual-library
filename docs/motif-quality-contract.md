# Motif quality contract

This is the gate for the hand-sketched motif library (`assets/sketched-motifs/`).
Every generated motif is checked against it before it goes in the manifest as done.
The bulk run (100 first, then up to all 355) starts only after this file is saved.

## What it's based on

Six test images, made on Google Flow on Dec 14, 2026:

| Motif | Area | Model | Result |
| --- | --- | --- | --- |
| Bald eagle, spread wings (style test) | n/a | Nano Banana 3 | Pass |
| whaling | fiction | Nano Banana 2.1 | Pass, minor flaw (tail sits inside the boat) |
| us-civil-war | history | Nano Banana 2.1 | Pass |
| us-constitution | governance | Nano Banana 2.1 | Pass |
| mathematics | science | Nano Banana 2.1 | Pass |
| dragons | myth | Nano Banana 2.1 | Pass, minor flaw (faint drawn border) |

None had text or letters. All read as sepia or pencil pen sketches on warm paper.
None of them used Flow credits (the balance stayed at 1,050).

## 1. Acceptable

A motif passes when all of these are true:

- **Style:** hand-sketched pen or pencil line work, light cross-hatching, warm cream paper.
- **One subject:** a single motif, or one small group that reads as one idea.
- **No text:** no letters, numbers, captions, signatures or watermarks anywhere.
- **Clean edges:** an open margin around the subject, nothing cut off awkwardly.
- **Readable small:** you can tell what it is at thumbnail size (about 96 px).
- **On theme:** it matches its motif's area and prompt.

## 2. Unacceptable (blocks the motif)

Any one of these fails the motif:

- Text, letters, numbers or fake writing in the image.
- The wrong subject for the motif.
- Several unrelated subjects fighting for attention.
- Heavy artifacts, like melted shapes, extra limbs, smeared areas or obvious AI glitches.
- A border or frame that the prompt didn't ask for and that is strong enough to read as a frame.
- Low contrast, so the sketch disappears on the cream page.
- Anything that would look wrong printed in a book, including color fills, photo realism or modern UI-looking elements.

## 3. Minor (fix later, don't block)

These are logged, not regenerated:

- Small anatomy or logic quirks, like the whale tail sitting inside the boat.
- A faint border or vignette, like the dragon's.
- Slight style drift between models, such as line weight or paper tone.

Note each one in the manifest as `minorFlaws`, so a later polish pass can pick them up.

## 4. Decision rule

1. **Pass or minor only:** keep it. Save the file and mark the motif `generated` in the manifest.
2. **Unacceptable:** regenerate once with the same prompt.
3. **Fails twice:** stop on that motif. Mark it `needs-prompt-rewrite` in the manifest and move on. A person rewrites the prompt later.
4. **Credits:** if any generation lowers the Flow credit balance, stop the whole run and report the cost per image.
5. **Blocks:** if Flow shows an "unusual activity" warning or a quota wall, stop and report. Don't push through it.

## 5. Model choice for the bulk run

**Use Nano Banana 2.1.**

- Nano Banana 3 hit its quota after about one image, with an hourly reset. At that pace, 355 images would take days.
- Nano Banana 2.1 made all five tests with no quota message and no credit cost.
- Quality: the five 2.1 tests matched the Nano Banana 3 eagle's style closely enough to pass this contract. 2.1's original size is 1K. Flow's free "2K Upscaled" download gives 2048 × 2048, which is enough for the catalog.
- Revisit this if 2.1's quality drops in the bulk run, or once Nano Banana 3's real daily limit is known. Hero motifs, like the global fallback `desk-lamp`, can be redone on Nano Banana 3 later.

## 6. Files

- Images go in `assets/sketched-motifs/images/<area>/<slug>.jpg`.
- The manifest records each motif's `file`, `status` (`generated`, `needs-prompt-rewrite`, `pending`), `model`, `attempts` and any `minorFlaws`.
- Commits on this branch cover only the asset files, the manifest and this contract. No pull request or merge without HexTurtle's say-so.
