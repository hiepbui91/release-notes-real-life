// Release Notes From Real Life — one brutally honest changelog line.
// The program writes a single release-note line about an everyday habit
// (a diet that keeps getting postponed) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: UTF-8 text, 1-160 characters, one line, not only whitespace.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "v0.9.1 \u2014 'Starting Monday' delayed for the 47th consecutive week; the changelog is now the only thing losing weight.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry line is ${LINE.length} characters, must be 1-160`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
  // Self-check on the file actually written, not just the constant above.
  const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
  if (written.trim() !== LINE) {
    throw new Error("entry.txt content does not match the entry line");
  }
  console.log(`wrote entry.txt (${LINE.length} characters)`);
}

main();
