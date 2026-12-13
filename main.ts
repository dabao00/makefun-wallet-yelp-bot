// A tired wallet reviews its owner, Yelp style, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "★☆☆☆☆ She keeps a 2019 receipt 'for the warranty' but has paid $9.99 a month since March to CalmMind, an app she opens only to cancel, then doesn't.";

if (ENTRY.length > 199) {
  throw new Error(`entry too long: ${ENTRY.length} chars (max 199)`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\t")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim() || ENTRY.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
} catch {
  // Local run without permission to create /output: fall back to ./out
  mkdirSync("out", { recursive: true });
  writeFileSync(join("out", "entry.txt"), ENTRY + "\n", "utf8");
}

console.log(ENTRY);
console.log(`(${ENTRY.length} chars)`);
