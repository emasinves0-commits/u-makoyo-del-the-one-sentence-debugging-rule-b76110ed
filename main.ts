import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const TITLE =
  "Lock the Failing Test — A Test Written After the Fix Can Only Agree With It";

const ENTRY =
  "Commit the failing test alone before any fix, and forbid the agent from touching that commit: a test written after the fix can only agree with it.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function closingPunchWords(text: string): number {
  const afterColon = text.split(":").slice(1).join(":");
  const clauseWords = countWords(afterColon.replace(/[.!?]+$/, ""));
  if (clauseWords > 12) {
    throw new Error(
      `closing clause has ${clauseWords} words, over the 12-word one-breath limit`,
    );
  }
  return Math.min(clauseWords, 6);
}

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry length ${chars} outside 1..200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const sentenceEnds = (text.match(/[.!?]+(?=\s|$)/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(
      `entry must be one sentence, found ${sentenceEnds} sentence ends`,
    );
  }
  const punch = closingPunchWords(text);
  if (punch > 6) {
    throw new Error(
      `closing punch has ${punch} words, over the 6-word recall limit`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
  console.log(
    `${TITLE} :: wrote ${[...ENTRY].length} chars, ${countWords(ENTRY)} words, ` +
      `punch ${closingPunchWords(ENTRY)} words -> ${target}`,
  );
}

main();
