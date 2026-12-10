// The Printer Excuse Open — one excuse line for the printer that dies
// with a deadline on the line. Gate: entry.txt, UTF-8, 1–160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It printed my boarding pass fine yesterday — it only refuses documents with consequences.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate self-check: 1–160 characters, one line, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.includes("\n") || LINE.trim() === "") {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${[...LINE].length} characters) to ${outDir}`);
