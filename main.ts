// Funniest Error Message for Real Life Wins — make.fun bounty entry.
// Writes one line (max 180 characters, at most 25 words) to
// /output/entry.txt: an error message for an everyday human problem.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Error 429: daily adulting limit reached — the laundry chair is full, 214 messages are unread, retry tomorrow after sleep or lowering the bar.";
const CAP = 180;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}
if (line.split(/\s+/).length > 25) {
  throw new Error("line is over 25 words");
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
