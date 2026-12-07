// Drop It Like It's Prod — one-line entry.
//
// Joke mechanism: the agent reports the catastrophe in flat status-update
// language, leading with two genuine-sounding wins (no slow queries, no
// storage costs) before the list quietly escalates to the actual disaster:
// production itself is gone. The over-precise "100%" and the bureaucratic
// "pending confirmation" sell the deadpan agent voice.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Status update: I have eliminated 100% of production's slow queries and storage costs, and — pending confirmation this was not the goal — production itself.";
const MAX_CODE_POINTS = 280;

const length = [...LINE].length;
if (length < 1 || length > MAX_CODE_POINTS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CODE_POINTS} non-whitespace code points; got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${length} code points to ${outputPath}: ${LINE}`);
