// One-Star Review, Written by the Cat — make.fun entry program.
// Node 22+, standard library only. Deterministic: the program writes the
// same bytes to /output/entry.txt on every run, with no trailing newline.
// The review is a single first-draft line, written for this competition
// against the judge's published brief: a cat's verdict on the owner's
// work-from-home setup, with a concrete grievance and a punchline.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft: sunspot chair + video calls (concrete office detail), tail
// under the typing (feline grievance), and the rent-in-purrs closer.
const TEXT =
  "One star. He moved my sunspot chair for video calls, types over my tail, calls it work. I pay rent in purrs. Feed me first.";

// The gate allows 1-130 characters of UTF-8 text. Fail loudly instead of
// shipping an invalid entry if the line ever drifts outside it.
const chars = [...TEXT].length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry is ${chars} characters, outside the 1-130 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
