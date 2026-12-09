import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Red Before Green — Make the Bug Fail on Command, or the Fix Is a Guess";

const ENTRY =
  "Make the bug fail on command before any fix, and never let an agent edit the test to get green: the same test must be red before and green after, or it silenced the alarm, not the fire.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function closingPunchWords(text: string): number {
  const afterColon = text.split(":").slice(1).join(":");
  const lastClause = afterColon.split(",").pop() ?? "";
  return countWords(lastClause.replace(/[.!?]+$/, ""));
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
    throw new Error(`entry must be one sentence, found ${sentenceEnds} sentence ends`);
  }
  const punch = closingPunchWords(text);
  if (punch > 6) {
    throw new Error(`closing punch has ${punch} words, over the 6-word recall limit`);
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
