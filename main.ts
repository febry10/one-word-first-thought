// One Word, First Thought — make.fun entry.
// Writes exactly one word — defenestration — to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const WORD = "defenestration";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, WORD, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
