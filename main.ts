// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes a single-line, <=25-word product-style review of being an adult
// to /output/entry.txt (or ./output/entry.txt when run locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "One star: I paid extra for adulthood and all I got was bills, laundry, and a Sunday-night dread subscription.";

const words = REVIEW.trim().split(/\s+/).length;
if (words > 25) throw new Error(`Review is ${words} words, over the 25-word limit`);
if (REVIEW.includes("\n") || REVIEW.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("Review must be exactly one sentence on one line");
}
if (REVIEW.length > 160) throw new Error("Review exceeds the 160-character gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
console.log(REVIEW);
