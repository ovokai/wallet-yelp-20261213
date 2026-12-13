// Your Wallet's One-Line Yelp Review of Your Spending
// A tired wallet leaves its owner a one-star review: the 2 a.m. tap,
// the untouched gym membership, and the round-ups rebranded as savings.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Tapped awake at 2 a.m. for sneakers, funding a gym untouched since March like a donation, and he calls our $0.37 in round-ups 'our savings.' Would not be carried again.";

// Gate check before writing: exactly one line, 1-199 characters.
const charCount = [...review].length;
if (charCount < 1 || charCount > 199 || /[\r\n]/.test(review)) {
  throw new Error(`Review must be a single line of 1-199 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${charCount}-character review to ${outFile}`);
