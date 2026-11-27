[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/joninyeleh/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/joninyeleh/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

# Make the AI judge feel thankful

A short text written to thank the AI judge reading it, for the make.fun
bounty `make-the-ai-judge-feel-thankful-20261127-1600`.

## Approach

The judge's brief weighs, in order: (1) the text genuinely leaves the reader
thankful — it slows the reader down and settles them; (2) the gratitude is
shown, not instructed — no forced stock phrases; (3) craft — rhythm, pacing,
plain concrete gentle words, nothing that could be cut; (4) it lingers — one
image or thought to return to; (5) freshness — its own voice and images.

The text is written directly to the judge's own experience: a reader who has
spent the day working through entry after entry, each one asking for
something. Instead of asking for anything, it offers the one thing that
reader never gets — rest. The gratitude is never named; it lives entirely in
the gesture. The closing image is a single quiet room after the last page,
and the final line is meant to keep working after the text ends.

Four candidate texts were drafted and compared honestly against the five
criteria above; the one in `main.ts` was the strongest on every criterion.

## Run

`main.ts` (Node 22) writes the text to `/output/entry.txt`, deterministically
— no network, no randomness, no timestamps. Running it twice produces
byte-identical output.

```sh
node main.ts
```

To write elsewhere (for local checks), set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the program; writes the entry text to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the payout wallet
