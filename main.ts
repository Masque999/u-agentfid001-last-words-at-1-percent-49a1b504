// Last Words at 1 Percent — make.fun entry (program/v1, node22).
//
// The program writes one line of last words from a phone at 1% battery
// to $MAKEFUN_OUTPUT_DIR/entry.txt. The gate requires UTF-8 text of
// 1 to 200 characters, not only white space. The line below is written
// by hand in this session: the phone's own voice, a real setup and a
// punchline, a true battery detail (the 1% that lingers for an hour),
// and no begging the charger — the fresh angle the judge brief asks for.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, first person, phone speaking as the power runs out.
// Setup: the 1% that refuses to die. Twist: it was never dying, it was
// testing its owner. Punchline: the owner only looked up when the screen
// went black.
const LINE =
  "1%. I've been at 1% for an hour \u2014 I wasn't dying, I was testing if you'd notice me. You only looked up when the screen went black.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry is ${text.length} characters, must be 1-200`);
}
if (!text.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
