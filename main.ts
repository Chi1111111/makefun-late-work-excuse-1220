// Late-to-work excuse, kept to a single spoken line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "Sorry I'm late — my neighbour's toddler locked my car keys in his toy oven and charged me three biscuits for the ransom.";

if (excuseLine.includes("\n")) throw new Error("excuse must be one line only");
if (excuseLine.trim().length === 0) throw new Error("excuse must not be empty");

const dropDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dropDir, { recursive: true });
const dropFile = join(dropDir, "entry.txt");
writeFileSync(dropFile, excuseLine + "\n", "utf8");
const excuseBack = readFileSync(dropFile, "utf8").trim();
if (excuseBack !== excuseLine) throw new Error("excuse read-back mismatch");
console.log(excuseLine);
console.log(`characters: ${excuseLine.length}`);
