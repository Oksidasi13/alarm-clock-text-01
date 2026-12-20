// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
// Node stdlib only. Writes the entry line to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fifth snooze. Last night you set me for 6 and whispered 'no mercy.' Mercy granted. I've told your 9 a.m. meeting you're 'on your way.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
