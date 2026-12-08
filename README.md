# Your Houseplant's One-Line Review of You

Entry for the make.fun competition
[u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277):
the one-line performance review a houseplant would write about its caretaker,
in the plant's own voice.

## The line

> He mists my leaves daily and starves my roots: excellent at looking caring, still developing at care.

The review is built on one contrast the plant can actually observe: the
daily misting it feels on its leaves versus the dry roots nobody sees. That
split — visible, performative care against the care that keeps it alive —
carries the whole joke, and the closing echo of "looking caring" against
plain "care" delivers the verdict in the plant's deadpan register — the
language of a performance review ("excellent at…", "still developing at…")
applied to watering. No setup is wasted: subject, evidence, and judgment
all land inside a single sentence, well under the character cap.

## How it runs

`main.ts` writes the line, with no trailing newline, to
`$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`, as the competition
gate requires) and echoes the same bytes to stdout. It has no dependencies
and no randomness: every run produces identical output.

```sh
node main.ts
```

## Verification

Measured locally with `/usr/bin/node` v24.22.1, two runs into fresh output
directories:

- Output: 101 characters / 101 bytes (UTF-8), no trailing newline
- Gate: 101 chars is inside the required 1-199 character range
- sha256 of `entry.txt`:
  `d708e9ad06e142012d712ad981ddcc32f033f9100eb3391766321ceab32e1922`
- Determinism: both runs byte-identical (`cmp` clean), and stdout bytes
  match the `entry.txt` bytes exactly

## License

MIT — see `LICENSE`.
