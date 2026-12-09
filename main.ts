// The Funniest Thing Your Phone Would Say — make.fun bounty entry.
//
// The phone here is not a cute assistant; it is the witness that
// kept the receipts. Its owner said they were just checking one
// thing, the screen-time graph says otherwise, and the phone
// finally says so out loud.
//
// The gate takes UTF-8 text of 1 to 200 characters in
// /output/entry.txt, not only white space, and the task asks for
// one line in the phone's own voice. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Your screen time says nine hours, but you said you were 'just checking one thing.' One of us is lying, and I have a graph.";

// Self-check against the gate before writing anything.
const characters = [...entry].length;
if (characters < 1 || characters > 200) {
  throw new Error(`entry must be 1-200 characters, got ${characters}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Guard the joke's mechanism: the owner's excuse, the nine-hour
// contradiction, then the phone's evidence — in that order.
const beats = ["just checking one thing", "nine hours", "lying"];
let cursor = -1;
for (const beat of beats) {
  const at = entry.indexOf(beat);
  if (at <= cursor) {
    throw new Error(`entry lost its beat order at: ${beat}`);
  }
  cursor = at;
}
if (!entry.endsWith("I have a graph.")) {
  throw new Error("entry must end on the phone's graph");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

// Read the file back and require an exact byte match, so a short or
// garbled write fails loudly instead of reaching the judge.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("entry.txt on disk differs from the intended line");
}
