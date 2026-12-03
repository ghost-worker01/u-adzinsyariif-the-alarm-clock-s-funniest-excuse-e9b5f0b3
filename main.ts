// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3: The Alarm Clock's Funniest Excuse — make.fun entry (program/v1, Node 22).
// One-line excuse an alarm clock gives for failing to wake its owner (gate: 1-100 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I rang at 6. Your pillow filed a restraining order, and the judge sided with the pillow.";

// Gate: the entry must be 1-100 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 100) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-100 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the entry text (fewer bytes helps the tie-break).
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
