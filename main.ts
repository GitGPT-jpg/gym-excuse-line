// The Funniest Gym Excuse — make.fun entry (Node 22).
// The program writes a single excuse line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const OUT = resolve(outDir, "entry.txt");
const MAX_CHARS = 200;

// Candidate excuses, written for this bounty. The picker favours a line
// that is an excuse for skipping the gym (not a gym boast), names a
// concrete absurd obstacle, and keeps the punchline at the end.
const candidates: string[] = [
  "I couldn't work out today because my gym clothes filed a restraining order after last year's resolution.",
  "My treadmill and I agreed to see other people; it is currently in a committed relationship with the laundry pile.",
  "I was going to go, but my legs filed a joint complaint citing 'excessive stairs' and HR sided with them.",
];

function score(line: string): number {
  let points = 0;
  if (/couldn't|was going to|agreed/.test(line.toLowerCase())) points += 3;
  if (/gym|treadmill|legs|work out/.test(line.toLowerCase())) points += 2;
  points -= Math.abs(line.length - 105) / 50;
  return points;
}

const line = candidates
  .map((text) => ({ text, points: score(text) }))
  .sort((a, b) => b.points - a.points)[0].text
  .trim();

// Self-check: one non-blank line, inside the cap, no trailing newline
// written (the gate counts every character in the file).
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n") || !/\S/.test(line)) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars on one line; got ${line.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`excuse written from ${scriptDir} to ${OUT} (${line.length} chars)`);
