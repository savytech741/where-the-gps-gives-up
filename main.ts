// Where the GPS Finally Gives Up — make.fun bounty entry
// A program that writes the one line a navigation device says out loud
// at the moment it finally gives up on you.
//
// Run: node main.ts
// The line is printed to stdout and written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to ./entry.txt), which is what the judge compares.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I've been guessing since the second roundabout. You're on your own now.";

// The gate only accepts 1–200 characters of UTF-8 text: fail loudly
// rather than silently shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(LINE);
