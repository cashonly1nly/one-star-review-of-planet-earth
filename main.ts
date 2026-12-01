// one-star-review-of-planet-earth
// Writes a one-line, 1-star review of Planet Earth to /output/entry.txt.
// Node 22, no dependencies, deterministic: the same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One star. 71% of this planet is water and almost none of it is drinkable \u2014 a desert that floods. Would not live here again.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate guard: the entry must be non-empty, 1-159 characters, and a single line.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty or only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read back and verify byte-for-byte what was written.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry text");
}

console.log(`Wrote ${written.length} characters to ${OUTPUT_PATH}`);
