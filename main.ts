// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// The program writes exactly one line of text to /output/entry.txt:
// the office printer's own comeback to everyone who jams it, thumps it
// and stares at its error codes. Runs on Node 22.18+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, in the printer's own voice. One read, one comeback.
const LINE =
  "I've jammed twice in six years. You've thumped me forty times today. One of us has anger issues, and it isn't the one with the paper tray.";

// The gate allows 1 to 240 characters. Fail loudly rather than submit
// something the gate would refuse.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-240.`);
}
if (!LINE.trim()) {
  throw new Error("Entry line must not be only white space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
