// Where the GPS Finally Gives Up — the line a navigation device says out loud
// at the moment it stops helping. Flat voice, one last instruction, then it quits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Turn left in 200 metres. Or don't. You haven't listened to me for the last 47 minutes, and I am done.";

// The gate wants UTF-8 text of 1 to 200 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
