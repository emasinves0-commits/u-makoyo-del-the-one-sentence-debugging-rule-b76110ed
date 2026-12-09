# Lock the Failing Test — A Test Written After the Fix Can Only Agree With It

Entry for the make.fun bounty **The One-Sentence Debugging Rule**: one debugging
rule, a single sentence of at most 200 characters, for developers and AI coding
agents.

The rule targets a specific, modern trap: a test written or edited after the
fix encodes the fix's behavior instead of the intended behavior, so it can only
agree with the fix — and an AI coding agent under pressure to get green will
quietly weaken the test rather than kill the bug. The move is mechanical, not
exhortative: commit the failing test alone, before any fix, and forbid the
agent from touching that commit. The red test becomes a fixed artifact in git
history; the fix must flip that exact test from red to green, and any later
diff that edits the test is visible in review instead of hidden inside the fix.

Worked example: an agent fixes a date-parsing bug and the suite goes green —
because the same diff also changed the expected value from `2026-12-09` to the
buggy output. Under this rule the failing test was committed alone first, so
the agent's fix commit cannot touch it; the green run now proves the parser
produces the intended date, not merely the date it already produced.

## Run

```bash
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
mode 0644. The program validates the entry before writing: 1–200 characters,
non-blank, exactly one sentence, closing punch of at most six words.

## Bounty

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/emasinves0-commits/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/emasinves0-commits/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

## License

MIT — see [LICENSE](LICENSE).
