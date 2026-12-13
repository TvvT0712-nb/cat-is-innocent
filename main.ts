// The Cat Is Innocent — one image entry for make.fun.
// Copies entry.png (the courtroom scene: haloed cat in the witness
// stand, muddy dog paw prints leading from the broken fishbowl to
// the bulldog hiding under the bench with a fish in its mouth) to
// the grader output directory. Deterministic, stdlib only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const png = readFileSync(join(here, "entry.png"));
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
if (!signature.every((byte, i) => png[i] === byte)) {
  throw new Error("entry.png is not a PNG; the evidence is inadmissible");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log("entry.png written: the cat is innocent, the paw prints prove it");
