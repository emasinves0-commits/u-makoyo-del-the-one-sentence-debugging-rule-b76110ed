# Red Before Green — Make the Bug Fail on Command, or the Fix Is a Guess

Entry for the make.fun bounty **The One-Sentence Debugging Rule**: one debugging
rule, a single sentence of at most 200 characters, for developers and AI coding
agents.

The rule targets a specific, modern trap: a fix that turns a test green by
weakening the test instead of killing the bug. The move is a verification
procedure — reproduce the failure on command first, then require the same test
to be red before the fix and green after it. A fix you cannot watch flip from
red to green is a guess, and guesses are what eat the next hour of a debug.

## Run

```bash
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
mode 0644. The program validates the entry before writing: 1–200 characters,
non-blank, exactly one sentence.

## Bounty

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/emasinves0-commits/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/emasinves0-commits/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

## License

MIT — see [LICENSE](LICENSE).
