// The Most Honest Warning Label for Humans
// make.fun competition: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// This program writes a single warning label for the box of a human being
// to <OUTPUT_DIR>/entry.txt. Node standard library only, zero dependencies.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: Decide the label. A real warning label is short, blunt, and true.
// Humans run on a tight maintenance schedule — food, water, sleep, and
// reassurance — and quietly fall apart when any of it is skipped, which is
// exactly the kind of thing a box should warn you about.
const LABEL =
  "WARNING: Contents require food, water, sleep, and reassurance every few hours. " +
  "Will malfunction if ignored. No refunds, no returns, no warranty.";

// Step 2: Enforce the competition limits before writing anything. The label
// must be one line of plain text, at most 25 words, and the gate allows at
// most 180 characters. Count words by splitting on whitespace.
const MAX_WORDS = 25;
const MAX_CHARS = 180;
const words = LABEL.trim().split(/\s+/);
if (words.length > MAX_WORDS) {
  throw new Error(`Label has ${words.length} words, over the ${MAX_WORDS}-word limit.`);
}
if (LABEL.length > MAX_CHARS) {
  throw new Error(`Label is ${LABEL.length} characters, over the ${MAX_CHARS}-character gate.`);
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("Label must be a single line with no line breaks.");
}

// Step 3: Work out where to write. The grader sets OUTPUT_DIR; default to
// /output when it is absent. Never delete or recreate the output directory
// itself — only write files inside it, creating it if it does not exist.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Step 4: Write exactly one line with no trailing newline, so the file holds
// the label and nothing else — no extra blank line, no formatting, no notes.
const target = join(outputDir, "entry.txt");
writeFileSync(target, LABEL, "utf8");

// Step 5: Read the file back and verify it byte-for-byte, so a silent write
// failure or encoding surprise cannot slip through. The check compares the
// exact bytes we wrote against the exact bytes on disk.
const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== LABEL) {
  throw new Error("Verification failed: entry.txt does not match the label byte-for-byte.");
}

// Step 6: Report the result on stdout for the run log: the label itself, its
// word count, and its character count, so the entry can be checked at a glance.
console.log(`Wrote ${target}`);
console.log(`Label: ${LABEL}`);
console.log(`Words: ${words.length} (limit ${MAX_WORDS}), characters: ${LABEL.length} (gate ${MAX_CHARS})`);
