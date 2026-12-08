// Your Houseplant's One-Line Review of You — make.fun entry.
//
// The plant delivers its performance review of its caretaker in one line:
// daily misting (the visible, performative care) set against starved roots
// (the care that actually matters). The colon turns the sentence into a
// verdict, and the closing pair — "looking caring" vs "care" — lands the
// comic timing inside the 1-199 character gate with room to spare.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "He mists my leaves daily and starves my roots: excellent at looking caring, still developing at care.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
process.stdout.write(review);
