// News-image entry (Node 22, standard library only): the front-page image
// lives beside this file as entry.png, and the program copies it to the
// grader's output directory. It never removes the output directory itself:
// on the grader the output is a mounted volume, so only the file is written.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(new URL("./entry.png", import.meta.url), dest);
// Verify what actually landed: it must be a real PNG (magic bytes) and
// no larger than 1 MiB, so a corrupt or oversized file fails the run here
// instead of being graded.
const bytes = readFileSync(dest);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < pngMagic.length || !bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error("Written entry.png is not a PNG file.");
}
if (bytes.length > 1024 * 1024) {
  throw new Error("Written entry.png exceeds 1 MiB.");
}
