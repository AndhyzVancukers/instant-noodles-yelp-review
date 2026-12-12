// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// make.fun entry: one Yelp-style line, at most 199 characters, spoken
// by a single pack of instant noodles, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The packet's review: two stars, boiled at 2:14 a.m. after a whispered
// apology, and its empty wrapper ends the night marking page one of the
// self-help book he bought in March — dinner, then a promise he keeps
// not keeping, in one fold.
const review =
  "★★☆☆☆ At 2:14 a.m. he whispered sorry to me, not his body, then " +
  "folded my empty wrapper into a bookmark for page one of the " +
  "self-help book he bought in March.";

function main(): void {
  if (review.length < 1 || review.length > 199) {
    throw new Error(`review is ${review.length} characters; the gate is 1-199`);
  }
  if (review.includes("\n")) {
    throw new Error("review must be one line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, review + "\n", "utf8");
  console.log(review);
  console.log(`(${review.length} characters)`);
}

main();
